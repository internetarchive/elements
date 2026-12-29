import type { TemplateResult, CSSResultGroup, PropertyValues } from 'lit';
import { html, LitElement, css } from 'lit';
import { property, queryAll } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import themeStyles from '@src/themes/theme-styles';

/**
 * Custom event options for the component
 */
const Events = {
  CodeSubmitted: 'codeSubmitted',
};

const NUMERIC_REGEX = /^[0-9]+$/;
const ALPHANUMERIC_REGEX = /^[a-zA-Z0-9]+$/;

/* Input types for composed text. Safari commits it with the last two */
const COMPOSED_INPUT_TYPES = [
  'insertCompositionText',
  'deleteCompositionText',
  'insertFromComposition',
];

/**
 * Renders an input for OTP entry, which combines a series of separate
 * inputs into one, shifting focus as needed and handling paste and backspace
 * events.
 */
@customElement('ia-otp-input')
export class IAOTPInput extends LitElement {
  /* An optional value to prefill the inputs with */
  @property({ type: String })
  prefillValue?: string;

  /* Whether to disable all inputs */
  @property({ type: Boolean })
  disabled: boolean = false;

  /* Number of characters to expect for the passcode */
  @property({ type: Number })
  numChars: number = 6;

  /* Whether to restrict entry to numeric characters */
  @property({ type: Boolean })
  numericOnly: boolean = true;

  /* Regex for allowed characters. Updates based on numeric only */
  @property({ type: Object })
  private allowedChars: RegExp = NUMERIC_REGEX;

  /* Array of OTP inputs */
  @queryAll('input')
  private inputs!: NodeListOf<HTMLInputElement>;

  /* The last code submitted, until a character is deleted or all are cleared. Keeps a code from being sent twice */
  private submittedCode?: string;

  /* What the focused input held before the browser inserted composed text */
  private charBeforeComposing: string = '';

  /* The latest composed text, to tell when a keyboard resends it with characters removed */
  private lastComposed: string = '';

  render(): TemplateResult {
    return html`
      ${[...Array(this.numChars).keys()].map(
        i =>
          html`<input
            id="OTP-input-${i}"
            part="input"
            type="text"
            autocomplete=${i === 0 ? 'one-time-code' : 'off'}
            inputmode=${this.numericOnly ? 'numeric' : 'text'}
            autocapitalize=${this.numericOnly ? 'off' : 'characters'}
            autocorrect="off"
            spellcheck="false"
            ?disabled=${this.disabled}
            @beforeinput=${this.handleInput}
            @input=${this.handleComposedInput}
            @paste=${this.handlePaste}
            @keydown=${this.handleKeydown}
          />`,
      )}
    `;
  }

  protected firstUpdated(): void {
    this.inputs[0].focus();
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('numericOnly')) {
      this.allowedChars = this.numericOnly ? NUMERIC_REGEX : ALPHANUMERIC_REGEX;
    }

    if (changed.has('prefillValue') && this.prefillValue !== undefined) {
      this.fillInputs(this.prefillValue);
      this.prefillValue = undefined;
    }
  }

  /* Shifts forward on input */
  private handleInput(e: InputEvent): void {
    const input = e.target as HTMLInputElement;

    // Browsers don't let composed text be cancelled, so it's handled once
    // it lands in the input
    if (this.isComposedInput(e)) {
      this.charBeforeComposing = input.value;
      return;
    }

    e.preventDefault();

    this.lastComposed = '';

    // On-screen keyboards can delete without sending a Backspace keydown
    if (e.inputType === 'deleteContentBackward') {
      this.deleteFrom(input);
      return;
    }

    const addedValue = e.data;

    if (!addedValue) return;
    if (addedValue.length > 1) {
      this.fillInputs(addedValue);
      return;
    }
    if (!this.allowedChars.test(addedValue)) return;

    input.value = addedValue;
    const next = input.nextElementSibling as HTMLInputElement;
    if (next) next.focus();

    this.submitIfInputsFilled();
  }

  /* Whether the event is from a keyboard that composes text, as many on-screen ones do */
  private isComposedInput(e: InputEvent): boolean {
    return e.isComposing || COMPOSED_INPUT_TYPES.includes(e.inputType);
  }

  /**
   * Tidies up composed text the browser inserted, leaving one character per input
   */
  private handleComposedInput(e: InputEvent): void {
    if (!this.isComposedInput(e)) return;

    const input = e.target as HTMLInputElement;
    const composed = e.data ?? '';
    input.value = composed ? this.charBeforeComposing : '';

    // Safari sends this just before it commits the same text, so nothing was
    // deleted by the user
    if (e.inputType === 'deleteCompositionText') return;

    const previous = this.lastComposed;
    this.lastComposed = composed;

    if (composed === '') {
      this.submittedCode = undefined;
      return;
    }

    if (composed.length >= this.numChars) {
      this.fillInputs(composed);
      return;
    }

    const inputs = [...this.inputs];
    const start = inputs.indexOf(input);
    const existingText = inputs
      .slice(0, start + 1)
      .map(({ value }) => value)
      .join('')
      .toUpperCase();

    const isResentOrShortened =
      previous.length > 1 &&
      existingText.endsWith(previous.toUpperCase()) &&
      previous.toUpperCase().startsWith(composed.toUpperCase());
    if (isResentOrShortened) {
      this.deleteLastChars(input, previous.length - composed.length);
      return;
    }

    const chars = this.dropExistingChars(
      this.filterChars(composed),
      existingText,
    );
    const boxesLeft = inputs.length - start;
    if (chars.length === 0 || chars.length > boxesLeft) return;

    const targets = inputs.slice(start, start + chars.length);
    targets.forEach((target, i) => (target.value = chars[i]));

    const next = inputs[start + targets.length];
    if (next) next.focus();

    this.submitIfInputsFilled();
  }

  /**
   * Drops characters that are already in the inputs. Composed text is resent in full on
   * each keystroke, so it can include the focused input's old character and earlier ones.
   */
  private dropExistingChars(
    composed: string[],
    existingText: string,
  ): string[] {
    const composedText = composed.join('').toUpperCase();
    const oldChar = this.charBeforeComposing.toUpperCase();

    for (let count = composed.length - 1; count > 0; count--) {
      if (existingText.endsWith(composedText.slice(0, count)))
        return composed.slice(count);
    }

    const endsWithOldChar =
      composed.length > 1 && oldChar !== '' && composedText.endsWith(oldChar);
    return endsWithOldChar ? composed.slice(0, -1) : composed;
  }

  /* Performs special actions associated with some keys */
  private handleKeydown(e: KeyboardEvent): void {
    const input = e.target as HTMLInputElement;
    const key = e.key;
    const prev = input.previousElementSibling as HTMLInputElement | null;
    const next = input.nextElementSibling as HTMLInputElement | null;

    switch (key) {
      case 'Backspace':
      case 'Delete':
        e.preventDefault();
        this.lastComposed = '';
        this.deleteFrom(input);
        break;
      case 'Tab':
        input.select();
        break;
      case 'ArrowRight':
      case 'Right':
        e.preventDefault();
        if (next) next.focus();
        break;
      case 'ArrowLeft':
      case 'Left':
        e.preventDefault();
        if (prev) prev.focus();
        break;
    }
  }

  /* Clears the input, or the previous one if it's already empty, and shifts back */
  private deleteFrom(input: HTMLInputElement): void {
    this.submittedCode = undefined;

    const prev = input.previousElementSibling as HTMLInputElement | null;
    if (prev) prev.focus();

    if (input.value !== '') {
      input.value = '';
    } else if (prev) {
      prev.value = '';
    }
  }

  /* Deletes the given number of characters, working back from the input */
  private deleteLastChars(input: HTMLInputElement, count: number): void {
    const inputs = [...this.inputs];
    const lastFilled = inputs.indexOf(input) - (input.value === '' ? 1 : 0);

    for (let i = 0; i < count; i++) {
      const target = inputs[lastFilled - i];
      if (!target) return;
      this.submittedCode = undefined;
      target.value = '';
      target.focus();
    }
  }

  /**
   * Transmits pasted data to the input-filling function
   */
  private handlePaste(e: ClipboardEvent): void {
    e.preventDefault();

    const pastedText = e.clipboardData?.getData('text');
    if (pastedText) this.fillInputs(pastedText);
  }

  /**
   * Fills as many inputs as possible with the specified value, starting from the beginning.
   * Submits the result if enough characters are filled.
   */
  private fillInputs(value: string) {
    if (value === '') this.clearInputs();

    const charsToFill = this.extractCode(value);

    if (charsToFill.length === 0) return;
    charsToFill.forEach(
      (char, i) => ((this.inputs[i] as HTMLInputElement).value = char),
    );

    if (charsToFill.length === this.numChars) {
      this.triggerSubmit(charsToFill.join(''));
      this.inputs[this.numChars - 1].focus();
      return;
    }

    const next = this.inputs[charsToFill.length];
    next.focus();
  }

  /**
   * Picks out the characters to fill from a value that may have other text around the code,
   * e.g. a sentence copied from an email. When letters are allowed, most words could be
   * mistaken for a code, so in a longer text only a single uppercase match counts.
   */
  private extractCode(value: string): string[] {
    const chars = this.filterChars(value);
    if (this.numericOnly) return chars.slice(0, this.numChars);

    const words = value.split(/[^a-zA-Z0-9]+/).filter(word => word !== '');
    const fits = chars.length <= this.numChars;
    if (words.length <= 1) return fits ? chars : [];

    const isUppercase = (text: string) => text === text.toUpperCase();
    if (fits) return isUppercase(value) ? chars : [];

    const candidates = new Set(
      words.filter(word => word.length === this.numChars && isUppercase(word)),
    );
    return candidates.size === 1 ? [...candidates][0].split('') : [];
  }

  /* Splits a value into characters, dropping any that aren't allowed */
  private filterChars(value: string): string[] {
    return value.split('').filter(char => this.allowedChars.test(char));
  }

  /** Clears all inputs and returns focus to first input */
  private clearInputs(): void {
    this.submittedCode = undefined;
    this.lastComposed = '';
    this.inputs.forEach(input => (input.value = ''));
    this.inputs[0].focus();
  }

  /** Checks whether all inputs are filled and submits if so */
  private submitIfInputsFilled(): void {
    const code: string[] = [];
    this.inputs.forEach(input => {
      if (input.value) code.push(input.value);
    });

    if (code.length === this.numChars) this.triggerSubmit(code.join(''));
  }

  /* Submits code */
  private triggerSubmit(value: string): void {
    const code = this.numericOnly ? value : value.toUpperCase();
    if (code === this.submittedCode) return;
    this.submittedCode = code;

    this.dispatchEvent(
      new CustomEvent(Events.CodeSubmitted, {
        detail: code,
        bubbles: true,
        composed: true,
      }),
    );
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          --primary-text-color--: var(--primary-text-color);
          --font-size-lg--: var(--font-size-lg);
        }

        :host {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          gap: var(--ia-space-1--);
        }

        /* Each box is an input, so it follows the input spec: the control
           border, the default radius and the shared focus ring. */
        input {
          box-sizing: content-box;
          color: var(--primary-text-color--);
          background-color: var(--ia-color-surface-raised--);
          font-size: var(--font-size-lg--);
          width: var(--font-size-lg--);
          font-weight: var(--ia-font-weight-bold--);
          height: calc(var(--font-size-lg--) + var(--ia-space-4--));
          text-align: center;
          text-transform: uppercase;
          padding: 0;
          /* Shrinks to fit a narrow container rather than overflow it. */
          min-width: 0;
          border: var(--ia-border-control--);
          border-radius: var(--ia-radius-default--);
        }

        input:hover {
          border-color: var(--ia-color-text-primary--);
        }

        /* Over the border, inside the edge, like every text field. */
        input:focus-visible {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus--);
          outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        }
      `,
    ];
  }
}
