import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAvPlayer } from './ia-av-player';
import type { AvEndScreenDetail, AvPlayerStatus, AvTrack } from './models';
import testCard from './assets/test-card.webm';

const clip = (id: string, extra: Partial<AvTrack> = {}): AvTrack => ({
  id,
  title: `Video ${id}`,
  duration: 3,
  sources: [{ url: testCard, mimetype: 'video/webm' }],
  ...extra,
});
const clips = () => [clip('one'), clip('two')];

const made: IAAvPlayer[] = [];

async function player({
  list = clips(),
  width = 800,
  filled = true,
  autoplay = false,
} = {}): Promise<IAAvPlayer> {
  const el = await fixture<IAAvPlayer>(
    html`<ia-av-player
      media-type="video"
      style="width: ${width}px"
      ?autoplay=${autoplay}
      .tracks=${list}
    >
      ${filled
        ? html`<div slot="endscreen"><a href="#related">Related film</a></div>`
        : null}
    </ia-av-player>`,
  );
  made.push(el);
  await settle(el);
  return el;
}

const controlsHost = (el: IAAvPlayer) =>
  el.shadowRoot!.querySelector('ia-av-player-video-controls')!;
const controls = (el: IAAvPlayer) => controlsHost(el).shadowRoot!;
const $ = <T extends HTMLElement = HTMLButtonElement>(
  el: IAAvPlayer,
  selector: string,
) => controls(el).querySelector<T>(selector)!;
const video = (el: IAAvPlayer) => el.shadowRoot!.querySelector('video')!;
const screen = (el: IAAvPlayer) => $<HTMLElement>(el, '.endscreen');
const link = (el: IAAvPlayer) => el.querySelector('a')!;
const until = (el: IAAvPlayer, status: AvPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(status), 4000);

async function settle(el: IAAvPlayer): Promise<void> {
  await elementUpdated(el);
  await aTimeout(50);
  await elementUpdated(el);
  await elementUpdated(controlsHost(el));
}

function reports(el: IAAvPlayer): AvEndScreenDetail[] {
  const seen: AvEndScreenDetail[] = [];
  el.addEventListener('endscreenchange', e =>
    seen.push((e as CustomEvent<AvEndScreenDetail>).detail),
  );
  return seen;
}

/** Plays out the current track from just before its end */
async function finish(el: IAAvPlayer): Promise<void> {
  el.play();
  await until(el, 'playing');
  el.seekTo(2.8);
  await until(el, 'ended');
  await settle(el);
}

async function playToEnd(el: IAAvPlayer): Promise<void> {
  el.selectTrack(el.tracks[el.tracks.length - 1].id, { play: false });
  await finish(el);
}

/** Puts the end screen up with its button, part way through */
async function open(el: IAAvPlayer): Promise<void> {
  el.play();
  await until(el, 'playing');
  await settle(el);
  $(el, '.end-button').click();
  await settle(el);
}

afterEach(() => {
  made.splice(0).forEach(el => el.pause());
  vi.restoreAllMocks();
});

describe('IA AV Player end screen: at the end', () => {
  test('shows after the last track, without taking focus', async () => {
    const el = await player();
    const seen = reports(el);
    expect(screen(el).hidden).to.be.true;
    $(el, '.big.play').focus();
    await userEvent.keyboard('{Enter}');
    await until(el, 'playing');
    await settle(el);
    el.selectTrack('two');
    await finish(el);

    expect(screen(el).hidden).to.be.false;
    expect(screen(el).getAttribute('aria-label')).to.equal('Related videos');
    expect(seen).to.deep.equal([{ shown: true, reason: 'ended' }]);
    expect(controls(el).activeElement).to.equal($(el, '.bar .play'));
    expect(controls(el).querySelector('.big')).to.be.null;
    const button = $(el, '.end-button');
    expect(button.getAttribute('aria-pressed')).to.equal('true');
    expect(button.getAttribute('aria-disabled')).to.equal('true');
    button.click();
    await settle(el);
    expect(screen(el).hidden).to.be.false;
  });

  test('takes a label of the page’s own', async () => {
    const el = await player();
    el.endScreenLabel = 'More like this';
    await settle(el);

    expect(screen(el).getAttribute('aria-label')).to.equal('More like this');
    expect($(el, '.end-button').getAttribute('aria-label')).to.equal(
      'More like this',
    );
  });

  test('stays away where autoplay stops part way through', async () => {
    const el = await player({
      list: [clip('one'), clip('two', { autoplay: false })],
    });
    const seen = reports(el);
    await finish(el);

    expect(el.currentTrackIndex).to.equal(0);
    expect(screen(el).hidden).to.be.true;
    expect(seen).to.deep.equal([]);
  });

  test('stays away with nothing to show', async () => {
    const el = await player({ filled: false });
    await playToEnd(el);

    expect(screen(el).hidden).to.be.true;
    expect(controls(el).querySelector('.end-button')).to.be.null;
  });

  test('comes and goes with what is in the slot', async () => {
    const el = await player();
    await playToEnd(el);
    const content = el.querySelector('[slot="endscreen"]')!;

    content.remove();
    await settle(el);
    expect(screen(el).hidden).to.be.true;

    el.append(content);
    await settle(el);
    expect(screen(el).hidden).to.be.false;
  });

  test('keeps hidden links out of the Tab order', async () => {
    const el = await player();
    expect(link(el).checkVisibility()).to.be.false;
    link(el).focus();
    expect(document.activeElement).not.to.equal(link(el));

    await playToEnd(el);
    link(el).focus();
    expect(document.activeElement).to.equal(link(el));
  });

  test('leaves the video’s own fullscreen', async () => {
    const el = await player({ list: [clip('one')] });
    const media = video(el) as HTMLVideoElement & {
      webkitExitFullscreen: () => void;
    };
    media.webkitExitFullscreen = vi.fn();
    media.dispatchEvent(new Event('webkitbeginfullscreen'));
    await finish(el);

    expect(media.webkitExitFullscreen).toHaveBeenCalledOnce();
  });
});

describe('IA AV Player end screen: moving on', () => {
  const ways: [string, (el: IAAvPlayer) => unknown][] = [
    [
      'Space',
      async el => {
        $(el, '.surface').focus();
        await userEvent.keyboard(' ');
      },
    ],
    ['the play button', el => $(el, '.bar .play').click()],
    ['play()', el => el.play()],
    ['a seek', el => el.seekTo(1)],
    ['a seek from outside', el => (video(el).currentTime = 1.5)],
    [
      'a row click',
      el =>
        el
          .shadowRoot!.querySelector('ia-av-player-playlist')!
          .shadowRoot!.querySelectorAll('button')[1]
          .click(),
    ],
  ];

  for (const [how, move] of ways) {
    test(`hides after ${how} at the end`, async () => {
      const el = await player();
      await playToEnd(el);
      expect(screen(el).hidden).to.be.false;
      const seen = reports(el);

      await move(el);

      await vi.waitFor(() => expect(screen(el).hidden).to.be.true);
      expect(seen[0]).to.deep.equal({ shown: false, reason: 'closed' });
    });

    test(`closes after ${how} when the button opened it`, async () => {
      const el = await player();
      await open(el);
      expect(screen(el).hidden).to.be.false;

      await move(el);

      await vi.waitFor(() => expect(screen(el).hidden).to.be.true);
      expect($(el, '.end-button').getAttribute('aria-pressed')).to.equal(
        'false',
      );
    });
  }
});

describe('IA AV Player end screen: the button', () => {
  test('pauses and opens, then closes', async () => {
    const el = await player();
    const seen = reports(el);
    await open(el);

    expect(el.paused).to.be.true;
    expect(screen(el).hidden).to.be.false;
    $(el, '.end-button').click();
    await settle(el);
    expect(screen(el).hidden).to.be.true;
    expect(el.paused).to.be.true;
    expect(seen).to.deep.equal([
      { shown: true, reason: 'button' },
      { shown: false, reason: 'closed' },
    ]);
  });

  test('keeps the bar up, even before playing', async () => {
    const el = await player();
    $(el, '.end-button').click();
    await settle(el);

    expect($(el, '.surface').classList.contains('hidden')).to.be.false;
    expect(getComputedStyle($(el, '.bar .play')).visibility).to.equal(
      'visible',
    );
  });

  test('closes with Escape from a link, returning focus', async () => {
    const el = await player();
    await open(el);
    link(el).focus();

    await userEvent.keyboard('{Escape}');
    await settle(el);

    expect(screen(el).hidden).to.be.true;
    expect(controls(el).activeElement).to.equal($(el, '.end-button'));
  });

  test('leaves a link its keys', async () => {
    const el = await player();
    await open(el);
    link(el).focus();
    const followed = vi.fn((e: Event) => e.preventDefault());
    link(el).addEventListener('click', followed);

    await userEvent.keyboard('{Enter}');

    expect(followed).toHaveBeenCalledOnce();
    expect(el.paused).to.be.true;
  });

  test('leaves a press on the end screen alone', async () => {
    const el = await player();
    await open(el);

    await userEvent.click(screen(el), { position: { x: 400, y: 200 } });

    expect(el.paused).to.be.true;
    expect(screen(el).hidden).to.be.false;
  });

  test('leaves links the browser’s own menu', async () => {
    const el = await player();
    await open(el);
    const event = new MouseEvent('contextmenu', {
      bubbles: true,
      composed: true,
      cancelable: true,
    });

    link(el).dispatchEvent(event);

    expect(event.defaultPrevented).to.be.false;
  });
});

describe('IA AV Player end screen: focus in the bar', () => {
  for (const selector of ['.mute', '.volume-range']) {
    test(`stays on ${selector} as a compact end screen comes and goes`, async () => {
      const el = await player({ list: [clip('one')], width: 320 });
      const control = $<HTMLElement>(el, selector);
      control.focus();

      await finish(el);
      expect(screen(el).hidden).to.be.false;
      expect(controls(el).activeElement).to.equal(control);

      el.seekTo(1);
      await settle(el);
      expect(screen(el).hidden).to.be.true;
      expect(controls(el).activeElement).to.equal(control);
    });

    test(`stays on ${selector} across the compact layout`, async () => {
      const el = await player();
      const control = $<HTMLElement>(el, selector);
      control.focus();

      for (const width of [320, 800]) {
        el.style.width = `${width}px`;
        await settle(el);
        expect($(el, '.surface').classList.contains('compact')).to.equal(
          width === 320,
        );
        expect(controls(el).activeElement).to.equal(control);
      }
    });
  }
});

describe('IA AV Player end screen: layout', () => {
  for (const width of [800, 590, 540, 480, 479, 320]) {
    test(`fits at ${width}px`, async () => {
      const el = await player({
        list: [
          clip('one', {
            captions: [
              { url: 'data:text/vtt,WEBVTT', label: 'En', lang: 'en' },
            ],
          }),
          clip('two'),
        ],
        width,
      });
      await open(el);
      const box = el.shadowRoot!.querySelector('.stage')!;
      const { left, right, bottom } = box.getBoundingClientRect();

      for (const button of controls(el).querySelectorAll('button')) {
        const r = button.getBoundingClientRect();
        expect(r.left).to.be.at.least(left - 0.5);
        expect(r.right).to.be.at.most(right + 0.5);
      }
      expect(controls(el).querySelectorAll('.play').length).to.equal(1);
      expect(screen(el).getBoundingClientRect().bottom).to.be.closeTo(
        bottom - 44,
        0.5,
      );
    });
  }

  test('has no violations', async () => {
    const el = await player();
    await open(el);

    const { violations } = await axe.run(el);
    expect(violations.map(v => v.id)).to.deep.equal([]);
  });
});
