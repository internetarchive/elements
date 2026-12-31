import {
  aTimeout,
  elementUpdated,
  fixture,
  oneEvent,
} from '@open-wc/testing-helpers';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html, LitElement } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAvPlayer } from './ia-av-player';
import type { AvPlayerStatus, AvTrack } from './models';
import testCard from './assets/test-card.webm';

const clip = (id: string, extra: Partial<AvTrack> = {}): AvTrack => ({
  id,
  title: `Video ${id}`,
  duration: 3,
  sources: [{ url: testCard, mimetype: 'video/webm' }],
  ...extra,
});
const clips = () => [clip('one'), clip('two')];
const broken = () =>
  clip('broken', {
    sources: [{ url: 'data:video/webm;base64,AAAA', mimetype: 'video/webm' }],
  });

const made: IAAvPlayer[] = [];

async function player(
  list: AvTrack[] = clips(),
  width = 800,
): Promise<IAAvPlayer> {
  const el = await fixture<IAAvPlayer>(
    html`<ia-av-player
      media-type="video"
      style="width: ${width}px"
      .tracks=${list}
    ></ia-av-player>`,
  );
  made.push(el);
  await settle(el);
  return el;
}

/** Lets the controls hear their size and draw again */
async function settle(el: IAAvPlayer): Promise<void> {
  await elementUpdated(el);
  await aTimeout(50);
  await elementUpdated(controlsHost(el));
}

const video = (el: IAAvPlayer) => el.shadowRoot!.querySelector('video')!;
const stage = (el: IAAvPlayer) =>
  el.shadowRoot!.querySelector<HTMLElement>('.stage')!;
const controlsHost = (el: IAAvPlayer) =>
  el.shadowRoot!.querySelector('ia-av-player-video-controls')!;
const controls = (el: IAAvPlayer) => controlsHost(el).shadowRoot!;
const $ = <T extends HTMLElement = HTMLButtonElement>(
  el: IAAvPlayer,
  selector: string,
) => controls(el).querySelector<T>(selector)!;
const until = (el: IAAvPlayer, status: AvPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(status), 4000);

async function press(el: IAAvPlayer, selector: string): Promise<void> {
  $(el, selector).click();
  await elementUpdated(controlsHost(el));
}

/** Gives the stage a fullscreen that works without a real gesture */
function fakeFullscreen(el: IAAvPlayer) {
  let current: Element | null = null;
  const change = (to: Element | null) => {
    current = to;
    stage(el).dispatchEvent(
      new Event('fullscreenchange', { bubbles: true, composed: true }),
    );
  };
  Object.defineProperty(el.shadowRoot!, 'fullscreenElement', {
    configurable: true,
    get: () => current,
  });
  const request = vi.fn(async () => change(stage(el)));
  stage(el).requestFullscreen = request;
  const exit = vi
    .spyOn(document, 'exitFullscreen')
    .mockImplementation(async () => change(null));
  /** Leaves as a browser does for a removed stage, which hears nothing */
  const drop = () => {
    current = null;
  };
  return { request, exit, drop };
}

/** Stands in for iPhone Safari, where only the video goes fullscreen */
function webkitOnly(el: IAAvPlayer) {
  const media = video(el) as HTMLVideoElement & {
    webkitEnterFullscreen: () => void;
    webkitExitFullscreen: () => void;
  };
  (stage(el) as { requestFullscreen?: unknown }).requestFullscreen = undefined;
  media.webkitEnterFullscreen = vi.fn(() => {
    media.dispatchEvent(new Event('webkitbeginfullscreen'));
  });
  media.webkitExitFullscreen = vi.fn(() => {
    media.dispatchEvent(new Event('webkitendfullscreen'));
  });
  return media;
}

const fullscreenEvents = (el: IAAvPlayer) => {
  const events: boolean[] = [];
  el.addEventListener('fullscreenchange', e =>
    events.push((e as CustomEvent<{ active: boolean }>).detail.active),
  );
  return events;
};

afterEach(() => {
  made.splice(0).forEach(el => el.pause());
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('IA AV Player video: buttons', () => {
  test('uses a video element that stays put', async () => {
    const el = await player();
    const media = video(el);

    expect(el.shadowRoot!.querySelector('audio')).to.be.null;
    expect(media.playsInline).to.be.true;
    expect(media.preload).to.equal('none');
    expect(media.hasAttribute('controls')).to.be.false;
    expect(media.hasAttribute('crossorigin')).to.be.false;
    await press(el, '.big.play');
    await until(el, 'playing');
    expect(video(el)).to.equal(media);
  });

  test('plays on one press right after the first render', async () => {
    const el = await fixture<IAAvPlayer>(
      html`<ia-av-player
        media-type="video"
        style="width: 800px"
        .tracks=${clips()}
      ></ia-av-player>`,
    );
    made.push(el);
    $(el, '.big.play').click();

    await until(el, 'playing');
    expect(video(el).paused).to.be.false;
  });

  test('keeps focus when the center button goes away', async () => {
    const el = await player();
    $(el, '.big.play').focus();
    await userEvent.keyboard('{Enter}');
    await until(el, 'playing');
    await settle(el);

    expect(controls(el).activeElement).to.equal($(el, '.bar .play'));
  });

  test('has one Play before the video starts', async () => {
    const el = await player();
    const shown = [...controls(el).querySelectorAll('[aria-label="Play"]')];

    expect(
      shown.filter(b => getComputedStyle(b).visibility !== 'hidden'),
    ).to.deep.equal([$(el, '.big.play')]);
  });

  test('keeps focus when play is refused', async () => {
    const el = await player();
    let refuse = () => {};
    video(el).play = () =>
      new Promise((_, reject) => {
        refuse = () => reject(new DOMException('', 'NotAllowedError'));
      });
    $(el, '.big.play').focus();
    await userEvent.keyboard('{Enter}');
    await settle(el);
    expect(controls(el).activeElement).to.equal($(el, '.bar .play'));

    refuse();
    await until(el, 'idle');
    await settle(el);

    expect(controls(el).activeElement).to.equal($(el, '.big.play'));
  });

  test('changes the video with every button', async () => {
    const el = await player([clip('one'), clip('two', { duration: 60 })]);
    await press(el, '.big.play');
    await until(el, 'playing');

    await press(el, '.bar .play');
    expect(video(el).paused).to.be.true;

    video(el).currentTime = 2;
    await oneEvent(video(el), 'seeked');
    await press(el, '.back');
    expect(video(el).currentTime).to.equal(0);

    await press(el, '.mute');
    expect(video(el).muted).to.be.true;

    await press(el, '.next');
    expect(el.currentTrack?.id).to.equal('two');
    await press(el, '.previous');
    expect(el.currentTrack?.id).to.equal('one');
  });

  test.each(['.back', '.mute'])(
    'plays on Space after a click on %s',
    async selector => {
      const el = await player();
      await press(el, '.big.play');
      await until(el, 'playing');
      el.pause();
      await settle(el);
      await userEvent.click($(el, selector));
      await settle(el);
      const muted = el.muted;

      await userEvent.keyboard(' ');
      await until(el, 'playing');

      expect(el.muted).to.equal(muted);
    },
  );

  test('keeps Space after a click on the center Play', async () => {
    const el = await player();
    await userEvent.click($(el, '.big.play'));
    await until(el, 'playing');
    await settle(el);
    const bar = $(el, '.bar .play');
    expect(controls(el).activeElement).to.equal(bar);

    await userEvent.keyboard(' ');
    await until(el, 'paused');

    expect(bar.hasAttribute('data-pointer-focus')).to.be.true;
    expect(getComputedStyle(bar).outlineStyle).to.equal('none');
  });

  test('keeps Space after a clicked Back moves to the compact layout', async () => {
    const el = await player();
    await press(el, '.big.play');
    await until(el, 'playing');
    el.pause();
    await settle(el);
    await userEvent.click($(el, '.bar .back'));
    el.style.width = '400px';
    await vi.waitFor(() => expect($(el, '.center .back')).to.exist);
    await settle(el);
    expect(controls(el).activeElement).to.equal($(el, '.center .back'));
    video(el).currentTime = 2;
    await oneEvent(video(el), 'seeked');

    await userEvent.keyboard(' ');
    await until(el, 'playing');

    expect(video(el).currentTime).to.be.at.least(2);
  });

  test('toggles play on a click on the video', async () => {
    const el = await player();
    await userEvent.click($(el, '.surface'), { position: { x: 100, y: 100 } });
    await until(el, 'playing');
    await userEvent.click($(el, '.surface'), { position: { x: 100, y: 100 } });
    await until(el, 'paused');
  });

  test('only closes an open menu on a click on the video', async () => {
    const el = await player();
    await press(el, '.big.play');
    await until(el, 'playing');
    await press(el, '.settings');

    await userEvent.click($(el, '.surface'), { position: { x: 100, y: 100 } });
    await elementUpdated(controlsHost(el));

    expect(controls(el).querySelector('ia-av-player-menu')).to.be.null;
    expect(el.paused).to.be.false;
  });

  test('stays paused after a click on the rail', async () => {
    const el = await player();
    await press(el, '.big.play');
    await until(el, 'playing');
    el.pause();
    await elementUpdated(controlsHost(el));
    const scrubber = $<HTMLElement>(el, 'ia-scrubber-bar');

    scrubber.dispatchEvent(new CustomEvent('userInteractionStarted'));
    scrubber.dispatchEvent(
      new CustomEvent('valuechange', { detail: { value: 2 } }),
    );
    scrubber.dispatchEvent(new CustomEvent('userInteractionEnded'));

    expect(el.currentTime).to.equal(2);
    expect(el.paused).to.be.true;
  });

  test('offers to try a broken file again', async () => {
    const el = await player([broken()]);
    await press(el, '.big.play');
    await until(el, 'error');
    await elementUpdated(controlsHost(el));

    expect($(el, '.error').textContent).to.contain(
      "This video can't be played.",
    );
    expect(
      el.shadowRoot!.querySelector('[role="status"]')!.textContent?.trim(),
    ).to.equal("This video can't be played.");
    expect($(el, '.retry')).to.exist;
    expect(controls(el).querySelector('.bar')).to.be.null;
  });
});

describe('IA AV Player video: the stage', () => {
  test('takes the shape of the source, then of the video', async () => {
    const el = await player([
      clip('wide', {
        sources: [
          { url: testCard, mimetype: 'video/webm', width: 320, height: 180 },
        ],
      }),
    ]);
    const ratio = () =>
      stage(el).getBoundingClientRect().width /
      stage(el).getBoundingClientRect().height;
    expect(ratio()).to.be.closeTo(16 / 9, 0.01);

    el.play();
    await until(el, 'playing');
    await vi.waitFor(() => expect(ratio()).to.be.closeTo(4 / 3, 0.01));
  });

  test('is no taller than the maximum', async () => {
    const el = await player(clips(), 1140);
    const box = stage(el).getBoundingClientRect();

    expect(box.height).to.be.closeTo(600, 1);
    expect(box.width).to.be.closeTo(800, 1);
  });

  test('shows the poster of the current track', async () => {
    const el = await player([
      clip('one', { posterUrl: 'data:image/gif;base64,R0lGOD' }),
      clip('two'),
    ]);
    expect(video(el).getAttribute('poster')).to.contain('data:image/gif');

    el.next();
    await elementUpdated(el);
    expect(video(el).hasAttribute('poster')).to.be.false;
  });

  test('lays the bar out as measured', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    await elementUpdated(controlsHost(el));
    const box = stage(el).getBoundingClientRect();
    const center = (selector: string) => {
      const r = $(el, selector).getBoundingClientRect();
      return [r.x + r.width / 2 - box.x, box.bottom - (r.y + r.height / 2)];
    };

    expect(center('.bar .play')).to.deep.equal([34, 22]);
    expect(center('.back')).to.deep.equal([78, 22]);
    expect(center('.mute')).to.deep.equal([122, 22]);
    expect(center('.fullscreen')).to.deep.equal([box.width - 34, 22]);
    expect(center('.pip')).to.deep.equal([box.width - 78, 22]);
    expect(center('.settings')).to.deep.equal([box.width - 122, 22]);
  });

  for (const width of [800, 479, 320]) {
    test(`fits at ${width}px`, async () => {
      const el = await player(clips(), width);
      el.play();
      await until(el, 'playing');
      await settle(el);
      const compact = width < 480;
      const box = stage(el).getBoundingClientRect();

      for (const button of controls(el).querySelectorAll('button')) {
        const r = button.getBoundingClientRect();
        expect(r.left).to.be.at.least(box.left - 0.5);
        expect(r.right).to.be.at.most(box.right + 0.5);
      }
      expect(controls(el).querySelectorAll('.play').length).to.equal(1);
      expect(!!controls(el).querySelector('.pip')).to.equal(!compact);
      expect(!!controls(el).querySelector('.center .back')).to.equal(compact);
      if (compact) {
        const glyph = $(el, '.big .ia-icon').getBoundingClientRect();
        expect(glyph.x + glyph.width / 2).to.be.closeTo(
          box.x + box.width / 2,
          1,
        );
        expect(glyph.y + glyph.height / 2).to.be.closeTo(
          box.y + box.height / 2,
          1,
        );
      }

      await press(el, '.settings');
      const menu = controls(el)
        .querySelector('ia-av-player-menu')!
        .getBoundingClientRect();
      expect(menu.top).to.be.at.least(box.top - 0.5);
      expect(menu.left).to.be.at.least(box.left - 0.5);
      expect(menu.bottom).to.be.at.most(box.bottom + 0.5);
      if (compact) expect(menu.width).to.be.closeTo(box.width, 1);
    });
  }
});

describe('IA AV Player video: fullscreen', () => {
  class Outer extends LitElement {
    render() {
      return html`<av-test-inner></av-test-inner>`;
    }
  }
  class Inner extends LitElement {
    render() {
      return html`<ia-av-player
        media-type="video"
        style="width: 800px"
        .tracks=${clips()}
      ></ia-av-player>`;
    }
  }
  customElements.define('av-test-outer', Outer);
  customElements.define('av-test-inner', Inner);

  test('goes in and out two shadow roots deep', async () => {
    const outer = await fixture<Outer>(html`<av-test-outer></av-test-outer>`);
    const inner = outer.shadowRoot!.querySelector<Inner>('av-test-inner')!;
    await inner.updateComplete;
    const el = inner.shadowRoot!.querySelector('ia-av-player')!;
    made.push(el);
    await settle(el);
    const { request, exit } = fakeFullscreen(el);
    const events: boolean[] = [];
    el.addEventListener('fullscreenchange', e =>
      events.push((e as CustomEvent<{ active: boolean }>).detail.active),
    );

    await press(el, '.fullscreen');
    await elementUpdated(el);
    expect(request).toHaveBeenCalledOnce();
    expect(el.fullscreen).to.be.true;
    await elementUpdated(controlsHost(el));
    expect($(el, '.fullscreen').getAttribute('aria-label')).to.equal(
      'Exit full screen',
    );

    await press(el, '.fullscreen');
    expect(exit).toHaveBeenCalledOnce();
    expect(el.fullscreen).to.be.false;
    expect(events).to.deep.equal([true, false]);
  });

  test('never rejects', async () => {
    const el = await player();
    stage(el).requestFullscreen = () => Promise.reject(new TypeError('No'));

    await el.toggleFullscreen();
    expect(el.fullscreen).to.be.false;
  });

  test('uses the video itself where an element cannot', async () => {
    const el = await player();
    const media = webkitOnly(el);

    // Nothing is loaded yet, so it has to start playing first.
    await el.toggleFullscreen();
    expect(media.webkitEnterFullscreen).not.toHaveBeenCalled();
    expect(el.paused).to.be.false;
    await vi.waitFor(() => expect(el.fullscreen).to.be.true);

    await el.toggleFullscreen();
    expect(media.webkitExitFullscreen).toHaveBeenCalledOnce();
    expect(el.fullscreen).to.be.false;
  });

  for (const [how, leave] of [
    ['it switches to audio', (el: IAAvPlayer) => (el.mediaType = 'audio')],
    ['it leaves the page', (el: IAAvPlayer) => el.remove()],
  ] as const) {
    test(`reports leaving when ${how}`, async () => {
      const el = await player();
      const { exit, drop } = fakeFullscreen(el);
      const events = fullscreenEvents(el);
      await el.toggleFullscreen();
      exit.mockImplementation(async () => drop());
      // A removed stage is out of fullscreen before the player hears of it.
      if (how === 'it leaves the page') drop();

      leave(el);

      await vi.waitFor(() => expect(events).to.deep.equal([true, false]));
    });
  }

  test('gives up waiting to enter once paused', async () => {
    const el = await player();
    const media = webkitOnly(el);

    await el.toggleFullscreen();
    el.pause();
    await oneEvent(media, 'pause');
    el.play();
    await until(el, 'playing');

    expect(media.webkitEnterFullscreen).not.toHaveBeenCalled();
  });

  test('gives up waiting to enter when it switches to audio', async () => {
    const el = await player();
    const media = webkitOnly(el);

    await el.toggleFullscreen();
    el.mediaType = 'audio';
    el.mediaType = 'video';
    await settle(el);
    await until(el, 'playing');

    expect(media.webkitEnterFullscreen).not.toHaveBeenCalled();
  });

  test('has a way out on the error screen', async () => {
    const el = await player([broken()]);
    const { exit } = fakeFullscreen(el);
    el.play();
    await until(el, 'error');
    await settle(el);
    expect(controls(el).querySelector('.fullscreen')).to.be.null;

    await el.toggleFullscreen();
    await settle(el);
    $(el, '.fullscreen').focus();
    await userEvent.keyboard('{Enter}');
    await settle(el);

    expect(exit).toHaveBeenCalledOnce();
    expect(controls(el).activeElement).to.equal($(el, '.retry'));
  });

  test('toggles with the f key', async () => {
    const el = await player();
    const { request } = fakeFullscreen(el);
    $(el, '.big.play').focus();

    await userEvent.keyboard('f');
    expect(request).toHaveBeenCalledOnce();
  });
});

describe('IA AV Player video: picture in picture', () => {
  test('toggles from its button and follows the video', async () => {
    const el = await player();
    const request = vi.fn(async () => {
      video(el).dispatchEvent(new Event('enterpictureinpicture'));
      return {} as PictureInPictureWindow;
    });
    video(el).requestPictureInPicture = request;
    el.play();
    await until(el, 'playing');
    const changed = oneEvent(el, 'pictureinpicturechange');

    await press(el, '.pip');
    expect((await changed).detail).to.deep.equal({ active: true });
    expect(el.pictureInPicture).to.be.true;
    await elementUpdated(el);
    await elementUpdated(controlsHost(el));
    expect($(el, '.pip').getAttribute('aria-pressed')).to.equal('true');
  });

  test('has no button where the browser cannot', async () => {
    vi.spyOn(document, 'pictureInPictureEnabled', 'get').mockReturnValue(false);
    const el = await player();

    expect(controls(el).querySelector('.pip')).to.be.null;
  });
});

describe('IA AV Player video: switching media', () => {
  test('keeps the place, volume, speed and intent', async () => {
    const el = await player([clip('one', { duration: 60 })]);
    el.volume = 0.3;
    el.muted = true;
    el.playbackRate = 1.5;
    el.play();
    await until(el, 'playing');
    el.seekTo(2);
    const old = video(el);

    el.mediaType = 'audio';
    await elementUpdated(el);
    const audio = el.shadowRoot!.querySelector('audio')!;
    expect(old.paused).to.be.true;
    expect(old.hasAttribute('src')).to.be.false;
    expect(audio.src).to.contain('test-card');
    expect(audio.volume).to.equal(0.3);
    expect(audio.muted).to.be.true;
    expect(audio.playbackRate).to.equal(1.5);
    expect(el.currentTime).to.be.closeTo(2, 0.5);
    expect(el.paused).to.be.false;
    await until(el, 'playing');
  });
});

describe('IA AV Player video: accessibility', () => {
  test('is named for video', async () => {
    const el = await player();

    expect(
      el.shadowRoot!.querySelector('section')!.getAttribute('aria-label'),
    ).to.equal('Video player');
  });

  test('tabs in order once playing', async () => {
    const el = await player();
    el.play();
    await until(el, 'playing');
    await settle(el);
    $(el, '.bar .play').focus();
    const order = ['back', 'mute', 'volume-range', 'shuffle', 'repeat'];
    order.push('previous', 'next', 'settings', 'pip', 'fullscreen');

    for (const name of order) {
      await userEvent.tab();
      expect(controls(el).activeElement!.className).to.contain(name);
    }
  });

  for (const state of ['idle', 'playing', 'paused', 'error', 'compact']) {
    test(`has no violations when ${state}`, async () => {
      const el = await player(
        state === 'error' ? [broken()] : clips(),
        state === 'compact' ? 320 : 800,
      );
      if (state !== 'idle') el.play();
      if (state === 'error') await until(el, 'error');
      else if (state !== 'idle') await until(el, 'playing');
      if (state === 'paused') el.pause();
      await settle(el);

      const { violations } = await axe.run(el);
      expect(violations.map(v => v.id)).to.deep.equal([]);
    });
  }
});
