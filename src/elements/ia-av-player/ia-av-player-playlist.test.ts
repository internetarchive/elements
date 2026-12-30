import { fixture, oneEvent } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html } from 'lit';

import './ia-av-player-playlist';
import type { IAAvPlayerPlaylist } from './ia-av-player-playlist';
import { track } from './player.test-helpers';

const list = (count: number) =>
  Array.from({ length: count }, (_, i) => track(String(i)));

async function playlist(count: number): Promise<IAAvPlayerPlaylist> {
  return fixture<IAAvPlayerPlaylist>(
    html`<ia-av-player-playlist
      .tracks=${list(count)}
    ></ia-av-player-playlist>`,
  );
}

const rows = (el: IAAvPlayerPlaylist) => [
  ...el.shadowRoot!.querySelectorAll('button'),
];

describe('IA AV Player playlist', () => {
  test('shows number, title, artist and length', async () => {
    const el = await playlist(1);
    el.tracks = [track('a', ['x'], { artist: 'Someone', duration: 506 })];
    await el.updateComplete;

    const text = rows(el)[0].textContent?.replace(/\s+/g, ' ').trim();
    expect(text).to.equal('1 Track a Someone 08:26');
  });

  test('marks the current row and reports a press', async () => {
    const el = await playlist(3);
    el.currentIndex = 1;
    await el.updateComplete;
    expect(rows(el).map(row => row.getAttribute('aria-current'))).to.deep.equal(
      [null, 'true', null],
    );

    setTimeout(() => rows(el)[2].click());
    const event = await oneEvent(el, 'trackselect');
    expect(event.detail).to.deep.equal({ index: 2 });
  });

  test('scrolls its own list to the current row, not the page', async () => {
    const el = await playlist(30);
    const scroller = el.shadowRoot!.querySelector('ol')!;
    const pageY = window.scrollY;

    el.currentIndex = 29;
    await el.updateComplete;

    expect(scroller.scrollTop).to.be.greaterThan(0);
    expect(window.scrollY).to.equal(pageY);
  });
});
