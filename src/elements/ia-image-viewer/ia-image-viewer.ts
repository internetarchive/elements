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
import { customElement } from '@src/utils/custom-element';
import { classMap } from 'lit/directives/class-map.js';
import { keyed } from 'lit/directives/keyed.js';
import { localized, msg, str } from '@lit/localize';

import closeIcon from '@src/icons/close';
import themeStyles from '@src/themes/theme-styles';
import { prefersReducedMotion } from '@src/utils/prefers-reduced-motion';
import { ImageViewerGestures } from './image-viewer-gestures';
import {
  type ImageViewerImage,
  DEEP_ZOOM_LIMITS,
  iiifInfoUrlOf,
  isLargeImage,
  LARGE_IMAGE_BYTES,
  SCREEN_SIZE_TIMEOUT_MS,
  type ScreenSizeRequestDetail,
  screenSizeUrlOf,
  type SlideDirection,
  type ZoomEngine,
  type ZoomScope,
  type ZoomStart,
  type WrapEdge,
} from './models';
import type { DirectiveResult } from 'lit/directive.js';
import type { IAImageViewerSlide } from './ia-imgview-slide';
import './ia-imgview-slide';
import './ia-imgview-controls';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import './ia-imgview-thumbnails';
import './ia-imgview-view-controls';
import './ia-imgview-scrub-preview';
import { SCRUB_SETTLE_MS, type ScrubDetail } from './ia-imgview-scrubber';
import {
  GALLERY_OVERSCAN,
  type ImageViewerView,
  MIN_TILE_SIZE,
  parseViews,
  THUMBNAIL_MAX_SCALE,
  type ThumbnailSelectedDetail,
} from './gallery';
import { imageTitle } from './image-title';
import { fluidStyles } from './image-viewer-fluid-styles';
import { ImageViewerTransitions } from './image-viewer-transitions';
import { ImageViewerViews } from './image-viewer-views';
import type { IAImageViewerDeepZoom } from './ia-imgview-deep-zoom';
import './ia-imgview-deep-zoom';
import {
  SCREEN_SIZE_FLIP_DELAY_MS,
  type ScreenSizeCopy,
  ScreenSizeLoader,
} from './screen-size-loader';

/** Detail carried by the load and failure events a slide reports. */
type SlideImageEvent = CustomEvent<{ image: ImageViewerImage }>;

/**
 * A swipeable image carousel.
 *
 * Shows one image at a time from a list, with previous/next buttons, a
 * counter, keyboard arrows, horizontal wheel scrolling and touch swipes.
 * Clicking an image opens it in a new tab.
 *
 * The viewer holds no opinion about where the images came from: it takes a
 * plain list of names and URLs, and reports the image it lands on through
 * `imageChanged` so a host can mirror that into its own URL or analytics.
 *
 * @fires imageChanged - The viewer settled on a new image.
 * @fires imageLoaded - An image the viewer showed finished loading.
 * @fires viewChanged - The person picked a view. The detail is `{ view }`.
 * @fires titlesChanged - The person turned titles on or off. The detail is
 *   `{ showTitles }`.
 * @fires imageLoadFailed - An image the viewer showed could not be loaded.
 *   Fires once per image until it loads successfully or the set changes.
 * @fires screenSizeRequestEnded - A request for a `screenSizeUrl` ended. The
 *   detail is a `ScreenSizeRequestDetail`. Showing a copy that has already
 *   arrived asks for nothing, so fires nothing.
 * @fires deepZoomOpened - Deep zoom drew its first sharp picture. Fires only
 *   with `zoomEngine` set to `openseadragon`.
 * @fires deepZoomFailed - Deep zoom couldn't open for an image, so the viewer
 *   went on showing it as before. Detail `{ image, reason }`.
 * @fires imageActivated - An image was clicked. Cancelable: preventing it
 *   stops the default of opening the image in a new tab.
 */
@customElement('ia-image-viewer')
@localized()
export class IAImageViewer extends LitElement {
  @property({ type: Array }) images: ImageViewerImage[] = [];

  /**
   * Name of the image to show. Changing it jumps straight to that image
   * without animating. An unknown name shows the first image.
   */
  @property({ type: String }) currentImageName?: string;

  /**
   * A file bigger than this many bytes is a large image: the viewer says it may
   * take a while, never preloads it, and stops its download when you move on.
   * See `isLargeImage` for what `0`, `Infinity` and a bad value do.
   */
  @property({
    attribute: 'large-image-bytes',
    converter: (value: string | null) =>
      value?.trim() ? Number(value) : LARGE_IMAGE_BYTES,
  })
  largeImageBytes: number = LARGE_IMAGE_BYTES;

  /**
   * How long a large image's `screenSizeUrl` gets to start showing before the
   * viewer loads the image's own file instead.
   */
  @property({ type: Number, attribute: 'screen-size-timeout-ms' })
  screenSizeTimeoutMs: number = SCREEN_SIZE_TIMEOUT_MS;

  /**
   * How many screen-size copies to preload on each side of the image on
   * screen, one at a time, once that image is in. `0` preloads none, and none
   * are preloaded when the browser asks to save data.
   */
  @property({ type: Number, attribute: 'screen-size-preload-count' })
  screenSizePreloadCount = 1;

  /**
   * The views to offer: any of `single`, `filmstrip` (a row of thumbnails under
   * the image) and `grid` (thumbnails in place of the image). Two or more add a
   * switcher by the counter. Off when unset, and with fewer than two images.
   */
  @property({ converter: (value: string | null) => parseViews(value) })
  views?: ImageViewerView[];

  /**
   * The view to show, which the switcher changes. Without `views`, it's the
   * only one. Unset is the first of `views`. A remembered view replaces the
   * starting one.
   */
  @property({ type: String }) view?: ImageViewerView;

  /**
   * Captions the image, and each thumbnail, with its title, or its file name
   * when it has none.
   */
  @property({ type: Boolean, attribute: 'show-titles' })
  showTitles = false;

  /**
   * Adds a button by the counter that turns titles on and off. Takes at least
   * two images.
   */
  @property({ type: Boolean, attribute: 'title-toggle' })
  titleToggle = false;

  /**
   * Stops the view, tile size and titles choice being remembered in this
   * browser.
   */
  @property({ type: Boolean, attribute: 'no-stored-settings' })
  noStoredSettings = false;

  /** The smallest tile the size slider goes down to, in pixels. */
  @property({ type: Number, attribute: 'min-tile-size' })
  minTileSize = MIN_TILE_SIZE;

  /**
   * How many screen pixels one thumbnail pixel may cover, which caps the tile
   * size slider. `1` never upscales a thumbnail.
   */
  @property({ type: Number, attribute: 'thumbnail-max-scale' })
  thumbnailMaxScale = THUMBNAIL_MAX_SCALE;

  /**
   * Rows of the grid, or tiles of the filmstrip, loaded beyond what's on
   * screen on each side.
   */
  @property({ type: Number, attribute: 'gallery-overscan' })
  galleryOverscan = GALLERY_OVERSCAN;

  /**
   * How long the scrubber under the single image rests before the image it's on
   * loads in full.
   */
  @property({ type: Number, attribute: 'scrub-settle-ms' })
  scrubSettleMs = SCRUB_SETTLE_MS;

  private viewState = new ImageViewerViews(this);

  private transitions = new ImageViewerTransitions(this);

  /** The image the scrubber is on, while it's ahead of the viewer. */
  @state() private scrubIndex?: number;

  /**
   * Whether the thumbnail grid is showing in place of the image. Read by the
   * gesture controller, which leaves the keys to the grid.
   */
  get galleryOpen(): boolean {
    return this.viewState.active === 'grid';
  }

  /**
   * Whether the viewer offers thumbnails, which is what turns on its movement,
   * close button and scrubber. Read by the gesture controller.
   */
  get fluid(): boolean {
    return this.viewState.fluid;
  }

  /** Whether there's a close button. Read by the gesture controller. */
  get closable(): boolean {
    return !!this.viewState.closeTo;
  }

  /** Read by the gesture controller, which adds slides after a render. */
  renderNow(): void {
    this.performUpdate();
  }

  /**
   * Which zoom to use. `default` is the viewer's own, which has none: clicking
   * an image opens it in a new tab. `openseadragon` adds a zoom button that
   * opens an image as tiles from an IIIF image server, for an image that has an
   * IIIF address (see `iiifInfoUrl` on the image). Anything else means
   * `default`. Nothing extra is downloaded until someone zooms.
   */
  @property({ type: String, attribute: 'zoom-engine' })
  zoomEngine: ZoomEngine = 'default';

  /**
   * Which images `openseadragon` takes over for: `all` of them, or only the
   * `large` ones (see `largeImageBytes`).
   */
  @property({ type: String, attribute: 'zoom-scope' })
  zoomScope: ZoomScope = 'all';

  /**
   * When `openseadragon` starts. `zoom` waits for the first press of the zoom
   * button. `open` starts it once the picture on screen has loaded, so pinch,
   * ctrl/cmd + wheel, double click or tap and the button all zoom at once. Only
   * the image on screen starts, never its neighbors. A click on the picture
   * doesn't open the original in a new tab then, since a double click would
   * open two.
   */
  @property({ type: String, attribute: 'zoom-start' })
  zoomStart: ZoomStart = 'zoom';

  /**
   * How far in, as a multiple of the fit-to-screen zoom, before deep zoom asks
   * for tiles. Up to there the screen-size copy is sharp enough.
   */
  @property({ type: Number, attribute: 'deep-zoom-tiles-after-zoom' })
  deepZoomTilesAfterZoom = DEEP_ZOOM_LIMITS.tilesAfterZoom;

  /** Deep zoom's tile requests in flight at once. */
  @property({ type: Number, attribute: 'deep-zoom-image-loader-limit' })
  deepZoomImageLoaderLimit = DEEP_ZOOM_LIMITS.imageLoaderLimit;

  /** How many tiles deep zoom keeps in memory. */
  @property({ type: Number, attribute: 'deep-zoom-max-image-cache-count' })
  deepZoomMaxImageCacheCount = DEEP_ZOOM_LIMITS.maxImageCacheCount;

  /** How far deep zoom goes in, in screen pixels per image pixel. */
  @property({ type: Number, attribute: 'deep-zoom-max-zoom-pixel-ratio' })
  deepZoomMaxZoomPixelRatio = DEEP_ZOOM_LIMITS.maxZoomPixelRatio;

  /** How long deep zoom gets to show its first sharp picture. */
  @property({ type: Number, attribute: 'deep-zoom-timeout-ms' })
  deepZoomTimeoutMs = DEEP_ZOOM_LIMITS.timeoutMs;

  /** The image deep zoom was asked for, while it's open or opening. */
  @state() private deepZoomUrl?: string;

  /** Whether the zoomed picture is on screen, which hides the slide. */
  @state() private deepZoomReady = false;

  /** Counts zooms closed, each of which gets its element replaced. */
  private deepZoomGeneration = 0;

  /** The image `deepZoomOpened` was last sent for. */
  private deepZoomOpenedFor?: string;

  /** Images deep zoom couldn't open, so the button isn't offered again. */
  private failedDeepZoom = new Set<string>();

  /** Screen-size copies that failed, so they aren't tried again. */
  private failedScreenSizes = new Set<string>();

  private screenSizeLoader = new ScreenSizeLoader(detail => {
    const { screenSizeUrl } = detail.image;
    if (detail.outcome === 'canceled' && screenSizeUrl) {
      this.unaskedCopies.add(screenSizeUrl);
    }
    this.dispatchEvent(
      new CustomEvent<ScreenSizeRequestDetail>('screenSizeRequestEnded', {
        detail,
      }),
    );
  });

  /** The image last moved to, and when. */
  private movedTo?: { url: string; at: number };

  /** A copy that isn't asked for until the person stops on its image. */
  private heldCopy?: string;

  private holdTimer?: ReturnType<typeof setTimeout>;

  /**
   * Copies held back or canceled, and not asked for since. No slide loads one,
   * including the slide for an image that a move leaves mid-slide.
   */
  private unaskedCopies = new Set<string>();

  /** The way the last move went, which is preloaded first. */
  private direction: SlideDirection = 'next';

  /** Read by the gesture controller, which tracks touches against it. */
  @query('.image-area') imageArea?: HTMLElement;

  /** Read by the gesture controller, which translates it during a drag. */
  @query('.slide-track') slideTrack?: HTMLElement;

  /**
   * Read by the gesture controller, which leaves touch and wheel to the zoomed
   * picture while it's on screen. Keys keep changing the image.
   */
  get gesturesPaused(): boolean {
    return this.deepZoomReady;
  }

  /** Read by the gesture controller, which gives Escape to the zoom first. */
  get zooming(): boolean {
    return this.deepZoomReady;
  }

  /** Read by the gesture controller. */
  exitZoom(): void {
    this.deepZoom?.fit();
  }

  /** Read by the gesture controller to navigate relative to the current image. */
  @state() currentIndex = 0;

  @state() private animating = false;

  /**
   * Incremented when an animation is interrupted to force the track element to
   * be recreated via the `keyed()` directive, which guarantees the CSS
   * animation restarts even if the direction is the same.
   */
  @state() private slideGeneration = 0;

  /** Which edge just wrapped, if any. Drives the glow indicator. */
  @state() private wrapEdge: WrapEdge | null = null;

  /**
   * Images already reported as failed, so a broken image isn't counted again
   * every time the viewer passes over it. Navigating back re-fires `error` on
   * the recreated element, and the neighbouring slides staged during an
   * animation or a drag load the same image too, so without this a single
   * broken derivative reports several times a session.
   *
   * Cleared when the image set changes, which is the point a name stops
   * standing for the same file.
   */
  private reportedFailures = new Set<string>();

  private slideTarget: number | null = null;

  private slideDirection: SlideDirection | null = null;

  /** URLs whose slide has finished loading, or failed. */
  private resolvedUrls = new Set<string>();

  /** URLs that have loaded in full. */
  private loadedUrls = new Set<string>();

  /** The URL of the image on screen, if it failed to load while there. */
  private failedOnScreen?: string;

  /**
   * False until the notice's live region has been on the page for a frame.
   * A screen reader only announces text added to a region it already knows.
   */
  private noticeReady = false;

  /**
   * The index whose neighbours are waiting to preload, until the image at that
   * index has loaded or failed.
   */
  private preloadPendingIndex: number | null = null;

  /** Thumbnails already asked for, so that each is only asked for once. */
  private requestedThumbnails = new Set<string>();

  private gestures = new ImageViewerGestures(this);

  get imageCount(): number {
    return this.images.length;
  }

  /** The image currently on screen, if there is one. */
  get currentImage(): ImageViewerImage | undefined {
    return this.images[this.currentIndex];
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('currentIndex') || changed.has('images')) {
      this.failedOnScreen = undefined;
    }
    // A change the scrubber didn't make ends a scrub.
    if (changed.has('view')) this.endScrub();
    if (changed.has('images')) this.failedDeepZoom.clear();
    if (changed.has('images') || changed.has('currentImageName')) {
      const previous = changed.get('images') as ImageViewerImage[] | undefined;
      this.currentIndex = this.indexToShow(changed, previous);

      if (this.isNewTarget(changed)) this.endScrub();
      this.animating = false;
      this.slideGeneration = 0;
      this.slideTarget = null;
      this.slideDirection = null;
      this.wrapEdge = null;
      this.reportedFailures.clear();
      this.preloadAdjacentImages();
    } else if (changed.has('largeImageBytes')) {
      // A neighbour that was too big to preload may not be any more.
      this.preloadAroundIndex(this.slideTarget ?? this.currentIndex);
    }
    this.closeStaleDeepZoom();
    this.startDeepZoomIfDue();
  }

  /** Leaves deep zoom once the image it was opened for isn't the one shown. */
  private closeStaleDeepZoom(): void {
    const image = this.currentImage;
    if (
      this.deepZoomUrl &&
      (this.galleryOpen ||
        this.deepZoomUrl !== image?.url ||
        !image ||
        !this.deepZoomInfoUrl(image))
    ) {
      this.closeDeepZoom();
    }
  }

  /**
   * Where to land when the images or the requested name change.
   *
   * A new `currentImageName` is the host asking for a particular image, so it
   * wins. A new `images` array on its own isn't: a host that builds its list
   * in a getter hands over a fresh array on every render, which says nothing
   * about the images having changed. So the viewer holds its place by name and
   * only goes back to the start when the image it was showing is really gone.
   */
  private indexToShow(
    changed: PropertyValues,
    previousImages: ImageViewerImage[] | undefined,
  ): number {
    if (changed.has('currentImageName') && this.currentImageName) {
      const requested = this.images.findIndex(
        image => image.name === this.currentImageName,
      );
      if (requested >= 0) return requested;
    }

    const showing = previousImages?.[this.currentIndex]?.name;
    if (showing) {
      const stillThere = this.images.findIndex(image => image.name === showing);
      if (stillThere >= 0) return stillThere;
    }

    const named = this.currentImageName
      ? this.images.findIndex(image => image.name === this.currentImageName)
      : -1;
    return named >= 0 ? named : 0;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    // Deep zoom's canvas is released with the viewer, so the view goes with it.
    this.closeDeepZoom();
    // Waits to see that the viewer is gone for good and not just being moved.
    queueMicrotask(() => {
      if (this.isConnected) return;
      this.releaseHeldCopy();
      this.screenSizeLoader.clear();
      this.unaskedCopies.clear();
      // So a viewer that's put back doesn't keep waiting on the held copy.
      this.requestUpdate();
    });
  }

  protected updated(): void {
    if (this.images.length === 0) {
      this.noticeReady = false;
    } else if (!this.noticeReady) {
      requestAnimationFrame(() => {
        this.noticeReady = true;
        this.updateNotice();
      });
    }
  }

  /**
   * Re-renders for a change to the notice. A drag adds its own slides to the
   * track, which a render would duplicate, and ends with a render of its own.
   */
  private updateNotice(): void {
    if (!this.gestures.dragging) this.requestUpdate();
  }

  render(): TemplateResult | typeof nothing {
    if (this.images.length === 0) return nothing;

    const { dragging } = this.gestures;
    const current = this.images[this.currentIndex];
    const showControls = this.images.length > 1;

    const trackClasses = {
      'slide-track': true,
      'sliding-next':
        this.animating && !dragging && this.slideDirection === 'next',
      'sliding-prev':
        this.animating && !dragging && this.slideDirection === 'prev',
      dragging,
    };

    const prevIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
    const nextIndex = (this.currentIndex + 1) % this.images.length;

    const slideTarget =
      this.animating && !dragging && this.slideTarget !== null
        ? this.images[this.slideTarget]
        : null;
    const prevImage = dragging ? this.images[prevIndex] : slideTarget;
    const nextImage = dragging ? this.images[nextIndex] : slideTarget;
    const showPrev =
      dragging || (slideTarget !== null && this.slideDirection === 'prev');
    const showNext =
      dragging || (slideTarget !== null && this.slideDirection === 'next');

    const displayIndex =
      this.animating && this.slideTarget !== null
        ? this.slideTarget
        : this.currentIndex;
    const shownIndex = this.scrubIndex ?? displayIndex;
    const { offered, active, titlesOffered } = this.viewState;
    const hasViewControls = offered.length > 0 || titlesOffered;
    const captioned = this.showTitles && active !== 'grid';

    return html`
      <div
        class=${classMap({
          viewer: true,
          'has-filmstrip': active === 'filmstrip',
        })}
        @keydown=${this.onViewerKeydown}
      >
        <div class="stage">
          <div
            class=${classMap(this.imageAreaClasses)}
            ?data-covered=${this.galleryOpen}
            ?data-scrubbing=${this.scrubIndex !== undefined}
          >
            ${this.wrapEdge
              ? html`<div
                  class="wrap-glow ${this.wrapEdge === 'start'
                    ? 'glow-start'
                    : 'glow-end'}"
                  @animationend=${this.onWrapGlowEnd}
                ></div>`
              : nothing}
            ${this.largeImageNoticeTemplate}
            ${keyed(
              this.slideGeneration,
              html`<div
                class=${classMap(trackClasses)}
                @animationend=${this.onSlideEnd}
                @imageLoaded=${this.onImageLoaded}
                @imageFailed=${this.onImageFailed}
                @screenSizeFailed=${this.onScreenSizeFailed}
                @imageActivated=${this.onImageActivated}
              >
                ${showPrev && prevImage
                  ? this.slideTemplate(prevImage, true)
                  : nothing}
                ${this.slideTemplate(current)}
                ${showNext && nextImage
                  ? this.slideTemplate(nextImage, true)
                  : nothing}
              </div>`,
            )}
            ${this.deepZoomTemplate(current)} ${this.scrubPreviewTemplate}
            ${this.closeButtonTemplate}
          </div>
          ${active === 'grid' ? this.thumbnailsTemplate(displayIndex) : nothing}
          ${captioned ? this.captionTemplate(shownIndex) : nothing}
          ${this.fluid && active === 'single'
            ? this.scrubberTemplate(displayIndex)
            : nothing}
          ${showControls
            ? html`
                <ia-imgview-controls
                  .currentIndex=${shownIndex}
                  .totalImages=${this.images.length}
                  .hasViews=${hasViewControls}
                  .galleryOpen=${active === 'grid'}
                  @showPrevious=${this.showPrevious}
                  @showNext=${this.showNext}
                >
                  ${hasViewControls ? this.viewControlsTemplate : nothing}
                </ia-imgview-controls>
              `
            : nothing}
        </div>
        ${active === 'filmstrip'
          ? this.thumbnailsTemplate(displayIndex, true)
          : nothing}
        ${this.announcementTemplate}
        <div class="flight" aria-hidden="true"></div>
      </div>
    `;
  }

  private thumbnailsTemplate(index: number, strip = false): TemplateResult {
    return html`<ia-imgview-thumbnails
      ?strip=${strip}
      .images=${this.images}
      .currentIndex=${index}
      .showTitles=${this.showTitles}
      .overscan=${this.galleryOverscan}
      .tileSize=${this.viewState.tileSize}
      .minTileSize=${this.minTileSize}
      .maxScale=${this.thumbnailMaxScale}
      @thumbnailSelected=${this.onThumbnailSelected}
      @tileRangeChanged=${this.viewState.onTileRange}
    ></ia-imgview-thumbnails>`;
  }

  private get closeButtonTemplate(): TemplateResult | typeof nothing {
    const to = this.viewState.closeTo;
    if (!to) return nothing;
    const label =
      to === 'grid' ? msg('Back to grid') : msg('Back to filmstrip');
    return html`<button
      type="button"
      class="close"
      aria-label=${label}
      title=${label}
      @click=${this.closeImage}
    >
      ${closeIcon}
    </button>`;
  }

  private scrubberTemplate(index: number): TemplateResult {
    return html`<ia-imgview-scrubber
      .images=${this.images}
      .value=${index}
      .settleMs=${this.scrubSettleMs}
      @scrubInput=${this.onScrubInput}
      @scrubChange=${this.onScrubChange}
    ></ia-imgview-scrubber>`;
  }

  private get scrubPreviewTemplate(): TemplateResult | typeof nothing {
    if (this.scrubIndex === undefined) return nothing;
    return html`<ia-imgview-scrub-preview
      .src=${this.images[this.scrubIndex]?.thumbnail}
    ></ia-imgview-scrub-preview>`;
  }

  /** Ends a scrub that something else has overtaken. */
  private endScrub(): void {
    this.shadowRoot?.querySelector('ia-imgview-scrubber')?.stop();
    if (this.scrubIndex === undefined) return;
    this.scrubIndex = undefined;
    // Asks for what was held off while the scrubber moved.
    this.preloadAroundIndex(this.currentIndex);
  }

  /**
   * Whether new `images` or a new name mean a different image is wanted than
   * the one on screen, rather than a host handing over the same things again.
   */
  private isNewTarget(changed: PropertyValues): boolean {
    const previous = changed.get('images') as ImageViewerImage[] | undefined;
    if (previous && previous.length !== this.images.length) return true;
    const showing = (previous ?? this.images)[this.currentIndex]?.name;
    const asked = changed.has('currentImageName') && this.currentImageName;
    const wanted = asked || this.images[this.currentIndex]?.name;
    return showing !== wanted;
  }

  /**
   * Lands a slide that's under way, and renders where it landed. False if
   * none was.
   */
  private finishSlide(): boolean {
    if (!this.animating || this.slideTarget === null) return false;
    this.currentIndex = this.slideTarget;
    this.slideGeneration++;
    this.settleAtCurrentIndex();
    this.performUpdate();
    return true;
  }

  private onScrubInput(e: CustomEvent<ScrubDetail>): void {
    this.closeDeepZoom();
    this.transitions.cancel();
    this.finishSlide();
    // Nothing is fetched in full while the scrubber is moving.
    this.preloadPendingIndex = null;
    this.releaseHeldCopy();
    this.scrubIndex = e.detail.index;
  }

  /** The scrubber came to rest, so its image is shown in full. */
  private onScrubChange(e: CustomEvent<ScrubDetail>): void {
    const { index } = e.detail;
    if (index === this.currentIndex) this.preloadAroundIndex(index);
    else if (this.images[index]) this.showImageAt(index);
    this.scrubIndex = undefined;
  }

  /** Closes the single image back to its tile, which takes focus. */
  async closeImage(): Promise<void> {
    const to = this.viewState.closeTo;
    if (!to) return;
    const done = await this.changeView(() => this.viewState.select(to));
    if (done) await this.thumbnails?.focusCurrent();
  }

  private get currentSlide(): IAImageViewerSlide | null {
    const found = this.shadowRoot?.querySelector<IAImageViewerSlide>(
      '.slide-track ia-imgview-slide',
    );
    return found ?? null;
  }

  private get thumbnails(): IAImageViewerThumbnails | null {
    const found = this.shadowRoot?.querySelector('ia-imgview-thumbnails');
    return found ?? null;
  }

  /**
   * Makes a change of view, moving things to where it puts them. False if
   * another change overtook this one, which then has the say over focus.
   */
  private async changeView(
    change: () => void,
    picked?: number,
  ): Promise<boolean> {
    this.endScrub();
    // The movement starts from the picture, which deep zoom hides.
    if (this.deepZoomUrl) {
      this.closeDeepZoom();
      await this.updateComplete;
    }
    if (this.fluid) {
      // A slide landed just now has a new slide element, still to render.
      if (this.finishSlide()) await this.currentSlide?.updateComplete;
      return this.transitions.run(change, picked);
    }
    change();
    await this.updateComplete;
    return true;
  }

  private get viewControlsTemplate(): TemplateResult {
    return html`<ia-imgview-view-controls
      slot="views"
      .views=${this.viewState.offered}
      .view=${this.viewState.active}
      .tileRange=${this.viewState.range}
      .titleToggle=${this.viewState.titlesOffered}
      .showTitles=${this.showTitles}
      @titlesToggled=${() => this.viewState.toggleTitles()}
      @viewSelected=${this.onViewSelected}
      @tileSizeInput=${this.onTileSizeInput}
    ></ia-imgview-view-controls>`;
  }

  /**
   * The title of the image on screen, under it. As text only, so one that looks
   * like markup is shown as written. Focusing it shows all of a long one.
   */
  private captionTemplate(index: number): TemplateResult {
    const title = imageTitle(this.images[index]);
    return html`<p class="image-title" dir="auto" tabindex="0" title=${title}>
      ${title}
    </p>`;
  }

  /** Picking the grid with a click or Enter moves focus on into it. */
  private async onViewSelected(
    e: CustomEvent<{ view: ImageViewerView; byPointer: boolean }>,
  ): Promise<void> {
    const { view, byPointer } = e.detail;
    if (view === this.viewState.active) return;
    const done = await this.changeView(() => this.viewState.select(view));
    if (!done || view !== 'grid' || !byPointer) return;
    await this.thumbnails?.focusCurrent();
  }

  private onTileSizeInput(e: CustomEvent<{ size: number }>): void {
    this.viewState.setTileSize(e.detail.size);
  }

  /** Goes back from the grid, with focus on the switcher. */
  async closeGallery(): Promise<void> {
    const view = this.viewState.besidesGrid;
    if (!view) return;
    const done = await this.changeView(() => this.viewState.select(view));
    if (!done) return;
    await this.shadowRoot
      ?.querySelector('ia-imgview-view-controls')
      ?.focusSelected();
  }

  private onViewerKeydown(e: KeyboardEvent): void {
    if (e.key !== 'Escape') return;
    // Zooms back out first, from whichever of the zoom buttons has focus.
    if (this.zooming) {
      e.preventDefault();
      e.stopPropagation();
      this.exitZoom();
      return;
    }
    if (!this.galleryOpen && !this.closable) return;
    e.preventDefault();
    e.stopPropagation();
    if (this.galleryOpen) this.closeGallery();
    else this.closeImage();
  }

  /** Opens the picked image, growing it from its tile. */
  private async onThumbnailSelected(
    e: CustomEvent<ThumbnailSelectedDetail>,
  ): Promise<void> {
    const { index } = e.detail;
    const view = this.galleryOpen ? this.viewState.besidesGrid : undefined;
    const done = await this.changeView(() => {
      this.showImageAt(index);
      if (view) this.viewState.select(view);
    }, index);
    if (!done || !view) return;
    this.shadowRoot?.querySelector<HTMLElement>('.close')?.focus();
  }

  /** Jumps straight to an image, without sliding through the ones between. */
  private showImageAt(index: number): void {
    if (!this.animating && index === this.currentIndex) return;
    if (this.animating) this.slideGeneration++;
    this.direction = index < this.currentIndex ? 'prev' : 'next';
    this.currentIndex = index;
    this.settleAtCurrentIndex();
  }

  private get imageAreaClasses(): Record<string, boolean> {
    return {
      'image-area': true,
      'deep-zoomed': this.deepZoomReady,
      'deep-zoom-active': !!this.deepZoomUrl,
    };
  }

  /** Where deep zoom reads this image's tiles from, if it is to be used. */
  private deepZoomInfoUrl(image: ImageViewerImage): string | undefined {
    if (this.zoomEngine !== 'openseadragon') return undefined;
    if (
      this.zoomScope === 'large' &&
      !isLargeImage(image, this.largeImageBytes)
    ) {
      return undefined;
    }
    return iiifInfoUrlOf(image);
  }

  /**
   * The `<img>` a slide has loaded for `image`, which deep zoom draws as is
   * so the picture is downloaded once.
   */
  private loadedImageFor(
    image: ImageViewerImage,
  ): HTMLImageElement | undefined {
    const slides =
      this.shadowRoot?.querySelectorAll<IAImageViewerSlide>(
        'ia-imgview-slide',
      ) ?? [];
    for (const slide of slides) {
      if (slide.image?.url === image.url) return slide.loadedImage;
    }
    return undefined;
  }

  private deepZoomTemplate(
    image: ImageViewerImage,
  ): DirectiveResult | typeof nothing {
    const infoUrl = this.deepZoomInfoUrl(image);
    if (!infoUrl || this.failedDeepZoom.has(image.url)) return nothing;
    // One element per image, so nothing of the last image's tiles carries over.
    return keyed(
      `${this.deepZoomGeneration} ${image.url}`,
      html`<ia-imgview-deep-zoom
        .infoUrl=${infoUrl}
        .baseUrl=${this.screenSizeCopy(image) ?? image.url}
        .baseImage=${this.loadedImageFor(image)}
        .label=${image.title ?? image.name}
        .active=${this.deepZoomUrl === image.url}
        .limits=${{
          imageLoaderLimit: this.deepZoomImageLoaderLimit,
          maxImageCacheCount: this.deepZoomMaxImageCacheCount,
          maxZoomPixelRatio: this.deepZoomMaxZoomPixelRatio,
          timeoutMs: this.deepZoomTimeoutMs,
          tilesAfterZoom: this.deepZoomTilesAfterZoom,
        }}
        @deepZoomRequested=${() => {
          this.deepZoomUrl = image.url;
        }}
        @deepZoomVisible=${(e: CustomEvent<{ visible: boolean }>) => {
          this.deepZoomReady = e.detail.visible;
          if (e.detail.visible && this.deepZoomOpenedFor !== image.url) {
            this.deepZoomOpenedFor = image.url;
            this.dispatchEvent(
              new CustomEvent('deepZoomOpened', { detail: { image } }),
            );
          }
        }}
        @deepZoomTilesFailed=${() =>
          this.dispatchEvent(
            new CustomEvent('deepZoomFailed', {
              detail: { image, reason: 'tiles' },
            }),
          )}
        @deepZoomFailed=${(e: CustomEvent<{ reason: string }>) => {
          this.failedDeepZoom.add(image.url);
          this.closeDeepZoom();
          this.dispatchEvent(
            new CustomEvent('deepZoomFailed', {
              detail: { image, reason: e.detail.reason },
            }),
          );
        }}
      ></ia-imgview-deep-zoom>`,
    );
  }

  private get deepZoom(): IAImageViewerDeepZoom | null {
    const found = this.shadowRoot?.querySelector('ia-imgview-deep-zoom');
    return found ?? null;
  }

  private closeDeepZoom = (): void => {
    // A new element, so one that starts again doesn't carry on where this was.
    if (this.deepZoomUrl) this.deepZoomGeneration++;
    this.deepZoomUrl = undefined;
    this.deepZoomReady = false;
    this.deepZoomOpenedFor = undefined;
  };

  /**
   * Starts deep zoom for the image on screen once it has loaded, when it's set
   * to start on its own. Not while a slide is moving, and not for neighbors.
   */
  private startDeepZoomIfDue(): void {
    const image = this.currentImage;
    if (
      this.zoomStart !== 'open' ||
      this.galleryOpen ||
      this.scrubIndex !== undefined ||
      !image ||
      this.animating ||
      this.deepZoomUrl === image.url ||
      this.failedDeepZoom.has(image.url) ||
      !this.loadedUrls.has(image.url) ||
      !this.deepZoomInfoUrl(image)
    ) {
      return;
    }
    this.deepZoomUrl = image.url;
  }

  private slideTemplate(
    image: ImageViewerImage,
    offscreen = false,
  ): TemplateResult {
    return html`<ia-imgview-slide
      .image=${image}
      .thumbnailOnly=${offscreen
        ? this.shouldHoldBack(image)
        : this.isHeld(image)}
      .largeImageBytes=${this.largeImageBytes}
      .skipScreenSize=${this.failedScreenSizes.has(image.url)}
      .screenSizeTimeoutMs=${this.screenSizeTimeoutMs}
    ></ia-imgview-slide>`;
  }

  /**
   * A large file that hasn't arrived yet is left to the slide on screen, so
   * that a slide coming into view doesn't start a download the viewer may
   * never stop on.
   */
  private shouldHoldBack(image: ImageViewerImage): boolean {
    const copy = this.screenSizeCopy(image);
    if (copy && this.screenSizeLoader.has(copy)) return false;
    return (
      isLargeImage(image, this.largeImageBytes) &&
      !this.loadedUrls.has(image.url)
    );
  }

  private isHeld(image: ImageViewerImage): boolean {
    const copy = this.screenSizeCopy(image);
    return (
      !!copy &&
      this.unaskedCopies.has(copy) &&
      !this.screenSizeLoader.requested(copy)
    );
  }

  /**
   * Holds back the copy of an image reached by flipping, since a server that
   * makes copies on request goes on working on one that's no longer wanted.
   * A move made after a pause isn't held.
   */
  private holdWhileFlipping(image: ImageViewerImage): void {
    if (this.movedTo?.url === image.url) return;
    const at = performance.now();
    const flipping =
      !!this.movedTo && at - this.movedTo.at < SCREEN_SIZE_FLIP_DELAY_MS;
    // The image the viewer opens on isn't a move.
    this.movedTo = { url: image.url, at: this.movedTo ? at : -Infinity };
    this.releaseHeldCopy();

    const copy = this.screenSizeCopy(image);
    if (!flipping || !copy || this.screenSizeLoader.requested(copy)) return;
    this.heldCopy = copy;
    this.unaskedCopies.add(copy);
    this.holdTimer = setTimeout(() => {
      this.releaseHeldCopy();
      this.askForCopy(copy, image);
      this.updateNotice();
    }, SCREEN_SIZE_FLIP_DELAY_MS);
  }

  private askForCopy(url: string, image: ImageViewerImage): void {
    this.unaskedCopies.delete(url);
    this.screenSizeLoader.show({ url, image });
  }

  private releaseHeldCopy(): void {
    clearTimeout(this.holdTimer);
    this.heldCopy = undefined;
  }

  /** The screen-size copy to show for an image, if it has a good one. */
  private screenSizeCopy(image: ImageViewerImage): string | undefined {
    if (this.failedScreenSizes.has(image.url)) return undefined;
    return screenSizeUrlOf(image, this.largeImageBytes);
  }

  private onScreenSizeFailed(
    e: CustomEvent<{ image: ImageViewerImage; reason: 'failed' | 'timeout' }>,
  ): void {
    const { image, reason } = e.detail;
    this.failedScreenSizes.add(image.url);
    if (image.screenSizeUrl) {
      this.screenSizeLoader.giveUp(image.screenSizeUrl, reason);
    }
    this.updateNotice();
  }

  /**
   * Says why the image on screen is slow. The live region is always present so
   * that a screen reader announces the text when it appears.
   */
  private get largeImageNoticeTemplate(): TemplateResult {
    const current = this.images[this.currentIndex];
    const show =
      this.noticeReady &&
      !this.animating &&
      this.shouldHoldBack(current) &&
      !this.screenSizeCopy(current) &&
      current.url !== this.failedOnScreen;
    const megabytes = Math.max(
      1,
      Math.round((current.fileSize ?? 0) / 1_000_000),
    );
    return html`<div class="large-image-notice" role="status">
      ${show
        ? keyed(
            current.url,
            html`<p>
              ${msg(
                str`This is a large image (${megabytes} MB), so it may take a while to load.`,
              )}
            </p>`,
          )
        : nothing}
    </div>`;
  }

  /**
   * Announces the image to a screen reader, which otherwise gets nothing when
   * the counter and the picture change under it.
   */
  private get announcementTemplate(): TemplateResult {
    const current = this.images[this.currentIndex];
    const position = msg(
      str`Image ${this.currentIndex + 1} of ${this.images.length}`,
    );
    const label = current?.title ?? current?.name;
    return html`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${label ? `${position}: ${label}` : position}
      </div>
    `;
  }

  /**
   * Passes a slide's load result on to the host, which is where reporting
   * belongs. The slide's own events stop at this shadow root, so they're
   * re-dispatched rather than allowed to escape.
   */
  private onImageLoaded(e: SlideImageEvent): void {
    this.loadedUrls.add(e.detail.image.url);
    this.startDeepZoomIfDue();
    this.noteResolved(e.detail.image);
    // A load that succeeds clears the failure, so an image that breaks again
    // later is reported again rather than swallowed as a repeat.
    this.reportedFailures.delete(e.detail.image.name);
    this.dispatchEvent(
      new CustomEvent('imageLoaded', { detail: { image: e.detail.image } }),
    );
  }

  /** Opens the preload gate if this is the image it was waiting for. */
  private noteResolved(image: ImageViewerImage): void {
    this.resolvedUrls.add(image.url);
    if (isLargeImage(image, this.largeImageBytes)) this.updateNotice();
    const pending = this.preloadPendingIndex;
    if (pending !== null && this.images[pending]?.url === image.url) {
      this.preloadPendingIndex = null;
      this.preloadNeighbours(pending);
    }
  }

  private onImageFailed(e: SlideImageEvent): void {
    const { image } = e.detail;
    if (image.url === this.currentImage?.url) this.failedOnScreen = image.url;
    this.noteResolved(image);
    if (this.reportedFailures.has(image.name)) return;
    this.reportedFailures.add(image.name);
    this.dispatchEvent(
      new CustomEvent('imageLoadFailed', { detail: { image } }),
    );
  }

  /**
   * Decides whether a click on a slide opens the image.
   *
   * Two things can stop it: the click is the tail end of a swipe, or the host
   * cancels the event to show the image its own way. The slide's event doesn't
   * cross this shadow root, so it's re-raised here for the host to see, and a
   * veto is passed back down to cancel the click.
   */
  private onImageActivated(e: SlideImageEvent): void {
    if (
      this.gestures.consumeSwipeTap() ||
      (this.zoomStart === 'open' && this.deepZoomUrl === e.detail.image.url)
    ) {
      e.preventDefault();
      return;
    }
    const allowed = this.dispatchEvent(
      new CustomEvent('imageActivated', {
        detail: { image: e.detail.image },
        cancelable: true,
      }),
    );
    if (!allowed) e.preventDefault();
  }

  /**
   * Inserts the neighbouring slides around the current one so the touch target
   * element stays in the DOM (avoiding touchcancel). These aren't rendered
   * from the template, so they're marked for the gesture controller to clean
   * up. The dragging class shifts the track to centre on the middle slide.
   */
  insertDragSlides(): void {
    const track = this.slideTrack;
    if (!track) return;
    // A zoom still opening would arrive over the drag.
    this.deepZoom?.stop();
    const prevIdx =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
    const nextIdx = (this.currentIndex + 1) % this.images.length;

    track.insertBefore(
      this.createDragSlide(this.images[prevIdx]),
      track.firstChild,
    );
    track.appendChild(this.createDragSlide(this.images[nextIdx]));

    track.classList.add('dragging');
  }

  removeDragSlides(): void {
    const track = this.slideTrack;
    if (!track) return;
    track.querySelectorAll('[data-drag-slide]').forEach(el => el.remove());
    track.classList.remove('dragging');
    if (!this.deepZoomReady) this.closeDeepZoom();
  }

  private createDragSlide(image: ImageViewerImage): IAImageViewerSlide {
    const slide = document.createElement(
      'ia-imgview-slide',
    ) as IAImageViewerSlide;
    slide.image = image;
    slide.thumbnailOnly = this.shouldHoldBack(image) || this.isHeld(image);
    slide.largeImageBytes = this.largeImageBytes;
    slide.skipScreenSize = this.failedScreenSizes.has(image.url);
    slide.screenSizeTimeoutMs = this.screenSizeTimeoutMs;
    slide.dataset.dragSlide = '';
    return slide;
  }

  showNext(): void {
    this.settleIfAnimating();
    this.moveTo((this.currentIndex + 1) % this.images.length, 'next');
  }

  showPrevious(): void {
    this.settleIfAnimating();
    this.moveTo(
      (this.currentIndex - 1 + this.images.length) % this.images.length,
      'prev',
    );
  }

  /**
   * Starts the move to another image. With reduced motion there's no animation
   * to wait on, so the move lands immediately: nothing would fire the
   * `animationend` that otherwise commits it.
   */
  private moveTo(target: number, direction: SlideDirection): void {
    // Deep zoom would cover the slide on its way.
    this.closeDeepZoom();
    const wraps =
      direction === 'next'
        ? this.currentIndex === this.images.length - 1
        : this.currentIndex === 0;
    this.direction = direction;
    this.preloadAroundIndex(target);

    if (prefersReducedMotion()) {
      this.currentIndex = target;
      this.settleAtCurrentIndex();
      return;
    }

    this.slideTarget = target;
    this.slideDirection = direction;
    this.animating = true;
    this.wrapEdge = wraps ? (direction === 'next' ? 'end' : 'start') : null;
  }

  /**
   * Moves to the image a completed drag landed on. The drag has already
   * animated the track there, so this only updates state.
   */
  commitDrag(direction: SlideDirection): void {
    const wraps =
      direction === 'next'
        ? this.currentIndex === this.images.length - 1
        : this.currentIndex === 0;
    const step = direction === 'next' ? 1 : -1;
    this.direction = direction;
    this.currentIndex =
      (this.currentIndex + step + this.images.length) % this.images.length;
    if (wraps && !prefersReducedMotion()) {
      this.wrapEdge = direction === 'next' ? 'end' : 'start';
    }
    this.emitImageChanged();
  }

  /**
   * If an animation is in progress, immediately commit its target so the next
   * animation starts from the right position. Bumps the generation key to
   * force the track element to be recreated, which restarts the CSS animation.
   */
  settleIfAnimating(): void {
    this.transitions.cancel();
    this.endScrub();
    if (!this.animating || this.slideTarget === null) return;
    this.currentIndex = this.slideTarget;
    this.slideGeneration++;
  }

  private onWrapGlowEnd(): void {
    this.wrapEdge = null;
  }

  private onSlideEnd(): void {
    if (this.slideTarget === null) return;
    this.currentIndex = this.slideTarget;
    this.settleAtCurrentIndex();
  }

  /** Finishes a move, however it was driven. */
  private settleAtCurrentIndex(): void {
    this.slideTarget = null;
    this.slideDirection = null;
    this.animating = false;
    this.gestures.animationSettled();
    this.emitImageChanged();
    this.preloadAdjacentImages();
    this.startDeepZoomIfDue();
  }

  private emitImageChanged(): void {
    const image = this.images[this.currentIndex];
    if (!image) return;
    this.dispatchEvent(
      new CustomEvent('imageChanged', {
        detail: { image, index: this.currentIndex },
      }),
    );
  }

  /**
   * Preloads the next and previous images around `currentIndex` once the
   * current image has loaded, so the first navigation feels instant without
   * the neighbours competing with the current image for bandwidth.
   */
  private preloadAdjacentImages(): void {
    this.preloadAroundIndex(this.currentIndex);
  }

  /**
   * Preloads images adjacent to the given index. Their thumbnails are asked for
   * straight away, and the full images once the image at that index has loaded
   * or failed. A later call replaces an earlier one still waiting.
   * Called both at rest (around
   * `currentIndex`) and at the start of a move (around the target) so rapid
   * navigation stays ahead of the browser cache.
   *
   * A preload that fails is deliberately not reported. These requests are
   * speculative and the viewer may never show them, so counting them would
   * inflate the failure rate with images nobody looked at. Navigating to a
   * broken image renders a real slide, whose `error` reports it then.
   */
  preloadAroundIndex(index: number): void {
    if (this.images.length <= 1) return this.loadScreenSizeAt(index);
    const url = this.images[index]?.url;
    if (url === undefined) return;
    this.preloadThumbnails(index);
    this.loadScreenSizeAt(index);
    if (this.resolvedUrls.has(url)) {
      this.preloadPendingIndex = null;
      this.preloadNeighbours(index);
    } else {
      this.preloadPendingIndex = index;
    }
  }

  private neighboursOf(index: number): ImageViewerImage[] {
    const next = (index + 1) % this.images.length;
    const prev = (index - 1 + this.images.length) % this.images.length;
    return [this.images[next], this.images[prev]];
  }

  /**
   * Thumbnails are small enough not to slow the image on screen, and having
   * them means a neighbour has something to show as soon as it slides in.
   */
  private preloadThumbnails(index: number): void {
    for (const { thumbnail } of this.neighboursOf(index)) {
      if (!thumbnail || this.requestedThumbnails.has(thumbnail)) continue;
      this.requestedThumbnails.add(thumbnail);
      const img = new Image();
      img.src = thumbnail;
    }
  }

  /**
   * Starts on the screen-size copy of the image being moved to, after stopping
   * any that's neither it nor next to it.
   */
  private loadScreenSizeAt(index: number): void {
    if (this.images.length === 0) {
      this.releaseHeldCopy();
      return this.screenSizeLoader.clear();
    }
    const image = this.images[index];
    if (image) this.holdWhileFlipping(image);
    const url = image && this.screenSizeCopy(image);
    this.screenSizeLoader.keepOnly([
      url,
      ...this.screenSizeCopiesAround(index).map(copy => copy.url),
    ]);
    if (url && url !== this.heldCopy) this.askForCopy(url, image);
  }

  /** The neighbours' screen-size copies, the way the person is going first. */
  private screenSizeCopiesAround(index: number): ScreenSizeCopy[] {
    const count = Math.max(0, Math.floor(this.screenSizePreloadCount) || 0);
    const length = this.images.length;
    const steps = Array.from({ length: count }, (_, i) => i + 1);
    const ahead = this.direction === 'next' ? 1 : -1;
    const around = [ahead, -ahead].flatMap(way =>
      steps.map(step => (((index + way * step) % length) + length) % length),
    );
    return [...new Set(around)]
      .filter(at => at !== index)
      .flatMap(at => {
        const image = this.images[at];
        const url = this.screenSizeCopy(image);
        return url ? [{ url, image }] : [];
      });
  }

  private preloadNeighbours(index: number): void {
    this.screenSizeLoader.preload(this.screenSizeCopiesAround(index));
    for (const image of this.neighboursOf(index)) {
      if (isLargeImage(image, this.largeImageBytes)) continue;
      const img = new Image();
      img.src = image.url;
    }
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      fluidStyles,
      css`
        :host {
          --image-viewer-slide-duration--: var(
            --image-viewer-slide-duration,
            500ms
          );
          --image-viewer-glow-color--: var(
            --image-viewer-glow-color,
            rgba(255, 255, 255, 0.25)
          );
          /*
           * Size and placement are the host's business, set with ordinary CSS
           * on the element. These are only defaults for a host that sets
           * neither; a rule in the outer tree beats them.
           */
          display: block;
          height: 100%;
          margin: 0 auto;
        }

        .image-area[data-covered] {
          display: none;
        }

        ia-imgview-thumbnails {
          flex: 1;
          min-height: 0;
        }

        ia-imgview-thumbnails[strip] {
          flex: none;
          margin-top: 0.8rem;
        }

        /* Only there to keep the full-height buttons off the filmstrip. */
        .stage {
          display: contents;
        }

        .has-filmstrip .stage {
          position: relative;
          flex: 1;
          min-height: 0;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .viewer {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .image-area {
          position: relative;
          flex: 1;
          min-height: 0;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          touch-action: pan-y pinch-zoom;
        }

        .image-title {
          --title-line--: 1.4em;

          /* Shrinks to a short title, which centres it. */
          flex: none;
          box-sizing: content-box;
          height: calc(2 * var(--title-line--));
          margin: 0.4rem 1.6rem 0;
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          color: var(--image-viewer-text-color, var(--true-white));
          font-size: var(--image-viewer-title-font-size, 14px);
          line-height: var(--title-line--);
          /* Centring would push a clamped line's ellipsis off centre. */
          text-align: start;
          overflow-wrap: anywhere;
        }

        /* The picture gives up the room, so it's never covered. */
        .image-title:focus {
          display: block;
          height: auto;
          max-height: calc(6 * var(--title-line--));
          overflow-y: auto;
          text-align: center;
          -webkit-line-clamp: none;
        }

        @media (min-width: 890px) {
          /* Clear of the full-height previous and next buttons. */
          .image-title {
            margin-inline: 64px;
          }
        }

        /* The page's own pinch zoom would take the pinch from deep zoom. */
        .deep-zoom-active {
          touch-action: pan-y;
        }

        /* Deep zoom's canvas is drawn over the slide, which it replaces. */
        .deep-zoomed .slide-track {
          visibility: hidden;
        }

        .large-image-notice {
          position: absolute;
          left: 0;
          right: 0;
          top: 1rem;
          z-index: 1;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }

        .large-image-notice p {
          margin: 0 1.6rem;
          padding: 0.6rem 1.2rem;
          border-radius: 4px;
          background: rgba(0, 0, 0, 0.75);
          color: var(--image-viewer-text-color, var(--true-white));
          font-size: 1.4rem;
          text-align: center;
        }

        .wrap-glow {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 100px;
          pointer-events: none;
          z-index: 2;
          animation: glow-fade 700ms ease-out both;
        }

        .glow-start {
          left: 0;
          background: linear-gradient(
            to right,
            var(--image-viewer-glow-color--),
            transparent
          );
        }

        .glow-end {
          right: 0;
          background: linear-gradient(
            to left,
            var(--image-viewer-glow-color--),
            transparent
          );
        }

        @keyframes glow-fade {
          0% {
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        .slide-track {
          display: flex;
          width: 100%;
          height: 100%;
          flex-shrink: 0;
        }

        @keyframes slide-next {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }

        @keyframes slide-prev {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }

        .slide-track.dragging {
          transform: translateX(-100%);
        }

        .slide-track.sliding-next {
          animation: slide-next var(--image-viewer-slide-duration--) ease-in-out
            both;
        }

        .slide-track.sliding-prev {
          animation: slide-prev var(--image-viewer-slide-duration--) ease-in-out
            both;
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          border: 0;
          overflow: hidden;
          white-space: nowrap;
          clip-path: inset(50%);
        }
      `,
    ];
  }
}
