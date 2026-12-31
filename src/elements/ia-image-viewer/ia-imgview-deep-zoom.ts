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

/** How far in the first zoom goes, once the sharp picture is ready. */
const FIRST_ZOOM = 2.5;

/** How long to wait after the last zoom change before announcing it. */
const ANNOUNCE_DELAY_MS = 400;

/** How long OpenSeadragon's zoom and pan animations take, in seconds. */
const ANIMATION_TIME_S = 1.2;

/** How much of the image has to stay in view while panning (0 to 1). */
const VISIBILITY_RATIO = 1;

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
 * The instance, its tile cache and its canvases are released when `active`
 * turns off, when the element is disconnected, and when it gives up.
 *
 * @fires deepZoomRequested - The zoom-in button was pressed while inactive.
 * @fires deepZoomReady - The first sharp picture is on screen, so whatever is
 *   underneath can be hidden.
 * @fires deepZoomFailed - Detail `{ reason }`. The tile source didn't open, a
 *   tile failed before the picture was ready, or it took too long.
 * @fires deepZoomExit - The person asked to leave deep zoom.
 */
@customElement('ia-imgview-deep-zoom')
@localized()
export class IAImageViewerDeepZoom extends LitElement {
  /** The IIIF `info.json` to read tiles from. */
  @property({ attribute: false }) infoUrl?: string;

  /** Names the zoomable region for a screen reader. */
  @property({ attribute: false }) label = '';

  @property({ type: Boolean, reflect: true }) active = false;

  @property({ attribute: false }) limits: Partial<DeepZoomLimits> = {};

  /** Between asking to open and the first sharp picture. */
  @state() private loading = false;

  @state() private ready = false;

  @state() private announcement = '';

  @query('.osd') private osdContainer?: HTMLElement;

  @query('.open') private openButton?: HTMLButtonElement;

  private osd?: OpenSeadragon.Viewer;

  /** Bumped on every teardown, so a late import or event can tell it's stale. */
  private session = 0;

  /** Set when the person left deep zoom, who then expects focus back. */
  private refocus = false;

  private timeoutTimer?: ReturnType<typeof setTimeout>;

  private announceTimer?: ReturnType<typeof setTimeout>;

  protected updated(changed: PropertyValues): void {
    if (!changed.has('active')) return;
    if (this.active) {
      void this.open();
    } else if (changed.get('active') === true) {
      this.teardown();
      if (this.refocus) {
        // Hands focus back to the button that opened deep zoom.
        this.refocus = false;
        void this.updateComplete.then(() => this.openButton?.focus());
      }
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.teardown();
  }

  private get settings(): DeepZoomLimits {
    return { ...DEEP_ZOOM_LIMITS, ...this.limits };
  }

  private async open(): Promise<void> {
    const { infoUrl } = this;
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

    const viewer = create({
      element,
      tileSources: infoUrl,
      crossOriginPolicy: 'Anonymous',
      // Our own buttons replace all of these.
      showNavigationControl: false,
      showNavigator: false,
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
      gestureSettingsMouse: { clickToZoom: false },
      gestureSettingsTouch: { pinchRotate: false },
    });
    this.osd = viewer;
    this.watch(viewer, session);
  }

  private watch(viewer: OpenSeadragon.Viewer, session: number): void {
    viewer.addHandler('open-failed', () =>
      this.failIfCurrent(session, 'failed'),
    );
    // A tile that fails after the picture is up is left to OpenSeadragon, which
    // keeps showing the coarser tiles it has.
    viewer.addHandler('tile-load-failed', () => {
      if (!this.ready) this.failIfCurrent(session, 'failed');
    });
    viewer.addHandler('fully-loaded-change', event => {
      if (session !== this.session || this.ready || !event.fullyLoaded) return;
      this.ready = true;
      this.loading = false;
      clearTimeout(this.timeoutTimer);
      this.dispatchEvent(new CustomEvent('deepZoomReady'));
      viewer.viewport.zoomBy(FIRST_ZOOM);
      viewer.canvas.focus({ preventScroll: true });
    });
    viewer.addHandler('zoom', () => this.scheduleAnnouncement(viewer));
  }

  private scheduleAnnouncement(viewer: OpenSeadragon.Viewer): void {
    clearTimeout(this.announceTimer);
    this.announceTimer = setTimeout(() => {
      if (viewer !== this.osd) return;
      const { viewport } = viewer;
      const percent = Math.round(
        viewport.viewportToImageZoom(viewport.getZoom(true)) * 100,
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
    this.announcement = '';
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

  private zoomBy(factor: number): void {
    this.osd?.viewport.zoomBy(factor);
  }

  private fit(): void {
    this.osd?.viewport.goHome();
  }

  private onKeydown(e: KeyboardEvent): void {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    this.exit();
  }

  /** Stops a zoom, without saying anything, whether open or still opening. */
  stop(): void {
    if (this.active) this.teardown();
  }

  /** Leaves deep zoom as the person asked, handing focus to the zoom button. */
  exit(): void {
    this.refocus = true;
    this.dispatchEvent(new CustomEvent('deepZoomExit'));
  }

  render(): TemplateResult | typeof nothing {
    if (!this.infoUrl) return nothing;
    return html`
      <div
        class="osd ${this.ready ? 'ready' : ''}"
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

  /**
   * The first button is the same element before and after deep zoom opens, so
   * focus stays on it through opening, failing and closing.
   */
  private get zoomInButton(): TemplateResult {
    const busy = this.active && this.loading;
    return html`<button
      class="open"
      aria-label=${msg('Zoom in')}
      aria-disabled=${busy ? 'true' : 'false'}
      aria-busy=${busy ? 'true' : 'false'}
      @click=${this.onZoomIn}
    >
      ${this.plus}
    </button>`;
  }

  private onZoomIn(): void {
    if (!this.active) {
      this.dispatchEvent(new CustomEvent('deepZoomRequested'));
    } else if (!this.loading) {
      this.zoomBy(ZOOM_STEP);
    }
  }

  private get activeButtons(): TemplateResult {
    const busy = this.loading;
    return html`
      <button
        aria-label=${msg('Zoom out')}
        ?disabled=${busy}
        @click=${() => this.zoomBy(1 / ZOOM_STEP)}
      >
        ${this.minus}
      </button>
      <button
        aria-label=${msg('Fit image to screen')}
        ?disabled=${busy}
        @click=${this.fit}
      >
        ${this.fitIcon}
      </button>
      <button aria-label=${msg('Close zoom')} @click=${this.exit}>
        ${this.close}
      </button>
      ${busy ? html`<span class="spinner" aria-hidden="true"></span>` : nothing}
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

  private get close(): TemplateResult {
    return html`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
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
          z-index: 3;
          /* Only the buttons and, once active, the canvas take the pointer. */
          pointer-events: none;
        }

        .osd {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
        }

        :host([active]) .osd {
          visibility: visible;
        }

        .osd.ready {
          opacity: 1;
          pointer-events: auto;
        }

        .osd:focus-within {
          outline: none;
        }

        .toolbar {
          position: absolute;
          right: 0.8rem;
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

        button[aria-disabled='true'],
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
