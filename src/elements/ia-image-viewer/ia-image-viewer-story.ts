import {
  css,
  type CSSResultGroup,
  html,
  LitElement,
  nothing,
  type TemplateResult,
} from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { downloadUrl } from '@src/utils/download-url/download-url';

import './ia-image-viewer';
import {
  IMAGE_VIEWER_VIEWS,
  type ImageViewerView,
  MIN_TILE_SIZE,
  THUMBNAIL_MAX_SCALE,
} from './gallery';
import { TRANSITION_MS } from './fluid';
import {
  DEMO_ITEMS,
  type DemoItemKey,
  loadItemImages,
  readDemoParams,
} from '@demo/image-viewer-items';
import {
  DEEP_ZOOM_LIMITS,
  type ImageViewerImage,
  LARGE_IMAGE_BYTES,
} from './models';
import type { StyleInputData } from '@demo/story-components/story-styles-settings';
import '@demo/story-template';

/**
 * Placeholder images, generated rather than fetched so the demo works offline
 * and doesn't depend on any particular item staying up.
 */
function swatch(label: string, background: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${background}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const DEMO_IMAGES: ImageViewerImage[] = [
  { name: 'one.svg', title: 'First image', url: swatch('1', '#1b263b') },
  { name: 'two.svg', title: 'Second image', url: swatch('2', '#2c3e50') },
  { name: 'three.svg', title: 'Third image', url: swatch('3', '#14301a') },
  { name: 'four.svg', title: 'Fourth image', url: swatch('4', '#4a1f29') },
];

/** An image that will never load, for the failure state. */
const BROKEN_IMAGE: ImageViewerImage = {
  name: 'missing.jpg',
  title: 'Missing image',
  url: 'https://example.invalid/missing.jpg',
};

/**
 * Real archive.org scans, a large one and a small one, for comparing how each
 * appears while it downloads. Unlike the placeholders they need the network.
 * Throttle it in DevTools to slow the downloads down.
 */
const REAL_IMAGES: ImageViewerImage[] = [
  {
    name: '392663.jpg',
    title: 'Large: 1.7 MB scan (Met Museum)',
    fileSize: 1_700_000,
    iiifInfoUrl: `${iiifBase('mma_title_plate_of_the_loves_and_jealousies_of_juno_392663', '392663.jpg')}/info.json`,
    url: downloadUrl(
      'mma_title_plate_of_the_loves_and_jealousies_of_juno_392663',
      '392663.jpg',
    ),
    thumbnail: downloadUrl(
      'mma_title_plate_of_the_loves_and_jealousies_of_juno_392663',
      '__ia_thumb.jpg',
    ),
  },
  {
    name: '447373.jpg',
    title: 'Small: 125 KB scan (Met Museum)',
    fileSize: 125_000,
    iiifInfoUrl: `${iiifBase('mma_tile_447373', '447373.jpg')}/info.json`,
    url: downloadUrl('mma_tile_447373', '447373.jpg'),
    thumbnail: downloadUrl('mma_tile_447373', '__ia_thumb.jpg'),
  },
];

/** The IIIF Image API address of an item's file, without a request on the end. */
function iiifBase(identifier: string, file: string): string {
  return `https://iiif.archive.org/image/iiif/3/${encodeURIComponent(`${identifier}/${file}`)}`;
}

const SLIDES_ITEM = 'apple-macintosh-classic-iisi-product-slides';

/** A slide scan: a 78 MB PNG, with an IIIF copy sized for the screen. */
function slide(file: string, title: string, bytes: number): ImageViewerImage {
  return {
    name: file,
    title,
    fileSize: bytes,
    url: downloadUrl(SLIDES_ITEM, file),
    thumbnail: downloadUrl(SLIDES_ITEM, file.replace(/\.png$/, '_thumb.jpg')),
    screenSizeUrl: `${iiifBase(SLIDES_ITEM, file)}/full/!1600,1600/0/default.jpg`,
  };
}

/**
 * Very large PNGs (4752 × 3267) that have to be served as tiles to zoom.
 * Needs the network, and the server is slow on them.
 */
const SLIDE_IMAGES: ImageViewerImage[] = [
  slide(
    'Macintosh_12in_Monochrome_Display_front_angle-1.png',
    'Slide: 78 MB PNG (front)',
    77_735_598,
  ),
  slide(
    'Macintosh_12in_Monochrome_Display_left_side-1.png',
    'Slide: 78 MB PNG (left side)',
    78_289_869,
  ),
];

/** The note shown under the viewer while each real image is on screen. */
const SIZE_NOTES: Record<string, string> = {
  '392663.jpg':
    'Large image: 1.7 MB (2104 × 2784). On a slow connection the thumbnail shows first and the full image draws in over it.',
  '447373.jpg': 'Small image: 125 KB (975 × 635).',
};

@customElement('ia-image-viewer-story')
export class IAImageViewerStory extends LitElement {
  @state() private includeBroken = false;

  @state() private singleImage = false;

  @state() private realImages = false;

  /** The 78 MB slide scans, to compare the viewer with and without deep zoom. */
  @state() private slideImages = false;

  /** Deep zoom (OpenSeadragon) for images that have an IIIF address. */
  @state() private deepZoom = false;

  /** Whether deep zoom is for every image or only the large ones. */
  @state() private zoomScope: 'all' | 'large' = 'all';

  /** Whether deep zoom starts by itself or on the first press of the button. */
  @state() private zoomStart: 'zoom' | 'open' = 'zoom';

  @state() private tilesAfterZoom = DEEP_ZOOM_LIMITS.tilesAfterZoom;

  @state() private imageLoaderLimit = DEEP_ZOOM_LIMITS.imageLoaderLimit;

  @state() private maxImageCacheCount = DEEP_ZOOM_LIMITS.maxImageCacheCount;

  @state() private maxZoomPixelRatio = DEEP_ZOOM_LIMITS.maxZoomPixelRatio;

  @state() private lastEvent = '';

  @state() private largeImageBytes = LARGE_IMAGE_BYTES;

  @state() private views: ImageViewerView[] = readDemoParams().views;

  @state() private titleToggle = readDemoParams().titleToggle;

  @state() private showTitles = readDemoParams().showTitles;

  private startView = readDemoParams().view;

  @state() private rememberView = true;

  @state() private thumbnailMaxScale = THUMBNAIL_MAX_SCALE;

  /** A real item to show in place of the placeholders. */
  @state() private item: DemoItemKey | '' = readDemoParams().item;

  @state() private itemImages: ImageViewerImage[] = [];

  @state() private itemError = '';

  /** The image the viewer last reported landing on. */
  @state() private showingName = '';

  /**
   * The lists are built once rather than per render, so toggling a setting is
   * the only thing that changes what the viewer is handed. Building them in
   * the getter would hand over a new array every time the event log updates.
   */
  private static readonly IMAGE_SETS = {
    default: DEMO_IMAGES,
    withBroken: [DEMO_IMAGES[0], BROKEN_IMAGE, ...DEMO_IMAGES.slice(1)],
    single: [DEMO_IMAGES[0]],
    // Kept apart from the placeholders, so turning it on always opens on the
    // large image. Mixed in with them, the viewer would stay on the image it
    // was showing and preload the large one in the background, so it would be
    // finished by the time anyone got to it.
    real: REAL_IMAGES,
    slides: SLIDE_IMAGES,
  };

  connectedCallback(): void {
    super.connectedCallback();
    if (this.item) this.loadItem(this.item);
  }

  private async loadItem(item: DemoItemKey): Promise<void> {
    this.itemError = '';
    try {
      const images = await loadItemImages(item);
      if (this.item === item) this.itemImages = images;
    } catch {
      this.itemError = 'Could not load the item from archive.org.';
    }
  }

  private onItemChange(e: Event): void {
    this.item = (e.target as HTMLSelectElement).value as DemoItemKey | '';
    this.itemImages = [];
    this.showingName = '';
    if (this.item) this.loadItem(this.item);
  }

  private get images(): ImageViewerImage[] {
    const sets = IAImageViewerStory.IMAGE_SETS;
    if (this.item) return this.itemImages;
    if (this.slideImages) return sets.slides;
    if (this.realImages) return sets.real;
    if (this.singleImage) return sets.single;
    return this.includeBroken ? sets.withBroken : sets.default;
  }

  private get styleInputData(): StyleInputData {
    return {
      settings: [
        {
          label: 'Text color',
          cssVariable: '--image-viewer-text-color',
          defaultValue: '#ffffff',
          inputType: 'color',
        },
        {
          label: 'Glow color',
          cssVariable: '--image-viewer-glow-color',
          defaultValue: '#ffffff',
          inputType: 'color',
        },
        {
          label: 'Slide duration',
          cssVariable: '--image-viewer-slide-duration',
          defaultValue: 500,
          inputType: 'range',
          min: 0,
          max: 1500,
          step: 50,
          unit: 'ms',
        },
        {
          label: 'Transition duration (with views)',
          cssVariable: '--image-viewer-transition-duration',
          defaultValue: TRANSITION_MS,
          inputType: 'range',
          min: 0,
          max: 1500,
          step: 50,
          unit: 'ms',
        },
      ],
    };
  }

  private onImageChanged(e: CustomEvent): void {
    this.showingName = e.detail.image.name;
    this.lastEvent = `imageChanged → ${e.detail.image.name} (index ${e.detail.index})`;
  }

  /**
   * The size note for the image on screen, if it has one. `imageChanged` only
   * fires after navigating, so a new list falls back to its first image, which
   * is where the viewer opens it.
   */
  private get sizeNote(): string | undefined {
    const images = this.images;
    const showing = images.some(image => image.name === this.showingName)
      ? this.showingName
      : images[0]?.name;
    return showing ? SIZE_NOTES[showing] : undefined;
  }

  private onImageLoadFailed(e: CustomEvent): void {
    this.lastEvent = `imageLoadFailed → ${e.detail.image.name}`;
  }

  private toggle(
    key:
      | 'includeBroken'
      | 'singleImage'
      | 'realImages'
      | 'slideImages'
      | 'deepZoom',
  ): void {
    this[key] = !this[key];
    // A new list opens on its first image, without an imageChanged.
    this.showingName = '';
  }

  private toggleRow(label: string, key: 'includeBroken' | 'singleImage') {
    return html`
      <tr>
        <td>${label}</td>
        <td>
          <input
            type="checkbox"
            .checked=${this[key]}
            @change=${() => this.toggle(key)}
          />
        </td>
      </tr>
    `;
  }

  private toggleView(view: ImageViewerView): void {
    this.views = IMAGE_VIEWER_VIEWS.filter(v =>
      v === view ? !this.views.includes(v) : this.views.includes(v),
    );
  }

  private get viewChoiceTemplate(): TemplateResult {
    const labels = {
      single: 'Single image',
      filmstrip: 'Filmstrip',
      grid: 'Grid',
    };
    return html`<div class="image-choice">
      <span>Views</span>
      ${IMAGE_VIEWER_VIEWS.map(
        view =>
          html`<label>
            <input
              type="checkbox"
              data-offer=${view}
              .checked=${this.views.includes(view)}
              @change=${() => this.toggleView(view)}
            />
            ${labels[view]}
          </label>`,
      )}
      <label>
        Real item
        <select id="demo-item" @change=${this.onItemChange}>
          <option value="" ?selected=${!this.item}>None (placeholders)</option>
          ${Object.entries(DEMO_ITEMS).map(
            ([key, { label }]) =>
              html`<option value=${key} ?selected=${this.item === key}>
                ${label}
              </option>`,
          )}
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          .checked=${this.rememberView}
          @change=${() => {
            this.rememberView = !this.rememberView;
          }}
        />
        Remember view, size and titles
      </label>
      <label>
        <input
          type="checkbox"
          id="title-toggle"
          .checked=${this.titleToggle}
          @change=${() => {
            this.titleToggle = !this.titleToggle;
          }}
        />
        Titles toggle
      </label>
      <label>
        <input
          type="checkbox"
          id="show-titles"
          .checked=${this.showTitles}
          @change=${() => {
            this.showTitles = !this.showTitles;
          }}
        />
        Titles on
      </label>
      <label>
        <input
          type="checkbox"
          id="soft-tiles"
          .checked=${this.thumbnailMaxScale > THUMBNAIL_MAX_SCALE}
          @change=${() => {
            this.thumbnailMaxScale =
              this.thumbnailMaxScale > THUMBNAIL_MAX_SCALE
                ? THUMBNAIL_MAX_SCALE
                : window.devicePixelRatio;
          }}
        />
        Let tiles go soft on sharp screens (smallest ${MIN_TILE_SIZE}px)
      </label>
      ${this.itemError ? html`<p>${this.itemError}</p>` : nothing}
    </div>`;
  }

  private onTitlesChanged(e: CustomEvent<{ showTitles: boolean }>): void {
    this.showTitles = e.detail.showTitles;
  }

  private numberRow(
    label: string,
    key:
      | 'imageLoaderLimit'
      | 'maxImageCacheCount'
      | 'maxZoomPixelRatio'
      | 'tilesAfterZoom',
    step: number,
  ) {
    return html`<tr>
      <td>${label}</td>
      <td>
        <input
          type="number"
          min=${step}
          step=${step}
          .value=${String(this[key])}
          @change=${(e: Event) => {
            const value = Number((e.target as HTMLInputElement).value);
            this[key] = value > 0 ? value : DEEP_ZOOM_LIMITS[key];
          }}
        />
      </td>
    </tr>`;
  }

  private onLargeImageBytesChange(e: Event): void {
    const { value } = e.target as HTMLInputElement;
    this.largeImageBytes = value ? Number(value) : LARGE_IMAGE_BYTES;
  }

  private get usageNotesTemplate(): TemplateResult {
    return html`<div slot="usage-notes">
      <p>
        The viewer takes a plain list of
        <code>{ name, url, title?, thumbnail?, fileSize? }</code> and knows
        nothing about where the images came from. It reports the image it lands
        on through <code>imageChanged</code>, so a host can mirror that into its
        own URL or analytics.
      </p>
      <p>
        <code>show-titles</code> captions the image and thumbnails with each
        image's <code>title</code>, or its file name without one.
        <code>title-toggle</code> adds a button that turns them on and off.
      </p>
      <p>
        Clicking an image opens it in a new tab.
        <code>imageActivated</code> is cancelable, so a host that wants a
        lightbox instead can call <code>preventDefault()</code> on it.
      </p>
      <p>
        A file bigger than <code>largeImageBytes</code> (10 MB unless you set
        it) is only downloaded while it's on screen, with a note saying it may
        take a while. The neighbors' thumbnails are always preloaded.
      </p>
      <p>
        A large image can also carry a <code>screenSizeUrl</code>, a copy sized
        for the screen. The viewer shows that and leaves the file at
        <code>url</code> for the link to open. It falls back to
        <code>url</code> if the copy fails or takes longer than
        <code>screenSizeTimeoutMs</code>, preloads
        <code>screenSizePreloadCount</code> copies on each side one at a time,
        and fires <code>screenSizeRequestEnded</code> for each request.
      </p>
      <p>
        <code>views="single filmstrip grid"</code> offers thumbnails of the
        whole set, with a switcher by the counter and a tile size slider.
        <code>view</code> picks the one to start in, and
        <code>viewChanged</code> reports a switch. The view and size are
        remembered in the browser unless <code>no-stored-settings</code> is set.
        Thumbnails come only from each image's <code>thumbnail</code>, and the
        slider stops where one would be upscaled
        (<code>thumbnail-max-scale</code>). Defaults:
        <code>--image-viewer-tile-size</code>,
        <code>--image-viewer-strip-tile-size</code> and
        <code>--image-viewer-tile-gap</code>.
      </p>
      <p>
        With thumbnails on offer, a picked thumbnail grows into the single view,
        and views and tile sizes move into place. The single view gets a
        scrubber under it, which loads the full image once it rests
        (<code>scrub-settle-ms</code>), and a close button back to the grid or
        filmstrip it was opened from, as does Escape. Set the movement with
        <code>--image-viewer-transition-duration</code>,
        <code>--image-viewer-transition-easing</code> and
        <code>--image-viewer-fade-duration</code>. With reduced motion it only
        fades.
      </p>
      <p>
        With <code>zoom-engine="openseadragon"</code>, an image with an IIIF
        address (<code>iiifInfoUrl</code>, or a <code>screenSizeUrl</code> that
        is an IIIF image URL) gets a zoom button. Pressing it loads
        OpenSeadragon, the only time it is downloaded, and zooms into it. The
        slide stays up until the zoom leaves fit, and the zoomed picture matches
        it exactly. Tiles are asked for only once the zoom is past what the
        screen-size copy shows sharply. The viewer carries on as before if deep
        zoom can't open. <code>zoom-start="open"</code> starts it once the image
        has loaded, so pinch, ctrl/cmd + wheel, double click or tap and the
        button all work at once. <code>zoom-scope="large"</code> limits that to
        images over <code>largeImageBytes</code>.
        <code>deep-zoom-image-loader-limit</code>,
        <code>deep-zoom-max-image-cache-count</code>,
        <code>deep-zoom-max-zoom-pixel-ratio</code>,
        <code>deep-zoom-tiles-after-zoom</code> and
        <code>deep-zoom-timeout-ms</code> tune it.
      </p>
      <p>
        Size it with ordinary CSS —
        <code>ia-image-viewer { height: 400px }</code>. It fills the box it is
        given, so there is no height custom property to set.
      </p>
    </div>`;
  }

  private get settingsTemplate() {
    return html`
      <div slot="settings">
        <table>
          ${this.toggleRow('Include a broken image', 'includeBroken')}
          ${this.toggleRow('Single image (no controls)', 'singleImage')}
          <tr>
            <td><label for="zoom-scope">Zoom scope</label></td>
            <td>
              <select
                id="zoom-scope"
                @change=${(e: Event) => {
                  this.zoomScope = (e.target as HTMLSelectElement).value as
                    | 'all'
                    | 'large';
                }}
              >
                <option value="all">All images</option>
                <option value="large">Large images only</option>
              </select>
            </td>
          </tr>
          <tr>
            <td><label for="zoom-start">Zoom starts</label></td>
            <td>
              <select
                id="zoom-start"
                @change=${(e: Event) => {
                  this.zoomStart = (e.target as HTMLSelectElement).value as
                    | 'zoom'
                    | 'open';
                }}
              >
                <option value="zoom">On the first press of zoom</option>
                <option value="open">When the image has loaded</option>
              </select>
            </td>
          </tr>
          ${this.numberRow('Tiles after zoom (x fit)', 'tilesAfterZoom', 0.25)}
          ${this.numberRow('Parallel tile requests', 'imageLoaderLimit', 1)}
          ${this.numberRow('Tile cache size', 'maxImageCacheCount', 10)}
          ${this.numberRow('Max zoom (pixel ratio)', 'maxZoomPixelRatio', 0.5)}
          <tr>
            <td><label for="large-image-bytes">Large image bytes</label></td>
            <td>
              <input
                id="large-image-bytes"
                type="number"
                min="0"
                step="100000"
                placeholder=${LARGE_IMAGE_BYTES}
                @change=${this.onLargeImageBytesChange}
              />
            </td>
          </tr>
        </table>
        <p class="hint">
          Set it to 1000000 with the archive.org images on to see the large
          image note on the 1.7 MB scan.
        </p>
        <p class="hint">
          Arrow keys navigate, and so does a horizontal trackpad swipe. Narrow
          the demo below 890px to move the buttons under the image. Turn on
          Reduce Motion in your OS to see navigation land without animating.
        </p>
      </div>
    `;
  }

  render() {
    return html`
      <story-template
        elementTag="ia-image-viewer"
        elementClassName="IAImageViewer"
        .styleInputData=${this.styleInputData}
      >
        <div slot="demo">
          <div class="image-choice">
            <label>
              <input
                type="checkbox"
                .checked=${this.realImages}
                @change=${() => this.toggle('realImages')}
              />
              Large and small images (from archive.org)
            </label>
            <p class="hint">
              To watch the large one draw in while it downloads, first disable
              the cache in DevTools and throttle the network to 3G.
            </p>
          </div>
          <div class="image-choice">
            <label>
              <input
                type="checkbox"
                .checked=${this.slideImages}
                @change=${() => this.toggle('slideImages')}
              />
              Large slides: 78 MB PNGs, IIIF (slow server)
            </label>
            <label>
              <input
                type="checkbox"
                .checked=${this.deepZoom}
                @change=${() => this.toggle('deepZoom')}
              />
              Zoom engine: OpenSeadragon (unchecked is the viewer's own)
            </label>
          </div>
          ${this.viewChoiceTemplate}
          <div
            class=${this.views.length || this.item
              ? 'stage stage-tall'
              : 'stage'}
          >
            <ia-image-viewer
              .zoomEngine=${this.deepZoom ? 'openseadragon' : 'default'}
              .zoomScope=${this.zoomScope}
              .zoomStart=${this.zoomStart}
              .deepZoomTilesAfterZoom=${this.tilesAfterZoom}
              .deepZoomImageLoaderLimit=${this.imageLoaderLimit}
              .deepZoomMaxImageCacheCount=${this.maxImageCacheCount}
              .deepZoomMaxZoomPixelRatio=${this.maxZoomPixelRatio}
              .views=${this.views}
              .view=${this.startView}
              .thumbnailMaxScale=${this.thumbnailMaxScale}
              ?title-toggle=${this.titleToggle}
              .showTitles=${this.showTitles}
              @titlesChanged=${this.onTitlesChanged}
              ?no-stored-settings=${!this.rememberView}
              .images=${this.images}
              .largeImageBytes=${this.largeImageBytes}
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          ${this.sizeNote
            ? html`<p class="size-note">${this.sizeNote}</p>`
            : nothing}
          <p class="event-log">${this.lastEvent || 'No events yet.'}</p>
        </div>

        ${this.settingsTemplate} ${this.usageNotesTemplate}
      </story-template>
    `;
  }

  static get styles(): CSSResultGroup {
    return css`
      /* The viewer fills whatever box it's given, so the demo gives it one. */
      .stage {
        background: #222;
        height: 400px;
      }

      /* Room for a few rows of thumbnails, on black as on archive.org. */
      .stage-tall {
        background: #000;
        height: min(600px, 75vh);
      }

      .image-choice label,
      .image-choice span {
        margin-inline-end: 1.2rem;
      }

      /* 14px, the same as the settings table and the viewer's counter. */
      .image-choice {
        margin: 0 0 0.8rem;
        font-size: 0.875rem;
      }

      .image-choice .hint {
        margin: 0.4rem 0 0;
        font-size: inherit;
      }

      .size-note {
        margin: 0.8rem 0 0;
        font-size: 0.875rem;
      }

      .event-log {
        margin: 0.8rem 0 0;
        font-family: monospace;
        font-size: 1.2rem;
      }

      .hint {
        font-size: 1.2rem;
      }

      td {
        padding-right: 1rem;
      }
    `;
  }
}
