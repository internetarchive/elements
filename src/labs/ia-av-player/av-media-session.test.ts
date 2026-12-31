import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import {
  AVMediaSession,
  type AVMediaSessionHandlers,
} from './av-media-session';

const fake = () => ({
  metadata: null as MediaMetadata | null,
  playbackState: 'none',
  handlers: new Map<string, MediaSessionActionHandler | null>(),
  setActionHandler(action: string, handler: MediaSessionActionHandler | null) {
    if (action === 'seekto') throw new TypeError('unsupported');
    this.handlers.set(action, handler);
  },
  setPositionState: vi.fn(),
});

const handlers = (): AVMediaSessionHandlers => ({
  play: vi.fn(),
  pause: vi.fn(),
  seekTo: vi.fn(),
  seekBy: vi.fn(),
  previous: vi.fn(),
  next: vi.fn(),
});

const info = { title: 'T', album: 'A', multiTrack: true, seekSeconds: 10 };

describe('AVMediaSession', () => {
  let session: ReturnType<typeof fake>;
  const made: AVMediaSession[] = [];
  const make = (h = handlers()) => {
    const adapter = new AVMediaSession(h);
    made.push(adapter);
    return adapter;
  };

  beforeEach(() => {
    session = fake();
    Object.defineProperty(navigator, 'mediaSession', {
      configurable: true,
      get: () => session,
    });
  });

  afterEach(() => {
    made.splice(0).forEach(adapter => adapter.release());
    Reflect.deleteProperty(navigator, 'mediaSession');
  });

  test('gives several tracks previous and next', () => {
    const h = handlers();
    make(h).claim(info);

    session.handlers.get('nexttrack')?.({ action: 'nexttrack' });
    expect(h.next).toHaveBeenCalled();
    expect(session.handlers.get('seekforward')).to.be.null;
    expect(session.metadata?.title).to.equal('T');
    expect(session.metadata?.album).to.equal('A');
  });

  test('gives one track back and forward', () => {
    const h = handlers();
    make(h).claim({ ...info, multiTrack: false });

    session.handlers.get('seekbackward')?.({ action: 'seekbackward' });
    expect(h.seekBy).toHaveBeenCalledWith(-10);
    expect(session.handlers.get('nexttrack')).to.be.null;
  });

  test('only reports a position it can make sense of', () => {
    const adapter = make();
    adapter.claim(info);
    adapter.setPosition(NaN, 0, 1);
    adapter.setPosition(0, 0, 1);
    expect(session.setPositionState).not.toHaveBeenCalled();

    adapter.setPosition(90, 100, 1.5);
    expect(session.setPositionState).toHaveBeenCalledWith({
      duration: 90,
      position: 90,
      playbackRate: 1.5,
    });
  });

  test('leaves the controls with whoever claimed them last', () => {
    const first = make();
    const second = make();
    first.claim(info);
    second.claim({ ...info, title: 'Second' });

    first.update({ ...info, title: 'First again' });
    first.release();

    expect(session.metadata?.title).to.equal('Second');
    second.release();
    expect(session.metadata).to.be.null;
    expect(session.playbackState).to.equal('none');
  });
});
