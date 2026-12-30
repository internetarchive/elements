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
} from './models';
import { canMeasureProgress, loadImageFile } from './load-image-file';

/** How long a large image loads before its progress bar appears. */
export const PROGRESS_DELAY_MS = 500;

/** Detail of the event a slide sends once it has a large image's file. */
export type ImageFileDetail = { url: string; file: Blob };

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

  /** A large image's file, already downloaded, to show without asking again. */
  @property({ attribute: false }) loadedFile?: Blob;

  @query('.main-image') private imageElement?: HTMLImageElement;

  @query('.progress-fill') private progressFill?: HTMLElement;

  @query('.progress-layer') private progressLayer?: HTMLElement;

  /** The image is being downloaded by script, to show from a `blob:` URL. */
  @state() private streamed = false;

  /** The `blob:` URL of the downloaded file, until the image has loaded it. */
  @state() private fileUrl?: string;

  @state() private progressBar: 'hidden' | 'shown' | 'done' = 'hidden';

  /** Whole percent downloaded, or `null` when there's no knowing. */
  @state() private percent: number | null = null;

  /** The thumbnail's width over its height, to put the bar on its edge. */
  private ratio?: number;

  /** The URL being loaded, so that each is only asked for once. */
  private loadingUrl?: string;

  private download?: AbortController;

  /** The downloaded file behind `fileUrl`. */
  private file?: Blob;

  /** Set when the slide left the page and gave up its `blob:` URL. */
  private urlRevoked = false;

  private progressTimer?: ReturnType<typeof setTimeout>;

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
      this.ratio = undefined;
      this.stopSizeWatch();
    }
    if (changed.has('image') || changed.has('thumbnailOnly')) this.startLoad();
    else if (changed.has('largeImageBytes')) this.reconsiderBar();
  }

  protected updated(): void {
    this.checkAlreadyResolved();
    this.startSizeWatch();
    this.drawProgress();
  }

  /** Where the `<img>` loads from. A streamed image has nowhere until it's in. */
  private get source(): string | undefined {
    return this.streamed ? this.fileUrl : this.image?.url;
  }

  /** Starts on the image, unless that's already under way. */
  private startLoad(): void {
    const image = this.thumbnailOnly ? undefined : this.image;
    if (image?.url === this.loadingUrl) return;
    this.stopLoad();
    if (!image) return;

    this.loadingUrl = image.url;
    if (!isLargeImage(image, this.largeImageBytes)) return;
    this.streamed = canMeasureProgress();
    if (this.streamed && this.loadedFile) {
      this.file = this.loadedFile;
      this.fileUrl = URL.createObjectURL(this.file);
      return;
    }
    this.scheduleBar();
    if (this.streamed) void this.stream(image);
  }

  private scheduleBar(): void {
    clearTimeout(this.progressTimer);
    this.progressTimer = setTimeout(() => {
      if (!this.loaded && !this.failed) this.progressBar = 'shown';
    }, PROGRESS_DELAY_MS);
  }

  /**
   * Gives an image that now counts as large a bar, or takes it away. A load
   * under way carries on as it is, so the bar has no percent.
   */
  private reconsiderBar(): void {
    const { image } = this;
    if (!image || !this.loadingUrl || this.streamed) return;
    if (this.loaded || this.failed) return;
    if (isLargeImage(image, this.largeImageBytes)) this.scheduleBar();
    else this.finishProgress('hidden');
  }

  /** Drops the load altogether, ready for another image. */
  private stopLoad(): void {
    this.abortLoad();
    this.streamed = false;
  }

  /**
   * Stops loading but stays a streamed image, so that the `<img>` is left with
   * no `src` and nothing gets asked for while the slide is out of the page.
   */
  private abortLoad(): void {
    this.download?.abort();
    this.download = undefined;
    clearTimeout(this.progressTimer);
    this.releaseFileUrl();
    this.stopSizeWatch();
    this.visible = false;
    this.loadingUrl = undefined;
    this.progressBar = 'hidden';
    this.percent = null;
  }

  private releaseFileUrl(): void {
    if (this.fileUrl) URL.revokeObjectURL(this.fileUrl);
    this.fileUrl = undefined;
    this.file = undefined;
    this.urlRevoked = false;
  }

  private async stream(image: ImageViewerImage): Promise<void> {
    const download = new AbortController();
    this.download = download;
    try {
      const file = await loadImageFile(image.url, {
        signal: download.signal,
        knownBytes: image.fileSize,
        onProgress: fraction => {
          this.percent = fraction === null ? null : Math.floor(fraction * 100);
        },
      });
      if (download.signal.aborted) return;
      this.file = file;
      this.fileUrl = URL.createObjectURL(file);
    } catch {
      // Blocked by CORS, a sign-in or the network. An <img> may still manage.
      if (!download.signal.aborted) this.loadPlainly();
    }
  }

  /** Hands the image to a plain `<img>`, which can't say how far it has got. */
  private loadPlainly(): void {
    this.releaseFileUrl();
    this.streamed = false;
    this.percent = null;
  }

  /** Set through the CSSOM, which a strict Content-Security-Policy allows. */
  private drawProgress(): void {
    if (this.progressFill) {
      this.progressFill.style.width =
        this.percent === null ? '' : `${this.percent}%`;
    }
    if (this.ratio) {
      this.progressLayer?.style.setProperty('--ratio', `${this.ratio}`);
    }
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasUpdated) return;
    this.startLoad();
    // Renders again, which restarts the watch for the picture's size.
    this.requestUpdate();
    if (this.urlRevoked && this.file) {
      this.fileUrl = URL.createObjectURL(this.file);
      this.urlRevoked = false;
    }
    const img = this.imageElement;
    if (img && this.source && !img.hasAttribute('src')) {
      img.src = this.source;
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopSizeWatch();
    // Waits to see that the slide is gone for good and not just being moved.
    queueMicrotask(() => {
      if (!this.isConnected && this.image) {
        this.cancelLargeDownload(this.image);
        // A finished image stays as it is, ready if the slide comes back. It
        // has its picture, so its file can be freed.
        if (!this.loaded) this.abortLoad();
        else if (this.fileUrl) {
          URL.revokeObjectURL(this.fileUrl);
          this.urlRevoked = true;
        }
      }
    });
  }

  /**
   * Stops a large file that a plain `<img>` is still downloading. Removing the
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
              this.image.url,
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
      ${this.progressTemplate}
    `;
  }

  /**
   * Whether the thumbnail, which gives the picture's shape, is still on its
   * way. A bar drawn before then would be the wrong width.
   */
  private get awaitingShape(): boolean {
    return !!this.image?.thumbnail && !this.thumbnailFailed && !this.ratio;
  }

  /**
   * A thin bar along the bottom of the picture. It's outside the link, so it
   * isn't part of the link's name, and it isn't a live region, so a screen
   * reader doesn't read out every step.
   */
  private get progressTemplate(): TemplateResult | typeof nothing {
    if (this.progressBar === 'hidden' || this.awaitingShape) return nothing;
    const known = this.percent !== null;
    return html`<div class="progress-layer">
      <div class="progress-frame">
        <div
          class=${classMap({
            'progress-bar': true,
            indeterminate: !known,
            done: this.progressBar === 'done',
          })}
          role="progressbar"
          aria-label=${msg('Loading image')}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${this.percent ?? nothing}
        >
          <div class="progress-fill"></div>
        </div>
      </div>
    </div>`;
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
        @load=${this.noteRatio}
        @error=${this.markThumbnailFailed}
      />`,
    )}`;
  }

  private noteRatio = (e: Event): void => {
    this.takeRatio(e.target as HTMLImageElement);
  };

  private takeRatio({ naturalWidth, naturalHeight }: HTMLImageElement): void {
    if (!naturalWidth || !naturalHeight) return;
    this.ratio = naturalWidth / naturalHeight;
    this.requestUpdate();
  }

  private markThumbnailFailed = (): void => {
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

  private markLoaded = (): void => {
    this.loaded = true;
    this.failed = false;
    this.stopSizeWatch();
    this.finishProgress('done');
    this.offerFile();
    this.report('imageLoaded');
  };

  private markFailed = (): void => {
    // A file that won't show from its blob may still show from its own URL.
    if (this.fileUrl && !this.loaded) {
      this.loadPlainly();
      return;
    }
    this.finishProgress('hidden');
    this.loaded = false;
    this.visible = false;
    this.failed = true;
    this.stopSizeWatch();
    this.report('imageFailed');
  };

  /** Hands over a fresh download, now that it has shown it's a picture. */
  private offerFile(): void {
    const { file, image } = this;
    if (!file || !image || file === this.loadedFile) return;
    this.dispatchEvent(
      new CustomEvent<ImageFileDetail>('imageFile', {
        detail: { url: image.url, file },
        bubbles: true,
      }),
    );
  }

  private finishProgress(to: 'done' | 'hidden'): void {
    clearTimeout(this.progressTimer);
    if (this.progressBar === 'hidden') return;
    if (to === 'done' && this.percent !== null) this.percent = 100;
    this.progressBar = to;
  }

  /**
   * Watches for the moment the image's size is known (`naturalWidth` > 0),
   * which is when the browser can start painting it. There is no event for
   * that, so this checks once per frame until it happens, or until the image
   * loads or fails, which end the watch.
   */
  private startSizeWatch(): void {
    if (this.sizeWatchFrame !== undefined || !this.isConnected) return;
    if (!this.source || this.visible || this.loaded || this.failed) return;

    const check = (): void => {
      this.sizeWatchFrame = undefined;
      const img = this.imageElement;
      if (!img || this.visible || this.loaded || this.failed) return;
      if (img.naturalWidth > 0) {
        this.takeRatio(img);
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
    // An <img> with no `src` counts as complete.
    if (!img?.hasAttribute('src') || this.loaded || this.failed) return;
    if (!img.complete) return;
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

        .progress-layer {
          position: absolute;
          inset: 0;
          container-type: size;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        /* The thumbnail's box, so the bar lands on the picture's own edge. */
        .progress-frame {
          position: relative;
          width: min(100cqw, calc(100cqh * var(--ratio, 1000)));
          height: min(100cqh, calc(100cqw / var(--ratio, 0.001)));
        }

        .progress-bar {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: var(--image-viewer-progress-height, 3px);
          background: var(
            --image-viewer-progress-track-color,
            rgba(0, 0, 0, 0.5)
          );
          overflow: hidden;
          animation: progress-in 0.2s ease;
        }

        .progress-bar.done {
          opacity: 0;
          visibility: hidden;
          transition:
            opacity 0.3s ease 0.2s,
            visibility 0s 0.5s;
        }

        .progress-fill {
          width: 0;
          height: 100%;
          background: var(
            --image-viewer-progress-color,
            rgba(255, 255, 255, 0.8)
          );
          transition: width 0.2s linear;
        }

        .indeterminate .progress-fill {
          width: 30%;
          animation: progress-sweep 1.4s ease-in-out infinite;
        }

        @keyframes progress-in {
          from {
            opacity: 0;
          }
        }

        @keyframes progress-sweep {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(334%);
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

          .main-image,
          .progress-fill,
          .progress-bar,
          .progress-bar.done {
            animation: none;
            transition: none;
          }

          /* A still, faint bar says "working" without moving. */
          .indeterminate .progress-fill {
            animation: none;
            width: 100%;
            opacity: 0.4;
          }
        }
      `,
    ];
  }
}
