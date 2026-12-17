import type { HTMLTemplateResult, PropertyValues, CSSResultGroup } from 'lit';
import { html, css, LitElement, nothing } from 'lit';
import { property, state, query } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { localized, msg, str } from '@lit/localize';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

import DOMPurify from 'dompurify';

import type { RecaptchaManagerInterface } from '@src/services/recaptcha-manager/recaptcha-manager';
import type { RecaptchaWidgetInterface } from '@src/services/recaptcha-manager/recaptcha-widget';
import '@src/elements/ia-button/ia-button';
import { Review } from '@internetarchive/metadata-service';

import starSelected from './assets/star-selected.svg';
import starUnselected from './assets/star-unselected.svg';

import type { FetchHandlerInterface } from '@internetarchive/fetch-handler';
import type { ReviewServiceInterface } from './models';
import { createLegacyReviewService } from './legacy-review-service';
import './ia-review';
import { tokenStyles } from '@src/themes/tokens';

/**
 * Renders a form to edit a given IA review.
 */
@customElement('ia-review-form')
@localized()
export class IAReviewForm extends LitElement {
  /* The IA item being reviewed */
  @property({ type: String }) identifier?: string;

  /** Form submitter's screenname, if applicable. Defaults to "Anonymous". */
  @property({ type: String }) submitterScreenname?: string;

  /** Form submitter's itemname, if applicable */
  @property({ type: String }) submitterItemname?: string;

  /* The previous review to pre-fill, if any */
  @property({ type: Object }) oldReview?: Review;

  /* An optional unrecoverable error to pass in instead of rendering the form inputs */
  @property({ type: String }) unrecoverableError?: string;

  /* Optional max length for review subject */
  @property({ type: Number }) maxSubjectLength?: number;

  /* Optional max length for review body */
  @property({ type: Number }) maxBodyLength?: number;

  /* Handles the review submission request */
  @property({ type: Object }) reviewService?: ReviewServiceInterface;

  /**
   * The token for the review edit.
   *
   * @deprecated Supply a `reviewService` instead. Only read when `reviewService` isn't set.
   */
  @property({ type: String }) token?: string;

  /**
   * The host for archive endpoints and data.
   *
   * @deprecated Supply a `reviewService` instead. Only read when `reviewService` isn't set.
   */
  @property({ type: String }) baseHost: string = 'https://archive.org';

  /**
   * The path for the endpoint the review is submitted to.
   *
   * @deprecated Supply a `reviewService` instead. Only read when `reviewService` isn't set.
   */
  @property({ type: String }) endpointPath?: string;

  /**
   * The handler the submission goes through.
   *
   * @deprecated Supply a `reviewService` instead. Only read when `reviewService` isn't set.
   */
  @property({ type: Object }) fetchHandler?: FetchHandlerInterface;

  /* Service for activating the recaptcha challenge */
  @property({ type: Object }) recaptchaManager?: RecaptchaManagerInterface;

  /* Optionally avoid using recaptcha for the form */
  @property({ type: Boolean }) bypassRecaptcha: boolean = false;

  /* Recaptcha widget for the form */
  private recaptchaWidget?: RecaptchaWidgetInterface;

  /* Number of stars currently selected */
  @state()
  private currentStars: number = 0;

  /* Length of review subject currently filled in */
  @state()
  private currentSubjectLength: number = 0;

  /* Length of review body currently filled in */
  @state()
  private currentBodyLength: number = 0;

  /* Any recoverable error to display for the form. Will still allow submission. */
  @state()
  recoverableError?: string;

  /* A recoverable error the form raised itself, resolved to a message when it renders */
  @state()
  private formError?: 'recaptcha' | 'generic';

  /* Whether recaptcha failed to load, which blocks submission */
  @state()
  private recaptchaUnavailable: boolean = false;

  /* Whether to enable the submit button */
  @state()
  private formCanSubmit: boolean = false;

  /* Whether to show a loading indicator for the form */
  @state()
  submissionInProgress: boolean = false;

  /* The form to be submitted */
  @query('#review-form')
  private reviewForm!: HTMLFormElement;

  render() {
    return html`<form id="review-form" @submit=${this.handleSubmit}>
      ${this.unrecoverableErrorMessage
        ? this.unrecoverableErrorTemplate
        : html`
            <span class="inputs">
              ${this.starsInputTemplate} ${this.subjectInputTemplate}
              ${this.bodyInputTemplate} ${this.hiddenInputsTemplate}
            </span>
          `}
      ${this.recaptchaMessageTemplate} ${this.recoverableErrorTemplate}
      ${this.actionButtonsTemplate}
    </form>`;
  }

  protected willUpdate(changed: PropertyValues): void {
    // Fill in previous review, if provided
    if (changed.has('oldReview')) {
      this.currentStars = this.oldReview?.stars ?? 0;
      this.currentSubjectLength = this.oldReview?.reviewtitle?.length ?? 0;
      this.currentBodyLength = this.oldReview?.reviewbody?.length ?? 0;
    }

    // Set up ReCaptcha, if possible
    if (
      changed.has('recaptchaManager') &&
      !this.bypassRecaptcha &&
      this.recaptchaManager
    ) {
      this.setupRecaptcha();
    }

    // Disable form if unrecoverable error added
    if (
      changed.has('unrecoverableError') ||
      changed.has('recaptchaUnavailable')
    ) {
      this.formCanSubmit = this.checkSubmissionAllowed();
    }

    // Ensure new subject and body have correct length
    if (
      changed.has('currentSubjectLength') ||
      changed.has('currentBodyLength') ||
      changed.has('maxSubjectLength') ||
      changed.has('maxBodyLength')
    ) {
      this.formCanSubmit = this.checkSubmissionAllowed();
    }
  }

  /** Error to render instead of form inputs */
  private get unrecoverableErrorTemplate():
    | HTMLTemplateResult
    | typeof nothing {
    const message = this.unrecoverableErrorMessage;

    return message
      ? html`
          <div class="unrecoverable-error">
            <span class="error-msg">${message}</span>
          </div>
        `
      : nothing;
  }

  /** Error to render next to submit button */
  private get recoverableErrorTemplate(): HTMLTemplateResult | typeof nothing {
    const message = this.recoverableErrorMessage;

    return message
      ? html`
          <div class="recoverable-error">
            ${unsafeHTML(this.sanitizeErrorMsg(message))}
          </div>
        `
      : nothing;
  }

  /* The error that replaces the form inputs: one passed in, or recaptcha failing to load */
  private get unrecoverableErrorMessage(): string | undefined {
    if (this.unrecoverableError) return this.unrecoverableError;

    return this.recaptchaUnavailable ? this.recaptchaErrorMessage : undefined;
  }

  /* The error shown next to the submit button: one passed in or sent back, or one the form raised */
  private get recoverableErrorMessage(): string | undefined {
    if (this.recoverableError) return this.recoverableError;

    switch (this.formError) {
      case 'recaptcha':
        return this.recaptchaErrorMessage;
      case 'generic':
        return this.genericErrorMessage;
      default:
        return undefined;
    }
  }

  /* Error to show if recaptcha cannot be loaded or run */
  private get recaptchaErrorMessage(): string {
    return msg('Could not validate review. Please try again later.');
  }

  private get genericErrorMessage(): string {
    return msg(
      "There's been a temporary error. Please wait a moment and try again.",
    );
  }

  private get recaptchaMessageTemplate(): HTMLTemplateResult | typeof nothing {
    if (this.bypassRecaptcha) return nothing;

    return html`
      <span class="recaptcha-disclaimer"
        >${msg(
          html`This site is protected by reCAPTCHA and the Google
            <a
              target="_blank"
              class="inline-link"
              href="https://policies.google.com/privacy"
              >Privacy Policy</a
            >
            and
            <a
              target="_blank"
              class="inline-link"
              href="https://policies.google.com/terms"
              >Terms of Service</a
            >
            apply.`,
        )}</span
      >
    `;
  }

  /** Clickable group of stars */
  private get starsInputTemplate(): HTMLTemplateResult {
    return html`
      <div class="form-heading rating">
        <label for="stars-field">${msg('Rating (optional)')}</label>
      </div>
      <input
        type="hidden"
        name="field_stars"
        id="stars-input"
        .value=${this.currentStars.toString()}
        required
      />
      <div class="stars">
        ${[1, 2, 3, 4, 5].map(num => this.renderStar(num))}
        <button
          type="button"
          class="clear-stars-btn"
          @click=${this.handleClearBtnClicked}
        >
          ${msg('Clear')}
        </button>
      </div>
    `;
  }

  /** Subject input and character counter */
  private get subjectInputTemplate(): HTMLTemplateResult {
    return html`
      <span id="subject-input" class="input-box ${
        this.maxSubjectLength &&
        this.currentSubjectLength > this.maxSubjectLength
          ? 'error'
          : ''
      }"
      ><div class="form-heading">
        <label for="field_reviewtitle">${msg('Subject')}</label>
        ${
          this.maxSubjectLength
            ? html`<div class="char-count subject">
                ${this.currentSubjectLength}/${this.maxSubjectLength}
              </div>`
            : nothing
        }
      </div>
      <input
        type="text"
        name="field_reviewtitle"
        id="field_reviewtitle"
        .value=${this.oldReview?.reviewtitle ?? ''}
        @input=${this.handleSubjectChanged}
        required
    />${
      this.maxSubjectLength
        ? html`
            <div class="input-error">
              ${msg(
                str`Subject may only have ${this.maxSubjectLength} characters`,
              )}
            </div>
          `
        : nothing
    }</div></span>
    `;
  }

  /** Hidden inputs that carry the token and identifier of the deprecated props */
  private get hiddenInputsTemplate(): HTMLTemplateResult {
    return html`
      <input
        type="hidden"
        name="field_reviewtoken"
        .value=${this.token ?? ''}
      />
      ${this.identifier
        ? html`<input
            type="hidden"
            name="identifier"
            .value=${this.identifier}
          />`
        : nothing}
    `;
  }

  /** Body input and character counter */
  private get bodyInputTemplate(): HTMLTemplateResult {
    return html`
      <span
        id="body-input"
        class="input-box ${this.maxBodyLength &&
        this.currentBodyLength > this.maxBodyLength
          ? 'error'
          : ''}"
        ><div class="form-heading">
          <label for="field_reviewbody">${msg('Review')}</label>
          ${this.maxBodyLength
            ? html`<div class="char-count body">
                ${this.currentBodyLength}/${this.maxBodyLength}
              </div>`
            : nothing}
        </div>
        <textarea
          name="field_reviewbody"
          id="field_reviewbody"
          .value=${this.oldReview?.reviewbody ?? ''}
          rows="10"
          cols="50"
          required
          @input=${this.handleBodyChanged}
        ></textarea>
        ${this.maxBodyLength
          ? html`
              <div class="input-error">
                ${msg(
                  str`Review may only have ${this.maxBodyLength} characters`,
                )}
              </div>
            `
          : nothing}
      </span>
    `;
  }

  /** Buttons to render at bottom of form */
  private get actionButtonsTemplate(): HTMLTemplateResult {
    return html`<div class="action-btns">
      <ia-button
        mode="secondary"
        class="cancel-btn"
        data-testid="cancel-btn"
        @click=${this.cancelReviewEdit}
      >
        ${msg('Cancel')}
      </ia-button>
      <ia-button
        mode="primary"
        type="submit"
        class="submit-btn"
        .disabled=${!this.formCanSubmit}
        .loading=${this.submissionInProgress}
      >
        ${msg('Submit review')}
      </ia-button>
    </div>`;
  }

  /**
   * Renders a star icon, using its number and the current star rating
   * to determine whether it should appear selected or not
   *
   * @param {number} num The number of the current star
   * @returns {HTMLTemplateResult} The correct icon, rendered within a button
   */
  private renderStar(num: number): HTMLTemplateResult {
    const isSelected = num === this.currentStars;
    const ratingLabel =
      num === 1 ? msg('Rate 1 star') : msg(str`Rate ${num} stars`);

    return html`
      <button
        class="star star-${num}"
        title=${isSelected ? msg('Clear rating') : ratingLabel}
        @click=${(e: Event) => this.handleStarClicked(e, num)}
      >
        ${num <= this.currentStars
          ? html`<img
              class="star-selected"
              src=${starSelected}
              alt=""
              aria-hidden="true"
            />`
          : html`<img
              class="star-unselected"
              src=${starUnselected}
              alt=""
              aria-hidden="true"
            />`}
      </button>
    `;
  }

  /**
   * Sets up ReCaptcha for the form, if possible.
   *
   * On failure, replaces form inputs with the ReCaptcha error message.
   */
  private async setupRecaptcha(): Promise<void> {
    try {
      this.recaptchaWidget = await this.recaptchaManager?.getRecaptchaWidget();
    } catch {
      this.recaptchaUnavailable = true;
    }
  }

  /**
   * Uses DOMpurify to sanitize any error message before render.
   *
   * @param {string} errorMsg The error message to be sanitized
   * @returns {string} The sanitized error message
   */
  private sanitizeErrorMsg(errorMsg: string): string {
    return DOMPurify.sanitize(errorMsg, { ALLOWED_TAGS: ['a', 'b', 'br'] });
  }

  /**
   * The injected service if there is one. Otherwise one built from the deprecated props when a
   * `fetchHandler` was given, since a submission has nowhere to go without one.
   */
  private get activeReviewService(): ReviewServiceInterface | undefined {
    if (this.reviewService) return this.reviewService;
    if (!this.fetchHandler) return undefined;

    return createLegacyReviewService({
      token: this.token,
      endpointPath: this.endpointPath,
      fetchHandler: this.fetchHandler,
      baseHost: this.baseHost,
    });
  }

  /** Handles validation and recaptcha execution on form submission */
  private async handleSubmit(e: Event): Promise<void> {
    e.preventDefault();

    // Prevent disallowed or double submission
    if (!this.formCanSubmit || this.submissionInProgress) return;

    // Set loading behavior
    this.submissionInProgress = true;
    this.recoverableError = '';
    this.formError = undefined;

    // Check for HTML errors
    if (!this.reviewForm.reportValidity()) {
      return this.stopSubmission();
    }

    // A host on the deprecated props never had to supply an identifier, since the form
    // only sent one along when it had one.
    const reviewService = this.activeReviewService;
    if (!reviewService || (this.reviewService && !this.identifier)) {
      this.formError = 'generic';
      return this.stopSubmission();
    }

    try {
      let recaptchaToken: string | undefined;
      if (!this.bypassRecaptcha) {
        recaptchaToken = await this.getRecaptchaToken();
        if (!recaptchaToken) return this.handleRecaptchaError();
      }

      const result = await reviewService.submitReview({
        identifier: this.identifier ?? '',
        title: this.reviewForm.field_reviewtitle.value,
        body: this.reviewForm.field_reviewbody.value,
        stars: this.reviewForm.field_stars.value,
        recaptchaToken,
      });

      if (result?.success === true) {
        this.submissionInProgress = false;
        const newReview = this.generateSubmittedReview();

        // Emit a reviewUpdated event
        const event = new CustomEvent<Review>('reviewUpdated', {
          detail: newReview,
        });
        this.dispatchEvent(event);
      } else {
        if (result.error) this.recoverableError = result.error;
        else this.formError = 'generic';
        this.stopSubmission();
      }
    } catch (e) {
      console.error(e);
      this.formError = 'generic';
      this.stopSubmission();
    }
  }

  /**
   * Generates a review object from the submitted review,
   * for optimistic display on success.
   *
   * @returns {Review} The review to display
   */
  private generateSubmittedReview(): Review {
    const today = new Date().toDateString();

    const newReview = new Review({
      reviewtitle: this.reviewForm.field_reviewtitle.value,
      reviewbody: this.reviewForm.field_reviewbody.value,
      stars: this.reviewForm.field_stars.value,
      reviewdate: today,
      reviewer:
        this.oldReview?.reviewer ??
        this.submitterScreenname ??
        msg('Anonymous'),
      reviewer_itemname:
        this.oldReview?.reviewer_itemname ?? this.submitterItemname,
      createdate: this.dateToString(this.oldReview?.createdate) ?? today,
    });

    return newReview;
  }

  /**
   * Converts date to string if it is a Date, otherwise
   * leaves unchanged.
   */
  private dateToString(date: string | Date | undefined) {
    if (date instanceof Date) return date.toDateString();
    return date;
  }

  /**
   * Executes the ReCaptcha challenge for the form.
   * Attempts form submission on success.
   * */
  private async getRecaptchaToken(): Promise<string | undefined> {
    if (!this.recaptchaWidget) {
      this.handleRecaptchaError();
      return;
    }

    try {
      const recaptchaToken = await this.recaptchaWidget.execute();
      return recaptchaToken;
    } catch {
      this.handleRecaptchaError();
      return;
    }
  }

  /* Handles a recaptcha error during submission */
  private handleRecaptchaError(): void {
    this.formError = 'recaptcha';
    this.stopSubmission();
  }

  /* Handles canceled form submission */
  private stopSubmission(): void {
    if (this.submissionInProgress) {
      this.submissionInProgress = false;
    }
  }

  /* Emits an event to close the form */
  private cancelReviewEdit(): void {
    const event = new CustomEvent('reviewEditCanceled');
    this.dispatchEvent(event);
  }

  /* Prevents form submission and sets stars based on number clicked */
  private handleStarClicked(e: Event, num: number): void {
    e.preventDefault();
    this.setStars(num);
  }

  /* Clear stars if requested */
  private handleClearBtnClicked(e: Event): void {
    e.preventDefault();
    this.currentStars = 0;
  }

  /* Updates star count, resetting to 0 if the currently selected star is clicked */
  private setStars(num: number): void {
    this.currentStars = num === this.currentStars ? 0 : num;
  }

  /* Updates subject input length */
  private handleSubjectChanged(e: Event): void {
    const subjectInput = e.target as HTMLInputElement;
    this.currentSubjectLength = subjectInput.value.length;
  }

  /* Updates body input length */
  private handleBodyChanged(e: Event): void {
    const bodyInput = e.target as HTMLInputElement;
    this.currentBodyLength = bodyInput.value.length;
  }

  /* Checks if submission should be allowed */
  private checkSubmissionAllowed(): boolean {
    // Form must not have an unrecoverable error
    if (this.unrecoverableErrorMessage) {
      return false;
    }

    // Subject and body must not be empty
    if (!this.currentBodyLength || !this.currentSubjectLength) {
      return false;
    }

    // Subject must be correct length
    if (
      !!this.maxSubjectLength &&
      this.currentSubjectLength > this.maxSubjectLength
    ) {
      return false;
    }

    // Body must be correct length
    if (!!this.maxBodyLength && this.currentBodyLength > this.maxBodyLength) {
      return false;
    }

    return true;
  }

  static get styles(): CSSResultGroup {
    return [
      tokenStyles,
      css`
        .form-heading {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          padding-top: var(--ia-space-3--);
        }

        .form-heading.rating {
          padding-top: 0;
        }

        .form-heading label {
          font-size: var(--ia-font-size-lg--);
          font-weight: bold;
        }

        label {
          display: inline-block;
          margin-bottom: var(--ia-space-1--);
        }

        textarea,
        input[type='text'],
        .unrecoverable-error {
          padding: var(--ia-space-1--);
          width: calc(100% - 2 * var(--ia-space-1--));
          font-family: inherit;
          border-radius: var(--ia-radius-default--);
          border: var(--ia-size-border-width--) solid
            var(--container-border-color, var(--ia-color-border-strong--));
        }

        .input-box.error input,
        .input-box.error textarea {
          border: 2px solid
            var(--container-error-color, var(--ia-color-status-danger--));
        }

        .input-box.error .char-count,
        .input-error,
        .unrecoverable-error,
        .recoverable-error {
          color: var(--container-error-color, var(--ia-color-text-danger--));
        }

        .input-error {
          display: none;
        }

        .input-box.error .input-error {
          display: block;
          text-align: right;
          padding-top: var(--ia-space-1--);
        }

        .inline-link {
          color: var(--container-link-color, var(--ia-color-text-link--));
          text-decoration: none;
        }

        .inline-link:hover {
          text-decoration: underline;
        }

        .stars {
          display: flex;
          flex-direction: row;
          gap: 2px;
          align-items: center;
        }

        .star {
          all: unset;
          height: var(--ia-size-control-sm--);
          width: var(--ia-size-control-sm--);
        }

        .star-selected,
        .star-unselected {
          display: block;
          width: 100%;
          height: 100%;
        }

        .star:hover {
          cursor: pointer;
        }

        .clear-stars-btn,
        .recoverable-error a {
          padding: 0 var(--ia-space-1--);
          color: var(--container-link-color, var(--ia-color-text-link--));
          font-family: inherit;
          border: none;
          background: transparent;
          display: inline-block;
          padding-top: var(--ia-space-1--);
        }

        .clear-stars-btn:hover,
        .recoverable-error a:hover {
          cursor: pointer;
          text-decoration: underline;
        }

        .action-btns {
          width: 100%;
          display: flex;
          justify-content: flex-end;
          gap: var(--ia-space-2--);
          padding-top: var(--ia-space-3--);
        }

        .ia-button:disabled {
          opacity: 0.75;
        }

        .ia-button:disabled:hover {
          cursor: not-allowed;
        }

        .unrecoverable-error {
          min-height: 50px;
          padding: var(--ia-space-1--);
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background-color: var(
            --container-bg-color,
            var(--ia-color-surface-page--)
          );
        }

        .recaptcha-disclaimer {
          font-size: var(--ia-font-size-sm--);
        }

        @media only screen and (max-width: 350px) {
          .action-btns {
            flex-direction: column-reverse;
            align-items: center;
          }
        }
      `,
    ];
  }
}
