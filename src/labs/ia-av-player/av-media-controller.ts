import { fileKey } from './av-hls';
import type { AvHlsMedia } from './av-hls-media';
import {
  DEFAULT_UNMUTE_VOLUME,
  DEFAULT_VOLUME,
  SAME_SEEK_WITHIN,
} from './constants';
import type {
  AvEmit,
  AvPlayerState,
  AvPlayerStatus,
  AvQuality,
  AvSource,
  AvTrack,
  AvTrackChangeReason,
} from './models';

/** What the controller uses of a media element, so a cast session can be one */
export type AvMediaTarget = EventTarget &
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
  /** Only a video element has one; a cast session doesn't */
  Partial<Pick<HTMLVideoElement, 'videoWidth'>>;

const OGG_VIDEO = 'video/ogg';
/**
 * What to ask about an Ogg video that names no codec: a browser answers "maybe"
 * to the bare type even when it can't decode Theora.
 */
const THEORA_VIDEO = `${OGG_VIDEO}; codecs="theora"`;

const isOggVideo = (source: AvSource): boolean =>
  source.mimetype.startsWith(OGG_VIDEO);

const clamp = (value: number, max: number): number =>
  Math.min(Math.max(value, 0), max);

const sourceKey = (track: AvTrack): string =>
  JSON.stringify(track.sources.map(source => source.url));

const sameTrack = (a: AvTrack, b: AvTrack | undefined): boolean =>
  !!b && a.id === b.id && sourceKey(a) === sourceKey(b);

export interface AvMediaControllerOptions {
  emit: AvEmit;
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
  /**
   * An element that already has `url` loading, to carry on with on a change of
   * track, in place of loading it on the one in use.
   */
  takeStandby?: (url: string) => HTMLMediaElement | undefined;
  /**
   * Called when the controller has changed elements itself: to the standby, or
   * back from it with `refused` set, when it wasn't allowed to play.
   */
  onSwap?: (media: HTMLMediaElement, refused: boolean) => void;
  /** Called on a press that may be a listener's gesture */
  onPlayRequest?: () => void;
}

/**
 * Drives one media element through a playlist and keeps the single state the
 * player renders from. It sets `src` on the element directly, and calls
 * `play()` synchronously so a user gesture carries through to the browser.
 */
export class AvMediaController {
  /** The volume set when unmuting at volume 0 */
  unmuteVolume = DEFAULT_UNMUTE_VOLUME;

  private media: AvMediaTarget;

  /** Takes the listeners off the element */
  private listeners = new AbortController();

  private readonly options: AvMediaControllerOptions;

  private _tracks: AvTrack[] = [];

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

  /** The position last asked of the element, to tell its own seeks apart */
  private requestedTime = 0;

  private _initialTrackId?: string;

  private _startTime = 0;

  /** Set once the listener has been somewhere, so `startTime` stays spent */
  private startSpent = false;

  private _rate = 1;

  private lastStatus: AvPlayerStatus = 'idle';

  private lastVolume = '';

  private lastRate = 1;

  constructor(media: AvMediaTarget, options: AvMediaControllerOptions) {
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
      durationchange: () => this.changed(),
      progress: () => this.changed(),
      timeupdate: () => this.timeChanged(),
      seeking: () => this.handleSeeking(),
      seeked: () => this.timeChanged(),
      volumechange: () => this.handleVolumeChange(),
      ratechange: () => this.handleRateChange(),
    };
    const { signal } = this.listeners;
    for (const [type, handler] of Object.entries(handlers)) {
      this.media.addEventListener(type, handler, { signal });
    }
    this.media.addEventListener(
      'trackmoved',
      e => this.follow((e as CustomEvent<{ key: string }>).detail.key),
      { signal },
    );
  }

  /** The media has gone to another track's part of its stream by itself */
  private follow(key: string): void {
    const has = (source: AvSource) => fileKey(source.url) === key;
    const index = this._tracks.findIndex(track => track.sources.some(has));
    if (index < 0 || index === this.index) return;
    this.index = index;
    this.sourceIndex = this._tracks[index].sources.findIndex(has);
    (this.media as AvHlsMedia).adopt(
      this._tracks[index].sources[this.sourceIndex].url,
    );
    this.failedSources.clear();
    this.finished = false;
    this.announcedStart = false;
    this.options.onMove?.();
    const track = this._tracks[index];
    this.options.emit('trackchange', { track, index, reason: 'user' });
    this.changed();
  }

  /**
   * Moves playback to another media element, keeping the track, position,
   * speed and whether it's meant to be playing. The volume moves too, unless
   * `keepVolume` leaves the new element's own.
   */
  setMedia(
    media: AvMediaTarget,
    { keepVolume = false }: { keepVolume?: boolean } = {},
  ): void {
    const old = this.media;
    if (media === old) return;
    const position = this.currentTime;
    this.listeners.abort();
    old.pause();
    this.resetPreload();
    this.clearSource();

    this.attach(media, keepVolume ? undefined : old);
    this.rolling = false;
    // What failed on the old element gets a fresh try on the new one.
    this.failed = false;
    if (this.index >= 0) this.moveSource(position);
    this.changed();
  }

  /** Listens to a new element, giving it the speed and maybe a volume */
  private attach(media: AvMediaTarget, volumeFrom?: AvMediaTarget): void {
    this.media = media;
    this.listeners = new AbortController();
    if (volumeFrom) {
      media.volume = volumeFrom.volume;
      media.muted = volumeFrom.muted;
    }
    this.lastVolume = this.volumeKey;
    this.applyRate();
    this.listen();
  }

  /** Changes to another element without touching what it has loaded */
  private adopt(media: AvMediaTarget): void {
    const old = this.media;
    this.listeners.abort();
    old.pause();
    this.clearSource();
    this.attach(media, old);
  }

  /** Loads the current source again, for an element that hasn't started */
  refreshSource(): void {
    if (this.sourceIndex < 0 || this.status !== 'idle') return;
    const position = this.pendingSeek;
    this.setSource();
    this.pendingSeek = position;
  }

  /** The next track's file, if playback will roll into it by itself */
  get upcomingUrl(): string | undefined {
    const next = this._tracks[this.index + 1];
    if (this.index < 0 || !next || next.autoplay === false) return undefined;
    return next.sources[this.startingSource(next)]?.url;
  }

  /** Loads the current track on the element, from `position` */
  private moveSource(position: number): void {
    this.failedSources.clear();
    this.sourceIndex = this.startingSource();
    if (this.sourceIndex >= 0) this.setSource();
    this.pendingSeek = position || null;
    if (this.wantsToPlay) this.startPlayback();
  }

  get tracks(): AvTrack[] {
    return this._tracks;
  }

  get currentTrack(): AvTrack | undefined {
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

  get status(): AvPlayerStatus {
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

  /** Whether a track is loaded that the listener hasn't done anything with */
  private get untouched(): boolean {
    return this.index >= 0 && !this.wantsToPlay && !this.startSpent;
  }

  private get initialIndex(): number {
    const found = this._tracks.findIndex(t => t.id === this._initialTrackId);
    return Math.max(found, 0);
  }

  get state(): AvPlayerState {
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

  setTracks(tracks: AvTrack[]): void {
    const previous = this._tracks;
    const current = this.currentTrack;
    this._tracks = tracks;

    const unchanged =
      tracks.length === previous.length &&
      tracks.every((track, i) => sameTrack(track, previous[i]));
    if (!unchanged) {
      const kept = tracks.findIndex(t => t.id === current?.id);
      if (current && kept >= 0 && sameTrack(current, tracks[kept])) {
        this.index = kept;
      } else {
        this.replaceCurrent();
      }
    }
    this.changed();
  }

  /** Loads a track after the list it came from has been swapped out */
  private replaceCurrent(): void {
    if (!this._tracks.length) {
      this.unload();
      return;
    }
    this.load(this.initialIndex, 'initial');
    if (this.wantsToPlay) this.startPlayback();
  }

  private unload(): void {
    if (this.index < 0) return;
    this.index = -1;
    this.sourceIndex = -1;
    this.pendingSeek = null;
    this.rolling = false;
    this.failed = false;
    this.finished = false;
    this.clearSource();
  }

  play(): void {
    this.options.onPlayRequest?.();
    this.commands += 1;
    this.wantsToPlay = true;
    this.options.onMove?.();
    if (this.index < 0) {
      // Safari only lets an element play later if a user gesture has touched
      // it, so load the empty element while this call may be inside one.
      this.media.load();
      this.changed();
      return;
    }
    if (this.failed) this.reload();
    if (this.finished) this.restart();
    this.startPlayback();
    this.changed();
  }

  pause(): void {
    this.commands += 1;
    this.wantsToPlay = false;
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
    this.commands += 1;
    this.finished = false;
    this.startSpent = true;
    this.options.onMove?.();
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
    if (!this._tracks[index]) return;
    this.startSpent = true;
    this.commands += 1;
    if (index === this.index) {
      // A track that has just ended still wants to play, but needs a restart.
      if (play && (!this.wantsToPlay || this.media.ended)) this.play();
      return;
    }
    if (play) this.options.onPlayRequest?.();
    this.wantsToPlay = play;
    if (!play) this.media.pause();
    const onRefused = this.load(index, 'user');
    if (play) this.startPlayback(onRefused);
    this.changed();
  }

  next(): void {
    this.select(this.index + 1);
  }

  previous(): void {
    if (this.index > 0) {
      this.select(this.index - 1);
      return;
    }
    this.seekTo(0);
    this.play();
  }

  private playable(source: AvSource): boolean {
    const bareOgg =
      source.mimetype === OGG_VIDEO && this.media instanceof HTMLVideoElement;
    const type = bareOgg ? THEORA_VIDEO : source.mimetype;
    return this.media.canPlayType(type) !== '';
  }

  /**
   * The first source that can be played and hasn't failed, else -1. Only the
   * current track has failures to skip.
   */
  private firstPlayable(track = this.currentTrack): number {
    const current = track === this.currentTrack;
    return (track?.sources ?? []).findIndex(
      (source, i) =>
        !(current && this.failedSources.has(i)) && this.playable(source),
    );
  }

  /** The source at the listener's height if there is one, else the first */
  private startingSource(track = this.currentTrack): number {
    const height = this.preferredHeight;
    const preferred = height
      ? (track?.sources.findIndex(
          source => source.height === height && this.playable(source),
        ) ?? -1)
      : -1;
    return preferred >= 0 ? preferred : this.firstPlayable(track);
  }

  /**
   * The current track's playable heights, one source each, lowest first. Ogg
   * video is listed only when there's nothing else.
   */
  get qualities(): AvQuality[] {
    const usable = (this.currentTrack?.sources ?? [])
      .map((source, index) => ({ source, index }))
      .filter(
        ({ source, index }) =>
          !this.failedSources.has(index) && this.playable(source),
      );
    const onlyOgg = usable.every(({ source }) => isOggVideo(source));
    const heights = new Map<number, AvQuality>();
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

  /**
   * Returns what to try if the element it changed to isn't allowed to play,
   * when it changed to the standby.
   */
  private load(
    index: number,
    reason: AvTrackChangeReason,
  ): (() => void) | undefined {
    this.index = index;
    this.failed = false;
    this.finished = false;
    this.rolling = false;
    this.announcedStart = false;
    this.pendingSeek =
      reason === 'initial' && !this.startSpent ? this._startTime || null : null;
    this.resetPreload();
    this.failedSources.clear();
    this.sourceIndex = this.startingSource();
    const onRefused = this.changeSource(reason);
    this.options.onMove?.();
    const track = this._tracks[index];
    this.options.emit('trackchange', { track, index, reason });
    return onRefused;
  }

  private changeSource(reason: AvTrackChangeReason): (() => void) | undefined {
    const url = this.currentTrack!.sources[this.sourceIndex]?.url;
    if (!url) {
      this.clearSource();
      return undefined;
    }
    const old = this.media;
    const standby =
      reason === 'initial' ? undefined : this.options.takeStandby?.(url);
    if (standby) {
      this.adopt(standby);
      this.options.onSwap?.(standby, false);
    } else if (reason === 'auto' && this.holds(url)) {
      // The same file again, which the element already has.
      this.media.currentTime = 0;
    } else {
      this.setSource();
    }
    // What can be heard at once goes on counting as playing.
    this.rolling =
      (!!standby || (reason === 'auto' && !this.media.paused)) &&
      this.media.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
    if (!standby) return undefined;
    const { commands } = this;
    return () => {
      if (this.media === standby && commands === this.commands) {
        this.returnTo(old);
      }
    };
  }

  /** Whether the element already has `url` as its source */
  private holds(url: string): boolean {
    const resolve = (address: string) =>
      new URL(address, document.baseURI).href;
    return !!this.media.src && resolve(this.media.src) === resolve(url);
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

  /** `onRefused` is tried first when the browser won't let the element play */
  private startPlayback(onRefused?: () => void): void {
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
      if (onRefused) {
        onRefused();
        return;
      }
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
    this.wantsToPlay = true;
    this.options.onMove?.();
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
    this.options.onMove?.();
    this.changed();
  }

  private handlePlaying(): void {
    this.rolling = true;
    this.hasPlayed = true;
    this.startSpent = true;
    this.finished = false;
    this.changed();
    const track = this.currentTrack;
    if (this.announcedStart || !track) return;
    this.announcedStart = true;
    this.options.emit('trackstarted', { track, index: this.index });
  }

  /** A pause from outside the player, such as the OS or unplugged headphones */
  private handlePause(): void {
    if (this.media.ended || !this.media.paused) return;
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
    const { commands } = this;
    this.options.emit('trackended', { track, index });
    // A listener that chose what happens next has the last word.
    if (commands !== this.commands || this.currentTrack?.id !== track.id) {
      this.settleAfterEnd();
      return;
    }

    const next = this._tracks[index + 1];
    if (next && next.autoplay !== false) {
      this.startPlayback(this.load(index + 1, 'auto'));
      this.changed();
      return;
    }
    this.finished = true;
    this.wantsToPlay = false;
    this.rolling = false;
    this.changed();
    if (!next) this.options.emit('playlistended', undefined);
  }

  /**
   * The standby wasn't allowed to play, so the element the listener started
   * takes the track instead.
   */
  private returnTo(element: AvMediaTarget): void {
    this.adopt(element);
    this.options.onSwap?.(element as HTMLMediaElement, true);
    this.rolling = false;
    this.setSource();
    this.startPlayback();
    this.changed();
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
      this.moveTo(this.pendingSeek);
      this.pendingSeek = null;
    }
    this.resetPreload();
    this.changed();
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
