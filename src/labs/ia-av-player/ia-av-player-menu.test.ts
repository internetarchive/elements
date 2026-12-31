import { elementUpdated, fixture, oneEvent } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html, svg } from 'lit';
import axe from 'axe-core';

import './ia-av-player-menu';
import type { AVMenuSection, IAAVPlayerMenu } from './ia-av-player-menu';

const icon = svg`<svg viewBox="0 0 24 24"></svg>`;
const section = (
  id: string,
  labels: string[],
  selected: number,
): AVMenuSection => ({
  id,
  label: id,
  icon,
  options: labels.map((label, value) => ({ value, label })),
  selected,
});

const speed = () => section('speed', ['0.5x', '1x', '1.5x', '2x'], 1);
const three = () => [
  section('quality', ['240p', '480p'], 0),
  speed(),
  section('captions', ['Off', 'English'], 0),
];

async function menu(
  sections: AVMenuSection[] = [speed()],
  openSection?: string,
): Promise<IAAVPlayerMenu> {
  const el = await fixture<IAAVPlayerMenu>(
    html`<ia-av-player-menu
      .sections=${sections}
      .openSection=${openSection}
    ></ia-av-player-menu>`,
  );
  await elementUpdated(el);
  return el;
}

const all = (el: IAAVPlayerMenu, selector: string) => [
  ...el.shadowRoot!.querySelectorAll<HTMLButtonElement>(selector),
];
const items = (el: IAAVPlayerMenu) => all(el, '[role="menuitemradio"]');
const tabs = (el: IAAVPlayerMenu) => all(el, '[role="tab"]');

const focused = (el: IAAVPlayerMenu) => {
  const active = el.shadowRoot!.activeElement;
  return active?.getAttribute('aria-label') ?? active?.textContent?.trim();
};

async function press(el: IAAVPlayerMenu, key: string): Promise<void> {
  el.shadowRoot!.activeElement!.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, composed: true }),
  );
  await elementUpdated(el);
}

describe('IA AV Player menu', () => {
  test('lists the options with the chosen one checked and focused', async () => {
    const el = await menu();

    expect(items(el).map(i => i.textContent?.trim())).to.deep.equal([
      '0.5x',
      '1x',
      '1.5x',
      '2x',
    ]);
    const checked = items(el).filter(
      i => i.getAttribute('aria-checked') === 'true',
    );
    expect(checked.length).to.equal(1);
    expect(focused(el)).to.equal('1x');
    expect(tabs(el)).to.deep.equal([]);
  });

  test('moves with the arrow, Home and End keys', async () => {
    const el = await menu();

    await press(el, 'ArrowDown');
    expect(focused(el)).to.equal('1.5x');
    await press(el, 'ArrowUp');
    await press(el, 'ArrowUp');
    expect(focused(el)).to.equal('0.5x');
    await press(el, 'ArrowUp');
    expect(focused(el)).to.equal('2x');
    await press(el, 'Home');
    expect(focused(el)).to.equal('0.5x');
    await press(el, 'End');
    expect(focused(el)).to.equal('2x');
  });

  test('reports a chosen option', async () => {
    const el = await menu();
    setTimeout(() => items(el)[2].click());

    const event = await oneEvent(el, 'optionselect');
    expect(event.detail).to.deep.equal({ section: 'speed', value: 2 });
  });

  test('asks to close on Escape', async () => {
    const el = await menu();
    setTimeout(() => press(el, 'Escape'));

    expect(await oneEvent(el, 'menuclose')).to.exist;
  });

  test('has a tab per section, 44px apart, opening where asked', async () => {
    const el = await menu(three(), 'captions');

    const lefts = tabs(el).map(tab => tab.getBoundingClientRect().left);
    expect(lefts[1] - lefts[0]).to.equal(44);
    expect(lefts[2] - lefts[1]).to.equal(44);
    expect(tabs(el).map(t => t.getAttribute('aria-selected'))).to.deep.equal([
      'false',
      'false',
      'true',
    ]);
    expect(focused(el)).to.equal('Off');
  });

  test('centers the underline on a squeezed tab', async () => {
    const el = await menu(three(), 'captions');
    const tab = tabs(el)[2];
    tab.style.width = '29px';

    const line = getComputedStyle(tab, '::after');
    const middle = parseFloat(line.left) + parseFloat(line.width) / 2;
    expect(middle).to.equal(tab.getBoundingClientRect().width / 2);
  });

  test('moves between tabs with Left and Right', async () => {
    const el = await menu(three());
    tabs(el)[0].focus();

    await press(el, 'ArrowRight');
    expect(focused(el)).to.equal('speed');
    expect(items(el).length).to.equal(4);
    await press(el, 'ArrowLeft');
    await press(el, 'ArrowLeft');
    expect(focused(el)).to.equal('captions');
    await press(el, 'ArrowDown');
    expect(focused(el)).to.equal('Off');
  });

  test('keeps focus on a clicked tab', async () => {
    const el = await menu(three());

    tabs(el)[1].click();
    await elementUpdated(el);

    expect(focused(el)).to.equal('speed');
    expect(items(el)[1].getAttribute('aria-checked')).to.equal('true');
  });

  for (const id of ['quality', 'speed', 'captions']) {
    test(`has no violations on ${id}`, async () => {
      const el = await menu(three(), id);

      const { violations } = await axe.run(el);
      expect(violations.map(v => v.id)).to.deep.equal([]);
    });
  }
});
