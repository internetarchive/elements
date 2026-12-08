import type { TemplateResult } from 'lit';
import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';
import audioIcon from '@src/icons/audio';

@customElement('ia-music-image-placeholder')
@localized()
export class IAMusicImagePlaceholder extends LitElement {
  @property({ type: String, reflect: true, attribute: true }) iaIdentifier = '';

  @property({ type: String, reflect: true }) gradType = '';

  updated(changedProperties: Map<string, unknown>): void {
    if (changedProperties.has('iaIdentifier')) {
      this.setGradType();
    }
  }

  private hashStrToInt(str: string): number {
    return str
      .split('')
      .reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
  }

  setGradType(): void {
    let gradient = 0;
    if (!this.iaIdentifier) {
      this.gradType = 'grad0';
    } else {
      gradient = this.hashStrToInt(this.iaIdentifier) % 6; // returns 0-5
      this.gradType = `grad${gradient}`;
    }
    this.dispatchEvent(
      new CustomEvent('iaMusicNoImageAvailable', {
        detail: {
          gradient,
          gradType: this.gradType,
          identifier: this.iaIdentifier,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render(): TemplateResult {
    return html`
      <div class="no-image">
        <div class="audio-icon ${this.gradType}">${audioIcon}</div>
      </div>
    `;
  }

  static styles = css`
    .audio-icon {
      margin: auto;
      display: block;
      height: var(--imageHeight, 100%);
      width: var(--imageWidth, 100%);
      opacity: 0.8;
      color: var(--iconFillColor, #000);
      font-size: 0;
    }

    .audio-icon svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    :host {
      height: 100%;
      width: 100%;
    }

    .audio-icon {
      border: 1px solid #fff8;
    }

    .audio-icon.grad0 {
      background: linear-gradient(
        hsl(300, 80%, 55%),
        hsl(330, 80%, 33%) 35%,
        hsl(330, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad1 {
      background: linear-gradient(
        hsl(200, 80%, 55%),
        hsl(230, 80%, 33%) 35%,
        hsl(230, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad2 {
      background: linear-gradient(
        hsl(160, 80%, 55%),
        hsl(190, 80%, 33%) 35%,
        hsl(190, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad3 {
      background: linear-gradient(
        hsl(250, 80%, 55%),
        hsl(280, 80%, 33%) 35%,
        hsl(280, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad4 {
      background: linear-gradient(
        hsl(280, 80%, 55%),
        hsl(310, 80%, 33%) 35%,
        hsl(310, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad5 {
      background: linear-gradient(
        hsl(340, 80%, 55%),
        hsl(0, 80%, 33%) 35%,
        hsl(0, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-music-image-placeholder': IAMusicImagePlaceholder;
  }
}
