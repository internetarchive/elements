import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterAll, afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import type { AVPlayerStatus, AVTrack } from './models';
import { track } from './player.test-helpers';

const KEY = 'ia-av-player-resume';
const ITEM = 'made-up-item';
const RATE = 8000;
const SECONDS = 60;

/** A silent WAV long enough to have a middle */
function silence(): string {
  const bytes = new Uint8Array(44 + RATE * SECONDS).fill(128);
  const view = new DataView(bytes.buffer);
  const text = (at: number, value: string) =>
    bytes.set(new TextEncoder().encode(value), at);
  text(0, 'RIFF');
  view.setUint32(4, bytes.length - 8, true);
  text(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  text(36, 'data');
  view.setUint32(40, RATE * SECONDS, true);
  return URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }));
}

const url = silence();
const made: IAAVPlayer[] = [];

const list = (): AVTrack[] =>
  ['Made Up - one.wav', 'Made Up - two.wav'].map(id =>
    track(id, [url], {
      duration: SECONDS,
      sources: [{ url, mimetype: 'audio/wav' }],
    }),
  );
const [ONE, TWO] = list().map(({ id }) => id);

async function player({
  itemId = ITEM as string | null,
  initialTrackId = undefined as string | undefined,
  startTime = 0,
  mediaType = 'audio',
  noResume = false,
} = {}): Promise<IAAVPlayer> {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: 780px; background: #000"
      media-type=${mediaType}
      ?no-resume=${noResume}
      .itemId=${itemId ?? undefined}
      .initialTrackId=${initialTrackId}
      .startTime=${startTime}
      .tracks=${list()}
    ></ia-av-player>`,
  );
  made.push(el);
  return el;
}

const controls = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector(
    'ia-av-player-audio-controls, ia-av-player-video-controls',
  )!.shadowRoot!;
const media = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector<HTMLMediaElement>('audio, video')!;
const statusText = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent?.trim();
const until = (el: IAAVPlayer, status: AVPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(status), 4000);

/** Plays from `seconds`, then pauses and takes the player away */
async function leave(el: IAAVPlayer, seconds: number): Promise<void> {
  el.play();
  await until(el, 'playing');
  el.seekTo(seconds);
  await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
  el.pause();
  el.remove();
}

async function menu(el: IAAVPlayer) {
  controls(el).querySelector<HTMLElement>('.settings')!.click();
  await elementUpdated(el);
  const found = controls(el).querySelector('ia-av-player-menu')!;
  await found.updateComplete;
  found.shadowRoot!.querySelector<HTMLElement>('#tab-resume')?.click();
  await found.updateComplete;
  return found;
}

async function choose(el: IAAVPlayer, label: string): Promise<void> {
  const found = await menu(el);
  [...found.shadowRoot!.querySelectorAll<HTMLElement>('button')]
    .find(button => button.textContent?.trim() === label)!
    .click();
  await elementUpdated(el);
  await aTimeout(0);
}

afterEach(() => {
  made.splice(0).forEach(el => {
    el.pause();
    el.remove();
  });
  localStorage.removeItem(KEY);
  localStorage.removeItem(`${KEY}-off`);
});

afterAll(() => URL.revokeObjectURL(url));

describe('IA AV Player: picking up', () => {
  test('returns to the track and place left, without playing', async () => {
    const first = await player();
    first.selectTrack(TWO, { play: false });
    await leave(first, 30);

    const el = await player();
    expect(el.currentTrack!.id).to.equal(TWO);
    expect(el.currentTime).to.equal(30);
    await aTimeout(200);
    expect(el.paused).to.equal(true);
    expect(el.status).to.equal('idle');

    el.play();
    await until(el, 'playing');
    expect(media(el).currentTime).to.be.at.least(30);
    expect(statusText(el)).to.equal('Picking up at 00:30');
  });

  test('works for video', async () => {
    await leave(await player({ mediaType: 'video' }), 30);
    const el = await player({ mediaType: 'video' });
    expect(el.currentTime).to.equal(30);
  });

  test('works when the item is named after the tracks are set', async () => {
    await leave(await player(), 30);
    const el = await player({ itemId: null });
    expect(el.currentTime).to.equal(0);
    el.itemId = ITEM;
    expect(el.currentTime).to.equal(30);
  });

  test('lets a start time, or a ?start link, win', async () => {
    await leave(await player(), 30);
    expect((await player({ startTime: 20 })).currentTime).to.equal(20);

    const before = location.href;
    const linked = new URL(before);
    linked.searchParams.set('start', '0');
    history.replaceState(null, '', linked);
    try {
      expect((await player()).currentTime).to.equal(0);
    } finally {
      history.replaceState(null, '', before);
    }
  });

  test('lets a link pick the track, and picks up in it', async () => {
    const first = await player();
    first.selectTrack(TWO, { play: false });
    await leave(first, 30);
    const other = await player({ initialTrackId: ONE });
    expect(other.currentTrack!.id).to.equal(ONE);
    const same = await player({ initialTrackId: TWO });
    expect(same.currentTime).to.equal(30);
  });

  test('picks up in a track that is chosen', async () => {
    const first = await player();
    first.selectTrack(TWO, { play: false });
    await leave(first, 30);
    const el = await player({ initialTrackId: ONE });
    el.selectTrack(TWO, { play: false });
    expect(el.currentTime).to.equal(30);
  });

  test('saves a track that is left for another', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    el.seekTo(25);
    await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
    el.next();
    el.selectTrack(ONE, { play: false });
    expect(el.currentTime).to.equal(25);
  });

  /** Plays on for a second past a seek to 30, with no saves on the way */
  async function playedPast(el: IAAVPlayer): Promise<void> {
    el.resumeSaveSeconds = 1000;
    el.play();
    await until(el, 'playing');
    el.seekTo(30);
    await vi.waitFor(
      () => expect(media(el).currentTime).to.be.above(31.2),
      4000,
    );
  }

  const saved = () =>
    Object.values(
      Object.values(
        JSON.parse(localStorage.getItem(KEY)!).items as object,
      )[0] as Record<string, number[]>,
    )[0][0];

  test('saves when the page is hidden', async () => {
    const el = await player();
    await playedPast(el);
    window.dispatchEvent(new Event('pagehide'));
    expect(saved()).to.equal(31);
  });

  test('saves at a pause made from outside the player', async () => {
    const el = await player();
    await playedPast(el);
    media(el).pause();
    await until(el, 'paused');
    expect(saved()).to.equal(31);
  });

  test('picks up after the item is changed behind the tracks', async () => {
    const other = 'another-made-up-item';
    const first = await player({ itemId: other });
    await leave(first, 40);
    const el = await player();
    await leave(el, 30);
    document.body.append(el);
    el.tracks = [];
    el.tracks = list();
    el.itemId = other;
    expect(el.currentTime).to.equal(40);
    el.remove();
  });

  test("doesn't file a track under the item named after it", async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    el.seekTo(30);
    await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
    localStorage.removeItem(KEY);
    el.itemId = 'another-made-up-item';
    el.seekTo(40);
    await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
    el.pause();
    expect(localStorage.getItem(KEY)).to.equal(null);
  });

  test('stays on its track when the new item has no places', async () => {
    const first = await player();
    first.selectTrack(TWO, { play: false });
    await leave(first, 30);
    const el = await player();
    let changes = 0;
    el.addEventListener('trackchange', () => (changes += 1));
    el.itemId = 'another-made-up-item';
    expect(el.currentTrack!.id).to.equal(TWO);
    expect(el.currentTime).to.equal(0);
    expect(changes).to.equal(0);
  });

  test('picks up when the item is named after metadata has loaded', async () => {
    await leave(await player(), 30);
    const el = await player({ itemId: null });
    media(el).preload = 'metadata';
    media(el).load();
    await vi.waitFor(() => expect(media(el).readyState).to.be.above(0), 4000);
    el.itemId = ITEM;
    await vi.waitFor(() => expect(media(el).currentTime).to.equal(30), 4000);
  });

  test("doesn't tell the page a kept place before anything is done", async () => {
    await leave(await player(), 30);
    const el = await player({ itemId: null });
    let reports = 0;
    el.addEventListener('timeupdate', () => (reports += 1));
    el.itemId = ITEM;
    await aTimeout(100);
    expect(el.currentTime).to.equal(30);
    expect(reports).to.equal(0);
  });

  test('forgets a track that has finished', async () => {
    const first = await player();
    first.play();
    await until(first, 'playing');
    first.seekTo(30);
    await vi.waitFor(() => expect(media(first).seeking).to.equal(false), 4000);
    first.repeat = 'off';
    first.seekTo(SECONDS - 0.2);
    await vi.waitFor(() => expect(first.currentTrack!.id).to.equal(TWO), 4000);
    first.pause();
    first.selectTrack(ONE, { play: false });
    expect(first.currentTime).to.equal(0);
  });

  test('stores nothing without an item, or with noResume', async () => {
    await leave(await player({ itemId: null }), 30);
    await leave(await player({ noResume: true }), 30);
    expect(localStorage.getItem(KEY)).to.equal(null);
  });

  test('keeps names out of storage', async () => {
    await leave(await player(), 30);
    const raw = localStorage.getItem(KEY)!;
    expect(raw).not.to.include('Made');
    expect(raw).not.to.include(ITEM);
  });

  test('turns off and on from the menu, and remembers', async () => {
    await leave(await player(), 30);
    const el = await player();
    expect(el.resumeEnabled).to.equal(true);

    await choose(el, 'Off, and clear saved places');
    expect(el.resumeEnabled).to.equal(false);
    expect(localStorage.getItem(KEY)).to.equal(null);
    expect(statusText(el)).to.equal(
      'No longer remembering your place. Saved places cleared.',
    );
    await leave(el, 40);
    expect(localStorage.getItem(KEY)).to.equal(null);

    const next = await player();
    expect(next.resumeEnabled).to.equal(false);
    await choose(next, 'On');
    expect(next.resumeEnabled).to.equal(true);
  });

  test('clears from the menu, and leaves the track out', async () => {
    await leave(await player(), 30);
    const el = await player();
    el.play();
    await until(el, 'playing');
    await choose(el, 'Clear saved places');
    expect(statusText(el)).to.equal('Saved places cleared');
    el.pause();
    el.remove();
    expect(localStorage.getItem(KEY)).to.equal(null);
  });

  test('leaves the track out after a clear in another tab', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    el.seekTo(30);
    await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
    localStorage.removeItem(KEY);
    window.dispatchEvent(
      new StorageEvent('storage', { key: KEY, newValue: null }),
    );
    el.pause();
    expect(localStorage.getItem(KEY)).to.equal(null);
  });

  test('offers the choice only where places can be kept', async () => {
    const without = await menu(await player({ itemId: null }));
    expect(without.shadowRoot!.querySelector('#tab-resume')).to.equal(null);

    const found = await menu(await player());
    const items = [...found.shadowRoot!.querySelectorAll('[role^="menuitem"]')];
    expect(items.map(item => item.getAttribute('role'))).to.deep.equal([
      'menuitemradio',
      'menuitemradio',
      'menuitem',
    ]);
    const results = await axe.run(found);
    expect(results.violations).to.deep.equal([]);
  });
});
