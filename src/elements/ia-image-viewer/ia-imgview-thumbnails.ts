import {
  css,
  type CSSResultGroup,
  html,
  LitElement,
  nothing,
  type PropertyValues,
  type TemplateResult,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { keyed } from 'lit/directives/keyed.js';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';
import { localized, msg, str } from '@lit/localize';

import themeStyles from '@src/themes/theme-styles';
import { customElement } from '@src/utils/custom-element';
import { prefersReducedMotion } from '@src/utils/prefers-reduced-motion';
import {
  GALLERY_OVERSCAN,
  type GalleryLayout,
  galleryLayout,
  type GalleryMetrics,
  type ThumbnailSelectedDetail,
  visibleRange,
} from './gallery';
import type { ImageViewerImage } from './models';

/**
 * Thumbnails of every image in the viewer, as a grid or as a one-row strip.
 *
 * Only the tiles on or near the screen are rendered, so only their thumbnails
 * are requested, however long the set is. It never asks for anything but
 * `thumbnail`: an image without one gets a blank tile.
 *
 * Arrow keys, Home and End move between tiles, and Enter picks one.
 *
 * @fires thumbnailSelected - A tile was picked. The detail is a
 *   `ThumbnailSelectedDetail`.
 */
@customElement('ia-imgview-thumbnails')
@localized()
export class IAImageViewerThumbnails extends LitElement {
  @property({ type: Array }) images: ImageViewerImage[] = [];

  /** The image the viewer is on, which is marked and kept in view. */
  @property({ type: Number }) currentIndex = 0;

  /** A single scrolling row instead of a grid. */
  @property({ type: Boolean, reflect: true }) strip = false;

  /** Rows of the grid, or tiles of the strip, rendered beyond the screen. */
  @property({ type: Number }) overscan = GALLERY_OVERSCAN;

  /** The tile that takes keyboard focus. */
  @state() private activeIndex = 0;

  @state() private metrics?: GalleryMetrics;

  /** How far the tiles are scrolled from their start. */
  @state() private scrolled = 0;

  @query('.viewport') private viewport?: HTMLElement;

  @query('.probe') private probe?: HTMLElement;

  private failed = new Set<string>();

  /** How the next render's scroll position gets onto the scroller. */
  private pendingScroll?: ScrollBehavior;

  private resizeObserver = new ResizeObserver(() => this.measure());

  connectedCallback(): void {
    super.connectedCallback();
    this.observeSize();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver.disconnect();
  }

  protected firstUpdated(): void {
    this.observeSize();
    this.measure();
  }

  /** The probe is watched too, so a new tile size or gap is picked up. */
  private observeSize(): void {
    if (!this.probe) return;
    this.resizeObserver.observe(this);
    this.resizeObserver.observe(this.probe);
  }

  protected willUpdate(changed: PropertyValues): void {
    const previous = changed.get('images') as ImageViewerImage[] | undefined;
    // A host may hand over a fresh array of the same images on every render,
    // which mustn't move someone who is browsing the thumbnails.
    const replaced =
      changed.has('images') &&
      (previous?.length !== this.images.length ||
        previous[this.currentIndex]?.name !==
          this.images[this.currentIndex]?.name);
    if (changed.has('currentIndex') || replaced) {
      this.activeIndex = this.currentIndex;
      this.showCurrent();
    }
  }

  protected updated(): void {
    const behavior = this.pendingScroll;
    if (!behavior || !this.viewport || !this.metrics) return;
    this.pendingScroll = undefined;
    this.scrollViewport(behavior);
  }

  private measure(): void {
    const { offsetWidth: tile = 0, offsetHeight: gap = 0 } = this.probe ?? {};
    const width = this.viewport?.clientWidth ?? 0;
    const height = this.viewport?.clientHeight ?? 0;
    if (!width || !tile) return;
    const old = this.metrics;
    if (
      old?.width === width &&
      old.height === height &&
      old.tile === tile &&
      old.gap === gap
    ) {
      return;
    }
    this.metrics = { width, height, tile, gap };
    this.showCurrent(false);
  }

  private get layout(): GalleryLayout | undefined {
    if (!this.metrics) return undefined;
    return galleryLayout(this.images.length, this.strip, this.metrics);
  }

  private get viewportLength(): number {
    const { width = 0, height = 0 } = this.metrics ?? {};
    return this.strip ? width : height;
  }

  /** The scroll position that puts a tile in the middle of the screen. */
  private centreOf(index: number, layout: GalleryLayout): number {
    const line = this.strip ? index : Math.floor(index / layout.columns);
    const start = this.strip ? layout.startInline : layout.startBlock;
    const tile = this.metrics?.tile ?? 0;
    const length = this.strip ? layout.width : layout.height;
    const target =
      start + line * layout.pitch - (this.viewportLength - tile) / 2;
    return Math.max(0, Math.min(target, length - this.viewportLength));
  }

  /**
   * Scrolls to the current image on the next render, once the tiles' area has
   * its size. A short hop is smooth. A long one jumps, since gliding past every
   * tile in between would request all of them.
   */
  private showCurrent(smoothAllowed = true): void {
    const layout = this.layout;
    if (!layout || this.images.length === 0) return;
    const target = this.centreOf(this.currentIndex, layout);
    const near = Math.abs(target - this.scrolled) <= this.viewportLength;
    const rendered = !!this.shadowRoot?.querySelector('.content');
    const smooth = smoothAllowed && rendered && near && !prefersReducedMotion();
    this.pendingScroll = smooth ? 'smooth' : 'instant';
    // A smooth scroll reports its own progress.
    if (!smooth) this.scrolled = target;
  }

  private get rtl(): boolean {
    return getComputedStyle(this).direction === 'rtl';
  }

  private scrollViewport(behavior: ScrollBehavior): void {
    const layout = this.layout;
    if (!layout) return;
    const to =
      behavior === 'smooth'
        ? this.centreOf(this.currentIndex, layout)
        : this.scrolled;
    if (!this.strip) this.viewport?.scrollTo({ top: to, behavior });
    // Right to left, a scroller counts down from 0.
    else this.viewport?.scrollTo({ left: this.rtl ? -to : to, behavior });
  }

  private onScroll(): void {
    const { scrollTop = 0, scrollLeft = 0 } = this.viewport ?? {};
    this.scrolled = this.strip ? Math.abs(scrollLeft) : scrollTop;
  }

  /** Focuses the current image's tile. */
  async focusCurrent(): Promise<void> {
    await this.updateComplete;
    // The first measure may still be on its way.
    if (!this.metrics) this.measure();
    await this.focusTile(this.currentIndex);
  }

  private async focusTile(index: number): Promise<void> {
    this.activeIndex = index;
    await this.updateComplete;
    this.shadowRoot
      ?.querySelector<HTMLElement>(`.tile[data-index="${index}"]`)
      ?.focus({ preventScroll: true });
  }

  /** Scrolls just far enough for a tile to be fully on screen. */
  private reveal(index: number): void {
    const layout = this.layout;
    if (!layout || !this.metrics) return;
    const { tile, gap } = this.metrics;
    const line = this.strip ? index : Math.floor(index / layout.columns);
    const start = this.strip ? layout.startInline : layout.startBlock;
    const top = start + line * layout.pitch;
    const min = top + tile + gap - this.viewportLength;
    const to = Math.min(Math.max(this.scrolled, min), top - gap);
    this.scrolled = Math.max(0, to);
    this.pendingScroll = 'instant';
  }

  private stepFor(key: string): number | undefined {
    const columns = this.layout?.columns ?? 1;
    const forward = this.rtl ? -1 : 1;
    const steps: Record<string, number> = {
      ArrowRight: forward,
      ArrowLeft: -forward,
      Home: -this.images.length,
      End: this.images.length,
    };
    if (!this.strip) {
      steps['ArrowUp'] = -columns;
      steps['ArrowDown'] = columns;
    }
    return steps[key];
  }

  private onKeydown(e: KeyboardEvent): void {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const step = this.stepFor(e.key);
    if (step === undefined) return;
    // The viewer listens for arrows on the document, and would move too.
    e.preventDefault();
    e.stopPropagation();
    const last = this.images.length - 1;
    let next = this.activeIndex + step;
    // Up or down off the edge of the grid stays put.
    if (e.key.startsWith('Arrow') && (next < 0 || next > last)) return;
    next = Math.max(0, Math.min(last, next));
    this.reveal(next);
    this.focusTile(next);
  }

  private select(index: number): void {
    this.activeIndex = index;
    this.dispatchEvent(
      new CustomEvent<ThumbnailSelectedDetail>('thumbnailSelected', {
        detail: { index },
      }),
    );
  }

  /** The tiles to render, in order, including the one that holds focus. */
  private indicesToRender(layout: GalleryLayout): number[] {
    const count = this.images.length;
    if (count === 0) return [];
    const { first, last } = visibleRange(
      count,
      this.strip,
      layout,
      this.viewportLength,
      this.scrolled,
      this.overscan,
    );
    const indices = Array.from(
      { length: last - first + 1 },
      (_, i) => first + i,
    );
    const active = this.activeIndex;
    if (active >= 0 && active < first) indices.unshift(active);
    if (active > last && active < count) indices.push(active);
    return indices;
  }

  private markFailed(url: string): void {
    this.failed.add(url);
    this.requestUpdate();
  }

  private tileTemplate(index: number, layout: GalleryLayout): TemplateResult {
    const image = this.images[index];
    const { thumbnail } = image;
    const position = msg(str`Image ${index + 1} of ${this.images.length}`);
    const line = this.strip ? 0 : Math.floor(index / layout.columns);
    const column = this.strip ? index : index % layout.columns;
    const place = {
      insetInlineStart: `${layout.startInline + column * layout.pitch}px`,
      top: `${layout.startBlock + line * layout.pitch}px`,
    };

    return html`<button
      type="button"
      class="tile"
      data-index=${index}
      style=${styleMap(place)}
      tabindex=${index === this.activeIndex ? 0 : -1}
      aria-label=${`${position}: ${image.title ?? image.name}`}
      aria-current=${index === this.currentIndex ? 'true' : nothing}
      @click=${() => this.select(index)}
    >
      ${thumbnail && !this.failed.has(thumbnail)
        ? keyed(
            thumbnail,
            html`<img
              src=${thumbnail}
              alt=""
              decoding="async"
              draggable="false"
              @error=${() => this.markFailed(thumbnail)}
            />`,
          )
        : nothing}
    </button>`;
  }

  render(): TemplateResult {
    const layout = this.layout;
    const size = layout && {
      width: this.strip ? `${layout.width}px` : '100%',
      height: `${layout.height}px`,
    };
    return html`
      <div
        class="viewport"
        role="group"
        aria-label=${msg('Thumbnails')}
        @scroll=${this.onScroll}
        @keydown=${this.onKeydown}
      >
        ${layout
          ? html`<div class="content" style=${styleMap(size ?? {})}>
              ${repeat(
                this.indicesToRender(layout),
                index => index,
                index => this.tileTemplate(index, layout),
              )}
            </div>`
          : nothing}
      </div>
      <div class="probe" aria-hidden="true"></div>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --tile-size--: var(--image-viewer-tile-size, 128px);
          --tile-gap--: var(--image-viewer-tile-gap, 8px);
          --tile-background--: var(
            --image-viewer-tile-background,
            rgba(255, 255, 255, 0.08)
          );
          --tile-marker--: var(
            --image-viewer-tile-marker-color,
            var(--true-white)
          );

          display: block;
          position: relative;
          width: 100%;
        }

        :host([strip]) {
          --tile-size--: var(--imgview-strip-tile--, 80px);
        }

        .viewport {
          width: 100%;
          height: 100%;
          overflow: hidden auto;
          overscroll-behavior: contain;
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
        }

        :host([strip]) .viewport {
          overflow: auto hidden;
        }

        .content {
          position: relative;
        }

        .tile {
          position: absolute;
          width: var(--tile-size--);
          height: var(--tile-size--);
          padding: 0;
          border: 0;
          border-radius: 2px;
          background: var(--tile-background--);
          cursor: pointer;
          opacity: 0.8;
          -webkit-tap-highlight-color: transparent;
        }

        .tile img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: inherit;
        }

        .tile:hover,
        .tile:focus-visible,
        .tile[aria-current] {
          opacity: 1;
        }

        .tile[aria-current] {
          box-shadow: 0 0 0 3px var(--tile-marker--);
        }

        .tile:focus-visible {
          outline: 2px solid var(--link-color);
          outline-offset: 4px;
        }

        .probe {
          position: absolute;
          visibility: hidden;
          pointer-events: none;
          width: var(--tile-size--);
          height: var(--tile-gap--);
        }

        @media (max-width: 600px) {
          :host {
            --tile-size--: var(--image-viewer-tile-size, 96px);
          }

          :host([strip]) {
            --tile-size--: var(--imgview-strip-tile--, 64px);
          }
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-imgview-thumbnails': IAImageViewerThumbnails;
  }
}
