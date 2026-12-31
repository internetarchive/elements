import { localized, msg } from '@lit/localize';
import {
  css,
  html,
  LitElement,
  type CSSResultGroup,
  type TemplateResult,
} from 'lit';
import { property, query } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import closeIcon from '@src/icons/close';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

import { AV_KEY_SHORTCUTS } from './av-key-action';
import type { AVMediaType } from './models';

/** The keyboard shortcuts dialog of an `<ia-av-player>`. */
@customElement('ia-av-player-shortcuts')
@localized()
export class IAAVPlayerShortcuts extends LitElement {
  /** Which player's keys to list */
  @property({ type: String, attribute: 'media-type' })
  mediaType: AVMediaType = 'audio';

  /** Whether to list the keys that loop a section */
  @property({ type: Boolean }) loopAvailable = true;

  @query('dialog') private dialog!: HTMLDialogElement;

  private returnTo: HTMLElement | null = null;

  /** Opens the dialog; focus goes to `returnTo` when it closes */
  open(returnTo: HTMLElement | null = null): void {
    if (this.dialog.open) return;
    this.returnTo = returnTo;
    this.dialog.showModal();
  }

  close(): void {
    this.dialog?.close();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.returnTo = null;
    this.close();
  }

  render(): TemplateResult {
    return html`<dialog
      aria-labelledby="title"
      @click=${this.handleClick}
      @close=${() => this.returnTo?.focus({ preventScroll: true })}
    >
      <div class="content">
        <button
          type="button"
          class="close"
          aria-label=${msg('Close')}
          @click=${this.close}
        >
          ${iconBox(closeIcon)}
        </button>
        <h2 id="title">${msg('Keyboard shortcuts')}</h2>
        <dl>
          ${AV_KEY_SHORTCUTS.filter(
            ({ videoOnly, loopOnly }) =>
              (!videoOnly || this.mediaType === 'video') &&
              (!loopOnly || this.loopAvailable),
          ).map(
            ({ key, label }) =>
              html`<div>
                <dt>${label()}</dt>
                <dd><kbd>${key()}</kbd></dd>
              </div>`,
          )}
        </dl>
      </div>
    </dialog>`;
  }

  /** A press on the backdrop lands on the dialog itself */
  private handleClick(e: Event): void {
    if (e.target === this.dialog) this.close();
  }

  static get styles(): CSSResultGroup {
    return [
      iconBoxStyles,
      css`
        dialog {
          width: 284px;
          max-width: calc(100% - 20px);
          box-sizing: border-box;
          padding: 0;
          border: 0;
          background: #262626;
          color: #fff;
          font-family: Arial, sans-serif;
          font-size: 12px;
        }

        dialog::backdrop {
          background: rgba(0, 0, 0, 0.5);
        }

        .content {
          padding: 10px 25px 20px;
        }

        .close {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          margin: 0 -15px 0 auto;
          padding: 0;
          border: 0;
          background: none;
          color: inherit;
          cursor: pointer;
        }

        .close:focus-visible {
          outline: 2px solid var(--av-player-focus-color--, #5b9dff);
        }

        .close .ia-icon {
          width: 24px;
          height: 24px;
        }

        h2 {
          margin: 5px 0 15px;
          font-size: 12px;
        }

        dl {
          margin: 0;
          padding: 0 10px;
        }

        dl div {
          display: flex;
          justify-content: space-between;
          align-items: center;
          min-height: 36px;
        }

        dd {
          margin: 0;
        }

        kbd {
          display: inline-block;
          box-sizing: border-box;
          min-width: 26px;
          padding: 6px 10px;
          background: #fff;
          color: #262626;
          font-family: inherit;
          text-align: center;
          text-transform: uppercase;
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-shortcuts': IAAVPlayerShortcuts;
  }
}
