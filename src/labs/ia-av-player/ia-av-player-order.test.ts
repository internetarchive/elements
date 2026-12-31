import { elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import type { AVPlayerStatus, AVTrack } from './models';
import { BROKEN_URL, track, tracks } from './player.test-helpers';

const made: IAAVPlayer[] = [];

async function player(
  list: AVTrack[] = tracks(),
  { width = 780, mediaType = 'audio' } = {},
): Promise<IAAVPlayer> {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: ${width}px"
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
const audio = (el: IAAVPlayer) => el.shadowRoot!.querySelector('audio')!;
const statusText = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent?.trim();
const until = (el: IAAVPlayer, status: AVPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(status), 4000);

/** Waits for the buttons, which come once the controls are measured */
const shown = (el: IAAVPlayer, selector: string) =>
  vi.waitFor(() => expect($(el, selector)).not.to.equal(null), 4000);

async function press(el: IAAVPlayer, selector: string): Promise<void> {
  await shown(el, selector);
  $(el, selector)!.click();
  await elementUpdated(el);
}

/** Plays the current track out, from just before its end */
function finish(el: IAAVPlayer): void {
  el.seekTo(audio(el).duration - 0.05);
}

/** The names of the events fired from here on */
function watch(el: IAAVPlayer, ...types: string[]): string[] {
  const seen: string[] = [];
  types.forEach(type => el.addEventListener(type, () => seen.push(type)));
  return seen;
}

afterEach(() => {
  made.splice(0).forEach(el => {
    el.pause();
    el.remove();
  });
});

describe('IA AV Player: shuffle and repeat settings', () => {
  test('are off to start with', async () => {
    const el = await player();
    expect(el.shuffle).to.be.false;
    expect(el.repeat).to.equal('off');
  });

  test('take their first state from attributes', async () => {
    const el = await fixture<IAAVPlayer>(
      html`<ia-av-player shuffle repeat="all"></ia-av-player>`,
    );
    expect(el.shuffle).to.be.true;
    expect(el.repeat).to.equal('all');
    el.repeat = 'sometimes' as 'off';
    expect(el.repeat).to.equal('off');
  });

  test('report changes from the page and from the buttons', async () => {
    const el = await player();
    const changes: unknown[] = [];
    el.addEventListener('shufflechange', e =>
      changes.push((e as CustomEvent).detail),
    );
    el.addEventListener('repeatchange', e =>
      changes.push((e as CustomEvent).detail),
    );

    el.shuffle = true;
    el.shuffle = true;
    await press(el, '.repeat');
    await press(el, '.shuffle');

    expect(changes).to.deep.equal([
      { shuffle: true },
      { repeat: 'all' },
      { shuffle: false },
    ]);
  });

  test('can each be taken away by the page', async () => {
    const el = await player();
    el.shuffle = true;
    el.repeat = 'one';
    await shown(el, '.shuffle');

    el.noShuffle = true;
    await elementUpdated(el);
    expect(el.shuffle).to.be.false;
    await vi.waitFor(() => expect($(el, '.shuffle')).to.equal(null));
    expect($(el, '.repeat')).not.to.equal(null);

    el.setAttribute('no-repeat', '');
    await elementUpdated(el);
    expect(el.repeat).to.equal('off');
    await vi.waitFor(() => expect($(el, '.repeat')).to.equal(null));

    el.noShuffle = false;
    el.removeAttribute('no-repeat');
    expect(el.shuffle).to.be.true;
    expect(el.repeat).to.equal('one');
  });
});

describe('IA AV Player: shuffle and repeat buttons', () => {
  test('say whether they are on, and announce a change', async () => {
    const el = await player();
    await shown(el, '.shuffle');
    const button = (name: string) => $(el, name)!;
    const is = (name: string) => [
      button(name).getAttribute('aria-label'),
      button(name).getAttribute('aria-pressed'),
    ];
    expect(is('.shuffle')).to.deep.equal(['Shuffle', 'false']);
    expect(is('.repeat')).to.deep.equal(['Repeat', 'false']);

    await press(el, '.shuffle');
    expect(is('.shuffle')).to.deep.equal(['Shuffle', 'true']);
    expect(statusText(el)).to.equal('Shuffle on');

    await press(el, '.repeat');
    expect(is('.repeat')).to.deep.equal(['Repeat all', 'true']);
    expect(statusText(el)).to.equal('Repeating all tracks');

    await press(el, '.repeat');
    expect(is('.repeat')).to.deep.equal(['Repeat one', 'true']);
    expect(statusText(el)).to.equal('Repeating this track');

    await press(el, '.repeat');
    expect(is('.repeat')).to.deep.equal(['Repeat', 'false']);
    expect(statusText(el)).to.equal('Repeat off');
    expect((await axe.run(el)).violations).to.deep.equal([]);
  });

  test('a single track only offers repeating it', async () => {
    const el = await player([track('one')]);
    await press(el, '.repeat');
    expect(el.repeat).to.equal('one');
    expect($(el, '.shuffle')).to.equal(null);
    await press(el, '.repeat');
    expect(el.repeat).to.equal('off');
  });

  test('move to the settings menu in a narrow player', async () => {
    const el = await player(tracks(), { width: 380 });
    await press(el, '.settings');
    const menu = $(el, 'ia-av-player-menu') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await menu.updateComplete;
    const tab = (name: string) =>
      menu.shadowRoot!.querySelector<HTMLElement>(`#tab-${name}`)!;
    expect($(el, '.shuffle')).to.equal(null);
    expect($(el, '.repeat')).to.equal(null);

    // The menu gets its tabs once the controls have been measured.
    await vi.waitFor(() => expect(tab('repeat')).not.to.equal(null), 4000);
    tab('repeat').click();
    await menu.updateComplete;
    const options = [
      ...menu.shadowRoot!.querySelectorAll<HTMLElement>(
        '[role="menuitemradio"]',
      ),
    ];
    expect(options.map(o => o.textContent?.trim())).to.deep.equal([
      'Off',
      'All',
      'One',
    ]);
    options[2].click();
    await elementUpdated(el);
    expect(el.repeat).to.equal('one');
    expect(statusText(el)).to.equal('Repeating this track');
  });

  test.each([380, 780])('fit a %ipx player', async width => {
    const el = await player(tracks(), { width });
    await new Promise(resolve => setTimeout(resolve, 100));
    const pill = $(el, '.pill')!;
    expect(pill.scrollWidth).to.equal(pill.clientWidth);
    expect($(el, '.wave')!.clientWidth).to.be.greaterThan(60);
  });

  test('are in a wide video bar', async () => {
    const el = await player(tracks(), { width: 800, mediaType: 'video' });
    el.style.setProperty('--ia-theme-av-player-video-max-height', '600px');
    await press(el, '.shuffle');
    expect(el.shuffle).to.be.true;
    expect($(el, '.repeat')).not.to.equal(null);
  });

  test('do nothing to playback in external mode', async () => {
    const el = await player();
    el.externalTracks = [{ id: 'x', title: 'Theirs' }];
    el.shuffle = true;
    el.repeat = 'all';
    el.next();
    await elementUpdated(el);
    expect(el.currentTrackIndex).to.equal(0);
    expect(el.paused).to.be.true;
  });
});

describe('IA AV Player: repeating', () => {
  test('one: starts the track over, as a new play', async () => {
    const el = await player();
    el.repeat = 'one';
    el.play();
    await until(el, 'playing');
    const seen = watch(el, 'trackchange', 'trackended', 'trackstarted');

    finish(el);
    await vi.waitFor(
      () => expect(seen).to.deep.equal(['trackended', 'trackstarted']),
      4000,
    );
    expect(el.currentTrackIndex).to.equal(0);
    expect(el.paused).to.be.false;
  });

  test('one: Next still moves on', async () => {
    const el = await player();
    el.repeat = 'one';
    el.next();
    expect(el.currentTrack!.id).to.equal('two');
    expect(el.repeat).to.equal('one');
  });

  test('all: goes from the last track to the first', async () => {
    const el = await player();
    el.repeat = 'all';
    el.selectTrack('three');
    await until(el, 'playing');
    const seen = watch(el, 'playlistended');

    finish(el);
    await vi.waitFor(() => expect(el.currentTrack!.id).to.equal('one'), 4000);
    await until(el, 'playing');
    expect(seen).to.deep.equal([]);
  });

  test('keeps the end screen away between repeats', async () => {
    const el = await fixture<IAAVPlayer>(
      html`<ia-av-player media-type="video" repeat="one">
        <a slot="endscreen" href="#more">More</a>
      </ia-av-player>`,
    );
    made.push(el);
    el.tracks = [track('one')];
    const seen = watch(el, 'endscreenchange', 'trackended', 'trackstarted');
    el.play();
    await until(el, 'playing');

    const video = el.shadowRoot!.querySelector('video')!;
    el.seekTo(video.duration - 0.05);
    await vi.waitFor(
      () =>
        expect(seen).to.deep.equal([
          'trackstarted',
          'trackended',
          'trackstarted',
        ]),
      4000,
    );
  });
});

describe('IA AV Player: shuffling', () => {
  const five = () => ['a', 'b', 'c', 'd', 'e'].map(id => track(id));

  test('Next goes through every track, and Previous goes back', async () => {
    const el = await player(five());
    el.shuffle = true;
    const played = [el.currentTrack!.id];
    for (let i = 0; i < 4; i += 1) {
      el.next();
      played.push(el.currentTrack!.id);
    }
    expect([...played].sort()).to.deep.equal(['a', 'b', 'c', 'd', 'e']);

    el.next();
    expect(el.currentTrack!.id).to.equal(played[4]);

    for (let i = 3; i >= 0; i -= 1) {
      el.previous();
      expect(el.currentTrack!.id).to.equal(played[i]);
    }
  });

  test('Next is off once everything has played', async () => {
    const el = await player([track('a'), track('b')]);
    el.shuffle = true;
    await shown(el, '.next');
    el.next();
    await elementUpdated(el);
    expect($(el, '.next')!.getAttribute('aria-disabled')).to.equal('true');

    el.repeat = 'all';
    await elementUpdated(el);
    expect($(el, '.next')!.getAttribute('aria-disabled')).to.equal('false');
  });

  test('the first track chosen leaves the one it replaces unplayed', async () => {
    const el = await player(five());
    el.shuffle = true;
    el.selectTrack('c', { play: false });
    const played = ['c'];
    for (let i = 0; i < 4; i += 1) {
      el.next();
      played.push(el.currentTrack!.id);
    }
    expect([...played].sort()).to.deep.equal(['a', 'b', 'c', 'd', 'e']);
  });

  test('ends the playlist wherever the round finishes', async () => {
    const el = await player([track('a'), track('b')]);
    el.shuffle = true;
    el.selectTrack('b');
    await until(el, 'playing');
    const seen = watch(el, 'playlistended');

    finish(el);
    await vi.waitFor(() => expect(el.currentTrack!.id).to.equal('a'), 4000);
    await until(el, 'playing');
    finish(el);
    await until(el, 'ended');
    expect(seen).to.deep.equal(['playlistended']);
  });

  test('a broken track has had its turn, and Next goes on', async () => {
    const el = await player([track('a'), track('b', [BROKEN_URL])]);
    el.shuffle = true;
    el.repeat = 'all';
    el.next();
    await until(el, 'error');
    el.next();
    expect(el.currentTrack!.id).to.equal('a');
    await until(el, 'playing');
  });

  test('keeps to the start track and share link', async () => {
    const el = await fixture<IAAVPlayer>(
      html`<ia-av-player
        shuffle
        initial-track-id="two"
        share-url="https://example.org/item"
        .tracks=${tracks()}
      ></ia-av-player>`,
    );
    made.push(el);
    expect(el.currentTrack!.id).to.equal('two');
    expect(el.getShareUrl()).to.equal('https://example.org/item');
    const played = [el.currentTrack!.id];
    el.next();
    played.push(el.currentTrack!.id);
    el.next();
    played.push(el.currentTrack!.id);
    expect([...played].sort()).to.deep.equal(['one', 'three', 'two']);
  });
});
