import {
  css,
  html,
  LitElement,
  nothing,
  TemplateResult,
  type CSSResultGroup,
} from 'lit';
import { property, queryAll } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { choose } from 'lit/directives/choose.js';

import themeStyles from '@src/themes/theme-styles';
import { labelToId } from '../story-utils';

export type PropInputSettings<T> = {
  label: string;
  propertyName: keyof T;
  defaultValue: string | boolean | number;
  inputType?: 'text' | 'radio' | 'number';
  radioOptions?: string[] | boolean[];
  /* Groups consecutive inputs under a shared heading */
  section?: string;
  /*
   * The attribute to show in the example: `?attr=${true}` for a boolean that
   * defaults to false, or `attr="value"` for a string. Without it, such a
   * boolean shows the prop name, which HTML lowercases to Lit's default
   * attribute, and anything else shows a `.prop` binding.
   */
  attributeName?: string;
};

export type PropInputData = {
  settings: PropInputSettings<any>[];
};

export type AppliedProps = {
  propName: string;
  value: string | boolean | number;
}[];

/**
 * A template for displaying the prop options.
 */
@customElement('story-props-settings')
export class StoryPropsSettings extends LitElement {
  @property({ type: Object }) propInputData?: PropInputData;

  @queryAll('.prop-input')
  private propInputs?: NodeListOf<HTMLInputElement>;

  /* Props applied from a text or number field, so clearing one can reset it */
  private appliedFromField = new Set<string>();

  render() {
    if (!this.propInputData) return nothing;

    return html`
      <div class="settings-options">
        <table>
          ${this.propInputData.settings.map((input, index) => {
            const previous = this.propInputData?.settings[index - 1];
            const startsSection =
              !!input.section && input.section !== previous?.section;
            return html`
              ${startsSection
                ? html`<tr>
                    <th class="prop-section" colspan="2">${input.section}</th>
                  </tr>`
                : nothing}
              ${choose(
                input.inputType,
                [['radio', () => this.createRadioPropInput(input)]],
                () => this.createDefaultPropInput(input),
              ) ?? nothing}
            `;
          })}
        </table>
        <button @click=${this.applyProps}>Apply</button>
      </div>
    `;
  }

  private createDefaultPropInput(
    settings: PropInputSettings<any>,
  ): TemplateResult | typeof nothing {
    const inputId = labelToId(settings.label);

    return html`
      <tr>
        <td><label for=${inputId}>${settings.label}</label></td>
        <td>
          <input
            class="prop-input"
            type=${settings.inputType ?? 'text'}
            id=${inputId}
            data-prop=${settings.propertyName}
            data-format=${typeof settings.defaultValue}
            placeholder=${settings.defaultValue}
            @change=${this.applyProps}
          />
        </td>
      </tr>
    `;
  }

  private createRadioPropInput(
    settings: PropInputSettings<any>,
  ): TemplateResult | typeof nothing {
    if (settings.inputType !== 'radio' || !settings.radioOptions)
      return nothing;

    const inputId = labelToId(settings.label);

    return html`
      <tr>
        <td><legend>${settings.label}</legend></td>
        <td>
          ${settings.radioOptions.map(
            (option) =>
              html`<input
                  type="radio"
                  class="prop-input"
                  name=${inputId}
                  id="${inputId}-${option}"
                  value=${option}
                  data-prop=${settings.propertyName}
                  data-format=${typeof settings.defaultValue}
                  ?checked=${settings.defaultValue === option}
                  @change=${this.applyProps}
                /><label for="${inputId}-${option}"> ${option} </label>`,
          )}
        </td>
      </tr>
    `;
  }

  /* Applies properties to demo component */
  private applyProps() {
    const stringifiedProps: string[] = [];
    const appliedProps: AppliedProps = [];
    this.propInputs?.forEach((input) => {
      if (!input.dataset.prop || (input.type === 'radio' && !input.checked))
        return;

      const propName = input.dataset.prop;
      const setting = this.propInputData?.settings.find(
        (candidate) => candidate.propertyName === propName,
      );

      // A field that was applied and then emptied resets the prop to its
      // default, so clearing one really clears it on the demo.
      if (!input.value) {
        if (!setting || !this.appliedFromField.delete(propName)) return;
        appliedProps.push({ propName, value: setting.defaultValue });
        return;
      }
      if (input.type !== 'radio') this.appliedFromField.add(propName);

      let value: number | string | boolean = input.value;

      // Perform necessary conversions for props to apply
      switch (input.dataset.format) {
        case 'number':
          value = parseInt(value);
          break;
        case 'boolean':
          if (value === 'true') value = true;
          if (value === 'false') value = false;
          break;
      }

      // Always apply, so switching back to a default really resets the demo.
      appliedProps.push({ propName, value });

      // But leave defaults out of the example — consumers only need to pass
      // what they are actually changing.
      if (setting && value === setting.defaultValue) return;

      // A `?` binding can only add a boolean attribute, so it can't turn off
      // a prop that defaults to true. That takes a `.prop` binding.
      if (typeof value === 'boolean' && setting?.defaultValue === false) {
        const attr = setting.attributeName ?? propName;
        stringifiedProps.push(`?${attr}=\${${value}}`);
        return;
      }
      if (typeof value === 'string' && setting?.attributeName) {
        const escaped = value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        stringifiedProps.push(`${setting.attributeName}="${escaped}"`);
        return;
      }
      const stringifiedValue =
        typeof value === 'string' ? `'${value}'` : value.toString();
      stringifiedProps.push(`.${propName}=\${${stringifiedValue}}`);
    });

    this.dispatchEvent(
      new CustomEvent('propsApplied', {
        detail: {
          stringifiedProps: stringifiedProps.join('\n  '),
          appliedProps,
        },
      }),
    );
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        .settings-options {
          background-color: var(--primary-background-color);
          padding: 1em;
        }

        .prop-section {
          text-align: left;
          padding-top: 0.75em;
          font-size: var(--font-size-standard--, 1em);
        }
      `,
    ];
  }
}
