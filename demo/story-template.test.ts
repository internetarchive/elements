import { fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import type { StoryTemplate } from './story-template';
import './story-template';

/**
 * Sets the hash without firing hashchange, so a fixture created afterwards
 * picks it up as its initial view.
 */
function setHash(hash: string) {
  window.history.replaceState(null, '', hash);
}

function clearHash() {
  window.history.replaceState(
    null,
    '',
    window.location.pathname + window.location.search,
  );
}

type Highlighter = HTMLElement & { code: string };

describe('StoryTemplate', () => {
  describe('importCode', () => {
    test('includes both side-effect and named import when elementClassName is provided', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template
          elementTag="ia-button"
          elementClassName="IAButton"
        ></story-template>
      `);

      const importHighlighter = el.shadowRoot?.querySelectorAll(
        'syntax-highlighter',
      )[0] as Highlighter;
      expect(importHighlighter).to.exist;

      const code: string = importHighlighter.code;
      expect(code).to.include(
        "import '@internetarchive/elements/ia-button/ia-button';",
      );
      expect(code).to.include(
        "import { IAButton } from '@internetarchive/elements/ia-button/ia-button';",
      );
    });

    test('includes only the side-effect import when elementClassName is not provided', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      const importHighlighter = el.shadowRoot?.querySelectorAll(
        'syntax-highlighter',
      )[0] as Highlighter;
      expect(importHighlighter).to.exist;

      const code: string = importHighlighter.code;
      expect(code).to.equal(
        "import '@internetarchive/elements/ia-button/ia-button';",
      );
    });

    test('uses importPath for an element nested inside another component', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template
          elementTag="ia-donation-section"
          elementClassName="IADonationSection"
          importPath="ia-donation-form/form-elements/ia-donation-section"
        ></story-template>
      `);

      const importHighlighter = el.shadowRoot?.querySelectorAll(
        'syntax-highlighter',
      )[0] as Highlighter;
      expect(importHighlighter).to.exist;

      const code: string = importHighlighter.code;
      expect(code).to.include(
        "import '@internetarchive/elements/ia-donation-form/form-elements/ia-donation-section';",
      );
      expect(code).to.include(
        "import { IADonationSection } from '@internetarchive/elements/ia-donation-form/form-elements/ia-donation-section';",
      );
      expect(code).to.not.include('ia-donation-section/ia-donation-section');
    });

    test('has no leading or trailing whitespace', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template
          elementTag="ia-button"
          elementClassName="IAButton"
        ></story-template>
      `);

      const importHighlighter = el.shadowRoot?.querySelectorAll(
        'syntax-highlighter',
      )[0] as Highlighter;
      const code: string = importHighlighter.code;
      expect(code).to.equal(code.trim());
    });
  });

  describe('cssCode', () => {
    test('does not render styling section when stringifiedStyles is not set', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      // Only import + usage highlighters; styling section is absent when cssCode is empty
      const highlighters =
        el.shadowRoot?.querySelectorAll('syntax-highlighter');
      expect(highlighters?.length).to.equal(2);
    });

    test('renders CSS block with element tag wrapping the styles', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      Reflect.set(el, 'stringifiedStyles', 'color: red;');
      await el.updateComplete;

      const highlighters =
        el.shadowRoot?.querySelectorAll('syntax-highlighter');
      expect(highlighters?.length).to.equal(3);

      const stylingHighlighter = highlighters?.[2] as Highlighter;
      expect(stylingHighlighter.code).to.equal('ia-button {\n color: red;\n}');
    });

    test('has no trailing whitespace on any line', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      Reflect.set(el, 'stringifiedStyles', '--my-var: blue;');
      await el.updateComplete;

      const highlighters =
        el.shadowRoot?.querySelectorAll('syntax-highlighter');
      const code: string = (highlighters?.[2] as Highlighter).code;
      for (const line of code.split('\n')) {
        expect(line).to.equal(line.trimEnd());
      }
    });
  });

  describe('Details toggle', () => {
    test('#details has collapsed class on initial render', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      const details = el.shadowRoot?.querySelector('#details');
      expect(details?.classList.contains('collapsed')).to.be.true;
      expect(details?.classList.contains('expanded')).to.be.false;
    });

    test('clicking .details-toggle removes collapsed class from #details', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      const toggleBtn = el.shadowRoot?.querySelector(
        '.details-toggle',
      ) as HTMLButtonElement;
      expect(toggleBtn).to.exist;

      toggleBtn.click();
      await el.updateComplete;

      const details = el.shadowRoot?.querySelector('#details');
      expect(details?.classList.contains('collapsed')).to.be.false;
      expect(details?.classList.contains('expanded')).to.be.true;
    });

    test('clicking .details-toggle a second time restores collapsed class', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      const toggleBtn = el.shadowRoot?.querySelector(
        '.details-toggle',
      ) as HTMLButtonElement;
      const details = el.shadowRoot?.querySelector('#details');

      toggleBtn.click();
      await el.updateComplete;
      expect(details?.classList.contains('collapsed')).to.be.false;
      expect(details?.classList.contains('expanded')).to.be.true;

      toggleBtn.click();
      await el.updateComplete;
      expect(details?.classList.contains('collapsed')).to.be.true;
      expect(details?.classList.contains('expanded')).to.be.false;
    });
  });

  describe('Details in the focused view', () => {
    afterEach(() => {
      clearHash();
    });

    const detailsFor = (el: StoryTemplate) =>
      el.shadowRoot?.querySelector('#details');

    test('starts expanded when the hash focuses this element', async () => {
      setHash('#elem-ia-button');
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      expect(detailsFor(el)?.classList.contains('expanded')).to.be.true;
    });

    test('starts collapsed when the hash focuses a different element', async () => {
      setHash('#elem-ia-combo-box');
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      expect(detailsFor(el)?.classList.contains('collapsed')).to.be.true;
    });

    test('starts collapsed for a hash that names no element', async () => {
      setHash('#some-other-anchor');
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      expect(detailsFor(el)?.classList.contains('collapsed')).to.be.true;
    });

    const maxHeightFor = (el: StoryTemplate) => {
      const highlighter = el.shadowRoot?.querySelector(
        'syntax-highlighter',
      ) as HTMLElement;
      return getComputedStyle(highlighter)
        .getPropertyValue('--syntax-max-height')
        .trim();
    };

    test('lets the code snippets run full height when focused', async () => {
      setHash('#elem-ia-button');
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      expect(maxHeightFor(el)).to.equal('none');
    });

    test('keeps the code snippets capped when not focused', async () => {
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      expect(maxHeightFor(el)).to.equal('5.5rem');
    });

    test('leaves a section the reader closed alone on later renders', async () => {
      setHash('#elem-ia-button');
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);
      expect(detailsFor(el)?.classList.contains('expanded')).to.be.true;

      const toggleBtn = el.shadowRoot?.querySelector(
        '.details-toggle',
      ) as HTMLButtonElement;
      toggleBtn.click();
      await el.updateComplete;
      expect(detailsFor(el)?.classList.contains('collapsed')).to.be.true;

      el.elementClassName = 'IAButton';
      await el.updateComplete;
      expect(detailsFor(el)?.classList.contains('collapsed')).to.be.true;
    });
  });

  describe('Settings and Styles layout', () => {
    test('stacks them on a phone, so neither is squeezed to half the width', async () => {
      // The test browser's frame is phone-sized, which is what puts the
      // stylesheet's narrow rule in play here.
      expect(
        window.matchMedia('(max-width: 640px)').matches,
        'this test needs a phone-width frame',
      ).to.be.true;
      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);
      const grid = el.shadowRoot?.querySelector('.two-col') as HTMLElement;
      const columns = getComputedStyle(grid).gridTemplateColumns.split(' ');
      expect(columns).to.have.length(1);
    });
  });

  describe('Copy buttons', () => {
    afterEach(() => {
      vi.restoreAllMocks();
      vi.useRealTimers();
    });

    test('clicking the import copy button changes button text to "Copied!"', async () => {
      vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);

      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      const importCopyBtn = el.shadowRoot?.querySelectorAll(
        '.copy-btn',
      )[0] as HTMLButtonElement;
      expect(importCopyBtn.textContent?.trim()).to.equal('Copy');

      importCopyBtn.click();
      // Flush the clipboard promise microtasks before awaiting re-render
      await Promise.resolve();
      await Promise.resolve();
      await el.updateComplete;

      expect(importCopyBtn.textContent?.trim()).to.equal('Copied!');
    });

    test('button text resets to "Copy" after 2 seconds', async () => {
      vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);

      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      // Start fake timers only after fixture is ready to avoid interfering with setup
      vi.useFakeTimers();

      const importCopyBtn = el.shadowRoot?.querySelectorAll(
        '.copy-btn',
      )[0] as HTMLButtonElement;
      importCopyBtn.click();

      await Promise.resolve();
      await Promise.resolve();
      await el.updateComplete;

      expect(importCopyBtn.textContent?.trim()).to.equal('Copied!');

      vi.advanceTimersByTime(2000);
      await el.updateComplete;

      expect(importCopyBtn.textContent?.trim()).to.equal('Copy');
    });

    test('clipboard failure leaves button text as "Copy" without throwing', async () => {
      vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(
        new Error('Permission denied'),
      );

      const el = await fixture<StoryTemplate>(html`
        <story-template elementTag="ia-button"></story-template>
      `);

      const importCopyBtn = el.shadowRoot?.querySelectorAll(
        '.copy-btn',
      )[0] as HTMLButtonElement;
      expect(importCopyBtn.textContent?.trim()).to.equal('Copy');

      // Should not throw
      importCopyBtn.click();
      await Promise.resolve();
      await Promise.resolve();
      await el.updateComplete;

      expect(importCopyBtn.textContent?.trim()).to.equal('Copy');
    });
  });

  describe('disconnectedCallback', () => {
    afterEach(() => {
      vi.useRealTimers();
      vi.restoreAllMocks();
    });

    test('clears the copy timeout when element is disconnected', async () => {
      vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);

      const container = await fixture<HTMLDivElement>(html`
        <div>
          <story-template elementTag="ia-button"></story-template>
        </div>
      `);

      const el = container.querySelector('story-template') as StoryTemplate;
      const importCopyBtn = el.shadowRoot?.querySelectorAll(
        '.copy-btn',
      )[0] as HTMLButtonElement;

      importCopyBtn.click();
      await Promise.resolve();
      await Promise.resolve();
      await el.updateComplete;

      expect(importCopyBtn.textContent?.trim()).to.equal('Copied!');

      // Start fake timers, then disconnect — disconnectedCallback should clearTimeout
      vi.useFakeTimers();
      container.removeChild(el);

      // Advancing past the 2-second reset should produce no errors since timeout was cleared
      expect(() => vi.advanceTimersByTime(3000)).not.to.throw();
      expect(container.querySelector('story-template')).to.be.null;
    });
  });

  test('applies settings to the element inside a demo wrapper', async () => {
    const el = await fixture<StoryTemplate>(html`
      <story-template elementTag="ia-button">
        <div slot="demo"><ia-button></ia-button></div>
      </story-template>
    `);
    Reflect.get(el, 'handlePropsApplied').call(el, {
      detail: {
        stringifiedProps: '.title=${"x"}',
        appliedProps: [{ propName: 'title', value: 'x' }],
      },
    });
    expect(el.querySelector<HTMLElement>('ia-button')!.title).to.equal('x');
  });
});
