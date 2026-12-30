import { css, html, LitElement, nothing, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { downloadUrl } from '@src/utils/download-url/download-url';

import './ia-image-viewer';
import { type ImageViewerImage, LARGE_IMAGE_BYTES } from './models';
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
    url: downloadUrl('mma_tile_447373', '447373.jpg'),
    thumbnail: downloadUrl('mma_tile_447373', '__ia_thumb.jpg'),
  },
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
  };

  private get images(): ImageViewerImage[] {
    const sets = IAImageViewerStory.IMAGE_SETS;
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
          label: 'Progress bar height',
          cssVariable: '--image-viewer-progress-height',
          defaultValue: 3,
          inputType: 'range',
          min: 1,
          max: 12,
          unit: 'px',
        },
        {
          label: 'Progress color',
          cssVariable: '--image-viewer-progress-color',
          defaultValue: 'rgba(255, 255, 255, 0.8)',
          inputType: 'text',
        },
        {
          label: 'Progress track color',
          cssVariable: '--image-viewer-progress-track-color',
          defaultValue: 'rgba(0, 0, 0, 0.5)',
          inputType: 'text',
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

  private toggle(key: 'includeBroken' | 'singleImage' | 'realImages'): void {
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

  private onLargeImageBytesChange(e: Event): void {
    const { value } = e.target as HTMLInputElement;
    this.largeImageBytes = value ? Number(value) : LARGE_IMAGE_BYTES;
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
          <div class="stage">
            <ia-image-viewer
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

        <div slot="settings">
          <table>
            ${this.toggleRow('Include a broken image', 'includeBroken')}
            ${this.toggleRow('Single image (no controls)', 'singleImage')}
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
            image note and the progress bar on the 1.7 MB scan. Throttle the
            network to watch the bar fill.
          </p>
          <p class="hint">
            Arrow keys navigate, and so does a horizontal trackpad swipe. Narrow
            the demo below 890px to move the buttons under the image. Turn on
            Reduce Motion in your OS to see navigation land without animating.
          </p>
        </div>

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
            That file also shows a progress bar if it takes more than half a
            second. It shows a real percent when the server or
            <code>fileSize</code> says how big the file is. If the file can't be
            fetched (no CORS, sign-in needed), it loads in a plain image with a
            moving bar. Phones and tablets always do that, with no percent, to
            save memory.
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
