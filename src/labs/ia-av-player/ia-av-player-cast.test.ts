import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import type {
  AVCastAdapter,
  AVCastChangeDetail,
  AVCastMedia,
  AVCastSession,
  AVCastState,
} from './av-cast';
import {
  fakeCastAdapter,
  pretendDeviceNearby,
} from './ia-av-player-story-cast';
import type { AVTrack } from './models';
import { arrowMp3, tracks } from './player.test-helpers';
import testCard from './assets/test-card.webm';

const proto = HTMLMediaElement.prototype;
const undo: (() => void)[] = [];
const made: IAAVPlayer[] = [];

/** Replaces a property of every media element until the test ends */
function stub(name: string, descriptor: PropertyDescriptor): void {
  const before = Object.getOwnPropertyDescriptor(proto, name);
  Object.defineProperty(proto, name, { configurable: true, ...descriptor });
  undo.push(() => {
    if (before) Object.defineProperty(proto, name, before);
    else delete (proto as unknown as Record<string, unknown>)[name];
  });
}

/** The browser's Remote Playback, answering as told. No AirPlay. */
function fakeRemote(answer: 'yes' | 'no' | 'unsupported' = 'yes') {
  const remote = Object.assign(new EventTarget(), {
    prompt: vi.fn(async () => {}),
    watchAvailability: vi.fn(async (callback: (found: boolean) => void) => {
      if (answer === 'unsupported') {
        throw new DOMException('no', 'NotSupportedError');
      }
      callback(answer === 'yes');
      return 7;
    }),
    cancelWatchAvailability: vi.fn(async () => {}),
  });
  stub('remote', { get: () => remote });
  stub('webkitShowPlaybackTargetPicker', { value: undefined });
  return remote;
}

class Session implements AVCastSession {
  readonly deviceName = 'Kitchen TV';

  loads: { media: AVCastMedia; play: boolean }[] = [];

  calls: [string, unknown?][] = [];

  private listener: (state: AVCastState) => void = () => {};

  private ender: () => void = () => {};

  state: AVCastState = {
    currentTime: 0,
    duration: 90,
    paused: true,
    buffering: false,
    ended: false,
    volume: 0.3,
    muted: false,
  };

  async load(media: AVCastMedia, play: boolean): Promise<void> {
    this.loads.push({ media, play });
    this.state = {
      ...this.state,
      currentTime: media.startTime,
      paused: !play,
      ended: false,
    };
  }

  play = () => this.log('play');

  pause = () => this.log('pause');

  seekTo = (seconds: number) => this.log('seekTo', seconds);

  setVolume = (volume: number) => this.log('setVolume', volume);

  setMuted = (muted: boolean) => this.log('setMuted', muted);

  setRate?: (rate: number) => void = rate => this.log('setRate', rate);

  end = () => this.log('end');

  onState(listener: (state: AVCastState) => void): void {
    this.listener = listener;
  }

  onEnd(listener: () => void): void {
    this.ender = listener;
  }

  report(change: Partial<AVCastState> = {}): void {
    this.state = { ...this.state, ...change };
    this.listener({ ...this.state });
  }

  hangUp(): void {
    this.ender();
  }

  called(name: string): unknown[] {
    return this.calls.filter(([n]) => n === name).map(([, value]) => value);
  }

  private log(name: string, value?: unknown): void {
    this.calls.push([name, value]);
  }
}

const adapterFor = (session: Session | null) => ({
  connect: vi.fn(async () => session),
});

async function player({
  adapter = undefined as AVCastAdapter | undefined,
  list = tracks() as AVTrack[],
  mediaType = 'audio',
  width = 780,
} = {}) {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: ${width}px; background: #000"
      media-type=${mediaType}
      .castAdapter=${adapter}
      .tracks=${list}
    ></ia-av-player>`,
  );
  made.push(el);
  await settle(el);
  return el;
}

const controlsHost = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector(
    'ia-av-player-audio-controls, ia-av-player-video-controls',
  )!;
const $ = <T extends HTMLElement = HTMLButtonElement>(
  el: IAAVPlayer,
  selector: string,
) => controlsHost(el).shadowRoot!.querySelector<T>(selector)!;
const media = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector<HTMLMediaElement>('audio, video')!;
const status = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent;

async function settle(el: IAAVPlayer): Promise<void> {
  await elementUpdated(el);
  await aTimeout(50);
  await elementUpdated(controlsHost(el));
}

async function connect(el: IAAVPlayer): Promise<void> {
  $(el, '.cast').click();
  await settle(el);
}

const videoClip: AVTrack = {
  id: 'clip',
  title: 'Clip',
  duration: 3,
  posterUrl: 'poster.jpg',
  captions: [{ url: 'captions.vtt', label: 'English', lang: 'en' }],
  sources: [{ url: testCard, mimetype: 'video/mp4' }],
};

afterEach(() => {
  for (const el of made.splice(0)) el.remove();
  for (const restore of undo.splice(0).reverse()) restore();
  vi.restoreAllMocks();
});

describe('which way the button casts', () => {
  test('AirPlay, shown once a device is there, over any adapter', async () => {
    fakeRemote();
    const picker = vi.fn();
    stub('webkitShowPlaybackTargetPicker', { value: picker });
    const adapter = adapterFor(new Session());
    const el = await player({ adapter });
    expect($(el, '.cast')).to.equal(null);
    expect(media(el).getAttribute('x-webkit-airplay')).to.equal('allow');

    const found = new Event('webkitplaybacktargetavailabilitychanged');
    media(el).dispatchEvent(
      Object.assign(found, { availability: 'available' }),
    );
    await settle(el);
    $(el, '.cast').click();

    expect(picker).toHaveBeenCalledOnce();
    expect(adapter.connect).not.toHaveBeenCalled();

    const changes: AVCastChangeDetail[] = [];
    el.addEventListener('castchange', e =>
      changes.push((e as CustomEvent<AVCastChangeDetail>).detail),
    );
    Object.defineProperty(media(el), 'webkitCurrentPlaybackTargetIsWireless', {
      value: true,
    });
    media(el).dispatchEvent(
      new Event('webkitcurrentplaybacktargetiswirelesschanged'),
    );
    await settle(el);

    expect(el.casting).to.equal(true);
    expect($(el, '.cast').getAttribute('aria-pressed')).to.equal('true');
    expect(changes).to.deep.equal([{ active: true, deviceName: undefined }]);
  });

  test.each(['yes', 'unsupported'] as const)(
    'the adapter, when watching answers %s, connecting within the press',
    async answer => {
      fakeRemote(answer);
      const adapter = adapterFor(null);
      const el = await player({ adapter });

      $(el, '.cast').click();

      expect(adapter.connect).toHaveBeenCalledOnce();
    },
  );

  test('no button for an adapter when there is no device', async () => {
    fakeRemote('no');
    const el = await player({ adapter: adapterFor(null) });

    expect($(el, '.cast')).to.equal(null);
  });

  test('the browser prompt without an adapter', async () => {
    const remote = fakeRemote('yes');
    const el = await player();

    $(el, '.cast').click();

    expect(remote.prompt).toHaveBeenCalledOnce();
  });

  test('no prompt button where watching is unsupported', async () => {
    fakeRemote('unsupported');
    const el = await player();

    expect($(el, '.cast')).to.equal(null);
  });

  test('nothing where the browser has neither', async () => {
    stub('remote', { get: () => undefined });
    stub('webkitShowPlaybackTargetPicker', { value: undefined });
    const el = await player({ adapter: adapterFor(null) });

    expect($(el, '.cast')).to.equal(null);
  });

  test('stops watching when removed, and watches the new element', async () => {
    const remote = fakeRemote();
    const el = await player();
    el.mediaType = 'video';
    await settle(el);

    expect(remote.cancelWatchAvailability).toHaveBeenCalledWith(7);
    const watches = remote.watchAvailability.mock.calls.length;
    expect(watches).to.be.greaterThan(1);

    el.remove();
    await aTimeout(20);
    expect(remote.cancelWatchAvailability.mock.calls.length).to.equal(watches);
  });
});

describe('casting through an adapter', () => {
  async function casting(options: Parameters<typeof player>[0] = {}) {
    fakeRemote();
    const session = new Session();
    const el = await player({ adapter: adapterFor(session), ...options });
    return { el, session };
  }

  test('connects while paused, keeping the device volume', async () => {
    const { el, session } = await casting();
    const changes: AVCastChangeDetail[] = [];
    el.addEventListener('castchange', e =>
      changes.push((e as CustomEvent<AVCastChangeDetail>).detail),
    );
    el.albumTitle = 'Album';
    el.seekTo(12);

    await connect(el);
    session.report();
    await settle(el);

    expect(el.casting).to.equal(true);
    expect(session.loads.length).to.equal(1);
    expect(session.loads[0].play).to.equal(false);
    expect(session.loads[0].media).to.include({
      url: new URL(arrowMp3, location.href).href,
      mimetype: 'audio/mpeg',
      title: 'Track one',
      album: 'Album',
      startTime: 12,
    });
    expect(session.called('setVolume')).to.deep.equal([]);
    expect(el.volume).to.equal(0.3);
    expect(el.paused).to.equal(true);
    expect(changes).to.deep.equal([{ active: true, deviceName: 'Kitchen TV' }]);
    expect(status(el)).to.equal('Connected to Kitchen TV.');
    expect($(el, '.cast').getAttribute('aria-label')).to.equal(
      'Stop playing on Kitchen TV',
    );
    expect($(el, '.cast').getAttribute('aria-pressed')).to.equal('true');
  });

  test('tells the device what the system controls would show', async () => {
    const list = tracks();
    list[0].artwork = [
      { src: 'small.png', sizes: '96x96' },
      { src: 'large.png', sizes: '512x512' },
    ];
    const { el, session } = await casting({ list });
    el.artist = 'Player artist';
    el.albumTitle = 'Player album';

    await connect(el);

    expect(session.loads[0].media).to.include({
      artist: 'Player artist',
      album: 'Player album',
      imageUrl: new URL('large.png', document.baseURI).href,
    });
  });

  test('connects while playing and carries on there', async () => {
    const play = vi.spyOn(proto, 'play');
    const { el, session } = await casting();
    el.play();
    await vi.waitFor(() => expect(el.status).to.equal('playing'));
    play.mockClear();

    await connect(el);
    expect(session.loads[0].play).to.equal(true);
    expect(el.status).to.equal('loading');
    session.report();
    await settle(el);

    expect(el.status).to.equal('playing');
    expect(play).not.toHaveBeenCalled();
    expect(media(el).hasAttribute('src')).to.equal(false);
  });

  test('every control reaches the session', async () => {
    const { el, session } = await casting();
    await connect(el);
    session.report();

    $(el, '.play').click();
    session.report({ paused: false });
    await settle(el);
    expect(el.status).to.equal('playing');
    $(el, '.play').click();
    el.seekTo(30);
    el.volume = 0.6;
    el.muted = true;
    el.playbackRate = 2;
    await settle(el);

    expect(session.called('play').length).to.equal(1);
    expect(session.called('pause').length).to.equal(1);
    expect(session.called('seekTo')).to.deep.equal([30]);
    expect(session.called('setVolume')).to.deep.equal([0.6]);
    expect(session.called('setMuted')).to.deep.equal([true]);
    expect(session.called('setRate').slice(-1)).to.deep.equal([2]);
  });

  test('follows what is done on the device', async () => {
    const { el, session } = await casting();
    el.play();
    await connect(el);
    session.report();
    session.report({ paused: true, currentTime: 20 });
    await settle(el);

    expect(el.paused).to.equal(true);
    expect(el.currentTime).to.equal(20);

    session.report({ paused: false, buffering: true });
    expect(el.status).to.equal('loading');
    session.report({ buffering: false });
    expect(el.status).to.equal('playing');
  });

  test('rolls on to the next track, and replays the last', async () => {
    const { el, session } = await casting({ list: tracks().slice(0, 2) });
    el.play();
    await connect(el);
    session.report();

    session.report({ ended: true });
    await settle(el);
    expect(el.currentTrack!.id).to.equal('two');
    expect(session.loads[1].media.title).to.equal('Track two');
    expect(session.loads[1].play).to.equal(true);

    session.report();
    session.report({ ended: true });
    await settle(el);
    expect(el.status).to.equal('ended');

    el.play();
    await settle(el);
    expect(session.loads.length).to.equal(3);
    expect(session.loads[2].media.startTime).to.equal(0);
  });

  test.each(['press', 'device'] as const)(
    'ending by the %s restores the place and the volume',
    async how => {
      const { el, session } = await casting();
      el.volume = 0.8;
      el.play();
      await connect(el);
      session.report();
      session.report({ currentTime: 25 });
      await settle(el);

      if (how === 'press') $(el, '.cast').click();
      else session.hangUp();
      await settle(el);

      expect(el.casting).to.equal(false);
      expect(el.paused).to.equal(true);
      expect(el.currentTime).to.equal(25);
      expect(el.volume).to.equal(0.8);
      expect(media(el).hasAttribute('src')).to.equal(true);
      expect(session.called('end').length).to.equal(how === 'press' ? 1 : 0);
      expect(status(el)).to.equal('Stopped playing on Kitchen TV.');
    },
  );

  test('cancelling changes nothing', async () => {
    fakeRemote();
    const el = await player({ adapter: adapterFor(null) });
    const src = media(el).src;

    await connect(el);

    expect(el.casting).to.equal(false);
    expect(media(el).src).to.equal(src);
    expect(status(el)).to.equal('');
  });

  test('says so when it cannot connect', async () => {
    fakeRemote();
    const adapter = { connect: () => Promise.reject(new Error('no')) };
    const el = await player({ adapter });

    await connect(el);

    expect(el.casting).to.equal(false);
    expect(status(el)).to.equal("Couldn't connect to the device.");
  });

  test('a connection made after the player left is ended', async () => {
    fakeRemote();
    const session = new Session();
    const el = await player({ adapter: adapterFor(session) });

    $(el, '.cast').click();
    el.remove();
    await aTimeout(20);

    expect(session.called('end').length).to.equal(1);
    expect(el.casting).to.equal(false);
  });

  test('a file the device refuses is an error, then plays here', async () => {
    const { el, session } = await casting();
    session.load = () => Promise.reject(new Error('refused'));
    el.play();
    await connect(el);

    expect(el.status).to.equal('error');
    $(el, '.cast').click();
    await settle(el);
    expect(media(el).hasAttribute('src')).to.equal(true);
  });

  test('offers no speed without setRate', async () => {
    const { el, session } = await casting();
    session.setRate = undefined;
    // The menu's other section here.
    el.noSleepTimer = true;

    await connect(el);

    expect($(el, '.settings')).to.equal(null);
    $(el, '.cast').click();
    await settle(el);
    expect($(el, '.settings')).not.to.equal(null);
  });

  test('puts the button between Next and Settings', async () => {
    const { el } = await casting();
    const box = (s: string) => $(el, s).getBoundingClientRect();

    expect(box('.cast').width).to.equal(35);
    expect(box('.cast').left).to.equal(box('.next').right);
    expect(box('.settings').left).to.equal(box('.cast').right);
    $(el, '.settings').click();
    await settle(el);
    const menu = $<HTMLElement>(el, 'ia-av-player-menu');
    expect(getComputedStyle(menu).left).to.equal('94px');
  });

  test('never adds a script', async () => {
    const before = document.scripts.length;
    const { el } = await casting();
    await connect(el);

    expect(document.scripts.length).to.equal(before);
    expect(el.shadowRoot!.querySelector('script')).to.equal(null);
    expect(media(el).hasAttribute('crossorigin')).to.equal(false);
  });

  test('on video, names the device and drops captions and PiP', async () => {
    const { el, session } = await casting({
      mediaType: 'video',
      list: [videoClip],
      width: 800,
    });
    el.play();
    await settle(el);

    await connect(el);
    session.report();
    await settle(el);

    expect($<HTMLElement>(el, '.casting').textContent!.trim()).to.equal(
      'Playing on Kitchen TV',
    );
    expect(media(el).getAttribute('poster')).to.equal('poster.jpg');
    expect($(el, '.cc')).to.equal(null);
    expect($(el, '.pip')).to.equal(null);
    expect(
      $<HTMLElement>(el, '.surface').classList.contains('hidden'),
    ).to.equal(false);
    const results = await axe.run(el);
    expect(results.violations).to.deep.equal([]);
  });

  test.each([480, 800])(
    'the device name stays clear of the loading ring at %ipx',
    async width => {
      const { el, session } = await casting({
        mediaType: 'video',
        list: [videoClip],
        width,
      });
      el.play();
      await settle(el);
      await connect(el);
      const box = (s: string) => $<HTMLElement>(el, s).getBoundingClientRect();

      // Connecting, then buffering once the device has been playing.
      for (const buffering of [false, true]) {
        if (buffering) {
          session.report();
          session.report({ buffering });
          await settle(el);
        }
        expect(el.status).to.equal('loading');
        expect(box('.casting').bottom).to.be.at.most(box('.spinner-box').top);
        expect(box('.casting').top).to.be.at.least(box('.surface').top);
      }
    },
  );

  test.each([320, 480, 560, 640, 800])(
    'the video bar fits at %ipx',
    async width => {
      const { el } = await casting({
        mediaType: 'video',
        list: [videoClip, { ...videoClip, id: 'two' }],
        width,
      });
      el.insertAdjacentHTML('beforeend', '<div slot="endscreen">More</div>');
      el.play();
      await settle(el);

      const bar = $<HTMLElement>(el, '.buttons').getBoundingClientRect();
      const buttons = Array.from(
        controlsHost(el).shadowRoot!.querySelectorAll('.buttons button'),
      );
      expect(buttons.some(b => b.classList.contains('cast'))).to.equal(true);
      for (const button of buttons) {
        const box = button.getBoundingClientRect();
        expect(box.right, button.className).to.be.at.most(bar.right + 0.5);
      }
    },
  );

  test('has no accessibility violations on audio', async () => {
    const { el, session } = await casting();
    await connect(el);
    session.report();
    await settle(el);

    const results = await axe.run(el);
    expect(results.violations).to.deep.equal([]);
  });
});

test('the demo device plays by its own clock, and can be taken away', async () => {
  const remote = Object.getOwnPropertyDescriptor(proto, 'remote');
  const restore = pretendDeviceNearby();
  undo.push(restore);
  const el = await player({ adapter: fakeCastAdapter(() => 90) });
  el.play();

  $(el, '.cast').click();

  // The device has the player once it reports playing; only its clock counts.
  await vi.waitFor(() => {
    expect(el.casting).to.be.true;
    expect(el.status).to.equal('playing');
  }, 4000);
  const handedOver = el.currentTime;
  await vi.waitFor(
    () => expect(el.currentTime).to.be.greaterThan(handedOver + 0.4),
    4000,
  );
  $(el, '.cast').click();
  restore();
  undo.pop();
  expect(Object.getOwnPropertyDescriptor(proto, 'remote')).to.deep.equal(
    remote,
  );
});
