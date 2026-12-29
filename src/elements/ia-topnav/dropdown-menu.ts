import type { CSSResultGroup, PropertyValues, TemplateResult } from 'lit';
import { css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';

import uploadUnpaddedIcon from '@src/icons/topnav-upload-unpadded';
import { defaultTopNavConfig } from './data/menus';
import { formatUrl, makeBooleanString } from './lib/helpers';
import type { IATopNavConfig, IATopNavLink } from './models';
import { TOPNAV_MOBILE_BREAKPOINT } from './models';
import TrackedElement from './tracked-element';
import { ifDefined } from 'lit/directives/if-defined.js';
import KeyboardNavigation from './lib/keyboard-navigation';
import themeStyles from '@src/themes/theme-styles';
import { localized, msg, str } from '@lit/localize';
import topnavFocusStyles from './focus-styles';

@localized()
export default class DropdownMenu extends TrackedElement {
  @property({ type: String }) baseHost = '';
  @property({ type: Object }) config: IATopNavConfig = defaultTopNavConfig;
  @property({ type: Array }) menuItems: IATopNavLink[] | IATopNavLink[][] = [];
  @property({ type: Boolean }) animated = false;
  @property({ type: Boolean }) open = false;

  private previousKeydownListener?: // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (this: HTMLElement, ev: KeyboardEvent) => any;

  updated(props: PropertyValues) {
    if (props.has('open') && this.open) {
      const container = this.shadowRoot?.querySelector(
        '.nav-container',
      ) as HTMLElement;

      if (container) {
        const keyboardNavigation = new KeyboardNavigation(
          container,
          'usermenu',
        );
        this.addEventListener('keydown', keyboardNavigation.handleKeyDown);
        if (this.previousKeydownListener) {
          this.removeEventListener('keydown', this.previousKeydownListener);
        }
        this.previousKeydownListener = keyboardNavigation.handleKeyDown;
      }
    }
  }

  render() {
    return html`
      <div class="nav-container">
        <nav
          class="${this.menuClass}"
          aria-hidden="${makeBooleanString(!this.open)}"
          aria-expanded="${makeBooleanString(this.open)}"
        >
          <ul>
            ${this.dropdownItems}
          </ul>
        </nav>
      </div>
    `;
  }

  get dropdownItems() {
    if (!this.menuItems) return nothing;

    if (!Array.isArray(this.menuItems[0])) {
      const submenu = this.menuItems as IATopNavLink[];
      return this.dropdownSection(submenu);
    }
    return this.menuItems.map((submenu, i) => {
      const joiner = i ? DropdownMenu.dropdownDivider : html``;
      if (!Array.isArray(submenu)) {
        return;
      }
      return [joiner, ...this.dropdownSection(submenu)];
    });
  }

  static get dropdownDivider() {
    return html`<li class="divider"></li>`;
  }

  private dropdownSection(submenu: IATopNavLink[]): TemplateResult[] {
    return submenu.map(
      item => html`
        <li>
          ${item.url
            ? this.dropdownLink(item)
            : DropdownMenu.dropdownText(item)}
        </li>
      `,
    );
  }

  dropdownLink(link: IATopNavLink): TemplateResult {
    const calloutText = this.config?.callouts?.[link.key ?? link.title];
    const isMobileUpload = link.class === 'mobile-upload';
    const isTabbable = this.open && !isMobileUpload;

    return html`<a
      href="${formatUrl(link.url, this.baseHost)}"
      class=${ifDefined(link.class)}
      tabindex="${isTabbable ? '' : '-1'}"
      @click=${this.trackClick}
      data-event-click-tracking="${this.config
        ?.eventCategory}|Nav${link.analyticsEvent}"
      aria-label=${calloutText ? msg(str`New feature: ${link.title}`) : nothing}
    >
      ${isMobileUpload ? uploadUnpaddedIcon : nothing} ${link.title}
      ${calloutText
        ? html`<span class="callout" aria-hidden="true">${calloutText}</span>`
        : nothing}
    </a>`;
  }

  static dropdownText(item: IATopNavLink) {
    return html`<span class="info-item">${item.title}</span>`;
  }

  get menuClass() {
    if (this.open) return 'open';
    if (this.animated) return 'closed';
    return 'initial';
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      topnavFocusStyles,
      css`
        :host {
          /*
           * Where the menu parks when closed. Nothing sets it today, so the
           * fallback is what actually applies.
           */
          --topnav-dropdown-closed-top--: var(--topOffset, -1500px);
          /*
           * Set imperatively by ia-topnav once it has measured the account
           * button, so the dropdown lines up with the icon that opened it.
           */
          --topnav-dropdown-right--: var(--dropdownMenuRight, 0);
        }

        .nav-container {
          position: relative;
        }

        nav {
          position: absolute;
          right: 0;
          z-index: 4;
          overflow: hidden;
          font-size: calc(16 * var(--topnavUnit--));
          background-color: var(--dropdownMenuBg);
          transition-property: top;
          transition-duration: 0.2s;
          transition-timing-function: ease;
        }

        .initial,
        .closed {
          top: var(--topnav-dropdown-closed-top--);
        }

        .closed {
          transition-duration: 0.5s;
        }

        .open {
          max-width: 100vw;
          overflow: auto;
        }

        h3 {
          padding: calc(6 * var(--topnavUnit--)) calc(20 * var(--topnavUnit--));
          margin: 0;
          font-size: inherit;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        ul {
          padding: calc(4 * var(--topnavUnit--)) 0 calc(7 * var(--topnavUnit--))
            0;
          margin: 0;
          list-style: none;
          /* viewport height - nav height + bottom nav border */
          max-height: calc(100vh - (72 * var(--topnavUnit--)) + 1px);
          overflow: auto;
          box-sizing: border-box;
        }

        .divider {
          margin: calc(5 * var(--topnavUnit--)) 0;
          border-bottom: 1px solid var(--dropdownMenuDivider);
        }

        a,
        .info-item {
          display: block;
          color: var(--primaryTextColor);
          text-decoration: none;
          padding: calc(10 * var(--topnavUnit--)) calc(20 * var(--topnavUnit--));
        }

        /* A row's ring sits inside it: the scrolling list would clip one
           drawn outside. */
        a {
          --topnav-focus-offset: calc(-1 * var(--ia-size-focus-ring--));
          --topnav-focus-band: var(--ia-shadow-focus-band-inverse--);
        }

        .info-item {
          font-size: 0.8em;
          color: var(--dropdownMenuInfoItem);
        }

        .callout {
          display: inline-block;
          margin-left: 10px;
          padding: 0 5px;
          border-radius: 2px;
          background: #fee257;
          color: #2c2c2c;
          font-size: calc(14 * var(--topnavUnit--));
          font-weight: bold;
          white-space: nowrap;
        }

        a.mobile-upload {
          display: flex;
          justify-content: left;
          align-items: center;
        }
        a.mobile-upload svg {
          color: var(--white);
          margin-right: calc(10 * var(--topnavUnit--));
          height: calc(14 * var(--topnavUnit--));
          width: calc(14 * var(--topnavUnit--));
        }

        @media (min-width: ${TOPNAV_MOBILE_BREAKPOINT}px) {
          nav {
            display: flex;
            overflow: visible;
            top: 0;
            left: auto;
            right: var(--topnav-dropdown-right--);
            z-index: 5;
            transition: opacity 0.2s ease-in-out;
            font-size: calc(14 * var(--topnavUnit--));
            /* The menu spec's dark panel, one family with the dropdown. */
            border-radius: calc(4 * var(--topnavUnit--));
            background: var(--ia-color-surface-inverse--);
            box-shadow: var(--ia-shadow-overlay--);
          }

          nav:after {
            position: absolute;
            right: 7px;
            top: -7px;
            width: 12px;
            height: 7px;
            box-sizing: border-box;
            color: var(--ia-color-surface-inverse--);
            content: '';
            border-bottom: 7px solid currentColor;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
          }

          h3 {
            display: none;
          }

          ul {
            /* viewport height - nav height + bottom nav border */
            max-height: calc(100vh - (85 * var(--topnavUnit--)) + 1px);
          }

          .divider {
            border-bottom-color: var(--dropdownMenuDivider);
          }

          a {
            display: flex;
            align-items: center;
            box-sizing: border-box;
            min-height: calc(30 * var(--topnavUnit--));
            padding: calc(5 * var(--topnavUnit--))
              calc(20 * var(--topnavUnit--));
            color: var(--inverseTextColor);
          }

          /* In flow beside the label: absolute in a flex row lands it over
             the label's start. */
          .callout {
            position: static;
          }

          .info-item {
            padding: calc(5 * var(--topnavUnit--))
              calc(20 * var(--topnavUnit--));
            font-size: 0.8em;
            color: var(--inverseDropdownMenuInfoItem);
          }

          /* Hover lays the overlay on the row, instantly. */
          a:hover,
          a:active,
          a:focus-visible {
            color: var(--linkHoverColor);
            background-color: var(--linkColor);
            background-image: linear-gradient(
              var(--ia-color-hover-overlay-inverse--),
              var(--ia-color-hover-overlay-inverse--)
            );
          }

          .initial,
          .closed {
            opacity: 0;
            transition-duration: 0.2s;
          }

          .open {
            opacity: 1;
            overflow: visible;
          }

          a.mobile-upload {
            display: none;
          }
        }

        /* Every row is at least 44px tall to a finger, whatever the
           topnav's own scale. */
        @media (pointer: coarse) {
          a {
            display: flex;
            align-items: center;
            box-sizing: border-box;
            min-height: var(--ia-size-target-min--);
          }
        }
      `,
    ];
  }
}
