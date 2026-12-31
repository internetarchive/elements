import { css, html, LitElement, nothing, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { downloadUrl } from '@src/utils/download-url/download-url';

import './ia-image-viewer';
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

  private get images(): ImageViewerImage[] {
    const sets = IAImageViewerStory.IMAGE_SETS;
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
          <div class="stage">
            <ia-image-viewer
              .zoomEngine=${this.deepZoom ? 'openseadragon' : 'default'}
              .zoomScope=${this.zoomScope}
              .zoomStart=${this.zoomStart}
              .deepZoomTilesAfterZoom=${this.tilesAfterZoom}
              .deepZoomImageLoaderLimit=${this.imageLoaderLimit}
              .deepZoomMaxImageCacheCount=${this.maxImageCacheCount}
              .deepZoomMaxZoomPixelRatio=${this.maxZoomPixelRatio}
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

        ${this.settingsTemplate}

        <div slot="usage-notes">
          <p>
            The viewer takes a plain list of
            <code>{ name, url, title?, thumbnail?, fileSize? }</code> and knows
            nothing about where the images came from. It reports the image it
            lands on through <code>imageChanged</code>, so a host can mirror
            that into its own URL or analytics.
          </p>
          <p>
            Clicking an image opens it in a new tab.
            <code>imageActivated</code> is cancelable, so a host that wants a
            lightbox instead can call <code>preventDefault()</code> on it.
          </p>
          <p>
            A file bigger than <code>largeImageBytes</code> (10 MB unless you
            set it) is only downloaded while it's on screen, with a note saying
            it may take a while. The neighbors' thumbnails are always preloaded.
          </p>
          <p>
            A large image can also carry a <code>screenSizeUrl</code>, a copy
            sized for the screen. The viewer shows that and leaves the file at
            <code>url</code> for the link to open. It falls back to
            <code>url</code> if the copy fails or takes longer than
            <code>screenSizeTimeoutMs</code>, preloads
            <code>screenSizePreloadCount</code> copies on each side one at a
            time, and fires <code>screenSizeRequestEnded</code> for each
            request.
          </p>
          <p>
            With <code>zoom-engine="openseadragon"</code>, an image with an IIIF
            address (<code>iiifInfoUrl</code>, or a
            <code>screenSizeUrl</code> that is an IIIF image URL) gets a zoom
            button. Pressing it loads OpenSeadragon, the only time it is
            downloaded, and zooms into it. The slide stays up until the zoom
            leaves fit, and the zoomed picture matches it exactly. Tiles are
            asked for only once the zoom is past what the screen-size copy shows
            sharply. The viewer carries on as before if deep zoom can't open.
            <code>zoom-start="open"</code> starts it once the image has loaded,
            so pinch, ctrl/cmd + wheel, double click or tap and the button all
            work at once. <code>zoom-scope="large"</code> limits that to images
            over <code>largeImageBytes</code>.
            <code>deep-zoom-image-loader-limit</code>,
            <code>deep-zoom-max-image-cache-count</code>,
            <code>deep-zoom-max-zoom-pixel-ratio</code>,
            <code>deep-zoom-tiles-after-zoom</code> and
            <code>deep-zoom-timeout-ms</code> tune it.
          </p>
          <p>
            Size it with ordinary CSS —
            <code>ia-image-viewer { height: 400px }</code>. It fills the box it
            is given, so there is no height custom property to set.
          </p>
        </div>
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
