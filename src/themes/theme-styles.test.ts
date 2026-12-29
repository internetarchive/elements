import { fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test } from 'vitest';
import { html, LitElement, type CSSResult } from 'lit';
import { customElement } from '@src/utils/custom-element';

import themeStyles from './theme-styles';
import { tokenStyles } from './tokens';

@customElement('theme-styles-test-element')
class ThemeStylesTestElement extends LitElement {
  static styles = themeStyles;

  render() {
    return html`<div class="ia-inverse"></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'theme-styles-test-element': ThemeStylesTestElement;
  }
}

const read = (el: Element, name: string) =>
  getComputedStyle(el).getPropertyValue(name).trim();

describe('themeStyles', () => {
  afterEach(() => {
    document.documentElement.style.removeProperty(
      '--ia-color-palette-gray-850',
    );
    document.documentElement.style.removeProperty('--ia-color-text-link');
  });

  test('defaults each alias to its token value', async () => {
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element></theme-styles-test-element>`,
    );
    expect(read(el, '--ia-color-text-primary--')).to.equal('#2c2c2c');
    expect(read(el, '--primary-text-color')).to.equal('#2c2c2c');
    expect(read(el, '--link-color')).to.equal('#3a4fd6');
  });

  test('picks up a token set on the page', async () => {
    document.documentElement.style.setProperty('--ia-color-text-link', 'red');
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element></theme-styles-test-element>`,
    );
    expect(read(el, '--link-color')).to.equal('red');
  });

  test('ignores a palette value set on the page, since primitives are private', async () => {
    document.documentElement.style.setProperty(
      '--ia-color-palette-gray-850',
      'black',
    );
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element></theme-styles-test-element>`,
    );
    expect(read(el, '--ia-color-text-primary--')).to.equal('#2c2c2c');
  });

  test('lets a 1.x --ia-theme-* hook set the token', async () => {
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element
        style="--ia-theme-link-color: green"
      ></theme-styles-test-element>`,
    );
    expect(read(el, '--ia-color-text-link--')).to.equal('green');
    expect(read(el, '--link-color')).to.equal('green');
  });

  test("puts the token's own name ahead of its 1.x hook", async () => {
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element
        style="--ia-theme-link-color: green; --ia-color-text-link: red"
      ></theme-styles-test-element>`,
    );
    expect(read(el, '--ia-color-text-link--')).to.equal('red');
    expect(read(el, '--link-color')).to.equal('red');
  });

  test('re-points text colors inside .ia-inverse', async () => {
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element></theme-styles-test-element>`,
    );
    const inner = el.shadowRoot!.querySelector('.ia-inverse')!;
    expect(read(inner, '--ia-color-text-primary--')).to.equal('#ffffff');
  });

  test('re-points text colors on the host with the ia-inverse class', async () => {
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element
        class="ia-inverse"
      ></theme-styles-test-element>`,
    );
    expect(read(el, '--ia-color-text-primary--')).to.equal('#ffffff');
  });

  test('sizes the default button at 36px', async () => {
    const el = await fixture<ThemeStylesTestElement>(
      html`<theme-styles-test-element
        style="display: block; height: var(--button-height)"
      ></theme-styles-test-element>`,
    );
    expect(el.getBoundingClientRect().height).to.equal(36);
  });
});

const cssText = (themeStyles as CSSResult[])
  .map(style => style.cssText)
  .join('\n');

/**
 * Every 1.x hook: the size hooks themeStyles reads first
 * (`--name: var(--ia-theme-hook, …)`), and the color and font hooks a token
 * reads after its own name (`--ia-x--: var(--ia-x, var(--ia-theme-hook, …))`).
 */
const hookPairs = [
  ...cssText.matchAll(/(--[\w-]+):\s*var\(\s*(--ia-theme-[\w-]+)/g),
  ...cssText.matchAll(
    /(--ia-[\w-]+--):\s*var\(\s*--ia-[\w-]+,\s*var\(\s*(--ia-theme-[\w-]+)/g,
  ),
].map(([, name, hook]) => ({ name, hook }));

describe('themeStyles hooks', () => {
  test('finds the hooks to check', () => {
    expect(hookPairs.length).to.be.greaterThan(30);
    expect(tokenStyles.cssText).to.contain('var(--ia-theme-link-color,');
  });

  // Set on the root, as a page such as offshoot sets them.
  test.each(hookPairs)('$hook on :root sets $name', async ({ name, hook }) => {
    document.documentElement.style.setProperty(hook, 'hook-value');
    try {
      const el = await fixture<ThemeStylesTestElement>(
        html`<theme-styles-test-element></theme-styles-test-element>`,
      );
      expect(read(el, name)).to.equal('hook-value');
    } finally {
      document.documentElement.style.removeProperty(hook);
    }
  });
});
