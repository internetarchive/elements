/**
 * Looping a section of a track. It uses nothing from the DOM: the player marks
 * the two points and tells it where playback is, and it says when to jump back.
 *
 * - A start alone marks a point. The loop runs once it has an end.
 * - An end with no start loops from the beginning.
 * - An end marked before the start swaps the two.
 * - A start marked at or after the end drops the end.
 * - A section shorter than the minimum is widened to it.
 * - Points set before the length was known are kept within it once it is, and
 *   a loop that starts past the end of the track is dropped.
 * - Playback jumps back only when it plays across the end. A seek past the end
 *   carries on from there, and one before the start plays into the loop.
 */

/** A loop's points in seconds. `end` is `null` until it's marked. */
export interface AVLoopRange {
  start: number;
  end: number | null;
}

/** The shortest section that loops, in seconds, unless a player says other. */
export const DEFAULT_LOOP_MIN_SECONDS = 2;

/**
 * How far past a newly marked end playback can be, in seconds, and still jump
 * back. The press that marks it takes a moment to arrive.
 */
export const LOOP_ARM_SLACK_SECONDS = 0.5;

/** A duration of 0 means it isn't known */
const within = (time: number, duration: number): number =>
  Math.max(duration ? Math.min(time, duration) : time, 0);

export class AVLoop {
  minSeconds = DEFAULT_LOOP_MIN_SECONDS;

  private _range: AVLoopRange | null = null;

  /** Whether playback is to jump back when it next reaches the end */
  private _armed = false;

  get range(): AVLoopRange | null {
    return this._range && { ...this._range };
  }

  get armed(): boolean {
    return this._armed && this._range?.end != null;
  }

  markStart(at: number, duration: number): void {
    const end = this._range?.end ?? null;
    const start = within(at, duration);
    if (end !== null && start < end) this.fit(start, end, duration, at);
    else this.replace({ start, end: null }, false);
  }

  markEnd(at: number, duration: number): void {
    this.fit(this._range?.start ?? 0, at, duration, at);
  }

  /** Sets both points, in either order. `position` is where playback is. */
  set(a: number, b: number, duration: number, position: number): void {
    this.fit(a, b, duration, position);
  }

  clear(): void {
    this.replace(null, false);
  }

  /** For when the length becomes known. Returns whether the points changed. */
  clampTo(duration: number): boolean {
    const range = this._range;
    if (!range || !duration) return false;
    if (range.start >= duration) {
      this.clear();
      return true;
    }
    if (range.end === null || range.end <= duration) return false;
    const armed = this._armed;
    this.fit(range.start, duration, duration, 0);
    this._armed = armed;
    return true;
  }

  /** For a seek: playback is at `position` without having played to it */
  moved(position: number): void {
    const end = this._range?.end;
    this._armed = end != null && position < end;
  }

  /**
   * Takes a report of where playback has got to, and returns how many seconds
   * of the track are left before the jump back: 0 or less when it's due, and
   * `null` when there's none coming.
   */
  report(position: number): number | null {
    const end = this._range?.end;
    if (end == null) return null;
    if (position < end) this._armed = true;
    return this._armed ? end - position : null;
  }

  private fit(a: number, b: number, duration: number, position: number): void {
    let start = within(Math.min(a, b), duration);
    let end = within(Math.max(a, b), duration);
    if (end - start < this.minSeconds) {
      end = within(start + this.minSeconds, duration);
      start = within(end - this.minSeconds, duration);
    }
    this.replace({ start, end }, position <= end + LOOP_ARM_SLACK_SECONDS);
  }

  private replace(range: AVLoopRange | null, armed: boolean): void {
    this._range = range;
    this._armed = armed;
  }
}
