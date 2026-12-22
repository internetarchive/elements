import { fixture } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html, LitElement } from 'lit';
import { customElement } from '@src/utils/custom-element';

import { tokenStyles } from './tokens';

/** A component outside elements that takes the published tokens. */
@customElement('tokens-test-consumer')
class TokensTestConsumer extends LitElement {
  static styles = [tokenStyles];

  render() {
    return html`<slot></slot>`;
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

  test('sets --ia-unit for the page when the module loads', () => {
    expect(read(document.documentElement, '--ia-unit')).to.match(/px$/);
    expect(document.querySelector('[data-ia-unit-probe]')).to.not.equal(null);
  });
});
