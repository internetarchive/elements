import { localized, msg, str } from '@lit/localize';
import {
  css,
  html,
  LitElement,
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

import type { IAAvPlayerContextMenu } from './ia-av-player-context-menu';
import type { IAAvPlayerShortcuts } from './ia-av-player-shortcuts';
import { AvMediaController } from './av-media-controller';
import { AvMediaSession, type AvMediaSessionInfo } from './av-media-session';
import {
  DEFAULT_BACK_SECONDS,
  DEFAULT_PLAYBACK_RATES,
  DEFAULT_SEEK_STEP,
  DEFAULT_VOLUME_STEP,
} from './constants';
import { shareUrl as withStart } from './share-url';
import type {
  AvLinkCopiedDetail,
  AvPageChangeDetail,
  AvPlayerAction,
  AvPlayerEventMap,
  AvPlayerStatus,
  AvTrack,
} from './models';

/**
 * An audio player with a playlist, built on the browser's own `<audio>`.
 *
 * Its events don't bubble: `trackchange`, `trackstarted`, `trackended`,
 * `playlistended`, `statuschange`, `timeupdate`, `volumechange`,
 * `ratechange`, `playbackblocked`, `playbackerror`, `linkcopied` and
 * `playlistpagechange`. Each event's `detail` is listed in `AvPlayerEventMap`.
 */
@customElement('ia-av-player')
@localized()
export class IAAvPlayer extends LitElement {
  /** Whether to try once to start playing as soon as there are tracks */
  @property({ type: Boolean }) autoplay = false;

  @property({ type: String, attribute: 'album-title' }) albumTitle?: string;

  @property({ type: String, attribute: 'artwork-url' }) artworkUrl?: string;

  /** The player's accessible name. Defaults to "Audio player". */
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

  @state() private announcement = '';

  @query('ia-av-player-context-menu')
  private contextMenu?: IAAvPlayerContextMenu;

  @query('ia-av-player-shortcuts')
  private shortcuts?: IAAvPlayerShortcuts;

  private autoplayTried = false;

  /** Exists before the first render, so `play()` works at any time */
  private readonly media = Object.assign(document.createElement('audio'), {
    preload: 'none',
  });

  private readonly controller = new AvMediaController(this.media, {
    emit: (type, detail) => this.handleControllerEvent(type, detail),
    onChange: () => this.requestUpdate(),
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
  };

  constructor() {
    super();
    this.media.addEventListener('playing', () =>
      this.mediaSession.claim(this.sessionInfo),
    );
    for (const type of ['playing', 'durationchange', 'seeked', 'ratechange']) {
      this.media.addEventListener(type, () => this.updatePosition());
    }
  }

  @property({ attribute: false })
  get tracks(): AvTrack[] {
    return this.controller.tracks;
  }

  set tracks(tracks: AvTrack[]) {
    this.controller.setTracks(tracks ?? []);
    // The titles, or whether there's a next track, may have changed.
    this.mediaSession.update(this.sessionInfo);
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
    this.announcement = '';
    this.controller.play();
  }

  pause(): void {
    this.controller.pause();
  }

  togglePlay(): void {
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
    this.announcement = '';
    this.controller.select(
      this.tracks.findIndex(track => track.id === id),
      play,
    );
  }

  next(): void {
    this.announcement = '';
    this.controller.next();
  }

  previous(): void {
    this.announcement = '';
    this.controller.previous();
  }

  render(): TemplateResult {
    const state = this.controller.state;
    return html`
      ${this.media}
      <section role="region" aria-label=${this.label ?? msg('Audio player')}>
        <ia-av-player-audio-controls
          exportparts="pill, menu"
          .state=${state}
          .trackCount=${this.tracks.length}
          .canGoNext=${state.trackIndex < this.tracks.length - 1}
          .waveformUrl=${this.currentTrack?.waveformUrl}
          .backSeconds=${this.backSeconds}
          .seekStep=${this.seekStep}
          .volumeStep=${this.volumeStep}
          .playbackRates=${this.playbackRates}
          @avaction=${this.handleAction}
          @contextmenu=${this.handleContextMenu}
        ></ia-av-player-audio-controls>
        <ia-av-player-playlist
          part="playlist"
          .tracks=${this.tracks}
          .currentIndex=${state.trackIndex}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      <ia-av-player-context-menu
        part="context-menu"
        .urlFor=${(atCurrentTime: boolean) =>
          this.getShareUrl({ atCurrentTime })}
        @linkcopied=${this.handleLinkCopied}
        @copyfailed=${this.handleCopyFailed}
        @shortcutsrequest=${this.handleShortcutsRequest}
      ></ia-av-player-context-menu>
      <ia-av-player-shortcuts></ia-av-player-shortcuts>
      <div class="sr-only" role="status">${this.announcement}</div>
    `;
  }

  updated(changed: PropertyValues): void {
    if (changed.has('albumTitle') || changed.has('artworkUrl')) {
      this.mediaSession.update(this.sessionInfo);
    }
    this.tryAutoplay();
  }

  private tryAutoplay(): void {
    if (!this.autoplay || this.autoplayTried || !this.tracks.length) return;
    this.autoplayTried = true;
    // A player that's off the page stays quiet, and its one try is spent.
    if (this.isConnected) this.play();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.contextMenu?.close(false);
    this.shortcuts?.close();
    this.pause();
    this.mediaSession.release();
  }

  private handleAction(e: CustomEvent<AvPlayerAction>): void {
    this.announcement = '';
    const action = e.detail;
    this.actions[action.type]('value' in action ? action.value : 0);
  }

  /** A key on a clicked row, which the player takes */
  private handlePlayToggle(e: Event): void {
    e.preventDefault();
    this.togglePlay();
  }

  private handleTrackSelect(e: CustomEvent<{ index: number }>): void {
    this.announcement = '';
    this.controller.select(e.detail.index);
  }

  private handleContextMenu(e: MouseEvent): void {
    this.announcement = '';
    this.contextMenu?.handleContextMenu(e);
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

  private get sessionInfo(): AvMediaSessionInfo {
    const track = this.currentTrack;
    return {
      title: track?.title ?? '',
      artist: track?.artist,
      album: this.albumTitle,
      artworkUrl: this.artworkUrl,
      multiTrack: this.tracks.length > 1,
      seekSeconds: this.backSeconds,
    };
  }

  private updatePosition(): void {
    this.mediaSession.setPosition(
      this.duration,
      this.currentTime,
      this.playbackRate,
    );
  }

  private handleControllerEvent<K extends keyof AvPlayerEventMap>(
    type: K,
    detail: AvPlayerEventMap[K],
  ): void {
    this.announce(type, detail);
    if (type === 'trackchange') this.mediaSession.update(this.sessionInfo);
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
      this.announcement = msg("This track can't be played.");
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

        display: block;
        position: relative;
        container-type: inline-size;
        font-family: Arial, sans-serif;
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
