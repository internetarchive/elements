import {
  css,
  html,
  LitElement,
  nothing,
  type CSSResultGroup,
  type PropertyValues,
} from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { when } from 'lit/directives/when.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import './syntax-highlighter';
import themeStyles from '@src/themes/theme-styles';
import type { StyleInputData } from './story-components/story-styles-settings';
import type {
  AppliedProps,
  PropInputData,
} from './story-components/story-prop-settings';

import { tagFromHash } from './element-hash';
import { DOCS_URL, STORY_SPECS } from './story-specs';

import testTube from './test-tube.svg';

import './story-components/story-styles-settings';
import './story-components/story-prop-settings';

/**
 * A template for demoing the use of a custom element.
 */
@customElement('story-template')
export class StoryTemplate extends LitElement {
  @property({ type: String }) elementTag = '';

  @property({ type: String }) elementClassName = '';

  @property({ type: String }) customExampleUsage?: string;

  /* Optional stringified properties to always include in the example usage */
  @property({ type: String }) defaultUsageProps?: string;

  /* Optional slotted content to always include in the example usage */
  @property({ type: String }) defaultSlottedContent?: string;

  @property({ type: Object }) styleInputData?: StyleInputData;

  @property({ type: Object }) propInputData?: PropInputData;

  @property({ type: Boolean }) labs = false;

  /*
   * The element's path under `@internetarchive/elements/`, for elements that
   * live inside another component's directory, e.g.
   * `ia-donation-form/form-elements/ia-donation-section`. Defaults to
   * `<tag>/<tag>`, which is where a top-level element lives.
   */
  @property({ type: String }) importPath?: string;

  /* Whether the demo is showing this element on its own */
  @state() private focused = false;

  /* Whether the Import, Usage & Settings section is expanded */
  @state() private detailsVisible = false;

  /* Stringified styles applied for the demo component */
  @state() private stringifiedStyles?: string;

  /* Stringified properties for the component in .myprop=${'foo'} format */
  @state() private stringifiedProps?: string;

  /* Whether settings inputs have been slotted in and should be displayed */
  @state() private shouldShowPropertySettings: boolean = false;

  /* Whether notes have been slotted in and should be displayed */
  @state() private shouldShowUsageNotes: boolean = false;

  /* Component that has been slotted into the demo, if applicable */
  @state() private slottedDemoComponent?: Element;

  /* Tracks which copy button was last clicked, for feedback */
  @state() private copiedKey: 'import' | 'usage' | 'styling' | null = null;
  private _copyTimeout?: ReturnType<typeof setTimeout>;

  willUpdate(changedProperties: PropertyValues) {
    if (changedProperties.has('elementTag')) {
      this.focused = this.elementTag === tagFromHash(window.location.hash);
      // Start expanded when this is the only element on the page, since
      // nothing is buried under it. Only on the first read of elementTag, so
      // a later render can't reopen a section the reader has closed.
      this.detailsVisible = this.focused;
    }
  }

  render() {
    return html`
      <div id="container">
        <h2>
          <code>&lt;${this.elementTag}&gt;</code>
          ${when(
            this.labs,
            () =>
              html`<img
                src=${testTube}
                alt="Labs icon"
                title="Labs"
                class="labs-icon"
              />`,
          )}
        </h2>
        ${this.specTemplate}
        <h3>Demo</h3>
        <div class="slot-container" style=${ifDefined(this.stringifiedStyles)}>
          <slot
            name="demo"
            @slotchange=${this.handleDemoComponentSlotted}
          ></slot>
        </div>
        <button
          class="details-toggle ${this.detailsVisible
            ? 'expanded'
            : 'collapsed'}"
          @click=${() => (this.detailsVisible = !this.detailsVisible)}
        >
          Import, Usage &amp; Settings
        </button>
        <div
          id="details"
          class="${this.detailsVisible ? 'expanded' : 'collapsed'}"
        >
          <div class="details-inner ${this.focused ? 'focused' : ''}">
            ${this.detailsTemplate}
          </div>
        </div>
      </div>
    `;
  }

  /** Links to the design system spec this element implements, if any. */
  private get specTemplate() {
    const spec = STORY_SPECS[this.elementTag];
    if (!spec) return nothing;
    return html`<p class="spec-links">
      Spec:
      ${spec.section
        ? html`<a href="specs.html#${spec.section}">reference</a> ·`
        : nothing}
      <a href="${DOCS_URL}${spec.doc}">docs/${spec.doc}</a>
    </p>`;
  }

  private get detailsTemplate() {
    return html`
      <h3>
        Import
        <button
          class="copy-btn ${this.copiedKey === 'import' ? 'copied' : ''}"
          @click=${() => this.copyToClipboard(this.importCode, 'import')}
        >
          ${this.copiedKey === 'import' ? 'Copied!' : 'Copy'}
        </button>
      </h3>
      <syntax-highlighter
        language="typescript"
        .code=${this.importCode}
      ></syntax-highlighter>
      <h3>
        Usage
        <button
          class="copy-btn ${this.copiedKey === 'usage' ? 'copied' : ''}"
          @click=${() =>
            this.copyToClipboard(
              this.customExampleUsage ?? this.exampleUsage,
              'usage',
            )}
        >
          ${this.copiedKey === 'usage' ? 'Copied!' : 'Copy'}
        </button>
      </h3>
      <syntax-highlighter
        language="auto"
        .code=${this.customExampleUsage ?? this.exampleUsage}
      ></syntax-highlighter>
      ${when(
        this.cssCode,
        () => html`
          <h3>
            Styling
            <button
              class="copy-btn ${this.copiedKey === 'styling' ? 'copied' : ''}"
              @click=${() => this.copyToClipboard(this.cssCode, 'styling')}
            >
              ${this.copiedKey === 'styling' ? 'Copied!' : 'Copy'}
            </button>
          </h3>
          <syntax-highlighter
            language="css"
            .code=${this.cssCode}
          ></syntax-highlighter>
        `,
      )}
      <div class="two-col">
        <div class="left-col">
          <h3>Settings</h3>
          ${when(
            !!this.propInputData,
            () => html`
              <story-props-settings
                .propInputData=${this.propInputData}
                @propsApplied=${this.handlePropsApplied}
              ></story-props-settings>
            `,
          )}
          ${when(
            !this.propInputData && !this.shouldShowPropertySettings,
            () =>
              html`<p class="section-placeholder">No settings to adjust</p>`,
          )}
          <div
            class="slot-container ${this.shouldShowPropertySettings
              ? ''
              : 'hidden'}"
            @slotchange=${this.handleSettingsSlotChange}
          >
            <slot name="settings"></slot>
          </div>
        </div>
        <div class="right-col">
          <h3>Styles</h3>
          ${when(
            !!this.styleInputData,
            () => html`
              <story-styles-settings
                .styleInputData=${this.styleInputData}
                @stylesApplied=${this.handleStylesApplied}
              ></story-styles-settings>
            `,
            () => html`<p class="section-placeholder">No styles to adjust</p>`,
          )}
        </div>
      </div>
      ${when(this.shouldShowUsageNotes, () => html` <h3>Usage Notes</h3>`)}
      <div class="slot-container">
        <slot
          name="usage-notes"
          @slotchange=${this.handleUsageNotesSlotChange}
        ></slot>
      </div>
    `;
  }

  private async copyToClipboard(
    text: string,
    which: 'import' | 'usage' | 'styling',
  ): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      this.copiedKey = which;
      clearTimeout(this._copyTimeout);
      this._copyTimeout = setTimeout(() => (this.copiedKey = null), 2000);
    } catch (e) {
      console.warn('Clipboard write failed:', e);
    }
  }

  private get importCode(): string {
    if (this.elementClassName) {
      return `import '${this.modulePath}';\nimport { ${this.elementClassName} } from '${this.modulePath}';`;
    } else {
      return `import '${this.modulePath}';`;
    }
  }

  private get exampleUsage(): string {
    const defaultProps = this.defaultUsageProps
      ? '  ' + this.defaultUsageProps + '\n'
      : '';
    const appliedProps = this.stringifiedProps
      ? '  ' + this.stringifiedProps + '\n'
      : '';
    const hasProps = !!defaultProps || !!appliedProps;
    const slottedContent =
      this.defaultSlottedContent && hasProps
        ? '\n ' + this.defaultSlottedContent + '\n'
        : this.defaultSlottedContent;

    return `<${this.elementTag}${hasProps ? '\n' : ''}${defaultProps}${appliedProps}>${slottedContent ?? ''}</${this.elementTag}>`;
  }

  private get cssCode(): string {
    if (!this.stringifiedStyles) return '';
    return `${this.elementTag} {\n ${this.stringifiedStyles}\n}`;
  }

  private get modulePath(): string {
    const path = this.importPath ?? `${this.elementTag}/${this.elementTag}`;
    return this.labs
      ? `@internetarchive/elements/labs/${path}`
      : `@internetarchive/elements/${path}`;
  }

  /* Toggles visibility of section depending on whether inputs have been slotted in */
  private handleSettingsSlotChange(e: Event): void {
    const slottedChildren = (e.target as HTMLSlotElement).assignedElements();
    this.shouldShowPropertySettings = slottedChildren.length > 0;
  }

  /* Toggles visibility of section heading depending on whether notes have been slotted in */
  private handleUsageNotesSlotChange(e: Event): void {
    const slottedChildren = (e.target as HTMLSlotElement).assignedElements();
    this.shouldShowUsageNotes = slottedChildren.length > 0;
  }

  /* Detects and stores a reference to slotted demo component */
  private handleDemoComponentSlotted(e: Event): void {
    const slottedComponent = (
      e.target as HTMLSlotElement
    ).assignedElements()[0];
    if (slottedComponent) this.slottedDemoComponent = slottedComponent;
  }

  /* Applies styles from the settings to the component and code demo; an empty
     string clears them (Reset), reverting to the component's own defaults. */
  private handleStylesApplied(e: CustomEvent): void {
    this.stringifiedStyles = e.detail.styles || undefined;
  }

  /* Applies props from the settings to the component and code demo */
  private handlePropsApplied(e: CustomEvent): void {
    const stringifiedProps = e.detail.stringifiedProps;
    const appliedProps: AppliedProps = e.detail.appliedProps;
    // An empty string is meaningful: every prop is at its default, so the
    // example should show none of them.
    if (typeof stringifiedProps !== 'string' || !appliedProps) return;

    this.stringifiedProps = stringifiedProps;
    const demoComponent = this.slottedDemoComponent;
    if (!demoComponent) return;
    appliedProps.forEach(prop => {
      Reflect.set(demoComponent, prop.propName, prop.value);
    });
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        #container {
          background: var(--ia-color-surface-raised--);
          padding: 0 var(--ia-space-3--) var(--ia-space-3--);
          margin-bottom: 1.6rem;
          border: var(--ia-border-card--);
          border-radius: var(--ia-radius-default--);
          box-shadow: var(--ia-shadow-raised--);
        }

        #details {
          display: grid;
          grid-template-rows: 1fr;
          transition: grid-template-rows 0.2s ease;
        }

        #details.collapsed {
          grid-template-rows: 0fr;
        }

        .details-inner {
          font-size: 14px;
          overflow: hidden;
          min-height: 0;
        }

        h2 {
          font-size: 1.36rem;
          font-weight: 600;
          margin: 10px 0 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        h3 {
          font-size: 1.12rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--ia-color-text-secondary--);
          display: flex;
          align-items: center;
          gap: 5px;
          margin: 8px 0 4px;
          position: relative;
          z-index: 1;
        }

        .details-toggle {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-top: 6px;
          font-size: 1.12rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--ia-color-text-secondary--);
          cursor: pointer;
          user-select: none;
          border: none;
          background: none;
          padding: 0;
        }

        .details-toggle::before {
          content: '▾';
          font-size: 1.04rem;
          display: inline-block;
          transition: transform 0.15s;
        }

        .details-toggle.collapsed::before {
          transform: rotate(-90deg);
        }

        .copy-btn {
          background: none;
          border: var(--ia-border-control--);
          border-radius: var(--ia-radius-sm--);
          padding: 1px 7px;
          font-size: 1.12rem;
          cursor: pointer;
          color: var(--ia-color-text-secondary--);
          line-height: 1.4;
        }

        .copy-btn:hover {
          background: var(--ia-color-action-primary-fill--);
          color: var(--ia-color-action-primary-text--);
          border-color: var(--ia-color-action-primary-fill--);
        }

        .copy-btn.copied {
          background: var(--ia-color-status-success--);
          color: var(--ia-color-text-inverse--);
          border-color: var(--ia-color-status-success--);
        }

        .spec-links {
          margin: -4px 0 8px;
          font-size: 1.2rem;
          color: var(--ia-color-text-secondary--);
        }

        .spec-links a {
          color: var(--ia-color-text-link--);
        }

        .slot-container {
          background-color: var(--primary-background-color);
          padding: 0.5em;
        }

        .slot-container.hidden {
          display: none;
        }

        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 12px;
        }

        /* Side by side on a phone, Settings and Styles get half the width
           each, which wraps every radio group and clips the style inputs.
           Matches NARROW_VIEWPORT in app-root.ts. */
        @media (max-width: 640px) {
          .two-col {
            grid-template-columns: 1fr;
          }
        }

        .left-col,
        .right-col {
          min-width: 0;
        }

        .section-placeholder {
          font-size: 1.248rem;
          color: var(--ia-color-text-secondary--);
          margin: 4px 0;
          font-style: italic;
        }

        .details-inner syntax-highlighter {
          display: block;
          --syntax-max-height: 8.8rem;
        }

        /* One element on the page means nothing else is competing for the
           height, so let the snippets run their full length rather than
           scroll inside a short box. */
        .details-inner.focused syntax-highlighter {
          --syntax-max-height: none;
        }

        .labs-icon {
          width: 20px;
          height: 20px;
          vertical-align: middle;
        }
      `,
    ];
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._copyTimeout);
  }
}
