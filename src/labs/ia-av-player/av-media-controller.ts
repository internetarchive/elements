import {
  DEFAULT_UNMUTE_VOLUME,
  DEFAULT_VOLUME,
  SAME_SEEK_WITHIN,
  LOOP_TIMER_LOOKAHEAD_SECONDS,
  LOOP_TIMER_MIN_MS,
} from './constants';
import { AVLoop, type AVLoopRange } from './av-loop';
import { AVPlayOrder, type AVRepeatMode } from './av-play-order';
import type { AVResume } from './av-resume';
import {
  AVSleepTimer,
  isSleepSetting,
  type AVSleepSetting,
} from './av-sleep-timer';
import type {
  AVEmit,
  AVLoopChangeDetail,
  AVPlayerState,
  AVPlayerStatus,
  AVQuality,
  AVSource,
  AVTrack,
  AVTrackChangeReason,
} from './models';

/** What the controller uses of a media element, so a cast session can be one */
export type AVMediaTarget = EventTarget &
  Pick<
    HTMLMediaElement,
    | 'src'
    | 'preload'
    | 'volume'
    | 'muted'
    | 'paused'
    | 'ended'
    | 'currentTime'
    | 'duration'
    | 'buffered'
    | 'readyState'
    | 'playbackRate'
    | 'defaultPlaybackRate'
    | 'canPlayType'
    | 'hasAttribute'
    | 'removeAttribute'
    | 'load'
    | 'play'
    | 'pause'
  > &
  /** A cast session has neither, and only a video element has a width */
  Partial<Pick<HTMLVideoElement, 'videoWidth' | 'seeking'>>;

const OGG_VIDEO = 'video/ogg';
/**
 * What to ask about an Ogg video that names no codec: a browser answers "maybe"
 * to the bare type even when it can't decode Theora.
 */
const THEORA_VIDEO = `${OGG_VIDEO}; codecs="theora"`;

const isOggVideo = (source: AVSource): boolean =>
  source.mimetype.startsWith(OGG_VIDEO);

const clamp = (value: number, max: number): number =>
  Math.min(Math.max(value, 0), max);

const sourceKey = (track: AVTrack): string =>
  JSON.stringify(track.sources.map(source => source.url));

const sameTrack = (a: AVTrack, b: AVTrack | undefined): boolean =>
  !!b && a.id === b.id && sourceKey(a) === sourceKey(b);

export interface AVMediaControllerOptions {
  emit: AVEmit;
  /** Called after any change to what `state` returns. */
  onChange: () => void;
  /**
   * Called when a play, a seek or a track change begins, from any source. An
   * `onChange` follows it.
   */
  onMove?: () => void;
  /**
   * Called as soon as a seek through the controller has its new
   * `currentTime`, without waiting for the media to get there.
   */
  onSeek?: () => void;
  /** The speed really being played at, where it isn't `playbackRate` */
  playingSpeed?: () => number;
  /** Whether a loop can be run where it's playing now */
  canLoop?: () => boolean;
  /** Keeps each track's place for another visit */
  resume?: AVResume;
  /** What the page calls the item, if it does */
  itemId?: () => string | undefined;
  /** Whether the page's link says where to start */
  startLinked?: () => boolean;
  /** Called when playback begins at a place kept from before */
  onResume?: (seconds: number) => void;
}

/**
 * Drives one media element through a playlist and keeps the single state the
 * player renders from. It sets `src` on the element directly, and calls
 * `play()` synchronously so a user gesture carries through to the browser.
 */
export class AVMediaController {
  /** The volume set when unmuting at volume 0 */
  unmuteVolume = DEFAULT_UNMUTE_VOLUME;

  private media: AVMediaTarget;

  /** What follows what, with shuffle and repeat */
  private readonly order = new AVPlayOrder();

  private readonly sleep = new AVSleepTimer();

  private readonly loop = new AVLoop();

  /** Set to jump back closer to a loop's end than the media's reports do */
  private loopTimer?: ReturnType<typeof setTimeout>;

  /** Takes the listeners off the element */
  private listeners = new AbortController();

  private readonly options: AVMediaControllerOptions;

  private _tracks: AVTrack[] = [];

  private index = -1;

  /** Index into the current track's sources, -1 when none can be played */
  private sourceIndex = -1;

  /** The current track's sources that have failed since it was loaded */
  private readonly failedSources = new Set<number>();

  /** The height the listener picked, which later tracks start at */
  private preferredHeight?: number;

  /** The element's `preload`, while it's raised to draw a paused frame */
  private restorePreload?: HTMLMediaElement['preload'];

  private wantsToPlay = false;

  /** Whether sound is coming out: `playing` since the last load or stall */
  private rolling = false;

  private hasPlayed = false;

  private failed = false;

  private finished = false;

  private announcedStart = false;

  /** Counts play, pause, seek and track choices */
  private commands = 0;

  /** A position to apply once the media knows its length */
  private pendingSeek: number | null = null;

  /** The kept place the track is starting from, until it plays or is moved */
  private resumedAt: number | null = null;

  /** Whether the loaded track has been played or moved since it was loaded */
  private moved = false;

  private loadReason: AVTrackChangeReason = 'initial';

  /** The item the loaded track belongs to */
  private loadedItem?: string;

  /** Set while new files are carried on with, for the rest of that update */
  private carried = false;

  /** Set by a Play that came before there was anything to pick up in */
  private pickUpDue = false;

  /** Whether the listener has picked a track or position in this list */
  private chosen = false;

  /** The position last asked of the element, to tell its own seeks apart */
  private requestedTime = 0;

  private _initialTrackId?: string;

  private _startTime = 0;

  /** Set once the listener has been somewhere, so `startTime` stays spent */
  private startSpent = false;

  private _rate = 1;

  private lastStatus: AVPlayerStatus = 'idle';

  private lastVolume = '';

  private lastRate = 1;

  constructor(media: AVMediaTarget, options: AVMediaControllerOptions) {
    this.media = media;
    this.options = options;
    media.volume = DEFAULT_VOLUME;
    this.lastVolume = this.volumeKey;
    this.listen();
  }

  private listen(): void {
    const handlers: Record<string, () => void> = {
      play: () => this.handlePlay(),
      playing: () => this.handlePlaying(),
      pause: () => this.handlePause(),
      waiting: () => this.handleWaiting(),
      ended: () => this.handleEnded(),
      error: () => this.handleError(),
      loadedmetadata: () => this.handleMetadata(),
      durationchange: () => {
        this.clampLoop();
        this.changed();
      },
      progress: () => this.changed(),
      timeupdate: () => this.handleTimeUpdate(),
      seeking: () => this.handleSeeking(),
      seeked: () => {
        this.keepPlace();
        this.timeChanged();
      },
      volumechange: () => this.handleVolumeChange(),
      ratechange: () => this.handleRateChange(),
    };
    const { signal } = this.listeners;
    for (const type of [
      'playing',
      'pause',
      'waiting',
      'timeupdate',
      'ratechange',
      // Counts on from where a seek landed.
      'seeked',
    ]) {
      // Ahead of the handler, so what it tells the page is up to date.
      this.media.addEventListener(type, () => this.countListening(), {
        signal,
      });
    }
    for (const [type, handler] of Object.entries(handlers)) {
      this.media.addEventListener(type, handler, { signal });
    }
  }

  /**
   * Moves playback to another media element, keeping the track, position,
   * speed and whether it's meant to be playing. The volume moves too, unless
   * `keepVolume` leaves the new element's own.
   */
  setMedia(
    media: AVMediaTarget,
    { keepVolume = false }: { keepVolume?: boolean } = {},
  ): void {
    const old = this.media;
    if (media === old) return;
    const position = this.currentTime;
    this.keepPlace();
    this.listeners.abort();
    old.pause();
    this.resetPreload();
    this.clearSource();

    this.sleep.rebase();
    this.media = media;
    this.listeners = new AbortController();
    if (!keepVolume) {
      media.volume = old.volume;
      media.muted = old.muted;
    }
    this.lastVolume = this.volumeKey;
    this.applyRate();
    this.listen();
    this.rolling = false;
    // What failed on the old element gets a fresh try on the new one.
    this.failed = false;
    if (this.index >= 0) this.moveSource(position);
    this.changed();
  }

  /** Loads the current track on the element, from `position` */
  private moveSource(position: number): void {
    this.failedSources.clear();
    this.sourceIndex = this.startingSource();
    if (this.sourceIndex >= 0) this.setSource();
    this.pendingSeek = position || null;
    if (this.wantsToPlay) this.startPlayback();
  }

  get tracks(): AVTrack[] {
    return this._tracks;
  }

  get currentTrack(): AVTrack | undefined {
    return this._tracks[this.index];
  }

  get currentTrackIndex(): number {
    return this.index;
  }

  get currentTime(): number {
    if (this.index < 0) return 0;
    return this.pendingSeek ?? this.media.currentTime;
  }

  get duration(): number {
    const { duration } = this.media;
    if (this.index < 0) return 0;
    if (Number.isFinite(duration) && duration > 0) return duration;
    return this.currentTrack?.duration ?? 0;
  }

  /** End of the buffered range holding `currentTime`, else 0 */
  get bufferedEnd(): number {
    if (this.index < 0) return 0;
    const { buffered } = this.media;
    const time = this.currentTime;
    for (let i = 0; i < buffered.length; i += 1) {
      if (buffered.start(i) <= time && time <= buffered.end(i)) {
        return buffered.end(i);
      }
    }
    return 0;
  }

  get status(): AVPlayerStatus {
    if (this.failed) return 'error';
    if (this.finished) return 'ended';
    if (this.wantsToPlay) return this.rolling ? 'playing' : 'loading';
    return this.hasPlayed ? 'paused' : 'idle';
  }

  get paused(): boolean {
    return !this.wantsToPlay;
  }

  get volume(): number {
    return this.media.volume;
  }

  set volume(value: number) {
    if (!Number.isFinite(value)) return;
    this.media.volume = clamp(value, 1);
    this.changed();
  }

  get muted(): boolean {
    return this.media.muted;
  }

  set muted(value: boolean) {
    this.media.muted = value;
    this.changed();
  }

  get playbackRate(): number {
    return this._rate;
  }

  set playbackRate(value: number) {
    if (!(value > 0)) return;
    this._rate = value;
    this.applyRate();
    this.changed();
  }

  get shuffle(): boolean {
    return this.order.shuffle;
  }

  set shuffle(value: boolean) {
    if (value === this.order.shuffle) return;
    this.order.shuffle = value;
    this.changed();
    this.options.emit('shufflechange', { shuffle: value });
  }

  get repeat(): AVRepeatMode {
    return this.order.repeat;
  }

  set repeat(value: AVRepeatMode) {
    if (value === this.order.repeat) return;
    this.order.repeat = value;
    this.changed();
    this.options.emit('repeatchange', { repeat: value });
  }

  /** What the sleep timer is set to, `null` when it's off */
  get sleepTimer(): AVSleepSetting | null {
    return this.sleep.setting;
  }

  /**
   * Seconds of listening until playback stops. `null` when the timer is off, or
   * set to the end of a track whose length isn't known.
   */
  get sleepTimerRemaining(): number | null {
    if (this.sleep.setting !== 'track') {
      const left = this.sleep.remaining;
      return left === null ? null : Math.max(left, 0);
    }
    const { duration } = this;
    if (!duration) return null;
    return Math.max(duration - this.currentTime, 0) / this.speed;
  }

  /** Sets the sleep timer, or turns it off with `null` */
  setSleepTimer(setting: AVSleepSetting | null): void {
    if (setting !== null && !isSleepSetting(setting)) return;
    if (setting === null && this.sleep.setting === null) return;
    this.sleep.set(setting);
    this.countListening();
    this.changed();
    this.options.emit('sleeptimerchange', {
      sleepTimer: setting,
      reason: setting === null ? 'cancelled' : 'set',
    });
  }

  /** The loop's points, `null` when none is marked */
  get loopRange(): AVLoopRange | null {
    return this.loop.range;
  }

  /** The shortest section that loops, in seconds */
  get loopMinSeconds(): number {
    return this.loop.minSeconds;
  }

  set loopMinSeconds(seconds: number) {
    if (seconds > 0) this.loop.minSeconds = seconds;
  }

  markLoopStart(): void {
    if (this.index < 0) return;
    this.loop.markStart(this.currentTime, this.duration);
    this.loopChanged('set');
  }

  markLoopEnd(): void {
    if (this.index < 0) return;
    this.loop.markEnd(this.currentTime, this.duration);
    this.loopChanged('set');
  }

  setLoop(start: number, end: number): void {
    if (this.index < 0) return;
    if (!Number.isFinite(start) || !Number.isFinite(end)) return;
    this.loop.set(start, end, this.duration, this.currentTime);
    this.loopChanged('set');
  }

  clearLoop(reason: AVLoopChangeDetail['reason'] = 'cleared'): void {
    if (!this.loop.range) return;
    this.loop.clear();
    // A change of track reports the new state once it has all of it.
    if (reason === 'trackchange') this.emitLoop(reason);
    else this.loopChanged(reason);
  }

  /** A page can set a loop before the track's length is known */
  private clampLoop(): void {
    if (!this.loop.clampTo(this.duration)) return;
    this.emitLoop(this.loop.range ? 'set' : 'cleared');
  }

  private loopChanged(reason: AVLoopChangeDetail['reason']): void {
    this.changed();
    this.emitLoop(reason);
    this.runLoop();
  }

  private emitLoop(reason: AVLoopChangeDetail['reason']): void {
    this.options.emit('loopchange', { loop: this.loop.range, reason });
  }

  /**
   * Whether the loop is being run. The sleep timer's end of track lets the
   * track play out, as it does with repeat on.
   */
  private get looping(): boolean {
    return (this.options.canLoop?.() ?? true) && this.sleep.setting !== 'track';
  }

  /** Jumps back if playback has reached the loop's end. Returns whether. */
  private runLoop(): boolean {
    clearTimeout(this.loopTimer);
    if (this.between || this.media.paused || !this.wantsToPlay) return false;
    if (!this.looping) {
      // Passed by, so it isn't jumped back from once looping can resume.
      this.loop.moved(this.media.currentTime);
      return false;
    }
    const left = this.loop.report(this.media.currentTime);
    if (left === null) return false;
    if (left <= 0) {
      this.wrapLoop();
      return true;
    }
    const seconds = left / this.speed;
    if (this.rolling && seconds < LOOP_TIMER_LOOKAHEAD_SECONDS) {
      const delay = Math.max(seconds * 1000, LOOP_TIMER_MIN_MS);
      this.loopTimer = setTimeout(() => this.runLoop(), delay);
    }
    return false;
  }

  /** Jumps to the loop's start, which isn't a command from the listener */
  private wrapLoop(): void {
    const { start } = this.loop.range!;
    this.sleep.count(this.media.currentTime, this.speed);
    this.sleep.rebase();
    this.loop.moved(start);
    this.moveTo(start);
    this.options.onSeek?.();
    this.timeChanged();
  }

  private get speed(): number {
    return this.options.playingSpeed?.() ?? this._rate;
  }

  /** Whether the media's position can't be taken as played up to */
  private get between(): boolean {
    return this.index < 0 || this.pendingSeek !== null || !!this.media.seeking;
  }

  private countListening(): void {
    // The end of a track is `handleEnded`'s to count.
    if (this.media.ended) return;
    if (this.between) {
      this.sleep.rebase();
      return;
    }
    const ranOut = this.sleep.count(this.media.currentTime, this.speed);
    // While paused, whatever moves the position isn't playing it.
    if (this.media.paused) this.sleep.rebase();
    if (!ranOut) return;
    this.sleep.set(null);
    this.pause();
    this.announceSleep();
  }

  private announceSleep(): void {
    this.options.emit('sleeptimerchange', {
      sleepTimer: null,
      reason: 'fired',
    });
  }

  /** Whether Next has a track to go to */
  get canGoNext(): boolean {
    return this.order.hasNext;
  }

  get initialTrackId(): string | undefined {
    return this._initialTrackId;
  }

  set initialTrackId(id: string | undefined) {
    this._initialTrackId = id;
    if (this.untouched && this.initialIndex !== this.index) {
      this.load(this.initialIndex, 'initial');
      this.changed();
    }
  }

  get startTime(): number {
    return this._startTime;
  }

  set startTime(seconds: number) {
    this._startTime = seconds > 0 ? seconds : 0;
    if (this.untouched) {
      this.pendingSeek = this._startTime || null;
      this.timeChanged();
    }
  }

  /** Where the current track starts, `null` for its beginning */
  private startingPoint(reason: AVTrackChangeReason): number | null {
    this.resumedAt = null;
    if (reason === 'initial' && !this.startSpent) {
      return this._startTime || null;
    }
    // A kept place is only used once the listener asks to play.
    if (reason !== 'user' || !this.wantsToPlay) return null;
    this.resumedAt = this.keptPlace;
    return this.resumedAt;
  }

  private get keptPlace(): number | null {
    const { id, duration } = this.currentTrack!;
    return this.options.resume?.positionFor(id, duration) ?? null;
  }

  /**
   * Returns to where the listener left off, now that they've asked to play.
   * Until then the player shows and loads what a first visit would, so the page
   * and its server learn nothing of what was played before. A listener who has
   * picked a track keeps it, and so does a link.
   */
  private pickUp(): void {
    const { resume } = this.options;
    // A track that was rolled on to plays from its beginning.
    if (!resume || this.moved || this.loadReason === 'auto') return;
    // A link that says where to start wins.
    const linked =
      !this.startSpent &&
      (this._startTime > 0 || !!this.options.startLinked?.());
    if (this.loadReason === 'initial' && linked) return;
    const last = this.lastPlayed;
    this.chosen = true;
    if (last >= 0 && last !== this.index) {
      if (!this.startSpent) this.order.start(this._tracks[last].id);
      this.startSpent = true;
      this.load(last, 'user');
    } else {
      this.goToKeptPlace();
    }
  }

  /** The track to go back to, -1 to stay on this one */
  private get lastPlayed(): number {
    if (this.chosen || this._initialTrackId != null) return -1;
    const ids = this._tracks.map(track => track.id);
    return this.options.resume?.lastTrack(ids) ?? -1;
  }

  private goToKeptPlace(): void {
    // A position already asked for stands.
    if (this.pendingSeek !== null) return;
    const at = this.keptPlace;
    if (at === null) return;
    this.resumedAt = at;
    if (this.media.readyState === HTMLMediaElement.HAVE_NOTHING) {
      this.pendingSeek = at;
    } else {
      this.moveTo(at);
    }
  }

  /** Saves the current track's place */
  keepPlace(): void {
    if (this.between) return;
    this.options.resume?.keep(this.media.currentTime, this.media.duration);
  }

  /**
   * For a new item or choice about places. `newItem` is set when one item's
   * name replaces another's: a track already under way belongs to the old one,
   * so it isn't kept under the new one.
   */
  followPlaces(newItem = false): void {
    const itemId = this.options.itemId?.();
    // A track under way stays with the item it was loaded under.
    if (!this.moved || this.loadedItem === undefined) this.loadedItem = itemId;
    if (newItem) this.chosen = false;
    // The list can be swapped just ahead of the name, and look like new files.
    if (newItem && this.carried) {
      this.options.resume?.load(undefined);
      this.replaceCurrent();
      this.changed();
      return;
    }
    const old = newItem && this.moved;
    this.options.resume?.load(old ? undefined : this.currentTrack?.id);
  }

  private handleTimeUpdate(): void {
    if (this.runLoop()) return;
    if (!this.between && this.rolling && !this.media.paused) {
      const { resume } = this.options;
      resume?.playing();
      resume?.report(this.media.currentTime, this.media.duration);
    }
    this.timeChanged();
  }

  /** Whether a track is loaded that the listener hasn't done anything with */
  private get untouched(): boolean {
    return this.index >= 0 && !this.wantsToPlay && !this.startSpent;
  }

  private get initialIndex(): number {
    const found = this._tracks.findIndex(t => t.id === this._initialTrackId);
    return Math.max(found, 0);
  }

  get state(): AVPlayerState {
    return {
      status: this.status,
      wantsToPlay: this.wantsToPlay,
      trackIndex: this.index,
      sourceIndex: this.sourceIndex,
      currentTime: this.currentTime,
      duration: this.duration,
      bufferedEnd: this.bufferedEnd,
      volume: this.volume,
      muted: this.muted,
      playbackRate: this.playbackRate,
    };
  }

  setTracks(tracks: AVTrack[]): void {
    const previous = this._tracks;
    const current = this.currentTrack;
    this._tracks = tracks;
    this.order.setItems(tracks);

    const unchanged =
      tracks.length === previous.length &&
      tracks.every((track, i) => sameTrack(track, previous[i]));
    if (!unchanged) {
      const kept = tracks.findIndex(t => t.id === current?.id);
      if (current && kept >= 0 && sameTrack(current, tracks[kept])) {
        this.index = kept;
      } else if (!this.carryOn(kept)) {
        // A list without the track is one nothing has been picked from.
        if (kept < 0) this.chosen = false;
        this.replaceCurrent();
      }
    }
    this.changed();
  }

  /**
   * Loads new files for the track under way, such as re-signed URLs, at the
   * same place. Track ids are often file names, which two items can share, so
   * the item has to be named, and the same. Returns whether it did.
   */
  private carryOn(index: number): boolean {
    const underWay = this.moved || this.wantsToPlay;
    if (index < 0 || this.finished || !underWay) return false;
    const itemId = this.options.itemId?.();
    if (!itemId || itemId !== this.loadedItem) return false;
    const previous = this.index;
    this.index = index;
    this.failedSources.clear();
    const source = this.startingSource();
    if (source < 0) {
      this.index = previous;
      return false;
    }
    this.carried = true;
    this.switchSource(source);
    // Only a name set along with the list says the list was another item's.
    queueMicrotask(() => (this.carried = false));
    return true;
  }

  /** Loads a track after the list it came from has been swapped out */
  private replaceCurrent(): void {
    if (!this._tracks.length) {
      this.unload();
      return;
    }
    this.load(this.initialIndex, 'initial');
    if (!this.wantsToPlay) return;
    if (this.pickUpDue) this.pickUp();
    this.pickUpDue = false;
    this.startPlayback();
  }

  private unload(): void {
    if (this.index < 0) return;
    this.keepPlace();
    this.options.resume?.load(undefined);
    this.clearLoop('trackchange');
    this.index = -1;
    this.sourceIndex = -1;
    this.pendingSeek = null;
    this.rolling = false;
    this.failed = false;
    this.finished = false;
    this.clearSource();
  }

  /** `pickUp` is false for a play the listener didn't ask for */
  play({ pickUp = true }: { pickUp?: boolean } = {}): void {
    this.commands += 1;
    this.wantsToPlay = true;
    this.options.onMove?.();
    if (this.index < 0) {
      // Safari only lets an element play later if a user gesture has touched
      // it, so load the empty element while this call may be inside one.
      this.media.load();
      this.pickUpDue = pickUp;
      this.changed();
      return;
    }
    // Ahead of the media's own `play()`, which stays inside the user's gesture.
    if (pickUp) this.pickUp();
    if (this.failed) this.reload();
    if (this.finished) this.restart();
    this.startPlayback();
    this.changed();
  }

  pause(): void {
    this.keepPlace();
    this.commands += 1;
    this.wantsToPlay = false;
    this.pickUpDue = false;
    this.media.pause();
    this.changed();
  }

  togglePlay(): void {
    if (this.wantsToPlay) this.pause();
    else this.play();
  }

  seekTo(seconds: number): void {
    if (this.index < 0 || !Number.isFinite(seconds)) return;
    const target = clamp(seconds, this.duration || Number.MAX_SAFE_INTEGER);
    // A time that runs out here stops playback at the next report.
    if (!this.between && !this.media.paused) {
      this.sleep.count(this.media.currentTime, this.speed);
    }
    this.sleep.rebase();
    this.commands += 1;
    this.finished = false;
    this.startSpent = true;
    this.moved = true;
    this.chosen = true;
    this.carried = false;
    this.resumedAt = null;
    this.options.onMove?.();
    this.loop.moved(target);
    if (this.media.readyState === HTMLMediaElement.HAVE_NOTHING) {
      this.pendingSeek = target;
    } else {
      this.pendingSeek = null;
      this.moveTo(target);
    }
    this.options.onSeek?.();
    this.timeChanged();
  }

  seekBy(seconds: number): void {
    this.seekTo(this.currentTime + seconds);
  }

  /** Selects a track by position, starting it unless told not to */
  select(index: number, play = true): void {
    const chosen = this._tracks[index];
    if (!chosen) return;
    // A first choice leaves the track it replaces unplayed.
    if (!this.startSpent && index !== this.index) this.order.start(chosen.id);
    this.show(index, play);
  }

  private show(index: number, play: boolean): void {
    this.startSpent = true;
    this.chosen = true;
    this.commands += 1;
    if (index === this.index) {
      // A track that has just ended still wants to play, but needs a restart.
      if (play && (!this.wantsToPlay || this.media.ended)) this.play();
      return;
    }
    this.wantsToPlay = play;
    if (!play) this.media.pause();
    this.load(index, 'user');
    if (play) this.startPlayback();
    this.changed();
  }

  next(): void {
    const id = this.order.next();
    if (id !== undefined) this.goTo(id);
  }

  previous(): void {
    const id = this.order.previous();
    if (id !== undefined) {
      this.goTo(id);
      return;
    }
    this.seekTo(0);
    this.play();
  }

  /** Plays the track the order moved to, from its start if it's this one */
  private goTo(id: string): void {
    const index = this.indexOf(id);
    if (index !== this.index) {
      this.show(index, true);
      return;
    }
    this.seekTo(0);
    this.play();
  }

  private indexOf(id: string): number {
    return this._tracks.findIndex(track => track.id === id);
  }

  private playable(source: AVSource): boolean {
    const bareOgg =
      source.mimetype === OGG_VIDEO && this.media instanceof HTMLVideoElement;
    const type = bareOgg ? THEORA_VIDEO : source.mimetype;
    return this.media.canPlayType(type) !== '';
  }

  /** The first source that can be played and hasn't failed, else -1 */
  private firstPlayable(): number {
    const sources = this.currentTrack?.sources ?? [];
    return sources.findIndex(
      (source, i) => !this.failedSources.has(i) && this.playable(source),
    );
  }

  /** The source at the listener's height if there is one, else the first */
  private startingSource(): number {
    const height = this.preferredHeight;
    const preferred = height
      ? (this.currentTrack?.sources.findIndex(
          source => source.height === height && this.playable(source),
        ) ?? -1)
      : -1;
    return preferred >= 0 ? preferred : this.firstPlayable();
  }

  /**
   * The current track's playable heights, one source each, lowest first. Ogg
   * video is listed only when there's nothing else.
   */
  get qualities(): AVQuality[] {
    const usable = (this.currentTrack?.sources ?? [])
      .map((source, index) => ({ source, index }))
      .filter(
        ({ source, index }) =>
          !this.failedSources.has(index) && this.playable(source),
      );
    const onlyOgg = usable.every(({ source }) => isOggVideo(source));
    const heights = new Map<number, AVQuality>();
    for (const quality of usable) {
      const { height } = quality.source;
      if (!height || heights.has(height)) continue;
      if (onlyOgg || !isOggVideo(quality.source)) heights.set(height, quality);
    }
    return [...heights.values()].sort(
      (a, b) => a.source.height! - b.source.height!,
    );
  }

  /**
   * Switches to another of the track's sources, keeping the position and
   * whether it's playing. Returns whether it switched.
   */
  selectQuality(index: number): boolean {
    const source = this.currentTrack?.sources[index];
    if (!source || !this.playable(source)) return false;
    this.preferredHeight = source.height;
    if (index === this.sourceIndex) return false;
    this.commands += 1;
    this.switchSource(index);
    return true;
  }

  private switchSource(index: number): void {
    const position = this.currentTime;
    // A paused video that's been started needs its frame drawn again.
    const redraw =
      !this.wantsToPlay && (this.status !== 'idle' || position > 0);
    this.sleep.rebase();
    this.sourceIndex = index;
    this.failedSources.delete(index);
    this.failed = false;
    this.rolling = false;
    if (redraw) {
      this.restorePreload ??= this.media.preload;
      this.media.preload = 'metadata';
    }
    this.setSource();
    this.pendingSeek = position || null;
    if (redraw) this.media.load();
    if (this.wantsToPlay) this.startPlayback();
    this.changed();
  }

  private resetPreload(): void {
    if (this.restorePreload === undefined) return;
    this.media.preload = this.restorePreload;
    this.restorePreload = undefined;
  }

  private load(index: number, reason: AVTrackChangeReason): void {
    const { id } = this._tracks[index];
    this.keepPlace();
    this.sleep.rebase();
    if (reason === 'initial' && !this.startSpent) this.order.start(id);
    else this.order.jump(id);
    this.index = index;
    this.failed = false;
    this.finished = false;
    this.rolling = false;
    this.announcedStart = false;
    this.options.resume?.load(id);
    this.moved = false;
    this.carried = false;
    this.loadedItem = this.options.itemId?.();
    this.loadReason = reason;
    this.pendingSeek = this.startingPoint(reason);
    // Ahead of the new source, so the loop can't act on it.
    this.clearLoop('trackchange');
    this.resetPreload();
    this.failedSources.clear();
    this.sourceIndex = this.startingSource();
    if (this.sourceIndex >= 0) this.setSource();
    else this.clearSource();
    this.options.onMove?.();
    const track = this._tracks[index];
    this.options.emit('trackchange', { track, index, reason });
  }

  private applyRate(): void {
    this.media.defaultPlaybackRate = this._rate;
    this.media.playbackRate = this._rate;
  }

  private setSource(): void {
    this.applyRate();
    this.media.src = this._tracks[this.index].sources[this.sourceIndex].url;
  }

  private clearSource(): void {
    if (!this.media.hasAttribute('src')) return;
    this.media.removeAttribute('src');
    this.media.load();
  }

  /** Tries the current track again from its first source */
  private reload(): void {
    this.sleep.rebase();
    const position = this.pendingSeek;
    this.failed = false;
    this.rolling = false;
    this.failedSources.clear();
    this.sourceIndex = this.startingSource();
    if (this.sourceIndex >= 0) this.setSource();
    this.pendingSeek = position;
  }

  private restart(): void {
    this.finished = false;
    this.seekTo(0);
  }

  private startPlayback(): void {
    // A listener of our events may have paused since the play was decided on.
    if (this.index < 0 || !this.wantsToPlay) return;
    if (this.sourceIndex < 0) {
      this.fail();
      return;
    }
    this.media.play()?.catch((error: unknown) => {
      // Any other rejection comes from a newer load or pause, or from a source
      // that fails, which the `error` event reports.
      if ((error as DOMException)?.name !== 'NotAllowedError') return;
      this.wantsToPlay = false;
      this.changed();
      this.options.emit('playbackblocked', undefined);
    });
  }

  private fail(): void {
    const track = this.currentTrack;
    if (!track) return;
    this.failed = true;
    this.wantsToPlay = false;
    this.rolling = false;
    this.changed();
    this.options.emit('playbackerror', { track });
  }

  private handlePlay(): void {
    if (this.media.paused) return;
    // Started from outside the player, such as by a media key.
    const outside = !this.wantsToPlay;
    this.wantsToPlay = true;
    this.options.onMove?.();
    const { index } = this;
    if (outside) this.pickUp();
    if (this.index !== index) this.startPlayback();
    this.changed();
  }

  private moveTo(seconds: number): void {
    this.requestedTime = seconds;
    this.media.currentTime = seconds;
  }

  /** A seek from outside the player, such as a picture in picture window */
  private handleSeeking(): void {
    const moved = Math.abs(this.media.currentTime - this.requestedTime);
    if (moved <= SAME_SEEK_WITHIN) return;
    this.finished = false;
    this.moved = true;
    this.sleep.rebase();
    this.loop.moved(this.media.currentTime);
    this.options.onMove?.();
    this.changed();
  }

  private handlePlaying(): void {
    this.rolling = true;
    this.moved = true;
    this.hasPlayed = true;
    this.startSpent = true;
    this.finished = false;
    this.options.resume?.playing();
    if (this.resumedAt !== null) this.options.onResume?.(this.resumedAt);
    this.resumedAt = null;
    this.changed();
    const track = this.currentTrack;
    if (this.announcedStart || !track) return;
    this.announcedStart = true;
    this.options.emit('trackstarted', { track, index: this.index });
  }

  /** A pause from outside the player, such as the OS or unplugged headphones */
  private handlePause(): void {
    if (this.media.ended || !this.media.paused) return;
    // A pause of our own has saved it, and its event can arrive much later.
    if (this.wantsToPlay) this.keepPlace();
    this.wantsToPlay = false;
    this.changed();
  }

  private handleWaiting(): void {
    this.rolling = false;
    this.changed();
  }

  private handleEnded(): void {
    const track = this.currentTrack;
    // A seek to the very end while paused also fires `ended`.
    if (!track || !this.wantsToPlay) return;
    const index = this.index;
    // A loop that runs to the end of the track starts over instead of ending.
    if (this.looping && this.loop.armed) {
      this.wrapLoop();
      this.startPlayback();
      return;
    }
    this.options.resume?.finished();
    const sleeps = this.sleep.trackEnded(this.media.currentTime, this.speed);
    if (sleeps) this.sleep.set(null);
    const { commands } = this;
    this.options.emit('trackended', { track, index });
    if (sleeps) {
      this.fallAsleep(track);
      return;
    }
    // A listener that chose what happens next has the last word.
    if (commands !== this.commands || this.currentTrack?.id !== track.id) {
      this.settleAfterEnd();
      return;
    }

    const step = this.order.advance();
    if (step.type === 'replay') {
      this.replay();
    } else if (step.type === 'play') {
      this.load(this.indexOf(step.id), 'auto');
      this.startPlayback();
      this.changed();
    } else {
      this.finished = true;
      this.wantsToPlay = false;
      this.rolling = false;
      this.changed();
      if (step.over) this.options.emit('playlistended', undefined);
    }
  }

  /**
   * Stops at the end of a track for the sleep timer, over anything a
   * `trackended` listener has started.
   */
  private fallAsleep(ended: AVTrack): void {
    const stayed = this.currentTrack?.id === ended.id;
    this.pause();
    this.rolling = false;
    if (stayed && this.media.ended) this.finished = true;
    this.changed();
    this.announceSleep();
    if (stayed && this.repeat === 'off' && !this.order.hasNext) {
      this.options.emit('playlistended', undefined);
    }
  }

  /** Starts the ended track over, as a new play of it */
  private replay(): void {
    this.sleep.rebase();
    this.announcedStart = false;
    this.options.onMove?.();
    this.loop.moved(0);
    this.moveTo(0);
    this.options.onSeek?.();
    this.startPlayback();
    this.timeChanged();
  }

  /**
   * After a `trackended` listener has acted, makes sure the media is doing what
   * the state says: a seek back into the track doesn't restart it by itself.
   */
  private settleAfterEnd(): void {
    if (!this.wantsToPlay || !this.media.paused) return;
    if (!this.media.ended) {
      this.startPlayback();
      return;
    }
    this.finished = true;
    this.wantsToPlay = false;
    this.rolling = false;
    this.changed();
  }

  private handleError(): void {
    if (this.index < 0 || !this.media.hasAttribute('src')) return;
    const position = this.currentTime;
    this.sleep.rebase();
    this.failedSources.add(this.sourceIndex);
    const fallback = this.firstPlayable();
    if (fallback < 0) {
      this.pendingSeek = position || null;
      this.fail();
      return;
    }
    this.sourceIndex = fallback;
    this.rolling = false;
    this.setSource();
    this.pendingSeek = position || null;
    if (this.wantsToPlay) this.startPlayback();
    this.changed();
  }

  /**
   * Whether a video source has loaded with nothing to show, as happens when the
   * browser can play its sound but not its picture
   */
  private get pictureMissing(): boolean {
    const source = this.currentTrack?.sources[this.sourceIndex];
    return (
      this.media instanceof HTMLVideoElement &&
      this.media.videoWidth === 0 &&
      !!source?.mimetype.startsWith('video/')
    );
  }

  /** Fails the source as an error would, and silences it if it was the last */
  private handleMissingPicture(): void {
    this.handleError();
    if (this.failed) this.clearSource();
  }

  private handleMetadata(): void {
    if (this.pictureMissing) {
      this.handleMissingPicture();
      return;
    }
    if (this.pendingSeek !== null) {
      this.checkResumedPlace();
      this.moveTo(this.pendingSeek);
      this.pendingSeek = null;
      this.sleep.rebase();
    }
    this.resetPreload();
    this.clampLoop();
    this.changed();
  }

  /** The file can turn out shorter than it was when the place was kept */
  private checkResumedPlace(): void {
    const { resume } = this.options;
    if (this.resumedAt === null || !resume) return;
    if (resume.worthResuming(this.resumedAt, this.media.duration)) return;
    this.resumedAt = null;
    this.pendingSeek = 0;
  }

  private get volumeKey(): string {
    return `${this.media.volume}:${this.media.muted}`;
  }

  private handleVolumeChange(): void {
    if (this.volumeKey === this.lastVolume) return;
    this.lastVolume = this.volumeKey;
    this.changed();
    const { volume, muted } = this.media;
    this.options.emit('volumechange', { volume, muted });
  }

  private handleRateChange(): void {
    const { playbackRate } = this.media;
    if (playbackRate === this.lastRate || !(playbackRate > 0)) return;
    this.lastRate = playbackRate;
    this._rate = playbackRate;
    this.changed();
    this.options.emit('ratechange', { playbackRate });
  }

  private timeChanged(): void {
    this.changed();
    const { currentTime, duration } = this;
    this.options.emit('timeupdate', { currentTime, duration });
  }

  private changed(): void {
    this.options.onChange();
    const status = this.status;
    if (status === this.lastStatus) return;
    this.lastStatus = status;
    this.options.emit('statuschange', { status });
  }

  /** Flips between silent and audible */
  toggleMute(): void {
    const silent = this.muted || this.volume === 0;
    if (!silent) {
      this.muted = true;
      return;
    }
    if (this.volume === 0) this.volume = this.unmuteVolume;
    this.muted = false;
  }

  /**
   * A listener moving the volume slider, which unmutes when it goes up. The
   * slider reads 0 while muted, so any move off 0 is a raise.
   */
  adjustVolume(value: number): void {
    this.applyVolume(value, value > (this.muted ? 0 : this.volume));
  }

  /** A listener stepping the volume, which unmutes on a step up */
  stepVolume(delta: number): void {
    this.applyVolume(this.volume + delta, delta > 0);
  }

  private applyVolume(value: number, raising: boolean): void {
    this.volume = Math.round(value * 100) / 100;
    if (raising) this.muted = false;
  }
}
