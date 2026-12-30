import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import './ia-av-player';
import { AvStandby } from './av-preload';
import { AV_STANDBY_PRELOAD_DELAY_MS } from './constants';
import type { IAAvPlayer } from './ia-av-player';
import type { AvTrack } from './models';
import { arrowMp3, BROKEN_URL, springMp3, track } from './player.test-helpers';

const proto = HTMLMediaElement.prototype;
const undo: (() => void)[] = [];
const made: IAAvPlayer[] = [];

/** Replaces a property of every media element until the test ends */
function stub(name: string, descriptor: PropertyDescriptor): void {
  const before = Object.getOwnPropertyDescriptor(proto, name);
  Object.defineProperty(proto, name, { configurable: true, ...descriptor });
  undo.push(() => {
    if (before) Object.defineProperty(proto, name, before);
    else delete (proto as unknown as Record<string, unknown>)[name];
  });
}

/** Remote Playback that's idle until a test says otherwise */
function fakeRemote() {
  const remote = Object.assign(new EventTarget(), {
    state: 'disconnected',
    prompt: vi.fn(async () => {}),
    watchAvailability: vi.fn(async () => 1),
    cancelWatchAvailability: vi.fn(async () => {}),
  });
  stub('remote', { get: () => remote });
  return remote;
}

const two = () => [track('one', [arrowMp3]), track('two', [springMp3])];

async function player(
  extra: { disable?: boolean; tracks?: AvTrack[] } = {},
): Promise<IAAvPlayer> {
  const el = await fixture<IAAvPlayer>(
    html`<ia-av-player
      .standbyPreloadDelayMs=${0}
      .disableGapless=${extra.disable ?? false}
      .tracks=${extra.tracks ?? two()}
    ></ia-av-player>`,
  );
  made.push(el);
  return el;
}

const audios = (el: IAAvPlayer) => [
  ...el.shadowRoot!.querySelectorAll('audio'),
];

const loaded = (audio: HTMLAudioElement) =>
  audio.getAttribute('src') === springMp3 && audio.readyState >= 2;

const untilPreloaded = (el: IAAvPlayer) =>
  vi.waitFor(() => expect(loaded(audios(el)[1])).to.be.true, 4000);

const untilSecond = (el: IAAvPlayer) =>
  vi.waitFor(() => expect(el.currentTrackIndex).to.equal(1), 6000);

afterEach(() => {
  made.splice(0).forEach(el => {
    el.pause();
    el.remove();
  });
  undo.splice(0).forEach(restore => restore());
  vi.restoreAllMocks();
});

describe('IA AV Player: gapless, with a second element', () => {
  test('starts the next track on the element that loaded it', async () => {
    const el = await player();
    el.volume = 0.3;
    el.playbackRate = 1.5;
    const [first, second] = audios(el);
    let together = false;
    const listen = () => {
      together ||= !first.paused && !second.paused;
    };
    first.addEventListener('playing', listen);
    second.addEventListener('playing', listen);
    el.play();
    await untilPreloaded(el);
    const assigned = vi.spyOn(second, 'src', 'set');

    await untilSecond(el);
    await vi.waitFor(() => expect(el.status).to.equal('playing'), 4000);

    expect(second.paused).to.be.false;
    expect(assigned).not.toHaveBeenCalled();
    expect(first.hasAttribute('src')).to.be.false;
    expect(second.volume).to.equal(0.3);
    expect(second.playbackRate).to.equal(1.5);
    expect(together).to.be.false;
    expect(second.preload).to.equal('none');
    expect(el.currentTrack!.id).to.equal('two');
  });

  test("changes the element's source while it's casting", async () => {
    const remote = fakeRemote();
    const el = await player();
    const [first, second] = audios(el);
    el.play();
    await untilPreloaded(el);

    remote.state = 'connecting';
    remote.dispatchEvent(new Event('connecting'));
    expect(second.hasAttribute('src')).to.be.false;

    await untilSecond(el);

    expect(first.getAttribute('src')).to.equal(springMp3);
    expect(second.hasAttribute('src')).to.be.false;
  });

  test('stays put when casting began with no word of it', async () => {
    const remote = fakeRemote();
    const el = await player();
    const [first] = audios(el);
    el.play();
    await untilPreloaded(el);

    remote.state = 'connected';
    await untilSecond(el);

    expect(first.getAttribute('src')).to.equal(springMp3);
  });

  test('loads ahead again once casting stops', async () => {
    const remote = fakeRemote();
    remote.state = 'connected';
    const el = await player();
    el.play();
    await vi.waitFor(() => expect(el.status).to.equal('playing'), 4000);
    expect(audios(el)[1].hasAttribute('src')).to.be.false;

    remote.state = 'disconnected';
    remote.dispatchEvent(new Event('disconnect'));
    el.seekTo(0);

    await untilPreloaded(el);
  });

  test('goes back to the first element if the second is refused', async () => {
    const el = await player();
    const [first, second] = audios(el);
    vi.spyOn(second, 'play').mockRejectedValue(
      new DOMException('no', 'NotAllowedError'),
    );
    let blocked = false;
    el.addEventListener('playbackblocked', () => (blocked = true));
    el.play();
    await untilPreloaded(el);

    await untilSecond(el);
    await vi.waitFor(() => expect(first.paused).to.be.false, 4000);

    expect(first.getAttribute('src')).to.equal(springMp3);
    expect(second.hasAttribute('src')).to.be.false;
    expect(blocked).to.be.false;
  });

  test('takes Next from the element that loaded it', async () => {
    const el = await player();
    const [first, second] = audios(el);
    el.play();
    await untilPreloaded(el);

    el.next();

    await vi.waitFor(() => expect(second.paused).to.be.false, 4000);
    expect(first.hasAttribute('src')).to.be.false;
    expect(el.currentTrackIndex).to.equal(1);
  });

  test('drops a next track that will not load, without a word', async () => {
    const el = await player({
      tracks: [track('one', [arrowMp3]), track('two', [BROKEN_URL])],
    });
    const [, second] = audios(el);
    const errors = vi.fn();
    el.addEventListener('playbackerror', errors);
    const assigned = vi.spyOn(second, 'src', 'set');
    el.play();

    await vi.waitFor(() => expect(assigned).toHaveBeenCalled(), 4000);
    await vi.waitFor(
      () => expect(second.hasAttribute('src')).to.be.false,
      4000,
    );
    expect(errors).not.toHaveBeenCalled();
    expect(el.status).not.to.equal('error');
  });

  test('replays the same file from the element in use', async () => {
    const el = await player({
      tracks: [track('one', [arrowMp3]), track('two', [arrowMp3])],
    });
    const [first, second] = audios(el);
    el.play();
    await vi.waitFor(() => expect(el.status).to.equal('playing'), 4000);
    const assigned = vi.spyOn(first, 'src', 'set');

    await untilSecond(el);
    await vi.waitFor(() => expect(el.status).to.equal('playing'), 4000);

    expect(assigned).not.toHaveBeenCalled();
    expect(second.hasAttribute('src')).to.be.false;
  });

  test('can be turned off', async () => {
    const el = await player({ disable: true });
    const [first, second] = audios(el);
    el.play();

    await untilSecond(el);

    expect(first.getAttribute('src')).to.equal(springMp3);
    expect(second.hasAttribute('src')).to.be.false;
  });

  test('lets go of what it loaded when the player leaves', async () => {
    const el = await player();
    el.play();
    await untilPreloaded(el);
    const [, second] = audios(el);

    el.remove();

    expect(second.hasAttribute('src')).to.be.false;
  });
});

describe('AvStandby', () => {
  class FakeAudio extends EventTarget {
    paused = true;
    readyState = 0;
    muted = false;
    preload = 'none';
    error: unknown = null;
    currentTime = 0;
    loads = 0;
    private url = '';

    get src() {
      return this.url;
    }

    set src(url: string) {
      this.url = url;
    }

    hasAttribute() {
      return !!this.url;
    }

    removeAttribute() {
      this.url = '';
    }

    load() {
      this.loads += 1;
    }
  }

  function pair() {
    vi.useFakeTimers();
    const first = new FakeAudio();
    const second = new FakeAudio();
    const standby = new AvStandby(
      first as unknown as HTMLAudioElement,
      second as unknown as HTMLAudioElement,
    );
    const start = () => {
      first.paused = false;
      first.readyState = 4;
      first.dispatchEvent(new Event('playing'));
    };
    return { first, second, standby, start };
  }

  afterEach(() => {
    vi.useRealTimers();
  });

  test('waits after playback starts before loading', () => {
    const { second, standby, start } = pair();
    standby.preloadNext('/next.mp3');
    vi.advanceTimersByTime(AV_STANDBY_PRELOAD_DELAY_MS * 2);
    expect(second.src).to.equal('');

    start();
    vi.advanceTimersByTime(AV_STANDBY_PRELOAD_DELAY_MS - 1);
    expect(second.src).to.equal('');
    vi.advanceTimersByTime(1);

    expect(second.src).to.equal('/next.mp3');
    expect(second.muted).to.be.true;
  });

  test('a pause cancels the wait, and playing starts it again', () => {
    const { first, second, standby, start } = pair();
    standby.preloadNext('/next.mp3');
    start();
    first.paused = true;
    first.dispatchEvent(new Event('pause'));
    vi.advanceTimersByTime(AV_STANDBY_PRELOAD_DELAY_MS * 2);
    expect(second.src).to.equal('');

    start();
    vi.advanceTimersByTime(AV_STANDBY_PRELOAD_DELAY_MS);

    expect(second.src).to.equal('/next.mp3');
  });

  test('hands over only the file it holds', () => {
    const { first, second, standby, start } = pair();
    standby.preloadNext('/next.mp3');
    start();
    vi.advanceTimersByTime(AV_STANDBY_PRELOAD_DELAY_MS);

    expect(standby.swap('/other.mp3')).to.be.undefined;
    expect(standby.swap('/next.mp3')).to.equal(second);
    expect(standby.current).to.equal(second);
    expect(first.loads).to.equal(0);
  });

  test('a gesture touches the empty standby once', () => {
    const { second, standby } = pair();
    standby.unlock();
    standby.unlock();

    expect(second.loads).to.equal(
      navigator.userActivation.isActive === false ? 0 : 1,
    );
  });
});

describe('IA AV Player: gapless, keeping to one element', () => {
  /** As Safari: it plays HLS itself and has an AirPlay picker */
  function asSafari() {
    const canPlay = proto.canPlayType;
    stub('canPlayType', {
      value(this: HTMLMediaElement, type: string) {
        return type === 'application/vnd.apple.mpegurl'
          ? 'maybe'
          : canPlay.call(this, type);
      },
    });
    stub('webkitShowPlaybackTargetPicker', { value: () => {} });
  }

  const PLAYLIST = '/playlist.m3u8';

  async function safariPlayer(seconds: number) {
    asSafari();
    const answer = vi
      .spyOn(window, 'fetch')
      .mockResolvedValue(
        new Response(`#EXTM3U\n#EXTINF:${seconds},one\n${arrowMp3}\n`),
      );
    const el = await fixture<IAAvPlayer>(
      html`<ia-av-player .tracks=${two()} hls-url=${PLAYLIST}></ia-av-player>`,
    );
    made.push(el);
    await aTimeout(20);
    await elementUpdated(el);
    expect(answer).toHaveBeenCalledWith(PLAYLIST);
    return el;
  }

  test('has a single element, given the stream', async () => {
    const el = await safariPlayer(1);

    expect(audios(el).length).to.equal(1);
    expect(audios(el)[0].getAttribute('src')).to.equal(PLAYLIST);
  });

  test("leaves the stream alone when a track's too long for it", async () => {
    const el = await safariPlayer(3600);

    expect(audios(el)[0].getAttribute('src')).to.equal(arrowMp3);
  });

  test('takes the stream when the limit is raised', async () => {
    const el = await safariPlayer(3600);

    el.hlsMaxTrackSeconds = 4000;

    expect(audios(el)[0].getAttribute('src')).to.equal(PLAYLIST);
  });
});
