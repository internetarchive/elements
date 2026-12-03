import { fixture } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html } from 'lit';

import { IAButton } from './ia-button';
import './ia-button';

describe('IA button', () => {
  test('renders a basic button by default', async () => {
    const el = await fixture<IAButton>(html`<ia-button>Submit</ia-button>`);

    const button = el.shadowRoot?.querySelector('button');
    expect(button).to.exist;
    expect(button?.disabled).to.equal(false);
  });

  test('renders a link around the button if href provided', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button href="https://archive.org/foo">Go</ia-button>`,
    );

    const link = el.shadowRoot?.querySelector('a');
    expect(link).to.exist;
    expect(link?.href).to.equal('https://archive.org/foo');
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
    expect(button?.disabled).to.equal(true);
    expect(button?.innerText).to.equal('');

    const loadingIndicator = button?.querySelector('.loading-indicator');
    expect(loadingIndicator).to.exist;
  });

  test('shows text next to the loading indicator if requested', async () => {
    const el = await fixture<IAButton>(html`
      <ia-button ?loading=${true} .loadingText=${'Loading...'}>
        Submit
      </ia-button>
    `);

    const button = el.shadowRoot?.querySelector('button');
    expect(button?.disabled).to.equal(true);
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
    form.addEventListener('submit', (e) => {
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

  test('disables the button if requested', async () => {
    const el = await fixture<IAButton>(
      html`<ia-button ?disabled=${true}>Submit</ia-button>`,
    );

    const button = el.shadowRoot?.querySelector('button');
    expect(button?.disabled).to.equal(true);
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
      'sets %s on the inner button and not the host',
      async (prop, attr, value) => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el[prop] = value;
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute(attr)).to.equal(value);
        expect(el.hasAttribute(attr)).to.equal(false);
      },
    );

    test('leaves them all off the inner button when unset', async () => {
      const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);

      const button = el.shadowRoot?.querySelector('button');
      for (const [, attr] of forwarded) {
        expect(button?.hasAttribute(attr)).to.equal(false);
      }
      expect(button?.hasAttribute('aria-describedby')).to.equal(false);
    });

    test('removes one from the inner button when cleared', async () => {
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

    test('sets them on the button inside a link too', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" .role=${'menuitem'}>Go</ia-button>`,
      );

      const button = el.shadowRoot?.querySelector('a button');
      expect(button?.getAttribute('role')).to.equal('menuitem');
    });

    test('keeps them when an href change re-renders the button', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button .ariaCurrent=${'true'}>Go</ia-button>`,
      );

      el.href = '/foo';
      await el.updateComplete;
      const linked = el.shadowRoot?.querySelector('a button');
      expect(linked?.getAttribute('aria-current')).to.equal('true');

      el.href = undefined;
      await el.updateComplete;
      const unlinked = el.shadowRoot?.querySelector('button');
      expect(unlinked?.getAttribute('aria-current')).to.equal('true');
    });
  });

  describe('ARIA attributes on the host', () => {
    const innerButton = (el: IAButton) =>
      el.shadowRoot?.querySelector('button');

    // [property, attribute it sets on the inner button]
    const simple = [
      ['ariaDisabled', 'aria-disabled'],
      ['ariaBusy', 'aria-busy'],
      ['ariaCurrent', 'aria-current'],
    ] as const;

    describe.each(simple)('%s', (prop, attr) => {
      const hostAttr = prop.toLowerCase();

      test('on sets "true" on the inner button, not as ARIA on the host', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el.toggleAttribute(hostAttr, true);
        await el.updateComplete;

        expect(el[prop]).to.equal('true');
        expect(innerButton(el)?.getAttribute(attr)).to.equal('true');
        expect(el.hasAttribute(attr)).to.equal(false);
      });

      test('off sets nothing', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el.toggleAttribute(hostAttr, true);
        await el.updateComplete;
        el.toggleAttribute(hostAttr, false);
        await el.updateComplete;

        expect(el[prop]).to.equal(null);
        expect(innerButton(el)?.hasAttribute(attr)).to.equal(false);
      });

      test('unset sets nothing', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        expect(el[prop]).to.equal(null);
        expect(innerButton(el)?.hasAttribute(attr)).to.equal(false);
      });
    });

    test('take ? bindings', async () => {
      const on = true;
      const el = await fixture<IAButton>(
        html`<ia-button ?ariaDisabled=${on} ?ariaBusy=${on} ?ariaCurrent=${on}
          >Go</ia-button
        >`,
      );

      const button = innerButton(el);
      expect(button?.getAttribute('aria-disabled')).to.equal('true');
      expect(button?.getAttribute('aria-busy')).to.equal('true');
      expect(button?.getAttribute('aria-current')).to.equal('true');
      expect(button?.disabled).to.equal(false);
    });

    test('take bare attributes and values', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button ariaCurrent="page" ariaHasPopup="menu" ariaBusy
          >Go</ia-button
        >`,
      );

      const button = innerButton(el);
      expect(button?.getAttribute('aria-current')).to.equal('page');
      expect(button?.getAttribute('aria-haspopup')).to.equal('menu');
      expect(button?.getAttribute('aria-busy')).to.equal('true');
    });

    test('the property and the attribute: the last one set wins', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button ariaCurrent>Go</ia-button>`,
      );
      el.ariaCurrent = 'page';
      await el.updateComplete;
      expect(innerButton(el)?.getAttribute('aria-current')).to.equal('page');

      el.setAttribute('ariacurrent', 'step');
      await el.updateComplete;
      expect(innerButton(el)?.getAttribute('aria-current')).to.equal('step');
    });

    test('loading sets aria-busy', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button ?loading=${true}>Go</ia-button>`,
      );
      expect(innerButton(el)?.getAttribute('aria-busy')).to.equal('true');

      el.loading = false;
      await el.updateComplete;
      expect(innerButton(el)?.hasAttribute('aria-busy')).to.equal(false);
    });

    describe('ariaExpanded', () => {
      test('on sets "true"', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button ?ariaExpanded=${true}>Go</ia-button>`,
        );
        expect(innerButton(el)?.getAttribute('aria-expanded')).to.equal('true');
        expect(el.hasAttribute('aria-expanded')).to.equal(false);
      });

      test('off or unset sets nothing on a button that is not a disclosure', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button ?ariaExpanded=${false}>Go</ia-button>`,
        );
        expect(innerButton(el)?.hasAttribute('aria-expanded')).to.equal(false);
      });

      test('off or unset is "false" on a disclosure', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button disclosure ?ariaExpanded=${true}>Go</ia-button>`,
        );
        expect(innerButton(el)?.getAttribute('aria-expanded')).to.equal('true');

        el.removeAttribute('ariaexpanded');
        await el.updateComplete;
        expect(innerButton(el)?.getAttribute('aria-expanded')).to.equal(
          'false',
        );

        el.disclosure = false;
        await el.updateComplete;
        expect(innerButton(el)?.hasAttribute('aria-expanded')).to.equal(false);
      });

      test('ariaHasPopup makes the button a disclosure', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button ariaHasPopup="menu" ?ariaExpanded=${false}
            >Menu</ia-button
          >`,
        );
        expect(innerButton(el)?.getAttribute('aria-expanded')).to.equal(
          'false',
        );

        el.ariaHasPopup = 'false';
        await el.updateComplete;
        expect(innerButton(el)?.hasAttribute('aria-expanded')).to.equal(false);
      });
    });

    describe('ariaChecked', () => {
      test('off or unset sets nothing without a checkable role', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button .role=${'menuitem'} ?ariaChecked=${false}
            >Go</ia-button
          >`,
        );
        expect(innerButton(el)?.hasAttribute('aria-checked')).to.equal(false);
      });

      test.each([
        'checkbox',
        'switch',
        'radio',
        'menuitemcheckbox',
        'menuitemradio',
      ])('is "true", then "false" when off, with role %s', async (role) => {
        const el = await fixture<IAButton>(
          html`<ia-button .role=${role} ?ariaChecked=${true}>Go</ia-button>`,
        );
        expect(innerButton(el)?.getAttribute('aria-checked')).to.equal('true');

        el.removeAttribute('ariachecked');
        await el.updateComplete;
        expect(innerButton(el)?.getAttribute('aria-checked')).to.equal('false');
        expect(el.hasAttribute('aria-checked')).to.equal(false);
      });

      test('takes "mixed"', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button .role=${'checkbox'} ariaChecked="mixed"
            >Go</ia-button
          >`,
        );
        expect(innerButton(el)?.getAttribute('aria-checked')).to.equal('mixed');
      });
    });

    describe('ariaHasPopup', () => {
      test('sets its value, then nothing once removed', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button ariaHasPopup="menu">Menu</ia-button>`,
        );
        expect(innerButton(el)?.getAttribute('aria-haspopup')).to.equal('menu');
        expect(innerButton(el)?.getAttribute('aria-expanded')).to.equal(
          'false',
        );
        expect(el.hasAttribute('aria-haspopup')).to.equal(false);

        el.removeAttribute('ariahaspopup');
        await el.updateComplete;
        expect(el.ariaHasPopup).to.equal(null);
        expect(innerButton(el)?.hasAttribute('aria-haspopup')).to.equal(false);
        expect(innerButton(el)?.hasAttribute('aria-expanded')).to.equal(false);
      });

      test('unset sets nothing', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        expect(innerButton(el)?.hasAttribute('aria-haspopup')).to.equal(false);
      });
    });

    test('a fresh disclosure is "false" with ariaExpanded never set', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button disclosure>Go</ia-button>`,
      );
      expect(innerButton(el)?.getAttribute('aria-expanded')).to.equal('false');
    });

    test('ariaChecked on still sets "true" without a checkable role', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button ariaChecked>Go</ia-button>`,
      );
      expect(innerButton(el)?.getAttribute('aria-checked')).to.equal('true');
    });

    test('a subclass keeps its own attributes and these', async () => {
      class IAButtonSubclass extends IAButton {
        static properties = { label: { type: String } };

        declare label: string;
      }
      customElements.define('ia-button-attr-subclass', IAButtonSubclass);

      const el = document.createElement(
        'ia-button-attr-subclass',
      ) as IAButtonSubclass;
      el.setAttribute('label', 'Hi');
      el.setAttribute('ariacurrent', '');
      document.body.append(el);
      await el.updateComplete;

      expect(el.label).to.equal('Hi');
      expect(innerButton(el)?.getAttribute('aria-current')).to.equal('true');
      el.remove();
    });

    test('sets them on the button inside a link too', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button href="/foo" ?ariaExpanded=${true} ?ariaCurrent=${true}
          >Go</ia-button
        >`,
      );

      const button = el.shadowRoot?.querySelector('a button');
      expect(button?.getAttribute('aria-expanded')).to.equal('true');
      expect(button?.getAttribute('aria-current')).to.equal('true');
      expect(
        el.shadowRoot?.querySelector('a')?.hasAttribute('aria-current'),
      ).to.equal(false);
    });
  });

  describe('description', () => {
    test('describes the inner button', async () => {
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
    test('focus() on the host focuses the inner button', async () => {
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

  describe('shadow root text nodes', () => {
    // A text node at the top of the shadow root renders as a space when the
    // host is display:inline, so there must be none.
    const textNodes = (el: IAButton) =>
      Array.from(el.shadowRoot!.childNodes).filter(
        (node) => node.nodeType === Node.TEXT_NODE,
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
