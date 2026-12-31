import type { AVCastMedia, AVCastSession, AVCastState } from './av-cast';
import type { AVMediaTarget } from './av-media-controller';
import { SAME_SEEK_WITHIN } from './constants';

/** MP4 and MP3, which every cast device plays */
const CASTABLE = /^((audio|video)\/mp4|audio\/(mpeg|mp3))\b/i;

const NO_RANGES: TimeRanges = { length: 0, start: () => 0, end: () => 0 };

/**
 * A cast session that behaves as the media element the player drives: setting
 * `src` loads the file on the device, and what the device reports comes back as
 * media events.
 */
export class AVRemoteMedia extends EventTarget implements AVMediaTarget {
  preload: HTMLMediaElement['preload'] = 'none';

  defaultPlaybackRate = 1;

  readonly session: AVCastSession;

  /** Names what's at a URL for the device */
  private readonly describe: (url: string) => AVCastMedia;

  private url = '';

  private position = 0;

  private length = NaN;

  private level = 1;

  private silent = false;

  private rate = 1;

  private stopped = true;

  private over = false;

  /** Whether the device has the file */
  private ready = false;

  /** Set once the device has finished the file, which needs loading again */
  private spent = false;

  private queued = false;

  /** Counts loads, so a late answer is ignored */
  private request = 0;

  private rolling = false;

  /** Whether the device last said it was paused */
  private devicePaused = true;

  private errorSeen = false;

  /** Counts the device's reports, to tell when one has been overtaken */
  private reports = 0;

  private closed = false;

  constructor(session: AVCastSession, describe: (url: string) => AVCastMedia) {
    super();
    this.session = session;
    this.describe = describe;
    session.onState(state => this.update(state));
  }

  get src(): string {
    return this.url;
  }

  set src(url: string) {
    this.url = url;
    this.position = 0;
    this.length = NaN;
    this.over = false;
    this.queueLoad();
  }

  get currentTime(): number {
    return this.position;
  }

  set currentTime(seconds: number) {
    const moved = Math.abs(seconds - this.position) > SAME_SEEK_WITHIN;
    this.position = seconds;
    this.over = false;
    if (moved && this.ready && !this.spent) {
      this.command(() => this.session.seekTo(seconds));
    }
    this.emitSoon('seeked');
  }

  get duration(): number {
    return this.length;
  }

  get paused(): boolean {
    return this.stopped;
  }

  get ended(): boolean {
    return this.over;
  }

  get readyState(): number {
    return this.ready
      ? HTMLMediaElement.HAVE_METADATA
      : HTMLMediaElement.HAVE_NOTHING;
  }

  get buffered(): TimeRanges {
    return NO_RANGES;
  }

  get volume(): number {
    return this.level;
  }

  set volume(value: number) {
    this.level = value;
    this.command(() => this.session.setVolume(value));
    this.emitSoon('volumechange');
  }

  get muted(): boolean {
    return this.silent;
  }

  set muted(value: boolean) {
    this.silent = value;
    this.command(() => this.session.setMuted(value));
    this.emitSoon('volumechange');
  }

  get playbackRate(): number {
    return this.rate;
  }

  set playbackRate(value: number) {
    this.rate = value;
    if (this.ready) this.command(() => this.session.setRate?.(value));
    this.emitSoon('ratechange');
  }

  canPlayType(type: string): CanPlayTypeResult {
    return CASTABLE.test(type) ? 'probably' : '';
  }

  hasAttribute(name: string): boolean {
    return name === 'src' && !!this.url;
  }

  removeAttribute(name: string): void {
    if (name !== 'src') return;
    this.url = '';
    this.request += 1;
    this.ready = false;
    this.position = 0;
    this.length = NaN;
    this.over = false;
    this.command(() => this.session.pause());
  }

  /** The device loads as soon as it has a `src` */
  load(): void {}

  play(): Promise<void> {
    this.stopped = false;
    this.over = false;
    if (this.spent) this.queueLoad();
    else if (this.ready) this.command(() => this.session.play());
    return Promise.resolve();
  }

  pause(): void {
    this.stopped = true;
    this.rolling = false;
    if (this.ready) this.command(() => this.session.pause());
  }

  /** Stops talking to the session, keeping what was last known */
  close(): void {
    this.closed = true;
    this.request += 1;
  }

  private command(run: () => void): void {
    if (!this.closed) run();
  }

  private emit(type: string): void {
    this.dispatchEvent(new Event(type));
  }

  /** A media element reports what it's told to do after the call returns */
  private emitSoon(type: string): void {
    queueMicrotask(() => this.emit(type));
  }

  /**
   * Loads after the current task, by when the player has said where to start
   * and whether to play.
   */
  private queueLoad(): void {
    this.ready = false;
    this.spent = false;
    this.rolling = false;
    this.request += 1;
    if (this.queued) return;
    this.queued = true;
    queueMicrotask(() => this.sendLoad());
  }

  private sendLoad(): void {
    this.queued = false;
    if (this.closed || !this.url) return;
    const { request } = this;
    const play = !this.stopped;
    const media = this.describe(this.url);
    this.devicePaused = true;
    this.errorSeen = false;
    this.session.load(media, play).then(
      () => {
        if (request === this.request) this.loaded(play, media.startTime);
      },
      () => {
        if (request === this.request) this.emit('error');
      },
    );
  }

  private loaded(played: boolean, startTime: number): void {
    this.ready = true;
    this.position = startTime;
    this.command(() => this.session.setRate?.(this.rate));
    // A play or pause that arrived while loading.
    if (played === this.stopped) {
      this.command(() =>
        this.stopped ? this.session.pause() : this.session.play(),
      );
    }
    this.emit('loadedmetadata');
  }

  private update(state: AVCastState): void {
    if (this.closed) return;
    this.updateVolume(state);
    // Until a load is answered, the rest is about the file before it.
    if (!this.ready) return;
    this.updateDuration(state.duration);
    if (state.error) {
      this.fail();
    } else if (state.ended) {
      this.finish();
    } else if (!this.spent) {
      this.reports += 1;
      const report = this.reports;
      this.updateTime(state.currentTime);
      // A listener's command can bring a newer report before this one is done.
      if (report === this.reports) this.updatePlaying(state);
    }
  }

  private updateVolume({ volume, muted }: AVCastState): void {
    if (volume === this.level && muted === this.silent) return;
    this.level = volume;
    this.silent = muted;
    this.emit('volumechange');
  }

  private updateDuration(duration: number): void {
    if (!(duration > 0) || duration === this.length) return;
    this.length = duration;
    this.emit('durationchange');
  }

  private updateTime(time: number): void {
    if (time === this.position) return;
    this.position = time;
    this.emit('timeupdate');
  }

  private fail(): void {
    if (this.errorSeen) return;
    this.errorSeen = true;
    this.emit('error');
  }

  private finish(): void {
    if (this.spent) return;
    this.spent = true;
    this.over = true;
    this.stopped = true;
    this.rolling = false;
    if (this.length > 0) this.position = this.length;
    this.emit('ended');
  }

  private updatePlaying({ paused, buffering }: AVCastState): void {
    // Only a change is news. A report from before a command isn't one.
    if (paused !== this.devicePaused) {
      this.devicePaused = paused;
      this.stopped = paused;
      if (paused) this.rolling = false;
      this.emit(paused ? 'pause' : 'play');
      if (!paused && buffering) this.emit('waiting');
    }
    if (paused || this.stopped || buffering !== this.rolling) return;
    this.rolling = !buffering;
    this.emit(buffering ? 'waiting' : 'playing');
  }
}
