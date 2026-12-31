import {
  css,
  type CSSResultGroup,
  html,
  LitElement,
  nothing,
  type TemplateResult,
} from 'lit';
import { property } from 'lit/decorators.js';
import { localized, msg } from '@lit/localize';

import filmstripIcon from '@src/icons/filmstrip';
import singleImageIcon from '@src/icons/single-image';
import thumbnailsIcon from '@src/icons/thumbnails';
import titlesIcon from '@src/icons/titles';
import themeStyles from '@src/themes/theme-styles';
import { customElement } from '@src/utils/custom-element';
import {
  type ImageViewerView,
  type TileRange,
  TILE_SIZE_STEP,
} from './gallery';

/** Keys a radio group or a slider handles itself. */
const OWN_KEYS = [
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
  'PageUp',
  'PageDown',
];

/**
 * The image viewer's view switcher, titles toggle and tile size slider.
 *
 * The switcher is a radio group: one tab stop, and the arrow keys move and
 * pick.
 *
 * @fires viewSelected - A view was picked. The detail is
 *   `{ view, byPointer }`. `byPointer` is also true for Enter and Space.
 * @fires tileSizeInput - The slider moved. The detail is `{ size }`.
 * @fires titlesToggled - The titles toggle was pressed.
 */
@customElement('ia-imgview-view-controls')
@localized()
export class IAImageViewerViewControls extends LitElement {
  @property({ type: Array }) views: ImageViewerView[] = [];

  @property({ type: String }) view: ImageViewerView = 'single';

  /** Offers the button that turns titles on and off. */
  @property({ type: Boolean }) titleToggle = false;

  @property({ type: Boolean }) showTitles = false;

  /** Set while there are thumbnails to size. */
  @property({ attribute: false }) tileRange?: TileRange;

  /** Focuses the selected view's button. */
  async focusSelected(): Promise<void> {
    await this.updateComplete;
    this.shadowRoot
      ?.querySelector<HTMLElement>('[aria-checked="true"]')
      ?.focus();
  }

  render(): TemplateResult {
    return html`
      ${this.views.length > 1 ? this.switcherTemplate : nothing}
      ${this.titleToggle ? this.titleToggleTemplate : nothing}
      ${this.sliderTemplate}
    `;
  }

  private labelFor(view: ImageViewerView): string {
    if (view === 'grid') return msg('Grid');
    if (view === 'filmstrip') return msg('Filmstrip');
    return msg('Single image');
  }

  private get switcherTemplate(): TemplateResult {
    const icons = {
      single: singleImageIcon,
      filmstrip: filmstripIcon,
      grid: thumbnailsIcon,
    };
    return html`<div
      class="switcher"
      role="radiogroup"
      aria-label=${msg('View')}
      @keydown=${this.onSwitcherKeydown}
    >
      ${this.views.map(
        view =>
          html`<button
            type="button"
            role="radio"
            data-view=${view}
            aria-checked=${view === this.view ? 'true' : 'false'}
            tabindex=${view === this.view ? 0 : -1}
            aria-label=${this.labelFor(view)}
            title=${this.labelFor(view)}
            @click=${() => this.select(view, true)}
          >
            ${icons[view]}
          </button>`,
      )}
    </div>`;
  }

  private get titleToggleTemplate(): TemplateResult {
    return html`<button
      type="button"
      class="titles"
      aria-pressed=${this.showTitles ? 'true' : 'false'}
      aria-label=${msg('Show titles')}
      title=${msg('Show titles')}
      @click=${() => this.dispatchEvent(new CustomEvent('titlesToggled'))}
    >
      ${titlesIcon}
    </button>`;
  }

  private get sliderTemplate(): TemplateResult | typeof nothing {
    const range = this.tileRange;
    if (this.view === 'single' || !range || range.max <= range.min) {
      return nothing;
    }
    return html`<input
      type="range"
      class="size"
      aria-label=${msg('Thumbnail size')}
      title=${msg('Thumbnail size')}
      min=${range.min}
      max=${range.max}
      step=${TILE_SIZE_STEP}
      .value=${String(range.size)}
      @input=${this.onSize}
      @keydown=${this.onSizeKeydown}
    />`;
  }

  private select(view: ImageViewerView, byPointer: boolean): void {
    this.dispatchEvent(
      new CustomEvent('viewSelected', { detail: { view, byPointer } }),
    );
  }

  private onSwitcherKeydown(e: KeyboardEvent): void {
    // Alt and Cmd arrows are the browser's.
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!OWN_KEYS.includes(e.key)) return;
    // The viewer listens for arrows on the document, and would move too.
    e.preventDefault();
    e.stopPropagation();
    const forward = getComputedStyle(this).direction === 'rtl' ? -1 : 1;
    const steps: Record<string, number> = {
      ArrowRight: forward,
      ArrowLeft: -forward,
      ArrowDown: 1,
      ArrowUp: -1,
    };
    const count = this.views.length;
    let next = this.views.indexOf(this.view) + (steps[e.key] ?? 0);
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = count - 1;
    const view = this.views[(next + count) % count];
    this.shadowRoot
      ?.querySelector<HTMLElement>(`[data-view="${view}"]`)
      ?.focus();
    this.select(view, false);
  }

  /** The slider keeps its own keys, without the viewer moving as well. */
  private onSizeKeydown(e: KeyboardEvent): void {
    if (OWN_KEYS.includes(e.key)) e.stopPropagation();
  }

  private onSize(e: Event): void {
    const size = Number((e.target as HTMLInputElement).value);
    this.dispatchEvent(new CustomEvent('tileSizeInput', { detail: { size } }));
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          /* Lets the switcher and slider wrap on their own around the counter. */
          display: contents;
          color: var(--image-viewer-text-color, var(--true-white));
        }

        .switcher {
          display: flex;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 4px;
        }

        button {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          background: transparent;
          color: inherit;
          border: none;
          border-radius: 3px;
          cursor: pointer;
          font-size: 20px;
          opacity: 0.6;
        }

        button:hover {
          opacity: 1;
        }

        .titles {
          border: 1px solid rgba(255, 255, 255, 0.25);
        }

        button[aria-pressed='true'],
        button[aria-checked='true'] {
          opacity: 1;
          background: rgba(255, 255, 255, 0.22);
        }

        button:focus-visible,
        .size:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: -2px;
        }

        .size {
          width: var(--image-viewer-size-slider-width, 120px);
          /* Tall enough to take hold of with a finger. */
          height: 40px;
          margin: 0;
          appearance: none;
          background: transparent;
          /* The thumb is drawn in currentColor, which inputs don't inherit. */
          color: inherit;
          cursor: pointer;
        }

        /* Each engine's parts need a rule of their own. */
        .size::-webkit-slider-runnable-track {
          height: 4px;
          border-radius: 2px;
          background: rgba(255, 255, 255, 0.35);
        }

        .size::-moz-range-track {
          height: 4px;
          border-radius: 2px;
          background: rgba(255, 255, 255, 0.35);
        }

        .size::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          margin-top: -7px;
          border: none;
          border-radius: 50%;
          background: currentColor;
        }

        .size::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border: none;
          border-radius: 50%;
          background: currentColor;
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-imgview-view-controls': IAImageViewerViewControls;
  }
}
