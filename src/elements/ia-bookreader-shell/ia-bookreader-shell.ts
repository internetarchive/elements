import { css, html, LitElement } from 'lit';
import type {
  CSSResultGroup,
  PropertyValues,
  SVGTemplateResult,
  TemplateResult,
} from 'lit';
import { property, query } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { SharedResizeObserver } from '@internetarchive/shared-resize-observer';
import type {
  SharedResizeObserverInterface,
  SharedResizeObserverResizeHandlerInterface,
} from '@internetarchive/shared-resize-observer';
import iaLogo from '@src/icons/ia-logo';
import { iconBox } from '@src/utils/icon-box';
import '@src/elements/ia-item-navigator/ia-item-navigator';
import type { IAItemNavigator } from '@src/elements/ia-item-navigator/ia-item-navigator';
import type {
  MenuProviderInterface,
  MenuShortcutInterface,
} from '@src/elements/ia-item-navigator/interfaces/menu-interfaces';
import '@src/elements/modal-manager/modal-manager';
import type { ModalManagerInterface } from '@src/elements/modal-manager/models';
import { DownloadsProvider } from './downloads/downloads-provider';
import { SharingProvider } from './sharing-provider';
import { ViewableFilesProvider } from './viewable-files-provider';
import {
  createVisualAdjustmentOptions,
  VisualAdjustmentsProvider,
} from './visual-adjustments/visual-adjustments-provider';
import type {
  BaseProviderConfig,
  BookReaderAnalyticsInterface,
  BookReaderEvent,
  BookReaderInterface,
  DownloadableType,
  LendingStatusInterface,
  ShellItemInterface,
  ShellMenuProvider,
} from './bookreader-interface';

/**
 * Menus a shortcut is shown for, in the order the shortcuts appear. The
 * fullscreen shortcut is the exit-fullscreen button.
 */
const SHORTCUT_ORDER = [
  'fullscreen',
  'volumes',
  'chapters',
  'search',
  'bookmarks',
];

/** A width at or above which the side menu may open on its own. */
const WIDE_ENOUGH_TO_OPEN_MENU = 640;

/**
 * The frame an Archive.org book reader sits in. It wraps `ia-item-navigator`
 * (the side drawer and fullscreen frame) around BookReader and keeps the
 * drawer's menus in step with the book.
 *
 * BookReader lives in the page, in the `main` slot. The shell is given the
 * instance through the `bookreader` property, or picks it up from the
 * `BookReader:PostInit` event, and sets `bookreader.shell` to itself so
 * BookReader plugins can register menus with `menuProviders`,
 * `addMenuShortcut` and `updateMenuContents`.
 *
 * Menus the shell builds: visual adjustments, sharing (needs `item`),
 * downloads (needs `downloadableTypes`) and viewable files (when BookReader's
 * `enableMultipleBooks` is on).
 *
 * @slot header - A bar shown above the reader.
 * @slot main - Where BookReader is drawn.
 *
 * @fires fullscreenStateUpdated - Fullscreen was entered or exited. `detail`
 *   is `{ fullscreen: boolean }`.
 * @fires loadingStateUpdated - The reader finished loading. `detail` is
 *   `{ loaded: boolean }`.
 * @fires BrBookNav:PostInit - The shell finished its first render. Bubbles.
 *
 * @cssprop --br-height - Height of the reader.
 * @cssprop --primaryBGColor - Background.
 * @cssprop --secondaryBGColor - Side menu background.
 * @cssprop --tertiaryBGColor - Active menu button background.
 * @cssprop --primaryTextColor - Text and icon color.
 * @cssprop --primaryCTAFill - Primary button fill.
 * @cssprop --primaryCTABorder - Primary button border.
 * @cssprop --secondaryCTAFill - Secondary button fill.
 * @cssprop --secondaryCTABorder - Secondary button border and side menu edge.
 * @cssprop --primaryErrorCTAFill - Error button fill.
 * @cssprop --primaryErrorCTABorder - Error button border.
 */
@customElement('ia-bookreader-shell')
export class IABookreaderShell extends LitElement {
  /** The item's metadata. Needed for the share menu and the cover image. */
  @property({ type: Object }) item?: ShellItemInterface;

  @property({ type: String }) baseHost = 'archive.org';

  @property({ type: Boolean }) signedIn = false;

  /** Whether the reader is fullscreen. Managed by the shell. */
  @property({ type: Boolean, reflect: true, attribute: true }) fullscreen =
    false;

  /**
   * Resizes BookReader when its container does. One is created when none is
   * given.
   */
  @property({ attribute: false })
  sharedObserver?: SharedResizeObserverInterface;

  /**
   * Shows modals for menus that need one. The page's `modal-manager` is used
   * when none is given. Once a reader loads, one is added to `<body>` if the
   * page has none.
   */
  @property({ attribute: false }) modal?: ModalManagerInterface;

  /** Reports UI events, e.g. `window.archive_analytics` handed in by the page. */
  @property({ attribute: false }) analytics?: BookReaderAnalyticsInterface;

  /**
   * The BookReader instance. Also set from the `BookReader:PostInit` event.
   */
  @property({ type: Object }) bookreader?: BookReaderInterface;

  /** True once the reader is ready. Until then a loading indicator shows. */
  @property({ type: Boolean }) loaded = false;

  /** The shortcuts shown when the side menu is closed. */
  @property({ type: Array }) menuShortcuts: MenuShortcutInterface[] = [];

  /** The menus listed in the side menu, in order. */
  @property({ type: Array }) menuContents: ShellMenuProvider[] = [];

  /**
   * Menus by id. BookReader plugins add their own here, then call
   * `addMenuShortcut` and `updateMenuContents`.
   */
  @property({ type: Object }) menuProviders: Record<string, ShellMenuProvider> =
    {};

  /** Formats the book can be downloaded in, as `[type, url]` pairs. */
  @property({ type: Array }) downloadableTypes: DownloadableType[] = [];

  /**
   * Whether the book is restricted. A restricted book has its context menu
   * blocked and its downloads limited to a loan.
   */
  @property({ type: Boolean }) bookIsRestricted = false;

  @property({ type: Boolean }) isAdmin = false;

  /** The patron's loan, used to decide whether to offer downloads. */
  @property({ type: Object }) lendingStatus: LendingStatusInterface = {};

  /** True when the reader can't be shown. The cover image shows instead. */
  @property({ type: Boolean }) bookReaderCannotLoad = false;

  /** The logo shown as the exit-fullscreen button. */
  @property({ attribute: false }) fullscreenBranding:
    | TemplateResult
    | SVGTemplateResult = iconBox(iaLogo);

  @query('ia-item-navigator') private itemNav?: IAItemNavigator;

  private bookReaderLoaded = false;

  private attachedBookreader?: BookReaderInterface;

  private brWidth = 0;

  private brHeight = 0;

  private visualAdjustmentOptions = createVisualAdjustmentOptions();

  private observedTarget?: Element;

  private resizeHandler: SharedResizeObserverResizeHandlerInterface = {
    handleResize: entry => this.handleResize(entry),
  };

  private resizeTimeout?: ReturnType<typeof setTimeout>;

  private menuOpenTimeouts = new Set<ReturnType<typeof setTimeout>>();

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('BookReader:PostInit', this.onBookReaderPostInit);
    window.addEventListener(
      'BookReader:fullscreenToggled',
      this.onFullscreenToggled,
      { passive: true },
    );
    window.addEventListener(
      'BookReader:ToggleSearchMenu',
      this.onToggleSearchMenu,
    );
    window.addEventListener('contextmenu', this.onContextMenu, {
      capture: true,
    });
  }

  disconnectedCallback(): void {
    window.removeEventListener(
      'BookReader:PostInit',
      this.onBookReaderPostInit,
    );
    window.removeEventListener(
      'BookReader:fullscreenToggled',
      this.onFullscreenToggled,
    );
    window.removeEventListener(
      'BookReader:ToggleSearchMenu',
      this.onToggleSearchMenu,
    );
    window.removeEventListener('contextmenu', this.onContextMenu, {
      capture: true,
    });
    this.unobserveContainer();
    clearTimeout(this.resizeTimeout);
    this.menuOpenTimeouts.forEach(timeout => clearTimeout(timeout));
    this.menuOpenTimeouts.clear();
    super.disconnectedCallback();
  }

  protected willUpdate(): void {
    if (!this.modal) {
      this.modal = document.querySelector('modal-manager') ?? undefined;
    }
    if (!this.sharedObserver) {
      this.sharedObserver = new SharedResizeObserver();
    }
  }

  protected firstUpdated(): void {
    this.dispatchEvent(
      new CustomEvent('BrBookNav:PostInit', {
        detail: { brSelector: this.bookreader?.el },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected updated(changed: PropertyValues<this>): void {
    if (
      changed.has('bookreader') &&
      this.bookreader &&
      this.bookreader !== this.attachedBookreader
    ) {
      this.attachBookreader(this.bookreader);
    }

    if (changed.get('loaded') !== undefined) {
      this.dispatchEvent(
        new CustomEvent('loadingStateUpdated', {
          detail: { loaded: this.loaded },
        }),
      );
    }

    if (!this.bookreader || !this.item || !this.bookReaderLoaded) {
      return;
    }

    const reload = changed.has('loaded') && this.loaded;
    if (
      reload ||
      changed.has('item') ||
      changed.has('bookreader') ||
      changed.has('signedIn') ||
      changed.has('isAdmin') ||
      changed.has('modal') ||
      changed.has('downloadableTypes')
    ) {
      this.initializeBookSubmenus();
    }

    if (changed.has('sharedObserver')) {
      this.loadSharedObserver();
      this.initializeBookSubmenus();
    }
  }

  /**
   * The page's `modal-manager`. One is added to `<body>` if the page has none,
   * which only happens once a reader is attached, so a shell that never
   * shows a book leaves the page alone.
   */
  private ensureModalManager(): ModalManagerInterface {
    if (!this.modal) {
      let modalManager = document.querySelector('modal-manager');
      if (!modalManager) {
        modalManager = document.createElement('modal-manager');
        document.body.appendChild(modalManager);
      }
      this.modal = modalManager;
    }
    return this.modal;
  }

  /** The element BookReader is drawn into. */
  private get mainBRContainer(): Element | null {
    const selector = this.bookreader?.el;
    if (!selector) return null;
    return this.querySelector(selector) ?? document.querySelector(selector);
  }

  /** The width at or above which the side menu may open on its own. */
  get isWideEnoughToOpenMenu(): boolean {
    return this.brWidth >= WIDE_ENOUGH_TO_OPEN_MENU;
  }

  /** What every menu provider is built from. */
  get baseProviderConfig(): BaseProviderConfig {
    return {
      baseHost: this.baseHost,
      bookreader: this.bookreader as BookReaderInterface,
      item: this.item,
      signedIn: this.signedIn,
      isAdmin: this.isAdmin,
      analytics: this.analytics,
      onProviderChange: () => {},
    };
  }

  /* BookReader events */

  private onBookReaderPostInit = (e: Event): void => {
    const bookreader = (e as BookReaderEvent).detail?.props;
    if (bookreader) this.attachBookreader(bookreader);
  };

  private onFullscreenToggled = (e: Event): void => {
    const bookreader = (e as BookReaderEvent).detail?.props;
    if (bookreader) this.bookreader = bookreader;
    if (this.bookreader) this.manageFullScreenBehavior();
  };

  private onToggleSearchMenu = (): void => {
    if (this.menuProviders.search) this.updateSideMenu('search', 'toggle');
  };

  private onContextMenu = (e: Event): void => {
    const classes = (e.target as Element | null)?.classList?.value ?? '';
    this.analytics?.send_event(
      'BookReader',
      `contextmenu-${this.bookIsRestricted ? 'restricted' : 'unrestricted'}`,
      classes,
    );
    if (!this.bookIsRestricted) return;

    if (/BRscreen|BRpageimage/.test(classes)) {
      e.preventDefault();
    }
  };

  /** Takes on a BookReader instance. */
  private attachBookreader(bookreader: BookReaderInterface): void {
    this.attachedBookreader = bookreader;
    this.bookreader = bookreader;
    bookreader.shell = this;
    this.bookReaderLoaded = true;
    this.bookReaderCannotLoad = false;
    this.ensureModalManager();
    this.loaded = true;
    this.loadSharedObserver();
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => bookreader.resize(), 0);
  }

  /* Resizing */

  private unobserveContainer(): void {
    if (this.observedTarget) {
      this.sharedObserver?.removeObserver({
        target: this.observedTarget,
        handler: this.resizeHandler,
      });
      this.observedTarget = undefined;
    }
  }

  private loadSharedObserver(): void {
    this.unobserveContainer();
    const target = this.mainBRContainer;
    if (!target || !this.sharedObserver) return;
    this.sharedObserver.addObserver({ target, handler: this.resizeHandler });
    this.observedTarget = target;
  }

  /**
   * Resizes BookReader when its container's size changes, unless it is
   * animating.
   */
  private handleResize({ contentRect, target }: ResizeObserverEntry): void {
    const startBrWidth = this.brWidth;
    const startBrHeight = this.brHeight;

    if (target === this.mainBRContainer) {
      this.brWidth = contentRect.width;
      this.brHeight = contentRect.height;
    }

    if (!startBrWidth && this.brWidth) {
      // First size: the side menu may now be wide enough to open.
      this.initializeBookSubmenus();
    }

    const sizeChanged =
      startBrWidth !== this.brWidth || startBrHeight !== this.brHeight;
    if (!this.bookreader?.animating && sizeChanged) {
      this.bookreader?.resize();
    }
  }

  /* Menus */

  /**
   * Builds the menus for the current book and publishes them.
   *
   * The shell's providers read the BookReader instance as it is now, so a
   * provider that swaps the instance hands the new one back through
   * `onProviderChange`.
   */
  initializeBookSubmenus(): void {
    if (!this.bookreader) return;

    const providers: Record<string, ShellMenuProvider> = {
      visualAdjustments: new VisualAdjustmentsProvider(
        {
          ...this.baseProviderConfig,
          onProviderChange: () => this.updateMenuContents(),
        },
        this.visualAdjustmentOptions,
      ),
    };

    if (this.item) {
      // Share options come from the item's metadata.
      providers.share = new SharingProvider(this.baseProviderConfig);
    }

    if (this.shouldShowDownloadsMenu()) {
      providers.downloads = new DownloadsProvider(this.baseProviderConfig);
    }

    if (this.bookreader.options.enableMultipleBooks) {
      providers.volumes = new ViewableFilesProvider({
        ...this.baseProviderConfig,
        onProviderChange: (brInstance?: BookReaderInterface) => {
          if (brInstance) {
            this.bookreader = brInstance;
          }
          this.updateMenuContents();
          if (this.isWideEnoughToOpenMenu) {
            this.openSideMenuSoon('volumes');
          }
        },
      });
    }

    Object.assign(this.menuProviders, providers);
    this.addMenuShortcut('search');
    this.addMenuShortcut('volumes');
    this.updateMenuContents();
  }

  /** Opens a side menu once the current update settles. */
  private openSideMenuSoon(menuId: string): void {
    const timeout = setTimeout(() => {
      this.menuOpenTimeouts.delete(timeout);
      this.updateSideMenu(menuId, 'open');
    }, 0);
    this.menuOpenTimeouts.add(timeout);
  }

  /**
   * Opens, closes or toggles the side menu.
   * @param menuId the menu to show
   * @param action `open` shows the menu's panel, `toggle` flips the drawer
   */
  updateSideMenu(
    menuId = '',
    action: 'open' | 'close' | 'toggle' = 'open',
  ): void {
    if (!menuId) return;

    if (action === 'open') {
      this.itemNav?.openShortcut(menuId);
    } else if (action === 'toggle') {
      this.itemNav?.manageSideMenuEvents(
        new CustomEvent('updateSideMenu', {
          detail: { menuId, action },
        }) as Parameters<IAItemNavigator['manageSideMenuEvents']>[0],
      );
    } else if (action === 'close') {
      this.itemNav?.closeMenu();
    }
  }

  /**
   * Sets the order of the menus and publishes them to the side menu.
   * Plugins call this after they change `menuProviders`.
   */
  updateMenuContents(): void {
    const { search, downloads, visualAdjustments, share, bookmarks, volumes } =
      this.menuProviders;
    const { chapters } = this.menuProviders;
    const availableMenus = [
      volumes,
      chapters,
      search,
      bookmarks,
      visualAdjustments,
      share,
    ].filter((menu): menu is ShellMenuProvider => !!menu);

    if (this.shouldShowDownloadsMenu() && downloads) {
      if (downloads instanceof DownloadsProvider) {
        downloads.update(this.downloadableTypes);
      }
      availableMenus.splice(-2, 0, downloads);
    }

    this.menuContents = availableMenus;
  }

  /** Whether to offer the downloads menu. */
  shouldShowDownloadsMenu(): boolean {
    if (!this.downloadableTypes.length) return false;
    if (this.bookIsRestricted === false) return true;
    if (this.isAdmin) return true;

    const { user_loan_record: loan = {} } = this.lendingStatus;
    // An empty array means no loan.
    if (Array.isArray(loan)) return false;

    return !!loan.type && loan.type !== 'SESSION_LOAN';
  }

  /**
   * Shows the shortcut for a menu in the closed side menu, if there is a
   * provider for it.
   * @param menuId the id of the menu's provider
   */
  addMenuShortcut(menuId: string): void {
    if (this.menuShortcuts.find(m => m.id === menuId)) return;

    const provider = this.menuProviders[menuId];
    if (!provider) return;

    this.menuShortcuts = this.sortMenuShortcuts([
      ...this.menuShortcuts,
      provider,
    ]);
  }

  /** Removes a menu's shortcut. */
  removeMenuShortcut(menuId: string): void {
    this.menuShortcuts = this.menuShortcuts.filter(m => m.id !== menuId);
  }

  private sortMenuShortcuts(
    shortcuts: MenuShortcutInterface[],
  ): MenuShortcutInterface[] {
    return SHORTCUT_ORDER.reduce<MenuShortcutInterface[]>((sorted, id) => {
      const menu = shortcuts.find(m => m.id === id);
      if (menu) sorted.push(menu);
      return sorted;
    }, []);
  }

  /* Fullscreen */

  /**
   * Relays BookReader's fullscreen state and, when BookReader asks for it,
   * adds or removes the exit-fullscreen shortcut so the controls stay in view
   * above the loan bar.
   */
  private manageFullScreenBehavior(): void {
    const bookreader = this.bookreader;
    if (!bookreader) return;

    const isFullScreen = bookreader.isFullscreen();
    this.fullscreen = isFullScreen;
    this.dispatchEvent(
      new CustomEvent('fullscreenStateUpdated', {
        detail: { fullscreen: isFullScreen },
      }),
    );

    if (!bookreader.options.enableFSLogoShortcut) return;

    if (isFullScreen) {
      this.menuShortcuts = this.sortMenuShortcuts([
        ...this.menuShortcuts.filter(({ id }) => id !== 'fullscreen'),
        this.fullscreenShortcut,
      ]);
    } else {
      this.menuShortcuts = this.sortMenuShortcuts(
        this.menuShortcuts.filter(({ id }) => id !== 'fullscreen'),
      );
    }
  }

  private get fullscreenShortcut(): MenuShortcutInterface {
    const label = 'Exit fullscreen view';
    return {
      id: 'fullscreen',
      label,
      icon: html`<button
        @click=${() => this.bookreader?.exitFullScreen()}
        title=${label}
        aria-label=${label}
      >
        ${this.fullscreenBranding}
      </button>`,
    };
  }

  /* Render */

  private get coverImage(): TemplateResult {
    const identifier = this.item?.metadata.identifier;
    const url = `https://${this.baseHost}/services/img/${identifier}`;
    return html`<img
      class="cover-img"
      src=${url}
      alt="cover image for ${identifier}"
    />`;
  }

  render(): TemplateResult {
    return html`
      <div class="main-component">
        <ia-item-navigator
          .viewportInFullscreen=${this.fullscreen ? true : null}
          .baseHost=${this.baseHost}
          .identifier=${this.item?.metadata.identifier}
          .loaded=${this.loaded}
          ?signedIn=${this.signedIn}
          .menuShortcuts=${this.menuShortcuts}
          .menuContents=${this.menuContents as MenuProviderInterface[]}
        >
          <div slot="header">
            <slot name="header"></slot>
          </div>
          <div slot="main">
            <div id="book-root">
              ${this.bookReaderCannotLoad
                ? html`<div class="placeholder">${this.coverImage}</div>`
                : html`<slot name="main"></slot>`}
            </div>
          </div>
        </ia-item-navigator>
      </div>
    `;
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        display: block;
        --primaryBGColor: var(--black, #000);
        --secondaryBGColor: #222;
        --tertiaryBGColor: #333;
        --primaryTextColor: var(--white, #fff);
        --primaryCTAFill: #194880;
        --primaryCTABorder: #c5d1df;
        --secondaryCTAFill: #333;
        --secondaryCTABorder: #999;
        --primaryErrorCTAFill: #e51c26;
        --primaryErrorCTABorder: #f8c6c8;
        background-color: var(--primaryBGColor);
        position: relative;
      }

      :host([fullscreen]),
      ia-item-navigator[viewportinfullscreen] {
        position: fixed;
        inset: 0;
        height: 100%;
        min-height: unset;
      }

      .main-component {
        height: 100%;
        width: 100%;
        min-height: inherit;
      }

      div[slot='header'],
      div[slot='main'] {
        display: flex;
        width: 100%;
      }

      div[slot='main'] {
        height: 100%;
      }

      slot {
        display: block;
        flex: 1;
      }

      #book-root,
      #book-root slot {
        display: block;
        height: 100%;
        width: 100%;
      }

      /* The reader's wrapper fills the reader area unless the page sizes it. */
      ::slotted([slot='main']) {
        height: 100%;
      }

      .placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        margin: 5%;
      }

      .cover-img {
        max-height: 300px;
      }

      ia-item-navigator {
        min-height: var(--br-height, inherit);
        height: var(--br-height, inherit);
        display: block;
        width: 100%;
        color: var(--primaryTextColor);
        --item-navigator-theater-bg-color: var(--primaryBGColor);
        --item-navigator-menu-button-label-display: block;
        --item-navigator-menu-width: 320px;
        --item-navigator-menu-slider-bg: var(--secondaryBGColor);
        --item-navigator-active-button-bg: var(--tertiaryBGColor);
        --item-navigator-border-color: var(--secondaryCTABorder);
        --item-navigator-animation-timing: 100ms;
        --item-navigator-text-color: var(--primaryTextColor);
        --item-navigator-icon-color: var(--primaryTextColor);
        --item-navigator-icon-size: 2.4em;
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-bookreader-shell': IABookreaderShell;
  }
}
