import { html, LitElement, css, type CSSResultGroup } from 'lit';
import { localized, msg, str } from '@lit/localize';
import { property, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import themeStyles from '@src/themes/theme-styles';
import iaLogo from '@src/icons/ia-logo';

/**
 * Where the host has put the bar, which decides what it may take from the
 * player.
 *
 * - `above` -- the host reserved a strip for it, so the bar may take a
 *   background, the full width and the height it was given.
 * - `over` -- the host reserved nothing and the bar floats on the player, so
 *   it takes no space, no background and no clicks it does not need.
 */
export type ItemTitleBarPlacement = 'above' | 'over';

/**
 * A strip naming the item on screen, with a way back to it on archive.org.
 *
 * It is for a player shown somewhere that carries no page chrome of its own —
 * an embed in a third party's page is the usual case — where a reader
 * otherwise has nothing telling them what they are looking at or how to reach
 * the rest of it. The player it sits with is not this element's concern: a
 * book, a PDF and a set of images all ask the same question of a reader who
 * arrived without context.
 *
 * `placement` says whether the host gave the bar a strip of its own or sat it
 * on the player. That changes more than the paint. Above a player the whole
 * bar is one link, which is a large and forgiving target. Over a player it
 * cannot be: a full-width link lying across the top of a player would swallow
 * clicks meant for the player underneath, so only the logo stays a link and
 * the title becomes plain text.
 *
 * The link opens a new tab, because the common host is an iframe and a
 * same-tab link would replace the player with a full details page inside that
 * frame's box.
 *
 * The title is slotted rather than taken as a property, because it is
 * content: it reads as the item's name whether or not this element upgrades,
 * and it needs no binding to be correct.
 *
 * @slot - The item's title.
 * @csspart item-link - The anchor pointing back at the item.
 * @csspart title - The item's title.
 * @cssprop --ia-item-title-bar-height - Height of the strip when placed
 * `above`.
 * @cssprop --primaryTextColor - Colour of the title and logo. Spelled the way
 * offshoot's theaters already set it, rather than this component's own
 * prefix, because they are the consumer this bar was lifted out of.
 * @cssprop --ia-item-title-bar-text-shadow - Shadow under the title when
 * placed `over`. Set to `none` on a player that always letterboxes on black.
 * @cssprop --ia-item-title-bar-logo-filter - Filter on the logo when placed
 * `over`. Ghosts the mark to petabox's weight and carries the title's shadow.
 * Set to `none` for a solid mark with no shadow.
 */
@customElement('ia-item-title-bar')
@localized()
export class IAItemTitleBar extends LitElement {
  /** The item's identifier, used to build the link back to it. */
  @property({ type: String }) identifier = '';

  /** The host the item lives on, for pointing at a mirror or a dev box. */
  @property({ type: String }) baseHost = 'archive.org';

  /**
   * Whether the host gave the bar its own strip or sat it on the player.
   *
   * Reflected, because the two placements differ in layout rather than in
   * content and the styles key off the attribute.
   */
  @property({ type: String, reflect: true })
  placement: ItemTitleBarPlacement = 'above';

  render() {
    return this.placement === 'over' ? this.overTemplate : this.aboveTemplate;
  }

  /**
   * The item's name as plain text, read back out of the slot.
   *
   * The name is content, so it arrives as slotted markup rather than as a
   * property. The link still has to say where it goes, though, and "this
   * item" is a poor thing to announce when the item is named right there.
   */
  @state() private itemTitle = '';

  /**
   * Watches the light DOM for the title changing.
   *
   * `slotchange` is not enough. It fires when the assigned nodes change, and
   * a host that binds the title — `<ia-item-title-bar>${title}</…>`, the
   * ordinary shape — has lit-html write the new text into the same text node
   * it already made. The assignment never changes, so nothing fires, and the
   * link would go on naming the item before this one while the bar visibly
   * named the new one. That is also what WCAG calls label-in-name: the
   * accessible name has to contain the visible text.
   */
  private titleObserver?: MutationObserver;

  connectedCallback(): void {
    super.connectedCallback();
    this.titleObserver ??= new MutationObserver(() => this.readItemTitle());
    this.titleObserver.observe(this, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    this.readItemTitle();
  }

  disconnectedCallback(): void {
    this.titleObserver?.disconnect();
    super.disconnectedCallback();
  }

  private readItemTitle(): void {
    this.itemTitle = (this.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  /** Where the link goes, said in full, for the tooltip and the screen reader. */
  private get linkLabel(): string {
    const title = this.itemTitle;
    return title
      ? msg(str`Go to ${title} on the Internet Archive`)
      : msg('Go to this item on the Internet Archive');
  }

  /** The item's name, wherever this placement puts it. */
  private get titleTemplate() {
    return html`<span class="title" part="title"><slot></slot></span>`;
  }

  private get linkTemplate() {
    return html`
      <a
        class="item-link"
        part="item-link"
        href="https://${this.baseHost}/details/${this.identifier}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label=${this.linkLabel}
        title=${this.linkLabel}
      >
        ${iaLogo} ${this.placement === 'above' ? this.titleTemplate : null}
      </a>
    `;
  }

  /** A strip of its own: one link carrying the logo and the title together. */
  private get aboveTemplate() {
    return this.linkTemplate;
  }

  /**
   * Sat on the player: the title at one end as text, the link at the other as
   * the logo alone, so everything between the two stays the player's.
   */
  private get overTemplate() {
    return html`${this.titleTemplate}${this.linkTemplate}`;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --item-title-bar-height--: var(--ia-item-title-bar-height, 34px);
          --item-title-bar-text-shadow--: var(
            --ia-item-title-bar-text-shadow,
            0 1px 3px rgba(0, 0, 0, 0.8)
          );
          --item-title-bar-logo-filter--: var(
            --ia-item-title-bar-logo-filter,
            opacity(0.45) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.8))
          );

          display: flex;
          box-sizing: border-box;
          color: var(--primaryTextColor, var(--ia-color-text-inverse--));
          /* The strip's height is a contract: the host reserves it out of
           * what it gives the player. A host that lays this out in a flex
           * column would otherwise shrink it to fit and crop the chrome. */
          flex: none;
        }

        .item-link {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          color: inherit;
        }

        /* A long title is clamped rather than allowed to grow the bar, whose
         * height the host has reserved out of the space it gives the player. */
        .title {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          text-align: left;
          line-height: initial;
        }

        /*
         * The icon is 1em square and follows currentColor, so each placement
         * sets the size it wants rather than inheriting whatever the text
         * happens to be. Block, so it stops being inline: a line box around
         * it parks the leftover descender space under the mark and sits it
         * against the top of the strip.
         */
        .item-link svg {
          display: block;
          width: 26px;
          height: 26px;
        }

        .item-link:hover {
          text-decoration: underline;
        }

        /*
         * Above: the host reserved the height, so the bar fills it.
         *
         * Sized in fixed pixels throughout, rather than rem or the size
         * tokens. These numbers match what petabox's embed draws, and a host
         * with a root other than 10px, or a reader's larger font setting
         * through --ia-unit, would otherwise scale the chrome away from the
         * embed it is supposed to match. The height is still a custom property, so a host that
         * wants a different strip says so outright.
         */
        :host([placement='above']) {
          padding: 0 10px;
          height: var(--item-title-bar-height--);
          font-size: 14px;
        }

        /*
         * The link fills the strip the host reserved, rather than stopping
         * where the title's text does. This placement's whole advantage is a
         * large and forgiving target, and an anchor that hugs its content
         * leaves most of a wide bar looking clickable while doing nothing.
         */
        :host([placement='above']) .item-link {
          flex: 1;
        }

        :host([placement='above']) svg {
          margin-right: 5px;
        }

        /*
         * Over: the bar floats on the player, so it is taken out of flow and
         * pinned across the top. The host's container has to be a positioned
         * ancestor for that to land anywhere sensible.
         */
        :host([placement='over']) {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          /* The player is a sibling that comes after this one, and a player
           * that draws its own positioned content would otherwise paint over
           * the title. A bar that loses to what it floats on is not floating
           * on it, so it claims a layer rather than trusting source order.
           *
           * Two layers, not one: a player's page arrows and other chrome sit
           * on a layer of their own, and an equal z-index hands the pixels
           * back to source order -- which is to say, to the player. */
          z-index: 2;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          /*
           * Matching the inset petabox's image embed uses: 2px from the top
           * and the right, 10px from the left, at 22px. It is deliberately
           * tight. An image player letterboxes what it is showing, so a bar
           * held close to the edge stays in that dead band instead of sitting
           * on the picture, and the two embeds line up beside each other.
           */
          padding: 2px 2px 2px 10px;
          font-size: 22px;
          /* Everything between the title and the logo belongs to the player
           * underneath, so the bar lets clicks through and takes back only
           * the link. */
          pointer-events: none;
        }

        :host([placement='over']) .item-link {
          pointer-events: auto;
          flex: none;
        }

        /* 30px square, the size petabox gives the mark in an image embed. */
        :host([placement='over']) svg {
          width: 30px;
          height: 30px;
        }

        /*
         * The title sits on whatever the player happens to be showing, which
         * is frequently light. The shadow keeps white legible there without
         * painting the bar this placement exists to avoid. petabox needs none
         * because its embed letterboxes on black, so a host that knows its
         * player always does the same can set both of these to "none" and get
         * the flat chrome back.
         */
        :host([placement='over']) .title {
          text-shadow: var(--item-title-bar-text-shadow--);
        }

        /*
         * Ghosted, the way petabox draws it: its glogo-ghost.png never goes
         * above 127/255 alpha, which lands around rgb(116,116,116) on the
         * black an image embed letterboxes with. A solid white mark reads as
         * roughly twice as bright and pulls the eye off the item. The shadow
         * rides along so the mark survives a pale page under it.
         */
        :host([placement='over']) svg {
          filter: var(--item-title-bar-logo-filter--);
        }

        @media (prefers-reduced-motion: no-preference) {
          .item-link {
            transition: opacity 0.2s;
          }
        }

        :host([placement='over']) .item-link:hover {
          opacity: 0.8;
          text-decoration: none;
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-item-title-bar': IAItemTitleBar;
  }
}
