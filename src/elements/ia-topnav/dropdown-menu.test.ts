import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';

import DropdownMenu from './dropdown-menu';
import { defaultTopNavConfig } from './data/menus';

import { describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
/*
 * The base class ships unregistered, so the test gives it a tag to mount
 * under. The name is test-only and deliberately outside the topnav's own
 * namespace, which element-names.test.ts holds free.
 */
customElements.define('ia-topnav-test-dropdown-menu', DropdownMenu);

const component = html`<ia-topnav-test-dropdown-menu></ia-topnav-test-dropdown-menu>`;

describe('<ia-topnav-test-dropdown-menu>', () => {
  test('sets default properties', async () => {
    const el = await fixture<DropdownMenu>(component);
    expect(el.animated).to.be.false;
    expect(el.open).to.be.false;
    expect(el.menuItems.length).to.equal(0);
  });

  test('renders a closed class if component is animating', async () => {
    const el = await fixture<DropdownMenu>(component);
    el.animated = true;
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.closed')).to.exist;
  });

  test("draws a row's focus ring inside the row, with its band", async () => {
    const el = await fixture<DropdownMenu>(html`
      <ia-topnav-test-dropdown-menu
        .menuItems=${[{ title: 'Upload', url: '/create' }]}
        ?open=${true}
      ></ia-topnav-test-dropdown-menu>
    `);
    const link = el.shadowRoot?.querySelector('a') as HTMLElement;
    link.focus();
    const style = getComputedStyle(link);
    expect(style.outlineOffset).to.equal('-2px');
    expect(style.boxShadow).to.equal('rgb(44, 44, 44) 0px 0px 0px 4px inset');
  });

  test("keeps a row's touch minimum at the fixed target size", async () => {
    const el = await fixture<DropdownMenu>(component);
    const coarse = (el.shadowRoot?.adoptedStyleSheets ?? [])
      .flatMap(sheet => [...sheet.cssRules])
      .find(
        (rule): rule is CSSMediaRule =>
          rule instanceof CSSMediaRule &&
          rule.conditionText === '(pointer: coarse)',
      );
    const row = [...(coarse?.cssRules ?? [])].find(
      (rule): rule is CSSStyleRule =>
        rule instanceof CSSStyleRule && rule.selectorText === 'a',
    );
    expect(row?.style.getPropertyValue('min-height')).to.equal(
      'var(--ia-size-target-min--)',
    );
  });

  test('puts a callout after its label in the wide menu', async () => {
    await page.viewport(1200, 800);
    try {
      const el = await fixture<DropdownMenu>(html`
        <ia-topnav-test-dropdown-menu
          .menuItems=${[{ title: 'Upload', url: '/create' }]}
          .config=${{ ...defaultTopNavConfig, callouts: { Upload: 'New' } }}
          ?open=${true}
        ></ia-topnav-test-dropdown-menu>
      `);
      const link = el.shadowRoot?.querySelector('a') as HTMLElement;
      const label = [...link.childNodes].find(n =>
        n.textContent?.includes('Upload'),
      ) as Text;
      const range = document.createRange();
      range.selectNode(label);
      const callout = link.querySelector('.callout') as HTMLElement;
      expect(callout.getBoundingClientRect().left).to.be.at.least(
        range.getBoundingClientRect().right,
      );
    } finally {
      await page.viewport(414, 896);
    }
  });

  test('keeps the callout inside the menu box on desktop', async () => {
    const el = await fixture<DropdownMenu>(component);
    el.menuItems = [{ url: '/lists', title: 'My lists', key: 'My lists' }];
    el.config = { ...defaultTopNavConfig, callouts: { 'My lists': 'NEW' } };
    await el.updateComplete;

    await page.viewport(1280, 800);
    try {
      const callout = el.shadowRoot?.querySelector('.callout') as HTMLElement;
      const nav = el.shadowRoot?.querySelector('nav') as HTMLElement;
      expect(callout.textContent).to.equal('NEW');
      expect(getComputedStyle(callout).position).not.to.equal('absolute');
      for (const open of [false, true]) {
        el.open = open;
        await el.updateComplete;
        expect(callout.getBoundingClientRect().right).to.be.at.most(
          nav.getBoundingClientRect().right,
        );
      }
    } finally {
      await page.viewport(414, 896);
    }
  });
});
