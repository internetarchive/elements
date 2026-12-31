import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';
import { userEvent } from 'vitest/browser';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import {
  fakeCastAdapter,
  pretendDeviceNearby,
} from './ia-av-player-story-cast';
import type { AVPlayerStatus, AVSleepTimerDetail, AVTrack } from './models';
import { track, tracks } from './player.test-helpers';

const made: IAAVPlayer[] = [];

/** A set time short enough to run out within a test, in minutes */
const MOMENT = 0.005;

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

/** Plays the current track out, from just before its end */
function finish(el: IAAVPlayer): void {
  el.seekTo(media(el).duration - 0.05);
}

/** The `sleeptimerchange` details from here on */
function changes(el: IAAVPlayer): AVSleepTimerDetail[] {
  const seen: AVSleepTimerDetail[] = [];
  el.addEventListener('sleeptimerchange', e =>
    seen.push((e as CustomEvent<AVSleepTimerDetail>).detail),
  );
  return seen;
}

/** Opens the menu at the sleep timer and gives back its options */
async function sleepOptions(el: IAAVPlayer): Promise<HTMLElement[]> {
  await vi.waitFor(() => expect($(el, '.settings')).not.to.equal(null), 4000);
  $(el, '.settings')!.click();
  await elementUpdated(el);
  const menu = $(el, 'ia-av-player-menu') as HTMLElement & {
    updateComplete: Promise<unknown>;
  };
  await menu.updateComplete;
  await vi.waitFor(() => {
    const tab = menu.shadowRoot!.querySelector<HTMLElement>('#tab-sleep');
    expect(tab).not.to.equal(null);
    tab!.click();
  }, 4000);
  await menu.updateComplete;
  return [
    ...menu.shadowRoot!.querySelectorAll<HTMLElement>('[role="menuitemradio"]'),
  ];
}

async function choose(el: IAAVPlayer, label: string): Promise<void> {
  const options = await sleepOptions(el);
  options.find(option => option.textContent?.trim() === label)!.click();
  await elementUpdated(el);
  await aTimeout(0);
}

/** The time left is inside the pill, and on none of its buttons */
function expectChipClear(el: IAAVPlayer): void {
  const box = (node: Element) => node.getBoundingClientRect();
  const chip = box($(el, '.sleep-left')!);
  const buttons = [...controls(el).querySelectorAll('.transport button')];
  for (const button of buttons) {
    if (box(button).width) {
      expect(chip.left).to.be.at.least(box(button).right);
    }
  }
  expect(chip.right).to.be.at.most(box($(el, '.pill')!).right);
}

afterEach(() => {
  made.splice(0).forEach(el => {
    el.pause();
    el.remove();
  });
});

describe('IA AV Player: sleep timer controls', () => {
  test('is off to start with', async () => {
    const el = await player();
    expect(el.sleepTimer).to.equal(null);
    expect(el.sleepTimerRemaining).to.equal(null);
    expect($(el, '.sleep-left')).to.equal(null);
  });

  test('offers the times and the end of the track', async () => {
    const el = await player();
    const options = await sleepOptions(el);
    expect(options.map(o => o.textContent?.trim())).to.deep.equal([
      'Off',
      'End of track',
      '5 minutes',
      '10 minutes',
      '15 minutes',
      '30 minutes',
      '45 minutes',
      '60 minutes',
    ]);
    expect(options[0].getAttribute('aria-checked')).to.equal('true');
  });

  test('offers the times the page gives it', async () => {
    const el = await player();
    el.sleepTimerMinutes = [1, 90];
    const options = await sleepOptions(el);
    expect(options.map(o => o.textContent?.trim())).to.deep.equal([
      'Off',
      'End of track',
      '1 minute',
      '90 minutes',
    ]);
  });

  test('shows the time left, and changes and cancels it', async () => {
    const el = await player();
    const seen = changes(el);

    await choose(el, '15 minutes');
    expect(el.sleepTimer).to.equal(15);
    expect(statusText(el)).to.equal('Sleep timer set for 15 minutes');
    const chip = $(el, '.sleep-left')!;
    expect(chip.textContent?.trim()).to.equal('15:00');
    expect(chip.getAttribute('aria-label')).to.equal(
      'Sleep timer: 15 minutes left',
    );
    expect((await axe.run(el)).violations).to.deep.equal([]);

    // The time left opens the menu on the timer.
    chip.click();
    await elementUpdated(el);
    const menu = $(el, 'ia-av-player-menu') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await menu.updateComplete;
    const items = [
      ...menu.shadowRoot!.querySelectorAll<HTMLElement>(
        '[role="menuitemradio"]',
      ),
    ];
    expect(items[4].getAttribute('aria-checked')).to.equal('true');
    expect(menu.shadowRoot!.activeElement).to.equal(items[4]);
    items[0].click();
    await elementUpdated(el);
    await aTimeout(0);

    expect(el.sleepTimer).to.equal(null);
    expect($(el, '.sleep-left')).to.equal(null);
    expect(controls(el).activeElement).to.equal($(el, '.settings'));
    expect(statusText(el)).to.equal('Sleep timer off');
    expect(seen).to.deep.equal([
      { sleepTimer: 15, reason: 'set' },
      { sleepTimer: null, reason: 'cancelled' },
    ]);
  });

  test('ignores what is not a time', async () => {
    const el = await player();
    const seen = changes(el);
    el.setSleepTimer(0);
    el.setSleepTimer(-5);
    el.setSleepTimer(Number.NaN);
    el.setSleepTimer('soon' as 'track');
    el.setSleepTimer(null);
    expect(el.sleepTimer).to.equal(null);
    expect(seen).to.deep.equal([]);
  });

  test('can be taken away by the page', async () => {
    const el = await player();
    el.setSleepTimer('track');
    const seen = changes(el);

    el.setAttribute('no-sleep-timer', '');
    await elementUpdated(el);
    expect(el.sleepTimer).to.equal(null);
    expect(seen).to.deep.equal([{ sleepTimer: null, reason: 'cancelled' }]);
    el.setSleepTimer(5);
    expect(el.sleepTimer).to.equal(null);
    await elementUpdated(el);
    expect($(el, '.sleep-left')).to.equal(null);
  });

  test('is cancelled by external mode', async () => {
    const el = await player();
    el.setSleepTimer(5);
    el.externalTracks = [{ id: 'x', title: 'Theirs' }];
    expect(el.sleepTimer).to.equal(null);
    await elementUpdated(el);
    expect(statusText(el)).to.equal('Sleep timer off');
    el.setSleepTimer(5);
    expect(el.sleepTimer).to.equal(null);
  });

  test('keeps the list out of the Tab order, and scrolls with the keys', async () => {
    const el = await player();
    el.setSleepTimer(60);
    const options = await sleepOptions(el);
    const menu = $(el, 'ia-av-player-menu')!.shadowRoot!;
    const list = menu.querySelector<HTMLElement>('.options')!;
    expect(list.getAttribute('tabindex')).to.equal('-1');

    const inView = () => {
      const item = menu.activeElement!.getBoundingClientRect();
      const box = list.getBoundingClientRect();
      expect(item.top).to.be.at.least(box.top - 1);
      expect(item.bottom).to.be.at.most(box.bottom + 1);
    };
    // From the tab down to the checked time, the last one.
    await userEvent.keyboard('{ArrowDown}');
    expect(menu.activeElement).to.equal(options[7]);
    inView();
    await userEvent.keyboard('{Home}');
    expect(menu.activeElement).to.equal(options[0]);
    inView();
    await userEvent.keyboard('{ArrowUp}');
    expect(menu.activeElement).to.equal(options[7]);
    inView();

    // Past the list to Close, or to the tab where buttons aren't Tab stops.
    await userEvent.tab({ shift: true });
    expect(['Close', 'Sleep timer']).to.include(
      menu.activeElement?.getAttribute('aria-label'),
    );
  });

  test.each([
    [false, 310],
    [false, 320],
    [true, 310],
    [true, 320],
  ])('keeps an hour off the buttons, cast %s, %ipx', async (cast, width) => {
    const restore = cast ? pretendDeviceNearby() : () => {};
    try {
      const el = await player(tracks(), { width });
      if (cast) {
        el.castAdapter = fakeCastAdapter(() => 90);
        await vi.waitFor(() => expect($(el, '.cast')).not.to.equal(null), 4000);
      }
      el.setSleepTimer(60);
      await aTimeout(100);
      expect($(el, '.sleep-left')!.textContent?.trim()).to.equal('60:00');
      expectChipClear(el);
    } finally {
      restore();
    }
  });

  test('has its icon in a narrow player before a length is known', async () => {
    const el = await player([track('a', undefined, { duration: undefined })], {
      width: 320,
    });
    el.setSleepTimer('track');
    await aTimeout(100);
    const chip = $(el, '.sleep-left')!;
    expect(chip.textContent?.trim()).to.equal('');
    const icon = chip.querySelector('.ia-icon')!.getBoundingClientRect();
    expect(icon.width).to.be.greaterThan(0);
    expectChipClear(el);
  });

  test.each([320, 380, 545, 780])('fits a %ipx audio player', async width => {
    const el = await player(tracks(), { width });
    el.setSleepTimer(60);
    await aTimeout(100);
    const pill = $(el, '.pill')!;
    expect(pill.scrollWidth).to.equal(pill.clientWidth);
    expectChipClear(el);

    const options = await sleepOptions(el);
    expect(options.length).to.equal(8);
    const menu = $(el, 'ia-av-player-menu')!;
    const close = menu.shadowRoot!.querySelector('.close')!;
    expect(close.getBoundingClientRect().right).to.be.at.most(
      menu.getBoundingClientRect().right,
    );
  });

  test.each([320, 780])('shows on a %ipx video', async width => {
    const el = await player([track('a')], { width, mediaType: 'video' });
    el.setSleepTimer(10);
    await aTimeout(100);
    const chip = $(el, '.sleep-left')!;
    expect(chip.textContent?.trim()).to.equal('10:00');
    const stage = el.shadowRoot!.querySelector('.stage')!;
    expect(chip.getBoundingClientRect().right).to.be.at.most(
      stage.getBoundingClientRect().right,
    );
    expect((await axe.run(el)).violations).to.deep.equal([]);
  });
});

describe('IA AV Player: sleep timer at the end of a track', () => {
  test('stops there with repeat one', async () => {
    const el = await player();
    el.repeat = 'one';
    el.play();
    await until(el, 'playing');
    el.setSleepTimer('track');
    const seen = changes(el);

    finish(el);
    await until(el, 'ended');
    expect(el.paused).to.be.true;
    expect(el.currentTrackIndex).to.equal(0);
    expect(el.sleepTimer).to.equal(null);
    expect(seen).to.deep.equal([{ sleepTimer: null, reason: 'fired' }]);
    expect(statusText(el)).to.equal('Sleep timer ended. Playback paused.');
    await aTimeout(200);
    expect(media(el).paused).to.be.true;
  });

  test.each([false, true])(
    'never starts the next one, shuffle %s',
    async shuffle => {
      const el = await player();
      el.shuffle = shuffle;
      el.repeat = 'all';
      el.play();
      await until(el, 'playing');
      el.setSleepTimer('track');
      const at = el.currentTrackIndex;
      const listEnds = vi.fn();
      el.addEventListener('playlistended', listEnds);

      finish(el);
      await until(el, 'ended');
      expect(el.currentTrackIndex).to.equal(at);
      expect(listEnds.mock.calls.length).to.equal(0);

      el.next();
      await until(el, 'playing');
      expect(el.currentTrackIndex).not.to.equal(at);
    },
  );

  test('follows the listener to another track', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    el.setSleepTimer('track');
    el.next();
    await until(el, 'playing');
    expect(el.sleepTimer).to.equal('track');

    finish(el);
    await until(el, 'ended');
    expect(el.currentTrack!.id).to.equal('two');
  });

  test('wins over a page that moves on at trackended', async () => {
    const el = await player();
    el.addEventListener('trackended', () => el.selectTrack('three'));
    el.play();
    await until(el, 'playing');
    el.setSleepTimer('track');

    finish(el);
    await vi.waitFor(() => expect(el.sleepTimer).to.equal(null), 4000);
    await aTimeout(200);
    expect(el.paused).to.be.true;
    expect(media(el).paused).to.be.true;
  });

  test('still says the playlist ended after the last track', async () => {
    const el = await player([track('a')]);
    const listEnds = vi.fn();
    el.addEventListener('playlistended', listEnds);
    el.play();
    await until(el, 'playing');
    el.setSleepTimer('track');

    finish(el);
    await until(el, 'ended');
    expect(listEnds.mock.calls.length).to.equal(1);
  });

  test('shows the time left in the track', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    el.pause();
    el.seekTo(0);
    el.setSleepTimer('track');
    expect(el.sleepTimerRemaining).to.be.closeTo(el.duration, 0.01);
    el.playbackRate = 2;
    expect(el.sleepTimerRemaining).to.be.closeTo(el.duration / 2, 0.01);
    await elementUpdated(el);
    expect($(el, '.sleep-left')!.getAttribute('aria-label')).to.equal(
      'Sleep timer: end of track',
    );
  });
});

describe('IA AV Player: sleep timer with a set time', () => {
  test('pauses when the time has played', async () => {
    const el = await player();
    el.repeat = 'one';
    el.play();
    await until(el, 'playing');
    const seen = changes(el);
    el.setSleepTimer(MOMENT);

    await vi.waitFor(() => expect(el.sleepTimer).to.equal(null), 4000);
    expect(el.paused).to.be.true;
    expect(media(el).paused).to.be.true;
    expect(seen.map(change => change.reason)).to.deep.equal(['set', 'fired']);
    expect(statusText(el)).to.equal('Sleep timer ended. Playback paused.');

    el.play();
    await until(el, 'playing');
  });

  test('holds while paused, and through seeks', async () => {
    const el = await player();
    el.setSleepTimer(1);
    await aTimeout(200);
    expect(el.sleepTimerRemaining).to.equal(60);

    // A press, since WebKit can refuse a play that nothing pressed for.
    await userEvent.click($(el, '.play')!);
    await until(el, 'playing');
    el.pause();
    await aTimeout(100);
    const left = el.sleepTimerRemaining!;
    el.seekTo(1);
    await aTimeout(200);
    el.seekTo(0);
    await aTimeout(200);
    expect(el.sleepTimerRemaining).to.equal(left);
    expect(left).to.be.greaterThan(58);
  });

  test('carries on over a change of track', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    el.setSleepTimer(1);
    await vi.waitFor(
      () => expect(el.sleepTimerRemaining).to.be.lessThan(60),
      4000,
    );
    const left = el.sleepTimerRemaining!;
    el.next();
    await until(el, 'playing');
    expect(el.sleepTimer).to.equal(1);
    expect(el.sleepTimerRemaining).to.be.at.most(left);
    expect(el.sleepTimerRemaining).to.be.greaterThan(left - 2);
  });

  test('keeps counting on a cast device', async () => {
    const restore = pretendDeviceNearby();
    try {
      const el = await player();
      el.castAdapter = fakeCastAdapter(() => 90);
      await vi.waitFor(() => expect($(el, '.cast')).not.to.equal(null), 4000);
      el.play();
      $(el, '.cast')!.click();
      await vi.waitFor(() => expect(el.casting).to.be.true, 4000);
      await until(el, 'playing');

      el.setSleepTimer(MOMENT * 4);
      await vi.waitFor(() => expect(el.sleepTimer).to.equal(null), 8000);
      expect(el.paused).to.be.true;
      expect(el.casting).to.be.true;
    } finally {
      restore();
    }
  });
});
