import type { CSSResultGroup } from 'lit';
import { css, html } from 'lit';
import TrackedElement from './tracked-element';
import { property, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import type { IATopNavConfig } from './models';
import { TOPNAV_MOBILE_BREAKPOINT } from './models';
import { defaultTopNavConfig } from './data/menus';
import themeStyles from '@src/themes/theme-styles';
import { localized, msg } from '@lit/localize';
import topnavFocusStyles from './focus-styles';

@customElement('ia-topnav-save-page-form')
@localized()
export class SavePageForm extends TrackedElement {
  @property({ type: Object }) config: IATopNavConfig = defaultTopNavConfig;

  @state() inputValid = true;

  render() {
    return html`
      <form
        action="//web.archive.org/save"
        method="post"
        data-event-submit-tracking="${this.config.eventCategory}|SavePageSubmit"
        @submit=${this.validateURL}
      >
        <h3>${msg('Save Page Now')}</h3>
        <p>
          ${msg(
            'Capture a web page as it appears now for use as a trusted citation in the future.',
          )}
        </p>
        <div>
          <input
            type="text"
            aria-label=${msg('Enter a URL to save')}
            name="url_preload"
            id="url_preload"
            placeholder="https://"
          />
          <input type="submit" value=${msg('Save')} />
        </div>
        <p class=${this.errorClass}>
          ${msg('Please enter a valid web address')}
        </p>
      </form>
    `;
  }

  private validateURL(e: SubmitEvent) {
    const target = e.target as HTMLFormElement;
    const urlInput = target.querySelector(
      '[name="url_preload"]',
    ) as HTMLInputElement;
    const valid = /\..{2,}$/.test(urlInput.value);

    if (!valid) {
      e.preventDefault();
      this.inputValid = false;
      return;
    }
    this.inputValid = true;
    this.trackSubmit(e);
  }

  get errorClass() {
    return `error${this.inputValid ? '' : ' visible'}`;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      topnavFocusStyles,
      css`
        div {
          display: grid;
          grid-template-columns: 1fr auto;
          grid-column-gap: calc(8 * var(--topnavUnit--));
          margin: 0;
          padding: 0;
          border: none;
        }

        input[type='text'] {
          width: 100%;
          height: calc(30 * var(--topnavUnit--));
          box-sizing: border-box;
          border: 1px solid var(--savePageInputBorder);
          border-radius: calc(5 * var(--topnavUnit--));
          color: var(--grey13);
          font-size: inherit;
        }

        input[type='submit'] {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          padding: calc(4 * var(--topnavUnit--)) calc(8 * var(--topnavUnit--));
          font: normal calc(13 * var(--topnavUnit--)) var(--themeFontFamily);
          text-transform: uppercase;
          color: var(--savePageSubmitText);
          border: none;
          border-radius: 16px;
          background: var(--savePageSubmitBg);
          cursor: pointer;
        }

        .error {
          display: none;
          margin-top: calc(5 * var(--topnavUnit--));
          font-weight: bold;
          color: var(--savePageErrorText);
        }

        .visible {
          display: block;
        }

        @media (min-width: ${TOPNAV_MOBILE_BREAKPOINT}px) {
          h3 {
            margin-top: 0;
            font: normal 100 calc(16 * var(--topnavUnit--))
              var(--themeFontFamily);
          }
        }
      `,
    ];
  }
}
