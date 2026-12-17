import type { CSSResultGroup, PropertyValues } from 'lit';
import { css, html, nothing } from 'lit';
import TrackedElement from './tracked-element';
import donateUnpaddedIcon from '@src/icons/topnav-donate-unpadded';
import iaLogoIcon from '@src/icons/topnav-ia-logo';
import searchIcon from '@src/icons/topnav-search';
import uploadIcon from '@src/icons/topnav-upload';
import wordmarkStackedIcon from '@src/icons/topnav-wordmark-stacked';
import './ia-topnav-icon-hamburger';
import './ia-topnav-login-button';
import type { LoginButton } from './ia-topnav-login-button';
import './ia-topnav-media-menu';
import '@src/elements/ia-sr-only-text/ia-sr-only-text';
import { formatUrl } from './lib/helpers';
import { property, query, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import type { IATopNavConfig, IATopNavSecondIdentitySlotMode } from './models';
import { TOPNAV_MOBILE_BREAKPOINT } from './models';
import { defaultTopNavConfig } from './data/menus';
import themeStyles from '@src/themes/theme-styles';
import { localized, msg, str } from '@lit/localize';
import topnavFocusStyles from './focus-styles';

@customElement('ia-topnav-primary-nav')
@localized()
export class PrimaryNav extends TrackedElement {
  @property({ type: String }) mediaBaseHost = 'https://archive.org';
  @property({ type: String }) baseHost = '';
  @property({ type: String }) uploadUrl = '/upload';
  @property({ type: Boolean }) hideSearch = false;
  @property({ type: Object }) config: IATopNavConfig = defaultTopNavConfig;
  @property({ type: String }) openMenu = '';
  @property({ type: String }) screenName = '';
  @property({ type: String })
  secondIdentitySlotMode: IATopNavSecondIdentitySlotMode = '';
  @property({ type: String }) selectedMenuOption = '';
  @property({ type: Boolean }) signedOutMenuOpen = false;
  @property({ type: Boolean }) userMenuOpen = false;
  @property({ type: Boolean }) mediaMenuAnimate = false;
  @property({ type: String }) username = '';
  @property({ type: String }) userProfileImagePath = '';
  @property({ type: Object }) currentTab:
    | { mediatype: string; moveTo: string }
    | undefined;
  signedOutMenuToggled: unknown;

  /** True below the topnav breakpoint, where the language picker lives in the main menu. */
  @state() private mobileLayout = false;

  private mobileQuery = window.matchMedia(
    `(max-width: ${TOPNAV_MOBILE_BREAKPOINT - 1}px)`,
  );

  private readonly handleMobileQueryChange = () => {
    this.mobileLayout = this.mobileQuery.matches;
  };

  connectedCallback() {
    super.connectedCallback();
    this.mobileLayout = this.mobileQuery.matches;
    this.mobileQuery.addEventListener('change', this.handleMobileQueryChange);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.mobileQuery.removeEventListener(
      'change',
      this.handleMobileQueryChange,
    );
  }

  @query('button.user-menu') private userMenuButton?: HTMLButtonElement;
  @query('ia-topnav-login-button') private loginButton?: HTMLElement;

  updated(props: PropertyValues) {
    if (props.has('currentTab')) {
      // early return
      if (!this.currentTab || Object.keys(this.currentTab).length === 0)
        return nothing;

      const isUserMenuTab =
        this.currentTab && this.currentTab.mediatype === 'usermenu';
      if (isUserMenuTab) {
        const mediaButtons = Array.from(
          this.shadowRoot
            ?.querySelector('ia-topnav-media-menu')
            ?.shadowRoot?.querySelectorAll('ia-topnav-media-button') ?? [],
        );
        const lastMediaButton = mediaButtons.filter(element => {
          return element.shadowRoot
            ?.querySelector('a')
            ?.classList.contains('images');
        });

        let nextElement;
        if (this.username) {
          nextElement = this.shadowRoot?.querySelector('a.upload');
        } else {
          nextElement = this.shadowRoot
            ?.querySelector('ia-topnav-login-button')
            ?.shadowRoot?.querySelector('span a');
        }

        const menuItemElement =
          lastMediaButton[0]?.shadowRoot?.querySelector('a.menu-item');

        const focusElement =
          this.currentTab.moveTo === 'next' ? nextElement : menuItemElement;

        if (focusElement) {
          (focusElement as HTMLElement).focus();
        }
      } else if (this.currentTab.moveTo === 'next') {
        if (this.shadowRoot?.querySelector('.user-menu')) {
          (this.shadowRoot?.querySelector('.user-menu') as HTMLElement).focus();
        } else {
          (
            this.shadowRoot
              ?.querySelector('ia-topnav-login-button')
              ?.shadowRoot?.querySelectorAll('span a')[0] as HTMLElement
          )?.focus();
        }
      }
    }
  }

  render() {
    // const mediaMenuTabIndex = this.openMenu === 'media' ? '' : '-1';
    const hamburgerLabel =
      this.openMenu === 'media'
        ? msg('Close main menu')
        : msg('Open main menu');
    return html`
      <nav class=${this.hideSearch ? 'hide-search' : ''}>
        <button
          class="hamburger"
          @click="${this.toggleMediaMenu}"
          data-event-click-tracking="${this.config?.eventCategory}|NavHamburger"
          title=${hamburgerLabel}
          aria-label=${hamburgerLabel}
        >
          <ia-topnav-icon-hamburger
            ?active=${this.openMenu === 'media'}
          ></ia-topnav-icon-hamburger>
        </button>

        <div class=${`branding ${this.secondLogoClass}`}>
          <a
            .href=${formatUrl('/' as string & Location, this.baseHost)}
            @click=${this.trackClick}
            data-event-click-tracking="${this.config?.eventCategory}|NavHome"
            title=${msg('Go home')}
            aria-label="Internet Archive"
            class="link-home"
            >${iaLogoIcon}${wordmarkStackedIcon}</a
          >
          ${this.secondLogoSlot}
        </div>
        <ia-topnav-media-menu
          .baseHost=${this.baseHost}
          .config=${this.config}
          ?mediaMenuAnimate=${this.mediaMenuAnimate}
          .selectedMenuOption=${this.selectedMenuOption}
          .openMenu=${this.openMenu}
          .currentTab=${this.currentTab}
        >
          ${this.mobileLanguagePickerSlot}
        </ia-topnav-media-menu>
        ${this.searchSlotContainer}
        <div class="right-side-section">
          ${this.mobileDonateHeart} ${this.userStateTemplate}
          ${this.uploadButtonTemplate} ${this.searchMenu}
          ${this.desktopLanguagePickerSlot}
        </div>
      </nav>
    `;
  }

  /** Distance (px) from this element's right edge to the right edge of the account dropdown toggle. */
  getAccountDropdownOffset(): number {
    const hostRect = this.getBoundingClientRect();

    if (this.userMenuButton) {
      return hostRect.right - this.userMenuButton.getBoundingClientRect().right;
    }

    if (this.loginButton) {
      const loginRect = this.loginButton.getBoundingClientRect();
      const innerOffset = (
        this.loginButton as LoginButton
      ).getDropdownToggleOffset();
      return hostRect.right - loginRect.right + innerOffset;
    }

    return 0;
  }

  toggleMediaMenu(e: Event) {
    this.trackClick(e);
    this.dispatchEvent(
      new CustomEvent('menuToggled', {
        detail: {
          menuName: 'media',
        },
      }),
    );
  }

  toggleSearchMenu(e: Event) {
    this.trackClick(e);
    this.dispatchEvent(
      new CustomEvent('menuToggled', {
        detail: {
          menuName: 'search',
        },
      }),
    );
  }

  toggleUserMenu(e: Event) {
    this.trackClick(e);
    this.dispatchEvent(
      new CustomEvent('menuToggled', {
        detail: {
          menuName: 'user',
        },
      }),
    );
  }

  get userIcon() {
    const userMenuClass = this.openMenu === 'user' ? 'active' : '';
    const userMenuToolTip =
      this.openMenu === 'user'
        ? msg('Close user menu')
        : msg('Expand user menu');

    return html`
      <button
        class="user-menu ${userMenuClass}"
        title="${userMenuToolTip}"
        @click="${this.toggleUserMenu}"
        data-event-click-tracking="${this.config?.eventCategory}|NavUserMenu"
      >
        <img
          src="${this.mediaBaseHost}${this.userProfileImagePath}"
          alt=${msg(str`Profile picture for ${this.screenName}`)}
        />
        <span class="screen-name" dir="auto">${this.screenName}</span>
      </button>
    `;
  }

  get loginIcon() {
    return html`
      <ia-topnav-login-button
        .baseHost=${this.baseHost}
        .config=${this.config}
        .dropdownOpen=${this.signedOutMenuOpen}
        .openMenu=${this.openMenu}
        @signedOutMenuToggled=${this.signedOutMenuToggled}
      ></ia-topnav-login-button>
    `;
  }

  get searchMenuOpen() {
    return this.openMenu === 'search';
  }

  get allowSecondaryIcon() {
    return this.secondIdentitySlotMode === 'allow';
  }

  /**
   * The search slot container, rendered between ia-topnav-media-menu and
   * right-side-section so it sits left of the Upload button on desktop.
   */
  get searchSlotContainer() {
    if (this.hideSearch) return nothing;
    return html`
      <div class="search-container ${this.searchMenuOpen ? 'open' : ''}">
        <slot name="search"></slot>
      </div>
    `;
  }

  get searchMenu() {
    if (this.hideSearch) return nothing;

    return html`
      <button
        class="search-trigger"
        @click="${this.toggleSearchMenu}"
        data-event-click-tracking="${this.config?.eventCategory}|NavSearchOpen"
        aria-label=${msg('Search')}
      >
        ${searchIcon}
      </button>
    `;
  }

  get mobileDonateHeart() {
    return html`
      <a
        class="mobile-donate-link"
        .href=${formatUrl(
          '/donate/?origin=iawww-mbhrt' as string & Location,
          this.baseHost,
        )}
      >
        ${donateUnpaddedIcon}
        <ia-sr-only-text>${msg('Donate to the archive')}</ia-sr-only-text>
      </a>
    `;
  }

  /** The picker sits at the far right of the bar on desktop. */
  get desktopLanguagePickerSlot() {
    if (this.mobileLayout) return nothing;
    return html`<slot name="language-picker"></slot>`;
  }

  /** On mobile the picker is the last row of the main menu. */
  get mobileLanguagePickerSlot() {
    if (!this.mobileLayout) return nothing;
    return html`<slot name="language-picker" slot="language-picker"></slot>`;
  }

  get uploadButtonTemplate() {
    return html` <a
      .href="${formatUrl(
        (this.uploadUrl || '/upload') as string & Location,
        this.baseHost,
      )}"
      class="upload"
      aria-label=${msg('Upload')}
      @focus=${this.toggleMediaMenu}
    >
      ${uploadIcon}
      <span>${msg('Upload')}</span>
    </a>`;
  }

  get userStateTemplate() {
    return html`<div class="user-info">
      ${this.username ? this.userIcon : this.loginIcon}
    </div>`;
  }

  get secondLogoSlot() {
    return this.allowSecondaryIcon
      ? html`
          <slot name="opt-sec-logo"></slot>
          <slot name="opt-sec-logo-mobile"></slot>
        `
      : nothing;
  }

  get secondLogoClass() {
    return this.allowSecondaryIcon ? 'second-logo' : '';
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      topnavFocusStyles,
      css`
        /* The bar would clip a ring drawn outside its items, so it goes inside,
           with its band. */
        :host {
          --topnav-focus-offset: calc(-1 * var(--ia-size-focus-ring--));
          --topnav-focus-band: var(--ia-shadow-focus-band-inverse--);
        }

        nav {
          position: relative;
          display: flex;
          height: calc(40 * var(--topnavUnit--));
          grid-template-areas: 'hamburger empty heart search user';
          -ms-grid-columns: calc(40 * var(--topnavUnit--))
            minmax(calc(10 * var(--topnavUnit--)), 100%)
            calc(40 * var(--topnavUnit--)) calc(40 * var(--topnavUnit--))
            calc(40 * var(--topnavUnit--));
          grid-template-columns:
            calc(40 * var(--topnavUnit--)) auto calc(40 * var(--topnavUnit--))
            calc(40 * var(--topnavUnit--)) calc(40 * var(--topnavUnit--));
          -ms-grid-rows: 100%;
          grid-template-rows: 100%;
          background: var(--primaryNavBg);
          border-bottom: 1px solid var(--primaryNavBottomBorder);
        }

        nav.hide-search {
          grid-template-areas: 'hamburger empty heart user';
          -ms-grid-columns: calc(40 * var(--topnavUnit--))
            minmax(calc(10 * var(--topnavUnit--)), 100%)
            calc(40 * var(--topnavUnit--)) calc(40 * var(--topnavUnit--));
          grid-template-columns:
            calc(40 * var(--topnavUnit--)) auto calc(40 * var(--topnavUnit--))
            calc(40 * var(--topnavUnit--));
        }

        .right-side-section {
          display: flex;
          margin-left: auto;
          user-select: none;
        }
        button {
          background: none;
          color: inherit;
          border: none;
          font: inherit;
          cursor: pointer;
        }

        .branding {
          position: static;
          float: left;
          margin: 0 !important;
          padding: 0 5px 0 10px;
          -webkit-transform: translate(0, 0);
          -ms-transform: translate(0, 0);
          transform: translate(0, 0);
        }

        slot,
        .branding {
          display: flex;
          justify-content: left;
          align-items: center;
        }

        ia-topnav-media-menu {
          flex: 1;
          justify-self: stretch;
        }

        .link-home svg {
          height: calc(30 * var(--topnavUnit--));
          margin-right: 5px;
        }
        .link-home svg:first-child {
          width: calc(27 * var(--topnavUnit--));
          display: inline-block;
        }
        .link-home svg:last-child {
          width: calc(95 * var(--topnavUnit--));
        }

        .hamburger {
          -ms-grid-row: 1;
          -ms-grid-column: 1;
          grid-area: hamburger;
          padding: 0;
        }
        .hamburger svg {
          height: calc(40 * var(--topnavUnit--));
          width: calc(40 * var(--topnavUnit--));
          fill: var(--activeColor);
        }

        .mobile-donate-link {
          display: inline-block;
        }
        .mobile-donate-link svg {
          height: calc(40 * var(--topnavUnit--));
          width: calc(40 * var(--topnavUnit--));
          color: var(--ia-color-brand-donate--);
        }

        slot[name='language-picker'] {
          display: contents;
        }

        .search-trigger {
          padding: 0;
        }
        .search-trigger svg {
          height: calc(40 * var(--topnavUnit--));
          width: calc(40 * var(--topnavUnit--));
          color: var(--iconFill);
        }

        .search-container {
          display: none;
        }

        .search-container.open {
          display: flex;
          position: absolute;
          top: 0;
          right: calc(40 * var(--topnavUnit--));
          bottom: 0;
          left: calc(40 * var(--topnavUnit--));
          z-index: 3;
          padding: calc(5 * var(--topnavUnit--));
          border-radius: calc(10 * var(--topnavUnit--))
            calc(10 * var(--topnavUnit--)) 0 0;
          background: var(--primaryNavBg);
          align-items: center;
          animation: fade-in 0.2s forwards;
        }

        .search-container ::slotted(*) {
          display: block;
        }

        .search-container slot {
          width: 100%;
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        .upload {
          display: none;
        }

        .upload span {
          display: none;
        }

        .upload svg {
          height: calc(30 * var(--topnavUnit--));
          width: calc(30 * var(--topnavUnit--));
        }

        .screen-name {
          display: none;
          font-size: calc(13 * var(--topnavUnit--));
          vertical-align: middle;
          text-transform: uppercase;
        }

        .user-menu {
          color: var(--lightTextColor);
          padding: calc(5 * var(--topnavUnit--));
          height: 100%;
        }

        button.user-menu:hover,
        button.user-menu:focus-visible {
          color: var(--linkHoverColor);
        }

        .user-menu.active {
          border-radius: calc(10 * var(--topnavUnit--))
            calc(10 * var(--topnavUnit--)) 0 0;
          background: var(--activeButtonBg);
        }

        .user-menu img {
          display: block;
          width: calc(30 * var(--topnavUnit--));
          height: calc(30 * var(--topnavUnit--));
        }

        .link-home {
          text-decoration: none;
          display: inline-flex;
        }
        a.link-home {
          color: var(--primaryTextColor);
        }

        @media only screen and (min-width: ${TOPNAV_MOBILE_BREAKPOINT}px) and (max-device-width: 905px) {
          .branding.second-logo {
            padding-right: 0;
          }
        }

        @media (min-width: 906px) {
          .branding.second-logo {
            padding-right: 20px;
          }
        }

        @media (max-width: ${TOPNAV_MOBILE_BREAKPOINT - 1}px) {
          slot[name='opt-sec-logo'] {
            display: none;
          }

          .right-side-section {
            display: initial;
          }
          .right-side-section .user-info {
            float: right;
          }
        }

        @media (min-width: ${TOPNAV_MOBILE_BREAKPOINT}px) {
          :host {
            --userIconWidth: calc(32 * var(--topnavUnit--));
            --userIconHeight: calc(32 * var(--topnavUnit--));
          }

          nav {
            display: flex;
            z-index: 4;
            height: calc(50 * var(--topnavUnit--));
            padding-right: calc(15 * var(--topnavUnit--));
          }

          slot[name='opt-sec-logo-mobile'] {
            display: none;
          }

          .link-home svg {
            margin-right: 10px;
          }

          .hamburger,
          .search-trigger,
          .mobile-donate-link {
            display: none;
          }

          slot[name='language-picker']::slotted(*) {
            display: inline-flex;
            align-items: center;
            height: 100%;
          }

          slot[name='language-picker']::slotted([hidden]) {
            display: none !important;
          }

          .user-info {
            display: block;
            float: right;
            vertical-align: middle;
            height: 100%;
          }

          .user-info .user-menu img {
            height: calc(30 * var(--topnavUnit--));
            width: calc(30 * var(--topnavUnit--));
            margin-right: calc(5 * var(--topnavUnit--));
          }

          .user-menu {
            padding: calc(10 * var(--topnavUnit--))
              calc(5 * var(--topnavUnit--));
          }
          .user-menu.active {
            background: transparent;
          }

          .user-menu img {
            display: inline-block;
            vertical-align: middle;
            margin-right: calc(5 * var(--topnavUnit--));
          }

          .upload {
            display: block;
            padding: calc(10 * var(--topnavUnit--))
              calc(5 * var(--topnavUnit--));
            float: right;
            font-size: calc(14 * var(--topnavUnit--));
            text-transform: uppercase;
            text-decoration: none;
            color: var(--lightTextColor);
          }
          .upload:active,
          .upload:focus-visible,
          .upload:hover {
            color: var(--linkHoverColor);
          }

          .upload svg {
            vertical-align: middle;
            color: var(--iconFill);
          }

          .upload:hover svg,
          .upload:focus svg,
          .upload:active svg {
            color: var(--linkHoverColor);
          }

          .search-container,
          .search-container.open {
            display: flex;
            position: static;
            top: auto;
            right: auto;
            bottom: auto;
            left: auto;
            align-items: center;
            padding: 0 0 0 calc(10 * var(--topnavUnit--));
            background: transparent;
            border-radius: 0;
            z-index: auto;
          }

          .search-container slot {
            width: auto;
          }
        }

        @media (min-width: 990px) {
          .screen-name {
            display: inline-block;
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
            max-width: 165px;
          }

          .upload span {
            display: inline-block;
            vertical-align: middle;
          }
        }
      `,
    ];
  }
}
