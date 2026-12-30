import {
  css,
  type CSSResultGroup,
  html,
  LitElement,
  type TemplateResult,
} from 'lit';
import { property } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { localized, msg } from '@lit/localize';

import thumbnailsIcon from '@src/icons/thumbnails';
import themeStyles from '@src/themes/theme-styles';

/**
 * The image viewer's previous / next buttons and the "n / total" counter.
 *
 * Past the wide breakpoint the buttons position themselves over the image
 * area, which lives in the viewer's shadow root. That works because an
 * absolutely positioned element finds its containing block through the flat
 * tree, so the viewer's frame is still the reference as long as this host
 * stays unpositioned. The breakpoint itself queries this host's own
 * (unnamed) container from `.controls`, a genuine descendant inside this
 * element's own shadow root, rather than a named container on the
 * `ia-image-viewer` ancestor — Safari doesn't reliably resolve a named
 * container query across a shadow-tree boundary, so querying across from
 * here left the wide layout permanently off in Safari. `:host` stays full
 * width the whole time; once the buttons come out of flow, `.controls` only
 * has the counter left to lay out, so switching its `justify-content` to
 * `center` puts the counter in the middle of the image without needing
 * anything to shrink-wrap.
 */
@customElement('ia-imgview-controls')
@localized()
export class IAImageViewerControls extends LitElement {
  /** Zero-based index of the image being shown, for the counter. */
  @property({ type: Number }) currentIndex = 0;

  @property({ type: Number }) totalImages = 0;

  /** Adds the button that opens the thumbnail grid, next to the counter. */
  @property({ type: Boolean }) hasGalleryButton = false;

  /** While the grid is open there is nothing to step through. */
  @property({ type: Boolean }) galleryOpen = false;

  async focusGalleryButton(): Promise<void> {
    await this.updateComplete;
    this.shadowRoot?.querySelector<HTMLElement>('.gallery-btn')?.focus();
  }

  render(): TemplateResult {
    return html`
      <div class="controls">
        <button
          class="nav-btn prev"
          aria-label=${msg('Previous image')}
          ?hidden=${this.galleryOpen}
          @click=${this.onPrevious}
        >
          &#8249;
        </button>
        ${this.hasGalleryButton
          ? html`<div class="middle">
              ${this.counterTemplate} ${this.galleryButtonTemplate}
            </div>`
          : this.counterTemplate}
        <button
          class="nav-btn next"
          aria-label=${msg('Next image')}
          ?hidden=${this.galleryOpen}
          @click=${this.onNext}
        >
          &#8250;
        </button>
      </div>
    `;
  }

  private get counterTemplate(): TemplateResult {
    return html`<div class="counter">
      ${this.currentIndex + 1} / ${this.totalImages}
    </div>`;
  }

  private get galleryButtonTemplate(): TemplateResult {
    return html`<button
      type="button"
      class="gallery-btn"
      aria-label=${this.galleryOpen
        ? msg('Close thumbnails')
        : msg('Show all images')}
      title=${this.galleryOpen
        ? msg('Close thumbnails')
        : msg('Show all images')}
      aria-expanded=${this.galleryOpen ? 'true' : 'false'}
      @click=${this.onToggleGallery}
    >
      ${thumbnailsIcon}
    </button>`;
  }

  private onToggleGallery(): void {
    this.dispatchEvent(new CustomEvent('toggleGallery'));
  }

  private onPrevious(): void {
    this.dispatchEvent(new CustomEvent('showPrevious'));
  }

  private onNext(): void {
    this.dispatchEvent(new CustomEvent('showNext'));
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --imgview-controls-text-color--: var(
            --image-viewer-text-color,
            var(--true-white)
          );

          display: block;
          width: 100%;
          container-type: inline-size;
        }

        .controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin-top: 0.8rem;
        }

        .nav-btn {
          width: 40px;
          background: transparent;
          color: var(--imgview-controls-text-color--);
          border: none;
          cursor: pointer;
          font-size: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.5;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
          transition: opacity 0.15s;
        }

        .nav-btn:hover {
          opacity: 1;
        }

        .nav-btn:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: -2px;
        }

        .middle {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-inline: auto;
        }

        .nav-btn[hidden] {
          display: none;
        }

        .gallery-btn {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          color: var(--imgview-controls-text-color--);
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 20px;
          opacity: 0.7;
        }

        .gallery-btn:hover,
        .gallery-btn[aria-expanded='true'] {
          opacity: 1;
        }

        .gallery-btn[aria-expanded='true'] {
          background: rgba(255, 255, 255, 0.15);
        }

        .gallery-btn:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: -2px;
        }

        .counter {
          color: var(--imgview-controls-text-color--);
          font-size: 14px;
          font-weight: 200;
          letter-spacing: 0.05em;
        }

        @media (prefers-reduced-motion: reduce) {
          .nav-btn {
            transition: none;
          }
        }

        @container (min-width: 890px) {
          .controls {
            justify-content: center;
            margin-top: 0;
          }

          .nav-btn {
            position: absolute;
            top: 0;
            bottom: var(--imgview-controls-bottom-inset, 0);
            width: 60px;
            font-size: 60px;
            z-index: 1;
          }

          .prev {
            left: 0;
          }

          .next {
            right: 0;
          }

          .counter,
          .middle {
            margin-top: 0.8rem;
          }

          .middle .counter {
            margin-top: 0;
          }
        }
      `,
    ];
  }
}
