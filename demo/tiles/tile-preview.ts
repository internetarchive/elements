import { css, html, LitElement, type CSSResultGroup } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import themeStyles from '@src/themes/theme-styles';

import type { TileExample } from './tile-examples';

/** How far off screen a preview is still kept mounted. */
const MOUNT_MARGIN = '300px';

/** The width an example is laid out at when it doesn't ask for one. */
export const DEFAULT_STAGE_WIDTH = 320;

/** Clear space kept around a scaled example. */
const STAGE_PADDING = 12;

/**
 * A tile's picture of an element: the real thing, laid out at its natural
 * width and scaled down to fit. It's only in the page while the tile is near
 * the screen, and it's inert, so it can't take focus or clicks from the tile.
 */
@customElement('demo-tile-preview')
export class DemoTilePreview extends LitElement {
  @property({ type: String }) tag = '';

  /** What to show. With none, the preview is just the tag. */
  @property({ attribute: false }) example?: TileExample;

  @state() private _near = false;

  @state() private _loaded = false;

  @state() private _failed = false;

  @query('.stage') private _stage?: HTMLElement;

  private _intersection?: IntersectionObserver;

  private _resize?: ResizeObserver;

  private _observedStage?: Element;

  private _loading = false;

  connectedCallback() {
    super.connectedCallback();
    this.inert = true;
    this.setAttribute('aria-hidden', 'true');
    this._intersection = new IntersectionObserver(
      entries => {
        this._near = entries[entries.length - 1].isIntersecting;
      },
      { rootMargin: MOUNT_MARGIN },
    );
    this._intersection.observe(this);
    this._resize = new ResizeObserver(() => this._fit());
    this._resize.observe(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._intersection?.disconnect();
    this._resize?.disconnect();
    this._observedStage = undefined;
    this._near = false;
  }

  willUpdate() {
    if (this._near && !this._loaded && !this._loading) void this._load();
  }

  private async _load() {
    const load = this.example?.load;
    if (!load) {
      this._loaded = true;
      return;
    }
    this._loading = true;
    try {
      await load();
      this._loaded = true;
    } catch (err) {
      console.error(`Could not load the preview for <${this.tag}>`, err);
      this._failed = true;
    }
    this._loading = false;
  }

  updated() {
    const stage = this._stage;
    if (stage) stage.style.width = `${stage.dataset.width}px`;
    if (stage === this._observedStage) return;
    if (this._observedStage) this._resize?.unobserve(this._observedStage);
    this._observedStage = stage;
    if (stage) this._resize?.observe(stage);
  }

  /**
   * Scales the stage to fit the preview, never up. Set through the CSSOM,
   * which a strict Content-Security-Policy allows.
   */
  private _fit() {
    const stage = this._stage;
    if (!stage) return;
    const width = stage.offsetWidth;
    const height = stage.offsetHeight;
    if (!width || !height) return;
    const crop = this.example?.crop;
    if (crop) {
      // The part around `x`, or from the left edge, at a size that reads. One
      // too tall to show whole is shown from its top.
      const left = crop.x === undefined ? 0 : this.clientWidth / 2;
      const fits = height * crop.zoom <= this.clientHeight;
      stage.style.left = `${left}px`;
      stage.style.top = fits ? '50%' : '0';
      stage.style.transformOrigin = '0 0';
      stage.style.transform = `scale(${crop.zoom}) translate(${-(crop.x ?? 0)}px, ${fits ? '-50%' : '0px'})`;
      stage.classList.add('fitted');
      return;
    }
    const scale = Math.min(
      1,
      (this.clientWidth - STAGE_PADDING * 2) / width,
      (this.clientHeight - STAGE_PADDING * 2) / height,
    );
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
    stage.classList.add('fitted');
  }

  render() {
    if (this._failed || (this._loaded && !this.example)) {
      return html`<code class="fallback">&lt;${this.tag}&gt;</code>`;
    }
    if (!this._near || !this._loaded || !this.example) return html``;
    const width = this.example.width ?? DEFAULT_STAGE_WIDTH;
    return html`
      <div class="stage" data-width=${width}>${this.example.render()}</div>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          display: block;
          position: relative;
          overflow: hidden;
          contain: strict;
          text-align: left;
          font-size: 14px;
          line-height: 1.4;
          color: #2c2c2c;
        }

        .stage {
          position: absolute;
          top: 50%;
          left: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          visibility: hidden;
        }

        .stage.fitted {
          visibility: visible;
        }

        .stage > * {
          max-width: 100%;
        }

        .fill {
          align-self: stretch;
        }

        .row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 12px;
        }

        pre {
          margin: 0;
          font:
            13px/1.7 ui-monospace,
            SFMono-Regular,
            Menlo,
            Consolas,
            monospace;
          white-space: pre;
          color: #24344a;
        }

        .muted {
          color: #6b6b6b;
        }

        .fallback {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          font-size: 13px;
          color: #5c6675;
        }
      `,
    ];
  }
}
