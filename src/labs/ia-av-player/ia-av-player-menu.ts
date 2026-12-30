import { localized, msg } from '@lit/localize';
import {
  css,
  html,
  LitElement,
  type CSSResultGroup,
  type TemplateResult,
} from 'lit';
import { property, query, queryAll } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import closeIcon from '@src/icons/close';
import speedIcon from '@src/icons/playback-speed';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

import { DEFAULT_PLAYBACK_RATES } from './constants';

/**
 * The settings menu of an `<ia-av-player>`. It emits `rateselect` with the
 * chosen `rate`, and `menuclose` when it asks to be closed.
 */
@customElement('ia-av-player-menu')
@localized()
export class IAAvPlayerMenu extends LitElement {
  @property({ attribute: false }) rates: readonly number[] =
    DEFAULT_PLAYBACK_RATES;

  @property({ type: Number }) rate = 1;

  @query('[aria-checked="true"]') private checked?: HTMLButtonElement | null;

  @queryAll('[role="menuitemradio"]')
  private items!: NodeListOf<HTMLButtonElement>;

  render(): TemplateResult {
    return html`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class="top">
          <span class="section">${iconBox(speedIcon)}</span>
          <button
            type="button"
            class="close"
            aria-label=${msg('Close')}
            @click=${this.requestClose}
          >
            ${iconBox(closeIcon)}
          </button>
        </div>
        <div class="options" role="menu" aria-label=${msg('Playback speed')}>
          ${this.rates.map(rate => this.optionTemplate(rate))}
        </div>
      </div>
    `;
  }

  private optionTemplate(rate: number): TemplateResult {
    const checked = rate === this.rate;
    // One item holds the menu's tab stop: the checked one, else the first.
    const tabStop = this.rates.includes(this.rate) ? this.rate : this.rates[0];
    return html`<button
      type="button"
      role="menuitemradio"
      aria-checked=${checked ? 'true' : 'false'}
      tabindex=${rate === tabStop ? '0' : '-1'}
      @click=${() => this.select(rate)}
    >
      ${rate}x
    </button>`;
  }

  firstUpdated(): void {
    this.focusCurrent();
  }

  /** Moves focus to the checked speed */
  focusCurrent(): void {
    (this.checked ?? this.items[0])?.focus({ preventScroll: true });
  }

  private select(rate: number): void {
    this.dispatchEvent(
      new CustomEvent<{ rate: number }>('rateselect', { detail: { rate } }),
    );
  }

  private requestClose(): void {
    this.dispatchEvent(new CustomEvent('menuclose'));
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.requestClose();
      return;
    }
    const items = [...this.items];
    const at = items.indexOf(e.composedPath()[0] as HTMLButtonElement);
    if (at < 0) return;

    const moves: Record<string, number> = {
      ArrowUp: (at - 1 + items.length) % items.length,
      ArrowDown: (at + 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    // Every arrow stays in the menu, so nothing behind it reacts.
    if (e.key.startsWith('Arrow') || e.key in moves) {
      e.preventDefault();
      e.stopPropagation();
      items[moves[e.key] ?? at].focus();
    }
  }

  static get styles(): CSSResultGroup {
    return [
      iconBoxStyles,
      css`
        :host {
          display: block;
          color: var(--av-player-icon-color--, rgba(255, 255, 255, 0.8));
        }

        .menu {
          background: var(--av-player-menu-color--, #262626);
          border-top: 1px solid #aaa;
        }

        .top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 47px;
          padding: 0 10px 0 15px;
          background: rgba(0, 0, 0, 0.4);
        }

        .section {
          align-self: stretch;
          display: flex;
          align-items: center;
          border-bottom: 2px solid var(--av-player-icon-active-color--, #fff);
          color: var(--av-player-icon-active-color--, #fff);
        }

        .section .ia-icon {
          width: 22px;
          height: 24px;
        }

        button {
          border: 0;
          background: none;
          color: inherit;
          font-family: inherit;
          cursor: pointer;
        }

        button:focus-visible {
          outline: 2px solid var(--av-player-focus-color--, #5b9dff);
          outline-offset: -2px;
        }

        .close {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
        }

        .close .ia-icon {
          width: 24px;
          height: 24px;
        }

        .options {
          max-height: var(--av-player-menu-options-max-height--, 250px);
          overflow-y: auto;
          padding: 5px 0;
        }

        [role='menuitemradio'] {
          position: relative;
          display: block;
          width: 100%;
          padding: 7px 0 7px 20px;
          font-size: 12px;
          line-height: 21px;
          text-align: left;
        }

        [role='menuitemradio']:hover,
        [aria-checked='true'] {
          color: var(--av-player-icon-active-color--, #fff);
        }

        [aria-checked='true'] {
          font-weight: bold;
        }

        [aria-checked='true']::before {
          content: '';
          position: absolute;
          left: 9px;
          top: 15px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: currentColor;
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-menu': IAAvPlayerMenu;
  }
}
