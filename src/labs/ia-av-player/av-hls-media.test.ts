import { aTimeout } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';

import { fileKey, parseHlsPlaylist, playsOnOneElement } from './av-hls';
import { AvHlsMedia } from './av-hls-media';
import { AvMediaController } from './av-media-controller';
import type { AvPlayerEventMap, AvTrack } from './models';

const PLAYLIST_URL = 'https://archive.org/embed/show?HLS=1';
const file = (name: string) => `https://archive.org/download/show/${name}.mp3`;

const playlist = (entries: [string, number][]) =>
  [
    '#EXTM3U',
    '#EXT-X-PLAYLIST-TYPE:VOD',
    ...entries.flatMap(([name, seconds]) => [
      `#EXTINF:${seconds},Title, with a comma`,
      `/download/show/${name}.mp3`,
      '#EXT-X-DISCONTINUITY',
    ]),
    '#EXT-X-ENDLIST',
  ].join('\n');

/** As much of an audio element as the stream's adapter uses */
class FakeElement extends EventTarget {
  readyState = 0;
  paused = true;
  seeking = false;
  ended = false;
  volume = 1;
  muted = false;
  preload = 'none';
  playbackRate = 1;
  defaultPlaybackRate = 1;
  buffered = {
    length: 0,
    start: () => 0,
    end: () => 0,
  };

  /** Every `src` set, in order */
  sources: string[] = [];
  /** Every position asked for */
  seeks: number[] = [];

  private url: string | null = null;

  private time = 0;

  set src(url: string) {
    this.url = url;
    this.sources.push(url);
    this.readyState = 0;
    this.time = 0;
  }

  get currentTime() {
    return this.time;
  }

  set currentTime(seconds: number) {
    this.time = seconds;
    this.seeks.push(seconds);
  }

  get duration() {
    return NaN;
  }

  getAttribute() {
    return this.url;
  }

  hasAttribute() {
    return this.url !== null;
  }

  removeAttribute() {
    this.url = null;
  }

  load() {}

  canPlayType(): CanPlayTypeResult {
    return 'maybe';
  }

  play() {
    this.paused = false;
    return Promise.resolve();
  }

  pause() {
    this.paused = true;
  }

  fire(type: string) {
    this.dispatchEvent(new Event(type));
  }

  /** The element has its metadata and is making sound */
  start() {
    this.readyState = 4;
    this.fire('loadedmetadata');
    this.fire('playing');
  }

  /** Playback has reached `seconds` on the stream */
  reach(seconds: number) {
    this.time = seconds;
    this.fire('timeupdate');
  }
}

const track = (id: string, extra: Partial<AvTrack> = {}): AvTrack => ({
  id,
  title: id,
  sources: [{ url: file(id), mimetype: 'audio/mpeg' }],
  ...extra,
});

function harness(list: AvTrack[] = [track('a'), track('b'), track('c')]) {
  const element = new FakeElement();
  const media = new AvHlsMedia(element as unknown as HTMLMediaElement, {
    lengthOf: key => list.find(t => fileKey(file(t.id)) === key)?.duration,
  });
  const events: [keyof AvPlayerEventMap, unknown][] = [];
  const onEmit: ((type: keyof AvPlayerEventMap) => void)[] = [];
  const controller = new AvMediaController(media, {
    emit: (type, detail) => {
      events.push([type, detail]);
      onEmit.forEach(listener => listener(type));
    },
    onChange: () => {},
  });
  media.setPlaylist(
    PLAYLIST_URL,
    parseHlsPlaylist(
      playlist([
        ['a', 100],
        ['b', 50],
        ['c', 30],
      ]),
    ),
  );
  controller.setTracks(list);
  const changes = () =>
    events.filter(([type]) => type === 'trackchange').map(([, d]) => d) as {
      index: number;
      reason: string;
    }[];
  return { element, media, controller, events, changes, onEmit };
}

describe('HLS playlists', () => {
  test('lists each file with its length, whatever its name holds', () => {
    const segments = parseHlsPlaylist(
      '#EXTM3U\n#EXTINF:143,One\n/download/show/disc 1/#1 why?.mp3\n' +
        '#EXT-X-DISCONTINUITY\n#EXTINF:0,Empty\n/download/show/none.mp3\n',
    );
    expect(segments).to.deep.equal([
      { key: 'show/disc 1/#1 why?.mp3', seconds: 143 },
    ]);
  });

  test('knows a file by any of its addresses', () => {
    const key = 'show/disc 1/one.mp3';
    for (const url of [
      'https://archive.org/download/show/disc%201/one.mp3',
      '/cors/show/disc%201/one.mp3',
      'https://ia800.us.archive.org/32/items/show/disc%201/one.mp3',
    ]) {
      expect(fileKey(url)).to.equal(key);
    }
  });

  test('keeps to one element only with native HLS and an AirPlay picker', () => {
    const element = (hls: CanPlayTypeResult, picker?: () => void) =>
      ({
        canPlayType: () => hls,
        webkitShowPlaybackTargetPicker: picker,
      }) as unknown as HTMLMediaElement;
    expect(playsOnOneElement(element('maybe', () => {}))).to.be.true;
    expect(playsOnOneElement(element('maybe'))).to.be.false;
    expect(playsOnOneElement(element('', () => {}))).to.be.false;
  });
});

describe('AvHlsMedia', () => {
  test('gives the element the stream and keeps times within the track', () => {
    const { element, controller } = harness();
    controller.select(1);
    element.start();

    expect(element.sources.slice(-1)[0]).to.equal(PLAYLIST_URL);
    // The first track's length, which the playlist gives.
    expect(element.seeks).to.deep.equal([100]);
    element.reach(110);
    expect(controller.currentTime).to.equal(10);
    expect(controller.duration).to.equal(50);

    controller.seekTo(20);
    expect(element.currentTime).to.equal(120);
  });

  test('carries into the next track without touching the element', async () => {
    const { element, controller, changes, events } = harness();
    controller.play();
    element.start();
    const sources = element.sources.length;

    element.reach(100.2);
    await aTimeout(0);

    expect(controller.currentTrackIndex).to.equal(1);
    expect(controller.status).to.equal('playing');
    expect(controller.currentTime).to.be.closeTo(0.2, 0.001);
    expect(element.sources.length).to.equal(sources);
    expect(element.seeks).to.deep.equal([]);
    expect(element.paused).to.be.false;
    expect(changes().slice(-1)[0]).to.include({ index: 1, reason: 'auto' });
    expect(events.filter(([type]) => type === 'trackstarted').length).to.equal(
      2,
    );
  });

  test("uses a track's own length where it's close to the playlist's", () => {
    const { element, controller } = harness([
      track('a', { duration: 99.4 }),
      track('b', { duration: 500 }),
    ]);
    controller.play();
    element.start();
    element.reach(99.5);

    expect(controller.currentTrackIndex).to.equal(1);
    expect(controller.duration).to.equal(50);
  });

  test('stops at a track that playback is not to roll into', () => {
    const { element, controller } = harness([
      track('a'),
      track('b', { autoplay: false }),
    ]);
    controller.play();
    element.start();
    element.reach(100);

    expect(element.paused).to.be.true;
    expect(controller.currentTrackIndex).to.equal(0);
    expect(controller.status).to.equal('ended');

    controller.play();
    expect(element.currentTime).to.equal(0);
  });

  test('replays a track that was paused as it played out', () => {
    const { element, media, controller, onEmit } = harness();
    onEmit.push(type => {
      if (type === 'trackended') controller.pause();
    });
    controller.play();
    element.start();
    element.reach(100.3);
    expect(element.paused).to.be.true;

    controller.play();

    expect(element.currentTime).to.equal(0);
    expect(media.ended).to.be.false;
  });

  test('ends when the stream runs out before the listed length', () => {
    const { element, controller, events } = harness([track('c')]);
    controller.play();
    element.start();

    // An element pauses and then says it has ended.
    element.ended = true;
    element.pause();
    element.fire('pause');
    element.fire('ended');

    expect(controller.status).to.equal('ended');
    expect(events.some(([type]) => type === 'playlistended')).to.be.true;
  });

  test('follows a seek made from outside into another track', () => {
    const { element, controller, changes } = harness();
    controller.play();
    element.start();

    element.currentTime = 160;
    element.fire('seeking');

    expect(controller.currentTrackIndex).to.equal(2);
    expect(controller.currentTime).to.equal(10);
    expect(changes().slice(-1)[0]).to.include({ index: 2, reason: 'user' });
  });

  test('stops a seek short of the track end', () => {
    const { element, controller } = harness();
    controller.play();
    element.start();

    controller.seekTo(100);

    expect(element.currentTime).to.be.closeTo(99.9, 0.001);
    expect(controller.currentTrackIndex).to.equal(0);
  });

  test("plays a file the stream doesn't have from its own address", () => {
    const { element, controller } = harness([track('a'), track('extra')]);
    controller.select(1);

    expect(element.sources.slice(-1)[0]).to.equal(file('extra'));
  });

  test("plays the track's own file when the stream fails", () => {
    const { element, controller, events } = harness();
    controller.play();
    element.start();
    element.reach(12);

    element.fire('error');

    expect(element.sources.slice(-1)[0]).to.equal(file('a'));
    expect(element.currentTime).to.equal(12);
    expect(element.paused).to.be.false;
    expect(events.some(([type]) => type === 'playbackerror')).to.be.false;
  });
});
