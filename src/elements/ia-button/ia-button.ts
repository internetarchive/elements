import {
  html,
  LitElement,
  TemplateResult,
  CSSResultGroup,
  css,
  nothing,
  PropertyValues,
  render,
} from 'lit';
import { property } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import themeStyles from '@src/themes/theme-styles';

import '../ia-status-indicator/ia-status-indicator';

/** The properties set on the inner button, and the attribute each one sets */
const INNER_BUTTON_ARIA = [
  ['role', 'role'],
  ['ariaChecked', 'aria-checked'],
  ['ariaDisabled', 'aria-disabled'],
  ['ariaHasPopup', 'aria-haspopup'],
  ['ariaExpanded', 'aria-expanded'],
  ['ariaBusy', 'aria-busy'],
  ['ariaCurrent', 'aria-current'],
] as const;

/** The ARIA state properties that take a boolean */
const BOOLEAN_ARIA_PROPS = [
  'ariaChecked',
  'ariaDisabled',
  'ariaExpanded',
  'ariaBusy',
  'ariaCurrent',
] as const;

/** What the ARIA state properties that take a boolean accept */
export type IAButtonAriaValue = string | boolean | null | undefined;

/**
 * Turns an ARIA state value into the attribute value, or `null` for none.
 * `true` is "true". `false` is "false" where `falseIsAValue`, i.e. where a
 * missing attribute means something else (aria-expanded, aria-checked), and
 * no attribute otherwise. `null`, `undefined` and `''` are no attribute, and
 * any other string is kept as it is.
 */
function ariaAttributeValue(
  value: IAButtonAriaValue,
  falseIsAValue: boolean,
): string | null {
  if (value === true) return 'true';
  if (value === false) return falseIsAValue ? 'false' : null;
  if (value === null || value === undefined || value === '') return null;
  return String(value);
}

/**
 * Renders a standardized button built off the ia-button styling and the activity indicator, with the option to show
 * a loading indicator instead of the text or to customize the text, and the ability to pass in any
 * function to run on click.
 *
 * Designed to behave exactly like a native type="submit" or type="reset" button if either type is supplied,
 * i.e. for an <ia-button type="submit" @click=${doSideEffects}></ia-button>,
 * whether the form is submitted via enter or by clicking the button directly, the button will always
 * run doSideEffects() and then submit the form.
 *
 * The inner `<button>` takes focus, so that's where its role and ARIA state
 * belong. Set them with these properties, which shadow the native ARIA
 * reflection properties, so nothing lands on the host and a screen reader
 * hears the role or state once. Which binding to use:
 * - `role`: a role name, `.role=${'menuitemcheckbox'}`.
 * - `ariaHasPopup`: a token, `.ariaHasPopup=${'menu'}`.
 * - `ariaDisabled`: a boolean, `.ariaDisabled=${this.unavailable}`. It keeps
 *   the button focusable, unlike `disabled`, so handle the click yourself.
 * - `ariaBusy`: a boolean, `.ariaBusy=${this.saving}`. `loading` sets
 *   aria-busy="true" too, unless `ariaBusy` is set, `false` included. That
 *   one comes from `loading`, so `ariaBusy` still reads `null`.
 * - `ariaCurrent`: a boolean, `.ariaCurrent=${this.selected}`, or a token,
 *   `.ariaCurrent=${'page'}`.
 * - `ariaExpanded`: a boolean on a disclosure,
 *   `.ariaExpanded=${this.open}`. Leave it unset on other buttons.
 * - `ariaChecked`: a boolean on a checkable role,
 *   `.ariaChecked=${this.on}`, or `.ariaChecked=${'mixed'}`. Leave it unset
 *   on other buttons.
 *
 * `true` sets "true". `false` sets "false" for `ariaExpanded` and
 * `ariaChecked`, where a missing attribute means the button isn't a
 * disclosure or isn't checkable, and sets nothing for the others, where a
 * missing attribute already means false. `null`, `undefined` and `''` set
 * nothing, and any other string is set as it is. Reading one back gives the
 * attribute value it sets, e.g. "true" or `null`. Note:
 * - A `role` or `aria-*` *attribute* written on `<ia-button>` stays on the
 *   host, as before, and these properties don't read it back: with
 *   `<ia-button aria-disabled="true">`, `ariaDisabled` is `null`. So use a
 *   `.` property binding, not `?aria-disabled`.
 * - Set them once `ia-button` is defined. Before that, the native setter
 *   writes the attribute onto the host instead.
 *
 * `description` becomes the inner button's accessible description, e.g.
 * "List full". It isn't part of the button's name.
 *
 * Focus is delegated, so `focus()` on `<ia-button>` focuses the inner button.
 * With `href`, the wrapping link is the first thing that can take focus, so
 * it takes it instead; the ARIA properties and description stay on the
 * button.
 */
@customElement('ia-button')
export class IAButton extends LitElement {
  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  /* Which version of the button to display */
  @property({ type: String }) mode:
    | 'primary'
    | 'secondary'
    | 'danger'
    | 'warning'
    | 'disabled'
    | 'transparent'
    | 'custom'
    | 'link'
    | 'danger-link' = 'primary';

  /* Whether to show a loading indicator instead of the button */
  @property({ type: Boolean }) loading: boolean = false;

  /* Whether the button should be disabled, regardless of submission status */
  @property({ type: Boolean }) disabled: boolean = false;

  /* Optional text to include next to the loading indicator */
  @property({ type: String }) loadingText: string = '';

  /* Type of the button - defaults to 'button' to prevent form submission */
  @property({ type: String, reflect: true }) type:
    | 'button'
    | 'submit'
    | 'reset' = 'button';

  /* An optional href to wrap around the button */
  @property({ type: String }) href?: string;

  /* Whether to add a target="_blank" to any wrapping link */
  @property({ type: Boolean }) openLinksNewTab: boolean = false;

  /*
   * Role and ARIA state for the inner button. Property-only (no attribute), so
   * the host doesn't expose them too. See the class comment.
   */
  @property({ attribute: false }) role: string | null = null;

  @property({ attribute: false }) ariaHasPopup: string | null = null;

  /*
   * The ARIA states that can take a boolean. Accessors, so the setter can
   * take a boolean while the getter keeps the native `string | null` type
   * these override. Each stores the attribute value, see the class comment.
   * Each setter comes before its getter and has no `@property`: that's how
   * lit-analyzer (lit-plugin) picks up the setter's type and accepts a
   * boolean binding.
   */
  private _ariaChecked: string | null = null;

  private _ariaDisabled: string | null = null;

  private _ariaExpanded: string | null = null;

  private _ariaBusy: string | null = null;

  private _ariaCurrent: string | null = null;

  /* Whether `ariaBusy` was set to `false`, which keeps `loading` from setting it */
  private _ariaBusyOff = false;

  constructor() {
    super();
    this.upgradeAriaProperties();
  }

  set ariaChecked(value: IAButtonAriaValue) {
    const old = this._ariaChecked;
    this._ariaChecked = ariaAttributeValue(value, true);
    this.requestUpdate('ariaChecked', old);
  }

  get ariaChecked(): string | null {
    return this._ariaChecked;
  }

  set ariaDisabled(value: IAButtonAriaValue) {
    const old = this._ariaDisabled;
    this._ariaDisabled = ariaAttributeValue(value, false);
    this.requestUpdate('ariaDisabled', old);
  }

  get ariaDisabled(): string | null {
    return this._ariaDisabled;
  }

  set ariaExpanded(value: IAButtonAriaValue) {
    const old = this._ariaExpanded;
    this._ariaExpanded = ariaAttributeValue(value, true);
    this.requestUpdate('ariaExpanded', old);
  }

  get ariaExpanded(): string | null {
    return this._ariaExpanded;
  }

  set ariaBusy(value: IAButtonAriaValue) {
    const old = this._ariaBusy;
    const oldOff = this._ariaBusyOff;
    this._ariaBusy = ariaAttributeValue(value, false);
    this._ariaBusyOff = value === false;
    this.requestUpdate('ariaBusy', old);
    // `false` and `null` both store `null`, but only `false` overrides `loading`
    if (oldOff !== this._ariaBusyOff) this.requestUpdate();
  }

  get ariaBusy(): string | null {
    return this._ariaBusy;
  }

  set ariaCurrent(value: IAButtonAriaValue) {
    const old = this._ariaCurrent;
    this._ariaCurrent = ariaAttributeValue(value, false);
    this.requestUpdate('ariaCurrent', old);
  }

  get ariaCurrent(): string | null {
    return this._ariaCurrent;
  }

  /* The inner button's accessible description, e.g. "List full" */
  @property({ type: String }) description: string = '';

  render(): TemplateResult {
    // No whitespace between the top-level nodes: a text node in the shadow
    // root renders as a space when the host is display:inline.
    const control = this.href
      ? html`<a
          href=${this.href}
          target=${this.openLinksNewTab ? '_blank' : '_self'}
          >${this.buttonTemplate}</a
        >`
      : this.buttonTemplate;
    return html`${control}${this.descriptionTemplate}<slot
        name="hidden-button"
      ></slot>`;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('type')) {
      this.setButtonTypeEmulation();
    }
  }

  /**
   * Sets the role and ARIA state on the inner button, following the value
   * rules in the class comment, and aria-busy while `loading`. They're set
   * here rather than bound in the template because lit-plugin checks each `aria-*` binding against that
   * attribute's allowed values, which these string-typed properties can't
   * satisfy. A subclass that overrides this must call `super.updated()`.
   */
  protected updated(changed: PropertyValues): void {
    super.updated(changed);

    const button = this.shadowRoot?.querySelector('button');
    if (!button) return;

    for (const [prop, attr] of INNER_BUTTON_ARIA) {
      let value = ariaAttributeValue(this[prop], true);
      if (
        prop === 'ariaBusy' &&
        value === null &&
        this.loading &&
        !this._ariaBusyOff
      ) {
        value = 'true';
      }
      if (value === null) {
        button.removeAttribute(attr);
      } else {
        button.setAttribute(attr, value);
      }
    }
  }

  /**
   * Re-sets any of the boolean ARIA properties set on this element before
   * `ia-button` was defined. Where the browser has no native ARIA reflection
   * (e.g. Firefox before 119), such a value is an own property that would
   * hide this class's setter, so the inner button would never get it.
   */
  private upgradeAriaProperties(): void {
    for (const prop of BOOLEAN_ARIA_PROPS) {
      if (!Object.prototype.hasOwnProperty.call(this, prop)) continue;
      const value: IAButtonAriaValue = Reflect.get(this, prop);
      Reflect.deleteProperty(this, prop);
      this[prop] = value;
    }
  }

  /* The native button to render */
  private get buttonTemplate(): TemplateResult {
    return html`<button
      part="button"
      class=${this.mode}
      ?disabled=${this.disabled || this.loading}
      aria-describedby=${this.description ? 'description' : nothing}
    >
      ${this.buttonTextTemplate}
    </button>`;
  }

  /*
   * The description, in the shadow root because aria-describedby can't point
   * across it. Outside the button, so it isn't part of the button's name, and
   * hidden, since aria-describedby still reads a hidden element.
   */
  private get descriptionTemplate(): TemplateResult | typeof nothing {
    if (!this.description) return nothing;
    return html`<span id="description" hidden>${this.description}</span>`;
  }

  /* The text to render within the button */
  private get buttonTextTemplate(): TemplateResult {
    return this.loading ? this.loadingStateTemplate : html`<slot></slot>`;
  }

  /* Content to render while button is loading */
  private get loadingStateTemplate(): TemplateResult {
    return html`
      <span class="loading-indicator" alt="Loading indicator">
        <ia-status-indicator mode="loading"></ia-status-indicator> ${this
          .loadingText}
      </span>
    `;
  }

  /** Sets up or removes button type emulation as needed */
  private setButtonTypeEmulation(): void {
    const hiddenButton: HTMLInputElement | null = this.querySelector(
      'input.hidden-button',
    );

    if (hiddenButton) {
      hiddenButton.type = this.type;
      return;
    }

    this.addHiddenButton();
    this.addEventListener('click', this.handleComponentClick);
  }

  /**
   * Triggers form actions (submit/reset) on click, if desired
   * and if actions not already in progress
   */
  private handleComponentClick(e: Event): void {
    if (this.type === 'button') return;

    // No need to submit/reset the form if it's already submitting/resetting
    const formActionsInProgress =
      e instanceof CustomEvent && e.detail.formActionsInProgress;
    if (formActionsInProgress) return;

    // Request form submission/reset by clicking the hidden native submit/reset button we added earlier.
    // Uses click() because Firefox ESR 115 and 128 don't run a submit input's
    // activation behavior for a dispatched PointerEvent.
    const hiddenButton = this.querySelector(
      'input.hidden-button',
    ) as HTMLInputElement;
    hiddenButton.click();
  }

  /**
   * Adds a hidden button to the light DOM to
   * emulate native reset/submit button behavior.
   *
   * Used for:
   * - Submitting/resetting the form (on behalf of handleComponentClick)
   * - Activating any component click events if form is submitted with the enter key
   * (via handleFormActions)
   */
  private addHiddenButton(): void {
    if (this.type === 'button') return;

    render(
      html`<input
        type=${this.type}
        class="hidden-button"
        style="display:none"
        slot="hidden-button"
        @click=${(e: Event) => this.handleFormActions(e)}
      />`,
      this,
    );
  }

  /** Triggers the component's click event manually to prevent extra submission/reset */
  private handleFormActions(e: Event): void {
    /**
     * Prevents the event from bubbling up to the ia-button component itself.
     * This way, if the click on this button is triggered by a click on the component,
     * we don't accidentally bubble up a second click and end up in an infinite loop.
     *
     * And if the click was triggered by form submission (via the enter key), we can hijack the click
     * event to pass that info to the component, so it knows not to
     * re-attempt submission.
     */
    e.stopPropagation();

    // Detect if click comes from the parent component,
    // in which case there's no need to trigger a second click on it
    const triggeredByComponentClick = !e.isTrusted;
    if (triggeredByComponentClick) return;

    // Trigger parent component click events manually,
    // so it knows not to try to re-submit/re-reset the form
    this.dispatchEvent(
      new CustomEvent('click', { detail: { formActionsInProgress: true } }),
    );
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --primary-cta-text-color--: var(--primary-cta-text-color);
          --primary-cta-fill--: var(--primary-cta-fill);
          --primary-cta-border--: var(--primary-cta-border);

          --secondary-cta-text-color--: var(--secondary-cta-text-color);
          --secondary-cta-fill--: var(--secondary-cta-fill);
          --secondary-cta-border--: var(--secondary-cta-border);

          --danger-cta-text-color--: var(--danger-cta-text-color);
          --danger-cta-fill--: var(--danger-cta-fill);
          --danger-cta-border--: var(--danger-cta-border);

          --warning-cta-text-color--: var(--warning-cta-text-color);
          --warning-cta-fill--: var(--warning-cta-fill);
          --warning-cta-border--: var(--warning-cta-border);

          --disabled-cta-text-color--: var(--disabled-cta-text-color);
          --disabled-cta-fill--: var(--disabled-cta-fill);
          --disabled-cta-border--: var(--disabled-cta-border);

          --link-color--: var(--link-color);
          --color-danger--: var(--color-danger);

          --button-padding--: var(--button-padding);
          --button-width--: var(--button-width);
          --button-height--: var(--button-height);
          --button-border-width--: var(--button-border-width);
          --button-border-radius--: var(--button-border-radius);
          --base-font-family--: var(--base-font-family);
          --font-size-standard--: var(--font-size-standard);

          --ia-button-transition--: var(
            --ia-button-transition,
            all 0.1s ease 0s
          );

          --ia-button-custom-text-color--: var(
            --ia-button-custom-text-color,
            var(--primary-cta-text-color--)
          );
          --ia-button-custom-fill--: var(
            --ia-button-custom-fill,
            var(--primary-cta-fill--)
          );
          --ia-button-custom-border--: var(
            --ia-button-custom-border,
            var(--primary-cta-border--)
          );
          --ia-button-custom-active-text-color--: var(
            --ia-button-custom-active-text-color,
            var(--ia-button-custom-text-color--)
          );
          --ia-button-custom-active-fill--: var(
            --ia-button-custom-active-fill,
            var(--ia-button-custom-fill--)
          );
          --ia-button-custom-active-border--: var(
            --ia-button-custom-active-border,
            var(--ia-button-custom-border--)
          );

          display: inline-block; /* keeps host sized to button */
        }

        button {
          font-family: var(--base-font-family--);
          font-size: var(--font-size-standard--);
          height: var(--button-height--);
          min-height: var(--button-height--);
          width: var(--button-width--);
          padding: var(--button-padding--);
          border-width: var(--button-border-width--);
          border-radius: var(--button-border-radius--);
          transition: var(--ia-button-transition--);

          outline-color: currentColor;
          cursor: pointer;
          line-height: normal;
          border-style: solid;
          white-space: nowrap;
          appearance: auto;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          outline-offset: -4px;
          user-select: none;
          text-decoration: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          -o-user-select: none;
        }

        a {
          text-decoration: none;
        }

        button:disabled,
        button.disabled {
          cursor: not-allowed;
          color: var(--disabled-cta-text-color--);
          background-color: var(--disabled-cta-fill--);
          border: 1px solid var(--disabled-cta-border--);
          opacity: 0.5;
        }

        button:enabled:hover {
          opacity: 0.9;
        }

        button:focus-visible {
          opacity: 0.8;
          outline-style: double;
        }

        button:active {
          opacity: 0.7;
        }

        button.primary {
          color: var(--primary-cta-text-color--);
          background-color: var(--primary-cta-fill--);
          border-color: var(--primary-cta-border--);
        }

        button.secondary {
          color: var(--secondary-cta-text-color--);
          background-color: var(--secondary-cta-fill--);
          border-color: var(--secondary-cta-border--);
        }

        button.danger {
          color: var(--danger-cta-text-color--);
          background-color: var(--danger-cta-fill--);
          border-color: var(--danger-cta-border--);
        }

        button.warning {
          color: var(--warning-cta-text-color--);
          background-color: var(--warning-cta-fill--);
          border-color: var(--warning-cta-border--);
        }

        button.transparent {
          color: inherit;
          border-width: 0;
          background-color: transparent;
          border-color: transparent;
        }

        button.custom {
          color: var(--ia-button-custom-text-color--);
          background-color: var(--ia-button-custom-fill--);
          border-color: var(--ia-button-custom-border--);
        }

        button.custom:enabled:is(:hover, :focus, :active, .active) {
          color: var(--ia-button-custom-active-text-color--);
          background-color: var(--ia-button-custom-active-fill--);
          border-color: var(--ia-button-custom-active-border--);
        }

        :host(.fit-content) button {
          padding: 0;
          height: fit-content;
        }

        button.link:enabled:hover,
        button.danger-link:enabled:hover {
          text-decoration: underline;
        }

        button.link,
        button.danger-link {
          margin: 0;
          border: 0;
          appearance: none;
          background: none;
          text-decoration: none;
          cursor: pointer;
          padding: 0;
        }

        button.link {
          color: var(--link-color--);
        }

        button.danger-link {
          color: var(--color-danger--);
        }

        .loading-indicator {
          display: flex;
          flex-direction: row;
          gap: 0.5rem;
          align-items: center;
        }

        ia-status-indicator {
          --ia-theme-primary-text-color: currentColor;
        }
      `,
    ];
  }
}
