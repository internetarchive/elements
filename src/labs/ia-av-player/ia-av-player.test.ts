import { elementUpdated, fixture, oneEvent } from '@open-wc/testing-helpers';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import type { AVPlayerStatus, AVTrack } from './models';
import { BROKEN_URL, springMp3, track, tracks } from './player.test-helpers';

const made: IAAVPlayer[] = [];

async function player(
  list: AVTrack[] = tracks(),
  width = 780,
): Promise<IAAVPlayer> {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: ${width}px"
      .tracks=${list}
    ></ia-av-player>`,
  );
  made.push(el);
  return el;
}

const controls = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('ia-av-player-audio-controls')!.shadowRoot!;
const $ = <T extends Element = HTMLButtonElement>(
  el: IAAVPlayer,
  selector: string,
) => controls(el).querySelector<T & HTMLElement>(selector)!;
const audio = (el: IAAVPlayer) => el.shadowRoot!.querySelector('audio')!;
const playlistRoot = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('ia-av-player-playlist')!.shadowRoot!;
const rows = (el: IAAVPlayer) => [
  ...playlistRoot(el).querySelectorAll('button'),
];
const statusText = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent?.trim();

const until = (el: IAAVPlayer, status: AVPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(status), 4000);

async function press(el: IAAVPlayer, selector: string): Promise<void> {
  $(el, selector).click();
  await elementUpdated(el);
}

afterEach(() => {
  made.splice(0).forEach(el => el.pause());
});

describe('IA AV Player: one press of play', () => {
  test('plays when play() is called before connecting', async () => {
    const el = document.createElement('ia-av-player');
    el.tracks = tracks();
    el.play();
    document.body.append(el);
    made.push(el);

    await until(el, 'playing');
    expect(audio(el).paused).to.be.false;
    el.remove();
  });

  test('plays on a click right after the first render', async () => {
    const el = await player();
    $(el, '.play').click();

    await until(el, 'playing');
    expect(audio(el).paused).to.be.false;
  });

  test('plays when play() comes before the tracks', async () => {
    const el = await player([]);
    el.play();
    el.tracks = tracks();

    await until(el, 'playing');
  });

  test('loads nothing until play', async () => {
    const el = await player();

    expect(audio(el).preload).to.equal('none');
    expect(audio(el).readyState).to.equal(0);
  });

  test('autoplays once', async () => {
    const el = await fixture<IAAVPlayer>(
      html`<ia-av-player autoplay .tracks=${tracks()}></ia-av-player>`,
    );
    made.push(el);
    await until(el, 'playing');

    el.pause();
    el.tracks = tracks().reverse();
    await elementUpdated(el);
    expect(el.paused).to.be.true;
  });
});

describe('IA AV Player: a player off the page', () => {
  const quiet = async (el: IAAVPlayer) => {
    made.push(el);
    await elementUpdated(el);
    expect(el.paused).to.be.true;
  };

  test('does not autoplay when removed in the same task', async () => {
    const el = document.createElement('ia-av-player');
    el.autoplay = true;
    el.tracks = tracks();
    document.body.append(el);
    el.remove();

    await quiet(el);
  });

  test('does not autoplay tracks set after it is removed', async () => {
    const el = await fixture<IAAVPlayer>(
      html`<ia-av-player autoplay></ia-av-player>`,
    );
    el.remove();
    el.tracks = tracks();

    await quiet(el);
  });
});

describe('IA AV Player: autoplay skipped off the page', () => {
  test('does not fire later, after the player is put back', async () => {
    const el = await fixture<IAAVPlayer>(
      html`<ia-av-player autoplay></ia-av-player>`,
    );
    made.push(el);
    const parent = el.parentElement!;
    el.remove();
    el.tracks = tracks();
    await elementUpdated(el);

    parent.append(el);
    el.muted = true;
    await elementUpdated(el);

    expect(el.paused).to.be.true;
  });
});

describe('IA AV Player: every control', () => {
  test('keeps focus on Next when it becomes unavailable', async () => {
    const el = await player();
    el.selectTrack('two', { play: false });
    await elementUpdated(el);
    $(el, '.next').focus();

    await press(el, '.next');
    expect(el.currentTrackIndex).to.equal(2);
    expect(controls(el).activeElement).to.equal($(el, '.next'));
    await press(el, '.next');
    expect(el.currentTrackIndex).to.equal(2);
  });

  test('play and pause', async () => {
    const el = await player();
    await press(el, '.play');
    await until(el, 'playing');
    await elementUpdated(el);
    expect($(el, '.play').getAttribute('aria-label')).to.equal('Pause');

    await press(el, '.play');
    expect(audio(el).paused).to.be.true;
    expect($(el, '.play').getAttribute('aria-label')).to.equal('Play');
  });

  test('shows a spinner while loading, and a second press cancels', async () => {
    const el = await player();
    await press(el, '.play');
    expect($(el, '.play ia-status-indicator')).to.exist;
    expect($(el, '.play').getAttribute('aria-label')).to.equal('Pause');

    await press(el, '.play');
    expect(audio(el).paused).to.be.true;
    expect(el.paused).to.be.true;
  });

  test('back, next and previous', async () => {
    const el = await player();
    el.backSeconds = 0.5;
    el.play();
    await until(el, 'playing');
    el.pause();
    el.seekTo(0.9);
    await elementUpdated(el);

    await press(el, '.back');
    expect(audio(el).currentTime).to.be.closeTo(0.4, 0.1);

    await press(el, '.next');
    expect(audio(el).src).to.contain('spring');
    await until(el, 'playing');

    await press(el, '.previous');
    expect(audio(el).src).to.contain('arrow');
    expect(el.currentTrackIndex).to.equal(0);
  });

  test('disables next on the last track', async () => {
    const el = await player();
    el.selectTrack('three', { play: false });
    await elementUpdated(el);

    expect($(el, '.next').getAttribute('aria-disabled')).to.equal('true');
    expect(el.paused).to.be.true;
  });

  test('mute, volume slider and speed', async () => {
    const el = await player();
    await press(el, '.mute');
    expect(audio(el).muted).to.be.true;
    expect($(el, '.mute').getAttribute('aria-label')).to.equal('Unmute');

    const slider = $<HTMLInputElement>(el, '.volume-range');
    slider.value = '0.3';
    slider.dispatchEvent(new Event('input'));
    await elementUpdated(el);
    expect(audio(el).volume).to.equal(0.3);
    expect(audio(el).muted).to.be.false;
    expect(slider.getAttribute('aria-valuetext')).to.equal('30 percent');

    await press(el, '.settings');
    const menu = $<HTMLElement>(el, 'ia-av-player-menu');
    await elementUpdated(menu);
    menu
      .shadowRoot!.querySelectorAll<HTMLElement>('[role="menuitemradio"]')[7]
      .click();
    await elementUpdated(el);
    expect(audio(el).playbackRate).to.equal(2);
    expect($(el, 'ia-av-player-menu')).to.be.null;
  });

  test('a scrub seeks the audio and plays', async () => {
    const el = await player();
    const scrubber = $(el, 'ia-scrubber-bar');
    const value = { detail: { value: 0.5 } };
    scrubber.dispatchEvent(new CustomEvent('userInteractionStarted'));
    scrubber.dispatchEvent(new CustomEvent('valuechange', value));
    scrubber.dispatchEvent(new CustomEvent('userInteractionEnded'));

    await until(el, 'playing');
    expect(audio(el).currentTime).to.be.at.least(0.5);
  });

  test('a row plays its track', async () => {
    const el = await player();
    rows(el)[1].click();

    await until(el, 'playing');
    await elementUpdated(el);
    expect(audio(el).src).to.contain('spring');
    expect(rows(el)[1].getAttribute('aria-current')).to.equal('true');
  });

  test('keeps an unplayable track listed and highlighted', async () => {
    const el = await player([track('a'), track('bad', [BROKEN_URL])]);
    rows(el)[1].click();
    await until(el, 'error');
    await elementUpdated(el);

    expect(rows(el).length).to.equal(2);
    expect(rows(el)[1].getAttribute('aria-current')).to.equal('true');
  });

  test('works without a waveform, or with one that fails', async () => {
    const el = await player([
      track('a', undefined, { waveformUrl: 'data:image/png;base64,AAAA' }),
    ]);
    await vi.waitFor(() => expect($(el, 'ia-waveform-progress')).to.be.null);
    expect($(el, 'ia-scrubber-bar')).to.exist;
  });
});

describe('IA AV Player: events', () => {
  test('emits trackchange, statuschange, volumechange and ratechange', async () => {
    const el = await player();

    setTimeout(() => el.next());
    const change = await oneEvent(el, 'trackchange');
    expect(change.detail.reason).to.equal('user');
    expect(change.bubbles).to.be.false;
    await until(el, 'playing');

    setTimeout(() => (el.volume = 0.2));
    expect((await oneEvent(el, 'volumechange')).detail).to.deep.equal({
      volume: 0.2,
      muted: false,
    });

    setTimeout(() => (el.playbackRate = 1.25));
    expect((await oneEvent(el, 'ratechange')).detail).to.deep.equal({
      playbackRate: 1.25,
    });

    setTimeout(() => el.pause());
    expect((await oneEvent(el, 'statuschange')).detail).to.deep.equal({
      status: 'paused',
    });
  });

  test('announces auto-advance and errors, not presses', async () => {
    const el = await player([track('a'), track('b', [springMp3])]);
    el.play();
    await until(el, 'playing');
    expect(statusText(el)).to.equal('');

    el.seekTo(audio(el).duration - 0.05);
    await vi.waitFor(
      () => expect(statusText(el)).to.equal('Now playing: Track b'),
      4000,
    );

    el.tracks = [track('c', [BROKEN_URL])];
    await until(el, 'error');
    await elementUpdated(el);
    expect(statusText(el)).to.equal("This track can't be played.");
  });
});

describe('IA AV Player: errors', () => {
  test('offers a retry inside the pill', async () => {
    const el = await player([track('a', [BROKEN_URL])]);
    $(el, '.play').focus();
    await press(el, '.play');
    await until(el, 'error');
    await elementUpdated(el);

    expect($(el, '.transport')).to.be.null;
    expect($(el, '.error').textContent).to.contain(
      "This track can't be played.",
    );
    expect(controls(el).activeElement).to.equal($(el, '.retry'));

    await press(el, '.retry');
    expect(el.status).to.equal('loading');
  });
});

describe('IA AV Player: keyboard', () => {
  const key = async (el: IAAVPlayer, target: Element, name: string) => {
    const event = new KeyboardEvent('keydown', {
      key: name,
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    target.dispatchEvent(event);
    await elementUpdated(el);
    return event;
  };

  test('handles keys on the pill and keeps them there', async () => {
    const el = await player();
    const pill = $<HTMLElement>(el, '.pill');
    const outside = vi.fn();
    document.addEventListener('keydown', outside);

    const space = await key(el, pill, ' ');
    expect(el.paused).to.be.false;
    expect(space.defaultPrevented).to.be.true;

    await key(el, pill, 'm');
    expect(audio(el).muted).to.be.true;
    await key(el, pill, 'm');
    await key(el, pill, 'ArrowDown');
    expect(audio(el).volume).to.equal(0.8);
    expect(outside).not.toHaveBeenCalled();
    document.removeEventListener('keydown', outside);
  });

  test('seeks by arrow without starting playback', async () => {
    const el = await player();
    const pill = $<HTMLElement>(el, '.pill');

    await key(el, pill, 'ArrowRight');
    expect(el.currentTime).to.equal(5);
    await key(el, pill, '5');
    expect(el.currentTime).to.equal(45);
    await key(el, pill, 'ArrowLeft');
    expect(el.currentTime).to.equal(40);
    expect(el.paused).to.be.true;
  });

  test('ignores modifier combinations', async () => {
    const el = await player();
    $(el, '.pill').dispatchEvent(
      new KeyboardEvent('keydown', { key: 'm', metaKey: true }),
    );

    expect(audio(el).muted).to.be.false;
  });

  test('tabs through the controls in order', async () => {
    const el = await player();
    const deepFocus = () => {
      let active = document.activeElement;
      while (active?.shadowRoot?.activeElement) {
        active = active.shadowRoot.activeElement;
      }
      return active as HTMLElement;
    };
    $(el, '.play').focus();
    const order = ['play'];
    for (let i = 0; i < 9; i += 1) {
      await userEvent.tab();
      const at = deepFocus();
      order.push(at.id || at.className);
    }

    expect(order).to.deep.equal([
      'play',
      'back',
      'mute',
      'volume-range',
      'previous',
      'next',
      'settings',
      'shuffle',
      'repeat',
      'slider',
    ]);
  });

  test('opens the volume slider for keyboard focus', async () => {
    const el = await player();
    $(el, '.back').focus();
    await userEvent.tab();
    await elementUpdated(el);

    expect($(el, '.volume-open')).to.exist;
  });

  test.each(['.back', '.mute', '.previous', '.next', '.settings'])(
    'plays or pauses on Space after a click on %s',
    async selector => {
      const el = await player();
      el.selectTrack('two', { play: false });
      await elementUpdated(el);
      await userEvent.click($(el, selector));
      if (selector === '.settings') await userEvent.click($(el, selector));
      // Previous and Next start playing.
      el.pause();
      await elementUpdated(el);
      const before = [el.currentTrackIndex, el.muted];

      await userEvent.keyboard(' ');
      await until(el, 'playing');
      await userEvent.keyboard(' ');
      await until(el, 'paused');

      expect([el.currentTrackIndex, el.muted]).to.deep.equal(before);
      expect($(el, 'ia-av-player-menu')).to.be.null;
    },
  );

  test('plays on Space after a speed is picked with the pointer', async () => {
    const el = await player();
    await userEvent.click($(el, '.settings'));
    const menu = $(el, 'ia-av-player-menu');
    await elementUpdated(menu);
    await userEvent.click(
      menu.shadowRoot!.querySelectorAll('[role="menuitemradio"]')[2],
    );
    await elementUpdated(el);

    await userEvent.keyboard(' ');

    await until(el, 'playing');
    expect($(el, 'ia-av-player-menu')).to.be.null;
  });

  test.each([' ', '{Enter}'])(
    'presses a button reached with Tab on "%s"',
    async key => {
      const el = await player();
      $(el, '.back').focus();
      await userEvent.tab();

      await userEvent.keyboard(key);

      expect(el.muted).to.be.true;
      expect(el.paused).to.be.true;
    },
  );

  test('presses a clicked button again once Tab comes back to it', async () => {
    const el = await player();
    await userEvent.click($(el, '.mute'));
    await userEvent.tab();
    await userEvent.tab({ shift: true });
    expect(controls(el).activeElement).to.equal($(el, '.mute'));

    await userEvent.keyboard(' ');

    expect(el.muted).to.be.false;
    expect(el.paused).to.be.true;
  });

  test('plays or pauses on Space after a click on a track', async () => {
    const el = await player();
    await userEvent.click(rows(el)[1]);
    await until(el, 'playing');

    await userEvent.keyboard(' ');
    await until(el, 'paused');
    await userEvent.keyboard(' ');
    await until(el, 'playing');
    expect(el.currentTrackIndex).to.equal(1);
  });

  test('selects a track reached with Tab on Space', async () => {
    const el = await player();
    rows(el)[0].focus();
    await userEvent.tab();

    await userEvent.keyboard(' ');

    await until(el, 'playing');
    expect(el.currentTrackIndex).to.equal(1);
  });

  test('closes the menu on Escape and returns focus', async () => {
    const el = await player();
    await press(el, '.settings');
    expect($(el, '.settings').getAttribute('aria-expanded')).to.equal('true');
    await elementUpdated($(el, 'ia-av-player-menu'));

    await userEvent.keyboard('{Escape}');
    await elementUpdated(el);

    expect($(el, 'ia-av-player-menu')).to.be.null;
    expect(controls(el).activeElement).to.equal($(el, '.settings'));
  });

  test('closes from the button when the click focuses the pill', async () => {
    const el = await player();
    await press(el, '.settings');
    await elementUpdated($(el, 'ia-av-player-menu'));

    // What WebKit does with focus on a click.
    $<HTMLElement>(el, '.pill').focus();
    await press(el, '.settings');

    expect($(el, 'ia-av-player-menu')).to.be.null;
    expect(controls(el).activeElement).to.equal($(el, '.settings'));
  });

  test('closes the menu on a press elsewhere', async () => {
    const el = await player();
    await press(el, '.settings');

    document.body.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true }),
    );
    await elementUpdated(el);

    expect($(el, 'ia-av-player-menu')).to.be.null;
  });
});

describe('IA AV Player: layout', () => {
  const shown = (el: IAAVPlayer, selector: string) =>
    getComputedStyle($<HTMLElement>(el, selector)).display !== 'none';

  test.each([
    [545, true, true],
    [544, true, false],
    [490, true, false],
    [489, false, false],
  ])('at %ipx: time %s, total %s', async (width, time, total) => {
    const el = await player(tracks(), width);

    expect(shown(el, '.time')).to.equal(time);
    if (time) expect(shown(el, '.total')).to.equal(total);
  });

  test('places the controls of a 780px album player', async () => {
    const el = await player();
    const left = $<HTMLElement>(el, '.pill').getBoundingClientRect().left;
    const x = (selector: string) =>
      Math.round($(el, selector).getBoundingClientRect().left - left);

    expect(
      ['.play', '.back', '.mute', '.previous', '.next', '.settings'].map(x),
    ).to.deep.equal([25, 60, 95, 139, 174, 209]);
    expect(x('.time')).to.equal(239);
    expect(x('.wave')).to.equal(332);
  });

  test('places a single track player without track buttons', async () => {
    const el = await player([track('a')]);
    const left = $<HTMLElement>(el, '.pill').getBoundingClientRect().left;

    expect($(el, '.previous')).to.be.null;
    expect($(el, '.wave').getBoundingClientRect().left - left).to.equal(262);
  });

  test('opens the menu 55px below the top of the pill', async () => {
    const el = await player();
    await press(el, '.settings');

    const pill = $(el, '.pill').getBoundingClientRect();
    const menu = $(el, 'ia-av-player-menu').getBoundingClientRect();
    expect(menu.top - pill.top).to.equal(55);
    expect(menu.left - pill.left).to.equal(59);
  });

  test('uses two columns from 725px with more than eight tracks', async () => {
    const many = Array.from({ length: 10 }, (_, i) => track(String(i)));
    const columns = async (width: number) => {
      const el = await player(many, width);
      return new Set(rows(el).map(r => r.getBoundingClientRect().left)).size;
    };

    expect(await columns(725)).to.equal(2);
    expect(await columns(724)).to.equal(1);
  });

  test('does not overflow sideways at 380px', async () => {
    const el = await player(tracks(), 380);
    await press(el, '.settings');

    expect(el.scrollWidth).to.equal(380);
    const menu = $(el, 'ia-av-player-menu').getBoundingClientRect();
    expect(menu.right).to.be.at.most(el.getBoundingClientRect().right);
  });
});

describe('IA AV Player: pages and the OS', () => {
  test('runs two players independently', async () => {
    const first = await player();
    const second = await player();
    first.play();

    await until(first, 'playing');
    expect(second.paused).to.be.true;
  });

  test('pauses when removed', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');

    el.remove();
    expect(el.paused).to.be.true;
  });

  test('claims the media session on playing and releases it', async () => {
    const session = {
      metadata: null as MediaMetadata | null,
      playbackState: 'none',
      setActionHandler: vi.fn(),
      setPositionState: vi.fn(),
    };
    Object.defineProperty(navigator, 'mediaSession', {
      configurable: true,
      get: () => session,
    });
    try {
      const el = await player();
      el.albumTitle = 'Album';
      await elementUpdated(el);
      expect(session.metadata).to.be.null;

      el.play();
      await until(el, 'playing');
      expect(session.metadata?.title).to.equal('Track one');
      expect(session.metadata?.album).to.equal('Album');
      expect(session.setPositionState).toHaveBeenCalled();

      el.next();
      expect(session.metadata?.title).to.equal('Track two');

      el.tracks = tracks().map(t => ({ ...t, title: `New ${t.id}` }));
      expect(session.metadata?.title).to.equal('New two');

      el.remove();
      expect(session.metadata).to.be.null;
    } finally {
      Reflect.deleteProperty(navigator, 'mediaSession');
    }
  });
});

describe('IA AV Player: accessibility', () => {
  const violations = async (el: IAAVPlayer) =>
    (await axe.run(el)).violations.map(v => v.id);

  test('has a named region and a readable seek position', async () => {
    const el = await player();
    el.seekTo(65);
    await elementUpdated(el);
    const scrubber = $(el, 'ia-scrubber-bar');
    await elementUpdated(scrubber);

    expect(
      el.shadowRoot!.querySelector('section')!.getAttribute('aria-label'),
    ).to.equal('Audio player');
    expect(
      scrubber
        .shadowRoot!.querySelector('input')!
        .getAttribute('aria-valuetext'),
    ).to.equal('01:05 of 01:30');
  });

  test('passes axe idle, playing, with the menu open and failed', async () => {
    const el = await player();
    expect(await violations(el)).to.deep.equal([]);

    el.play();
    await until(el, 'playing');
    await elementUpdated(el);
    expect(await violations(el)).to.deep.equal([]);

    await press(el, '.settings');
    await elementUpdated($(el, 'ia-av-player-menu'));
    expect(await violations(el)).to.deep.equal([]);

    el.tracks = [track('a', [BROKEN_URL])];
    await until(el, 'error');
    await elementUpdated(el);
    expect(await violations(el)).to.deep.equal([]);
  });
});
