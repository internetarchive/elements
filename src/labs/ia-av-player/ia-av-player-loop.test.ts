import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import {
  fakeCastAdapter,
  pretendDeviceNearby,
} from './ia-av-player-story-cast';
import type { AVLoopChangeDetail, AVPlayerStatus, AVTrack } from './models';
import { track, tracks } from './player.test-helpers';

const made: IAAVPlayer[] = [];

async function player(
  list: AVTrack[] = tracks(),
  { width = 780, mediaType = 'audio' } = {},
): Promise<IAAVPlayer> {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: ${width}px; background: #000"
      media-type=${mediaType}
      .tracks=${list}
    ></ia-av-player>`,
  );
  made.push(el);
  return el;
}

const controls = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector(
    'ia-av-player-audio-controls, ia-av-player-video-controls',
  )!.shadowRoot!;
const $ = (el: IAAVPlayer, selector: string) =>
  controls(el).querySelector<HTMLElement>(selector);
const media = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector<HTMLMediaElement>('audio, video')!;
const statusText = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent?.trim();
const until = (el: IAAVPlayer, status: AVPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(status), 4000);
const box = (node: Element) => node.getBoundingClientRect();
const slider = (el: IAAVPlayer) =>
  $(el, 'ia-scrubber-bar')!.shadowRoot!.querySelector('input')!;

function press(el: IAAVPlayer, key: string): KeyboardEvent {
  const event = new KeyboardEvent('keydown', {
    key,
    bubbles: true,
    composed: true,
    cancelable: true,
  });
  $(el, '.pill, .surface')!.dispatchEvent(event);
  return event;
}

/** The `loopchange` details from here on */
function changes(el: IAAVPlayer): AVLoopChangeDetail[] {
  const seen: AVLoopChangeDetail[] = [];
  el.addEventListener('loopchange', e =>
    seen.push((e as CustomEvent<AVLoopChangeDetail>).detail),
  );
  return seen;
}

/** The positions jumped to from here on */
function seeks(el: IAAVPlayer): number[] {
  const seen: number[] = [];
  media(el).addEventListener('seeking', () => seen.push(media(el).currentTime));
  return seen;
}

/** Opens the menu at the loop section and gives back its items */
async function loopItems(el: IAAVPlayer): Promise<HTMLElement[]> {
  await vi.waitFor(() => expect($(el, '.settings')).not.to.equal(null), 4000);
  $(el, '.settings')!.click();
  await elementUpdated(el);
  const menu = $(el, 'ia-av-player-menu') as HTMLElement & {
    updateComplete: Promise<unknown>;
  };
  await menu.updateComplete;
  menu.shadowRoot!.querySelector<HTMLElement>('#tab-loop')!.click();
  await menu.updateComplete;
  return [
    ...menu.shadowRoot!.querySelectorAll<HTMLElement>('[role^="menu"]'),
  ].filter(item => item.getAttribute('role') !== 'menu');
}

async function choose(el: IAAVPlayer, label: string): Promise<void> {
  const items = await loopItems(el);
  items.find(item => item.textContent?.trim() === label)!.click();
  await elementUpdated(el);
  await aTimeout(0);
}

/** A short section of the one second test clips, looping */
async function looping(el: IAAVPlayer): Promise<void> {
  el.loopMinSeconds = 0.1;
  el.play();
  await until(el, 'playing');
  el.seekTo(0.2);
  // Past this seek's own events, so only the loop's are seen after.
  await aTimeout(50);
  el.setLoop(0.2, 0.5);
}

afterEach(() => {
  made.splice(0).forEach(el => {
    el.pause();
    el.remove();
  });
});

describe('IA AV Player: loop controls', () => {
  test('has no loop to start with', async () => {
    const el = await player();
    expect(el.loopRange).to.equal(null);
    expect(el.loopMinSeconds).to.equal(2);
    expect($(el, '.loop-chip')).to.equal(null);
    expect($(el, '.loop-marks')).to.equal(null);
  });

  test('marks a section from the menu, and clears it', async () => {
    const el = await player();
    const seen = changes(el);

    let items = await loopItems(el);
    expect(items.map(item => item.textContent?.trim())).to.deep.equal([
      'Start loop here',
      'End loop here',
    ]);
    expect(items.map(item => item.getAttribute('role'))).to.deep.equal([
      'menuitem',
      'menuitem',
    ]);
    expect(items[0].hasAttribute('aria-checked')).to.be.false;
    items[0].click();
    await elementUpdated(el);
    await aTimeout(0);
    expect(el.loopRange).to.deep.equal({ start: 0, end: null });
    expect(statusText(el)).to.equal('Loop start set at 00:00');
    expect($(el, '.loop-chip')!.getAttribute('aria-label')).to.equal(
      'A loop start: 00:00',
    );

    el.seekTo(45);
    await choose(el, 'End loop here');
    expect(el.loopRange).to.deep.equal({ start: 0, end: 45 });
    expect(statusText(el)).to.equal('Looping 00:00 to 00:45');
    const chip = $(el, '.loop-chip')!;
    expect(chip.textContent?.trim()).to.equal('A-B');
    expect(chip.getAttribute('aria-label')).to.equal(
      'A-B loop: 00:00 to 00:45',
    );
    expect(slider(el).getAttribute('aria-valuetext')).to.contain(
      'loop 00:00 to 00:45',
    );
    expect((await axe.run(el)).violations).to.deep.equal([]);

    // The chip opens the menu on the loop.
    chip.click();
    await elementUpdated(el);
    const menu = $(el, 'ia-av-player-menu') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await menu.updateComplete;
    items = [
      ...menu.shadowRoot!.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    ];
    expect(menu.shadowRoot!.activeElement).to.equal(items[0]);
    items[2].click();
    await elementUpdated(el);
    await aTimeout(0);

    expect(el.loopRange).to.equal(null);
    expect($(el, '.loop-chip')).to.equal(null);
    expect($(el, '.loop-marks')).to.equal(null);
    expect(controls(el).activeElement).to.equal($(el, '.settings'));
    expect(statusText(el)).to.equal('Loop cleared');
    expect(seen.map(change => change.reason)).to.deep.equal([
      'set',
      'set',
      'cleared',
    ]);
  });

  test('marks and clears from the keyboard', async () => {
    const el = await player();
    el.seekTo(9);
    expect(press(el, 'a').defaultPrevented).to.be.true;
    el.seekTo(45);
    press(el, 'B');
    expect(el.loopRange).to.deep.equal({ start: 9, end: 45 });
    press(el, 'x');
    expect(el.loopRange).to.equal(null);
  });

  test('ignores a held loop key', async () => {
    const el = await player();
    el.seekTo(9);
    press(el, 'a');
    el.seekTo(45);
    press(el, 'b');
    const held = new KeyboardEvent('keydown', {
      key: 'b',
      repeat: true,
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    $(el, '.pill, .surface')!.dispatchEvent(held);
    expect(held.defaultPrevented).to.be.true;
    expect(el.loopRange).to.deep.equal({ start: 9, end: 45 });
  });

  test('lists its keys in the shortcuts', async () => {
    const el = await player();
    const shortcuts = el.shadowRoot!.querySelector(
      'ia-av-player-shortcuts',
    )!.shadowRoot!;
    expect(shortcuts.textContent).to.contain('Start loop here');
    el.noLoop = true;
    await elementUpdated(el);
    await aTimeout(0);
    expect(shortcuts.textContent).not.to.contain('Start loop here');
  });

  test('draws the points where they are on the scrubber', async () => {
    const el = await player();
    el.setLoop(22.5, 67.5);
    await elementUpdated(el);
    await aTimeout(100);
    const rail = box(slider(el));
    const x = (selector: string) => {
      const rect = box($(el, selector)!);
      return rect.left + rect.width / 2;
    };
    // The thumb is 11px with its border, and travels the slider's own box.
    const at = (fraction: number) =>
      rail.left + 5.5 + (rail.width - 11) * fraction;
    expect(x('.loop-start')).to.be.closeTo(at(0.25), 1);
    expect(x('.loop-end')).to.be.closeTo(at(0.75), 1);
    expect(box($(el, '.loop-band')!).width).to.be.closeTo(
      (rail.width - 11) / 2,
      1,
    );
  });

  test('can be taken away by the page', async () => {
    const el = await player();
    el.setLoop(10, 20);
    const seen = changes(el);

    el.setAttribute('no-loop', '');
    await elementUpdated(el);
    expect(el.loopRange).to.equal(null);
    expect(seen.map(change => change.reason)).to.deep.equal(['cleared']);
    el.setLoop(10, 20);
    el.markLoopStart();
    el.markLoopEnd();
    expect(el.loopRange).to.equal(null);
    expect(press(el, 'a').defaultPrevented).to.be.false;
    await elementUpdated(el);
    expect($(el, '.loop-chip')).to.equal(null);
    $(el, '.settings')!.click();
    await elementUpdated(el);
    const menu = $(el, 'ia-av-player-menu') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await menu.updateComplete;
    expect(menu.shadowRoot!.querySelector('#tab-loop')).to.equal(null);
  });

  test('takes the shortest section as a setting', async () => {
    const el = await fixture<IAAVPlayer>(
      html`<ia-av-player
        loop-min-seconds="8"
        .tracks=${tracks()}
      ></ia-av-player>`,
    );
    made.push(el);
    el.setLoop(10, 11);
    expect(el.loopRange).to.deep.equal({ start: 10, end: 18 });
    el.loopMinSeconds = -1;
    expect(el.loopMinSeconds).to.equal(8);
  });

  test('ignores times that are not numbers', async () => {
    const el = await player();
    el.setLoop(Number.NaN, 20);
    el.setLoop(10, Number.POSITIVE_INFINITY);
    expect(el.loopRange).to.equal(null);
  });

  test('is left alone by external mode', async () => {
    const el = await player();
    el.setLoop(10, 20);
    el.externalTracks = [{ id: 'x', title: 'Theirs' }];
    el.setLoop(30, 40);
    el.markLoopStart();
    expect(el.loopRange).to.deep.equal({ start: 10, end: 20 });
    el.externalTracks = null;
    expect(el.loopRange).to.deep.equal({ start: 10, end: 20 });
  });

  test.each([
    ['another track', (el: IAAVPlayer) => el.next()],
    ['a chosen track', (el: IAAVPlayer) => el.selectTrack('three')],
    ['a new list', (el: IAAVPlayer) => (el.tracks = [track('new')])],
    ['an empty list', (el: IAAVPlayer) => (el.tracks = [])],
  ])('is cleared by %s', async (_, leave) => {
    const el = await player();
    el.setLoop(10, 20);
    const seen = changes(el);
    leave(el);
    expect(el.loopRange).to.equal(null);
    expect(seen).to.deep.equal([{ loop: null, reason: 'trackchange' }]);
  });

  test('is kept when the list changes around its track', async () => {
    const list = tracks();
    const el = await player(list);
    el.setLoop(10, 20);
    el.tracks = [list[0], track('new')];
    expect(el.loopRange).to.deep.equal({ start: 10, end: 20 });
  });

  test.each([320, 380, 545, 780])('fits a %ipx audio player', async width => {
    const el = await player(tracks(), { width });
    el.setSleepTimer(60);
    el.setLoop(10, 20);
    await aTimeout(100);
    const pill = $(el, '.pill')!;
    expect(pill.scrollWidth).to.equal(pill.clientWidth);
    const chip = box($(el, '.loop-chip')!);
    for (const button of controls(el).querySelectorAll('.transport button')) {
      if (box(button).width) {
        expect(chip.left).to.be.at.least(box(button).right);
      }
    }
    expect(chip.right).to.be.at.most(box(pill).right);
    expect(chip.top).to.be.at.least(box($(el, '.sleep-left')!).bottom);

    const items = await loopItems(el);
    expect(items.length).to.equal(3);
    const menu = $(el, 'ia-av-player-menu')!;
    const close = menu.shadowRoot!.querySelector('.close')!;
    expect(box(close).right).to.be.at.most(box(menu).right);
  });

  test.each([320, 780])('works on a %ipx video', async width => {
    const el = await player([track('a')], { width, mediaType: 'video' });
    el.seekTo(9);
    press(el, 'a');
    el.seekTo(45);
    press(el, 'b');
    await aTimeout(100);
    expect(el.loopRange).to.deep.equal({ start: 9, end: 45 });
    const stage = box(el.shadowRoot!.querySelector('.stage')!);
    const chip = box($(el, '.loop-chip')!);
    expect(chip.left).to.be.at.least(stage.left);
    expect(box($(el, '.loop-end')!).right).to.be.at.most(stage.right);
    expect((await axe.run(el)).violations).to.deep.equal([]);
  });
});

describe('IA AV Player: looping', () => {
  test('jumps back from the end, over and over', async () => {
    const el = await player();
    const ended = vi.fn();
    el.addEventListener('trackended', ended);
    await looping(el);
    const jumps = seeks(el);
    let furthest = 0;
    el.addEventListener('timeupdate', () => {
      furthest = Math.max(furthest, el.currentTime);
    });

    await vi.waitFor(() => expect(jumps.length).to.be.at.least(3), 4000);
    expect(jumps.every(to => Math.abs(to - 0.2) < 0.05)).to.be.true;
    expect(furthest).to.be.lessThan(0.85);
    expect(el.paused).to.be.false;
    expect(ended.mock.calls.length).to.equal(0);
  });

  test('jumps back as soon as the end is marked', async () => {
    const el = await player();
    el.loopMinSeconds = 0.1;
    el.play();
    await until(el, 'playing');
    el.markLoopStart();
    await vi.waitFor(() => expect(el.currentTime).to.be.greaterThan(0.3));
    const jumps = seeks(el);
    el.markLoopEnd();
    await vi.waitFor(() => expect(jumps.length).to.be.at.least(1), 4000);
    expect(jumps[0]).to.be.lessThan(0.2);
  });

  test('runs to the very end of a track', async () => {
    const el = await player();
    const ended = vi.fn();
    el.addEventListener('trackended', ended);
    el.loopMinSeconds = 0.1;
    el.play();
    await until(el, 'playing');
    el.setLoop(0.5, media(el).duration);
    const jumps = seeks(el);

    await vi.waitFor(() => expect(jumps.length).to.be.at.least(2), 4000);
    expect(el.currentTrackIndex).to.equal(0);
    expect(ended.mock.calls.length).to.equal(0);
    expect(el.paused).to.be.false;
  });

  test('plays on after a seek past the end', async () => {
    const el = await player();
    await looping(el);
    el.seekTo(0.7);
    await vi.waitFor(() => expect(el.currentTrackIndex).to.equal(1), 4000);
    expect(el.loopRange).to.equal(null);
  });

  test('plays into the loop from before it', async () => {
    const el = await player();
    await looping(el);
    el.seekTo(0);
    const jumps = seeks(el);
    await vi.waitFor(() => expect(jumps.length).to.be.at.least(2), 4000);
    expect(el.currentTrackIndex).to.equal(0);
  });

  test.each(['one', 'all'] as const)('holds with repeat %s', async repeat => {
    const el = await player();
    el.shuffle = true;
    el.repeat = repeat;
    await looping(el);
    const at = el.currentTrackIndex;
    const jumps = seeks(el);
    await vi.waitFor(() => expect(jumps.length).to.be.at.least(2), 4000);
    expect(el.currentTrackIndex).to.equal(at);
  });

  test("lets the track end for the sleep timer's end of track", async () => {
    const el = await player();
    await looping(el);
    el.setSleepTimer('track');
    await until(el, 'ended');
    expect(el.paused).to.be.true;
    expect(el.loopRange).to.deep.equal({ start: 0.2, end: 0.5 });
  });

  test.each(['loop first', 'timer first'])(
    'says the loop waits for that sleep timer, %s',
    async order => {
      const el = await player();
      if (order === 'loop first') el.setLoop(10, 20);
      el.setSleepTimer('track');
      if (order === 'timer first') el.setLoop(10, 20);
      await elementUpdated(el);
      expect(statusText(el)).to.contain(". The loop won't run");
    },
  );

  test('fits a loop set before the length is known', async () => {
    const el = await player([track('a', undefined, { duration: undefined })]);
    el.setLoop(500, 600);
    const seen = changes(el);
    el.play();
    await until(el, 'ended');
    expect(el.loopRange).to.equal(null);
    expect(seen).to.deep.equal([{ loop: null, reason: 'cleared' }]);
  });

  test('stops for a sleep timer with a set time', async () => {
    const el = await player();
    await looping(el);
    el.setSleepTimer(0.02);
    await vi.waitFor(() => expect(el.sleepTimer).to.equal(null), 4000);
    expect(el.paused).to.be.true;
    await aTimeout(300);
    expect(media(el).paused).to.be.true;
  });

  test('stays paused at the end, and jumps back on play', async () => {
    const el = await player();
    await looping(el);
    el.pause();
    el.markLoopEnd();
    const jumps = seeks(el);
    await aTimeout(200);
    expect(jumps.length).to.equal(0);
    el.play();
    await vi.waitFor(() => expect(jumps.length).to.be.at.least(1), 4000);
  });

  test('waits while casting through an adapter', async () => {
    const restore = pretendDeviceNearby();
    try {
      const el = await player();
      el.castAdapter = fakeCastAdapter(() => 90);
      await vi.waitFor(() => expect($(el, '.cast')).not.to.equal(null), 4000);
      el.loopMinSeconds = 0.1;
      // Inside the one second clip, which plays until the cast starts.
      el.setLoop(0.2, 0.8);
      el.play();
      $(el, '.cast')!.click();
      await vi.waitFor(() => expect(el.casting).to.be.true, 4000);
      await vi.waitFor(() =>
        expect(statusText(el)).to.contain("The loop won't run"),
      );
      expect(press(el, 'a').defaultPrevented).to.be.false;
      await elementUpdated(el);
      expect($(el, '.loop-chip')).to.equal(null);
      await vi.waitFor(() => expect(el.currentTime).to.be.greaterThan(2), 8000);
      expect(el.loopRange).to.deep.equal({ start: 0.2, end: 0.8 });
    } finally {
      restore();
    }
  });
});
