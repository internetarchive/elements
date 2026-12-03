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

    // [property, attribute, what `false` sets]
    const booleans = [
      ['ariaChecked', 'aria-checked', 'false'],
      ['ariaExpanded', 'aria-expanded', 'false'],
      ['ariaDisabled', 'aria-disabled', null],
      ['ariaBusy', 'aria-busy', null],
      ['ariaCurrent', 'aria-current', null],
    ] as const;

    describe.each(booleans)('%s as a boolean', (prop, attr, offValue) => {
      test('true sets "true" on the inner button and not the host', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el[prop] = true;
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute(attr)).to.equal('true');
        expect(el[prop]).to.equal('true');
        expect(el.hasAttribute(attr)).to.equal(false);
      });

      test(`false sets ${offValue === null ? 'nothing' : `"${offValue}"`}`, async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el[prop] = true;
        await el.updateComplete;
        el[prop] = false;
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute(attr)).to.equal(offValue);
        expect(el[prop]).to.equal(offValue);
        expect(el.hasAttribute(attr)).to.equal(false);
      });

      test.each([null, undefined, ''])(
        '%j after true sets nothing',
        async (unset) => {
          const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
          el[prop] = true;
          await el.updateComplete;
          el[prop] = unset;
          await el.updateComplete;

          const button = el.shadowRoot?.querySelector('button');
          expect(button?.hasAttribute(attr)).to.equal(false);
          expect(el[prop]).to.equal(null);
        },
      );

      test('is null and sets nothing when never set', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.hasAttribute(attr)).to.equal(false);
        expect(el[prop]).to.equal(null);
      });

      test('takes a value set before ia-button upgrades', async () => {
        // Where the browser has no native ARIA reflection, a value set before
        // the element is defined is an own property on the element.
        const tag = `ia-button-upgrade-${prop.toLowerCase()}`;
        const el = document.createElement(tag) as IAButton;
        Object.defineProperty(el, prop, {
          value: true,
          writable: true,
          configurable: true,
          enumerable: true,
        });
        document.body.append(el);
        customElements.define(tag, class extends IAButton {});
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(Object.prototype.hasOwnProperty.call(el, prop)).to.equal(false);
        expect(el[prop]).to.equal('true');
        expect(button?.getAttribute(attr)).to.equal('true');
        el.remove();
      });

      test('a string still sets that string', async () => {
        const el = await fixture<IAButton>(html`<ia-button>Go</ia-button>`);
        el[prop] = 'false';
        await el.updateComplete;

        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute(attr)).to.equal('false');
      });
    });

    test('takes boolean bindings in a template', async () => {
      const on = true;
      const off = false;
      const el = await fixture<IAButton>(
        html`<ia-button
          .role=${'switch'}
          .ariaChecked=${on}
          .ariaExpanded=${off}
          .ariaDisabled=${on}
          .ariaBusy=${off}
          .ariaCurrent=${on}
          >Go</ia-button
        >`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-checked')).to.equal('true');
      expect(button?.getAttribute('aria-expanded')).to.equal('false');
      expect(button?.getAttribute('aria-disabled')).to.equal('true');
      expect(button?.hasAttribute('aria-busy')).to.equal(false);
      expect(button?.getAttribute('aria-current')).to.equal('true');
    });

    test('keeps the token values for ariaCurrent and ariaChecked', async () => {
      const el = await fixture<IAButton>(
        html`<ia-button .ariaCurrent=${'page'} .ariaChecked=${'mixed'}
          >Go</ia-button
        >`,
      );

      const button = el.shadowRoot?.querySelector('button');
      expect(button?.getAttribute('aria-current')).to.equal('page');
      expect(button?.getAttribute('aria-checked')).to.equal('mixed');
    });

    describe('loading', () => {
      test('sets aria-busy="true" while loading', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button ?loading=${true}>Go</ia-button>`,
        );
        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute('aria-busy')).to.equal('true');
        expect(el.ariaBusy).to.equal(null);

        el.loading = false;
        await el.updateComplete;
        expect(button?.hasAttribute('aria-busy')).to.equal(false);
      });

      test('ariaBusy false keeps loading from setting it', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button ?loading=${true} .ariaBusy=${false}>Go</ia-button>`,
        );
        const button = el.shadowRoot?.querySelector('button');
        expect(button?.hasAttribute('aria-busy')).to.equal(false);
        expect(el.ariaBusy).to.equal(null);

        el.ariaBusy = null;
        await el.updateComplete;
        expect(button?.getAttribute('aria-busy')).to.equal('true');

        el.ariaBusy = false;
        await el.updateComplete;
        expect(button?.hasAttribute('aria-busy')).to.equal(false);
      });

      test('an ariaBusy string wins over loading', async () => {
        const el = await fixture<IAButton>(
          html`<ia-button ?loading=${true} .ariaBusy=${'false'}>Go</ia-button>`,
        );
        const button = el.shadowRoot?.querySelector('button');
        expect(button?.getAttribute('aria-busy')).to.equal('false');
      });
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
