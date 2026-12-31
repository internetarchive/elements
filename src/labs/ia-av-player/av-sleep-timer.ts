/**
 * A sleep timer. It uses nothing from the DOM and runs no clock of its own: the
 * player tells it where playback is, and it counts what has played. Media events
 * keep coming while a phone is locked, where page timers are held back, and a
 * late one still counts everything since the one before it.
 *
 * What counts:
 * - Listening time, so 15 minutes is 15 minutes at any speed.
 * - Nothing while paused, buffering or seeking.
 * - It carries across track changes, shuffle, repeat and casting.
 *
 * `'track'` stops at the end of whatever track is playing then, and nothing
 * plays after it, whatever repeat or shuffle say. A looped section stops
 * looping, so the track can reach its end. When casting from a page the
 * system has suspended, the device plays on until the page wakes, and no
 * further than the end of its track.
 */

/** Minutes of listening, or `'track'` for the end of the current track */
export type AVSleepSetting = number | 'track';

/**
 * How much further than the clock, in seconds, media time may move between two
 * reports. A bigger jump is a seek nothing reported.
 */
export const SLEEP_CLOCK_SLACK_SECONDS = 1;

const SECONDS_PER_MINUTE = 60;

interface Report {
  position: number;
  speed: number;
  at: number;
}

export const isSleepSetting = (value: unknown): value is AVSleepSetting =>
  value === 'track' ||
  (typeof value === 'number' && Number.isFinite(value) && value > 0);

export class AVSleepTimer {
  private _setting: AVSleepSetting | null = null;

  /** Seconds of listening still to go, for a timed setting */
  private left = 0;

  private last?: Report;

  private readonly now: () => number;

  /** `now` gives the time in milliseconds */
  constructor(now: () => number = Date.now) {
    this.now = now;
  }

  get setting(): AVSleepSetting | null {
    return this._setting;
  }

  /** Seconds of listening still to go, or `null` unless a time is set */
  get remaining(): number | null {
    return typeof this._setting === 'number' ? this.left : null;
  }

  /** Starts over with `setting`, or turns it off with `null` */
  set(setting: AVSleepSetting | null): void {
    this._setting = setting;
    this.left = typeof setting === 'number' ? setting * SECONDS_PER_MINUTE : 0;
    this.last = undefined;
  }

  /** For a seek or a new source, so the jump isn't counted as played */
  rebase(): void {
    this.last = undefined;
  }

  /**
   * Takes a report of the media's position in seconds, and the speed it plays at
   * from here on. Returns whether a set time has run out.
   */
  count(position: number, speed: number): boolean {
    const at = this.now();
    const { last } = this;
    this.last = { position, speed, at };
    if (typeof this._setting !== 'number') return false;
    if (last) {
      const played = (position - last.position) / last.speed;
      const most = (at - last.at) / 1000 + SLEEP_CLOCK_SLACK_SECONDS;
      this.left -= Math.min(Math.max(played, 0), most);
    }
    return this.left <= 0;
  }

  /** Whether playback has to stop here, now that the track has ended */
  trackEnded(position: number, speed: number): boolean {
    const ranOut = this.count(position, speed);
    this.last = undefined;
    return ranOut || this._setting === 'track';
  }
}
