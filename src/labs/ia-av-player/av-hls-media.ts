import { fileKey, type AvHlsSegment } from './av-hls';
import type { AvMediaTarget } from './av-media-controller';
import {
  HLS_END_MARGIN_SECONDS,
  HLS_LENGTH_TOLERANCE_SECONDS,
  HLS_STRAY_SECONDS,
  HLS_WATCH_END_SECONDS,
} from './constants';

/** What's forwarded as it comes, whatever is playing */
const FORWARDED = [
  'play',
  'pause',
  'progress',
  'seeked',
  'volumechange',
  'ratechange',
];

export interface AvHlsMediaOptions {
  /** A track's length from its metadata, by `fileKey` */
  lengthOf: (key: string) => number | undefined;
}

/**
 * One element playing a playlist's HLS stream, which behaves as an element
 * playing one track: `src` takes a track's own address, and times are from
 * that track's start. Reaching a track's end says `ended`, and setting `src` to
 * the track that follows carries on with no gap. A file the stream doesn't
 * have, or a stream that fails, plays from its own address.
 *
 * A seek from outside, such as from an AirPlay receiver, that lands in another
 * track says `trackmoved`, with that track's `key`.
 */
export class AvHlsMedia extends EventTarget implements AvMediaTarget {
  private readonly element: HTMLMediaElement;

  private readonly options: AvHlsMediaOptions;

  private playlistUrl = '';

  private segments: AvHlsSegment[] = [];

  /** A stream to change to at the next `src` */
  private upcoming?: { url: string; segments: AvHlsSegment[] };

  /** The track's own address */
  private url = '';

  /** The segment playing, or -1 when the element plays `url` itself */
  private segment = -1;

  /** Where the segment begins on the stream's timeline */
  private start = 0;

  /**
   * Segments the element has loaded, which its timeline counts at their true
   * length. The rest count at the length the playlist gives.
   */
  private readonly loaded = new Set<number>();

  /** A position to apply once the element has metadata */
  private pending: number | null = null;

  /** Set once the segment has played out */
  private over = false;

  /** Whether the last command was to play */
  private wanted = false;

  private failed = false;

  private endTimer?: number;

  constructor(element: HTMLMediaElement, options: AvHlsMediaOptions) {
    super();
    this.element = element;
    this.options = options;
    for (const type of FORWARDED) {
      element.addEventListener(type, () => this.emit(type));
    }
    element.addEventListener('playing', () => this.emit('playing'));
    element.addEventListener('waiting', () => this.emit('waiting'));
    element.addEventListener('timeupdate', () => this.handleTime());
    element.addEventListener('seeking', () => this.handleSeeking());
    element.addEventListener('loadedmetadata', () => this.handleMetadata());
    element.addEventListener('durationchange', () =>
      this.emit('durationchange'),
    );
    element.addEventListener('ended', () => this.handleEnded());
    element.addEventListener('error', () => this.handleError());
  }

  /** The stream to use from the next track on, or none */
  setPlaylist(url: string, segments: AvHlsSegment[]): void {
    this.upcoming = { url, segments };
  }

  private takePlaylist(): void {
    if (!this.upcoming) return;
    const { url, segments } = this.upcoming;
    this.upcoming = undefined;
    if (url === this.playlistUrl && segments.length === this.segments.length) {
      return;
    }
    this.playlistUrl = url;
    this.segments = segments;
    this.loaded.clear();
    this.failed = false;
  }

  private get streaming(): boolean {
    return this.segment >= 0;
  }

  /** Whether the element has the stream, and knows its way around it */
  private get ready(): boolean {
    return this.element.readyState > HTMLMediaElement.HAVE_NOTHING;
  }

  /** The segment's true length, as well as it's known */
  private lengthAt(index: number): number {
    const { key, seconds } = this.segments[index];
    const known = this.options.lengthOf(key);
    const close =
      known !== undefined &&
      Math.abs(known - seconds) <= HLS_LENGTH_TOLERANCE_SECONDS;
    return close ? known : seconds;
  }

  /** How long the element's timeline takes a segment to be */
  private timelineLength(index: number): number {
    return this.loaded.has(index)
      ? this.lengthAt(index)
      : this.segments[index].seconds;
  }

  private startOf(index: number): number {
    let start = 0;
    for (let i = 0; i < index; i += 1) start += this.timelineLength(i);
    return start;
  }

  get src(): string {
    return this.url;
  }

  set src(url: string) {
    const playedOut = this.over ? this.segment : -1;
    this.takePlaylist();
    this.clearEndTimer();
    this.url = url;
    this.over = false;
    this.pending = null;
    const key = fileKey(url);
    const index = this.failed
      ? -1
      : this.segments.findIndex(segment => segment.key === key);
    const attached =
      this.element.getAttribute('src') === this.playlistUrl && index >= 0;
    this.segment = index;
    if (index < 0) {
      this.element.src = url;
      return;
    }
    if (!attached) {
      this.loaded.clear();
      this.start = this.startOf(index);
      this.pending = 0;
      this.element.src = this.playlistUrl;
      return;
    }
    if (!this.ready) {
      this.start = this.startOf(index);
      this.pending = 0;
      return;
    }
    // The stream is already on its way into the next track.
    const carryingOn =
      playedOut >= 0 && index === playedOut + 1 && !this.element.ended;
    this.start = this.startOf(index);
    if (!carryingOn) this.element.currentTime = this.start;
    this.loaded.add(index);
    this.announceLoaded(index);
  }

  /** What an element says of a new `src`, for a track already in the stream */
  private announceLoaded(index: number): void {
    queueMicrotask(() => {
      if (this.segment !== index) return;
      this.emit('durationchange');
      this.emit('loadedmetadata');
    });
  }

  get currentTime(): number {
    if (!this.streaming) return this.element.currentTime;
    if (this.pending !== null) return this.pending;
    const time = this.element.currentTime - this.start;
    return Math.min(Math.max(time, 0), this.lengthAt(this.segment));
  }

  set currentTime(seconds: number) {
    if (!this.streaming) {
      this.element.currentTime = seconds;
      return;
    }
    this.over = false;
    this.clearEndTimer();
    if (!this.ready) {
      this.pending = seconds;
      return;
    }
    // Short of the end, so it plays out rather than landing in the next track.
    const last = this.lengthAt(this.segment) - HLS_END_MARGIN_SECONDS;
    this.element.currentTime =
      this.start + Math.max(Math.min(seconds, last), 0);
  }

  get duration(): number {
    if (!this.streaming) return this.element.duration;
    return this.ready ? this.lengthAt(this.segment) : NaN;
  }

  get readyState(): number {
    return this.element.readyState;
  }

  get paused(): boolean {
    return this.element.paused;
  }

  get ended(): boolean {
    // The stream can run out before the last track's listed length.
    return (this.streaming && this.over) || this.element.ended;
  }

  get buffered(): TimeRanges {
    const { buffered } = this.element;
    if (!this.streaming) return buffered;
    const length = this.lengthAt(this.segment);
    const ranges: [number, number][] = [];
    for (let i = 0; i < buffered.length; i += 1) {
      const from = Math.max(buffered.start(i) - this.start, 0);
      const to = Math.min(buffered.end(i) - this.start, length);
      if (to > from) ranges.push([from, to]);
    }
    return {
      length: ranges.length,
      start: i => ranges[i][0],
      end: i => ranges[i][1],
    };
  }

  get preload(): HTMLMediaElement['preload'] {
    return this.element.preload;
  }

  set preload(value: HTMLMediaElement['preload']) {
    this.element.preload = value;
  }

  get volume(): number {
    return this.element.volume;
  }

  set volume(value: number) {
    this.element.volume = value;
  }

  get muted(): boolean {
    return this.element.muted;
  }

  set muted(value: boolean) {
    this.element.muted = value;
  }

  get playbackRate(): number {
    return this.element.playbackRate;
  }

  set playbackRate(value: number) {
    this.element.playbackRate = value;
  }

  get defaultPlaybackRate(): number {
    return this.element.defaultPlaybackRate;
  }

  set defaultPlaybackRate(value: number) {
    this.element.defaultPlaybackRate = value;
  }

  canPlayType(type: string): CanPlayTypeResult {
    return this.element.canPlayType(type);
  }

  hasAttribute(name: string): boolean {
    return name === 'src' ? !!this.url : this.element.hasAttribute(name);
  }

  removeAttribute(name: string): void {
    if (name === 'src') {
      this.clearEndTimer();
      this.url = '';
      this.segment = -1;
      this.pending = null;
      this.over = false;
      this.loaded.clear();
    }
    this.element.removeAttribute(name);
  }

  load(): void {
    this.element.load();
  }

  play(): Promise<void> {
    this.wanted = true;
    // As an ended element does, a track that's played out starts again.
    if (this.streaming && this.over) {
      this.over = false;
      this.element.currentTime = this.start;
    }
    const carryingOn =
      this.streaming &&
      !this.element.paused &&
      this.element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
    const played = this.element.play();
    // An element that's already playing won't say so again.
    if (carryingOn) queueMicrotask(() => this.emit('playing'));
    return played;
  }

  pause(): void {
    this.wanted = false;
    this.clearEndTimer();
    this.element.pause();
  }

  private emit(type: string): void {
    this.dispatchEvent(new Event(type));
  }

  private handleMetadata(): void {
    if (this.streaming) {
      const position = this.start + (this.pending ?? 0);
      this.pending = null;
      if (position > 0) this.element.currentTime = position;
      this.loaded.add(this.segment);
    }
    this.emit('loadedmetadata');
  }

  private handleTime(): void {
    if (this.checkEnd()) this.emit('timeupdate');
  }

  /** A seek from outside can leave the track */
  private handleSeeking(): void {
    if (this.streaming && this.pending === null && this.ready) {
      const time = this.element.currentTime - this.start;
      const length = this.lengthAt(this.segment);
      if (time < -HLS_STRAY_SECONDS || time > length + HLS_STRAY_SECONDS) {
        this.followStream();
      }
    }
    this.emit('seeking');
  }

  /** Finds the track having played out. Returns whether it's still going. */
  private checkEnd(): boolean {
    if (!this.streaming || this.pending !== null || !this.ready) return true;
    if (this.over) return false;
    if (this.element.seeking) return true;
    const remaining =
      this.start + this.lengthAt(this.segment) - this.element.currentTime;
    if (remaining <= 0) {
      this.finishSegment();
      return false;
    }
    this.watchEnd(remaining);
    return true;
  }

  /** `timeupdate` comes a few times a second, which is late for a track's end */
  private watchEnd(remaining: number): void {
    this.clearEndTimer();
    if (this.element.paused || remaining > HLS_WATCH_END_SECONDS) return;
    const rate = this.element.playbackRate || 1;
    this.endTimer = window.setTimeout(
      () => this.checkEnd(),
      (remaining / rate) * 1000,
    );
  }

  private clearEndTimer(): void {
    window.clearTimeout(this.endTimer);
  }

  private finishSegment(): void {
    this.clearEndTimer();
    this.over = true;
    this.emit('ended');
    // Unless a listener has said what's next, the stream mustn't run on.
    if (this.over) this.element.pause();
  }

  private followStream(): void {
    const time = this.element.currentTime;
    let index = 0;
    let start = 0;
    while (
      index < this.segments.length - 1 &&
      time >= start + this.timelineLength(index)
    ) {
      start += this.timelineLength(index);
      index += 1;
    }
    this.segment = index;
    this.start = start;
    this.loaded.add(index);
    const { key } = this.segments[index];
    this.dispatchEvent(new CustomEvent('trackmoved', { detail: { key } }));
  }

  /** Takes the address of the track that `trackmoved` named */
  adopt(url: string): void {
    this.url = url;
  }

  private handleEnded(): void {
    if (this.streaming) {
      if (this.over) return;
      this.over = true;
    }
    this.emit('ended');
  }

  private handleError(): void {
    if (!this.streaming) {
      this.emit('error');
      return;
    }
    // The stream is no use, so the track plays from its own file.
    const position = this.currentTime;
    this.failed = true;
    this.segment = -1;
    this.pending = null;
    this.over = false;
    this.clearEndTimer();
    this.element.src = this.url;
    this.element.currentTime = position;
    // A rejection here is reported by the element's own events.
    if (this.wanted) this.element.play()?.catch(() => {});
  }
}
