import { fixture, oneEvent } from '@open-wc/testing-helpers';
import { html } from 'lit';

import './ia-topnav-media-button';
import type { MediaButton } from './ia-topnav-media-button';

import { describe, expect, test } from 'vitest';
describe('<ia-topnav-media-button>', () => {
  test('emits an event when button pressed', async () => {
    const el = await fixture<MediaButton>(
      html`<ia-topnav-media-button></ia-topnav-media-button>`,
    );

    const link = el.shadowRoot?.querySelector(
      '.menu-item',
    ) as HTMLAnchorElement;

    const selected = oneEvent(el, 'mediaTypeSelected');
    link.click();
    const response = await selected;

    expect(response).to.exist;
  });

  test('reports a keyboard activation', async () => {
    const el = await fixture<MediaButton>(
      html`<ia-topnav-media-button></ia-topnav-media-button>`,
    );
    const link = el.shadowRoot?.querySelector(
      '.menu-item',
    ) as HTMLAnchorElement;

    const selected = oneEvent(el, 'mediaTypeSelected');
    link.dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }),
    );
    const response = await selected;

    expect(response.detail.keyboard).to.be.true;
  });

  test('reports Enter followed by a click with detail 1 (Firefox) as keyboard', async () => {
    const el = await fixture<MediaButton>(
      html`<ia-topnav-media-button></ia-topnav-media-button>`,
    );
    const link = el.shadowRoot?.querySelector(
      '.menu-item',
    ) as HTMLAnchorElement;

    const selected = oneEvent(el, 'mediaTypeSelected');
    link.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );
    link.dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }),
    );
    const response = await selected;

    expect(response.detail.keyboard).to.be.true;
  });

  test('a pointer press after a key press is not keyboard', async () => {
    const el = await fixture<MediaButton>(
      html`<ia-topnav-media-button></ia-topnav-media-button>`,
    );
    const link = el.shadowRoot?.querySelector(
      '.menu-item',
    ) as HTMLAnchorElement;

    const selected = oneEvent(el, 'mediaTypeSelected');
    link.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }),
    );
    link.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    link.dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }),
    );
    const response = await selected;

    expect(response.detail.keyboard).to.be.false;
  });

  test('reports a mouse click as not keyboard', async () => {
    const el = await fixture<MediaButton>(
      html`<ia-topnav-media-button></ia-topnav-media-button>`,
    );
    const link = el.shadowRoot?.querySelector(
      '.menu-item',
    ) as HTMLAnchorElement;

    const selected = oneEvent(el, 'mediaTypeSelected');
    link.dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }),
    );
    const response = await selected;

    expect(response.detail.keyboard).to.be.false;
  });
});
