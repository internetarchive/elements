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

import type { AvControlsBase } from './av-controls-base';
import type { IAAvPlayerContextMenu } from './ia-av-player-context-menu';
import type { IAAvPlayerPlaylist } from './ia-av-player-playlist';
import type { IAAvPlayerShortcuts } from './ia-av-player-shortcuts';
import { AvCaptions, fetchTimedText } from './av-captions';
import type { AvCastAdapter, AvCastMedia } from './av-cast';
import { AvCasting } from './av-casting';
import { AvFullscreen } from './av-fullscreen';
import {
  fetchHlsPlaylist,
  fileKey,
  playsOnOneElement,
  type AvHlsSegment,
} from './av-hls';
import { AvHlsMedia } from './av-hls-media';
import { AvMediaController, type AvMediaTarget } from './av-media-controller';
import {
  AvMediaSession,
  describeTrack,
  largestArtwork,
  type AvMediaSessionInfo,
} from './av-media-session';
import { AvPictureInPicture } from './av-picture-in-picture';
import { AvStandby } from './av-preload';
import {
  DEFAULT_BACK_SECONDS,
  DEFAULT_CONTROLS_HIDE_DELAY_MS,
  DEFAULT_HLS_MAX_TRACK_SECONDS,
  DEFAULT_PLAYBACK_RATES,
  AV_STANDBY_PRELOAD_DELAY_MS,
  DEFAULT_SEEK_STEP,
  DEFAULT_VIDEO_RATIO,
  DEFAULT_VOLUME_STEP,
  UNKNOWN_LENGTH,
} from './constants';
import { shareUrl as withStart } from './share-url';
import type {
  AvArtwork,
  AvCaption,
  AvEndScreenDetail,
  AvLinkCopiedDetail,
  AvListTrack,
  AvMediaType,
  AvPageChangeDetail,
  AvPlayerAction,
  AvPlayerEventMap,
  AvPlayerState,
  AvPlayerStatus,
  AvThumbnail,
  AvTrack,
} from './models';

const makeAudio = (): HTMLAudioElement =>
  Object.assign(document.createElement('audio'), { preload: 'none' as const });

const NO_CAPTIONS: readonly AvCaption[] = [];
const NO_THUMBNAILS: readonly AvThumbnail[] = [];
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
 * Its events don't bubble: `trackchange`, `trackstarted`, `trackended`,
 * `playlistended`, `statuschange`, `timeupdate`, `volumechange`,
 * `ratechange`, `playbackblocked`, `playbackerror`, `linkcopied`,
 * `playlistpagechange`, `fullscreenchange`, `pictureinpicturechange`,
 * `captionchange`, `qualitychange`, `endscreenchange`, `transcripttoggle`,
 * `externaltrackselect` and `castchange`.
 * Each event's `detail` is listed in `AvPlayerEventMap`.
 *
 * @slot endscreen - For a video: what to offer once the playlist has ended, or
 * when its button is pressed
 * @slot external - In external mode, the host's own player, shown where the
 * controls are
 */
@customElement('ia-av-player')
@localized()
export class IAAvPlayer extends LitElement {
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
  @property({ attribute: false }) artwork?: AvArtwork[];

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

  private _externalTracks: AvListTrack[] | null = null;

  /**
   * Turns on external mode while it isn't `null`, even when empty: the host
   * plays through its own embed, and the playlist lists these and reports each
   * choice with `externaltrackselect`. This player stays paused, and keeps its
   * own tracks and position for when the mode is turned off.
   */
  @property({ attribute: false })
  get externalTracks(): AvListTrack[] | null {
    return this._externalTracks;
  }

  set externalTracks(tracks: AvListTrack[] | null) {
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
  private playlist?: IAAvPlayerPlaylist | null;

  @query('ia-av-player-audio-controls, ia-av-player-video-controls')
  private controls?: AvControlsBase | null;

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
  @property({ attribute: false }) castAdapter?: AvCastAdapter;

  @state() private announcement = '';

  @state() private captionText = '';

  @query('ia-av-player-context-menu')
  private contextMenu?: IAAvPlayerContextMenu;

  @query('ia-av-player-shortcuts')
  private shortcuts?: IAAvPlayerShortcuts;

  private autoplayTried = false;

  @query('.stage') private stage?: HTMLElement | null;

  /**
   * How long after a track starts playing the next one starts loading in a
   * second audio element, so it can follow with no gap. Has no effect where
   * the player keeps to one element, as in Safari.
   */
  @property({ type: Number, attribute: 'standby-preload-delay-ms' })
  standbyPreloadDelayMs = AV_STANDBY_PRELOAD_DELAY_MS;

  /** Loads each track only when it's due, on the one element */
  @property({ type: Boolean, attribute: 'disable-gapless' })
  disableGapless = false;

  private _hlsUrl?: string;

  /** What the playlist at `hlsUrl` lists, once it's loaded */
  private hlsSegments: AvHlsSegment[] = [];

  /**
   * An HLS playlist of these tracks' audio files, each a segment, such as
   * `https://archive.org/embed/<identifier>?HLS=1`. Where the browser plays HLS
   * itself and has AirPlay, as Safari does, tracks follow each other with no
   * gap. Tracks are matched by file name. Unused elsewhere.
   */
  @property({ type: String, attribute: 'hls-url' })
  get hlsUrl(): string | undefined {
    return this._hlsUrl;
  }

  set hlsUrl(url: string | undefined) {
    if (url === this._hlsUrl) return;
    this._hlsUrl = url;
    this.hlsSegments = [];
    this.applyHls();
    if (url) void this.loadHls(url);
  }

  private _hlsMaxTrackSeconds = DEFAULT_HLS_MAX_TRACK_SECONDS;

  /**
   * The HLS playlist is only used when none of its tracks is longer than this,
   * in seconds, because a seek waits for everything before it in the track.
   */
  @property({ type: Number, attribute: 'hls-max-track-seconds' })
  get hlsMaxTrackSeconds(): number {
    return this._hlsMaxTrackSeconds;
  }

  set hlsMaxTrackSeconds(seconds: number) {
    this._hlsMaxTrackSeconds = seconds;
    this.applyHls();
  }

  /** Both exist before the first render, so `play()` works at any time */
  private readonly firstAudio = makeAudio();

  /**
   * Whether the browser has to keep to one audio element, where a change of
   * element would drop AirPlay
   */
  private readonly oneElement = playsOnOneElement(this.firstAudio);

  /**
   * The audio elements, in page order. There's a second one, to load ahead in,
   * unless the browser keeps to the first.
   */
  private readonly audioElements = this.oneElement
    ? [this.firstAudio]
    : [this.firstAudio, makeAudio()];

  private readonly standby = this.oneElement
    ? undefined
    : new AvStandby(this.firstAudio, this.audioElements[1]);

  /** The audio element in use */
  private get audio(): HTMLAudioElement {
    return this.standby?.current ?? this.firstAudio;
  }

  /** Plays the HLS stream on the one element, where that's how it's done */
  private readonly hls = this.oneElement
    ? new AvHlsMedia(this.firstAudio, { lengthOf: key => this.lengthOf(key) })
    : undefined;

  private readonly video = Object.assign(document.createElement('video'), {
    preload: 'none',
    playsInline: true,
  });

  private _mediaType: AvMediaType = 'audio';

  /** Takes the listeners off the element in use */
  private mediaListeners?: AbortController;

  private readonly fullscreenControl = new AvFullscreen({
    video: this.video,
    stage: () => this.stage,
    play: () => this.play(),
    onChange: active => {
      this.requestUpdate();
      this.emit('fullscreenchange', { active });
    },
  });

  private readonly pipControl = new AvPictureInPicture(this.video, active => {
    this.requestUpdate();
    this.emit('pictureinpicturechange', { active });
  });

  private readonly captions = new AvCaptions({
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

  private readonly controller = new AvMediaController(this.hls ?? this.audio, {
    emit: (type, detail) => this.handleControllerEvent(type, detail),
    onChange: () => {
      this.captions.sync();
      this.syncEndScreen();
      this.syncStandby();
      this.requestUpdate();
    },
    takeStandby: url => this.takeStandby(url),
    onSwap: (_, refused) => this.handleSwap(refused),
    onPlayRequest: () => this.standby?.unlock(),
    onMove: () => {
      this.endScreenOpened = false;
    },
    // The OS can show the old position until it's told the new one.
    onSeek: () => this.updatePosition(),
  });

  private readonly casts = new AvCasting({
    adapter: () => this.castAdapter,
    media: () => this.localMedia,
    describe: url => this.castMedia(url),
    onStart: remote => {
      if (this.pictureInPicture) void this.pipControl.toggle();
      this.moveTo(remote);
    },
    onStop: () => {
      this.controller.pause();
      this.moveTo(this.localTarget);
    },
    onActive: (active, deviceName) => {
      this.announceCast(active, deviceName);
      this.syncStandby();
      this.requestUpdate();
      this.emit('castchange', { active, deviceName });
    },
    onUpdate: () => {
      this.syncStandby();
      this.requestUpdate();
    },
    onFail: () => {
      this.announcement = msg("Couldn't connect to the device.");
    },
  });

  private readonly mediaSession = new AvMediaSession({
    play: () => this.play(),
    pause: () => this.pause(),
    seekTo: seconds => this.seekTo(seconds),
    seekBy: seconds => this.seekBy(seconds),
    previous: () => this.previous(),
    next: () => this.next(),
  });

  private readonly actions: Record<
    AvPlayerAction['type'],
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
  };

  constructor() {
    super();
    for (const media of [...this.audioElements, this.video]) {
      media.setAttribute('x-webkit-airplay', 'allow');
    }
    // Only the element in use may sound, whatever asks the other to play.
    for (const media of this.audioElements) {
      media.addEventListener('play', () => {
        if (media !== this.audio) media.pause();
      });
    }
    this.attachMedia(this.localTarget);
    // The stage takes the video's shape once that's known.
    for (const type of ['loadedmetadata', 'resize', 'emptied']) {
      this.video.addEventListener(type, () => this.requestUpdate());
    }
  }

  /** The element in use when nothing is being cast through the adapter */
  private get localMedia(): HTMLMediaElement {
    return this.mediaType === 'video' ? this.video : this.audio;
  }

  /** What the controller drives when nothing is cast through the adapter */
  private get localTarget(): AvMediaTarget {
    if (this.mediaType === 'video') return this.video;
    return this.hls ?? this.audio;
  }

  /** A track's length, for the HLS stream's boundaries */
  private lengthOf(key: string): number | undefined {
    return this.tracks.find(track =>
      track.sources.some(source => fileKey(source.url) === key),
    )?.duration;
  }

  private async loadHls(url: string): Promise<void> {
    if (!this.hls) return;
    try {
      const segments = await fetchHlsPlaylist(url);
      if (url !== this._hlsUrl) return;
      this.hlsSegments = segments;
      this.applyHls();
    } catch {
      // Tracks play from their own files.
    }
  }

  /** Gives the stream to the element, if its tracks are short enough */
  private applyHls(): void {
    if (!this.hls) return;
    const segments = this.hlsSegments;
    const usable =
      segments.length > 0 &&
      segments.every(({ seconds }) => seconds <= this.hlsMaxTrackSeconds);
    this.hls.setPlaylist(usable ? this._hlsUrl! : '', usable ? segments : []);
    if (usable && this.mediaType === 'audio' && !this.casts.active) {
      this.controller.refreshSource();
    }
  }

  /** Whether the standby element may be loaded and changed to */
  private get gapless(): boolean {
    return (
      !this.disableGapless &&
      this.mediaType === 'audio' &&
      !this.external &&
      !this.casts.holdsElement
    );
  }

  /** Names the next track to the standby, or has it let go */
  private syncStandby(): void {
    // The controller reports changes while it's still being made.
    if (!this.standby || !this.controller) return;
    this.standby.delayMs = this.standbyPreloadDelayMs;
    if (this.gapless) this.standby.preloadNext(this.controller.upcomingUrl);
    else this.standby.release();
  }

  private takeStandby(url: string): HTMLAudioElement | undefined {
    return this.gapless ? this.standby?.swap(url) : undefined;
  }

  /** The controller has changed audio elements */
  private handleSwap(refused: boolean): void {
    if (refused) this.standby?.swapBack();
    else this.standby?.settle();
    this.attachMedia(this.audio);
    this.casts.watch();
  }

  /** Takes playback to or from a cast device, leaving each one's volume */
  private moveTo(media: AvMediaTarget): void {
    this.attachMedia(media);
    this.controller.setMedia(media, { keepVolume: true });
  }

  /** What a cast device is told about the file it's given */
  private castMedia(url: string): AvCastMedia {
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
  private attachMedia(media: AvMediaTarget): void {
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
  get mediaType(): AvMediaType {
    return this._mediaType;
  }

  set mediaType(value: AvMediaType) {
    const type = value === 'video' ? 'video' : 'audio';
    if (type === this._mediaType) return;
    this.leaveScreenModes();
    this.casts.cancel();
    this._mediaType = type;
    // A video stage gets a new slot, which says what's in it.
    this.endScreenFilled = false;
    this.endScreenOpened = false;
    this.standby?.release();
    this.attachMedia(this.localTarget);
    this.controller.setMedia(this.localTarget);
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
  get tracks(): AvTrack[] {
    return this.controller.tracks;
  }

  set tracks(tracks: AvTrack[]) {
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

  get currentTrack(): AvTrack | undefined {
    return this.controller.currentTrack;
  }

  get currentTrackIndex(): number {
    return this.controller.currentTrackIndex;
  }

  get status(): AvPlayerStatus {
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
    const video = this.mediaType === 'video';
    const label = video ? msg('Video player') : msg('Audio player');
    const external = this.externalTracks;
    return html`
      ${video ? nothing : this.audioElements}
      <section role="region" aria-label=${this.label ?? label}>
        <div class="external" ?hidden=${!external}>
          <slot name="external"></slot>
        </div>
        ${video ? this.stageTemplate(state) : this.audioControlsTemplate(state)}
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

  private audioControlsTemplate(state: AvPlayerState): TemplateResult {
    return html`<ia-av-player-audio-controls
      ?hidden=${this.external}
      exportparts="pill, menu"
      .state=${state}
      .trackCount=${this.tracks.length}
      .canGoNext=${state.trackIndex < this.tracks.length - 1}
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

  private transcriptTemplate(state: AvPlayerState): TemplateResult {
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
  private stageTemplate(state: AvPlayerState): TemplateResult {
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
        .canGoNext=${state.trackIndex < this.tracks.length - 1}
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
    const { status, currentTrackIndex } = this.controller;
    if (status === 'error') return false;
    const over =
      status === 'ended' && currentTrackIndex === this.tracks.length - 1;
    return this.endScreenOpened || over;
  }

  /** Reports the end screen coming or going */
  private syncEndScreen(): void {
    const shown = this.endScreenShown;
    if (shown === this.endScreenReported) return;
    this.endScreenReported = shown;
    let reason: AvEndScreenDetail['reason'] = 'closed';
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
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`;
  }

  updated(changed: PropertyValues): void {
    if (changed.has('castAdapter')) this.followAdapter();
    if (changed.has('disableGapless') || changed.has('externalTracks')) {
      this.syncStandby();
    }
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
    if (this.isConnected) this.play();
  }

  /** An adapter that's taken away ends its session */
  private followAdapter(): void {
    if (!this.castAdapter) this.casts.stop();
    this.casts.watch();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.casts.watch();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.contextMenu?.close(false);
    this.shortcuts?.close();
    this.leaveScreenModes();
    this.casts.cancel();
    this.pause();
    this.standby?.release();
    this.mediaSession.release();
  }

  private handleAction(e: CustomEvent<AvPlayerAction>): void {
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

  private handlePageChange(e: CustomEvent<AvPageChangeDetail>): void {
    this.emit('playlistpagechange', e.detail);
  }

  private handleLinkCopied(e: CustomEvent<AvLinkCopiedDetail>): void {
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

  private emit<K extends keyof AvPlayerEventMap>(
    type: K,
    detail: AvPlayerEventMap[K],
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

  private get sessionInfo(): AvMediaSessionInfo {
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

  private handleControllerEvent<K extends keyof AvPlayerEventMap>(
    type: K,
    detail: AvPlayerEventMap[K],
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
  private announce<K extends keyof AvPlayerEventMap>(
    type: K,
    detail: AvPlayerEventMap[K],
  ): void {
    if (type === 'playbackerror') {
      this.announcement =
        this.mediaType === 'video'
          ? msg("This video can't be played.")
          : msg("This track can't be played.");
      return;
    }
    if (type !== 'trackchange') return;
    const { reason, track } = detail as AvPlayerEventMap['trackchange'];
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
    'ia-av-player': IAAvPlayer;
  }
}
