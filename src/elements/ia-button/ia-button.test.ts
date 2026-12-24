import { fixture } from '@open-wc/testing-helpers';
import { describe, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { html, render } from 'lit';

import type { IAButton } from './ia-button';
import './ia-button';

describe('IA button', () => {
  test('renders a basic button by default', async () => {
    const el = await fixture<IAButton>(html`<ia-button>Submit</ia-button>`);

    const button = el.shadowRoot?.querySelector('button');
    expect(button).to.exist;
    expect(button?.disabled).to.equal(false);
  });

  test('renders a link styled as a button if href provided', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button href="https://archive.org/foo">Go</ia-button>`,
    );

    const link = el.shadowRoot?.querySelector('a');
    expect(link).to.exist;
    expect(link?.href).to.equal('https://archive.org/foo');
    expect(link?.getAttribute('part')).to.equal('button');
    // One focus stop: no button nested inside the link.
    expect(el.shadowRoot?.querySelector('button')).to.not.exist;
  });

  test('includes a target="_blank" if requested', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button href="https://archive.org/foo" .openLinksNewTab=${true}>
        Go
      </ia-button>`,
    );

    const link = el.shadowRoot?.querySelector('a');
    expect(link).to.exist;
    expect(link?.target).to.equal('_blank');
    expect(link?.rel).to.equal('noopener');
  });

  test('uses target="_self" for links by default', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button href="https://archive.org/foo">Go</ia-button>`,
    );

    const link = el.shadowRoot?.querySelector('a');
    expect(link).to.exist;
    expect(link?.target).to.equal('_self');
  });

  test('displays slotted text within button', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button><span class="foo">Submit</span></ia-button>`,
    );

    const buttonText = el.shadowRoot
      ?.querySelector('slot')
      ?.assignedElements()[0];
    expect(buttonText).to.exist;
    expect(buttonText?.innerHTML).to.contain('Submit');
  });

  test('shows a loading state if requested', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button ?loading=${true}></ia-button>`,
    );

    const button = el.shadowRoot?.querySelector('button');
    expect(button?.getAttribute('aria-busy')).to.equal('true');
    expect(button?.getAttribute('aria-disabled')).to.equal('true');
    expect(button?.innerText).to.equal('');

    const loadingIndicator = button?.querySelector('.loading-indicator');
    expect(loadingIndicator).to.exist;
  });

  test('lets full-width slotted content fill a full-width button', async () => {
    const el = await fixture<IAButton>(html`
      <div style="width: 200px">
        <ia-button
          style="display: block; --ia-theme-button-width: 100%; --ia-theme-button-padding: 0; --ia-theme-button-border-width: 0"
        >
          <div style="width: 100%">Short</div>
        </ia-button>
      </div>
    `);
    const content = el.querySelector('ia-button > div')!;
    expect(content.getBoundingClientRect().width).to.equal(200);
  });

  test('keeps its width while loading', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button>Save Changes</ia-button>`,
    );
    const button = el.shadowRoot?.querySelector('button') as HTMLElement;
    const before = button.getBoundingClientRect().width;

    el.loading = true;
    await el.updateComplete;

    expect(button.getBoundingClientRect().width).to.equal(before);
  });

  test('shows text next to the loading indicator if requested', async () => {
    const el = await fixture<IAButton>(html`
      <ia-button ?loading=${true} .loadingText=${'Loading...'}>
        Submit
      </ia-button>
    `);

    const button = el.shadowRoot?.querySelector('button');
    expect(button?.getAttribute('aria-disabled')).to.equal('true');
    expect(button?.innerText).to.equal('Loading...');

    const loadingIndicator = button?.querySelector('.loading-indicator');
    expect(loadingIndicator).to.exist;
  });

  test('adds a hidden light DOM submit input if type set to submit', async () => {
    const el = await fixture<IAButton>(html`
      <ia-button type="submit"> Submit </ia-button>
    `);

    await el.updateComplete;

    const hiddenInput = el.querySelector('input[type="submit"]');
    expect(hiddenInput).to.exist;
  });

  test('submits its form when clicked', async () => {
    const form = await fixture<HTMLFormElement>(html`
      <form>
        <ia-button type="submit">Submit</ia-button>
      </form>
    `);
    const el = form.querySelector('ia-button') as IAButton;
    await el.updateComplete;

    let submits = 0;
    form.addEventListener('submit', e => {
      e.preventDefault();
      submits += 1;
    });
    el.click();

    expect(submits).to.equal(1);
  });

  test('does add a hidden light DOM reset input if type set to reset', async () => {
    const el = await fixture<IAButton>(html`
      <ia-button .type=${'reset'}>Clear</ia-button>
    `);

    await el.updateComplete;

    const hiddenInput = el.querySelector('input[type="reset"]');
    expect(hiddenInput).to.exist;
  });

  test('does not add a hidden light DOM input if type not set', async () => {
    const el = await fixture<IAButton>(html`<ia-button>Submit</ia-button>`);

    await el.updateComplete;

    const hiddenInput = el.querySelector('input[type="submit"]');
    expect(hiddenInput).not.to.exist;
  });

  test('does not add a hidden light DOM input if type set to button', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button .type=${'button'}>Submit</ia-button>`,
    );

    await el.updateComplete;

    const hiddenInput = el.querySelector('input[type="submit"]');
    expect(hiddenInput).not.to.exist;
  });

  test('disables the button if requested, keeping it in the tab order', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button ?disabled=${true}>Submit</ia-button>`,
    );

    const button = el.shadowRoot?.querySelector('button');
    expect(button?.getAttribute('aria-disabled')).to.equal('true');
    // aria-disabled rather than disabled, so a keyboard user can still reach
    // it and find out why it won't act (D-32).
    expect(button?.disabled).to.equal(false);
  });

  test('keeps the clicks of a disabled button from its listeners', async () => {
    const onClick = vi.fn();
    const el = await fixture<IAButton>(
      html`<ia-button ?disabled=${true} @click=${onClick}>Submit</ia-button>`,
    );

    el.shadowRoot?.querySelector('button')?.click();
    expect(onClick).not.toHaveBeenCalled();

    el.disabled = false;
    await el.updateComplete;
    el.shadowRoot?.querySelector('button')?.click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  test('does not submit its form while disabled or loading', async () => {
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    const form = await fixture<HTMLFormElement>(html`
      <form @submit=${onSubmit}>
        <ia-button type="submit" ?disabled=${true}>Submit</ia-button>
      </form>
    `);
    const el = form.querySelector('ia-button') as IAButton;
    await el.updateComplete;

    el.shadowRoot?.querySelector('button')?.click();
    el.disabled = false;
    el.loading = true;
    await el.updateComplete;
    el.shadowRoot?.querySelector('button')?.click();
    expect(onSubmit).not.toHaveBeenCalled();

    el.loading = false;
    await el.updateComplete;
    el.shadowRoot?.querySelector('button')?.click();
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  test('does not submit its form on Enter or el.click() while inactive', async () => {
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    const form = await fixture<HTMLFormElement>(html`
      <form @submit=${onSubmit}>
        <input name="q" />
        <ia-button type="submit" ?loading=${true}>Submit</ia-button>
      </form>
    `);
    const el = form.querySelector('ia-button') as IAButton;
    await el.updateComplete;

    // Enter in a field submits through the form's default button.
    form.querySelector('input')?.focus();
    await userEvent.keyboard('{Enter}');
    el.click();
    expect(onSubmit).not.toHaveBeenCalled();

    el.loading = false;
    await el.updateComplete;
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledOnce();
    el.click();
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  test('keeps a disabled ghost button flat', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button mode="ghost" ?disabled=${true}>Submit</ia-button>`,
    );
    const style = getComputedStyle(
      el.shadowRoot?.querySelector('button') as HTMLElement,
    );
    expect(style.backgroundColor).to.equal('rgba(0, 0, 0, 0)');
  });

  test('takes the disabled colors when disabled', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button ?disabled=${true}>Submit</ia-button>`,
    );
    const style = getComputedStyle(
      el.shadowRoot?.querySelector('button') as HTMLElement,
    );
    expect(style.backgroundColor).to.equal('rgb(102, 102, 102)');
    expect(style.color).to.equal('rgb(255, 255, 255)');
    expect(style.opacity).to.equal('1');
  });

  test("keeps a custom button's own colors when disabled, dimmed", async () => {
    const el = await fixture<IAButton>(
      html`<ia-button
        mode="custom"
        ?disabled=${true}
        style="--ia-button-custom-fill: rgb(1, 2, 3); --ia-button-custom-text-color: rgb(4, 5, 6)"
        >Save</ia-button
      >`,
    );
    const style = getComputedStyle(
      el.shadowRoot?.querySelector('button') as HTMLElement,
    );
    expect(style.backgroundColor).to.equal('rgb(1, 2, 3)');
    expect(style.color).to.equal('rgb(4, 5, 6)');
    expect(style.opacity).to.equal('0.5');
  });

  test("shows a custom button's active colors while it has focus, however it got it", async () => {
    const el = await fixture<IAButton>(
      html`<ia-button
        mode="custom"
        style="--ia-button-custom-fill: rgb(1, 2, 3); --ia-button-custom-active-fill: rgb(7, 8, 9)"
        >Save</ia-button
      >`,
    );
    const button = el.shadowRoot?.querySelector('button') as HTMLElement;
    // A mouse click focuses it without :focus-visible; moving away ends :hover.
    await userEvent.click(button);
    await userEvent.unhover(button);
    expect(button.matches(':focus')).to.equal(true);
    expect(getComputedStyle(button).backgroundColor).to.equal('rgb(7, 8, 9)');
  });

  test("carries the part's text decoration into the label", async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <style>
          .inline::part(button) {
            display: inline;
            text-decoration: underline;
          }
        </style>
        <ia-button class="inline" mode="link">write a review</ia-button>
      </div>`,
    );
    const el = wrapper.querySelector('ia-button') as IAButton;
    await el.updateComplete;
    const label = el.shadowRoot?.querySelector('.label') as HTMLElement;
    expect(getComputedStyle(label).textDecorationLine).to.equal('underline');
  });

  test('shows the progress cursor while loading', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button ?loading=${true}>Submit</ia-button>`,
    );
    const style = getComputedStyle(
      el.shadowRoot?.querySelector('button') as HTMLElement,
    );
    expect(style.cursor).to.equal('progress');
  });

  test.each([
    ['sm', 30],
    ['md', 36],
    ['lg', 44],
  ] as const)('is %s: %ipx tall', async (size, height) => {
    const el = await fixture<IAButton>(
      html`<ia-button .size=${size}>Go</ia-button>`,
    );
    const button = el.shadowRoot?.querySelector('button') as HTMLElement;
    expect(button.getBoundingClientRect().height).to.equal(height);
  });

  test('draws the donate mode in the donate colors', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button mode="donate">Donate</ia-button>`,
    );
    const style = getComputedStyle(
      el.shadowRoot?.querySelector('button') as HTMLElement,
    );
    expect(style.backgroundColor).to.equal('rgb(32, 112, 90)');
    expect(style.color).to.equal('rgb(255, 255, 255)');
  });

  test('treats transparent as the old name for ghost, with one warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await fixture<IAButton>(
      html`<ia-button mode="transparent">Share</ia-button>
        <ia-button mode="transparent">Copy</ia-button>`,
    );
    const button = el.shadowRoot?.querySelector('button');
    expect(button?.classList.contains('ghost')).to.be.true;
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).to.contain('mode="ghost"');
    warn.mockRestore();
  });

  test('keeps its label whole in a flex row too narrow for it', async () => {
    const row = await fixture<HTMLDivElement>(
      html`<div style="display: flex; width: 1px">
        <ia-button>Cancel</ia-button>
      </div>`,
    );
    const el = row.querySelector('ia-button') as IAButton;
    await el.updateComplete;

    const label = el.shadowRoot!.querySelector('button')!;
    // One line: the label breaks only at spaces, and has none.
    expect(label.getBoundingClientRect().height).to.be.below(
      2 * parseFloat(getComputedStyle(label).fontSize) + 2 * 16,
    );
    expect(el.getBoundingClientRect().width).to.be.above(30);
  });

  test('keeps the link mode at the default button height', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button mode="link">Display Reviews</ia-button>`,
    );
    const button = el.shadowRoot?.querySelector('button') as HTMLElement;
    expect(button.getBoundingClientRect().height).to.equal(36);
  });

  describe('role and ARIA state', () => {
    const forwarded = [
      ['role', 'role', 'menuitemcheckbox'],
      ['ariaChecked', 'aria-checked', 'false'],
      ['ariaDisabled', 'aria-disabled', 'true'],
      ['ariaHasPopup', 'aria-haspopup', 'menu'],
      ['ariaExpanded', 'aria-expanded', 'true'],
      ['ariaBusy', 'aria-busy', 'true'],
      ['ariaCurrent', 'aria-current', 'true'],
    ] as const;

    test.each(forwarded)(
      'sets %s on the button and not the host',
      async (prop, attr, value) => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el[prop] = value;
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute(attr)).to.equal(value);
        expect(el.hasAttribute(attr)).to.equal(false);
      },
    );

    test('leaves them all off the button when unset', async () => {
      const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);

      const button = el.shadowRoot?.querySelector('button');
      for (const [, attr] of forwarded) {
        expect(button?.hasAttribute(attr)).to.equal(false);
      }
      expect(button?.hasAttribute('aria-describedby')).to.equal(false);
    });

    test('removes one from the button when cleared', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button .ariaDisabled=${'true'}>Go</ia-button>`,
      );
      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-disabled')).to.equal('true');

      el.ariaDisabled = null;
      await el.updateComplete;
      expect(button?.hasAttribute('aria-disabled')).to.equal(false);

      el.ariaDisabled = '';
      await el.updateComplete;
      expect(button?.hasAttribute('aria-disabled')).to.equal(false);
    });

    test('sets a boolean false as "false"', async () => {
      const el = await fixture<IAButton>(html`<ia-button>Menu</ia-button>`);
      // An untyped binding such as `.ariaExpanded=${this.open}`
      (el as unknown as { ariaExpanded: boolean }).ariaExpanded = false;
      await el.updateComplete;

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-expanded')).to.equal('false');
    });

    test('leaves an attribute written on the host there', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button aria-disabled="true">Go</ia-button>`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(el.getAttribute('aria-disabled')).to.equal('true');
      expect(el.ariaDisabled).to.equal(null);
      expect(button?.hasAttribute('aria-disabled')).to.equal(false);
    });

    test('sets them on the link when there is an href', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" .ariaCurrent=${'page'}>Go</ia-button>`,
      );

      const link = el.shadowRoot?.querySelector('a');
      expect(link?.getAttribute('aria-current')).to.equal('page');
      expect(el.shadowRoot?.querySelector('button')).not.to.exist;
      expect(el.hasAttribute('aria-current')).to.equal(false);
    });

    test('keeps them when an href change re-renders the button', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button .ariaCurrent=${'true'}>Go</ia-button>`,
      );

      el.href = '/foo';
      await el.updateComplete;
      const linked = el.shadowRoot?.querySelector('a');
      expect(linked?.getAttribute('aria-current')).to.equal('true');

      el.href = undefined;
      await el.updateComplete;
      const unlinked = el.shadowRoot?.querySelector('button');
      expect(unlinked?.getAttribute('aria-current')).to.equal('true');
    });
  });

  describe('disabled and loading with ARIA state', () => {
    test('disabled sets aria-disabled even when ariaDisabled is "false"', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button ?disabled=${true} .ariaDisabled=${'false'}
          >Go</ia-button
        >`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-disabled')).to.equal('true');

      el.disabled = false;
      await el.updateComplete;
      expect(button?.getAttribute('aria-disabled')).to.equal('false');
    });

    test('loading sets aria-busy and aria-disabled, and clears them after', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button ?loading=${true}>Go</ia-button>`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-busy')).to.equal('true');
      expect(button?.getAttribute('aria-disabled')).to.equal('true');

      el.loading = false;
      await el.updateComplete;
      expect(button?.hasAttribute('aria-busy')).to.equal(false);
      expect(button?.hasAttribute('aria-disabled')).to.equal(false);
    });

    test('a disabled link has aria-disabled on the link', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" ?disabled=${true}>Go</ia-button>`,
      );

      const link = el.shadowRoot?.querySelector('a');
      expect(link?.getAttribute('aria-disabled')).to.equal('true');
    });

    test('a disabled link has no href but stays a focusable link', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" ?disabled=${true}>Go</ia-button>`,
      );

      const link = el.shadowRoot?.querySelector('a');
      expect(link?.hasAttribute('href')).to.equal(false);
      expect(link?.getAttribute('role')).to.equal('link');
      expect(link?.getAttribute('tabindex')).to.equal('0');
      el.focus();
      expect(el.shadowRoot?.activeElement).to.equal(link);
    });

    test('a loading link has no href either', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" ?loading=${true}>Go</ia-button>`,
      );

      expect(el.shadowRoot?.querySelector('a')?.hasAttribute('href')).to.equal(
        false,
      );
    });

    test('a re-enabled link gets its href back', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" ?disabled=${true}>Go</ia-button>`,
      );
      el.disabled = false;
      await el.updateComplete;

      const link = el.shadowRoot?.querySelector('a');
      expect(link?.getAttribute('href')).to.equal('/foo');
      expect(link?.hasAttribute('role')).to.equal(false);
      expect(link?.hasAttribute('tabindex')).to.equal(false);
    });

    test("a disabled link keeps the consumer's role", async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" ?disabled=${true} .role=${'menuitem'}
          >Go</ia-button
        >`,
      );

      expect(el.shadowRoot?.querySelector('a')?.getAttribute('role')).to.equal(
        'menuitem',
      );
    });

    test('ariaDisabled alone sets the attribute but lets clicks through', async () => {
      const onClick = vi.fn();
      const el = await fixture<IAButton>(
        html`<ia-button .ariaDisabled=${'true'} @click=${onClick}
          >Go</ia-button
        >`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-disabled')).to.equal('true');
      button?.click();
      expect(onClick).toHaveBeenCalledOnce();
    });
  });

  test('ariaDisabled alone keeps the enabled look', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button .ariaDisabled=${'true'}>Go</ia-button>`,
    );

    const button = el.shadowRoot!.querySelector('button')!;
    expect(getComputedStyle(button).cursor).to.equal('pointer');
  });

  describe('boolean ARIA attributes', () => {
    const booleans = [
      ['ariaChecked', 'aria-checked'],
      ['ariaDisabled', 'aria-disabled'],
      ['ariaExpanded', 'aria-expanded'],
      ['ariaBusy', 'aria-busy'],
      ['ariaCurrent', 'aria-current'],
    ] as const;

    describe.each(booleans)('%s', (prop, attr) => {
      const hostAttr = prop.toLowerCase();

      test('on sets "true" on the button', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el.toggleAttribute(hostAttr, true);
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute(attr)).to.equal('true');
        expect(el.hasAttribute(attr)).to.equal(false);
      });

      test('off sets nothing', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el.toggleAttribute(hostAttr, true);
        await el.updateComplete;
        el.toggleAttribute(hostAttr, false);
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.hasAttribute(attr)).to.equal(false);
      });

      test('unset sets nothing', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        const button = el.shadowRoot?.querySelector('button');
        expect(button?.hasAttribute(attr)).to.equal(false);
      });
    });

    test('take ? bindings', async () => {
      const on = true;
      const off = false;
      const el = await fixture<IAButton>(
        html`<ia-button ?ariaExpanded=${on} ?ariaDisabled=${off}
          >Go</ia-button
        >`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-expanded')).to.equal('true');
      expect(button?.hasAttribute('aria-disabled')).to.equal(false);
    });

    test('a string property wins over its boolean attribute', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button ariaCurrent .ariaCurrent=${'page'}>Go</ia-button>`,
      );
      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-current')).to.equal('page');

      el.removeAttribute('ariacurrent');
      await el.updateComplete;
      expect(el.ariaCurrent).to.equal('page');
      expect(button?.getAttribute('aria-current')).to.equal('page');

      el.ariaCurrent = null;
      el.setAttribute('ariacurrent', '');
      await el.updateComplete;
      expect(button?.getAttribute('aria-current')).to.equal('true');
    });

    test('a ? binding turns off when it re-renders false', async () => {
      const container = document.createElement('div');
      document.body.append(container);
      const template = (open: boolean) =>
        html`<ia-button ?ariaExpanded=${open}>Go</ia-button>`;

      render(template(true), container);
      const el = container.querySelector('ia-button') as IAButton;
      await el.updateComplete;
      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-expanded')).to.equal('true');

      render(template(false), container);
      await el.updateComplete;
      expect(button?.hasAttribute('aria-expanded')).to.equal(false);
      container.remove();
    });
  });

  describe('description', () => {
    test('describes the button', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button description="List full">My list</ia-button>`,
      );

      const button = el.shadowRoot?.querySelector('button');
      const describedBy = button?.getAttribute('aria-describedby');
      expect(describedBy).to.exist;

      const description = el.shadowRoot?.getElementById(describedBy!);
      expect(description?.textContent).to.equal('List full');
      expect(description?.hidden).to.equal(true);
    });

    test('describes the link when there is an href', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" description="List full"
          >My list</ia-button
        >`,
      );

      const link = el.shadowRoot?.querySelector('a');
      const describedBy = link?.getAttribute('aria-describedby');
      expect(el.shadowRoot?.getElementById(describedBy!)?.textContent).to.equal(
        'List full',
      );
    });

    test('is not part of the button, so not of its name', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button description="List full">My list</ia-button>`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.querySelector('#description')).not.to.exist;
    });

    test('updates and clears', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button description="List full">My list</ia-button>`,
      );
      el.description = 'Already added';
      await el.updateComplete;
      expect(
        el.shadowRoot?.getElementById('description')?.textContent,
      ).to.equal('Already added');

      el.description = '';
      await el.updateComplete;
      const button = el.shadowRoot?.querySelector('button');
      expect(button?.hasAttribute('aria-describedby')).to.equal(false);
      expect(el.shadowRoot?.getElementById('description')).not.to.exist;
    });
  });

  describe('focus', () => {
    test('focus() on the host focuses the button', async () => {
      const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);

      el.focus();

      const button = el.shadowRoot?.querySelector('button');
      expect(el.shadowRoot?.activeElement).to.equal(button);
      expect(document.activeElement).to.equal(el);
    });

    test('focus() on the host focuses the link when there is an href', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo">Go</ia-button>`,
      );

      el.focus();

      const link = el.shadowRoot?.querySelector('a');
      expect(el.shadowRoot?.activeElement).to.equal(link);
    });
  });

  describe('hover and press', () => {
    const buttonIn = async (mode: string, attrs = '') => {
      const host = document.createElement('div');
      host.innerHTML = `<ia-button mode="${mode}" ${attrs}>Delete</ia-button>`;
      const wrapper = await fixture<HTMLElement>(html`${host}`);
      const el = wrapper.querySelector('ia-button') as IAButton;
      await el.updateComplete;
      return el.shadowRoot!.querySelector('button') as HTMLElement;
    };

    test('darkens the fill with a layer and leaves the label alone', async () => {
      const button = await buttonIn('danger');
      const resting = getComputedStyle(button);
      const [color, border] = [resting.color, resting.borderColor];
      expect(resting.backgroundImage).to.equal('none');

      await userEvent.hover(button);
      const hovered = getComputedStyle(button);
      expect(hovered.backgroundImage).to.contain('rgba(0, 0, 0, 0.06)');
      expect(hovered.filter).to.equal('none');
      expect(hovered.color).to.equal(color);
      expect(hovered.borderColor).to.equal(border);
      await userEvent.unhover(button);
    });

    test("keeps a filled button's layer dark on dark chrome", async () => {
      const button = await buttonIn('danger', 'class="ia-inverse"');
      await userEvent.hover(button);
      expect(getComputedStyle(button).backgroundImage).to.contain(
        'rgba(0, 0, 0, 0.06)',
      );
      await userEvent.unhover(button);
    });

    test("lets a ghost button's layer follow dark chrome", async () => {
      const button = await buttonIn('ghost', 'class="ia-inverse"');
      await userEvent.hover(button);
      expect(getComputedStyle(button).backgroundImage).to.contain(
        'rgba(255, 255, 255, 0.12)',
      );
      await userEvent.unhover(button);
    });

    test('shows no layer on a disabled button', async () => {
      const button = await buttonIn('danger', 'disabled');
      await userEvent.hover(button);
      expect(getComputedStyle(button).backgroundImage).to.equal('none');
      await userEvent.unhover(button);
    });

    // A browser test can't hold a press, so the stylesheet is checked instead.
    test('never dims a button with a filter', async () => {
      const button = await buttonIn('danger');
      const host = (button.getRootNode() as ShadowRoot).host as IAButton;
      const css = (host.constructor as typeof IAButton).elementStyles
        .map(s => ('cssText' in s ? s.cssText : ''))
        .join('');
      expect(css).not.to.contain('brightness(');
      expect(css).to.contain(
        'background-image: var(--_state-layer), var(--_state-layer)',
      );
    });
  });

  describe('shadow root text nodes', () => {
    // A text node at the top of the shadow root renders as a space when the
    // host is display:inline, so there must be none.
    const textNodes = (el: IAButton) =>
      Array.from(el.shadowRoot!.childNodes).filter(
        node => node.nodeType === Node.TEXT_NODE,
      );

    test('has none for a plain button', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button style="display: inline">Write</ia-button>`,
      );
      expect(textNodes(el)).toHaveLength(0);
    });

    test('has none when wrapped in a link', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo">Write</ia-button>`,
      );
      expect(textNodes(el)).toHaveLength(0);
    });

    test('has none with a description', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button description="List full">Write</ia-button>`,
      );
      expect(textNodes(el)).toHaveLength(0);
    });
  });
});
