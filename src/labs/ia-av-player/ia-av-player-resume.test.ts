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
  autoplay = false,
  tracks = list(),
} = {}): Promise<IAAVPlayer> {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: 780px; background: #000"
      media-type=${mediaType}
      ?no-resume=${noResume}
      ?autoplay=${autoplay}
      .itemId=${itemId ?? undefined}
      .initialTrackId=${initialTrackId}
      .startTime=${startTime}
      .tracks=${tracks}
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

/** Presses Play and waits for sound */
async function playing(el: IAAVPlayer): Promise<IAAVPlayer> {
  el.play();
  await until(el, 'playing');
  return el;
}

/** Leaves the second track 30 seconds in */
async function leftInTwo(): Promise<void> {
  const el = await player();
  el.selectTrack(TWO, { play: false });
  await leave(el, 30);
}

/** Where it's playing from, give or take the time it has played */
function expectAt(el: IAAVPlayer, id: string, seconds: number): void {
  expect(el.currentTrack!.id).to.equal(id);
  expect(el.currentTime).to.be.within(seconds, seconds + 3);
}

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
  test('looks like a first visit until Play is pressed', async () => {
    await leftInTwo();
    // Files of their own, so a request for the left track's would show.
    const tracks = list().map((made, i) => ({
      ...made,
      waveformUrl: `/made-up-wave-${i}.png`,
      transcriptUrl: `/made-up-words-${i}.vtt`,
    }));
    performance.clearResourceTimings();
    const words: string[] = [];
    const events: string[] = [];
    const el = document.createElement('ia-av-player');
    made.push(el);
    el.loadTimedText = async file => {
      words.push(file);
      return '';
    };
    for (const type of ['trackchange', 'timeupdate']) {
      el.addEventListener(type, () => events.push(type));
    }
    Object.assign(el, { itemId: ITEM, transcriptOpen: true, tracks });
    document.body.append(el);
    const requested = () =>
      performance.getEntriesByType('resource').map(entry => entry.name);
    await vi.waitFor(() =>
      expect(requested().join()).to.include('made-up-wave-0'),
    );
    await aTimeout(200);

    expectAt(el, ONE, 0);
    expect(el.currentTime).to.equal(0);
    expect(el.status).to.equal('idle');
    // The one `trackchange` is the first track's, as for anyone.
    expect(events.filter(type => type === 'trackchange').length).to.equal(1);
    expect(requested().join()).not.to.include('made-up-wave-1');
    expect(words).to.deep.equal(['/made-up-words-0.vtt']);

    await playing(el);
    expectAt(el, TWO, 30);
    expect(statusText(el)).to.equal('Picking up at 00:30');
    expect(events.filter(type => type === 'trackchange').length).to.equal(2);
    await vi.waitFor(() =>
      expect(requested().join()).to.include('made-up-wave-1'),
    );
  });

  test('picks up from the play button, and from outside', async () => {
    await leftInTwo();
    const pressed = await player();
    controls(pressed).querySelector<HTMLElement>('.play')!.click();
    await until(pressed, 'playing');
    expectAt(pressed, TWO, 30);
    pressed.pause();

    const outside = await player();
    // Rejects, as the source changes under it.
    media(outside)
      .play()
      .catch(() => {});
    await until(outside, 'playing');
    expectAt(outside, TWO, 30);
  });

  test('picks up for a Play that came before the tracks', async () => {
    await leftInTwo();
    const el = await player({ tracks: [] });
    el.play();
    el.tracks = list();
    await until(el, 'playing');
    expectAt(el, TWO, 30);
  });

  test('plays all of a track that was rolled on to', async () => {
    await leftInTwo();
    const el = await playing(await player({ initialTrackId: ONE }));
    el.addEventListener('trackchange', () => {
      el.pause();
      el.play();
    });
    el.seekTo(SECONDS - 0.2);
    await vi.waitFor(() => expect(el.currentTrack!.id).to.equal(TWO), 4000);
    await until(el, 'playing');
    expectAt(el, TWO, 0);
  });

  test('picks up in a new list once the start time is spent', async () => {
    const other = 'another-made-up-item';
    await leave(await player({ itemId: other }), 40);
    const el = await playing(await player({ startTime: 20 }));
    el.pause();
    el.tracks = [];
    el.itemId = other;
    el.tracks = list();
    expectAt(await playing(el), ONE, 40);
  });

  test('carries on when the current track gets new URLs', async () => {
    const signed = silence();
    const el = await playing(await player({ initialTrackId: TWO }));
    el.seekTo(30);
    await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
    el.tracks = list().map(made => ({
      ...made,
      sources: [{ url: signed, mimetype: 'audio/wav' }],
    }));
    await until(el, 'playing');
    expect(media(el).src).to.equal(signed);
    expectAt(el, TWO, 30);
    el.pause();
    expectAt(await playing(await player({ initialTrackId: TWO })), TWO, 30);
    URL.revokeObjectURL(signed);
  });

  test('keeps the list when the name changes after carrying on', async () => {
    const signed = silence();
    const el = await playing(await player({ initialTrackId: TWO }));
    el.tracks = list().map(made => ({
      ...made,
      sources: [{ url: signed, mimetype: 'audio/wav' }],
    }));
    await until(el, 'playing');
    const seen: string[] = [];
    el.addEventListener('trackchange', () => seen.push('trackchange'));
    el.itemId = 'another-made-up-item';
    await elementUpdated(el);
    expect(seen).to.deep.equal([]);
    expect(el.status).to.equal('playing');
    el.pause();
    URL.revokeObjectURL(signed);
  });

  /** Plays the second track to 30, then gives the list new files */
  async function newFiles(
    itemId: string | null,
    change: (el: IAAVPlayer, tracks: AVTrack[]) => void,
  ): Promise<void> {
    const signed = silence();
    const el = await playing(await player({ itemId, initialTrackId: TWO }));
    el.seekTo(30);
    await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
    change(
      el,
      list().map(made => ({
        ...made,
        sources: [{ url: signed, mimetype: 'audio/wav' }],
      })),
    );
    await until(el, 'playing');
    expect(media(el).src).to.equal(signed);
    expectAt(el, TWO, 0);
    el.pause();
    URL.revokeObjectURL(signed);
  }

  test('starts another item with the same ids afresh', async () => {
    await newFiles(ITEM, (el, tracks) => {
      el.itemId = 'another-made-up-item';
      el.tracks = tracks;
    });
    localStorage.removeItem(KEY);
    await newFiles(ITEM, (el, tracks) => {
      el.tracks = tracks;
      el.itemId = 'another-made-up-item';
    });
  });

  test('restarts on new files when the item has no name', async () => {
    await newFiles(null, (el, tracks) => {
      el.tracks = tracks;
    });
  });

  test('works for video', async () => {
    await leave(await player({ mediaType: 'video' }), 30);
    const el = await player({ mediaType: 'video' });
    expect(el.currentTime).to.equal(0);
    expectAt(await playing(el), ONE, 30);
  });

  test('works when the item is named after the tracks are set', async () => {
    await leftInTwo();
    const el = await player({ itemId: null });
    el.itemId = ITEM;
    expectAt(await playing(el), TWO, 30);
  });

  test('lets a start time, or a ?start link, win', async () => {
    await leftInTwo();
    const timed = await player({ startTime: 20 });
    expectAt(await playing(timed), ONE, 20);
    timed.pause();

    const before = location.href;
    const linked = new URL(before);
    linked.searchParams.set('start', '0');
    history.replaceState(null, '', linked);
    try {
      expectAt(await playing(await player()), ONE, 0);
    } finally {
      history.replaceState(null, '', before);
    }
  });

  test('stays on a linked track, and picks up in it', async () => {
    await leftInTwo();
    const other = await player({ initialTrackId: ONE });
    expectAt(await playing(other), ONE, 0);
    other.pause();
    const same = await player({ initialTrackId: TWO });
    expect(same.currentTime).to.equal(0);
    expectAt(await playing(same), TWO, 30);
  });

  test("doesn't jump once the listener has picked", async () => {
    await leftInTwo();
    const row = await player();
    row.selectTrack(ONE);
    await until(row, 'playing');
    expectAt(row, ONE, 0);
    row.pause();

    const next = await player();
    next.next();
    await until(next, 'playing');
    expectAt(next, TWO, 30);
    next.pause();

    const back = await player();
    back.previous();
    await until(back, 'playing');
    expectAt(back, ONE, 0);
    back.pause();

    const sought = await player();
    sought.seekTo(10);
    expectAt(await playing(sought), ONE, 10);
  });

  test("doesn't jump when it plays by itself", async () => {
    await leftInTwo();
    const el = await player({ autoplay: true });
    await until(el, 'playing');
    expectAt(el, ONE, 0);
  });

  test('saves a track that is left for another', async () => {
    const el = await playing(await player());
    el.seekTo(25);
    await vi.waitFor(() => expect(media(el).seeking).to.equal(false), 4000);
    el.next();
    el.selectTrack(ONE);
    await until(el, 'playing');
    expectAt(el, ONE, 25);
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
    await leave(await player({ itemId: other }), 40);
    const el = await player();
    await leave(el, 30);
    document.body.append(el);
    el.tracks = [];
    el.tracks = list();
    el.itemId = other;
    expect(el.currentTime).to.equal(0);
    expectAt(await playing(el), ONE, 40);
    el.pause();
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

  test('picks up when metadata loaded before Play', async () => {
    await leave(await player(), 30);
    const el = await player();
    media(el).preload = 'metadata';
    media(el).load();
    await vi.waitFor(() => expect(media(el).readyState).to.be.above(0), 4000);
    expectAt(await playing(el), ONE, 30);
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
    first.selectTrack(ONE);
    await until(first, 'playing');
    expectAt(first, ONE, 0);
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
