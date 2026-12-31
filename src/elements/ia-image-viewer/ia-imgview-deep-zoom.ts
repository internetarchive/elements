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
import { localized, msg, str } from '@lit/localize';
import type OpenSeadragon from 'openseadragon';

import themeStyles from '@src/themes/theme-styles';
import { prefersReducedMotion } from '@src/utils/prefers-reduced-motion';
import { DEEP_ZOOM_LIMITS, type DeepZoomLimits } from './models';

/** How much one press of a zoom button zooms by. */
const ZOOM_STEP = 1.6;

/** How long to wait after the last zoom change before announcing it. */
const ANNOUNCE_DELAY_MS = 400;

/** How long OpenSeadragon's zoom and pan animations take, in seconds. */
const ANIMATION_TIME_S = 1.2;

/** How much of the image has to stay in view while panning (0 to 1). */
const VISIBILITY_RATIO = 1;

/** How much a zoom has to differ from fit for the picture to count as zoomed. */
const ZOOMED_TOLERANCE = 1.001;

/** What a wheel turn of `WHEEL_UNIT` pixels zooms by. */
const WHEEL_ZOOM = 1.25;
const WHEEL_UNIT = 100;

/** How far an arrow key pans, as a fraction of the visible part of the image. */
const KEY_PAN = 0.2;

/** Tiles are fetched from another origin, so they need CORS to be drawn. */
const TILE_CROSS_ORIGIN = 'Anonymous';

/** A plain picture as a tile source, without the pyramid OpenSeadragon builds. */
const flatImage = (url: string): OpenSeadragon.TileSourceOptions =>
  ({ type: 'image', url, buildPyramid: false }) as never;

/**
 * A plain picture as a tile source that draws an `<img>` the page has already
 * loaded, so the picture isn't downloaded a second time and the source is
 * ready as soon as it's handed over. A picture that hasn't loaded is fetched
 * the usual way.
 */
const loadedImageSource = (
  lib: typeof OpenSeadragon,
  image: HTMLImageElement,
  url: string,
): OpenSeadragon.TileSource => {
  const Base = (
    lib as unknown as { ImageTileSource: new (o: object) => object }
  ).ImageTileSource;
  class LoadedImageSource extends Base {
    getImageInfo(imageUrl: string): void {
      const source = this as unknown as {
        image: HTMLImageElement;
        width: number;
        height: number;
        tileWidth: number;
        tileHeight: number;
        tileOverlap: number;
        minLevel: number;
        maxLevel: number;
        levels: unknown;
        _buildLevels(i: HTMLImageElement): unknown[];
        raiseEvent(name: string, data: object): void;
        getImageInfo(u: string): void;
      };
      if (!image.complete || !image.naturalWidth) {
        (Base.prototype as typeof source).getImageInfo.call(source, imageUrl);
        return;
      }
      // The base class defers this call, so its handlers are on by now.
      source.width = image.naturalWidth;
      source.height = image.naturalHeight;
      source.tileWidth = source.width;
      source.tileHeight = source.height;
      source.tileOverlap = 0;
      source.minLevel = 0;
      source.image = image;
      source.levels = source._buildLevels(image);
      source.maxLevel = (source.levels as unknown[]).length - 1;
      source.raiseEvent('ready', { tileSource: source });
    }
  }
  return new LoadedImageSource({
    type: 'image',
    url,
    buildPyramid: false,
    crossOriginPolicy: false,
  }) as unknown as OpenSeadragon.TileSource;
};

/** Why deep zoom gave up. */
export type DeepZoomFailure = 'failed' | 'timeout';

/**
 * Deep zoom for one image: tiles from an IIIF image server, drawn by
 * OpenSeadragon over the picture the viewer is already showing.
 *
 * OpenSeadragon is loaded with a dynamic import the first time `active` turns
 * on, so a page that never zooms never downloads it. Its own buttons are off;
 * this element supplies the buttons and their labels.
 *
 * It starts hidden, drawing `baseUrl` (the picture the viewer shows) at the
 * same size and place. It appears, and the viewer's picture goes, as soon as
 * a zoom takes it past fit, and goes again when it's back at fit. Tiles are
 * only asked for once the zoom is past what `baseUrl` shows sharply.
 *
 * Until it's shown, the viewer's own swipe, arrow keys and clicks work as
 * they always do. This element handles pinch, ctrl/cmd + wheel and double
 * click or tap at fit, because only its canvas can zoom. A plain wheel is left
 * to scroll the page, until the picture is zoomed in.
 *
 * The instance, its tile cache and its canvases are released when `active`
 * turns off, when the element is disconnected, and when it gives up.
 *
 * @fires deepZoomRequested - The zoom-in button was pressed while inactive.
 * @fires deepZoomVisible - Detail `{ visible }`. The zoomed picture came on
 *   screen, or went back to fit and left it.
 * @fires deepZoomFailed - Detail `{ reason }`. It couldn't open, or took too
 *   long, so there was never a zoomed picture.
 * @fires deepZoomTilesFailed - The tiles couldn't be had. The base picture
 *   stays, softer than it should be.
 */
@customElement('ia-imgview-deep-zoom')
@localized()
export class IAImageViewerDeepZoom extends LitElement {
  /** The IIIF `info.json` to read tiles from. */
  @property({ attribute: false }) infoUrl?: string;

  /**
   * The picture the viewer shows at fit. Drawn as the bottom layer, so tiles
   * are only needed past what it can show sharply. Without it, the tiles are
   * the whole picture.
   */
  @property({ attribute: false }) baseUrl?: string;

  /**
   * The loaded `<img>` showing `baseUrl`, when the viewer has one. It's drawn
   * as is, so the picture is downloaded once.
   */
  @property({ attribute: false }) baseImage?: HTMLImageElement;

  /** Names the zoomable region for a screen reader. */
  @property({ attribute: false }) label = '';

  @property({ type: Boolean, reflect: true }) active = false;

  @property({ attribute: false }) limits: Partial<DeepZoomLimits> = {};

  /** Between asking to open and the first picture. */
  @state() private loading = false;

  /** The viewer is open and has drawn its first picture, hidden or not. */
  @state() private ready = false;

  /** The zoomed picture is on screen, so the viewer's own is hidden. */
  @state() private shown = false;

  @state() private announcement = '';

  @query('.osd') private osdContainer?: HTMLElement;

  private osd?: OpenSeadragon.Viewer;

  /** The OpenSeadragon module, once it's loaded. */
  private lib?: typeof OpenSeadragon;

  /** Bumped on every teardown, so a late import or event can tell it's stale. */
  private session = 0;

  /** Whether the tiles have been added to the viewer. */
  private tiled = false;

  /** Whether `deepZoomTilesFailed` has gone out, which it does once. */
  private tilesFailedSent = false;

  /** A zoom step asked for while the viewer was still opening. */
  private pendingZoom = false;

  /** Where two fingers were last, as a distance, while pinching at fit. */
  private pinchDistance = 0;

  private timeoutTimer?: ReturnType<typeof setTimeout>;

  private announceTimer?: ReturnType<typeof setTimeout>;

  /** The element the picture sits in, which sees gestures at fit. */
  private area?: HTMLElement;

  connectedCallback(): void {
    super.connectedCallback();
    this.area = this.parentElement ?? undefined;
    const { area } = this;
    area?.addEventListener('wheel', this.onAreaWheel, { passive: false });
    area?.addEventListener('dblclick', this.onAreaDoubleClick);
    area?.addEventListener('touchstart', this.onAreaTouch, { passive: false });
    area?.addEventListener('touchmove', this.onAreaTouch, { passive: false });
  }

  protected updated(changed: PropertyValues): void {
    if (!changed.has('active')) return;
    if (this.active) {
      void this.open();
    } else if (changed.get('active') === true) {
      this.teardown();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    const { area } = this;
    area?.removeEventListener('wheel', this.onAreaWheel);
    area?.removeEventListener('dblclick', this.onAreaDoubleClick);
    area?.removeEventListener('touchstart', this.onAreaTouch);
    area?.removeEventListener('touchmove', this.onAreaTouch);
    this.area = undefined;
    this.teardown();
  }

  private get settings(): DeepZoomLimits {
    return { ...DEEP_ZOOM_LIMITS, ...this.limits };
  }

  private async open(): Promise<void> {
    const { infoUrl, baseUrl } = this;
    if (!infoUrl) return this.fail('failed');
    const session = ++this.session;
    this.loading = true;
    this.ready = false;
    const settings = this.settings;
    this.timeoutTimer = setTimeout(
      () => this.failIfCurrent(session, 'timeout'),
      settings.timeoutMs,
    );

    let create: typeof OpenSeadragon;
    try {
      const module = await import('openseadragon');
      create = (module as unknown as { default?: typeof OpenSeadragon })
        .default as typeof OpenSeadragon;
      create ??= module as unknown as typeof OpenSeadragon;
    } catch {
      return this.failIfCurrent(session, 'failed');
    }
    await this.updateComplete;
    const element = this.osdContainer;
    if (session !== this.session || !element) return;
    this.lib = create;

    this.tiled = !baseUrl;
    const viewer = create({
      element,
      // The picture the viewer already has is drawn as is. Tiles need CORS.
      tileSources: this.baseSource(create, baseUrl) ?? infoUrl,
      crossOriginPolicy: baseUrl ? false : TILE_CROSS_ORIGIN,
      // Our own buttons replace all of these.
      showNavigationControl: false,
      showNavigator: false,
      // Our own keys, which leave left and right to the viewer.
      keyboardNavEnabled: false,
      // Tiles appear at full strength so that nothing flashes between the
      // picture underneath and the tiles over it.
      blendTime: 0,
      animationTime: prefersReducedMotion() ? 0 : ANIMATION_TIME_S,
      imageLoaderLimit: settings.imageLoaderLimit,
      maxImageCacheCount: settings.maxImageCacheCount,
      maxZoomPixelRatio: settings.maxZoomPixelRatio,
      timeout: settings.timeoutMs,
      visibilityRatio: VISIBILITY_RATIO,
      constrainDuringPan: true,
      // The page scrolls under a plain wheel, so the wheel is ours (see
      // `onAreaWheel`), and a click is left alone.
      gestureSettingsMouse: {
        clickToZoom: false,
        scrollToZoom: false,
        dblClickToZoom: true,
      },
      gestureSettingsTouch: { pinchRotate: false },
    });
    this.osd = viewer;
    this.watch(viewer, session);
  }

  /** The picture at fit as a tile source, from the loaded `<img>` if it has
   *  the right picture. */
  private baseSource(
    lib: typeof OpenSeadragon,
    baseUrl?: string,
  ): OpenSeadragon.TileSourceOptions | undefined {
    if (!baseUrl) return undefined;
    const image = this.baseImage;
    const sameUrl =
      !!image && image.currentSrc === new URL(baseUrl, location.href).href;
    return image && sameUrl
      ? (loadedImageSource(lib, image, baseUrl) as never)
      : flatImage(baseUrl);
  }

  private watch(viewer: OpenSeadragon.Viewer, session: number): void {
    viewer.addHandler('open-failed', () =>
      this.failIfCurrent(session, 'failed'),
    );
    // A tile that fails after the picture is up is left to OpenSeadragon, which
    // keeps showing the coarser tiles it has.
    viewer.addHandler('tile-load-failed', () => {
      if (!this.ready) this.failIfCurrent(session, 'failed');
      else this.tilesFailed(session);
    });
    viewer.addHandler('fully-loaded-change', event => {
      if (session !== this.session || this.ready || !event.fullyLoaded) return;
      this.ready = true;
      this.loading = false;
      clearTimeout(this.timeoutTimer);
      if (this.pendingZoom) {
        this.pendingZoom = false;
        viewer.viewport.zoomBy(ZOOM_STEP);
      }
    });
    // A picture smaller than the space isn't blown up to fit it, same as the
    // slide it covers, so it keeps its size at fit.
    viewer.addHandler('open', () => this.keepNaturalSize(viewer));
    viewer.addHandler('resize', () => this.keepNaturalSize(viewer));
    viewer.addHandler('zoom', () => {
      if (session !== this.session) return;
      this.onZoom(viewer, session);
    });
    viewer.addHandler('animation-finish', () => {
      if (session === this.session && !this.isZoomed(viewer)) this.hide();
    });
  }

  private keepNaturalSize(viewer: OpenSeadragon.Viewer): void {
    const item = viewer.world.getItemAt(0);
    if (!item || !this.baseUrl) return;
    const { x: width, y: height } = item.getContentSize();
    const space = viewer.viewport.getContainerSize();
    viewer.viewport.setMargins({
      left: Math.max(0, (space.x - width) / 2),
      right: Math.max(0, (space.x - width) / 2),
      top: Math.max(0, (space.y - height) / 2),
      bottom: Math.max(0, (space.y - height) / 2),
    });
    if (!this.isZoomed(viewer)) viewer.viewport.goHome(true);
  }

  private isZoomed(viewer: OpenSeadragon.Viewer): boolean {
    const { viewport } = viewer;
    return viewport.getZoom() > viewport.getHomeZoom() * ZOOMED_TOLERANCE;
  }

  private onZoom(viewer: OpenSeadragon.Viewer, session: number): void {
    if (this.ready && this.isZoomed(viewer)) {
      this.show();
      this.ensureTiles(viewer, session);
    }
    this.scheduleAnnouncement(viewer);
  }

  /** Brings the zoomed picture on screen. It matches the one it covers. */
  private show(): void {
    if (this.shown) return;
    this.shown = true;
    this.dispatchEvent(
      new CustomEvent('deepZoomVisible', { detail: { visible: true } }),
    );
  }

  private hide(): void {
    if (!this.shown) return;
    this.shown = false;
    this.dispatchEvent(
      new CustomEvent('deepZoomVisible', { detail: { visible: false } }),
    );
  }

  /** Adds the tiles over the base picture once it's past its sharp zoom. */
  private ensureTiles(viewer: OpenSeadragon.Viewer, session: number): void {
    const { infoUrl } = this;
    if (this.tiled || !infoUrl) return;
    const { viewport } = viewer;
    const past = viewport.getHomeZoom() * this.settings.tilesAfterZoom;
    if (viewport.getZoom() <= past) return;
    this.tiled = true;
    viewer.addTiledImage({
      tileSource: infoUrl,
      crossOriginPolicy: TILE_CROSS_ORIGIN,
      x: 0,
      y: 0,
      width: 1,
      error: () => this.tilesFailed(session),
    });
  }

  private tilesFailed(session: number): void {
    if (session !== this.session || this.tilesFailedSent) return;
    this.tilesFailedSent = true;
    this.dispatchEvent(new CustomEvent('deepZoomTilesFailed'));
  }

  private scheduleAnnouncement(viewer: OpenSeadragon.Viewer): void {
    clearTimeout(this.announceTimer);
    this.announceTimer = setTimeout(() => {
      if (viewer !== this.osd) return;
      const { viewport } = viewer;
      const percent = Math.round(
        (viewport.getZoom(true) / viewport.getHomeZoom()) * 100,
      );
      this.announcement = msg(str`Zoom ${percent}%`);
    }, ANNOUNCE_DELAY_MS);
  }

  private failIfCurrent(session: number, reason: DeepZoomFailure): void {
    if (session === this.session) this.fail(reason);
  }

  private fail(reason: DeepZoomFailure): void {
    this.teardown();
    this.dispatchEvent(
      new CustomEvent('deepZoomFailed', { detail: { reason } }),
    );
  }

  /** Releases the OpenSeadragon instance, its tiles and its canvases. */
  private teardown(): void {
    this.session++;
    clearTimeout(this.timeoutTimer);
    clearTimeout(this.announceTimer);
    const viewer = this.osd;
    this.osd = undefined;
    this.loading = false;
    this.ready = false;
    this.tiled = false;
    this.tilesFailedSent = false;
    this.pendingZoom = false;
    this.announcement = '';
    this.hide();
    if (!viewer) return;
    const canvases = Array.from(
      this.osdContainer?.querySelectorAll('canvas') ?? [],
    );
    try {
      viewer.destroy();
    } catch {
      // The instance is dropped either way.
    } finally {
      // WebKit holds on to a canvas's backing store until it's resized to
      // nothing, long after the canvas itself is gone.
      for (const canvas of canvases) {
        canvas.width = 0;
        canvas.height = 0;
      }
    }
  }

  /**
   * Zooms by `factor`, around `at` (client coordinates) if given. Before the
   * viewer is open the zoom waits for it.
   */
  private zoomBy(factor: number, at?: { x: number; y: number }): void {
    const viewer = this.osd;
    if (!viewer || !this.ready || !this.lib) {
      if (factor > 1) this.pendingZoom = true;
      return;
    }
    viewer.viewport.zoomBy(factor, at ? this.pointAt(viewer, at) : undefined);
    viewer.viewport.applyConstraints();
  }

  /** The viewport point under a client coordinate. */
  private pointAt(
    viewer: OpenSeadragon.Viewer,
    at: { x: number; y: number },
  ): OpenSeadragon.Point {
    const box = viewer.container.getBoundingClientRect();
    const pixel = new this.lib!.Point(at.x - box.left, at.y - box.top);
    return viewer.viewport.pointFromPixel(pixel);
  }

  /** Zooms back out to the whole picture. */
  fit(): void {
    this.osd?.viewport.goHome();
  }

  /** Pan by a fraction of what's in view. */
  private pan(dx: number, dy: number): void {
    const viewer = this.osd;
    if (!viewer || !this.lib) return;
    const { viewport } = viewer;
    const bounds = viewport.getBounds();
    viewport.panBy(
      new this.lib.Point(
        dx * bounds.width * KEY_PAN,
        dy * bounds.height * KEY_PAN,
      ),
    );
    viewport.applyConstraints();
  }

  /** Stops a zoom, without saying anything, whether open or still opening. */
  stop(): void {
    if (this.active) this.teardown();
  }

  /** What each key does. Shift makes left and right pan, and they're otherwise
   *  left to the viewer, which changes the image with them. */
  private keyActions(shift: boolean): Record<string, (() => void) | undefined> {
    const zoomIn = () => this.zoomBy(ZOOM_STEP);
    const zoomOut = () => this.zoomBy(1 / ZOOM_STEP);
    return {
      '+': zoomIn,
      '=': zoomIn,
      '-': zoomOut,
      _: zoomOut,
      '0': () => this.fit(),
      ArrowUp: () => this.pan(0, -1),
      ArrowDown: () => this.pan(0, 1),
      ArrowLeft: shift ? () => this.pan(-1, 0) : undefined,
      ArrowRight: shift ? () => this.pan(1, 0) : undefined,
    };
  }

  /**
   * Keys on the zoomed picture. Left and right aren't used here, so they keep
   * changing the image; shift with them pans sideways.
   */
  private onKeydown(e: KeyboardEvent): void {
    if (!this.osd || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape') {
      e.stopPropagation();
      this.fit();
      return;
    }
    const action = this.keyActions(e.shiftKey)[e.key];
    if (!action) return;
    action();
    e.preventDefault();
  }

  // Gestures at fit. The zoomed picture isn't on screen then, so what it
  // can't see it can't zoom: these do it for it. Once it's shown, its own
  // handling takes over for touch and double click. The toolbar's own events
  // are left to its buttons.

  private fromToolbar(e: Event): boolean {
    const toolbar = this.shadowRoot?.querySelector('.toolbar');
    return !!toolbar && e.composedPath().includes(toolbar);
  }

  private onAreaWheel = (e: WheelEvent): void => {
    if (!this.active || this.fromToolbar(e)) return;
    // A plain wheel scrolls the page. A pinch on a trackpad arrives as a wheel
    // with ctrl held.
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    this.zoomBy(Math.pow(WHEEL_ZOOM, -e.deltaY / WHEEL_UNIT), {
      x: e.clientX,
      y: e.clientY,
    });
  };

  private onAreaDoubleClick = (e: MouseEvent): void => {
    if (!this.active || this.shown || this.fromToolbar(e)) return;
    this.zoomBy(ZOOM_STEP, { x: e.clientX, y: e.clientY });
  };

  private onAreaTouch = (e: TouchEvent): void => {
    if (!this.active || this.shown || this.fromToolbar(e)) return;
    if (e.touches.length !== 2) {
      this.pinchDistance = 0;
      return;
    }
    const [a, b] = [e.touches[0], e.touches[1]];
    const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const centre = {
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2,
    };
    if (e.type === 'touchmove' && this.pinchDistance > 0 && distance > 0) {
      e.preventDefault();
      this.zoomBy(distance / this.pinchDistance, centre);
    }
    this.pinchDistance = distance;
  };

  render(): TemplateResult | typeof nothing {
    if (!this.infoUrl) return nothing;
    return html`
      <div
        class="osd ${this.shown ? 'shown' : ''}"
        role="group"
        aria-label=${msg(str`Zoomable image: ${this.label}`)}
        @keydown=${this.onKeydown}
      ></div>
      <div class="toolbar" role="toolbar" aria-label=${msg('Zoom')}>
        ${this.zoomInButton} ${this.active ? this.activeButtons : nothing}
      </div>
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${this.announcement}
      </div>
    `;
  }

  /** The same element before and after deep zoom opens, so focus stays on it. */
  private get zoomInButton(): TemplateResult {
    const busy = this.active && this.loading;
    return html`<button
      class="open"
      aria-label=${msg('Zoom in')}
      aria-busy=${busy ? 'true' : 'false'}
      @click=${this.onZoomIn}
    >
      ${this.plus}
    </button>`;
  }

  private onZoomIn(): void {
    if (!this.active) {
      this.pendingZoom = true;
      this.dispatchEvent(new CustomEvent('deepZoomRequested'));
    } else {
      this.zoomBy(ZOOM_STEP);
    }
  }

  private get activeButtons(): TemplateResult {
    return html`
      <button
        aria-label=${msg('Zoom out')}
        ?disabled=${!this.ready}
        @click=${() => this.zoomBy(1 / ZOOM_STEP)}
      >
        ${this.minus}
      </button>
      <button
        aria-label=${msg('Fit image to screen')}
        ?disabled=${!this.ready}
        @click=${this.fit}
      >
        ${this.fitIcon}
      </button>
      ${this.loading
        ? html`<span class="spinner" aria-hidden="true"></span>`
        : nothing}
    `;
  }

  private get plus(): TemplateResult {
    return html`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>`;
  }

  private get minus(): TemplateResult {
    return html`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>`;
  }

  private get fitIcon(): TemplateResult {
    return html`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>`;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --imgview-zoom-color--: var(
            --image-viewer-text-color,
            var(--true-white)
          );
          position: absolute;
          inset: 0;
          /* Under the viewer's previous and next buttons, which sit at the
             sides of the picture. */
          z-index: 0;
          /* Only the buttons and, once shown, the canvas take the pointer. */
          pointer-events: none;
        }

        /* Always laid out, so it draws at the same size as the picture it
           will cover, but only seen once the zoom has left fit. */
        .osd {
          position: absolute;
          inset: 0;
          visibility: hidden;
        }

        .osd.shown {
          visibility: visible;
          pointer-events: auto;
        }

        .osd:focus-within {
          outline: none;
        }

        .toolbar {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          pointer-events: auto;
        }

        button {
          width: 40px;
          height: 40px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.55);
          color: var(--imgview-zoom-color--);
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.15s;
        }

        button:hover:not(:disabled),
        button:focus-visible {
          opacity: 1;
        }

        button:disabled {
          cursor: default;
          opacity: 0.35;
        }

        button:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }

        svg {
          width: 22px;
          height: 22px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: var(--imgview-zoom-color--);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          button {
            transition: none;
          }

          .spinner {
            animation: none;
          }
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

declare global {
  interface HTMLElementTagNameMap {
    'ia-imgview-deep-zoom': IAImageViewerDeepZoom;
  }
}
