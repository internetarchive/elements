import type { HTMLTemplateResult, CSSResultGroup } from 'lit';
import { html, css, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { customElement } from '@src/utils/custom-element';
import { localized, msg, str } from '@lit/localize';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

import type { Review } from '@internetarchive/metadata-service';

import type { ReviewServiceInterface } from './models';
import { createLegacyReviewService } from './legacy-review-service';

import starBasic from './assets/star-basic.svg';
import { truncateScreenname } from './utils/truncate-screenname';
import sanitizeReviewBody from './utils/sanitize-review-body';
import friendlyTruncate from './utils/friendly-truncate';
import linkUrlsInText from './utils/link-urls-in-text';
import collapseSpace from './utils/collapse-space';

import deleteIcon from './assets/delete-icon.svg';
import { tokenStyles } from '@src/themes/tokens';

/** What became of a deletion: queued, or failed with the server's message if it sent one */
type DeleteOutcome =
  | { status: 'queued' }
  | { status: 'failed'; error?: string };

/**
 * Renders a single IA review
 */
@customElement('ia-review')
@localized()
export class IAReview extends LitElement {
  /* The review to be rendered */
  @property({ type: Object }) review?: Review;

  /* The identifier for the item being reviewed */
  @property({ type: String }) identifier?: string;

  /* Maximum renderable length for subject */
  @property({ type: Number }) maxSubjectLength = 100;

  /* Maximum renderable length for body */
  @property({ type: Number }) maxBodyLength = 150;

  /* Base for URLs */
  @property({ type: String }) baseHost = 'https://archive.org';

  /* Handles the review deletion request */
  @property({ type: Object }) reviewService?: ReviewServiceInterface;

  /**
   * CSRF token to use for delete request submission.
   *
   * @deprecated Supply a `reviewService` instead. Only read when `reviewService` isn't set.
   */
  @property({ type: String }) csrfToken?: string;

  /* Whether the person viewing this review has the power to delete it */
  @property({ type: Boolean }) canDelete = false;

  /* Whether we should skip the truncation step for the subject/body */
  @property({ type: Boolean }) bypassTruncation = false;

  /* Whether to show truncated review title / body */
  @state()
  private showTruncatedContent: boolean = false;

  /* The outcome of an attempted review deletion, if there was one */
  @state()
  private deleteOutcome?: DeleteOutcome;

  /* The link to the reviewer's profile, if the review has one */
  @query('.reviewer-link')
  private reviewerLink?: HTMLAnchorElement;

  /* The review's outermost element */
  @query('article.review')
  private reviewArticle?: HTMLElement;

  render() {
    return !this.review
      ? html`
          <div class="error">
            ${msg('This review cannot be displayed at this time.')}
          </div>
        `
      : html`
          <article
            class="review"
            id=${this.generateDomId()}
            tabindex=${ifDefined(this.hasReviewerLink ? undefined : '-1')}
          >
            ${this.canDelete
              ? html`
                  <button
                    class="delete-btn"
                    title=${msg('Delete this review')}
                    @click=${this.deleteReview}
                  >
                    <img
                      class="delete-icon"
                      src=${deleteIcon}
                      alt=""
                      aria-hidden="true"
                    />
                  </button>
                `
              : nothing}
            <div class="top-line">
              <b>${msg('Reviewer:')}</b> ${this.reviewerTemplate} -
              ${this.starsTemplate}${this.createDateTemplate}
            </div>
            <div class="subject">
              <b>${msg('Subject: ')}</b>${this.subjectTemplate}
            </div>
            <div class="body">
              ${this.deleteOutcome
                ? html`<i>${this.deleteOutcomeMessage}</i>`
                : this.bodyTemplate}
            </div>
            ${this.truncationButtonsTemplate}
          </article>
        `;
  }

  /* Renders the review subject, truncating if necessary */
  private get subjectTemplate(): string {
    const subject = this.review?.reviewtitle;

    return this.truncateContent(subject ?? '', this.maxSubjectLength);
  }

  /* Renders the review body, truncating if necessary */
  private get bodyTemplate(): HTMLTemplateResult | typeof nothing {
    const body = this.review?.reviewbody;
    if (!body) return nothing;

    const sanitizedReview = sanitizeReviewBody(body);
    const truncatedReview = this.truncateContent(
      sanitizedReview,
      this.maxBodyLength,
    );

    return html`${unsafeHTML(this.prepReview(truncatedReview))}`;
  }

  /* Renders the More/Less button if review is truncated */
  private get truncationButtonsTemplate(): HTMLTemplateResult | typeof nothing {
    if (this.bypassTruncation) return nothing;

    const noTruncationNeeded =
      (this.review?.reviewtitle?.length ?? 0) <= this.maxSubjectLength &&
      (this.review?.reviewbody?.length ?? 0) <= this.maxBodyLength;

    if (noTruncationNeeded) return nothing;

    return this.showTruncatedContent
      ? this.lessButtonTemplate
      : this.moreButtonTemplate;
  }

  /* More button for truncation */
  private get moreButtonTemplate(): HTMLTemplateResult {
    return html`
      <button
        class="simple-link more-btn"
        @click=${() => (this.showTruncatedContent = true)}
      >
        ${msg('More...')}
      </button>
    `;
  }

  /* Less button for truncation */
  private get lessButtonTemplate(): HTMLTemplateResult {
    return html`<button
      class="simple-link less-btn"
      @click=${() => (this.showTruncatedContent = false)}
    >
      ${msg('...Less')}
    </button>`;
  }

  /**
   * Focuses the reviewer link, the review's main tab stop. A review with no link (no reviewer
   * itemname) focuses the review itself instead, which is why only that kind of review is
   * focusable from script.
   */
  focus(options?: FocusOptions): void {
    (this.reviewerLink ?? this.reviewArticle)?.focus(options);
  }

  /* Whether the reviewer's name links to their profile */
  private get hasReviewerLink(): boolean {
    return !!this.review?.reviewer_itemname;
  }

  /* Reviewer name, with hyperlink and truncation if needed */
  private get reviewerTemplate(): HTMLTemplateResult | typeof nothing {
    return !this.review
      ? nothing
      : this.hasReviewerLink
        ? html`
            <a
              href="${this.baseHost}/details/${this.review.reviewer_itemname}"
              class="reviewer-link simple-link"
              data-event-click-tracking="ItemReviews|ReviewerLink"
            >
              ${truncateScreenname(this.review.reviewer)}
            </a>
          `
        : html`${truncateScreenname(this.review.reviewer)}`;
  }

  /* Number of stars that corresponds to patron's rating */
  private get starsTemplate(): HTMLTemplateResult | typeof nothing {
    if (!this.review || !this.review.stars) return nothing;
    return html`
      <div
        class="review-stars"
        title=${msg(str`${this.review.stars} out of 5 stars`)}
      >
        ${new Array(Number(this.review.stars)).fill(null).map(
          () =>
            html`<div class="review-star">
              <img
                class="star-basic"
                src=${starBasic}
                alt=""
                aria-hidden="true"
              />
            </div>`,
        )}
      </div>
      -
    `;
  }

  /* Formats the review's date for render, adding (edited) if needed */
  private get createDateTemplate(): string | typeof nothing {
    if (!this.review?.createdate || !this.review?.reviewdate) return nothing;

    const reviewDate = new Date(this.review.reviewdate);
    const createDate = new Date(this.review.createdate);

    const prettyDate = createDate.toLocaleString('en-us', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const wasEdited = reviewDate.getTime() !== createDate.getTime();

    return wasEdited ? msg(str`${prettyDate} (edited)`) : prettyDate;
  }

  /**
   * Generates a unique ID for the review, using its createdate.
   *
   * @returns {string} The ID to render
   */
  private generateDomId(): string {
    if (!this.review?.createdate) return '';

    return `review-${Date.parse(this.review.createdate.toString())}`;
  }

  /** Truncates the review subject/body if needed */
  private truncateContent(original: string, maxLength: number): string {
    if (this.showTruncatedContent || this.bypassTruncation) return original;

    return friendlyTruncate(original, maxLength);
  }

  /**
   * Uses a set of utils in sequence to prepare a review for render,
   * including transforming inline links into anchor links
   * and collapsing internal spaces.
   *
   * @param {string} review The review to be prepped
   * @returns {string} The review prepped for render
   */
  private prepReview(review: string): string {
    return collapseSpace(linkUrlsInText(review));
  }

  /**
   * Deletes the review, following an extra confirmation.
   */
  private async deleteReview(): Promise<void> {
    if (!this.review?.reviewer || !this.identifier) return;
    if (!confirm(msg('Are you sure you want to delete this review?'))) return;

    const result = await this.activeReviewService.deleteReview({
      identifier: this.identifier,
      reviewer: this.review.reviewer,
      reviewerItemname: this.review.reviewer_itemname,
    });

    this.deleteOutcome = result.success
      ? { status: 'queued' }
      : { status: 'failed', error: result.error };
  }

  /**
   * The injected service if there is one. Otherwise one built from the deprecated `csrfToken`
   * and `baseHost`.
   */
  private get activeReviewService(): ReviewServiceInterface {
    if (this.reviewService) return this.reviewService;

    return createLegacyReviewService({
      token: this.csrfToken,
      baseHost: this.baseHost,
    });
  }

  /* The message that replaces the body once a deletion has been attempted */
  private get deleteOutcomeMessage(): string {
    if (this.deleteOutcome?.status === 'queued') {
      return msg('This review has been queued for deletion.');
    }

    return (
      this.deleteOutcome?.error ??
      msg('Sorry, we were unable to delete this review.')
    );
  }

  static get styles(): CSSResultGroup {
    return [
      tokenStyles,
      css`
        :host {
          font-family: var(
            --ia-font-stack,
            'Helvetica Neue',
            Helvetica,
            Arial,
            sans-serif
          );

          font-size: inherit;
          --container-bg-color: var(--ia-color-surface-page--);
          --container-border-color: var(--ia-color-border-strong--);
        }

        .review {
          position: relative;
          padding-right: var(--ia-space-6--);
        }

        .error {
          color: var(--error-color, var(--ia-color-text-danger--));
        }

        .top-line {
          margin-bottom: var(--ia-space-1--);
        }

        .top-line > * {
          display: inline-block;
        }

        .review-star {
          width: var(--ia-size-icon-xs--);
          display: inline-block;
        }

        .star-basic {
          display: block;
          width: 100%;
        }

        .simple-link,
        .body a {
          color: var(--link-color, var(--ia-color-text-link--));
          text-decoration: none;
          background: transparent;
          border: none;
          padding: 0px;
        }

        .simple-link:hover,
        .body a:hover {
          cursor: pointer;
          text-decoration: underline;
        }

        .subject {
          margin-bottom: var(--ia-space-1--);
        }

        .delete-btn {
          position: absolute;
          top: 0;
          right: 0;
          padding: 0;
          background: none;
          border: 0;
        }

        .delete-btn:hover {
          cursor: pointer;
        }

        .delete-icon {
          width: var(--ia-size-icon-md--);
          mix-blend-mode: multiply;
        }
      `,
    ];
  }
}
