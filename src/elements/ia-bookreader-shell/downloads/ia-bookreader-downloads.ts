import { css, html, LitElement, nothing } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import buttonStyles from '../button-styles';

/** One download format the panel offers. */
export interface BookDownloadOption {
  /** The button text, e.g. `PDF` or `LCP ePub`. */
  type: string;
  url: string;
  note?: string;
}

/**
 * The "Downloadable files" menu panel: a button per format, with a note on
 * each and an LCP software hint when an LCP format is offered.
 */
@customElement('ia-bookreader-downloads')
export class IABookreaderDownloads extends LitElement {
  @property({ type: Array }) downloads: BookDownloadOption[] = [];

  /** Days until the downloaded files expire. Nothing shows when 0. */
  @property({ type: Number }) expiration = 0;

  @property({ type: Boolean }) renderHeader = false;

  @property({ type: Boolean }) isBookProtected = false;

  get formatsCount(): TemplateResult | typeof nothing {
    const count = this.downloads.length;
    return count
      ? html`<p>${count} format${count > 1 ? 's' : ''}</p>`
      : nothing;
  }

  get loanExpiryMessage(): TemplateResult | typeof nothing {
    return this.expiration
      ? html`<h2>These files will expire in ${this.expiration} days.</h2>`
      : nothing;
  }

  /** Whether any offered format is an LCP one. */
  get hasLCPOption(): boolean {
    return this.downloads.some(option => /^LCP/.test(option.type ?? ''));
  }

  get header(): TemplateResult | typeof nothing {
    if (!this.renderHeader) {
      return nothing;
    }
    return html`
      <header>
        <h3>Downloadable files</h3>
        ${this.formatsCount}
      </header>
    `;
  }

  get installLCPSoftwareMsg(): TemplateResult {
    return html`
      <p>
        For LCP downloads, make sure you have LCP software such as
        <a
          href="https://thorium.edrlab.org/"
          rel="noopener noreferrer nofollow"
          target="_blank"
          >Thorium (desktop)</a
        >,
        <a
          href="https://apps.apple.com/us/app/cantook-by-aldiko/id1476410111"
          rel="noopener noreferrer nofollow"
          target="_blank"
          >Cantook (iOS)</a
        >
        or
        <a
          href="https://play.google.com/store/apps/details?id=com.aldiko.android"
          rel="noopener noreferrer nofollow"
          target="_blank"
          >Cantook (Android)</a
        >
        installed on your device.
      </p>
    `;
  }

  render(): TemplateResult {
    return html`
      ${this.header} ${this.loanExpiryMessage}
      <ul>
        ${this.downloads.map(
          option => html`
            <li>
              <a class="ia-button link primary" href=${option.url}
                >Get ${option.type}</a
              >
              ${option.note ? html`<p>${option.note}</p>` : nothing}
            </li>
          `,
        )}
      </ul>
      ${this.hasLCPOption ? this.installLCPSoftwareMsg : nothing}
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      css`
        :host {
          --u: var(--item-navigator-base-font-size--, 10px);
          display: block;
          height: 100%;
          padding: calc(1.5 * var(--u)) 0;
          overflow-y: auto;
          font-size: calc(1.4 * var(--u));
          box-sizing: border-box;
        }

        header {
          display: flex;
          align-items: center;
          padding: 0 calc(2 * var(--u));
        }

        header p {
          padding: 0;
          margin: 0;
          font-size: calc(1.2 * var(--u));
          font-weight: bold;
          font-style: italic;
        }

        h2 {
          font-size: calc(1.6 * var(--u));
        }

        h3 {
          padding: 0;
          margin: 0 var(--u) 0 0;
          font-size: calc(1.4 * var(--u));
        }

        ul {
          padding: 0;
          margin: 0;
          list-style: none;
        }

        p {
          margin: calc(0.3 * var(--u)) 0 0 0;
        }

        li,
        ul + p {
          padding-bottom: calc(1.2 * var(--u));
          font-size: calc(1.2 * var(--u));
          line-height: 140%;
        }

        a {
          color: inherit;
        }
      `,
      buttonStyles,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-bookreader-downloads': IABookreaderDownloads;
  }
}
