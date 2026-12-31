import { elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import './ia-av-player';
import type { IAAvPlayer } from './ia-av-player';
import type { AvTrack } from './models';
import { track, tracks } from './player.test-helpers';

const fake = () => ({
  metadata: null as MediaMetadata | null,
  playbackState: 'none',
  setActionHandler: vi.fn(),
  setPositionState: vi.fn(),
});

let session: ReturnType<typeof fake>;
const made: IAAvPlayer[] = [];

beforeEach(() => {
  session = fake();
  Object.defineProperty(navigator, 'mediaSession', {
    configurable: true,
    get: () => session,
  });
});

afterEach(() => {
  made.splice(0).forEach(el => el.remove());
  Reflect.deleteProperty(navigator, 'mediaSession');
});

/** A player that has started, so it holds the system's controls */
async function playing(
  list: AvTrack[] = tracks(),
  mediaType = 'audio',
): Promise<IAAvPlayer> {
  const el = await fixture<IAAvPlayer>(
    html`<ia-av-player media-type=${mediaType} .tracks=${list}></ia-av-player>`,
  );
  made.push(el);
  el.play();
  await vi.waitFor(() => expect(el.status).to.equal('playing'), 4000);
  return el;
}

const absolute = (path: string) => new URL(path, document.baseURI).href;
const pictures = () => session.metadata!.artwork.map(image => image.src);
const lastPosition = () => session.setPositionState.mock.lastCall?.[0];

describe('IA AV Player: what the system shows', () => {
  test('takes artist and album from the track, else the player', async () => {
    const el = await playing([
      track('one', undefined, { artist: 'Own artist', album: 'Own album' }),
      track('two', undefined, { artist: '', album: '' }),
    ]);
    el.artist = 'Player artist';
    el.albumTitle = 'Player album';
    await elementUpdated(el);
    expect(session.metadata).to.include({
      artist: 'Own artist',
      album: 'Own album',
    });

    el.next();
    expect(session.metadata).to.include({
      artist: 'Player artist',
      album: 'Player album',
    });
  });

  test('takes pictures that arrive late, best choice first', async () => {
    const el = await playing([track('one')]);
    expect(pictures()).to.deep.equal([]);

    el.artworkUrl = 'url.png';
    await elementUpdated(el);
    expect(pictures()).to.deep.equal([absolute('url.png')]);

    el.artwork = [
      { src: 'small.png', sizes: '96x96', type: 'image/png' },
      { src: '/large.png', sizes: '512x512' },
    ];
    await elementUpdated(el);
    expect(pictures()).to.deep.equal([
      absolute('small.png'),
      absolute('/large.png'),
    ]);
    expect(session.metadata!.artwork[0]).to.include({
      sizes: '96x96',
      type: 'image/png',
    });

    el.tracks = [track('one', undefined, { posterUrl: 'poster.jpg' })];
    expect(pictures()).to.deep.equal([absolute('poster.jpg')]);

    el.tracks = [
      track('one', undefined, {
        posterUrl: 'poster.jpg',
        artwork: [{ src: 'own.jpg' }],
      }),
    ];
    expect(pictures()).to.deep.equal([absolute('own.jpg')]);
  });

  test('passes over empty pictures', async () => {
    const el = await playing([
      track('one', undefined, { artwork: [], posterUrl: '' }),
    ]);
    el.artwork = [{ src: '' }, { src: 'http://[' }];
    el.artworkUrl = 'url.png';
    await elementUpdated(el);
    expect(pictures()).to.deep.equal([absolute('url.png')]);
  });

  test('gives a video its title, creator and poster', async () => {
    const el = await playing(
      [track('film', undefined, { posterUrl: 'poster.jpg' })],
      'video',
    );
    el.artist = 'Creator';
    await elementUpdated(el);
    expect(session.metadata).to.include({
      title: 'Track film',
      artist: 'Creator',
    });
    expect(pictures()).to.deep.equal([absolute('poster.jpg')]);
  });
});

describe('IA AV Player: where the system thinks it is', () => {
  test('follows a paused seek and a change of speed', async () => {
    const el = await playing();
    el.pause();
    expect(session.playbackState).to.equal('paused');

    el.seekTo(0.2);
    el.playbackRate = 2;
    await vi.waitFor(() => {
      expect(lastPosition()?.position).to.be.closeTo(0.2, 0.05);
      expect(lastPosition()?.playbackRate).to.equal(2);
    });
  });

  test('follows a track chosen without playing, and a seek in it', async () => {
    const el = await playing();
    el.selectTrack('two', { play: false });
    expect(session.playbackState).to.equal('paused');
    expect(session.metadata?.title).to.equal('Track two');
    expect(lastPosition()).to.include({ position: 0, duration: 90 });

    el.seekTo(30);
    expect(lastPosition()).to.include({ position: 30, duration: 90 });
  });

  test('has the new position while `seeked` is held back', async () => {
    const el = await playing();
    el.pause();
    el.shadowRoot!.querySelector('audio')!.addEventListener(
      'seeked',
      e => e.stopImmediatePropagation(),
      { capture: true },
    );

    el.seekTo(0.3);
    expect(lastPosition()?.position).to.be.closeTo(0.3, 0.01);

    el.seekBy(-0.2);
    expect(lastPosition()?.position).to.be.closeTo(0.1, 0.01);

    // The last handler given is the one in use.
    const lockScreen = new Map<string, MediaSessionActionHandler>(
      session.setActionHandler.mock.calls as [
        string,
        MediaSessionActionHandler,
      ][],
    ).get('seekto')!;
    lockScreen({ action: 'seekto', seekTime: 0.4 });
    expect(lastPosition()?.position).to.be.closeTo(0.4, 0.01);
  });

  test('keeps a seek made before the track has loaded', async () => {
    const el = await playing();
    el.selectTrack('two', { play: false });
    const audio = el.shadowRoot!.querySelector('audio')!;
    expect(audio.readyState).to.equal(HTMLMediaElement.HAVE_NOTHING);
    session.setPositionState.mockClear();

    el.seekTo(0.2);
    for (const type of ['durationchange', 'ratechange']) {
      audio.dispatchEvent(new Event(type));
    }
    el.play();
    await vi.waitFor(() => expect(el.status).to.equal('playing'), 4000);

    expect(audio.readyState).to.be.greaterThan(HTMLMediaElement.HAVE_NOTHING);
    expect(audio.currentTime).to.be.at.least(0.19);
    const positions = session.setPositionState.mock.calls.map(
      ([state]) => state?.position,
    );
    expect(positions.length).to.be.greaterThan(3);
    positions.forEach(position => expect(position).to.be.at.least(0.19));
  });

  test('follows a paused device that reports its own seek', async () => {
    const el = await playing();
    el.pause();
    const audio = el.shadowRoot!.querySelector('audio')!;
    await vi.waitFor(() => expect(audio.seeking).to.be.false);
    session.setPositionState.mockClear();

    audio.dispatchEvent(new Event('timeupdate'));
    expect(session.setPositionState).toHaveBeenCalled();
  });

  test('says it is playing across a change of track', async () => {
    const el = await playing();
    el.next();
    expect(session.playbackState).to.equal('playing');
    expect(lastPosition()).to.include({ position: 0, duration: 90 });
  });

  test('forgets a position it no longer knows', async () => {
    const el = await playing();
    el.tracks = [{ ...track('new'), duration: undefined }];
    expect(session.setPositionState.mock.lastCall).to.deep.equal([]);
  });
});
