import { css, html, LitElement, nothing } from 'lit';
import type { CSSResultGroup, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { repeat } from 'lit/directives/repeat.js';
import { customElement } from '@src/utils/custom-element';
import magnifyMinusIcon from '@src/icons/magnify-minus';
import magnifyPlusIcon from '@src/icons/magnify-plus';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';
import { sharedStyles } from '../shared-styles';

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
    if (checkedOption.active && checkedOption.value !== undefined) {
      // Move focus to the slider that just appeared.
      const rangeInput = this.shadowRoot?.querySelector<HTMLInputElement>(
        `input[name="${checkedOption.id}_range"]`,
      );
      requestAnimationFrame(() => rangeInput?.focus());
    }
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
      <label class=${`range${option.active ? ' visible' : ''}`}>
        <span class="sr-only">${option.name}</span>
        <input
          type="range"
          name="${option.id}_range"
          min=${option.min || 0}
          max=${option.max || 100}
          step=${option.step || 1}
          aria-valuetext=${`${option.value}%`}
          .value=${String(option.value)}
          @input=${(e: Event) =>
            this.setRangeValue(
              option.id,
              Number((e.target as HTMLInputElement).value),
            )}
          @change=${() => this.emitOptionChangedEvent()}
        />
        <span aria-hidden="true">${option.value}%</span>
      </label>
    `;
  }

  adjustmentCheckbox(option: VisualAdjustmentOption): TemplateResult {
    return html`
      <div
        class="adjustment-option ${classMap({
          active: option.active,
          'has-range': option.value !== undefined,
        })}"
      >
        <label class="checkbox-label">
          ${option.name}
          <input
            type="checkbox"
            @change=${() => this.changeActiveStateFor(option.id)}
            ?checked=${option.active}
          />
        </label>
        ${option.value !== undefined ? this.rangeSlider(option) : nothing}
      </div>
    `;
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
        title="Zoom out"
        aria-label="Zoom out"
      >
        ${iconBox(magnifyMinusIcon)}
      </button>
      <button
        class="zoom_in"
        @click=${this.emitZoomIn}
        title="Zoom in"
        aria-label="Zoom in"
      >
        ${iconBox(magnifyPlusIcon)}
      </button>
    `;
  }

  render(): TemplateResult {
    return html`
      ${this.headerSection}
      ${repeat(
        this.options,
        option => option.id,
        option => this.adjustmentCheckbox(option),
      )}
      ${this.showZoomControls ? this.zoomControls : nothing}
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      sharedStyles,
      iconBoxStyles,
      css`
        :host {
          --u: var(--item-navigator-base-font-size--, 10px);
          display: block;
          height: 100%;
          overflow-y: auto;
          font-size: calc(1.4 * var(--u));
          box-sizing: border-box;
          padding: 10px 10px 0 0;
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

        .adjustment-option {
          border: 2px solid transparent;
          border-radius: 4px;
          margin-bottom: 4px;
        }

        .adjustment-option.has-range.active {
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .checkbox-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: calc(1.4 * var(--u));
          font-weight: bold;
          cursor: pointer;
          padding: 6px 8px;
          transition: background-color 0.2s;
          border-radius: inherit;
        }

        .checkbox-label:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        .adjustment-option.has-range.active > .checkbox-label {
          border-radius: 4px 4px 0 0;
        }

        [type='checkbox'] {
          transform: scale(1.5);
        }

        .range {
          display: none;
          padding: 10px;
          align-items: center;
          gap: 10px;
        }

        .range.visible {
          display: flex;
        }

        .range input[type='range'] {
          flex: 1;
        }

        h4 {
          padding: var(--u) 0;
          margin: 0;
          font-size: calc(1.4 * var(--u));
        }

        button {
          appearance: none;
          border: none;
          background: transparent;
          cursor: pointer;
          color: var(--primaryTextColor, #fff);
          height: calc(4 * var(--u));
          width: calc(4 * var(--u));
          padding: 0;
          transition: background-color 0.2s;
          border-radius: 4px;
        }

        button:hover {
          background-color: rgba(255, 255, 255, 0.1);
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
