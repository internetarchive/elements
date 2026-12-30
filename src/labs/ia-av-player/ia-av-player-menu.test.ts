import { elementUpdated, fixture, oneEvent } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html } from 'lit';

import './ia-av-player-menu';
import type { IAAvPlayerMenu } from './ia-av-player-menu';

async function menu(): Promise<IAAvPlayerMenu> {
  const el = await fixture<IAAvPlayerMenu>(
    html`<ia-av-player-menu .rate=${1}></ia-av-player-menu>`,
  );
  await elementUpdated(el);
  return el;
}

const items = (el: IAAvPlayerMenu) => [
  ...el.shadowRoot!.querySelectorAll<HTMLButtonElement>(
    '[role="menuitemradio"]',
  ),
];

const focused = (el: IAAvPlayerMenu) =>
  el.shadowRoot!.activeElement?.textContent?.trim();

const press = (el: IAAvPlayerMenu, key: string) =>
  el.shadowRoot!.activeElement!.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, composed: true }),
  );

describe('IA AV Player menu', () => {
  test('lists the speeds with the current one checked and focused', async () => {
    const el = await menu();

    expect(items(el).map(i => i.textContent?.trim())).to.deep.equal(
      [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 3].map(r => `${r}x`),
    );
    const checked = items(el).filter(
      i => i.getAttribute('aria-checked') === 'true',
    );
    expect(checked.length).to.equal(1);
    expect(focused(el)).to.equal('1x');
  });

  test('moves with the arrow, Home and End keys', async () => {
    const el = await menu();

    press(el, 'ArrowDown');
    expect(focused(el)).to.equal('1.25x');
    press(el, 'ArrowUp');
    press(el, 'ArrowUp');
    expect(focused(el)).to.equal('0.75x');
    press(el, 'Home');
    press(el, 'ArrowUp');
    expect(focused(el)).to.equal('3x');
    press(el, 'Home');
    expect(focused(el)).to.equal('0.25x');
    press(el, 'End');
    expect(focused(el)).to.equal('3x');
  });

  test('reports a chosen speed', async () => {
    const el = await menu();
    setTimeout(() => items(el)[5].click());

    const event = await oneEvent(el, 'rateselect');
    expect(event.detail).to.deep.equal({ rate: 1.5 });
  });

  test('asks to close on Escape', async () => {
    const el = await menu();
    setTimeout(() => press(el, 'Escape'));

    expect(await oneEvent(el, 'menuclose')).to.exist;
  });
});
