import {
  css,
  type CSSResultGroup,
  html,
  LitElement,
  nothing,
  type PropertyValues,
  type TemplateResult,
} from 'lit';
import { property, state } from 'lit/decorators.js';

import { customElement } from '@src/utils/custom-element';

/**
 * The thumbnail of the image being scrubbed past, filling the image area.
 *
 * Asks for one thumbnail at a time: while one is on its way, only the latest
 * wanted is remembered, so a fast drag doesn't ask for every image it crosses.
 */
@customElement('ia-imgview-scrub-preview')
export class IAImageViewerScrubPreview extends LitElement {
  /** The thumbnail wanted. Unset leaves the area blank. */
  @property({ type: String }) src?: string;

  /** The thumbnail asked for. */
  @state() private shown?: string;

  private waiting = false;

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('src') && !this.waiting) this.show();
  }

  private show(): void {
    if (this.shown === this.src) return;
    this.shown = this.src;
    this.waiting = !!this.src;
  }

  private onSettled(): void {
    this.waiting = false;
    this.show();
  }

  render(): TemplateResult | typeof nothing {
    if (!this.shown) return nothing;
    return html`<img
      src=${this.shown}
      alt=""
      draggable="false"
      @load=${this.onSettled}
      @error=${this.onSettled}
    />`;
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        display: block;
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-imgview-scrub-preview': IAImageViewerScrubPreview;
  }
}
