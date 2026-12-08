import { css, html, LitElement, nothing } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { customElement } from '@src/utils/custom-element';
import checkIcon from '@src/icons/check';
import magnifyMinusIcon from '@src/icons/magnify-minus';
import magnifyPlusIcon from '@src/icons/magnify-plus';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

/** One adjustment the panel offers. Options with a `value` get a slider. */
export interface VisualAdjustmentOption {
  id: string;
  name: string;
  active: boolean;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
}

/** The detail of `visualAdjustmentOptionChanged`. */
export interface VisualAdjustmentChangeDetail {
  options: VisualAdjustmentOption[];
  activeCount: number;
  changedOptionId: string;
}

/**
 * The "Visual adjustments" menu panel: brightness and contrast sliders,
 * invert and grayscale toggles, and zoom buttons.
 *
 * Fires `visualAdjustmentOptionChanged` (detail: options, activeCount,
 * changedOptionId) on load and on every change, and `visualAdjustmentZoomIn`
 * and `visualAdjustmentZoomOut` from the zoom buttons.
 */
@customElement('ia-bookreader-visual-adjustments')
export class IABookreaderVisualAdjustments extends LitElement {
  @property({ type: Number }) activeCount = 0;

  @property({ type: Array }) options: VisualAdjustmentOption[] = [];

  @property({ type: Boolean }) renderHeader = false;

  @property({ type: Boolean }) showZoomControls = true;

  firstUpdated(): void {
    this.activeCount = this.activeOptions.length;
    this.emitOptionChangedEvent();
  }

  /** The ids of the options that are on. */
  get activeOptions(): string[] {
    return this.options.filter(option => option.active).map(({ id }) => id);
  }

  emitOptionChangedEvent(changedOptionId = ''): void {
    const detail: VisualAdjustmentChangeDetail = {
      options: this.options,
      activeCount: this.activeCount,
      changedOptionId,
    };
    this.dispatchEvent(
      new CustomEvent('visualAdjustmentOptionChanged', {
        bubbles: true,
        composed: true,
        detail,
      }),
    );
  }

  emitZoomIn(): void {
    this.dispatchEvent(new CustomEvent('visualAdjustmentZoomIn'));
  }

  emitZoomOut(): void {
    this.dispatchEvent(new CustomEvent('visualAdjustmentZoomOut'));
  }

  /** Flips an option on or off and reports it. */
  changeActiveStateFor(optionName: string): void {
    const updatedOptions = [...this.options];
    const checkedOption = updatedOptions.find(({ id }) => id === optionName);
    if (!checkedOption) return;
    checkedOption.active = !checkedOption.active;
    this.options = updatedOptions;
    this.activeCount = this.activeOptions.length;
    this.emitOptionChangedEvent(checkedOption.id);
  }

  setRangeValue(id: string, value: number): void {
    const updatedOptions = [...this.options];
    const option = updatedOptions.find(o => o.id === id);
    if (!option) return;
    option.value = value;
    this.options = updatedOptions;
  }

  rangeSlider(option: VisualAdjustmentOption): TemplateResult {
    return html`
      <div class=${`range${option.active ? ' visible' : ''}`}>
        <input
          type="range"
          name="${option.id}_range"
          aria-label=${option.name}
          min=${option.min || 0}
          max=${option.max || 100}
          step=${option.step || 1}
          .value=${String(option.value)}
          @input=${(e: Event) =>
            this.setRangeValue(
              option.id,
              Number((e.target as HTMLInputElement).value),
            )}
          @change=${() => this.emitOptionChangedEvent()}
        />
        <p>${option.value}%</p>
      </div>
    `;
  }

  adjustmentCheckbox(option: VisualAdjustmentOption): TemplateResult {
    const formID = `adjustment_${option.id}`;
    return html`<li>
      <label for=${formID}>
        <span class="name">${option.name}</span>
        <input
          type="checkbox"
          name=${formID}
          id=${formID}
          @change=${() => this.changeActiveStateFor(option.id)}
          ?checked=${option.active}
        />
        <span class="box">${iconBox(checkIcon)}</span>
      </label>
      ${option.value !== undefined ? this.rangeSlider(option) : nothing}
    </li>`;
  }

  get headerSection(): TemplateResult | typeof nothing {
    if (!this.renderHeader) return nothing;
    const activeAdjustments = this.activeCount
      ? html`<p>(${this.activeCount} active)</p>`
      : nothing;
    return html`<header>
      <h3>Visual adjustments</h3>
      ${activeAdjustments}
    </header>`;
  }

  get zoomControls(): TemplateResult {
    return html`
      <h4>Adjust zoom</h4>
      <button
        class="zoom_out"
        @click=${this.emitZoomOut}
        title="zoom out"
        aria-label="Zoom out"
      >
        ${iconBox(magnifyMinusIcon)}
      </button>
      <button
        class="zoom_in"
        @click=${this.emitZoomIn}
        title="zoom in"
        aria-label="Zoom in"
      >
        ${iconBox(magnifyPlusIcon)}
      </button>
    `;
  }

  render(): TemplateResult {
    return html`
      ${this.headerSection}
      <ul>
        ${repeat(
          this.options,
          option => option.id,
          option => this.adjustmentCheckbox(option),
        )}
      </ul>
      ${this.showZoomControls ? this.zoomControls : nothing}
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      iconBoxStyles,
      css`
        :host {
          --u: var(--item-navigator-base-font-size--, 10px);
          display: block;
          height: 100%;
          overflow-y: auto;
          font-size: calc(1.4 * var(--u));
          box-sizing: border-box;
        }

        header {
          display: flex;
          align-items: baseline;
        }

        h3 {
          padding: 0;
          margin: 0 var(--u) 0 0;
          font-size: calc(1.6 * var(--u));
        }

        header p {
          padding: 0;
          margin: 0;
          font-size: calc(1.2 * var(--u));
          font-weight: bold;
          font-style: italic;
        }

        ul {
          padding: var(--u) calc(2 * var(--u)) 0 0;
          list-style: none;
          margin-top: 0;
        }

        label {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          font-size: calc(1.4 * var(--u));
          font-weight: bold;
          line-height: 150%;
          vertical-align: middle;
          cursor: pointer;
        }

        /* Visually hidden, but still focusable and read out. */
        [type='checkbox'] {
          position: absolute;
          opacity: 0;
          width: 1px;
          height: 1px;
          margin: 0;
        }

        .box {
          display: inline-block;
          box-sizing: border-box;
          width: 14px;
          height: 14px;
          margin-left: calc(0.7 * var(--u));
          border: 1px solid var(--primaryTextColor, #fff);
          border-radius: 2px;
          background: var(--item-navigator-active-button-bg, #333);
          color: var(--primaryTextColor, #fff);
        }

        .box .ia-icon {
          display: none;
          width: 100%;
          height: 100%;
        }

        :checked + .box .ia-icon {
          display: block;
        }

        :focus-visible + .box {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }

        .range {
          display: none;
          padding-top: calc(0.5 * var(--u));
        }

        .range.visible {
          display: flex;
        }

        .range p {
          margin-left: var(--u);
        }

        h4 {
          padding: var(--u) 0;
          margin: 0;
          font-size: calc(1.4 * var(--u));
        }

        button {
          appearance: none;
          border: none;
          border-radius: 0;
          background: transparent;
          cursor: pointer;
          color: var(--primaryTextColor, #fff);
          height: calc(4 * var(--u));
          width: calc(4 * var(--u));
          padding: 0;
        }

        button .ia-icon {
          width: calc(2.4 * var(--u));
          height: calc(2.4 * var(--u));
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-bookreader-visual-adjustments': IABookreaderVisualAdjustments;
  }
}
