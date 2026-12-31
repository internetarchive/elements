/**
 * A pretend cast device for the demo, which plays nothing and uses no network:
 * a timer stands in for the device's clock.
 */
import type {
  AvCastAdapter,
  AvCastMedia,
  AvCastSession,
  AvCastState,
} from './av-cast';

const DEVICE_NAME = 'Fake TV';
const CONNECT_MS = 500;
const TICK_MS = 500;
/** For a file whose length the demo doesn't know */
const DEFAULT_SECONDS = 60;

class FakeSession implements AvCastSession {
  readonly deviceName = DEVICE_NAME;

  private listener: (state: AvCastState) => void = () => {};

  private timer?: ReturnType<typeof setInterval>;

  private rate = 1;

  private readonly state: AvCastState = {
    currentTime: 0,
    duration: 0,
    paused: true,
    buffering: false,
    ended: false,
    volume: 0.7,
    muted: false,
  };

  private readonly lengthOf: (url: string) => number | undefined;

  constructor(lengthOf: (url: string) => number | undefined) {
    this.lengthOf = lengthOf;
  }

  load(media: AvCastMedia, play: boolean): Promise<void> {
    this.stopClock();
    Object.assign(this.state, {
      currentTime: media.startTime,
      duration: this.lengthOf(media.url) ?? DEFAULT_SECONDS,
      paused: !play,
      ended: false,
    });
    return new Promise(resolve => {
      setTimeout(() => {
        resolve();
        // The first report follows the answer to the load.
        setTimeout(() => this.startClock());
      }, CONNECT_MS);
    });
  }

  play(): void {
    this.set({ paused: false });
  }

  pause(): void {
    this.set({ paused: true });
  }

  seekTo(seconds: number): void {
    this.set({ currentTime: seconds, ended: false });
  }

  setVolume(volume: number): void {
    this.set({ volume });
  }

  setMuted(muted: boolean): void {
    this.set({ muted });
  }

  setRate(rate: number): void {
    this.rate = rate;
  }

  onState(listener: (state: AvCastState) => void): void {
    this.listener = listener;
  }

  onEnd(): void {
    // This device never hangs up.
  }

  end(): void {
    this.stopClock();
  }

  private set(change: Partial<AvCastState>): void {
    Object.assign(this.state, change);
    this.report();
  }

  private report(): void {
    this.listener({ ...this.state });
  }

  private startClock(): void {
    this.stopClock();
    this.report();
    this.timer = setInterval(() => this.tick(), TICK_MS);
  }

  private stopClock(): void {
    clearInterval(this.timer);
  }

  private tick(): void {
    const { paused, ended, currentTime, duration } = this.state;
    if (paused || ended) return;
    const time = currentTime + (TICK_MS / 1000) * this.rate;
    this.set({
      currentTime: Math.min(time, duration),
      ended: time >= duration,
    });
  }
}

export const fakeCastAdapter = (
  lengthOf: (url: string) => number | undefined,
): AvCastAdapter => ({
  connect: async () => {
    await new Promise(resolve => setTimeout(resolve, CONNECT_MS));
    return new FakeSession(lengthOf);
  },
});

/** A browser's list of devices, with one always there */
class FakeRemotePlayback extends EventTarget {
  async watchAvailability(callback: (available: boolean) => void) {
    callback(true);
    return 1;
  }

  async cancelWatchAvailability() {}
}

/**
 * Makes every media element on the page report a device and no AirPlay, so the
 * cast button shows and uses the adapter in any browser. Returns the undo.
 */
export function pretendDeviceNearby(): () => void {
  const proto = HTMLMediaElement.prototype;
  const names = ['remote', 'webkitShowPlaybackTargetPicker'] as const;
  const before = names.map(name =>
    Object.getOwnPropertyDescriptor(proto, name),
  );
  const remote = new FakeRemotePlayback();
  Object.defineProperty(proto, names[0], {
    configurable: true,
    get: () => remote,
  });
  Object.defineProperty(proto, names[1], {
    configurable: true,
    value: undefined,
  });
  return () => {
    names.forEach((name, i) => {
      const descriptor = before[i];
      if (descriptor) Object.defineProperty(proto, name, descriptor);
      else delete (proto as unknown as Record<string, unknown>)[name];
    });
  };
}
