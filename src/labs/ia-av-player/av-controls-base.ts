import { msg, str } from '@lit/localize';
import {
  html,
  LitElement,
  nothing,
  type PropertyValues,
  type SVGTemplateResult,
  type TemplateResult,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

import airPlayIcon from '@src/icons/airplay-screen';
import castIcon from '@src/icons/cast-screen';
import kebabIcon from '@src/icons/ellipsis-vertical';
import nextIcon from '@src/icons/next-track';
import pauseIcon from '@src/icons/pause';
import playIcon from '@src/icons/play';
import previousIcon from '@src/icons/previous-track';
import speedIcon from '@src/icons/playback-speed';
import skipBackIcon from '@src/icons/skip-back';
import skipBack10Icon from '@src/icons/skip-back-10';
import volumeFullIcon from '@src/icons/volume-full';
import volumeMuteIcon from '@src/icons/volume-mute';
import { formatDuration } from '@src/utils/format-duration';
import { iconBox } from '@src/utils/icon-box';

import '@src/elements/ia-scrubber-bar/ia-scrubber-bar';
import '@src/elements/ia-status-indicator/ia-status-indicator';
import './ia-av-player-menu';

import type { AvMenuSection, AvOptionSelectDetail } from './ia-av-player-menu';
import { avKeyAction, type AvKeyZone } from './av-key-action';
import {
  hasPointerFocus,
  markPointerFocus,
  swallowRelease,
} from './av-pointer-focus';
import {
  DEFAULT_BACK_SECONDS,
  DEFAULT_PLAYBACK_RATES,
  DEFAULT_SEEK_STEP,
  DEFAULT_VOLUME,
  DEFAULT_VOLUME_STEP,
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
  sourceIndex: -1,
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

export const CLOCK = { clock: true };

/**
 * What the player's control sets share: the buttons, volume, settings menu,
 * scrubbing and keys. Every press is emitted as `avaction`, carrying an
 * `AvPlayerAction`.
 */
export abstract class AvControlsBase extends LitElement {
  @property({ attribute: false }) state: AvPlayerState = IDLE_STATE;

  @property({ type: Number }) trackCount = 0;

  @property({ type: Boolean }) canGoNext = false;

  @property({ type: Number }) backSeconds = DEFAULT_BACK_SECONDS;

  @property({ type: Number }) seekStep = DEFAULT_SEEK_STEP;

  @property({ type: Number }) volumeStep = DEFAULT_VOLUME_STEP;

  @property({ attribute: false }) playbackRates = DEFAULT_PLAYBACK_RATES;

  /** Whether whatever is playing can change speed */
  @property({ type: Boolean }) speedAvailable = true;

  /** Whether there's a device to play on */
  @property({ type: Boolean }) castAvailable = false;

  @property({ type: Boolean }) casting = false;

  /** The name of the device being cast to, where it's known */
  @property({ type: String }) castDevice?: string;

  /** Whether the cast button opens AirPlay */
  @property({ type: Boolean }) airPlay = false;

  /** Whether this device lets a page set the volume */
  @property({ type: Boolean }) volumeAdjustable = canSetVolume();

  @state() protected volumeOpen = false;

  @state() protected menuOpen = false;

  /** The section the menu opens on, its first one if unset */
  @state() protected menuSection?: string;

  /** The button that opened the menu, which gets focus back */
  private menuOpener?: HTMLElement | null;

  /** Where the listener has dragged to, until the seek is made */
  @state() protected scrubValue: number | null = null;

  @query('.settings') protected settingsButton?: HTMLButtonElement;

  @query('.play') protected playButton?: HTMLButtonElement | null;

  @query('.retry') protected retryButton?: HTMLButtonElement | null;

  protected scrubbing = false;

  protected scrubTimer?: ReturnType<typeof setTimeout>;

  protected committedScrub: number | null = null;

  /** Set while focus is on a control the next render replaces */
  protected restoreFocus = false;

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

  protected readonly keyListener = {
    handleEvent: (e: KeyboardEvent) => this.handleKeyDown(e),
    capture: true,
  };

  /** The press that last closed the menu */
  protected dismissedBy?: Event;

  protected readonly outsidePress = (e: Event): void => {
    const path = e.composedPath();
    const menu = this.shadowRoot?.querySelector('ia-av-player-menu');
    if (menu && path.includes(menu)) return;
    if (this.menuButtons.some(button => path.includes(button))) return;
    this.dismissedBy = e;
    this.menuOpen = false;
  };

  protected send(action: AvPlayerAction): void {
    this.dispatchEvent(
      new CustomEvent<AvPlayerAction>('avaction', { detail: action }),
    );
  }

  /** What releasing a scrub asks for */
  protected abstract scrubAction: 'scrubTo' | 'seekTo';

  /** The focusable box around the controls, which takes their key presses */
  protected abstract get keyRoot(): HTMLElement | null | undefined;

  protected get menuClass(): string {
    return '';
  }

  protected get settingsIcon(): SVGTemplateResult {
    return kebabIcon;
  }

  protected get playGlyph(): TemplateResult {
    const { wantsToPlay, status } = this.state;
    return status === 'loading'
      ? html`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`
      : iconBox(wantsToPlay ? pauseIcon : playIcon);
  }

  protected get playTemplate(): TemplateResult {
    const { wantsToPlay } = this.state;
    return html`<button
      type="button"
      class=${classMap({ play: true, pausable: wantsToPlay })}
      aria-label=${wantsToPlay ? msg('Pause') : msg('Play')}
      @click=${() => this.send({ type: 'togglePlay' })}
    >
      ${this.playGlyph}
    </button>`;
  }

  protected get backTemplate(): TemplateResult {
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

  protected get volumeTemplate(): TemplateResult {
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

  protected get trackButtonsTemplate(): TemplateResult {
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

  protected get shownTime(): number {
    return this.scrubValue ?? this.state.currentTime;
  }

  protected get timeTemplate(): TemplateResult {
    return html`<div class="time">
      <span class="elapsed">${formatDuration(this.shownTime, CLOCK)}</span>
      <span class="total">/ ${formatDuration(this.state.duration, CLOCK)}</span>
    </div>`;
  }

  protected get scrubberTemplate(): TemplateResult {
    const { duration, bufferedEnd } = this.state;
    const time = this.shownTime;
    const valueText = msg(
      str`${formatDuration(time, CLOCK)} of ${formatDuration(duration, CLOCK)}`,
    );
    return html`<ia-scrubber-bar
      .min=${0}
      .max=${duration || 1}
      .step=${0.1}
      .value=${time}
      .buffered=${bufferedEnd}
      .valueText=${valueText}
      @valuechange=${this.handleScrub}
      @userInteractionStarted=${this.handleScrubStart}
      @userInteractionEnded=${this.handleScrubEnd}
    ></ia-scrubber-bar>`;
  }

  protected get castTemplate(): TemplateResult | typeof nothing {
    if (!this.castAvailable) return nothing;
    const device = this.castDevice;
    return html`<button
      type="button"
      class="cast"
      aria-label=${this.casting && device
        ? msg(str`Stop playing on ${device}`)
        : msg('Play on another device')}
      aria-pressed=${this.casting ? 'true' : 'false'}
      @click=${() => this.send({ type: 'toggleCast' })}
    >
      ${iconBox(this.airPlay ? airPlayIcon : castIcon)}
    </button>`;
  }

  /** Nothing, where the menu would be empty */
  protected get settingsTemplate(): TemplateResult | typeof nothing {
    if (!this.menuSections.length) return nothing;
    return html`<button
      type="button"
      class="settings"
      aria-label=${msg('Playback settings')}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen ? 'true' : 'false'}
      @click=${this.toggleMenu}
    >
      ${iconBox(this.settingsIcon)}
    </button>`;
  }

  /** The buttons that open the menu */
  protected get menuButtons(): HTMLElement[] {
    return this.settingsButton ? [this.settingsButton] : [];
  }

  protected get menuSections(): AvMenuSection[] {
    if (!this.speedAvailable) return [];
    return [
      {
        id: 'speed',
        label: msg('Playback speed'),
        icon: speedIcon,
        options: this.playbackRates.map(rate => ({
          value: rate,
          label: `${rate}x`,
        })),
        selected: this.state.playbackRate,
      },
    ];
  }

  /** What choosing an option in a section of the menu asks for */
  protected optionAction(
    detail: AvOptionSelectDetail,
  ): AvPlayerAction | undefined {
    if (detail.section !== 'speed') return undefined;
    return { type: 'setRate', value: detail.value };
  }

  protected get menuTemplate(): TemplateResult {
    return html`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${(e: CustomEvent<AvOptionSelectDetail>) => {
        const action = this.optionAction(e.detail);
        if (action) this.send(action);
        this.closeMenu();
      }}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`;
  }

  /** Puts away the menu, the volume slider and any scrub, leaving focus be */
  dismiss(): void {
    this.menuOpen = false;
    this.volumeOpen = false;
    clearTimeout(this.scrubTimer);
    this.scrubValue = null;
    this.scrubbing = false;
  }

  protected toggleMenu(): void {
    if (this.menuOpen) this.closeMenu();
    else this.openMenu(this.settingsButton);
  }

  protected openMenu(opener?: HTMLElement | null, section?: string): void {
    this.menuByPointer = false;
    this.menuOpener = opener;
    this.menuSection = section;
    this.menuOpen = true;
  }

  protected closeMenu(): void {
    this.menuOpen = false;
    const opener = this.menuOpener;
    const next = opener?.isConnected ? opener : this.settingsButton;
    next?.focus();
    if (this.menuByPointer) markPointerFocus(next);
  }

  /** Closes the menu once focus has moved somewhere else */
  private handleMenuBlur(e: FocusEvent): void {
    const next = e.relatedTarget as Node | null;
    // WebKit doesn't focus a clicked button, so a click on a menu button lands
    // focus on the pill. Presses elsewhere are `outsidePress`'s job.
    if (!next || next === this.keyRoot) return;
    if (this.menuButtons.includes(next as HTMLElement)) return;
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

  protected handleScrubStart(): void {
    this.scrubbing = true;
    this.committedScrub = null;
  }

  protected handleScrub(e: CustomEvent<{ value: number }>): void {
    const { value } = e.detail;
    // A release can be followed by a `change` repeating the value just sought.
    if (!this.state.duration || value === this.committedScrub) return;

    this.scrubValue = value;
    clearTimeout(this.scrubTimer);
    if (!this.scrubbing) {
      this.scrubTimer = setTimeout(() => this.commitScrub(), SCRUB_SETTLE_MS);
    }
  }

  protected handleScrubEnd(): void {
    this.scrubbing = false;
    this.commitScrub();
  }

  private commitScrub(): void {
    clearTimeout(this.scrubTimer);
    const value = this.scrubValue;
    if (value === null) return;
    this.committedScrub = value;
    this.send({ type: this.scrubAction, value });
    this.scrubValue = null;
  }

  protected handleKeyDown(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape' && this.menuOpen) {
      e.preventDefault();
      e.stopPropagation();
      this.closeMenu();
      return;
    }
    const action = this.keyAction(e.key, keyZone(e.composedPath()[0]));
    if (!action) return;
    e.preventDefault();
    e.stopPropagation();
    if (hasPointerFocus(e.composedPath()[0])) swallowRelease(e);
    this.send(action);
  }

  protected keyAction(key: string, zone: AvKeyZone): AvPlayerAction | null {
    return avKeyAction(key, zone, {
      seek: this.seekStep,
      volume: this.volumeStep,
    });
  }

  willUpdate(changed: PropertyValues): void {
    // What the menu offers depends on where it's playing.
    if (changed.has('casting')) this.menuOpen = false;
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
}
