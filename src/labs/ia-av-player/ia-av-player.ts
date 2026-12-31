import { localized, msg, str } from '@lit/localize';
import {
  css,
  html,
  LitElement,
  nothing,
  unsafeCSS,
  type CSSResultGroup,
  type PropertyValues,
  type TemplateResult,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import './ia-av-player-audio-controls';
import './ia-av-player-context-menu';
import './ia-av-player-playlist';
import './ia-av-player-shortcuts';
import './ia-av-player-transcript';
import './ia-av-player-video-controls';
import { fromEndScreen } from './ia-av-player-video-controls';

import { loopTime, type AVControlsBase } from './av-controls-base';
import type { IAAVPlayerContextMenu } from './ia-av-player-context-menu';
import type { IAAVPlayerPlaylist } from './ia-av-player-playlist';
import type { IAAVPlayerShortcuts } from './ia-av-player-shortcuts';
import { AVCaptions, fetchTimedText } from './av-captions';
import type { AVCastAdapter, AVCastMedia } from './av-cast';
import { AVCasting } from './av-casting';
import { AVFullscreen } from './av-fullscreen';
import { AVMediaController, type AVMediaTarget } from './av-media-controller';
import {
  AVMediaSession,
  describeTrack,
  largestArtwork,
  type AVMediaSessionInfo,
} from './av-media-session';
import { AVPictureInPicture } from './av-picture-in-picture';
import { AV_REPEAT_MODES } from './av-play-order';
import { AVResume } from './av-resume';
import type { AVSleepSetting } from './av-sleep-timer';
import {
  DEFAULT_BACK_SECONDS,
  DEFAULT_CONTROLS_HIDE_DELAY_MS,
  DEFAULT_PLAYBACK_RATES,
  DEFAULT_RESUME_EXPIRE_DAYS,
  DEFAULT_RESUME_MAX_ITEMS,
  DEFAULT_RESUME_MAX_TRACKS,
  DEFAULT_RESUME_NEAR_END_SECONDS,
  DEFAULT_RESUME_NEAR_START_SECONDS,
  DEFAULT_RESUME_SAVE_SECONDS,
  DEFAULT_RESUME_STORAGE_KEY,
  DEFAULT_SEEK_STEP,
  DEFAULT_SLEEP_TIMER_MINUTES,
  DEFAULT_VIDEO_RATIO,
  DEFAULT_VOLUME_STEP,
  SLEEP_END_OF_TRACK,
  SLEEP_OFF,
  UNKNOWN_LENGTH,
} from './constants';
import { shareUrl as withStart } from './share-url';
import type {
  AVArtwork,
  AVCaption,
  AVEndScreenDetail,
  AVLinkCopiedDetail,
  AVListTrack,
  AVLoopRange,
  AVMediaType,
  AVPageChangeDetail,
  AVPlayerAction,
  AVPlayerEventMap,
  AVPlayerState,
  AVPlayerStatus,
  AVRepeatMode,
  AVThumbnail,
  AVTrack,
} from './models';

const NO_CAPTIONS: readonly AVCaption[] = [];
const NO_THUMBNAILS: readonly AVThumbnail[] = [];
/** The properties that change what the system's media controls show or do */
const SESSION_PROPERTIES = [
  'albumTitle',
  'artist',
  'artwork',
  'artworkUrl',
  'backSeconds',
] as const;

/**
 * An audio or video player with a playlist, built on the browser's own
 * `<audio>` and `<video>`.
 *
 * With an `itemId` it keeps each track's place in this browser's local storage.
 * On a later visit it looks as it would the first time, and picks up once
 * playback is asked for. `av-resume.ts` says what's stored.
 *
 * Its events don't bubble: `trackchange`, `trackstarted`, `trackended`,
 * `playlistended`, `statuschange`, `timeupdate`, `volumechange`,
 * `ratechange`, `playbackblocked`, `playbackerror`, `linkcopied`,
 * `playlistpagechange`, `fullscreenchange`, `pictureinpicturechange`,
 * `captionchange`, `qualitychange`, `endscreenchange`, `transcripttoggle`,
 * `externaltrackselect`, `castchange`, `shufflechange`, `repeatchange`,
 * `sleeptimerchange` and `loopchange`.
 * Each event's `detail` is listed in `AVPlayerEventMap`.
 *
 * @slot endscreen - For a video: what to offer once the playlist has ended, or
 * when its button is pressed
 * @slot external - In external mode, the host's own player, shown where the
 * controls are
 */
@customElement('ia-av-player')
@localized()
export class IAAVPlayer extends LitElement {
  /** Whether to try once to start playing as soon as there are tracks */
  @property({ type: Boolean }) autoplay = false;

  /** For tracks with no `album` of their own */
  @property({ type: String, attribute: 'album-title' }) albumTitle?: string;

  /** The artist or creator, for tracks with no `artist` of their own */
  @property({ type: String }) artist?: string;

  /**
   * One picture at several sizes, for tracks with no `artwork` or `posterUrl`.
   * Comes before `artworkUrl`.
   */
  @property({ attribute: false }) artwork?: AVArtwork[];

  @property({ type: String, attribute: 'artwork-url' }) artworkUrl?: string;

  /** The player's accessible name. Defaults to "Audio player" or "Video player". */
  @property({ type: String }) label?: string;

  /**
   * The page's link, which the right-click menu copies. Defaults to the
   * current address. Update it on `trackchange` if the link names the track.
   */
  @property({ type: String, attribute: 'share-url' }) shareUrl?: string;

  /** How far the back button moves, in seconds */
  @property({ type: Number, attribute: 'back-seconds' })
  backSeconds = DEFAULT_BACK_SECONDS;

  /** How far the Left and Right keys move, in seconds */
  @property({ type: Number, attribute: 'seek-step' })
  seekStep = DEFAULT_SEEK_STEP;

  /** How far the Up and Down keys move the volume, from 0 to 1 */
  @property({ type: Number, attribute: 'volume-step' })
  volumeStep = DEFAULT_VOLUME_STEP;

  /** The speeds offered in the settings menu */
  @property({ attribute: false }) playbackRates = DEFAULT_PLAYBACK_RATES;

  /** How long the video controls stay while playing with no input, in ms */
  @property({ type: Number, attribute: 'controls-hide-delay' })
  controlsHideDelay = DEFAULT_CONTROLS_HIDE_DELAY_MS;

  /** The end screen's name, and its button's. Defaults to "Related videos". */
  @property({ type: String, attribute: 'end-screen-label' })
  endScreenLabel?: string;

  /** The transcript's name, and its button's. Defaults to "Transcript". */
  @property({ type: String, attribute: 'transcript-label' })
  transcriptLabel?: string;

  /**
   * Whether the transcript is open, on tracks that have a `transcriptUrl`. The
   * listener's button changes it too, with a `transcripttoggle`.
   */
  @property({ type: Boolean, attribute: 'transcript-open' })
  transcriptOpen = false;

  private _shuffle = false;

  private _repeat: AVRepeatMode = 'off';

  private _noShuffle = false;

  private _noRepeat = false;

  /**
   * Whether tracks play in a random order, each once before any repeats. The
   * listener's button changes it too. Off with `noShuffle`.
   */
  @property({ type: Boolean })
  get shuffle(): boolean {
    return this.controller.shuffle;
  }

  set shuffle(value: boolean) {
    this._shuffle = !!value;
    this.applyOrder();
  }

  /**
   * Whether the current track (`one`) or the list (`all`) plays again. The
   * listener's button changes it too. Off with `noRepeat`.
   */
  @property({ type: String })
  get repeat(): AVRepeatMode {
    return this.controller.repeat;
  }

  set repeat(value: AVRepeatMode) {
    this._repeat = AV_REPEAT_MODES.includes(value) ? value : 'off';
    this.applyOrder();
  }

  /** Takes shuffle away */
  @property({ type: Boolean, attribute: 'no-shuffle' })
  get noShuffle(): boolean {
    return this._noShuffle;
  }

  set noShuffle(value: boolean) {
    this._noShuffle = !!value;
    this.applyOrder();
  }

  /** Takes repeat away */
  @property({ type: Boolean, attribute: 'no-repeat' })
  get noRepeat(): boolean {
    return this._noRepeat;
  }

  set noRepeat(value: boolean) {
    this._noRepeat = !!value;
    this.applyOrder();
  }

  /** The times the sleep timer offers, in minutes, besides end of track */
  @property({ attribute: false }) sleepTimerMinutes =
    DEFAULT_SLEEP_TIMER_MINUTES;

  private _noSleepTimer = false;

  /** Takes the sleep timer away, and cancels one that's set */
  @property({ type: Boolean, attribute: 'no-sleep-timer' })
  get noSleepTimer(): boolean {
    return this._noSleepTimer;
  }

  set noSleepTimer(value: boolean) {
    this._noSleepTimer = !!value;
    if (this._noSleepTimer) this.controller.setSleepTimer(null);
  }

  private _noLoop = false;

  /** Takes looping a section away, and clears one that's set */
  @property({ type: Boolean, attribute: 'no-loop' })
  get noLoop(): boolean {
    return this._noLoop;
  }

  set noLoop(value: boolean) {
    this._noLoop = !!value;
    if (this._noLoop) this.controller.clearLoop();
  }

  /** The shortest section that loops, in seconds. Shorter ones are widened. */
  @property({ type: Number, attribute: 'loop-min-seconds' })
  get loopMinSeconds(): number {
    return this.controller.loopMinSeconds;
  }

  set loopMinSeconds(seconds: number) {
    this.controller.loopMinSeconds = seconds;
  }

  private _itemId?: string;

  /**
   * What the page calls the item being played, such as its identifier. Without
   * one, no places are kept. Only a hash of it is stored.
   */
  @property({ type: String, attribute: 'item-id' })
  get itemId(): string | undefined {
    return this._itemId;
  }

  set itemId(id: string | undefined) {
    if ((id || undefined) === this._itemId) return;
    this.controller.keepPlace();
    const newItem = !!this._itemId && !!id;
    this._itemId = id || undefined;
    this.controller.followPlaces(newItem);
  }

  private _noResume = false;

  /** Takes keeping places away, so nothing is read or written */
  @property({ type: Boolean, attribute: 'no-resume' })
  get noResume(): boolean {
    return this._noResume;
  }

  set noResume(value: boolean) {
    if (!!value === this._noResume) return;
    this._noResume = !!value;
    this.controller.followPlaces();
  }

  /** How many items have places kept */
  @property({ type: Number, attribute: 'resume-max-items' })
  resumeMaxItems = DEFAULT_RESUME_MAX_ITEMS;

  /** How many tracks of one item have places kept */
  @property({ type: Number, attribute: 'resume-max-tracks' })
  resumeMaxTracks = DEFAULT_RESUME_MAX_TRACKS;

  /** Days a place is kept after it was last saved */
  @property({ type: Number, attribute: 'resume-expire-days' })
  resumeExpireDays = DEFAULT_RESUME_EXPIRE_DAYS;

  /** A place this close to the start, in seconds, isn't kept */
  @property({ type: Number, attribute: 'resume-near-start-seconds' })
  resumeNearStartSeconds = DEFAULT_RESUME_NEAR_START_SECONDS;

  /** A place this close to the end, in seconds, isn't kept */
  @property({ type: Number, attribute: 'resume-near-end-seconds' })
  resumeNearEndSeconds = DEFAULT_RESUME_NEAR_END_SECONDS;

  /** The least time between saves of a place while playing, in seconds */
  @property({ type: Number, attribute: 'resume-save-seconds' })
  resumeSaveSeconds = DEFAULT_RESUME_SAVE_SECONDS;

  /** The `localStorage` key for the places */
  @property({ type: String, attribute: 'resume-storage-key' })
  resumeStorageKey = DEFAULT_RESUME_STORAGE_KEY;

  private _externalTracks: AVListTrack[] | null = null;

  /**
   * Turns on external mode while it isn't `null`, even when empty: the host
   * plays through its own embed, and the playlist lists these and reports each
   * choice with `externaltrackselect`. This player stays paused, and keeps its
   * own tracks and position for when the mode is turned off.
   */
  @property({ attribute: false })
  get externalTracks(): AVListTrack[] | null {
    return this._externalTracks;
  }

  set externalTracks(tracks: AVListTrack[] | null) {
    const was = this.external;
    this._externalTracks = tracks ?? null;
    if (was === this.external) return;
    if (this.external) this.enterExternal();
    else this.syncEndScreen();
  }

  /** The highlighted row in external mode, which only the host moves */
  @property({ type: String, attribute: 'external-track-id' })
  externalTrackId?: string;

  /** Set while focus has to be found a place after the controls go */
  private refocusRows = false;

  @query('ia-av-player-playlist')
  private playlist?: IAAVPlayerPlaylist | null;

  @query('ia-av-player-audio-controls, ia-av-player-video-controls')
  private controls?: AVControlsBase | null;

  /** Whether the `endscreen` slot has anything in it */
  @state() private endScreenFilled = false;

  /** Set by the end screen's button, until the video moves on */
  @state() private endScreenOpened = false;

  /** What the last `endscreenchange` said */
  private endScreenReported = false;

  /**
   * Loads a caption or transcript file's text. Replace it to send credentials,
   * say. Rejects when the file can't be had.
   */
  @property({ attribute: false }) loadTimedText = fetchTimedText;

  private readonly loadTranscript = (url: string) => this.loadTimedText(url);

  /**
   * Casts through the host's own sender, which the cast button uses where the
   * browser has no AirPlay. The player loads no cast script of its own.
   */
  @property({ attribute: false }) castAdapter?: AVCastAdapter;

  @state() private announcement = '';

  @state() private captionText = '';

  @query('ia-av-player-context-menu')
  private contextMenu?: IAAVPlayerContextMenu;

  @query('ia-av-player-shortcuts')
  private shortcuts?: IAAVPlayerShortcuts;

  private autoplayTried = false;

  @query('.stage') private stage?: HTMLElement | null;

  /** Both exist before the first render, so `play()` works at any time */
  private readonly audio = Object.assign(document.createElement('audio'), {
    preload: 'none',
  });

  private readonly video = Object.assign(document.createElement('video'), {
    preload: 'none',
    playsInline: true,
  });

  private _mediaType: AVMediaType = 'audio';

  /** Takes the listeners off the element in use */
  private mediaListeners?: AbortController;

  private readonly fullscreenControl = new AVFullscreen({
    video: this.video,
    stage: () => this.stage,
    play: () => this.play(),
    onChange: active => {
      this.requestUpdate();
      this.emit('fullscreenchange', { active });
    },
  });

  private readonly pipControl = new AVPictureInPicture(this.video, active => {
    this.requestUpdate();
    this.emit('pictureinpicturechange', { active });
  });

  private readonly captions = new AVCaptions({
    video: this.video,
    track: () => (this.mediaType === 'video' ? this.currentTrack : undefined),
    load: url => this.loadTimedText(url),
    onText: text => {
      this.captionText = text;
    },
    onChange: caption => {
      this.requestUpdate();
      this.emit('captionchange', { caption });
    },
    onFail: () => {
      this.announcement = msg("Captions couldn't be loaded.");
    },
  });

  private readonly resume = new AVResume(() => ({
    itemId: this.itemId,
    off: this.noResume,
    maxItems: this.resumeMaxItems,
    maxTracks: this.resumeMaxTracks,
    expireDays: this.resumeExpireDays,
    nearStartSeconds: this.resumeNearStartSeconds,
    nearEndSeconds: this.resumeNearEndSeconds,
    saveSeconds: this.resumeSaveSeconds,
    storageKey: this.resumeStorageKey,
  }));

  /** Takes the page's and storage's listeners off */
  private pageListeners?: AbortController;

  private readonly controller = new AVMediaController(this.audio, {
    emit: (type, detail) => this.handleControllerEvent(type, detail),
    onChange: () => {
      this.captions.sync();
      this.syncEndScreen();
      this.requestUpdate();
    },
    onMove: () => {
      this.endScreenOpened = false;
    },
    // The OS can show the old position until it's told the new one.
    onSeek: () => this.updatePosition(),
    // A device that can't change speed plays at its normal one.
    playingSpeed: () => (this.casts.speedAvailable ? this.playbackRate : 1),
    // A cast device's reports are too far apart and late to loop by.
    canLoop: () => !this.casts.remoteControlled,
    resume: this.resume,
    itemId: () => this.itemId,
    startLinked: () => new URLSearchParams(location.search).has('start'),
    onResume: seconds => {
      const at = loopTime(seconds);
      this.announcement = msg(str`Picking up at ${at}`);
    },
  });

  private readonly casts = new AVCasting({
    adapter: () => this.castAdapter,
    media: () => this.localMedia,
    describe: url => this.castMedia(url),
    onStart: remote => {
      if (this.pictureInPicture) void this.pipControl.toggle();
      this.moveTo(remote);
    },
    onStop: () => {
      this.controller.pause();
      this.moveTo(this.localMedia);
    },
    onActive: (active, deviceName) => {
      this.announceCast(active, deviceName);
      this.requestUpdate();
      this.emit('castchange', { active, deviceName });
    },
    onUpdate: () => this.requestUpdate(),
    onFail: () => {
      this.announcement = msg("Couldn't connect to the device.");
    },
  });

  private readonly mediaSession = new AVMediaSession({
    play: () => this.play(),
    pause: () => this.pause(),
    seekTo: seconds => this.seekTo(seconds),
    seekBy: seconds => this.seekBy(seconds),
    previous: () => this.previous(),
    next: () => this.next(),
  });

  private readonly actions: Record<
    AVPlayerAction['type'],
    (value: number) => void
  > = {
    togglePlay: () => this.togglePlay(),
    toggleMute: () => this.controller.toggleMute(),
    next: () => this.next(),
    previous: () => this.previous(),
    seekBy: value => this.seekBy(value),
    seekTo: value => this.seekTo(value),
    scrubTo: value => {
      this.seekTo(value);
      this.play();
    },
    seekToPercent: value => {
      if (this.duration) this.seekTo((this.duration * value) / 100);
    },
    setVolume: value => this.controller.adjustVolume(value),
    changeVolume: value => this.controller.stepVolume(value),
    setRate: value => {
      this.playbackRate = value;
    },
    toggleFullscreen: () => void this.toggleFullscreen(),
    togglePictureInPicture: () => void this.togglePictureInPicture(),
    toggleCaptions: () => this.captions.toggle(),
    toggleEndScreen: () => this.toggleEndScreen(),
    toggleCast: () => this.casts.toggle(),
    setCaption: value => this.selectCaption(value),
    setQuality: value => this.selectQuality(value),
    setShuffle: value => this.chooseShuffle(!!value),
    setRepeat: value => this.chooseRepeat(AV_REPEAT_MODES[value]),
    setSleepTimer: value => this.chooseSleepTimer(value),
    markLoopStart: () => this.markLoopStart(),
    markLoopEnd: () => this.markLoopEnd(),
    clearLoop: () => this.clearLoop(),
    setResume: value => this.chooseResume(!!value),
    clearResumeHistory: () => {
      this.clearResumeHistory();
      this.announcement = msg('Saved places cleared');
    },
  };

  constructor() {
    super();
    for (const media of [this.audio, this.video]) {
      media.setAttribute('x-webkit-airplay', 'allow');
    }
    this.attachMedia(this.audio);
    // The stage takes the video's shape once that's known.
    for (const type of ['loadedmetadata', 'resize', 'emptied']) {
      this.video.addEventListener(type, () => this.requestUpdate());
    }
  }

  private applyOrder(): void {
    this.controller.shuffle = this._shuffle && !this._noShuffle;
    this.controller.repeat = this._noRepeat ? 'off' : this._repeat;
  }

  private chooseShuffle(shuffle: boolean): void {
    this.shuffle = shuffle;
    this.announcement = shuffle ? msg('Shuffle on') : msg('Shuffle off');
  }

  private chooseRepeat(repeat: AVRepeatMode): void {
    this.repeat = repeat;
    this.announcement = {
      off: msg('Repeat off'),
      all: msg('Repeating all tracks'),
      one: msg('Repeating this track'),
    }[repeat];
  }

  private chooseSleepTimer(value: number): void {
    if (value === SLEEP_END_OF_TRACK) this.setSleepTimer('track');
    else this.setSleepTimer(value === SLEEP_OFF ? null : value);
  }

  private chooseResume(enabled: boolean): void {
    this.setResumeEnabled(enabled);
    this.announcement = enabled
      ? msg('Remembering your place')
      : msg('No longer remembering your place. Saved places cleared.');
  }

  /**
   * Whether places are being kept. The listener's choice, which is remembered
   * in this browser.
   */
  get resumeEnabled(): boolean {
    return this.resume.enabled;
  }

  /**
   * Sets the listener's choice. Turning it off removes every saved place. Does
   * nothing with `noResume`.
   */
  setResumeEnabled(enabled: boolean): void {
    if (this.noResume) return;
    this.resume.setEnabled(enabled);
    if (enabled) this.controller.keepPlace();
    this.requestUpdate();
  }

  /** Removes every saved place, for all items */
  clearResumeHistory(): void {
    this.resume.clear();
    this.requestUpdate();
  }

  /** What both control sets are told about keeping places */
  private get resumeControls() {
    const available = this.tracks.length > 0 && this.resume.available;
    return {
      resumeAvailable: available,
      resumeEnabled: available && this.resume.enabled,
    };
  }

  /** Saves the place as the page is left, and follows other tabs' choices */
  private followPage(): void {
    this.pageListeners?.abort();
    this.pageListeners = new AbortController();
    const { signal } = this.pageListeners;
    const keep = () => this.controller.keepPlace();
    window.addEventListener('pagehide', keep, { signal });
    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.visibilityState === 'hidden') keep();
      },
      { signal },
    );
    window.addEventListener('storage', e => this.handleStorage(e), { signal });
  }

  private handleStorage({ key, newValue }: StorageEvent): void {
    // A `null` key means the whole of storage was cleared.
    if (key !== null && !key.startsWith(this.resumeStorageKey)) return;
    if (key === null || (key === this.resumeStorageKey && newValue === null)) {
      this.resume.hold();
    }
    this.requestUpdate();
  }

  /** What the sleep timer is set to, `null` when it's off */
  get sleepTimer(): AVSleepSetting | null {
    return this.controller.sleepTimer;
  }

  /** Seconds of listening until the sleep timer stops playback, if known */
  get sleepTimerRemaining(): number | null {
    return this.controller.sleepTimerRemaining;
  }

  /**
   * Pauses after this many minutes of listening, or at the end of the current
   * track with `'track'`. `null` turns it off. `av-sleep-timer.ts` says what
   * counts. Does nothing with `noSleepTimer` or in external mode.
   */
  setSleepTimer(setting: AVSleepSetting | null): void {
    if (this.noSleepTimer || this.external) return;
    this.controller.setSleepTimer(setting);
  }

  /** Says so where a loop is marked that the sleep timer won't let run */
  private noteHeldLoop(): void {
    if (this.sleepTimer !== 'track' || this.loopRange?.end == null) return;
    const held = msg("The loop won't run until that sleep timer is off.");
    this.announcement = `${this.announcement}. ${held}`;
  }

  private announceSleepTimer({
    sleepTimer,
    reason,
  }: AVPlayerEventMap['sleeptimerchange']): void {
    if (reason === 'fired') {
      this.announcement = msg('Sleep timer ended. Playback paused.');
    } else if (sleepTimer === null) {
      this.announcement = msg('Sleep timer off');
    } else if (sleepTimer === 'track') {
      this.announcement = msg('Sleep timer set for the end of the track');
    } else if (sleepTimer === 1) {
      this.announcement = msg('Sleep timer set for 1 minute');
    } else {
      this.announcement = msg(str`Sleep timer set for ${sleepTimer} minutes`);
    }
    if (reason === 'set') this.noteHeldLoop();
  }

  /**
   * The section being looped, in seconds, `null` when no point is marked.
   * `end` is `null` until the second one is. `av-loop.ts` says how it behaves.
   */
  get loopRange(): AVLoopRange | null {
    return this.controller.loopRange;
  }

  /**
   * Loops the current track between these times in seconds, in either order.
   * A change of track clears it, and it waits while casting through a
   * `castAdapter`. Does nothing with `noLoop` or in external mode.
   */
  setLoop(start: number, end: number): void {
    if (this.noLoop || this.external) return;
    this.controller.setLoop(start, end);
  }

  /** Marks the current time as the loop's start */
  markLoopStart(): void {
    if (this.noLoop || this.external) return;
    this.controller.markLoopStart();
  }

  /** Marks the current time as the loop's end */
  markLoopEnd(): void {
    if (this.noLoop || this.external) return;
    this.controller.markLoopEnd();
  }

  clearLoop(): void {
    this.controller.clearLoop();
  }

  private announceLoop({ loop, reason }: AVPlayerEventMap['loopchange']): void {
    // Leaving the track is news enough.
    if (reason === 'trackchange') return;
    if (!loop) {
      this.announcement = msg('Loop cleared');
    } else if (loop.end === null) {
      const from = loopTime(loop.start);
      this.announcement = msg(str`Loop start set at ${from}`);
    } else {
      const from = loopTime(loop.start);
      const to = loopTime(loop.end);
      this.announcement = msg(str`Looping ${from} to ${to}`);
      this.noteHeldLoop();
    }
  }

  /** What both control sets are told about looping */
  private get loopControls() {
    const offered = !this.noLoop && this.tracks.length > 0;
    return {
      loopAvailable: offered && !this.casts.remoteControlled,
      loopRange: this.loopRange,
    };
  }

  /** What both control sets are told about shuffle and repeat */
  private get orderControls() {
    return {
      shuffle: this.shuffle,
      shuffleAvailable: !this.noShuffle && this.tracks.length > 1,
      repeat: this.repeat,
      repeatAvailable: !this.noRepeat && this.tracks.length > 0,
    };
  }

  /** The element in use when nothing is being cast through the adapter */
  private get localMedia(): HTMLMediaElement {
    return this.mediaType === 'video' ? this.video : this.audio;
  }

  /** Takes playback to or from a cast device, leaving each one's volume */
  private moveTo(media: AVMediaTarget): void {
    this.attachMedia(media);
    this.controller.setMedia(media, { keepVolume: true });
  }

  /** What a cast device is told about the file it's given */
  private castMedia(url: string): AVCastMedia {
    const { title, artist, album, artwork } = this.trackDescription;
    return {
      url: new URL(url, location.href).href,
      mimetype:
        this.currentTrack?.sources.find(source => source.url === url)
          ?.mimetype ?? '',
      title,
      artist,
      album,
      imageUrl: largestArtwork(artwork)?.src,
      startTime: this.currentTime,
    };
  }

  private announceCast(active: boolean, device?: string): void {
    if (active) {
      this.announcement = device
        ? msg(str`Connected to ${device}.`)
        : msg('Connected to another device.');
      if (this.loopRange && this.casts.remoteControlled) {
        const paused = msg("The loop won't run while playing there.");
        this.announcement = `${this.announcement} ${paused}`;
      }
    } else {
      this.announcement = device
        ? msg(str`Stopped playing on ${device}.`)
        : msg('Stopped playing on another device.');
    }
  }

  /** Whether it's playing on another device */
  get casting(): boolean {
    return this.casts.active;
  }

  /** Follows the element in use for the system's media controls */
  private attachMedia(media: AVMediaTarget): void {
    this.mediaListeners?.abort();
    this.mediaListeners = new AbortController();
    const { signal } = this.mediaListeners;
    // The browser's own media keys can start an element that's been left.
    media.addEventListener(
      'play',
      () => {
        if (this.external) this.pause();
      },
      { signal },
    );
    media.addEventListener(
      'playing',
      () => {
        if (!this.external) this.mediaSession.claim(this.sessionInfo);
      },
      { signal },
    );
    // `seeking` covers seeks made from outside the player.
    for (const type of [
      'playing',
      'durationchange',
      'seeking',
      'seeked',
      'ratechange',
    ]) {
      media.addEventListener(type, () => this.updatePosition(), { signal });
    }
  }

  /** Whether this is an audio or a video player. Defaults to audio. */
  @property({ type: String, attribute: 'media-type' })
  get mediaType(): AVMediaType {
    return this._mediaType;
  }

  set mediaType(value: AVMediaType) {
    const type = value === 'video' ? 'video' : 'audio';
    if (type === this._mediaType) return;
    this.leaveScreenModes();
    this.casts.cancel();
    this._mediaType = type;
    // A video stage gets a new slot, which says what's in it.
    this.endScreenFilled = false;
    this.endScreenOpened = false;
    this.attachMedia(this.localMedia);
    this.controller.setMedia(this.localMedia);
    if (this.isConnected) this.casts.watch();
  }

  get fullscreen(): boolean {
    return this.fullscreenControl.active;
  }

  get pictureInPicture(): boolean {
    return this.pipControl.active;
  }

  /** Enters or leaves fullscreen, for a video. Never rejects. */
  toggleFullscreen(): Promise<void> {
    if (this.mediaType !== 'video' || this.external) return Promise.resolve();
    return this.fullscreenControl.toggle();
  }

  /** Enters or leaves picture in picture, for a video. Never rejects. */
  togglePictureInPicture(): Promise<void> {
    if (this.mediaType !== 'video' || this.external) return Promise.resolve();
    if (this.casts.remoteControlled) return Promise.resolve();
    return this.pipControl.toggle();
  }

  private leaveScreenModes(): void {
    this.fullscreenControl.leave();
    if (this.pictureInPicture) void this.pipControl.toggle();
  }

  private get external(): boolean {
    return !!this._externalTracks;
  }

  /** Stops our own playback and puts away everything that goes with it */
  private enterExternal(): void {
    // Looked for before anything closes or hides, which can drop focus.
    this.refocusRows = !!(
      this.shadowRoot?.activeElement ?? this.querySelector(':focus')
    );
    this.announcement = '';
    this.endScreenOpened = false;
    this.transcriptOpen = false;
    this.casts.stop();
    // It couldn't pause what the host plays.
    this.controller.setSleepTimer(null);
    this.pause();
    this.mediaSession.release();
    this.contextMenu?.close(false);
    this.shortcuts?.close();
    this.controls?.dismiss();
    this.leaveScreenModes();
  }

  /** Moves focus to the first row, unless it's still on a row */
  private async focusRows(): Promise<void> {
    const playlist = this.playlist;
    if (!playlist) return;
    await playlist.updateComplete;
    if (!playlist.shadowRoot!.activeElement) playlist.focusFirstRow();
  }

  @property({ attribute: false })
  get tracks(): AVTrack[] {
    return this.controller.tracks;
  }

  set tracks(tracks: AVTrack[]) {
    this.controller.setTracks(tracks ?? []);
    // The track's details, or whether there's a next one, may have changed.
    this.refreshMediaSession();
  }

  /** The track to start on. Falls back to the first one. */
  @property({ type: String, attribute: 'initial-track-id' })
  get initialTrackId(): string | undefined {
    return this.controller.initialTrackId;
  }

  set initialTrackId(id: string | undefined) {
    this.controller.initialTrackId = id;
  }

  /** Where the initial track starts, in seconds. Applies once. */
  @property({ type: Number, attribute: 'start-time' })
  get startTime(): number {
    return this.controller.startTime;
  }

  set startTime(seconds: number) {
    this.controller.startTime = seconds;
  }

  @property({ type: Number })
  get volume(): number {
    return this.controller.volume;
  }

  set volume(value: number) {
    this.controller.volume = value;
  }

  @property({ type: Boolean })
  get muted(): boolean {
    return this.controller.muted;
  }

  set muted(value: boolean) {
    this.controller.muted = value;
  }

  @property({ type: Number, attribute: 'playback-rate' })
  get playbackRate(): number {
    return this.controller.playbackRate;
  }

  set playbackRate(value: number) {
    this.controller.playbackRate = value;
  }

  /** The volume set when unmuting a player whose volume is 0 */
  @property({ type: Number, attribute: 'unmute-volume' })
  get unmuteVolume(): number {
    return this.controller.unmuteVolume;
  }

  set unmuteVolume(value: number) {
    this.controller.unmuteVolume = value;
  }

  get currentTime(): number {
    return this.controller.currentTime;
  }

  get duration(): number {
    return this.controller.duration;
  }

  get currentTrack(): AVTrack | undefined {
    return this.controller.currentTrack;
  }

  get currentTrackIndex(): number {
    return this.controller.currentTrackIndex;
  }

  get status(): AVPlayerStatus {
    return this.controller.status;
  }

  get paused(): boolean {
    return this.controller.paused;
  }

  /** The page's link, with `start` set to the current time if asked */
  getShareUrl({
    atCurrentTime = false,
  }: { atCurrentTime?: boolean } = {}): string {
    const base = new URL(this.shareUrl || location.href, location.href);
    return withStart(base.href, atCurrentTime ? this.currentTime : undefined);
  }

  play(): void {
    if (this.external) return;
    this.announcement = '';
    this.controller.play();
  }

  pause(): void {
    this.controller.pause();
  }

  togglePlay(): void {
    if (this.external) return;
    this.announcement = '';
    this.controller.togglePlay();
  }

  seekTo(seconds: number): void {
    this.controller.seekTo(seconds);
  }

  seekBy(seconds: number): void {
    this.controller.seekBy(seconds);
  }

  /** Switches to the track with this id, and plays it unless told not to */
  selectTrack(id: string, { play = true }: { play?: boolean } = {}): void {
    if (this.external) return;
    this.announcement = '';
    this.controller.select(
      this.tracks.findIndex(track => track.id === id),
      play,
    );
  }

  /**
   * Turns on the current track's captions at `index`, or turns them off with
   * -1. The choice carries to later tracks.
   */
  selectCaption(index: number): void {
    this.announcement = '';
    this.captions.select(index);
  }

  /**
   * Switches to the current track's source at `index`, keeping the place.
   * Later tracks start at the same height when they have it.
   */
  selectQuality(index: number): void {
    this.announcement = '';
    if (!this.controller.selectQuality(index)) return;
    const source = this.currentTrack!.sources[index];
    this.emit('qualitychange', { source });
  }

  next(): void {
    if (this.external) return;
    this.announcement = '';
    this.controller.next();
  }

  previous(): void {
    if (this.external) return;
    this.announcement = '';
    this.controller.previous();
  }

  render(): TemplateResult {
    const state = this.controller.state;
    const order = this.orderControls;
    const loop = this.loopControls;
    const resume = this.resumeControls;
    const video = this.mediaType === 'video';
    const label = video ? msg('Video player') : msg('Audio player');
    const external = this.externalTracks;
    return html`
      ${video ? nothing : this.audio}
      <section role="region" aria-label=${this.label ?? label}>
        <div class="external" ?hidden=${!external}>
          <slot name="external"></slot>
        </div>
        ${video
          ? this.stageTemplate(state, order, loop, resume)
          : this.audioControlsTemplate(state, order, loop, resume)}
        ${this.transcriptTemplate(state)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${external ?? this.tracks}
          .currentIndex=${external ? this.externalIndex : state.trackIndex}
          .unknownLength=${external ? UNKNOWN_LENGTH : ''}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${video ? nothing : this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `;
  }

  private audioControlsTemplate(
    state: AVPlayerState,
    order: IAAVPlayer['orderControls'],
    loop: IAAVPlayer['loopControls'],
    resume: IAAVPlayer['resumeControls'],
  ): TemplateResult {
    return html`<ia-av-player-audio-controls
      ?hidden=${this.external}
      exportparts="pill, menu"
      .state=${state}
      .trackCount=${this.tracks.length}
      .canGoNext=${this.controller.canGoNext}
      .shuffle=${order.shuffle}
      .shuffleAvailable=${order.shuffleAvailable}
      .repeat=${order.repeat}
      .repeatAvailable=${order.repeatAvailable}
      .sleepTimerAvailable=${!this.noSleepTimer && this.tracks.length > 0}
      .sleepTimer=${this.sleepTimer}
      .sleepTimerLeft=${this.sleepTimerRemaining}
      .sleepTimerMinutes=${this.sleepTimerMinutes}
      .loopAvailable=${loop.loopAvailable}
      .loopRange=${loop.loopRange}
      .resumeAvailable=${resume.resumeAvailable}
      .resumeEnabled=${resume.resumeEnabled}
      .waveformUrl=${this.currentTrack?.waveformUrl}
      .backSeconds=${this.backSeconds}
      .seekStep=${this.seekStep}
      .volumeStep=${this.volumeStep}
      .playbackRates=${this.playbackRates}
      .speedAvailable=${this.casts.speedAvailable}
      .castAvailable=${this.casts.offered}
      .casting=${this.casting}
      .castDevice=${this.casts.deviceName}
      .airPlay=${this.casts.kind === 'airplay'}
      @avaction=${this.handleAction}
      @contextmenu=${this.handleContextMenu}
    ></ia-av-player-audio-controls>`;
  }

  private transcriptTemplate(state: AVPlayerState): TemplateResult {
    return html`<ia-av-player-transcript
      part="transcript"
      ?hidden=${this.external}
      .url=${this.currentTrack?.transcriptUrl}
      .label=${this.transcriptLabel ?? msg('Transcript')}
      .open=${this.transcriptOpen && !this.external}
      .currentTime=${state.currentTime}
      .duration=${state.duration}
      .load=${this.loadTranscript}
      @transcripttoggle=${this.handleTranscriptToggle}
      @transcriptpick=${this.handleTranscriptPick}
      @transcripterror=${this.handleTranscriptError}
    ></ia-av-player-transcript>`;
  }

  private handleTranscriptToggle(e: CustomEvent<{ open: boolean }>): void {
    this.announcement = '';
    this.transcriptOpen = e.detail.open;
    this.emit('transcripttoggle', e.detail);
  }

  /** Audio plays from the line, and a video stays paused if it is */
  private handleTranscriptPick(e: CustomEvent<{ seconds: number }>): void {
    this.announcement = '';
    const type = this.mediaType === 'video' ? 'seekTo' : 'scrubTo';
    this.actions[type](e.detail.seconds);
  }

  private handleTranscriptError(): void {
    this.announcement = msg("The transcript couldn't be loaded.");
  }

  /** The video and everything that has to show with it in fullscreen */
  private stageTemplate(
    state: AVPlayerState,
    order: IAAVPlayer['orderControls'],
    loop: IAAVPlayer['loopControls'],
    resume: IAAVPlayer['resumeControls'],
  ): TemplateResult {
    // A cast device gets no captions, and has no picture in picture.
    const away = this.casts.remoteControlled;
    return html`<div
      class="stage"
      part="stage"
      ?hidden=${this.external}
      @fullscreenchange=${this.handleFullscreenChange}
    >
      ${this.video}
      <ia-av-player-video-controls
        exportparts="menu, endscreen"
        .state=${state}
        .trackCount=${this.tracks.length}
        .canGoNext=${this.controller.canGoNext}
        .shuffle=${order.shuffle}
        .shuffleAvailable=${order.shuffleAvailable}
        .repeat=${order.repeat}
        .repeatAvailable=${order.repeatAvailable}
        .sleepTimerAvailable=${!this.noSleepTimer && this.tracks.length > 0}
        .sleepTimer=${this.sleepTimer}
        .sleepTimerLeft=${this.sleepTimerRemaining}
        .sleepTimerMinutes=${this.sleepTimerMinutes}
        .loopAvailable=${loop.loopAvailable}
        .loopRange=${loop.loopRange}
        .resumeAvailable=${resume.resumeAvailable}
        .resumeEnabled=${resume.resumeEnabled}
        .backSeconds=${this.backSeconds}
        .seekStep=${this.seekStep}
        .volumeStep=${this.volumeStep}
        .playbackRates=${this.playbackRates}
        .controlsHideDelay=${this.controlsHideDelay}
        .fullscreenAvailable=${this.fullscreenControl.supported}
        .fullscreen=${this.fullscreen}
        .pictureInPictureAvailable=${this.pipControl.supported && !away}
        .pictureInPicture=${this.pictureInPicture}
        .captions=${(away ? undefined : this.currentTrack?.captions) ??
        NO_CAPTIONS}
        .captionIndex=${this.captions.index}
        .captionText=${away ? '' : this.captionText}
        .speedAvailable=${this.casts.speedAvailable}
        .castAvailable=${this.casts.offered}
        .casting=${this.casting}
        .castDevice=${this.casts.deviceName}
        .airPlay=${this.casts.kind === 'airplay'}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(state.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails ?? NO_THUMBNAILS}
        .pressDismissed=${(e: Event) => this.contextMenu?.dismissedBy === e}
        .hasEndScreen=${this.endScreenFilled}
        .endScreenShown=${this.endScreenShown}
        .endScreenOpened=${this.endScreenOpened}
        .endScreenLabel=${this.endScreenLabel ?? msg('Related videos')}
        @avaction=${this.handleAction}
        @contextmenu=${this.handleContextMenu}
      >
        <slot
          name="endscreen"
          slot="endscreen"
          @slotchange=${this.handleEndScreenSlot}
        ></slot>
      </ia-av-player-video-controls>
      ${this.popupsTemplate}
    </div>`;
  }

  private get externalIndex(): number {
    const list = this.externalTracks ?? [];
    return list.findIndex(track => track.id === this.externalTrackId);
  }

  private get endScreenShown(): boolean {
    if (this.mediaType !== 'video' || !this.endScreenFilled) return false;
    if (this.external) return false;
    const { status, canGoNext } = this.controller;
    if (status === 'error') return false;
    const over = status === 'ended' && !canGoNext;
    return this.endScreenOpened || over;
  }

  /** Reports the end screen coming or going */
  private syncEndScreen(): void {
    const shown = this.endScreenShown;
    if (shown === this.endScreenReported) return;
    this.endScreenReported = shown;
    let reason: AVEndScreenDetail['reason'] = 'closed';
    if (shown) reason = this.endScreenOpened ? 'button' : 'ended';
    if (reason === 'ended') this.fullscreenControl.leaveVideo();
    this.emit('endscreenchange', { shown, reason });
  }

  private toggleEndScreen(): void {
    if (!this.endScreenOpened) this.pause();
    this.endScreenOpened = !this.endScreenOpened;
    this.syncEndScreen();
  }

  private handleEndScreenSlot(e: Event): void {
    const slot = e.currentTarget as HTMLSlotElement;
    this.endScreenFilled = slot.assignedElements({ flatten: true }).length > 0;
    if (!this.endScreenFilled) this.endScreenOpened = false;
    this.syncEndScreen();
  }

  /** The quality option standing for the loaded source's height */
  private qualityIndex(sourceIndex: number): number {
    const height = this.currentTrack?.sources[sourceIndex]?.height;
    const found = this.controller.qualities.find(
      ({ source }) => source.height === height,
    );
    return found?.index ?? -1;
  }

  private get popupsTemplate(): TemplateResult {
    return html`<ia-av-player-context-menu
        part="context-menu"
        .mediaType=${this.mediaType}
        .pictureInPictureAvailable=${this.mediaType === 'video' &&
        this.pipControl.supported &&
        !this.casts.remoteControlled}
        .urlFor=${(atCurrentTime: boolean) =>
          this.getShareUrl({ atCurrentTime })}
        @linkcopied=${this.handleLinkCopied}
        @copyfailed=${this.handleCopyFailed}
        @shortcutsrequest=${this.handleShortcutsRequest}
        @pictureinpicturerequest=${() => this.togglePictureInPicture()}
      ></ia-av-player-context-menu>
      <ia-av-player-shortcuts
        .loopAvailable=${!this.noLoop}
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`;
  }

  firstUpdated(): void {
    // After a render, so limits set in the same task as the player apply.
    this.resume.prune();
  }

  updated(changed: PropertyValues): void {
    if (changed.has('castAdapter')) this.followAdapter();
    if (SESSION_PROPERTIES.some(name => changed.has(name))) {
      this.mediaSession.update(this.sessionInfo);
    }
    if (this.mediaType === 'video') this.updateStage();
    if (this.refocusRows) {
      this.refocusRows = false;
      void this.focusRows();
    }
    this.tryAutoplay();
  }

  private updateStage(): void {
    const poster = this.currentTrack?.posterUrl;
    if (!poster) this.video.removeAttribute('poster');
    else if (this.video.getAttribute('poster') !== poster) {
      this.video.poster = poster;
    }
    // Set through CSSOM, which a page's `style-src-attr` policy allows.
    this.stage?.style.setProperty(
      '--av-player-video-ratio--',
      String(this.videoRatio),
    );
  }

  /** Width over height: the video's own, else what a source says it is */
  private get videoRatio(): number {
    const { videoWidth, videoHeight } = this.video;
    if (videoWidth && videoHeight) return videoWidth / videoHeight;
    const sized = this.currentTrack?.sources.find(
      source => source.width && source.height,
    );
    return sized ? sized.width! / sized.height! : DEFAULT_VIDEO_RATIO;
  }

  private handleFullscreenChange(e: Event): void {
    // The player sends its own event of this name, with `active`.
    e.stopPropagation();
    this.fullscreenControl.sync();
  }

  private tryAutoplay(): void {
    // Left untried in external mode, for when it's turned off.
    if (this.external) return;
    if (!this.autoplay || this.autoplayTried || !this.tracks.length) return;
    this.autoplayTried = true;
    // A player that's off the page stays quiet, and its one try is spent.
    // The listener didn't ask, so nothing kept from before is loaded.
    if (this.isConnected) this.controller.play({ pickUp: false });
  }

  /** An adapter that's taken away ends its session */
  private followAdapter(): void {
    if (!this.castAdapter) this.casts.stop();
    this.casts.watch();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.casts.watch();
    this.followPage();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.contextMenu?.close(false);
    this.shortcuts?.close();
    this.leaveScreenModes();
    this.casts.cancel();
    this.pause();
    this.pageListeners?.abort();
    this.mediaSession.release();
  }

  private handleAction(e: CustomEvent<AVPlayerAction>): void {
    // Nothing from the hidden controls may move or start our own playback.
    if (this.external) return;
    this.announcement = '';
    const action = e.detail;
    this.actions[action.type]('value' in action ? action.value : 0);
  }

  /** A key on a clicked row, which the player takes */
  private handlePlayToggle(e: Event): void {
    // In external mode there's nothing of ours to play, so the row has the key.
    if (this.external) return;
    e.preventDefault();
    this.togglePlay();
  }

  private handleTrackSelect(e: CustomEvent<{ index: number }>): void {
    this.announcement = '';
    const { index } = e.detail;
    const external = this.externalTracks;
    if (external) {
      this.emit('externaltrackselect', { track: external[index], index });
      return;
    }
    this.controller.select(index);
  }

  private handleContextMenu(e: MouseEvent): void {
    this.announcement = '';
    // The end screen's links keep the browser's own menu.
    if (!fromEndScreen(e)) this.contextMenu?.handleContextMenu(e);
  }

  private handlePageChange(e: CustomEvent<AVPageChangeDetail>): void {
    this.emit('playlistpagechange', e.detail);
  }

  private handleLinkCopied(e: CustomEvent<AVLinkCopiedDetail>): void {
    this.announcement = msg('Link copied');
    this.emit('linkcopied', e.detail);
  }

  private handleCopyFailed(): void {
    this.announcement = msg("Couldn't copy the link.");
  }

  private handleShortcutsRequest(
    e: CustomEvent<{ returnTo: HTMLElement | null }>,
  ): void {
    this.shortcuts?.open(e.detail.returnTo);
  }

  private emit<K extends keyof AVPlayerEventMap>(
    type: K,
    detail: AVPlayerEventMap[K],
  ): void {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }

  private get trackDescription() {
    return describeTrack(this.currentTrack, {
      artist: this.artist,
      album: this.albumTitle,
      artwork: this.artwork,
      artworkUrl: this.artworkUrl,
    });
  }

  private get sessionInfo(): AVMediaSessionInfo {
    return {
      ...this.trackDescription,
      multiTrack: this.tracks.length > 1,
      seekSeconds: this.backSeconds,
    };
  }

  /** For a change of track, whose position may have no media event to tell it */
  private refreshMediaSession(): void {
    this.mediaSession.update(this.sessionInfo);
    this.mediaSession.clearPosition();
    this.updatePosition();
  }

  private updatePosition(): void {
    this.mediaSession.setPosition(
      this.duration,
      this.currentTime,
      // A device that can't change speed plays at its normal one.
      this.casts.speedAvailable ? this.playbackRate : 1,
    );
  }

  private handleControllerEvent<K extends keyof AVPlayerEventMap>(
    type: K,
    detail: AVPlayerEventMap[K],
  ): void {
    this.announce(type, detail);
    if (type === 'trackchange') this.refreshMediaSession();
    // A paused cast device that's seeked from its own end says only this.
    if (type === 'timeupdate' && this.paused) this.updatePosition();
    if (type === 'statuschange') {
      this.mediaSession.setPlaying(!this.paused);
    }
    this.emit(type, detail);
  }

  /** Speaks up only for what the listener didn't ask for */
  private announce<K extends keyof AVPlayerEventMap>(
    type: K,
    detail: AVPlayerEventMap[K],
  ): void {
    if (type === 'playbackerror') {
      this.announcement =
        this.mediaType === 'video'
          ? msg("This video can't be played.")
          : msg("This track can't be played.");
      return;
    }
    if (type === 'sleeptimerchange') {
      this.announceSleepTimer(detail as AVPlayerEventMap['sleeptimerchange']);
      return;
    }
    if (type === 'loopchange') {
      this.announceLoop(detail as AVPlayerEventMap['loopchange']);
      return;
    }
    if (type !== 'trackchange') return;
    const { reason, track } = detail as AVPlayerEventMap['trackchange'];
    if (reason === 'auto') {
      this.announcement = msg(str`Now playing: ${track.title}`);
    }
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        --av-player-pill-color--: var(--ia-theme-av-player-pill-color, #000);
        --av-player-icon-color--: var(
          --ia-theme-av-player-icon-color,
          rgba(255, 255, 255, 0.8)
        );
        --av-player-icon-active-color--: var(
          --ia-theme-av-player-icon-active-color,
          #fff
        );
        --av-player-played-color--: var(
          --ia-theme-av-player-played-color,
          #aaa
        );
        --av-player-progress-color--: var(
          --ia-theme-av-player-progress-color,
          #000
        );
        --av-player-buffered-color--: var(
          --ia-theme-av-player-buffered-color,
          #999
        );
        --av-player-rail-color--: var(--ia-theme-av-player-rail-color, #ccc);
        --av-player-text-color--: var(--ia-theme-av-player-text-color, #fff);
        --av-player-selected-track-color--: var(
          --ia-theme-av-player-selected-track-color,
          #00a1dd
        );
        --av-player-menu-color--: var(--ia-theme-av-player-menu-color, #262626);
        --av-player-loop-color--: var(--ia-theme-av-player-loop-color, #00a1dd);
        --av-player-focus-color--: var(
          --ia-theme-av-player-focus-color,
          #5b9dff
        );
        --av-player-video-max-height--: var(
          --ia-theme-av-player-video-max-height,
          600px
        );
        --av-player-caption-color--: var(
          --ia-theme-av-player-caption-color,
          #fff
        );
        --av-player-caption-background--: var(
          --ia-theme-av-player-caption-background,
          #000
        );

        display: block;
        position: relative;
        container-type: inline-size;
        font-family: Arial, sans-serif;
      }

      [hidden] {
        display: none;
      }

      .external {
        margin-top: 5px;
      }

      .stage {
        position: relative;
        container-type: inline-size;
        width: min(
          100%,
          calc(
            var(--av-player-video-max-height--) *
              var(--av-player-video-ratio--, ${unsafeCSS(DEFAULT_VIDEO_RATIO)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${unsafeCSS(DEFAULT_VIDEO_RATIO)}
        );
        margin: 0 auto;
        background: #000;
      }

      .stage:fullscreen {
        width: 100%;
        height: 100%;
        aspect-ratio: auto;
      }

      video,
      ia-av-player-video-controls {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }

      video {
        object-fit: contain;
      }

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player': IAAVPlayer;
  }
}
