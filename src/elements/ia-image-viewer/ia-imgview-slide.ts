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
import { localized, msg } from '@lit/localize';

import themeStyles from '@src/themes/theme-styles';
import {
  type ImageViewerImage,
  isLargeImage,
  LARGE_IMAGE_BYTES,
  SCREEN_SIZE_TIMEOUT_MS,
  screenSizeUrlOf,
} from './models';
import { type Box, containBox } from './fluid';

/**
 * A single image in the viewer's track.
 *
 * Owns everything about one image: its load state, its failure message, and
 * the link that opens the full-size file. The viewer creates these both from
 * its template and by hand during a drag, so the element works with no
 * per-instance setup beyond its properties.
 */
@customElement('ia-imgview-slide')
@localized()
export class IAImageViewerSlide extends LitElement {
  @property({ type: Object }) image?: ImageViewerImage;

  /** Shows the thumbnail and spinner without asking for the full image. */
  @property({ type: Boolean }) thumbnailOnly = false;

  /** A file bigger than this has its download stopped when nobody's waiting. */
  @property({ attribute: false }) largeImageBytes: number = LARGE_IMAGE_BYTES;

  /** Loads the image's own file, because its screen-size copy is no good. */
  @property({ attribute: false }) skipScreenSize = false;

  /** How long a screen-size copy gets. `Infinity` waits for as long as it takes. */
  @property({ attribute: false }) screenSizeTimeoutMs: number =
    SCREEN_SIZE_TIMEOUT_MS;

  /** A screen-size copy that failed or took too long. */
  @state() private failedScreenSizeUrl?: string;

  private screenSizeTimer?: ReturnType<typeof setTimeout>;

  /** The copy the pending timer is for. */
  private timedUrl?: string;

  @query('.main-image') private imageElement?: HTMLImageElement;

  /** The `<img>` once it has loaded, for a host that draws it as is. */
  get loadedImage(): HTMLImageElement | undefined {
    return this.loaded ? this.imageElement : undefined;
  }

  @state() private loaded = false;

  /**
   * True once the browser knows the image's size and can start painting it.
   * For a very large file that can be long before `load` fires, so the image
   * is shown from this point rather than held back until the whole file is in.
   */
  @state() private visible = false;

  @state() private failed = false;

  /** True when the thumbnail couldn't load, so the spinner stands alone. */
  @state() private thumbnailFailed = false;

  /** The pending frame of the size watch, if one is running. */
  private sizeWatchFrame?: number;

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('image')) {
      const previous = changed.get('image') as ImageViewerImage | undefined;
      if (previous && previous.url !== this.image?.url) {
        this.cancelLargeDownload(previous);
      }
      this.loaded = false;
      this.visible = false;
      this.failed = false;
      this.thumbnailFailed = false;
      this.stopSizeWatch();
    }
  }

  protected updated(): void {
    this.checkAlreadyResolved();
    this.startSizeWatch();
    this.timeScreenSize();
  }

  /** The screen-size copy being shown, if that's what's being shown. */
  private get screenSizeUrl(): string | undefined {
    if (!this.image || this.skipScreenSize) return undefined;
    const url = screenSizeUrlOf(this.image, this.largeImageBytes);
    return url === this.failedScreenSizeUrl ? undefined : url;
  }

  /** Where the `<img>` loads from. */
  private get source(): string | undefined {
    return this.screenSizeUrl ?? this.image?.url;
  }

  /** Gives a screen-size copy that hasn't started to show a limited wait. */
  private timeScreenSize(): void {
    const url = this.screenSizeUrl;
    const waiting = url && !this.thumbnailOnly && !this.visible && !this.loaded;
    if (!waiting || !this.isConnected) return this.stopScreenSizeTimer();
    if (url === this.timedUrl) return;

    this.stopScreenSizeTimer();
    this.timedUrl = url;
    if (!Number.isFinite(this.screenSizeTimeoutMs)) return;
    this.screenSizeTimer = setTimeout(() => {
      if (!this.visible && !this.loaded) {
        this.giveUpOnScreenSize(url, 'timeout');
      }
    }, this.screenSizeTimeoutMs);
  }

  private stopScreenSizeTimer(): void {
    clearTimeout(this.screenSizeTimer);
    this.timedUrl = undefined;
  }

  /** Swaps to the image's own file, over the same thumbnail. */
  private giveUpOnScreenSize(url: string, reason: 'failed' | 'timeout'): void {
    this.stopScreenSizeTimer();
    this.stopSizeWatch();
    // Lets go of the copy, which would otherwise carry on downloading.
    this.imageElement?.removeAttribute('src');
    this.visible = false;
    this.failedScreenSizeUrl = url;
    this.dispatchEvent(
      new CustomEvent('screenSizeFailed', {
        detail: { image: this.image, reason },
        bubbles: true,
      }),
    );
  }

  /** The width-to-height ratio of whichever picture is there to see. */
  get pictureRatio(): number | undefined {
    const img =
      this.sizedImage ??
      this.shadowRoot?.querySelector<HTMLImageElement>('.thumbnail');
    if (!img?.naturalHeight) return undefined;
    return img.naturalWidth / img.naturalHeight;
  }

  /** The full image's `<img>`, once its size is known. */
  private get sizedImage(): HTMLImageElement | undefined {
    const img = this.imageElement;
    return img?.naturalWidth ? img : undefined;
  }

  /**
   * Where the picture is on screen, or will be: the full image's own box once
   * its size is known, otherwise the thumbnail's, fitted to the slide at
   * `ratio`.
   */
  pictureRect(ratio?: number): Box | undefined {
    const img = this.sizedImage;
    const box = (img ?? this).getBoundingClientRect();
    const shape = img ? img.naturalWidth / img.naturalHeight : ratio;
    if (!box.width || !box.height || !shape) return undefined;
    return containBox(box, shape);
  }

  connectedCallback(): void {
    super.connectedCallback();
    const img = this.imageElement;
    if (img && this.source && !img.hasAttribute('src')) {
      img.src = this.source;
    }
    this.requestUpdate();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopSizeWatch();
    this.stopScreenSizeTimer();
    // Waits to see that the slide is gone for good and not just being moved.
    queueMicrotask(() => {
      if (!this.isConnected && this.image) {
        this.cancelLargeDownload(this.image);
      }
    });
  }

  /**
   * Stops a large file that nobody is waiting for any more. Removing the
   * `<img>` alone lets the download run on, taking bandwidth from the image on
   * screen. WebKit keeps downloading either way.
   */
  private cancelLargeDownload(image: ImageViewerImage): void {
    const img = this.imageElement;
    if (img && !img.complete && isLargeImage(image, this.largeImageBytes)) {
      img.removeAttribute('src');
    }
  }

  /**
   * Each image URL gets its own `<img>`. When the viewer reuses this slide for
   * another image, changing an existing `<img>`'s `src` would keep the old
   * picture on screen until the new file had fully downloaded (and in Firefox
   * keep reporting the old size), so the size watch would show the old picture
   * as the new image.
   */
  render(): TemplateResult | typeof nothing {
    if (!this.image) return nothing;

    const imageClasses = {
      'main-image': true,
      loaded: this.loaded,
      visible: this.visible || this.loaded,
    };
    const linkClasses = { 'image-link': true, failed: this.failed };

    return html`
      <a
        class=${classMap(linkClasses)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly
          ? nothing
          : keyed(
              this.source,
              html`<img
                class=${classMap(imageClasses)}
                src=${this.source ?? nothing}
                alt=${this.image.title ?? this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`,
            )}
        <div class="loading-spinner"></div>
        ${this.failed
          ? html`<p class="image-failed">
              ${msg('This image could not be loaded.')}
            </p>`
          : nothing}
      </a>
    `;
  }

  /**
   * The placeholder shown until the full image has loaded. It stays under the
   * full image while that paints, so a large file draws in over the thumbnail
   * rather than over a blank area. A thumbnail that fails to load is dropped
   * quietly: it isn't the image, so it isn't reported.
   */
  private get thumbnailTemplate(): TemplateResult | typeof nothing {
    const thumbnail = this.image?.thumbnail;
    if (!thumbnail || this.loaded || this.failed || this.thumbnailFailed) {
      return nothing;
    }
    return html`${keyed(
      `${this.image?.url}|${thumbnail}`,
      html`<img
        class="thumbnail"
        src=${thumbnail}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`,
    )}`;
  }

  private markThumbnailFailed = (e: Event): void => {
    if (!this.isShowing(e)) return;
    this.thumbnailFailed = true;
  };

  /**
   * Lets the viewer veto opening the image, which it does when the click is
   * the tail end of a swipe. A host can veto it too, to show the image its own
   * way instead of in a new tab.
   */
  private onClick(e: MouseEvent): void {
    if (!this.image) return;
    const allowed = this.dispatchEvent(
      new CustomEvent('imageActivated', {
        detail: { image: this.image },
        bubbles: true,
        cancelable: true,
      }),
    );
    if (!allowed) e.preventDefault();
  }

  /**
   * Whether an event is from an `<img>` this slide is showing. One that has
   * been replaced keeps its listeners, and can still finish loading or fail.
   * No event means the caller read the current `<img>` itself.
   */
  private isShowing(e?: Event): boolean {
    return !e || (e.target as Node).isConnected;
  }

  private markLoaded = (e?: Event): void => {
    if (!this.isShowing(e)) return;
    this.loaded = true;
    this.failed = false;
    this.stopSizeWatch();
    this.report('imageLoaded');
  };

  private markFailed = (e?: Event): void => {
    if (!this.isShowing(e)) return;
    const copy = this.screenSizeUrl;
    if (copy) return this.giveUpOnScreenSize(copy, 'failed');
    this.loaded = false;
    this.visible = false;
    this.failed = true;
    this.stopSizeWatch();
    this.report('imageFailed');
  };

  /**
   * Watches for the moment the image's size is known (`naturalWidth` > 0),
   * which is when the browser can start painting it. There is no event for
   * that, so this checks once per frame until it happens, or until the image
   * loads or fails, which end the watch.
   */
  private startSizeWatch(): void {
    if (this.sizeWatchFrame !== undefined) return;
    if (!this.image || this.visible || this.loaded || this.failed) return;

    const check = (): void => {
      this.sizeWatchFrame = undefined;
      const img = this.imageElement;
      if (!img || this.visible || this.loaded || this.failed) return;
      if (img.naturalWidth > 0) {
        this.visible = true;
        return;
      }
      this.sizeWatchFrame = requestAnimationFrame(check);
    };
    this.sizeWatchFrame = requestAnimationFrame(check);
  }

  private stopSizeWatch(): void {
    if (this.sizeWatchFrame !== undefined) {
      cancelAnimationFrame(this.sizeWatchFrame);
    }
    this.sizeWatchFrame = undefined;
  }

  /**
   * Tells the viewer what happened to this image, so it can pass failures on
   * to the host. Bubbles because the viewer listens on the track, which is
   * also where the slides it creates by hand during a drag end up.
   */
  private report(name: 'imageLoaded' | 'imageFailed'): void {
    if (!this.image) return;
    this.dispatchEvent(
      new CustomEvent(name, { detail: { image: this.image }, bubbles: true }),
    );
  }

  /**
   * Catches an image that finished before its listeners could fire, because
   * the browser had already resolved the request (from the cache or a
   * preload) by the time the element rendered.
   *
   * `complete` is true for a failed image as well as a loaded one, so the two
   * are told apart by `naturalWidth`, which stays 0 when the load failed.
   */
  private checkAlreadyResolved(): void {
    const img = this.imageElement;
    if (!img || this.loaded || this.failed || !img.complete) return;
    if (img.naturalWidth > 0) this.markLoaded();
    else this.markFailed();
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --imgview-slide-text-color--: var(
            --image-viewer-text-color,
            var(--true-white)
          );

          flex: 0 0 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .image-link {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          cursor: pointer;
        }

        .main-image {
          display: block;
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
          opacity: 0;
          transition: opacity 0.2s ease;
          user-select: none;
          position: relative;
        }

        .thumbnail {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
          user-select: none;
        }

        .main-image.visible {
          opacity: 1;
        }

        .main-image.visible + .loading-spinner,
        .image-link.failed .loading-spinner {
          display: none;
        }

        .loading-spinner {
          position: absolute;
          width: 24px;
          height: 24px;
          border: 2px solid rgba(255, 255, 255, 0.15);
          border-top-color: rgba(255, 255, 255, 0.5);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .image-failed {
          position: absolute;
          margin: 0;
          padding: 0 1.6rem;
          color: var(--imgview-slide-text-color--);
          font-size: 1.4rem;
          text-align: center;
        }

        @media (prefers-reduced-motion: reduce) {
          .loading-spinner {
            animation: none;
          }

          .main-image {
            transition: none;
          }
        }
      `,
    ];
  }
}
