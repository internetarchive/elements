import { fixture } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html, LitElement } from 'lit';
import { customElement } from '@src/utils/custom-element';

import { tokenStyles } from './tokens';
import { applyIaUnit, iaUnitFromDefaultFontSize } from './unit';

/** A component outside elements that takes the published tokens. */
@customElement('tokens-test-consumer')
class TokensTestConsumer extends LitElement {
  static styles = [tokenStyles];

  render() {
    return html`<slot></slot>
      <div class="ia-inverse"></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tokens-test-consumer': TokensTestConsumer;
  }
}

const read = (el: Element, name: string) =>
  getComputedStyle(el).getPropertyValue(name).trim();

const consumerIn = async (style: string) => {
  const section = await fixture<HTMLElement>(
    html`<section style=${style}>
      <tokens-test-consumer></tokens-test-consumer>
    </section>`,
  );
  return section.querySelector('tokens-test-consumer')!;
};

describe('tokenStyles in a consumer', () => {
  test('gives the shadow root each alias at its token value', async () => {
    const el = await consumerIn('');
    expect(read(el, '--ia-color-text-link--')).to.equal('#3a4fd6');
    expect(read(el, '--ia-color-palette-blue-600--')).to.equal('#3a4fd6');
  });

  test('takes a public name set on an ancestor below the root', async () => {
    const el = await consumerIn('--ia-color-text-link: red');
    expect(read(el, '--ia-color-text-link--')).to.equal('red');
  });

  test('takes a 1.x hook set on an ancestor below the root', async () => {
    const el = await consumerIn('--ia-theme-link-color: green');
    expect(read(el, '--ia-color-text-link--')).to.equal('green');
  });

  test('puts the public name ahead of the 1.x hook', async () => {
    const el = await consumerIn(
      '--ia-theme-link-color: green; --ia-color-text-link: red',
    );
    expect(read(el, '--ia-color-text-link--')).to.equal('red');
  });

  test('ignores a palette value set on an ancestor', async () => {
    const el = await consumerIn('--ia-color-palette-blue-600: black');
    expect(read(el, '--ia-color-text-link--')).to.equal('#3a4fd6');
  });

  test('re-points the text and border aliases on an inverse host', async () => {
    const el = await consumerIn('');
    expect(read(el, '--ia-color-text-primary--')).to.equal('#2c2c2c');
    el.classList.add('ia-inverse');
    expect(read(el, '--ia-color-text-primary--')).to.equal('#ffffff');
    expect(read(el, '--ia-border-control--')).to.equal('1px solid #aaaaaa');
    el.classList.remove('ia-inverse');
    el.dataset.iaSurface = 'inverse';
    expect(read(el, '--ia-color-text-primary--')).to.equal('#ffffff');
  });

  test('keeps the on-fill overlay dark on an inverse host', async () => {
    const el = await consumerIn('');
    el.classList.add('ia-inverse');
    expect(read(el, '--ia-color-hover-overlay--')).to.equal(
      'rgb(255 255 255 / 0.12)',
    );
    expect(read(el, '--ia-color-hover-overlay-on-fill--')).to.equal(
      'rgb(0 0 0 / 0.06)',
    );
  });

  test('re-points them inside an inverse part of the shadow root', async () => {
    const el = await consumerIn('');
    const dark = el.shadowRoot!.querySelector('.ia-inverse')!;
    expect(read(dark, '--ia-color-text-primary--')).to.equal('#ffffff');
    expect(read(el, '--ia-color-text-primary--')).to.equal('#2c2c2c');
  });
});

describe('--ia-unit', () => {
  test('is 1px at the default font size, set when the module loads', () => {
    expect(read(document.documentElement, '--ia-unit')).to.equal('1px');
    expect(document.querySelectorAll('[data-ia-unit-probe]').length).to.equal(
      1,
    );
  });

  test("doesn't follow the page's root font size", () => {
    const root = document.documentElement;
    const before = root.style.fontSize;
    root.style.fontSize = '62.5%';
    try {
      applyIaUnit();
      expect(read(root, '--ia-unit')).to.equal('1px');
    } finally {
      root.style.fontSize = before;
    }
  });

  test('adds no second probe or stylesheet when applied again', () => {
    const sheets = document.adoptedStyleSheets.length;
    applyIaUnit();
    expect(document.querySelectorAll('[data-ia-unit-probe]').length).to.equal(
      1,
    );
    expect(document.adoptedStyleSheets.length).to.equal(sheets);
  });

  test("grows with the reader's default font size", () => {
    expect(iaUnitFromDefaultFontSize(16)).to.equal('1px');
    expect(iaUnitFromDefaultFontSize(20)).to.equal('1.25px');
  });
});
