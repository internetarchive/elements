import { fixture, oneEvent } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import type { IAOTPInput } from './ia-otp-input';
import './ia-otp-input';

describe('IA OTP Input', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders 6 inputs by default', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    expect(inputs?.length).to.equal(6);
  });

  test('renders more inputs if requested', async () => {
    const el = await fixture<IAOTPInput>(
      html`<ia-otp-input .numChars=${10}></ia-otp-input>`,
    );

    const inputs = el.shadowRoot?.querySelectorAll('input');
    expect(inputs?.length).to.equal(10);
  });

  test('adds the one-time-passcode autocomplete attribute to only the first input', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    expect(inputs?.[0].autocomplete).to.equal('one-time-code');
    expect(inputs?.[1].autocomplete).to.equal('off');
  });

  test('uses numeric keyboard by default', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    expect(inputs?.[0].inputMode).to.equal('numeric');
  });

  test('uses regular keyboard if other characters allowed', async () => {
    const el = await fixture<IAOTPInput>(
      html`<ia-otp-input .numericOnly=${false}></ia-otp-input>`,
    );

    const inputs = el.shadowRoot?.querySelectorAll('input');
    expect(inputs?.[0].inputMode).to.equal('text');
  });

  test('shifts focus to next input if character entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined)
      .mockResolvedValue(undefined);

    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: '1' }));

    expect(firstInput.value).to.equal('1');
    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('shifts focus as usual if falsey number like 0 entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: '0' }));

    expect(firstInput.value).to.equal('0');
    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('does not allow non-alphanumeric entry', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: ' ' }));

    expect(firstInput.value).to.equal('');
    expect(focusSpy).toHaveBeenCalledTimes(0);
  });

  test('does not allow non-numeric entry by default', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: 'A' }));

    expect(firstInput.value).to.equal('');
    expect(focusSpy).toHaveBeenCalledTimes(0);
  });

  test('does allow letter input if numericOnly is false', async () => {
    const el = await fixture<IAOTPInput>(
      html`<ia-otp-input .numericOnly=${false}></ia-otp-input>`,
    );

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: 'A' }));

    expect(firstInput.value).to.equal('A');
    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('replaces existing character with new character on input', async () => {
    const el = await fixture<IAOTPInput>(
      html`<ia-otp-input .numericOnly=${false}></ia-otp-input>`,
    );

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    firstInput.value = 'A';
    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: 'B' }));

    expect(firstInput.value).to.equal('B');
    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('does not replace existing character with new character if invalid second char entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    firstInput.value = '1';
    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: 'B' }));

    expect(firstInput.value).to.equal('1');
    expect(focusSpy).toHaveBeenCalledTimes(0);
  });

  test('does not shift focus if value is empty', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: '' }));

    expect(focusSpy).toHaveBeenCalledTimes(0);
  });

  test('shifts focus backwards if backspace entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi.spyOn(firstInput, 'focus').mockResolvedValue(undefined);

    const backspaceEvent = new KeyboardEvent('keydown', {
      code: 'Backspace',
      key: 'Backspace',
      charCode: 8,
      keyCode: 8,
      view: window,
      bubbles: true,
    });
    secondInput.dispatchEvent(backspaceEvent);

    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('shifts focus backwards if delete entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi.spyOn(firstInput, 'focus').mockResolvedValue(undefined);

    const backspaceEvent = new KeyboardEvent('keydown', {
      code: 'Delete',
      key: 'Delete',
      charCode: 46,
      keyCode: 46,
      view: window,
      bubbles: true,
    });
    secondInput.dispatchEvent(backspaceEvent);

    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('deletes only focused char if input filled and delete entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;

    firstInput.value = '1';
    secondInput.value = '2';
    const backspaceEvent = new KeyboardEvent('keydown', {
      code: 'Delete',
      key: 'Delete',
      charCode: 46,
      keyCode: 46,
      view: window,
      bubbles: true,
    });
    secondInput.dispatchEvent(backspaceEvent);

    expect(secondInput.value).to.equal('');
    expect(firstInput.value).to.equal('1');
  });

  test('deletes previous char if input not filled and delete entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;

    firstInput.value = '1';
    secondInput.value = '';
    const backspaceEvent = new KeyboardEvent('keydown', {
      code: 'Delete',
      key: 'Delete',
      charCode: 46,
      keyCode: 46,
      view: window,
      bubbles: true,
    });
    secondInput.dispatchEvent(backspaceEvent);

    expect(secondInput.value).to.equal('');
    expect(firstInput.value).to.equal('');
  });

  test('shifts focus forwards and selects existing value if tab entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const selectSpy = vi
      .spyOn(firstInput, 'select')
      .mockResolvedValue(undefined);

    const tabEvent = new KeyboardEvent('keydown', {
      code: 'Tab',
      key: 'Tab',
      charCode: 9,
      keyCode: 9,
      view: window,
      bubbles: true,
    });
    firstInput.dispatchEvent(tabEvent);

    expect(selectSpy).toHaveBeenCalledOnce();
  });

  test('shifts focus forwards if right arrow entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0];
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(secondInput, 'focus')
      .mockResolvedValue(undefined);

    const arrowEvent = new KeyboardEvent('keydown', {
      code: 'ArrowRight',
      key: 'ArrowRight',
      charCode: 39,
      keyCode: 39,
      view: window,
      bubbles: true,
    });
    firstInput?.dispatchEvent(arrowEvent);

    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('shifts focus backwards if left arrow entered', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');

    const firstInput = inputs?.[0] as HTMLInputElement;
    const secondInput = inputs?.[1] as HTMLInputElement;
    const focusSpy = vi.spyOn(firstInput, 'focus').mockResolvedValue(undefined);

    const arrowEvent = new KeyboardEvent('keydown', {
      code: 'ArrowLeft',
      key: 'ArrowLeft',
      charCode: 37,
      keyCode: 37,
      view: window,
      bubbles: true,
    });
    secondInput?.dispatchEvent(arrowEvent);

    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('fills as many inputs as possible if content is pasted', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const firstInput = inputs?.[0] as HTMLInputElement;

    const pastedData = new DataTransfer();
    pastedData.setData('text/plain', '12345');

    firstInput.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: pastedData }),
    );

    expect(firstInput.value).to.equal('1');
    expect(inputs?.[1].value).to.equal('2');
    expect(inputs?.[2].value).to.equal('3');
    expect(inputs?.[3].value).to.equal('4');
    expect(inputs?.[4].value).to.equal('5');
    expect(inputs?.[5].value).to.equal('');
  });

  test('fills as many inputs as possible if multiple characters are inputted (i.e. autofilled) into first input', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const firstInput = inputs?.[0] as HTMLInputElement;

    firstInput.dispatchEvent(new InputEvent('beforeinput', { data: '12345' }));

    expect(firstInput.value).to.equal('1');
    expect(inputs?.[1].value).to.equal('2');
    expect(inputs?.[2].value).to.equal('3');
    expect(inputs?.[3].value).to.equal('4');
    expect(inputs?.[4].value).to.equal('5');
    expect(inputs?.[5].value).to.equal('');
  });

  test('shifts focus as usual following paste', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const firstInput = inputs?.[0] as HTMLInputElement;
    const focusSpy = vi
      .spyOn(inputs?.[5] as HTMLInputElement, 'focus')
      .mockResolvedValue(undefined);

    const pastedData = new DataTransfer();
    pastedData.setData('text/plain', '12345');

    firstInput.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: pastedData }),
    );

    expect(inputs?.[5].value).to.equal('');
    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('overrides existing values on paste', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const secondInput = inputs?.[1] as HTMLInputElement;

    (inputs?.[4] as HTMLInputElement).value = '8';

    const pastedData = new DataTransfer();
    pastedData.setData('text/plain', '12345');

    secondInput.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: pastedData }),
    );

    expect(inputs?.[4].value).to.equal('5');
  });

  test('ignores any non-alphanumeric characters on paste', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const firstInput = inputs?.[0] as HTMLInputElement;

    const pastedData = new DataTransfer();
    pastedData.setData('text/plain', '123*&4(( _5');

    firstInput.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: pastedData }),
    );

    expect(firstInput.value).to.equal('1');
    expect(inputs?.[1].value).to.equal('2');
    expect(inputs?.[2].value).to.equal('3');
    expect(inputs?.[3].value).to.equal('4');
    expect(inputs?.[4].value).to.equal('5');
    expect(inputs?.[5].value).to.equal('');
  });

  test('triggers submission if all inputs filled by paste', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const firstInput = inputs?.[0] as HTMLInputElement;

    const pastedData = new DataTransfer();
    pastedData.setData('text/plain', '123456');

    const eventPromise = oneEvent(el, 'codeSubmitted');

    firstInput.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: pastedData }),
    );

    const { detail } = await eventPromise;
    expect(detail).to.equal('123456');
  });

  test('triggers submission if all inputs filled by paste, plus extra digits', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const firstInput = inputs?.[0] as HTMLInputElement;

    const pastedData = new DataTransfer();
    pastedData.setData('text/plain', '1234569273192756123');

    const eventPromise = oneEvent(el, 'codeSubmitted');

    firstInput.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: pastedData }),
    );

    const { detail } = await eventPromise;
    expect(detail).to.equal('123456');
  });

  test('capitalizes all characters on submit if alphanumeric allowed', async () => {
    const el = await fixture<IAOTPInput>(
      html`<ia-otp-input .numericOnly=${false}></ia-otp-input>`,
    );

    const inputs = el.shadowRoot?.querySelectorAll('input');
    const firstInput = inputs?.[0] as HTMLInputElement;

    const pastedData = new DataTransfer();
    pastedData.setData('text/plain', '1a3B56');

    const eventPromise = oneEvent(el, 'codeSubmitted');

    firstInput.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: pastedData }),
    );

    const { detail } = await eventPromise;
    expect(detail).to.equal('1A3B56');
  });

  test('triggers submission if all inputs filled manually', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const submitFn = vi.fn(() => undefined);
    el.addEventListener('codeSubmitted', submitFn);
    const eventPromise = oneEvent(el, 'codeSubmitted');

    const inputs = el.shadowRoot?.querySelectorAll('input');
    inputs?.forEach(input => {
      input.dispatchEvent(new InputEvent('beforeinput', { data: '0' }));
    });

    const { detail } = await eventPromise;
    expect(detail).to.equal('000000');
    expect(submitFn).toHaveBeenCalledOnce();
  });

  test('does not trigger submission if not all inputs filled', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);

    const submitFn = vi.fn(() => undefined);
    el.addEventListener('codeSubmitted', submitFn);

    const inputs = el.shadowRoot?.querySelectorAll('input');
    inputs?.forEach(input => {
      if (!input.id.includes('3')) {
        input.value = '0';
        input.dispatchEvent(new InputEvent('beforeinput', { data: '0' }));
      }
    });

    expect(submitFn).toHaveBeenCalledTimes(0);
  });

  test('supports clearing all inputs via prefill value property', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);
    const inputs = el.shadowRoot?.querySelectorAll('input');
    inputs?.forEach(input => {
      input.value = '1';
    });

    el.prefillValue = '';
    await el.updateComplete;

    expect(inputs?.[0].value).to.equal('');
    expect(inputs?.[1].value).to.equal('');
    expect(inputs?.[2].value).to.equal('');
    expect(inputs?.[3].value).to.equal('');
    expect(inputs?.[4].value).to.equal('');
    expect(inputs?.[5].value).to.equal('');
  });

  test('supports filling multiple inputs via prefill value property', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);
    const inputs = el.shadowRoot?.querySelectorAll('input');

    el.prefillValue = '23456';
    await el.updateComplete;

    expect(inputs?.[0].value).to.equal('2');
    expect(inputs?.[1].value).to.equal('3');
    expect(inputs?.[2].value).to.equal('4');
    expect(inputs?.[3].value).to.equal('5');
    expect(inputs?.[4].value).to.equal('6');
    expect(inputs?.[5].value).to.equal('');
  });

  test('does not throw if prefill value property is set to a non-string value', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);
    const inputs = el.shadowRoot?.querySelectorAll('input');

    el.prefillValue = 23456 as unknown as string;
    await el.updateComplete;

    expect(inputs?.[0].value).to.equal('2');
    expect(inputs?.[1].value).to.equal('3');
    expect(inputs?.[2].value).to.equal('4');
    expect(inputs?.[3].value).to.equal('5');
    expect(inputs?.[4].value).to.equal('6');
    expect(inputs?.[5].value).to.equal('');
  });

  test('returns focus to first character if inputs cleared', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);
    const inputs = el.shadowRoot?.querySelectorAll('input');
    inputs?.forEach(input => {
      input.value = '1';
    });

    const firstInput = inputs?.[0] as HTMLInputElement;
    const focusSpy = vi.spyOn(firstInput, 'focus').mockResolvedValue(undefined);

    el.prefillValue = '';
    await el.updateComplete;

    expect(focusSpy).toHaveBeenCalledOnce();
  });

  test('supports disabling of inputs via disabled property', async () => {
    const el = await fixture<IAOTPInput>(html`<ia-otp-input></ia-otp-input>`);
    const inputs = el.shadowRoot?.querySelectorAll('input');

    el.disabled = true;
    await el.updateComplete;

    expect(inputs?.[0].disabled).to.be.true;
    expect(inputs?.[1].disabled).to.be.true;
    expect(inputs?.[2].disabled).to.be.true;
    expect(inputs?.[3].disabled).to.be.true;
    expect(inputs?.[4].disabled).to.be.true;
    expect(inputs?.[5].disabled).to.be.true;
  });

  describe('with letters allowed', () => {
    const setup = async () => {
      const el = await fixture<IAOTPInput>(
        html`<ia-otp-input .numericOnly=${false}></ia-otp-input>`,
      );
      const submitFn = vi.fn();
      el.addEventListener('codeSubmitted', e =>
        submitFn((e as CustomEvent<string>).detail),
      );
      const inputs = [
        ...(el.shadowRoot?.querySelectorAll('input') ?? []),
      ] as HTMLInputElement[];
      const values = () => inputs.map(input => input.value).join('|');
      return { el, inputs, submitFn, values };
    };

    const paste = (input: HTMLInputElement, text: string) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData('text/plain', text);
      input.dispatchEvent(new ClipboardEvent('paste', { clipboardData }));
    };

    /** Sets the type directly, since Chromium blanks types it doesn't fire itself */
    const inputEvent = (type: string, data: string, inputType: string) => {
      const event = new InputEvent(type, { data, cancelable: true });
      Object.defineProperty(event, 'inputType', { value: inputType });
      return event;
    };

    /** Mimics a keyboard that composes: the browser inserts the text regardless */
    const compose = (
      input: HTMLInputElement,
      data: string,
      inputType = 'insertCompositionText',
    ) => {
      const before = inputEvent('beforeinput', data, inputType);
      input.dispatchEvent(before);
      expect(before.defaultPrevented).to.equal(false);
      input.value += data;
      input.dispatchEvent(inputEvent('input', data, inputType));
    };

    test.each([
      ['the code alone', 'K7WQ3X'],
      ['a lowercase code', 'k7wq3x'],
      ['a code with separators', ' K7W-Q3X '],
      ['the email subject', 'K7WQ3X is your Internet Archive code'],
      ['a sentence ending in the code', 'Your code is K7WQ3X.'],
      ['a code split by a space', 'K7W Q3X'],
      ['a sentence with other six-letter words', 'Please submit K7WQ3X'],
      ['a sentence that repeats the code', 'K7WQ3X is your code: K7WQ3X'],
      [
        'the email body',
        'A code was requested for jane85@example.com on archive.org.\n\n  K7WQ3X\n\nThis code will expire in 10 minutes.',
      ],
    ])('submits the code when pasting %s', async (_name, text) => {
      const { inputs, submitFn } = await setup();
      paste(inputs[0], text);
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test('finds a code with no digits in a sentence', async () => {
      const { inputs, submitFn } = await setup();
      paste(inputs[0], 'Please enter KBWQRX');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('KBWQRX');
    });

    test.each([
      ['a sentence with no code', 'Please enter your code below'],
      ['a sentence with an email address', 'Sent to jane85@example.com'],
      ['a sentence with two possible codes', 'ORDER 202612 code K7WQ3X'],
      ['short words that add up to a code', 'my code'],
      ['a word longer than a code', 'Password1'],
    ])('does not fill or submit when pasting %s', async (_name, text) => {
      const { inputs, submitFn, values } = await setup();
      paste(inputs[0], text);
      expect(submitFn).not.toHaveBeenCalled();
      expect(values()).to.equal('|||||');
    });

    test('submits the same code again once the inputs have been cleared', async () => {
      const { el, inputs, submitFn } = await setup();
      paste(inputs[0], 'K7WQ3X');
      paste(inputs[0], 'K7WQ3X');
      expect(submitFn).toHaveBeenCalledOnce();

      el.prefillValue = '';
      await el.updateComplete;
      paste(inputs[0], 'K7WQ3X');
      expect(submitFn).toHaveBeenCalledTimes(2);
    });

    test('puts each composed character in its own input and submits once', async () => {
      const { inputs, submitFn, values } = await setup();
      [...'k7wq3x'].forEach((char, i) => compose(inputs[i], char));
      expect(values()).to.equal('k|7|w|q|3|x');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test('submits once when the keyboard commits the last character', async () => {
      const { inputs, submitFn } = await setup();
      [...'k7wq3x'].forEach((char, i) => compose(inputs[i], char));
      compose(inputs[5], 'X');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test('submits once when the last character is committed the way Safari does', async () => {
      const { inputs, submitFn } = await setup();
      [...'k7wq3x'].forEach((char, i) => compose(inputs[i], char));
      compose(inputs[5], '', 'deleteCompositionText');
      compose(inputs[5], 'x', 'insertFromComposition');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test('handles a keyboard that resends earlier characters', async () => {
      const { inputs, submitFn, values } = await setup();
      ['k', 'k7', 'k7w', 'k7wq', 'k7wq3', 'k7wq3x'].forEach((text, i) =>
        compose(inputs[i], text),
      );
      expect(values()).to.equal('k|7|w|q|3|x');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test.each([
      ['on its own', 'b'],
      ['after the old one', '7b'],
      ['before the old one', 'b7'],
    ])(
      'replaces a character when the new one is composed %s',
      async (_name, text) => {
        const { inputs, values } = await setup();
        [...'k7w'].forEach((char, i) => compose(inputs[i], char));
        compose(inputs[1], text);
        expect(values()).to.equal('k|b|w|||');
      },
    );

    test('spreads several composed characters over the next inputs', async () => {
      const { el, inputs, values } = await setup();
      compose(inputs[1], 'k7w');
      expect(values()).to.equal('|k|7|w||');
      expect(el.shadowRoot?.activeElement).to.equal(inputs[4]);
    });

    test('ignores composed characters that are not allowed', async () => {
      const { inputs, values } = await setup();
      compose(inputs[0], 'k');
      compose(inputs[0], 'é');
      compose(inputs[1], 'é');
      expect(values()).to.equal('k|||||');
    });

    test('finds the code in a composed sentence', async () => {
      const { inputs, submitFn } = await setup();
      compose(inputs[0], 'your code is K7WQ3X');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test.each(['password', 'my code'])(
      'does not fill or submit composed text like "%s"',
      async text => {
        const { inputs, submitFn, values } = await setup();
        compose(inputs[0], text);
        expect(submitFn).not.toHaveBeenCalled();
        expect(values()).to.equal('|||||');
      },
    );

    test('accepts a code with repeated characters', async () => {
      const { inputs, submitFn } = await setup();
      [...'kk7k7w'].forEach((char, i) => compose(inputs[i], char));
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('KK7K7W');
    });

    test('deletes when the keyboard sends no Backspace keydown', async () => {
      const { inputs, values } = await setup();
      compose(inputs[0], 'k');
      inputs[1].dispatchEvent(
        new InputEvent('beforeinput', { inputType: 'deleteContentBackward' }),
      );
      expect(values()).to.equal('|||||');
    });

    test('deletes when a keyboard that resends earlier characters removes one', async () => {
      const { el, inputs, submitFn, values } = await setup();
      ['k', 'k7', 'k7w', 'k7wq', 'k7wq4'].forEach((text, i) =>
        compose(inputs[i], text),
      );

      compose(inputs[5], 'k7wq');
      expect(values()).to.equal('k|7|w|q||');
      expect(el.shadowRoot?.activeElement).to.equal(inputs[4]);

      compose(inputs[4], 'k7wq3');
      compose(inputs[5], 'k7wq3x');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test('deletes down to one character when earlier ones are resent', async () => {
      const { inputs, values } = await setup();
      ['k', 'k7', 'k7w'].forEach((text, i) => compose(inputs[i], text));
      compose(inputs[3], 'k7');
      expect(values()).to.equal('k|7||||');
      compose(inputs[2], 'k');
      expect(values()).to.equal('k|||||');
    });

    test('ignores the same composed text sent twice', async () => {
      const { inputs, submitFn, values } = await setup();
      [...'k7wq'].forEach((char, i) => compose(inputs[i], char));
      compose(inputs[4], '3x');
      compose(inputs[5], '3x');
      expect(values()).to.equal('k|7|w|q|3|x');
      expect(submitFn).toHaveBeenCalledExactlyOnceWith('K7WQ3X');
    });

    test.each([
      ['two inputs', 'k7wq', 'abcd'],
      ['one input', 'k7wq3', 'mnp'],
    ])(
      'ignores composed text too long for the %s left',
      async (_name, typed, text) => {
        const { inputs, submitFn, values } = await setup();
        [...typed].forEach((char, i) => compose(inputs[i], char));
        const before = values();
        compose(inputs[typed.length], text);
        expect(values()).to.equal(before);
        expect(submitFn).not.toHaveBeenCalled();
      },
    );

    test('submits the same code again after its last character is deleted and retyped', async () => {
      const { inputs, submitFn } = await setup();
      paste(inputs[0], 'K7WQ3X');
      inputs[5].dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Backspace' }),
      );
      compose(inputs[5], 'x');
      expect(submitFn).toHaveBeenCalledTimes(2);

      compose(inputs[5], '');
      compose(inputs[5], 'x');
      expect(submitFn).toHaveBeenCalledTimes(3);
    });

    test('turns off autocorrect and capitalizes on-screen keyboards', async () => {
      const { inputs } = await setup();
      expect(inputs[0].getAttribute('autocapitalize')).to.equal('characters');
      expect(inputs[0].getAttribute('autocorrect')).to.equal('off');
      expect(inputs[0].spellcheck).to.equal(false);
    });
  });
});
