import { afterEach, describe, expect, test, vi } from 'vitest';

import { AVMediaController } from './av-media-controller';
import type { AVPlayerEventMap, AVPlayerStatus } from './models';
import {
  arrowMp3,
  BROKEN_URL,
  springMp3,
  track,
  tracks,
} from './player.test-helpers';

interface Harness {
  media: HTMLAudioElement;
  controller: AVMediaController;
  events: [keyof AVPlayerEventMap, unknown][];
  /** How many times `src` has been assigned */
  assigned: () => number;
  count: (type: keyof AVPlayerEventMap) => number;
}

const made: HTMLAudioElement[] = [];

function harness(): Harness {
  const media = document.createElement('audio');
  media.preload = 'none';
  made.push(media);
  const spy = vi.spyOn(media, 'src', 'set');
  const events: Harness['events'] = [];
  const controller = new AVMediaController(media, {
    emit: (type, detail) => events.push([type, detail]),
    onChange: () => {},
  });
  return {
    media,
    controller,
    events,
    assigned: () => spy.mock.calls.length,
    count: type => events.filter(([t]) => t === type).length,
  };
}

const until = (controller: AVMediaController, status: AVPlayerStatus) =>
  vi.waitFor(() => expect(controller.status).to.equal(status), 4000);

afterEach(() => {
  made.splice(0).forEach(media => media.pause());
});

describe('AVMediaController: one press of play', () => {
  test('starts on a press made before there are tracks', async () => {
    const { controller, assigned } = harness();
    controller.play();
    expect(controller.status).to.equal('loading');

    controller.setTracks(tracks());

    await until(controller, 'playing');
    expect(assigned()).to.equal(1);
  });

  test('starts when new tracks arrive while loading', async () => {
    const { controller, assigned } = harness();
    controller.setTracks(tracks());
    controller.play();
    controller.setTracks([track('other', [springMp3])]);

    await until(controller, 'playing');
    expect(assigned()).to.equal(2);
  });

  test('leaves the media alone when the same tracks come again', async () => {
    const { controller, assigned, media } = harness();
    controller.setTracks(tracks());
    controller.play();
    await until(controller, 'playing');

    controller.setTracks(tracks().map(t => ({ ...t, title: 'Renamed' })));

    expect(assigned()).to.equal(1);
    expect(media.paused).to.be.false;
    expect(controller.currentTrack?.title).to.equal('Renamed');
  });

  test('keeps playing a track that moves within the list', async () => {
    const { controller, assigned } = harness();
    controller.setTracks(tracks());
    controller.play();
    await until(controller, 'playing');

    controller.setTracks(tracks().reverse());

    expect(controller.currentTrackIndex).to.equal(2);
    expect(assigned()).to.equal(1);
    expect(controller.status).to.equal('playing');
  });

  test('empties the media when the tracks are taken away', () => {
    const { controller, media } = harness();
    controller.setTracks(tracks());
    controller.setTracks([]);

    expect(controller.currentTrackIndex).to.equal(-1);
    expect(media.hasAttribute('src')).to.be.false;
  });

  test('pauses on a second press while loading', async () => {
    const { controller, media } = harness();
    controller.setTracks(tracks());
    controller.togglePlay();
    controller.togglePlay();

    await new Promise(resolve => setTimeout(resolve, 200));
    expect(media.paused).to.be.true;
    expect(controller.status).to.equal('idle');
  });
});

describe('AVMediaController: engine', () => {
  test('loads the empty element on a press before the tracks', () => {
    const { controller, media } = harness();
    const load = vi.spyOn(media, 'load');

    controller.play();
    expect(load).toHaveBeenCalledOnce();
  });

  test('carries rate, volume and mute to the next track', async () => {
    const { controller, media } = harness();
    controller.setTracks(tracks());
    controller.playbackRate = 1.5;
    controller.volume = 0.4;
    controller.muted = true;

    controller.select(1);
    await until(controller, 'playing');

    expect(media.playbackRate).to.equal(1.5);
    expect(media.volume).to.equal(0.4);
    expect(media.muted).to.be.true;
  });

  test('starts at volume 0.9', () => {
    const { controller, media } = harness();
    expect(controller.volume).to.equal(0.9);
    expect(media.volume).to.equal(0.9);
  });

  test('falls back to the next source at the same position', async () => {
    const { controller, media } = harness();
    controller.setTracks([track('a', [BROKEN_URL, arrowMp3])]);
    controller.seekTo(0.4);
    controller.play();

    await until(controller, 'playing');
    expect(media.src).to.contain('arrow');
    expect(media.currentTime).to.be.at.least(0.4);
  });

  test('reports an error when every source fails, and can retry', async () => {
    const { controller, count, assigned } = harness();
    controller.setTracks([track('a', [BROKEN_URL])]);
    controller.play();
    await until(controller, 'error');
    expect(count('playbackerror')).to.equal(1);
    expect(controller.paused).to.be.true;

    controller.play();
    expect(controller.status).to.equal('loading');
    expect(assigned()).to.equal(2);
    await until(controller, 'error');
    expect(count('playbackerror')).to.equal(2);
  });

  test('errors an unplayable track only once play is wanted', () => {
    const { controller, count } = harness();
    controller.setTracks([
      { id: 'x', title: 'X', sources: [{ url: 'x', mimetype: 'audio/nope' }] },
    ]);
    expect(controller.status).to.equal('idle');

    controller.play();

    expect(controller.status).to.equal('error');
    expect(count('playbackerror')).to.equal(1);
  });

  test('stays paused and unmuted when the browser refuses', async () => {
    const { controller, media, count } = harness();
    vi.spyOn(media, 'play').mockRejectedValue(
      new DOMException('no', 'NotAllowedError'),
    );
    controller.setTracks(tracks());
    controller.play();

    await vi.waitFor(() => expect(count('playbackblocked')).to.equal(1));
    expect(controller.status).to.equal('idle');
    expect(controller.muted).to.be.false;
  });

  test('ignores a play that a newer load or pause cut off', async () => {
    const { controller, media, count } = harness();
    vi.spyOn(media, 'play').mockRejectedValue(
      new DOMException('cut', 'AbortError'),
    );
    controller.setTracks(tracks());
    controller.play();
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(controller.status).to.equal('loading');
    expect(count('playbackblocked')).to.equal(0);
  });

  test('follows a pause and a play made outside it', async () => {
    const { controller, media } = harness();
    controller.setTracks(tracks());
    controller.play();
    await until(controller, 'playing');

    media.pause();
    await until(controller, 'paused');
    await media.play();
    await until(controller, 'playing');
  });

  test('announces each track start once', async () => {
    const { controller, count } = harness();
    controller.setTracks(tracks());
    controller.play();
    await until(controller, 'playing');
    controller.pause();
    controller.play();
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(count('trackstarted')).to.equal(1);
  });
});

describe('AVMediaController: playlist', () => {
  /** Plays the current track from just before its end */
  async function finish({ controller, media }: Harness): Promise<void> {
    controller.play();
    await until(controller, 'playing');
    controller.seekTo(media.duration - 0.05);
  }

  test('rolls into the next track on the same element', async () => {
    const h = harness();
    h.controller.setTracks(tracks());
    await finish(h);

    await vi.waitFor(
      () => expect(h.controller.currentTrackIndex).to.equal(1),
      4000,
    );
    await until(h.controller, 'playing');
    expect(h.media.src).to.contain('spring');
    expect(h.count('trackended')).to.equal(1);
    expect(h.events).to.deep.include([
      'trackchange',
      { track: h.controller.tracks[1], index: 1, reason: 'auto' },
    ]);
  });

  test('stays put when a paused track is sought to its end', async () => {
    const h = harness();
    h.controller.setTracks(tracks());
    h.controller.play();
    await until(h.controller, 'playing');
    h.controller.pause();

    h.controller.seekTo(h.media.duration);
    await new Promise(resolve => setTimeout(resolve, 200));

    expect(h.controller.currentTrackIndex).to.equal(0);
    expect(h.controller.paused).to.be.true;
    expect(h.media.paused).to.be.true;
  });

  test.each<[string, (c: AVMediaController) => void, number, boolean]>([
    ['picks a track', c => c.select(2), 2, false],
    ['replays the track', c => c.select(0), 0, false],
    ['pauses', c => c.pause(), 0, true],
    ['loops with a seek', c => c.seekTo(0), 0, false],
  ])('does not advance when a trackended listener %s', async (...row) => {
    const [, respond, index, paused] = row;
    const h = harness();
    h.controller.setTracks(tracks());
    let answered = false;
    const push = h.events.push.bind(h.events);
    h.events.push = event => {
      const length = push(event);
      if (event[0] === 'trackended' && !answered) {
        answered = true;
        respond(h.controller);
      }
      return length;
    };
    await finish(h);

    await vi.waitFor(() => expect(answered).to.be.true, 4000);
    await until(h.controller, paused ? 'paused' : 'playing');
    expect(h.controller.currentTrackIndex).to.equal(index);
    expect(h.media.paused).to.equal(paused);
  });

  test('ends when a trackended listener reselects without playing', async () => {
    const h = harness();
    h.controller.setTracks(tracks());
    const push = h.events.push.bind(h.events);
    h.events.push = event => {
      const length = push(event);
      if (event[0] === 'trackended') h.controller.select(0, false);
      return length;
    };
    await finish(h);

    await until(h.controller, 'ended');
    expect(h.controller.currentTrackIndex).to.equal(0);
    expect(h.controller.paused).to.be.true;
  });

  test('stops before a track with autoplay off', async () => {
    const h = harness();
    h.controller.setTracks([
      track('a'),
      track('b', [springMp3], { autoplay: false }),
    ]);
    await finish(h);

    await until(h.controller, 'ended');
    expect(h.controller.currentTrackIndex).to.equal(0);
    expect(h.count('playlistended')).to.equal(0);
  });

  test('ends after the last track, and play starts it over', async () => {
    const h = harness();
    h.controller.setTracks([track('a')]);
    await finish(h);

    await until(h.controller, 'ended');
    expect(h.count('playlistended')).to.equal(1);

    h.controller.play();
    await until(h.controller, 'playing');
    expect(h.media.currentTime).to.be.lessThan(1);
  });

  test('next stops at the last track, previous rewinds the first', async () => {
    const { controller, media } = harness();
    controller.setTracks(tracks());
    controller.select(2);
    controller.next();
    expect(controller.currentTrackIndex).to.equal(2);

    controller.select(0);
    await until(controller, 'playing');
    controller.seekTo(0.7);
    controller.previous();

    expect(controller.currentTrackIndex).to.equal(0);
    expect(media.currentTime).to.be.lessThan(0.5);
  });

  test('does nothing when the playing track is selected again', async () => {
    const { controller, assigned } = harness();
    controller.setTracks(tracks());
    controller.play();
    await until(controller, 'playing');

    controller.select(0);

    expect(assigned()).to.equal(1);
    expect(controller.status).to.equal('playing');
  });
});

describe('AVMediaController: startTime and initial track', () => {
  test('shows the start time before play, and applies it once', async () => {
    const { controller, media } = harness();
    controller.setTracks(tracks());
    controller.startTime = 0.4;
    expect(controller.currentTime).to.equal(0.4);

    controller.play();
    await until(controller, 'playing');
    expect(media.currentTime).to.be.at.least(0.4);

    controller.select(1);
    expect(controller.currentTime).to.equal(0);
    controller.select(0);
    expect(controller.currentTime).to.equal(0);
  });

  test('starts on the initial track, set before or after the list', () => {
    const before = harness().controller;
    before.initialTrackId = 'two';
    before.startTime = 1;
    before.setTracks(tracks());
    expect(before.currentTrackIndex).to.equal(1);
    expect(before.currentTime).to.equal(1);

    const after = harness().controller;
    after.setTracks(tracks());
    after.initialTrackId = 'three';
    expect(after.currentTrackIndex).to.equal(2);
  });

  test('falls back to the first track for an unknown id', () => {
    const { controller } = harness();
    controller.initialTrackId = 'nope';
    controller.setTracks(tracks());

    expect(controller.currentTrackIndex).to.equal(0);
  });
});

describe('AVMediaController: volume', () => {
  test('unmutes when the listener turns it up', () => {
    const { controller } = harness();
    controller.muted = true;
    controller.adjustVolume(0.5);

    expect(controller.muted).to.be.false;
    expect(controller.volume).to.equal(0.5);
  });

  test('stays muted when stepped down, and unmutes when stepped up', () => {
    const { controller } = harness();
    controller.muted = true;

    controller.stepVolume(-0.1);
    expect(controller.volume).to.equal(0.8);
    expect(controller.muted).to.be.true;

    controller.stepVolume(0.1);
    expect(controller.volume).to.equal(0.9);
    expect(controller.muted).to.be.false;
  });

  test('unmutes to half volume from zero', () => {
    const { controller } = harness();
    controller.adjustVolume(0);
    controller.toggleMute();

    expect(controller.volume).to.equal(0.5);
    expect(controller.muted).to.be.false;
  });
});

describe('AVMediaController: buffered', () => {
  test('reports the end of the range holding the current time', async () => {
    const { controller, media } = harness();
    expect(controller.state.bufferedEnd).to.equal(0);

    controller.setTracks(tracks());
    controller.play();
    await until(controller, 'playing');
    await vi.waitFor(() =>
      expect(controller.state.bufferedEnd).to.be.greaterThan(0),
    );

    const ranges = [
      [0, 10],
      [20, 30],
    ];
    vi.spyOn(media, 'buffered', 'get').mockReturnValue({
      length: ranges.length,
      start: i => ranges[i][0],
      end: i => ranges[i][1],
    });
    const time = vi.spyOn(media, 'currentTime', 'get');
    time.mockReturnValue(25);
    expect(controller.bufferedEnd).to.equal(30);
    time.mockReturnValue(15);
    expect(controller.bufferedEnd).to.equal(0);
  });
});
