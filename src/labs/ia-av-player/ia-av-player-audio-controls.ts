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
import { classMap } from 'lit/directives/class-map.js';
import { customElement } from '@src/utils/custom-element';

import kebabIcon from '@src/icons/ellipsis-vertical';
import nextIcon from '@src/icons/next-track';
import pauseIcon from '@src/icons/pause';
import playIcon from '@src/icons/play';
import previousIcon from '@src/icons/previous-track';
import skipBackIcon from '@src/icons/skip-back';
import skipBack10Icon from '@src/icons/skip-back-10';
import volumeFullIcon from '@src/icons/volume-full';
import volumeMuteIcon from '@src/icons/volume-mute';
import { formatDuration } from '@src/utils/format-duration';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

import '@src/elements/ia-scrubber-bar/ia-scrubber-bar';
import '@src/elements/ia-status-indicator/ia-status-indicator';
import '@src/elements/ia-waveform-progress/ia-waveform-progress';
import './ia-av-player-menu';

import { avKeyAction, type AvKeyZone } from './av-key-action';
import {
  hasPointerFocus,
  markPointerFocus,
  notePointerClick,
  swallowRelease,
} from './av-pointer-focus';
import {
  DEFAULT_BACK_SECONDS,
  DEFAULT_PLAYBACK_RATES,
  DEFAULT_SEEK_STEP,
  DEFAULT_VOLUME,
  DEFAULT_VOLUME_STEP,
  HIDE_TIME_BELOW,
  HIDE_TOTAL_BELOW,
  SCRUB_SETTLE_MS,
} from './constants';
import type { AvPlayerAction, AvPlayerState } from './models';

/** iOS ignores writes to a media element's volume. */
export function canSetVolume(): boolean {
  const probe = document.createElement('audio');
  probe.volume = 0.5;
  return probe.volume === 0.5;
}

const IDLE_STATE: AvPlayerState = {
  status: 'idle',
  wantsToPlay: false,
  trackIndex: -1,
  currentTime: 0,
  duration: 0,
  bufferedEnd: 0,
  volume: DEFAULT_VOLUME,
  muted: false,
  playbackRate: 1,
};

function keyZone(target: EventTarget | undefined): AvKeyZone {
  if (target instanceof HTMLButtonElement) {
    return hasPointerFocus(target) ? 'pill' : 'button';
  }
  if (target instanceof HTMLInputElement && target.type === 'range') {
    return target.classList.contains('volume-range') ? 'volume' : 'seek';
  }
  return 'pill';
}

const controlStyles = css`
  :host {
    /* Keeps the pill's margin inside, so the menu's offset counts from it. */
    display: flow-root;
    position: relative;
  }

  .pill {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 60px;
    margin-top: 5px;
    padding-left: 25px;
    border-radius: 30px;
    background: var(--av-player-pill-color--, #000);
    color: var(--av-player-icon-color--, rgba(255, 255, 255, 0.8));
  }

  .pill:focus {
    outline: none;
  }

  .pill:focus-visible,
  button:focus-visible,
  .volume-range:focus-visible {
    outline: 2px solid var(--av-player-focus-color--, #5b9dff);
  }

  .transport {
    display: flex;
    align-items: center;
    flex: none;
  }

  /* Some browsers ring a clicked button once any key is pressed. */
  button[data-pointer-focus]:focus-visible {
    outline: none;
  }

  button {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 35px;
    height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font-family: inherit;
    cursor: pointer;
  }

  button:hover:not([aria-disabled='true']),
  button:focus-visible,
  .pausable {
    color: var(--av-player-icon-active-color--, #fff);
  }

  button[aria-disabled='true'] {
    opacity: 0.4;
    cursor: default;
  }

  .ia-icon {
    width: 24px;
    height: 24px;
  }

  .play .ia-icon {
    width: 16px;
    height: 16px;
  }

  /* The pause bars fill under half of their viewBox. */
  .play.pausable .ia-icon {
    width: 36px;
    height: 36px;
  }

  .spinner,
  .spinner ia-status-indicator {
    display: block;
    width: 24px;
    height: 24px;
  }

  .spinner ia-status-indicator {
    --indicator-width--: 24px;
    --loading-ring-color--: var(--av-player-icon-active-color--, #fff);
  }

  .back .ia-icon {
    width: 22px;
    height: 20px;
  }

  .seconds {
    position: absolute;
    left: 6px;
    bottom: 9px;
    font-size: 10px;
  }

  .previous .ia-icon,
  .next .ia-icon {
    width: 20px;
    height: 20px;
  }

  .settings {
    width: 25px;
  }

  .settings .ia-icon {
    height: 20px;
  }

  .mute {
    width: 44px;
  }

  .mute .ia-icon {
    width: 22px;
    height: 21px;
  }

  .volume {
    display: flex;
    align-items: center;
  }

  .slider {
    width: 0;
    opacity: 0;
    overflow: hidden;
    display: flex;
    align-items: center;
    height: 44px;
  }

  .volume-open .slider {
    width: 135px;
    box-sizing: border-box;
    padding: 0 23px 0 12px;
    opacity: 1;
    overflow: visible;
  }

  .volume-open .mute::after {
    content: '';
    position: absolute;
    left: 10px;
    bottom: 0;
    width: 24px;
    height: 2px;
    background: var(--av-player-icon-active-color--, #fff);
  }

  .volume-range {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 13px;
    margin: 0;
    background: linear-gradient(currentColor, currentColor) center / 100% 3px
      no-repeat;
    color: var(--av-player-icon-active-color--, #fff);
    cursor: pointer;
  }

  .volume-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 13px;
    height: 13px;
    border: 0;
    border-radius: 50%;
    background: currentColor;
  }

  .volume-range::-moz-range-thumb {
    width: 13px;
    height: 13px;
    border: 0;
    border-radius: 50%;
    background: currentColor;
  }

  .after-volume {
    display: flex;
    align-items: center;
  }

  .volume-open .after-volume {
    width: 0;
    opacity: 0;
    overflow: hidden;
  }

  .time {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-width: 93px;
    margin-left: 5px;
    padding-right: 8px;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 12px;
    white-space: nowrap;
  }

  .elapsed {
    min-width: 42px;
    margin-right: 0;
  }

  .total {
    margin-left: auto;
    padding-right: 2px;
  }

  .error {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 13px;
    white-space: nowrap;
  }

  .retry {
    display: inline-block;
    width: auto;
    height: 30px;
    padding: 0 12px;
    border: 1px solid currentColor;
    border-radius: 15px;
    font-size: 13px;
  }
`;

const waveStyles = css`
  .wave {
    position: relative;
    flex: 1;
    min-width: 0;
    height: 60px;
    margin-right: 30px;
  }

  ia-waveform-progress {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    --ia-theme-waveform-side-margin: 0px;
    --ia-theme-waveform-fill-color: var(--av-player-played-color--, #aaa);
  }

  /*
    The scrubber draws its rail 2px above the middle and centres its thumb on
    the track, so the thumb is raised to meet the rail and both move down.
  */
  ia-scrubber-bar {
    position: absolute;
    inset: 0;
    transform: translateY(2px);
    --ia-theme-scrubber-bar-height: 60px;
    --ia-theme-scrubber-track-height: 5px;
    --ia-theme-scrubber-track-border: none;
    --ia-theme-scrubber-thumb-diameter: 9px;
    --ia-theme-scrubber-thumb-top-margin: -5px;
    --ia-theme-scrubber-track-color: var(--av-player-rail-color--, #ccc);
    --ia-theme-scrubber-track-fill-color: var(
      --av-player-progress-color--,
      #000
    );
    --ia-theme-scrubber-buffer-color: var(--av-player-buffered-color--, #999);
    --ia-theme-scrubber-focus-outline: 2px solid
      var(--av-player-focus-color--, #5b9dff);
  }
`;

const layoutStyles = css`
  ia-av-player-menu {
    position: absolute;
    z-index: 1;
    top: 60px;
    left: 59px;
    width: 322px;
    /* The caret sits under the settings button's centre. */
    --caret-x--: 162.5px;
  }

  ia-av-player-menu.single {
    left: 0;
    --caret-x--: 151.5px;
  }

  ia-av-player-menu::before {
    content: '';
    position: absolute;
    left: calc(var(--caret-x--) - 7px);
    top: -7px;
    width: 12px;
    height: 12px;
    border-top: 1px solid #aaa;
    border-left: 1px solid #aaa;
    background: var(--av-player-menu-color--, #262626);
    transform: rotate(45deg);
  }

  @container (max-width: ${unsafeCSS(HIDE_TOTAL_BELOW - 0.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${unsafeCSS(HIDE_TIME_BELOW - 0.02)}px) {
    .time {
      display: none;
    }

    ia-av-player-menu {
      left: 50px;
      width: 223px;
      --caret-x--: 171.5px;
    }

    ia-av-player-menu.single {
      left: 40px;
      --caret-x--: 111.5px;
    }
  }

  /* In the error state the message takes the waveform's room. */
  .pill.failed {
    padding-right: 25px;
  }
`;

const CLOCK = { clock: true };

/**
 * The audio controls of an `<ia-av-player>`: the pill with its buttons, time
 * and waveform scrubber. Every press is emitted as `avaction`, carrying an
 * `AvPlayerAction`.
 */
@customElement('ia-av-player-audio-controls')
@localized()
export class IAAvPlayerAudioControls extends LitElement {
  @property({ attribute: false }) state: AvPlayerState = IDLE_STATE;

  @property({ type: Number }) trackCount = 0;

  @property({ type: Boolean }) canGoNext = false;

  @property({ type: String }) waveformUrl?: string;

  @property({ type: Number }) backSeconds = DEFAULT_BACK_SECONDS;

  @property({ type: Number }) seekStep = DEFAULT_SEEK_STEP;

  @property({ type: Number }) volumeStep = DEFAULT_VOLUME_STEP;

  @property({ attribute: false }) playbackRates = DEFAULT_PLAYBACK_RATES;

  /** Whether this device lets a page set the volume */
  @property({ type: Boolean }) volumeAdjustable = canSetVolume();

  @state() private volumeOpen = false;

  @state() private menuOpen = false;

  /** Where the listener has dragged to, until the seek is made */
  @state() private scrubValue: number | null = null;

  @state() private failedWaveformUrl?: string;

  @query('.settings') private settingsButton?: HTMLButtonElement;

  @query('.pill') private pill?: HTMLElement;

  @query('.play') private playButton?: HTMLButtonElement | null;

  @query('.retry') private retryButton?: HTMLButtonElement | null;

  private scrubbing = false;

  private scrubTimer?: ReturnType<typeof setTimeout>;

  private committedScrub: number | null = null;

  /** Set while focus is on a control the next render replaces */
  private restoreFocus = false;

  /** Whether the menu was last used with a pointer */
  private menuByPointer = false;

  private readonly menuClick = {
    handleEvent: (e: MouseEvent) => (this.menuByPointer = e.detail > 0),
    capture: true,
  };

  private readonly menuKey = {
    handleEvent: () => (this.menuByPointer = false),
    capture: true,
  };

  private readonly keyListener = {
    handleEvent: (e: KeyboardEvent) => this.handleKeyDown(e),
    capture: true,
  };

  private readonly outsidePress = (e: Event): void => {
    const path = e.composedPath();
    const menu = this.shadowRoot?.querySelector('ia-av-player-menu');
    if (menu && path.includes(menu)) return;
    if (this.settingsButton && path.includes(this.settingsButton)) return;
    this.menuOpen = false;
  };

  private send(action: AvPlayerAction): void {
    this.dispatchEvent(
      new CustomEvent<AvPlayerAction>('avaction', { detail: action }),
    );
  }

  render(): TemplateResult {
    const failed = this.state.status === 'error';
    return html`
      <div
        class=${classMap({ pill: true, failed })}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${notePointerClick}
      >
        ${failed
          ? this.errorTemplate
          : [this.transportTemplate, this.waveTemplate]}
      </div>
      ${this.menuOpen ? this.menuTemplate : nothing}
    `;
  }

  private get errorTemplate(): TemplateResult {
    return html`<div class="error">
      <span>${msg("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${() => this.send({ type: 'togglePlay' })}
      >
        ${msg('Try again')}
      </button>
    </div>`;
  }

  private get transportTemplate(): TemplateResult {
    const multi = this.trackCount > 1;
    return html`<div
      class=${classMap({ transport: true, 'volume-open': this.volumeOpen })}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${multi ? this.trackButtonsTemplate : nothing}
        <button
          type="button"
          class="settings"
          aria-label=${msg('Playback settings')}
          aria-haspopup="menu"
          aria-expanded=${this.menuOpen ? 'true' : 'false'}
          @click=${this.toggleMenu}
        >
          ${iconBox(kebabIcon)}
        </button>
      </div>
      ${this.timeTemplate}
    </div>`;
  }

  private get playTemplate(): TemplateResult {
    const { wantsToPlay, status } = this.state;
    const glyph =
      status === 'loading'
        ? html`<span class="spinner" aria-hidden="true">
            <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
          </span>`
        : iconBox(wantsToPlay ? pauseIcon : playIcon);
    return html`<button
      type="button"
      class=${classMap({ play: true, pausable: wantsToPlay })}
      aria-label=${wantsToPlay ? msg('Pause') : msg('Play')}
      @click=${() => this.send({ type: 'togglePlay' })}
    >
      ${glyph}
    </button>`;
  }

  private get backTemplate(): TemplateResult {
    const seconds = this.backSeconds;
    return html`<button
      type="button"
      class="back"
      aria-label=${msg(str`Back ${seconds} seconds`)}
      @click=${() => this.send({ type: 'seekBy', value: -seconds })}
    >
      ${seconds === DEFAULT_BACK_SECONDS
        ? iconBox(skipBack10Icon)
        : html`${iconBox(skipBackIcon)}<span class="seconds">${seconds}</span>`}
    </button>`;
  }

  private get volumeTemplate(): TemplateResult {
    const { volume, muted } = this.state;
    const silent = muted || volume === 0;
    const shown = muted ? 0 : volume;
    return html`<div
      class="volume"
      @pointerenter=${this.handlePointerEnter}
      @pointerleave=${this.closeVolume}
      @focusin=${this.handleVolumeFocus}
      @focusout=${this.handleVolumeBlur}
    >
      <button
        type="button"
        class="mute"
        aria-label=${silent ? msg('Unmute') : msg('Mute')}
        @click=${() => this.send({ type: 'toggleMute' })}
      >
        ${iconBox(silent ? volumeMuteIcon : volumeFullIcon)}
      </button>
      ${this.volumeAdjustable
        ? html`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${msg('Volume')}
              aria-valuetext=${msg(str`${Math.round(shown * 100)} percent`)}
              .value=${String(shown)}
              @input=${this.handleVolumeInput}
            />
          </div>`
        : nothing}
    </div>`;
  }

  private get trackButtonsTemplate(): TemplateResult {
    return html`<button
        type="button"
        class="previous"
        aria-label=${msg('Previous track')}
        @click=${() => this.send({ type: 'previous' })}
      >
        ${iconBox(previousIcon)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${msg('Next track')}
        aria-disabled=${this.canGoNext ? 'false' : 'true'}
        @click=${this.handleNext}
      >
        ${iconBox(nextIcon)}
      </button>`;
  }

  /** `aria-disabled` rather than `disabled`, so the button keeps focus */
  private handleNext(): void {
    if (this.canGoNext) this.send({ type: 'next' });
  }

  private get shownTime(): number {
    return this.scrubValue ?? this.state.currentTime;
  }

  private get timeTemplate(): TemplateResult {
    return html`<div class="time">
      <span class="elapsed">${formatDuration(this.shownTime, CLOCK)}</span>
      <span class="total">/ ${formatDuration(this.state.duration, CLOCK)}</span>
    </div>`;
  }

  private get waveTemplate(): TemplateResult {
    const { duration } = this.state;
    const time = this.shownTime;
    const url = this.waveformUrl;
    const valueText = msg(
      str`${formatDuration(time, CLOCK)} of ${formatDuration(duration, CLOCK)}`,
    );
    return html`<div class="wave">
      ${url && url !== this.failedWaveformUrl
        ? html`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${url}
            .percentComplete=${duration ? (time / duration) * 100 : 0}
            @waveformerror=${() => (this.failedWaveformUrl = url)}
          ></ia-waveform-progress>`
        : nothing}
      <ia-scrubber-bar
        .min=${0}
        .max=${duration || 1}
        .step=${0.1}
        .value=${time}
        .buffered=${this.state.bufferedEnd}
        .valueText=${valueText}
        @valuechange=${this.handleScrub}
        @userInteractionStarted=${this.handleScrubStart}
        @userInteractionEnded=${this.handleScrubEnd}
      ></ia-scrubber-bar>
    </div>`;
  }

  private get menuTemplate(): TemplateResult {
    return html`<ia-av-player-menu
      part="menu"
      class=${classMap({ single: this.trackCount <= 1 })}
      .rates=${this.playbackRates}
      .rate=${this.state.playbackRate}
      @rateselect=${(e: CustomEvent<{ rate: number }>) => {
        this.send({ type: 'setRate', value: e.detail.rate });
        this.closeMenu();
      }}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`;
  }

  private toggleMenu(): void {
    if (this.menuOpen) this.closeMenu();
    else {
      this.menuByPointer = false;
      this.menuOpen = true;
    }
  }

  private closeMenu(): void {
    this.menuOpen = false;
    this.settingsButton?.focus();
    if (this.menuByPointer) markPointerFocus(this.settingsButton);
  }

  /** Closes the menu once focus has moved somewhere else */
  private handleMenuBlur(e: FocusEvent): void {
    const next = e.relatedTarget as Node | null;
    // WebKit doesn't focus a clicked button, so a click on the settings button
    // lands focus on the pill. Presses elsewhere are `outsidePress`'s job.
    if (!next || next === this.settingsButton || next === this.pill) return;
    const menu = e.currentTarget as HTMLElement;
    if (menu.shadowRoot?.contains(next)) return;
    this.menuOpen = false;
  }

  private handlePointerEnter(e: PointerEvent): void {
    if (e.pointerType === 'mouse' && this.volumeAdjustable) {
      this.volumeOpen = true;
    }
  }

  private closeVolume(): void {
    this.volumeOpen = false;
  }

  private handleVolumeFocus(e: FocusEvent): void {
    const target = e.target as HTMLElement;
    if (this.volumeAdjustable && target.matches(':focus-visible')) {
      this.volumeOpen = true;
    }
  }

  private handleVolumeBlur(e: FocusEvent): void {
    const group = e.currentTarget as HTMLElement;
    if (group.contains(e.relatedTarget as Node | null)) return;
    this.closeVolume();
  }

  private handleVolumeInput(e: Event): void {
    const value = Number((e.target as HTMLInputElement).value);
    this.send({ type: 'setVolume', value });
  }

  private handleScrubStart(): void {
    this.scrubbing = true;
    this.committedScrub = null;
  }

  private handleScrub(e: CustomEvent<{ value: number }>): void {
    const { value } = e.detail;
    // A release can be followed by a `change` repeating the value just sought.
    if (!this.state.duration || value === this.committedScrub) return;

    this.scrubValue = value;
    clearTimeout(this.scrubTimer);
    if (!this.scrubbing) {
      this.scrubTimer = setTimeout(() => this.commitScrub(), SCRUB_SETTLE_MS);
    }
  }

  private handleScrubEnd(): void {
    this.scrubbing = false;
    this.commitScrub();
  }

  private commitScrub(): void {
    clearTimeout(this.scrubTimer);
    const value = this.scrubValue;
    if (value === null) return;
    this.committedScrub = value;
    this.send({ type: 'scrubTo', value });
    this.scrubValue = null;
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape' && this.menuOpen) {
      e.preventDefault();
      e.stopPropagation();
      this.closeMenu();
      return;
    }
    const action = avKeyAction(e.key, keyZone(e.composedPath()[0]), {
      seek: this.seekStep,
      volume: this.volumeStep,
    });
    if (!action) return;
    e.preventDefault();
    e.stopPropagation();
    if (hasPointerFocus(e.composedPath()[0])) swallowRelease(e);
    this.send(action);
  }

  willUpdate(changed: PropertyValues): void {
    if (changed.has('state')) {
      const previous = changed.get('state') as AvPlayerState | undefined;
      // The scrub belongs to the track it was made on.
      if (previous && previous.trackIndex !== this.state.trackIndex) {
        clearTimeout(this.scrubTimer);
        this.scrubValue = null;
        this.scrubbing = false;
      }
      const wasFailed = previous?.status === 'error';
      if (previous && wasFailed !== (this.state.status === 'error')) {
        this.restoreFocus = !!this.shadowRoot?.activeElement;
      }
    }
  }

  updated(changed: PropertyValues): void {
    if (changed.has('menuOpen')) {
      this.watchOutsidePresses(this.menuOpen);
    }
    if (this.restoreFocus) {
      this.restoreFocus = false;
      (this.retryButton ?? this.playButton)?.focus();
    }
  }

  private watchOutsidePresses(watch: boolean): void {
    const method = watch ? 'addEventListener' : 'removeEventListener';
    document[method]('pointerdown', this.outsidePress, true);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.scrubTimer);
    this.watchOutsidePresses(false);
    this.menuOpen = false;
    this.volumeOpen = false;
  }

  static get styles(): CSSResultGroup {
    return [iconBoxStyles, controlStyles, waveStyles, layoutStyles];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-audio-controls': IAAvPlayerAudioControls;
  }
}
