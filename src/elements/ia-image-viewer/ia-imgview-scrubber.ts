import {
  css,
  type CSSResultGroup,
  html,
  LitElement,
  type PropertyValues,
  type TemplateResult,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import { localized, msg, str } from '@lit/localize';

import themeStyles from '@src/themes/theme-styles';
import { customElement } from '@src/utils/custom-element';
import { sampleIndices } from './fluid';
import type { ImageViewerImage } from './models';

/** How long the scrubber rests before the image it's on is shown in full. */
export const SCRUB_SETTLE_MS = 300;

/** The default width of one thumbnail along the scrubber, in pixels. */
export const SCRUB_CELL_WIDTH = 32;

/** How many Page Up or Page Down presses cross the whole set. */
const PAGES_PER_SET = 10;

/** What `scrubInput` and `scrubChange` carry. */
export type ScrubDetail = { index: number };

/**
 * A strip of small thumbnails to drag along, as a slider over the whole set.
 *
 * Only as many thumbnails as fit are shown, spread across the set, so a long
 * set asks for no more of them than a short one.
 *
 * @fires scrubInput - The scrubber moved to another image.
 * @fires scrubChange - The scrubber came to rest: let go of, or held still for
 *   `settleMs`.
 */
@customElement('ia-imgview-scrubber')
@localized()
export class IAImageViewerScrubber extends LitElement {
  @property({ type: Array }) images: ImageViewerImage[] = [];

  /** The image the viewer is on. */
  @property({ type: Number }) value = 0;

  @property({ type: Number }) settleMs = SCRUB_SETTLE_MS;

  /** Where the scrubber is while in use, ahead of `value`. */
  @state() private position?: number;

  @state() private width = 0;

  @state() private cellWidth = SCRUB_CELL_WIDTH;

  @query('.track') private track?: HTMLElement;

  /** The pointer dragging along the track. */
  private pointer?: number;

  private settleTimer?: ReturnType<typeof setTimeout>;

  private resizeObserver = new ResizeObserver(() => this.measure());

  connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver.disconnect();
    clearTimeout(this.settleTimer);
    this.pointer = undefined;
    this.position = undefined;
  }

  private measure(): void {
    this.width = this.track?.clientWidth ?? 0;
    const wanted = parseFloat(
      getComputedStyle(this).getPropertyValue(
        '--image-viewer-scrubber-cell-width',
      ),
    );
    this.cellWidth = wanted > 0 ? wanted : SCRUB_CELL_WIDTH;
  }

  protected willUpdate(changed: PropertyValues): void {
    // The viewer moving by some other route ends a rest that's still pending.
    if (changed.has('value') && this.pointer === undefined) {
      this.position = undefined;
      clearTimeout(this.settleTimer);
    }
  }

  /** Drops a scrub that something else has overtaken. */
  stop(): void {
    clearTimeout(this.settleTimer);
    this.position = undefined;
  }

  private get index(): number {
    // A shorter set can arrive while the scrubber is in use.
    const last = this.images.length - 1;
    return Math.min(this.position ?? this.value, last);
  }

  private moveTo(index: number): void {
    const next = Math.max(0, Math.min(this.images.length - 1, index));
    if (next === this.index) return;
    this.position = next;
    this.report('scrubInput', next);
    clearTimeout(this.settleTimer);
    this.settleTimer = setTimeout(() => this.settle(), this.settleMs);
  }

  private settle(): void {
    clearTimeout(this.settleTimer);
    if (this.position === undefined) return;
    this.report('scrubChange', this.index);
  }

  private report(name: 'scrubInput' | 'scrubChange', index: number): void {
    this.dispatchEvent(
      new CustomEvent<ScrubDetail>(name, { detail: { index } }),
    );
  }

  private get rtl(): boolean {
    return getComputedStyle(this).direction === 'rtl';
  }

  private indexAt(clientX: number): number {
    const box = this.track?.getBoundingClientRect();
    if (!box?.width) return this.index;
    const along = (clientX - box.left) / box.width;
    const fraction = this.rtl ? 1 - along : along;
    return Math.floor(fraction * this.images.length);
  }

  private onPointerDown(e: PointerEvent): void {
    if (e.button !== 0 || this.pointer !== undefined) return;
    e.preventDefault();
    this.pointer = e.pointerId;
    try {
      this.track?.setPointerCapture(e.pointerId);
    } catch {
      // A pointer that has already gone can't be captured.
    }
    this.track?.focus({ preventScroll: true });
    this.moveTo(this.indexAt(e.clientX));
  }

  private onPointerMove(e: PointerEvent): void {
    if (e.pointerId !== this.pointer) return;
    this.moveTo(this.indexAt(e.clientX));
  }

  private onPointerEnd(e: PointerEvent): void {
    if (e.pointerId !== this.pointer) return;
    this.pointer = undefined;
    this.settle();
  }

  private stepFor(key: string): number | undefined {
    const forward = this.rtl ? -1 : 1;
    const count = this.images.length;
    const page = Math.max(1, Math.round(count / PAGES_PER_SET));
    const steps: Record<string, number> = {
      ArrowRight: forward,
      ArrowLeft: -forward,
      ArrowUp: 1,
      ArrowDown: -1,
      PageUp: page,
      PageDown: -page,
      Home: -count,
      End: count,
    };
    return steps[key];
  }

  private onKeydown(e: KeyboardEvent): void {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const step = this.stepFor(e.key);
    if (step === undefined) return;
    // The viewer listens for arrows on the document, and would move too.
    e.preventDefault();
    e.stopPropagation();
    this.moveTo(this.index + step);
  }

  render(): TemplateResult {
    const count = this.images.length;
    const index = this.index;
    const image = this.images[index];
    const position = msg(str`Image ${index + 1} of ${count}`);
    const label = image?.title ?? image?.name;
    const at = count > 1 ? index / (count - 1) : 0;

    return html`<div
      class="track"
      role="slider"
      tabindex="0"
      aria-label=${msg('Scrub through images')}
      aria-valuemin="1"
      aria-valuemax=${count}
      aria-valuenow=${index + 1}
      aria-valuetext=${label ? `${position}: ${label}` : position}
      @pointerdown=${this.onPointerDown}
      @pointermove=${this.onPointerMove}
      @pointerup=${this.onPointerEnd}
      @pointercancel=${this.onPointerEnd}
      @lostpointercapture=${this.onPointerEnd}
      @keydown=${this.onKeydown}
    >
      <div class="cells" aria-hidden="true">
        ${sampleIndices(count, this.width / this.cellWidth).map(i => {
          const thumbnail = this.images[i].thumbnail;
          return html`<span class="cell">
            ${thumbnail
              ? html`<img src=${thumbnail} alt="" draggable="false" />`
              : ''}
          </span>`;
        })}
      </div>
      <div
        class="marker-rail"
        aria-hidden="true"
        style=${styleMap({
          transform: `translateX(${(this.rtl ? -at : at) * 100}%)`,
        })}
      >
        <div class="marker"></div>
      </div>
    </div>`;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --marker-width--: var(--image-viewer-scrubber-marker-width, 6px);

          display: block;
          height: var(--image-viewer-scrubber-height, 44px);
        }

        .track {
          position: relative;
          height: 100%;
          /* The marker's rail moves past the end, which mustn't widen the page. */
          overflow: hidden;
          cursor: pointer;
          /* Dragging along it is never a scroll. */
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .track:focus-visible {
          outline: 2px solid var(--link-color);
          outline-offset: 2px;
        }

        .cells {
          display: flex;
          height: 100%;
          overflow: hidden;
          border-radius: 2px;
          opacity: 0.6;
        }

        .cell {
          flex: 1 1 0;
          min-width: 0;
          background: rgba(255, 255, 255, 0.08);
        }

        .cell img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }

        /* As wide as the track less the marker, so a percentage spans it. */
        .marker-rail {
          position: absolute;
          top: 0;
          bottom: 0;
          inset-inline-start: 0;
          width: calc(100% - var(--marker-width--));
          pointer-events: none;
        }

        .marker {
          width: var(--marker-width--);
          height: 100%;
          border-radius: 2px;
          background: var(--image-viewer-tile-marker-color, var(--true-white));
          box-shadow: 0 0 4px rgba(0, 0, 0, 0.8);
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-imgview-scrubber': IAImageViewerScrubber;
  }
}
