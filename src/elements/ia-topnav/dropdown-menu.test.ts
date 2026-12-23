import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';

import DropdownMenu from './dropdown-menu';

import { describe, expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { defaultTopNavConfig } from './data/menus';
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
