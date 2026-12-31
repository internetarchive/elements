import { localized, msg } from '@lit/localize';
import {
  css,
  html,
  LitElement,
  nothing,
  type CSSResultGroup,
  type PropertyValues,
  type SVGTemplateResult,
  type TemplateResult,
} from 'lit';
import { property, query, queryAll, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { customElement } from '@src/utils/custom-element';

import closeIcon from '@src/icons/close';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

/** One list of choices in the menu, such as the speeds. */
export interface AVMenuSection {
  id: string;
  /** Names the section's tab and its list. */
  label: string;
  icon: SVGTemplateResult;
  /** An `action` is something to do among choices, so it's never checked */
  options: readonly { value: number; label: string; action?: boolean }[];
  /** The value of the checked option. */
  selected: number;
  /** Set where the options are things to do, so none of them is checked */
  actions?: boolean;
}

export interface AVOptionSelectDetail {
  section: string;
  value: number;
}

/**
 * The settings menu of an `<ia-av-player>`, with a tab per section when there's
 * more than one. It emits `optionselect` with the `section` and `value` chosen,
 * and `menuclose` when it asks to be closed.
 */
@customElement('ia-av-player-menu')
@localized()
export class IAAVPlayerMenu extends LitElement {
  @property({ attribute: false }) sections: readonly AVMenuSection[] = [];

  /** The id of the section to open on. Defaults to the first one. */
  @property({ type: String }) openSection?: string;

  @state() private active?: string;

  @query('[aria-checked="true"]') private checked?: HTMLButtonElement | null;

  @query('[aria-selected="true"]') private activeTab?: HTMLButtonElement | null;

  @queryAll('[role^="menuitem"]')
  private items!: NodeListOf<HTMLButtonElement>;

  private get section(): AVMenuSection | undefined {
    return (
      this.sections.find(section => section.id === this.active) ??
      this.sections[0]
    );
  }

  willUpdate(changed: PropertyValues): void {
    if (changed.has('openSection')) this.active = this.openSection;
  }

  render(): TemplateResult {
    const { section } = this;
    const tabbed = this.sections.length > 1;
    return html`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${classMap({ top: true, tabbed })}>
          ${tabbed
            ? this.tabsTemplate
            : html`<span class="section">${section?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${msg('Close')}
            @click=${this.requestClose}
          >
            ${iconBox(closeIcon)}
          </button>
        </div>
        ${section && tabbed
          ? html`<div
              role="tabpanel"
              id="panel"
              aria-labelledby="tab-${section.id}"
            >
              ${this.optionsTemplate(section)}
            </div>`
          : section && this.optionsTemplate(section)}
      </div>
    `;
  }

  private get tabsTemplate(): TemplateResult {
    const active = this.section?.id;
    return html`<div
      class="tabs"
      role="tablist"
      aria-label=${msg('Playback settings')}
    >
      ${this.sections.map(
        ({ id, label, icon }) =>
          html`<button
            type="button"
            role="tab"
            id="tab-${id}"
            aria-label=${label}
            aria-selected=${id === active ? 'true' : 'false'}
            aria-controls="panel"
            tabindex=${id === active ? '0' : '-1'}
            @click=${() => this.openTab(id)}
          >
            ${iconBox(icon)}
          </button>`,
      )}
    </div>`;
  }

  private optionsTemplate(section: AVMenuSection): TemplateResult {
    const { options, selected, actions } = section;
    // One item holds the menu's tab stop: the checked one, else the first.
    const tabStop = options.some(option => option.value === selected)
      ? selected
      : options[0]?.value;
    // A browser may make a scrolling list its own Tab stop.
    return html`<div
      class="options"
      role="menu"
      tabindex="-1"
      aria-label=${section.label}
    >
      ${options.map(
        ({ value, label, action = actions }) =>
          html`<button
            type="button"
            role=${action ? 'menuitem' : 'menuitemradio'}
            aria-checked=${action ? nothing : String(value === selected)}
            tabindex=${value === tabStop ? '0' : '-1'}
            @click=${() => this.select(section.id, value)}
          >
            ${label}
          </button>`,
      )}
    </div>`;
  }

  firstUpdated(): void {
    this.focusCurrent();
  }

  /** Moves focus to the checked option */
  focusCurrent(): void {
    const item = this.checked ?? this.items[0];
    if (!item) return;
    // Scrolls the list and not the page, which `focus` would also move.
    item.focus({ preventScroll: true });
    const list = item.parentElement!;
    const box = item.getBoundingClientRect();
    const within = list.getBoundingClientRect();
    list.scrollTop +=
      Math.max(box.bottom - within.bottom, 0) +
      Math.min(box.top - within.top, 0);
  }

  private async openTab(id: string): Promise<void> {
    this.active = id;
    await this.updateComplete;
    this.activeTab?.focus({ preventScroll: true });
  }

  private select(section: string, value: number): void {
    this.dispatchEvent(
      new CustomEvent<AVOptionSelectDetail>('optionselect', {
        detail: { section, value },
      }),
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
    const target = e.composedPath()[0] as HTMLElement;
    if (target.getAttribute('role') === 'tab') this.handleTabKey(e);
    else this.handleItemKey(e, target as HTMLButtonElement);
  }

  private handleTabKey(e: KeyboardEvent): void {
    const ids = this.sections.map(section => section.id);
    const at = ids.indexOf(this.section?.id ?? '');
    const moves: Record<string, number> = {
      ArrowLeft: (at - 1 + ids.length) % ids.length,
      ArrowRight: (at + 1) % ids.length,
      Home: 0,
      End: ids.length - 1,
    };
    if (!e.key.startsWith('Arrow') && !(e.key in moves)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key === 'ArrowDown') this.focusCurrent();
    else if (e.key in moves) void this.openTab(ids[moves[e.key]]);
  }

  private handleItemKey(e: KeyboardEvent, target: HTMLButtonElement): void {
    const items = [...this.items];
    const at = items.indexOf(target);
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

        .top.tabbed {
          padding-left: 5px;
        }

        .section {
          align-self: stretch;
          display: flex;
          align-items: center;
          border-bottom: 2px solid var(--av-player-icon-active-color--, #fff);
          color: var(--av-player-icon-active-color--, #fff);
        }

        .tabs {
          align-self: stretch;
          display: flex;
          min-width: 0;
        }

        [role='tab'] {
          position: relative;
          display: grid;
          place-items: center;
          width: 44px;
          min-width: 0;
          padding: 0;
        }

        [role='tab']:hover,
        [aria-selected='true'] {
          color: var(--av-player-icon-active-color--, #fff);
        }

        [aria-selected='true']::after {
          content: '';
          position: absolute;
          left: calc(50% - 12px);
          bottom: 0;
          width: 24px;
          height: 2px;
          background: currentColor;
        }

        .section .ia-icon,
        [role='tab'] .ia-icon {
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

        [role^='menuitem'] {
          position: relative;
          display: block;
          width: 100%;
          padding: 7px 0 7px 20px;
          font-size: 12px;
          line-height: 21px;
          text-align: left;
        }

        [role^='menuitem']:hover,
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
    'ia-av-player-menu': IAAVPlayerMenu;
  }
}
