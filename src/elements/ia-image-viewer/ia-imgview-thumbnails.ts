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
  anchorIndex,
  ASSUMED_THUMBNAIL_SIZE,
  GALLERY_OVERSCAN,
  type GalleryLayout,
  galleryLayout,
  type GalleryMetrics,
  largestTileSize,
  MIN_TILE_SIZE,
  THUMBNAIL_MAX_SCALE,
  tileCentre,
  type TileRange,
  type TileRangeChangedDetail,
  type ThumbnailSelectedDetail,
  visibleRange,
} from './gallery';
import {
  type Box,
  containBox,
  readTiming,
  type Timing,
  transformBetween,
} from './fluid';
import { imageTitle } from './image-title';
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
 * @fires tileRangeChanged - The tile sizes on offer, or the one in use,
 *   changed. The detail is a `TileRangeChangedDetail`.
 */
@customElement('ia-imgview-thumbnails')
@localized()
export class IAImageViewerThumbnails extends LitElement {
  @property({ type: Array }) images: ImageViewerImage[] = [];

  /** The image the viewer is on, which is marked and kept in view. */
  @property({ type: Number }) currentIndex = 0;

  /** A single scrolling row instead of a grid. */
  @property({ type: Boolean, reflect: true }) strip = false;

  /** Captions each tile with the image's title. */
  @property({ type: Boolean, reflect: true, attribute: 'show-titles' })
  showTitles = false;

  /** Rows of the grid, or tiles of the strip, rendered beyond the screen. */
  @property({ type: Number }) overscan = GALLERY_OVERSCAN;

  /** The tile size picked, in pixels. Unset uses the stylesheet's. */
  @property({ type: Number }) tileSize?: number;

  /** The smallest tile the size slider goes down to, in pixels. */
  @property({ type: Number }) minTileSize = MIN_TILE_SIZE;

  /** How many screen pixels one thumbnail pixel may cover. */
  @property({ type: Number }) maxScale = THUMBNAIL_MAX_SCALE;

  /** A tile whose picture is left out while it's in the air. */
  @property({ attribute: false }) flyingIndex?: number;

  /** The longest side of the biggest thumbnail loaded so far. 0 before one. */
  @state() private thumbnailSide = 0;

  @state() private pixelRatio = window.devicePixelRatio;

  private pixelRatioQuery?: MediaQueryList;

  private range?: TileRange;

  /**
   * The image held still while the tiles change size, and how far down the
   * screen its middle belongs. Kept across resizes, so one that runs into an
   * end of the set doesn't shift it for good.
   */
  private anchor?: { index: number; offset: number };

  /** Where the last programmatic scroll was headed. */
  private scrollTarget?: number;

  /** The tile that takes keyboard focus. */
  @state() private activeIndex = 0;

  @state() private metrics?: GalleryMetrics;

  /** How far the tiles are scrolled from their start. */
  @state() private scrolled = 0;

  @query('.viewport') private viewport?: HTMLElement;

  @query('.probe') private probe?: HTMLElement;

  @query('.caption-probe') private captionProbe?: HTMLElement;

  private failed = new Set<string>();

  /** Where the tiles were before a change of size, to move them from. */
  private movingFrom?: Map<number, DOMRect>;

  /** How the next render's scroll position gets onto the scroller. */
  private pendingScroll?: ScrollBehavior;

  private resizeObserver = new ResizeObserver(() => this.measure());

  connectedCallback(): void {
    super.connectedCallback();
    this.observeSize();
    this.watchPixelRatio();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver.disconnect();
    this.pixelRatioQuery?.removeEventListener('change', this.watchPixelRatio);
  }

  /** Follows a move to a screen with a different pixel density. */
  private watchPixelRatio = (): void => {
    this.pixelRatioQuery?.removeEventListener('change', this.watchPixelRatio);
    this.pixelRatio = window.devicePixelRatio;
    this.pixelRatioQuery = window.matchMedia(
      `(resolution: ${this.pixelRatio}dppx)`,
    );
    this.pixelRatioQuery.addEventListener('change', this.watchPixelRatio);
  };

  protected firstUpdated(): void {
    this.observeSize();
    this.measure();
  }

  /** The probe is watched too, so a new tile size or gap is picked up. */
  private observeSize(): void {
    if (!this.probe || !this.captionProbe) return;
    this.resizeObserver.observe(this);
    this.resizeObserver.observe(this.probe);
    this.resizeObserver.observe(this.captionProbe);
  }

  private tileSizeFor(thumbnailSide: number): number {
    const { pixelRatio, maxScale, minTileSize } = this;
    const largest = largestTileSize(thumbnailSide, pixelRatio, maxScale);
    return Math.max(largest, minTileSize);
  }

  /** Where the size slider stops. */
  private get maxTileSize(): number {
    return this.tileSizeFor(this.thumbnailSide || ASSUMED_THUMBNAIL_SIZE);
  }

  /** The sizes the stylesheet works the tile size out from. */
  private applySizes(): void {
    const chosen = this.tileSize;
    if (chosen) {
      const wanted = Math.max(chosen, this.minTileSize);
      this.style.setProperty('--tile-wanted--', `${wanted}px`);
    } else {
      this.style.removeProperty('--tile-wanted--');
    }
    // The stylesheet's size is held to the assumed thumbnail size, so tiles
    // don't move as thumbnails load. A picked size is held to the real one.
    const cap = chosen
      ? this.thumbnailSide && this.maxTileSize
      : this.tileSizeFor(ASSUMED_THUMBNAIL_SIZE);
    if (cap) this.style.setProperty('--tile-max--', `${cap}px`);
    else this.style.removeProperty('--tile-max--');
    const scale = (this.maxScale || THUMBNAIL_MAX_SCALE) / this.pixelRatio;
    this.style.setProperty('--pixel-scale--', String(scale));
  }

  private reportRange(): void {
    if (!this.metrics) return;
    const range = {
      min: this.minTileSize,
      max: this.maxTileSize,
      size: this.metrics.tile,
    };
    const old = this.range;
    if (
      old?.min === range.min &&
      old.max === range.max &&
      old.size === range.size
    ) {
      return;
    }
    this.range = range;
    this.dispatchEvent(
      new CustomEvent<TileRangeChangedDetail>('tileRangeChanged', {
        detail: range,
      }),
    );
  }

  protected willUpdate(changed: PropertyValues): void {
    this.applySizes();
    if (changed.has('images')) this.anchor = undefined;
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
    this.reportRange();
    const behavior = this.pendingScroll;
    // The scroll waits for the tiles' area, or there's nowhere to scroll to.
    const content = this.shadowRoot?.querySelector('.content');
    if (!behavior || !this.viewport || !content) return this.moveTiles();
    this.pendingScroll = undefined;
    this.scrollViewport(behavior);
    this.moveTiles();
  }

  /** Moves the tiles on from where a change of size found them. */
  private moveTiles(): void {
    const from = this.movingFrom;
    this.movingFrom = undefined;
    if (from) this.moveFrom(from, readTiming(this));
  }

  private tileElement(index: number): HTMLElement | null {
    const tile = this.shadowRoot?.querySelector<HTMLElement>(
      `.tile[data-index="${index}"]`,
    );
    return tile ?? null;
  }

  /**
   * Resolves once the tiles are measured as they now are, with the current
   * image's scrolled into view.
   */
  async ready(): Promise<void> {
    await this.updateComplete;
    // Without waiting to be told that the space has changed size.
    this.measure();
    this.showCurrent(false);
    this.requestUpdate();
    while (!(await this.updateComplete));
  }

  /** Where each rendered tile is on screen now, moving or not. */
  tileRects(): Map<number, DOMRect> {
    const tiles = this.shadowRoot?.querySelectorAll<HTMLElement>('.tile');
    return new Map(
      Array.from(tiles ?? [], tile => [
        Number(tile.dataset['index']),
        tile.getBoundingClientRect(),
      ]),
    );
  }

  /**
   * Moves each tile to its place from where it was in `from`, and fades in the
   * ones that weren't there. Nothing moves with reduced motion.
   */
  moveFrom(from: Map<number, DOMRect>, { duration, easing }: Timing): void {
    if (from.size === 0 || prefersReducedMotion()) return;
    for (const index of this.tileRects().keys()) {
      const tile = this.tileElement(index);
      if (!tile) continue;
      tile.getAnimations().forEach(animation => animation.cancel());
      const was = from.get(index);
      const place = tile.getBoundingClientRect();
      const start = was
        ? { transformOrigin: '0 0', transform: transformBetween(was, place) }
        : { opacity: 0 };
      const end = was ? { transformOrigin: '0 0', transform: 'none' } : {};
      tile.animate([start, end], { duration, easing });
    }
  }

  /** The width-to-height ratio of a tile's thumbnail, once it has loaded. */
  ratioOf(index: number): number | undefined {
    const img = this.tileElement(index)?.querySelector('img');
    if (!img?.naturalHeight) return undefined;
    return img.naturalWidth / img.naturalHeight;
  }

  /** Where a tile's picture is on screen, if the tile is rendered. */
  pictureRect(index: number, ratio?: number): Box | undefined {
    const tile = this.tileElement(index);
    const box = (tile?.querySelector('img') ?? tile)?.getBoundingClientRect();
    if (!box?.width || !ratio) return undefined;
    return containBox(box, ratio);
  }

  private measure(): void {
    const { offsetWidth: tile = 0, offsetHeight: gap = 0 } = this.probe ?? {};
    const width = this.viewport?.clientWidth ?? 0;
    const height = this.viewport?.clientHeight ?? 0;
    const caption = this.captionProbe?.offsetHeight ?? 0;
    const next = { width, height, tile, gap, caption };
    if (!width || !tile || this.sameMetrics(next)) return;
    const before = this.anchorPosition();
    this.noteResize(next.tile);
    this.metrics = next;
    if (before) this.holdStill(before);
    else this.showCurrent(false);
  }

  /** Notes where the tiles are when they're about to change size. */
  private noteResize(tile: number): void {
    const resized = this.metrics && this.metrics.tile !== tile;
    if (resized) this.movingFrom = this.tileRects();
  }

  private sameMetrics(next: GalleryMetrics): boolean {
    const old = this.metrics;
    return (
      old?.width === next.width &&
      old.height === next.height &&
      old.tile === next.tile &&
      old.gap === next.gap &&
      old.caption === next.caption
    );
  }

  /** The anchor to hold through a change of layout. */
  private anchorPosition(): { index: number; offset: number } | undefined {
    const layout = this.layout;
    if (!layout || !this.metrics) return undefined;
    if (this.anchor) return this.anchor;
    const { tile } = this.metrics;
    const index = anchorIndex(
      this.currentIndex,
      this.images.length,
      this.strip,
      layout,
      tile,
      this.viewportLength,
      this.scrolled,
    );
    const centre = tileCentre(index, this.strip, layout, tile);
    this.anchor = { index, offset: centre - this.scrolled };
    return this.anchor;
  }

  /** Scrolls so the anchor stays where it was in the new layout. */
  private holdStill({
    index,
    offset,
  }: {
    index: number;
    offset: number;
  }): void {
    const layout = this.layout;
    if (!layout || !this.metrics) return;
    const centre = tileCentre(index, this.strip, layout, this.metrics.tile);
    const length = this.strip ? layout.width : layout.height;
    const end = Math.max(0, length - this.viewportLength);
    this.scrolled = Math.max(0, Math.min(centre - offset, end));
    this.scrollTarget = this.scrolled;
    this.pendingScroll = 'instant';
  }

  private get layout(): GalleryLayout | undefined {
    if (!this.metrics) return undefined;
    return galleryLayout(this.images.length, this.strip, this.metrics);
  }

  /** How long a tile is along the scrolling axis, its title included. */
  private get tileLength(): number {
    const { tile = 0, caption = 0 } = this.metrics ?? {};
    return this.strip ? tile : tile + caption;
  }

  private get viewportLength(): number {
    const { width = 0, height = 0 } = this.metrics ?? {};
    return this.strip ? width : height;
  }

  /** The scroll position that puts a tile in the middle of the screen. */
  private centreOf(index: number, layout: GalleryLayout): number {
    const length = this.strip ? layout.width : layout.height;
    const centre = tileCentre(index, this.strip, layout, this.tileLength);
    const target = centre - this.viewportLength / 2;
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
    this.anchor = undefined;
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
    this.scrollTarget = to;
    if (!this.strip) this.viewport?.scrollTo({ top: to, behavior });
    // Right to left, a scroller counts down from 0.
    else this.viewport?.scrollTo({ left: this.rtl ? -to : to, behavior });
  }

  private onScroll(): void {
    const { scrollTop = 0, scrollLeft = 0 } = this.viewport ?? {};
    this.scrolled = this.strip ? Math.abs(scrollLeft) : scrollTop;
    // A scroll that isn't ours is the person moving on from the anchor.
    if (Math.abs(this.scrolled - (this.scrollTarget ?? -1)) > 1) {
      this.anchor = undefined;
      this.scrollTarget = undefined;
    }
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
    this.tileElement(index)?.focus({ preventScroll: true });
  }

  /** Scrolls just far enough for a tile to be fully on screen. */
  private reveal(index: number): void {
    const layout = this.layout;
    if (!layout || !this.metrics) return;
    const { gap } = this.metrics;
    const line = this.strip ? index : Math.floor(index / layout.columns);
    const start = this.strip ? layout.startInline : layout.startBlock;
    const pitch = this.strip ? layout.pitch : layout.rowPitch;
    const top = start + line * pitch;
    const min = top + this.tileLength + gap - this.viewportLength;
    const to = Math.min(Math.max(this.scrolled, min), top - gap);
    this.scrolled = Math.max(0, to);
    this.anchor = undefined;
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

  /**
   * Notes a thumbnail's real size, which caps how large it's drawn and how far
   * the slider goes.
   */
  private onThumbnailLoad(e: Event): void {
    const img = e.target as HTMLImageElement;
    const { naturalWidth, naturalHeight } = img;
    img.style.setProperty('--natural-width--', String(naturalWidth));
    img.style.setProperty('--natural-height--', String(naturalHeight));
    const side = Math.max(naturalWidth, naturalHeight);
    if (side > this.thumbnailSide) this.thumbnailSide = side;
  }

  private markFailed(url: string): void {
    this.failed.add(url);
    this.requestUpdate();
  }

  private tileClass(index: number): string {
    return index === this.flyingIndex ? 'tile flying' : 'tile';
  }

  private tileTemplate(index: number, layout: GalleryLayout): TemplateResult {
    const image = this.images[index];
    const { thumbnail } = image;
    const position = msg(str`Image ${index + 1} of ${this.images.length}`);
    const line = this.strip ? 0 : Math.floor(index / layout.columns);
    const column = this.strip ? index : index % layout.columns;
    const { tile = 0, caption = 0 } = this.metrics ?? {};
    const place = {
      width: `${tile}px`,
      height: `${tile + caption}px`,
      insetInlineStart: `${layout.startInline + column * layout.pitch}px`,
      top: `${layout.startBlock + line * layout.rowPitch}px`,
    };
    const title = this.showTitles ? imageTitle(image) : undefined;

    return html`<button
      type="button"
      class=${this.tileClass(index)}
      data-index=${index}
      style=${styleMap(place)}
      tabindex=${index === this.activeIndex ? 0 : -1}
      aria-label=${`${position}: ${title ?? image.title ?? image.name}`}
      title=${title ?? nothing}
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
              @load=${this.onThumbnailLoad}
              @error=${() => this.markFailed(thumbnail)}
            />`,
          )
        : nothing}
      ${title ? this.captionTemplate(title) : nothing}
    </button>`;
  }

  /** As text only, so a title that looks like markup is shown as written. */
  private captionTemplate(title: string): TemplateResult {
    return html`<span class="caption" aria-hidden="true">
      <span class="caption-text" dir="auto">${title}</span>
    </span>`;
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
      <div class="caption-probe" aria-hidden="true"></div>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --tile-size--: var(--image-viewer-tile-size, 128px);
          --tile-effective--: min(
            var(--tile-wanted--, var(--tile-size--)),
            var(--tile-max--, 100000px)
          );
          --tile-gap--: var(--image-viewer-tile-gap, 8px);
          --tile-background--: var(
            --image-viewer-tile-background,
            rgba(255, 255, 255, 0.08)
          );
          --tile-marker--: var(
            --image-viewer-tile-marker-color,
            var(--true-white)
          );

          --caption-height--: 0px;
          --caption-font-size--: var(--image-viewer-caption-font-size, 12px);
          --caption-lines--: var(--image-viewer-caption-lines, 2);

          display: block;
          position: relative;
          width: 100%;
        }

        :host([show-titles]) {
          /* Whole pixels, so rows are placed where they're measured. */
          --caption-height--: calc(
            var(--caption-lines--) *
              round(var(--caption-font-size--) * 1.3, 1px) + 4px
          );
        }

        :host([strip]) {
          --tile-size--: var(--image-viewer-strip-tile-size, 80px);

          /* The row of tiles scrolls, so it mustn't widen what holds it. */
          contain: inline-size;

          /* A tile, the gap on each side, and room for a scrollbar. */
          height: calc(
            var(--tile-effective--) + var(--caption-height--) + 2 *
              var(--tile-gap--) + 8px
          );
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
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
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
          height: calc(100% - var(--caption-height--));
          /* Keeps the title at the foot of a tile under a small thumbnail. */
          margin-block: auto;
          max-width: calc(
            var(--natural-width--, 192) * var(--pixel-scale--, 1) * 1px
          );
          max-height: calc(
            var(--natural-height--, 192) * var(--pixel-scale--, 1) * 1px
          );
          object-fit: contain;
          border-radius: inherit;
        }

        .caption {
          flex: none;
          box-sizing: border-box;
          width: 100%;
          height: var(--caption-height--);
          margin-top: auto;
          padding: 2px;
          overflow: hidden;
          color: var(--image-viewer-text-color, var(--true-white));
          font-size: var(--caption-font-size--);
          line-height: round(var(--caption-font-size--) * 1.3, 1px);
        }

        /*
         * Browsers centre a clamped line before adding its ellipsis, which
         * leaves it off centre. So the text is start-aligned in a box that
         * shrinks to it: one line sits in the middle, and wrapped lines share
         * an edge.
         */
        .caption-text {
          width: fit-content;
          margin-inline: auto;
          text-align: start;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: var(--caption-lines--);
          overflow: hidden;
          overflow-wrap: anywhere;
        }

        /* A focused tile gives its whole title the run of the tile. */
        .tile:focus-visible .caption {
          position: absolute;
          bottom: 0;
          height: auto;
          max-height: 100%;
          background: rgba(0, 0, 0, 0.85);
        }

        .tile:focus-visible .caption-text {
          text-align: center;
          -webkit-line-clamp: none;
        }

        .tile.flying img {
          visibility: hidden;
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
          width: var(--tile-effective--);
          height: var(--tile-gap--);
        }

        .caption-probe {
          position: absolute;
          visibility: hidden;
          pointer-events: none;
          width: 1px;
          height: var(--caption-height--);
        }

        @media (max-width: 600px) {
          :host {
            --tile-size--: var(--image-viewer-tile-size, 96px);
          }

          :host([strip]) {
            --tile-size--: var(--image-viewer-strip-tile-size, 64px);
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
