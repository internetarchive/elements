import type { TemplateResult, CSSResultGroup, PropertyValues } from 'lit';
import { html, LitElement, css, nothing, render } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { customElement } from '@src/utils/custom-element';
import themeStyles from '@src/themes/theme-styles';

import '../ia-status-indicator/ia-status-indicator';

let warnedTransparent = false;

/** The properties set on the rendered button or link, and the attribute each one sets */
const CONTROL_ARIA = [
  ['role', 'role'],
  ['ariaChecked', 'aria-checked'],
  ['ariaDisabled', 'aria-disabled'],
  ['ariaHasPopup', 'aria-haspopup'],
  ['ariaExpanded', 'aria-expanded'],
  ['ariaBusy', 'aria-busy'],
  ['ariaCurrent', 'aria-current'],
] as const;

/**
 * Renders a standardized button built off the ia-button styling and the activity indicator, with the option to show
 * a loading indicator instead of the text or to customize the text, and the ability to pass in any
 * function to run on click. Follows the button spec in docs/components/button.md.
 *
 * A disabled or loading button stays in the tab order (`aria-disabled`)
 * and swallows its own clicks, so neither a listener on the element nor a
 * form submission sees them. With `href`, it renders a link styled as a button.
 *
 * Designed to behave exactly like a native type="submit" or type="reset" button if either type is supplied,
 * i.e. for an <ia-button type="submit" @click=${doSideEffects}></ia-button>,
 * whether the form is submitted via enter or by clicking the button directly, the button will always
 * run doSideEffects() and then submit the form.
 *
 * The rendered `<button>`, or the `<a>` with `href`, takes focus, so that's
 * where its role and ARIA state belong. Set them with the `role`,
 * `ariaChecked`, `ariaDisabled`, `ariaHasPopup`, `ariaExpanded`, `ariaBusy`
 * and `ariaCurrent` properties, e.g.
 * `<ia-button .role=${'menuitemcheckbox'} .ariaChecked=${'false'}>`. These
 * shadow the native ARIA reflection properties, so nothing lands on the host
 * and a screen reader hears the role or state once. `null`, `undefined` and
 * `''` leave an attribute off; anything else, `false` included, is set as a
 * string. On a link, prefer the ones that suit a link, such as
 * `ariaCurrent`: a role like `menuitemcheckbox` replaces its link role.
 *
 * `ariaChecked`, `ariaDisabled`, `ariaExpanded`, `ariaBusy` and
 * `ariaCurrent` also take a boolean attribute, like other Lit booleans:
 * `<ia-button ?ariaExpanded=${this.open}>`. On sets "true" and off sets
 * nothing. A string property that's set wins over its boolean attribute.
 * `disabled` and `loading` win over both: they always set `aria-disabled`
 * (and `loading` `aria-busy`) to "true". `ariaDisabled` on its own only sets
 * the attribute; it doesn't stop clicks the way `disabled` does. Note:
 * - A `role` or `aria-*` *attribute* written on `<ia-button>` stays on the
 *   host, and these properties don't read it back: with
 *   `<ia-button aria-disabled="true">`, `ariaDisabled` is `null`.
 * - Set them once `ia-button` is defined. Before that, the native setter
 *   writes the attribute onto the host instead.
 *
 * `description` becomes the button's or link's accessible description, e.g.
 * "List full". It isn't part of the name.
 *
 * Focus is delegated, so `focus()` on `<ia-button>` focuses the button or
 * link.
 */
@customElement('ia-button')
export class IAButton extends LitElement {
  static shadowRootOptions: ShadowRootInit = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  /**
   * Which version of the button to display. `'transparent'` is deprecated:
   * use `'ghost'`. It still renders as `'ghost'`, and logs a console warning
   * once per page.
   */
  @property({ type: String }) mode:
    | 'primary'
    | 'secondary'
    | 'danger'
    | 'warning'
    | 'donate'
    | 'disabled'
    | 'ghost'
    | 'transparent'
    | 'custom'
    | 'link'
    | 'danger-link' = 'primary';

  /* The button's size: 30px, 36px (the default) or 44px tall */
  @property({ type: String }) size: 'sm' | 'md' | 'lg' = 'md';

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

  /* An optional href, which makes the button a link */
  @property({ type: String }) href?: string;

  /* Whether a link opens in a new tab */
  @property({ type: Boolean }) openLinksNewTab: boolean = false;

  /*
   * Role and ARIA state for the rendered button or link. Property-only (no
   * attribute), so the host doesn't expose them too. See the class comment.
   */
  @property({ attribute: false }) role: string | null = null;

  @property({ attribute: false }) ariaChecked: string | null = null;

  @property({ attribute: false }) ariaDisabled: string | null = null;

  @property({ attribute: false }) ariaHasPopup: string | null = null;

  @property({ attribute: false }) ariaExpanded: string | null = null;

  @property({ attribute: false }) ariaBusy: string | null = null;

  @property({ attribute: false }) ariaCurrent: string | null = null;

  /*
   * Boolean attributes for the ARIA states, so a template can write
   * `?ariaExpanded=${this.open}` (HTML lowercases it to `ariaexpanded`).
   */
  @property({ type: Boolean, attribute: 'ariachecked' })
  private ariaCheckedAttr = false;

  @property({ type: Boolean, attribute: 'ariadisabled' })
  private ariaDisabledAttr = false;

  @property({ type: Boolean, attribute: 'ariaexpanded' })
  private ariaExpandedAttr = false;

  @property({ type: Boolean, attribute: 'ariabusy' })
  private ariaBusyAttr = false;

  @property({ type: Boolean, attribute: 'ariacurrent' })
  private ariaCurrentAttr = false;

  /* The button's or link's accessible description, e.g. "List full" */
  @property({ type: String }) description: string = '';

  render(): TemplateResult {
    // No whitespace between the top-level nodes: a text node in the shadow
    // root renders as a space when the host is display:inline.
    return html`${this.href ? this.linkTemplate : this.buttonTemplate}${this
        .descriptionTemplate}<slot name="hidden-button"></slot>`;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (
      changed.has('mode') &&
      this.mode === 'transparent' &&
      !warnedTransparent
    ) {
      warnedTransparent = true;
      console.warn(
        'ia-button: mode="transparent" is deprecated; use mode="ghost".',
      );
    }
    if (changed.has('type')) {
      this.setButtonTypeEmulation();
    }
    // Disabled too, so pressing Enter in the form can't submit through it
    const hiddenButton = this.querySelector<HTMLInputElement>(
      'input.hidden-button',
    );
    if (hiddenButton) hiddenButton.disabled = this.inactive;
  }

  /**
   * Sets the role and ARIA state on the rendered button or link, following
   * the value rules in the class comment. They're set here rather than bound
   * in the template because lit-plugin checks each `aria-*` binding against
   * that attribute's allowed values, which these string-typed properties
   * can't satisfy. A subclass that overrides this must call
   * `super.updated()`.
   */
  protected updated(changed: PropertyValues): void {
    super.updated(changed);

    const control = this.shadowRoot?.querySelector('[part="button"]');
    if (!control) return;

    const booleanAttrs: Partial<
      Record<(typeof CONTROL_ARIA)[number][0], boolean>
    > = {
      ariaChecked: this.ariaCheckedAttr,
      ariaDisabled: this.ariaDisabledAttr,
      ariaExpanded: this.ariaExpandedAttr,
      ariaBusy: this.ariaBusyAttr,
      ariaCurrent: this.ariaCurrentAttr,
    };
    // The component's own state, which no consumer value can turn off
    const forced: Partial<Record<(typeof CONTROL_ARIA)[number][0], boolean>> = {
      ariaDisabled: this.inactive,
      ariaBusy: this.loading,
    };

    for (const [prop, attr] of CONTROL_ARIA) {
      const value: unknown = this[prop];
      if (forced[prop]) {
        control.setAttribute(attr, 'true');
      } else if (value !== null && value !== undefined && value !== '') {
        control.setAttribute(attr, String(value));
      } else if (booleanAttrs[prop]) {
        control.setAttribute(attr, 'true');
      } else {
        control.removeAttribute(attr);
      }
    }
    if (this.href && this.inactive && !control.hasAttribute('role')) {
      control.setAttribute('role', 'link');
    }
  }

  /* Whether the button ignores activation: disabled, or busy loading */
  private get inactive(): boolean {
    return this.disabled || this.loading;
  }

  /* The classes the styles key off: mode, size and state */
  private get classes(): string {
    const mode = this.mode === 'transparent' ? 'ghost' : this.mode;
    return [
      'button',
      mode,
      `size-${this.size}`,
      this.disabled ? 'is-disabled' : '',
      this.loading ? 'is-loading' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  /* The native button to render */
  private get buttonTemplate(): TemplateResult {
    return html`<button
      part="button"
      class=${this.classes}
      aria-describedby=${this.description ? 'description' : nothing}
      @click=${this.handleInactiveClick}
    >
      ${this.contentTemplate}
    </button>`;
  }

  /*
   * A link styled as a button, for an href. While disabled or loading it has
   * no href, so no click, middle click or "Open in new tab" can follow it.
   * tabindex keeps it in the tab order, and updated() gives it the link role
   * the missing href takes away.
   */
  private get linkTemplate(): TemplateResult {
    return html`<a
      part="button"
      class=${this.classes}
      href=${this.inactive ? nothing : (this.href ?? '')}
      tabindex=${this.inactive ? '0' : nothing}
      target=${this.openLinksNewTab ? '_blank' : '_self'}
      rel=${ifDefined(this.openLinksNewTab ? 'noopener' : undefined)}
      aria-describedby=${this.description ? 'description' : nothing}
      @click=${this.handleInactiveClick}
      >${this.contentTemplate}</a
    >`;
  }

  /*
   * The description, in the shadow root because aria-describedby can't point
   * across it. Outside the button or link, so it isn't part of the name, and
   * hidden, since aria-describedby still reads a hidden element.
   */
  private get descriptionTemplate(): TemplateResult | typeof nothing {
    if (!this.description) return nothing;
    return html`<span id="description" hidden>${this.description}</span>`;
  }

  /*
   * The label, and over it while loading, the indicator. The label stays in
   * place but hidden, so the button keeps its width.
   */
  private get contentTemplate(): TemplateResult {
    return html`
      <span class="label"><slot></slot></span>
      ${this.loading ? this.loadingStateTemplate : nothing}
    `;
  }

  /* Content to render while button is loading */
  private get loadingStateTemplate(): TemplateResult {
    return html`
      <span class="loading-indicator">
        <ia-status-indicator mode="loading"></ia-status-indicator>
        ${this.loadingText}
      </span>
    `;
  }

  /**
   * A disabled or loading button stays focusable, so it gets clicks. Stopped
   * here, they never reach a listener on the element or the form.
   */
  private handleInactiveClick = (e: Event): void => {
    if (!this.inactive) return;
    e.preventDefault();
    e.stopPropagation();
  };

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
    if (this.type === 'button' || this.inactive) return;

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

          --donate-cta-text-color--: var(--donate-cta-text-color);
          --donate-cta-fill--: var(--donate-cta-fill);
          --donate-cta-border--: var(--donate-cta-border);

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

          /* Hover snaps; only the press moves. */
          --ia-button-transition--: var(
            --ia-button-transition,
            transform var(--ia-motion-duration-instant--)
              var(--ia-motion-easing-standard--)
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

        .button {
          --_height: var(--button-height--);
          /* A host's own height fits a layout it controls, so it stands on a
             touch screen too; the token heights get the 44px floor. */
          --_touch-min: var(
            --ia-theme-button-height,
            var(--ia-size-target-min--)
          );
          --_padding: var(--button-padding--);
          --_font-size: var(--font-size-standard--);
          --_press: var(--ia-motion-press-scale-default--);
          /* Hover and press lay this over the fill, so the label, icon and
             border keep their colors. A button with its own fill darkens on
             any surface. */
          --_state-color: var(--ia-color-hover-overlay-on-fill--);
          --_state-layer: linear-gradient(
            var(--_state-color),
            var(--_state-color)
          );

          /* The label and the loading indicator share one cell, so the
             button is as wide as the wider of the two. */
          display: inline-grid;
          grid-template-areas: 'stack';
          place-items: center;
          box-sizing: border-box;
          width: var(--button-width--);
          max-width: 100%;
          /* A minimum, not a height: a label longer than its container wraps
             inside the button instead of overflowing it. */
          min-height: var(--_height);
          margin: 0;
          padding: var(--_padding);
          border: var(--button-border-width--) solid transparent;
          border-radius: var(--button-border-radius--);
          background: none;
          color: inherit;

          font-family: var(--base-font-family--);
          font-size: var(--_font-size);
          font-weight: var(--ia-font-weight-regular--);
          line-height: var(--ia-font-line-height-tight--);
          text-align: center;
          text-decoration: none;
          /* break-word, not anywhere: anywhere also shrinks the host's
             min-content width, so a host in a tight flex row would break
             its label letter by letter. */
          overflow-wrap: break-word;
          text-wrap: balance;

          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
          transition: var(--ia-button-transition--);
        }

        .size-sm {
          --_height: var(--ia-size-control-sm--);
          --_touch-min: var(--ia-size-target-min--);
          --_padding: 0 var(--ia-space-4--);
        }

        .size-lg {
          --_height: var(--ia-size-control-lg--);
          --_touch-min: var(--ia-size-target-min--);
          --_padding: 0 var(--ia-space-6--);
          --_font-size: var(--ia-font-size-lg--);
        }

        /* Every token size is at least 44px tall to a finger. */
        @media (pointer: coarse) {
          .button {
            min-height: max(var(--_height), var(--_touch-min));
          }
        }

        .label,
        .loading-indicator {
          grid-area: stack;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--ia-space-1--);
          /* A link's hover underline doesn't reach into an inline-flex box
             when a host makes the part inline, as ia-reviews' message does. */
          text-decoration: inherit;
        }

        /* Full width, so slotted content with width: 100% fills the button.
           The label's own content stays centered. */
        .label {
          justify-self: stretch;
        }

        .is-loading .label {
          visibility: hidden;
        }

        .button:focus-visible {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus--);
          outline-offset: var(--ia-size-focus-ring-offset--);
        }

        .primary {
          color: var(--primary-cta-text-color--);
          background-color: var(--primary-cta-fill--);
          border-color: var(--primary-cta-border--);
        }

        /* Light, so it never outweighs the primary; the shadow is what
           sets it apart from ghost, which sits flat. */
        .secondary {
          color: var(--secondary-cta-text-color--);
          background-color: var(--secondary-cta-fill--);
          border-color: var(--secondary-cta-border--);
          box-shadow: var(--ia-shadow-raised--);
        }

        .danger {
          color: var(--danger-cta-text-color--);
          background-color: var(--danger-cta-fill--);
          border-color: var(--danger-cta-border--);
        }

        .warning {
          color: var(--warning-cta-text-color--);
          background-color: var(--warning-cta-fill--);
          border-color: var(--warning-cta-border--);
        }

        .donate {
          color: var(--donate-cta-text-color--);
          background-color: var(--donate-cta-fill--);
          border-color: var(--donate-cta-border--);
        }

        /* No boundary: the label or icon identifies it. */
        .ghost {
          border-width: 0;
        }

        .custom {
          color: var(--ia-button-custom-text-color--);
          background-color: var(--ia-button-custom-fill--);
          border-color: var(--ia-button-custom-border--);
        }

        /* :focus, not :focus-visible, so a clicked custom button keeps its
           active colors, as hosts that style it that way expect. */
        .custom:not(.is-disabled, .is-loading):is(
            :hover,
            :focus,
            :active,
            .active
          ) {
          color: var(--ia-button-custom-active-text-color--);
          background-color: var(--ia-button-custom-active-fill--);
          border-color: var(--ia-button-custom-active-border--);
        }

        /* Link mode keeps the default button height, so it lines up with
           the buttons beside it and --ia-theme-button-height still sets it. */
        .link,
        .danger-link {
          --_padding: 0;
          border-width: 0;
        }

        .link {
          color: var(--link-color--);
        }

        .danger-link {
          color: var(--color-danger--);
        }

        :host(.fit-content) .button {
          padding: 0;
          min-height: fit-content;
        }

        /* Ghost has no fill, so its layer follows the surface it sits on. */
        .ghost {
          --_state-color: var(--ia-color-hover-overlay--);
        }

        /* Hover is one layer over the fill, instantly. */
        .primary:hover,
        .secondary:hover,
        .danger:hover,
        .warning:hover,
        .donate:hover,
        .ghost:hover {
          background-image: var(--_state-layer);
        }

        .link:hover,
        .danger-link:hover {
          text-decoration: underline;
        }

        /* Press: the layer twice, and a squeeze sized so the edge travels
           about 1.5px. Links don't move. */
        .button:active {
          background-image: var(--_state-layer), var(--_state-layer);
          transform: scale(var(--_press));
        }

        .link:active,
        .danger-link:active,
        .custom:active {
          background-image: none;
          transform: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .button:active {
            transform: none;
          }
        }

        /* Disabled takes the disabled colors; the label stays legible. The
           disabled mode is the same look on a button that still works. */
        .is-disabled,
        .disabled {
          color: var(--disabled-cta-text-color--);
          background-color: var(--disabled-cta-fill--);
          border-color: var(--disabled-cta-border--);
          box-shadow: none;
        }

        .is-disabled:is(.link, .danger-link, .ghost) {
          color: var(--ia-color-text-disabled--);
          background: none;
        }

        /* Custom mode keeps the host's own colors when disabled, dimmed. */
        .is-disabled.custom {
          color: var(--ia-button-custom-text-color--);
          background-color: var(--ia-button-custom-fill--);
          border-color: var(--ia-button-custom-border--);
          opacity: 0.5;
        }

        /* Last, so no hover or press shows on a button that won't act.
           Keyed on its own state, not aria-disabled, which a consumer can
           also set on a button that still acts. */
        .button:is(.is-disabled, .is-loading) {
          cursor: not-allowed;
          transform: none;
          background-image: none;
          text-decoration: none;
        }

        .button.is-loading {
          cursor: progress;
        }

        ia-status-indicator {
          --ia-color-text-primary: currentColor;
        }
      `,
    ];
  }
}
