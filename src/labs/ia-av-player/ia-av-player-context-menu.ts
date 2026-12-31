import { localized, msg } from '@lit/localize';
import {
  css,
  html,
  LitElement,
  nothing,
  unsafeCSS,
  type CSSResultGroup,
  type TemplateResult,
} from 'lit';
import { property, queryAll, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import { COPIED_MESSAGE_MS } from './constants';
import type { AVLinkCopiedDetail, AVMediaType } from './models';

/** The menu's width in px, which also keeps it inside the player. */
const MENU_WIDTH = 229;

type ItemId = 'copy' | 'copyAtTime' | 'shortcuts' | 'pip';

/** The parts of the player's controls that the menu opens over */
const CONTROL_SURFACES = ['pill', 'surface'];

/** The focused element, looking through shadow roots */
function focusedElement(): HTMLElement | null {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }
  return active instanceof HTMLElement && active !== document.body
    ? active
    : null;
}

/**
 * The right-click menu of an `<ia-av-player>`. It's positioned in its parent
 * element, or in the shadow host when it has none.
 *
 * Emits `linkcopied`, `copyfailed`, `pictureinpicturerequest`, and
 * `shortcutsrequest` with the element focus should return to.
 */
@customElement('ia-av-player-context-menu')
@localized()
export class IAAVPlayerContextMenu extends LitElement {
  /** The link to copy, with or without the current time */
  @property({ attribute: false }) urlFor: (atCurrentTime: boolean) => string =
    () => location.href;

  @property({ type: String, attribute: 'media-type' })
  mediaType: AVMediaType = 'audio';

  /** Whether to offer picture in picture */
  @property({ type: Boolean }) pictureInPictureAvailable = false;

  /** The press that last closed the menu */
  dismissedBy?: Event;

  @state() private open = false;

  /** What happened to the last copy */
  @state() private result?: { item: ItemId; copied: boolean };

  @queryAll('button') private items!: NodeListOf<HTMLButtonElement>;

  private returnTo: HTMLElement | null = null;

  /** Where scrolls are listened for while open */
  private scrollRoots: (Document | ShadowRoot)[] = [];

  /** Counts openings, so a slow copy doesn't write into a later one */
  private opening = 0;

  private closeTimer?: ReturnType<typeof setTimeout>;

  private readonly outsidePress = (e: Event): void => {
    if (e.composedPath().includes(this)) return;
    this.dismissedBy = e;
    this.close(false);
  };

  private readonly scrolled = (): void => this.close();

  /**
   * Opens for a `contextmenu` event on the player's pill. With Shift held, the
   * browser's own menu is left to show.
   */
  handleContextMenu(e: MouseEvent): void {
    const path = e.composedPath();
    const onPill = path.some(
      node =>
        node instanceof HTMLElement &&
        CONTROL_SURFACES.some(name => node.classList.contains(name)),
    );
    if (!onPill || (e.shiftKey && e.button === 2)) return;
    e.preventDefault();

    const target = path[0] as Element;
    // The context menu key and Shift+F10 have no pointer to open at.
    const fromKeyboard =
      (!e.clientX && !e.clientY) || target.matches('button:focus-visible');
    const box = target.getBoundingClientRect();
    this.openAt(
      fromKeyboard ? box.left : e.clientX,
      fromKeyboard ? box.bottom : e.clientY,
    );
  }

  /** Opens at a point in the viewport */
  private openAt(x: number, y: number): void {
    if (!this.open) this.returnTo = focusedElement();
    this.reset();
    this.open = true;

    const box = this.parentElement ?? (this.getRootNode() as ShadowRoot).host;
    const bounds = box.getBoundingClientRect();
    const left = Math.min(x - bounds.left, bounds.width - MENU_WIDTH);
    this.style.setProperty('left', `${Math.max(left, 0)}px`);
    this.style.setProperty('top', `${y - bounds.top}px`);

    document.addEventListener('pointerdown', this.outsidePress, true);
    this.watchScrolls();
    this.updateComplete.then(() => {
      // A video's box can fill the screen, so the menu stays inside it.
      if (this.mediaType === 'video') {
        const lowest = bounds.height - this.offsetHeight;
        const top = Math.min(y - bounds.top, lowest);
        this.style.setProperty('top', `${Math.max(top, 0)}px`);
      }
      this.focusItem(0);
    });
  }

  /** Closes, handing focus back if the menu still holds it */
  close(restoreFocus = true): void {
    if (!this.open) return;
    const held = !!this.shadowRoot?.activeElement;
    this.reset();
    this.open = false;
    document.removeEventListener('pointerdown', this.outsidePress, true);
    this.unwatchScrolls();
    if (restoreFocus && held) this.returnTo?.focus({ preventScroll: true });
  }

  /**
   * A scroll event doesn't leave its shadow root, so this listens on each root
   * around the player, and on the roots of the player's own parts.
   */
  private watchScrolls(): void {
    this.unwatchScrolls();
    const own = this.getRootNode() as ShadowRoot;
    const roots: (Document | ShadowRoot)[] = [
      ...own.querySelectorAll('*'),
    ].flatMap(part => part.shadowRoot ?? []);
    let root: Node = own;
    while (root instanceof ShadowRoot) {
      roots.push(root);
      root = root.host.getRootNode();
    }
    this.scrollRoots = [...roots, document];
    this.scrollRoots.forEach(each =>
      each.addEventListener('scroll', this.scrolled, true),
    );
  }

  private unwatchScrolls(): void {
    this.scrollRoots.forEach(each =>
      each.removeEventListener('scroll', this.scrolled, true),
    );
    this.scrollRoots = [];
  }

  private reset(): void {
    this.opening += 1;
    this.result = undefined;
    clearTimeout(this.closeTimer);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.close(false);
  }

  render(): TemplateResult | typeof nothing {
    if (!this.open) return nothing;
    return html`<div
      role="menu"
      aria-label=${msg('Player menu')}
      @keydown=${this.handleKeyDown}
      @contextmenu=${(e: Event) => e.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate('shortcuts', msg('Keyboard shortcuts'), () =>
        this.requestShortcuts(),
      )}
      ${this.pictureInPictureAvailable
        ? this.itemTemplate('pip', msg('Picture in picture'), () =>
            this.requestPictureInPicture(),
          )
        : nothing}
    </div>`;
  }

  private get copyItemsTemplate(): TemplateResult[] {
    const video = this.mediaType === 'video';
    return [
      this.itemTemplate(
        'copy',
        video ? msg('Copy video link') : msg('Copy audio link'),
        () => this.copy('copy', false),
      ),
      this.itemTemplate(
        'copyAtTime',
        video
          ? msg('Copy video link at current time')
          : msg('Copy audio link at current time'),
        () => this.copy('copyAtTime', true),
      ),
    ];
  }

  private requestPictureInPicture(): void {
    // Sent in the press itself, which the browser asks for.
    this.dispatchEvent(new CustomEvent('pictureinpicturerequest'));
    this.close();
  }

  private itemTemplate(
    id: ItemId,
    label: string,
    choose: () => void,
  ): TemplateResult {
    let text = label;
    if (this.result?.item === id) {
      text = this.result.copied
        ? msg('Link copied')
        : msg("Couldn't copy the link.");
    }
    return html`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${choose}
    >
      ${text}
    </button>`;
  }

  private async copy(item: ItemId, atCurrentTime: boolean): Promise<void> {
    const url = this.urlFor(atCurrentTime);
    const { opening } = this;
    let copied = true;
    try {
      // Called before any await, while the press still counts as a gesture.
      await navigator.clipboard.writeText(url);
    } catch {
      copied = false;
    }

    this.dispatchEvent(
      copied
        ? new CustomEvent<AVLinkCopiedDetail>('linkcopied', {
            detail: { url, atCurrentTime },
          })
        : new CustomEvent('copyfailed'),
    );
    if (opening !== this.opening) return;
    this.result = { item, copied };
    clearTimeout(this.closeTimer);
    if (copied) {
      this.closeTimer = setTimeout(() => this.close(), COPIED_MESSAGE_MS);
    }
  }

  private requestShortcuts(): void {
    const { returnTo } = this;
    this.close(false);
    this.dispatchEvent(
      new CustomEvent<{ returnTo: HTMLElement | null }>('shortcutsrequest', {
        detail: { returnTo },
      }),
    );
  }

  private focusItem(index: number): void {
    const { items } = this;
    items[(index + items.length) % items.length]?.focus({
      preventScroll: true,
    });
  }

  private handleKeyDown(e: KeyboardEvent): void {
    // Focus goes back first, so Tab moves on from where it was.
    if (e.key === 'Tab') {
      this.close();
      return;
    }
    const at = [...this.items].indexOf(
      this.shadowRoot?.activeElement as HTMLButtonElement,
    );
    const moves: Record<string, () => void> = {
      Escape: () => this.close(),
      ArrowUp: () => this.focusItem(at - 1),
      ArrowDown: () => this.focusItem(at + 1),
      Home: () => this.focusItem(0),
      End: () => this.focusItem(-1),
    };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    e.stopPropagation();
    move();
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${unsafeCSS(MENU_WIDTH)}px;
        max-width: 100%;
        background: rgba(0, 0, 0, 0.9);
      }

      button {
        display: block;
        box-sizing: border-box;
        width: 100%;
        height: 42px;
        padding: 0 8px 0 23px;
        border: 0;
        background: none;
        color: #fff;
        font-family: inherit;
        font-size: 11px;
        text-align: left;
        cursor: pointer;
      }

      button + button {
        height: 43px;
        border-top: 1px solid rgba(255, 255, 255, 0.3);
      }

      button:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      button:focus-visible {
        outline: 2px solid var(--av-player-focus-color--, #5b9dff);
        outline-offset: -2px;
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-context-menu': IAAVPlayerContextMenu;
  }
}
