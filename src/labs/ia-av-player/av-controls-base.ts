import { msg, str } from '@lit/localize';
import {
  css,
  html,
  LitElement,
  nothing,
  type PropertyValues,
  type SVGTemplateResult,
  type TemplateResult,
  unsafeCSS,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

import airPlayIcon from '@src/icons/airplay-screen';
import castIcon from '@src/icons/cast-screen';
import kebabIcon from '@src/icons/ellipsis-vertical';
import loopIcon from '@src/icons/loop-section';
import nextIcon from '@src/icons/next-track';
import pauseIcon from '@src/icons/pause';
import playIcon from '@src/icons/play';
import resumeIcon from '@src/icons/resume-place';
import previousIcon from '@src/icons/previous-track';
import repeatIcon from '@src/icons/repeat';
import repeatOneIcon from '@src/icons/repeat-one';
import shuffleIcon from '@src/icons/shuffle';
import sleepIcon from '@src/icons/sleep-timer';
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

import type { AVMenuSection, AVOptionSelectDetail } from './ia-av-player-menu';
import { avKeyAction, avLoopKeyAction, type AVKeyZone } from './av-key-action';
import type { AVLoopRange } from './av-loop';
import { AV_REPEAT_MODES, type AVRepeatMode } from './av-play-order';
import { isSleepSetting, type AVSleepSetting } from './av-sleep-timer';
import {
  hasPointerFocus,
  markPointerFocus,
  swallowRelease,
} from './av-pointer-focus';
import {
  DEFAULT_BACK_SECONDS,
  DEFAULT_PLAYBACK_RATES,
  DEFAULT_SEEK_STEP,
  DEFAULT_SLEEP_TIMER_MINUTES,
  DEFAULT_VOLUME,
  DEFAULT_VOLUME_STEP,
  LOOP_CLEAR,
  LOOP_MARK_END,
  LOOP_MARK_START,
  SCRUB_SETTLE_MS,
  SEEK_INPUT_MARGIN,
  RESUME_CLEAR,
  RESUME_TURN_OFF,
  RESUME_TURN_ON,
  SLEEP_END_OF_TRACK,
  SLEEP_OFF,
} from './constants';
import type { AVPlayerAction, AVPlayerState } from './models';

/** iOS ignores writes to a media element's volume. */
export function canSetVolume(): boolean {
  const probe = document.createElement('audio');
  probe.volume = 0.5;
  return probe.volume === 0.5;
}

const IDLE_STATE: AVPlayerState = {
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

function keyZone(target: EventTarget | undefined): AVKeyZone {
  if (target instanceof HTMLButtonElement) {
    return hasPointerFocus(target) ? 'pill' : 'button';
  }
  if (target instanceof HTMLInputElement && target.type === 'range') {
    return target.classList.contains('volume-range') ? 'volume' : 'seek';
  }
  return 'pill';
}

export const CLOCK = { clock: true };

/** The buttons over the scrubber or video that open the menu */
const CHIPS = '.sleep-left, .loop-chip';

/** The buttons that move to the menu in narrow controls */
export const ORDER_BUTTONS = '.shuffle, .repeat';

/** How the shuffle and repeat buttons look, in either set of controls */
export const orderButtonStyles = css`
  .shuffle[aria-pressed='true'],
  .repeat[aria-pressed='true'] {
    color: var(--av-player-icon-active-color--, #fff);
  }

  /* A dot, so that on doesn't rest on color alone. */
  .shuffle[aria-pressed='true']::after,
  .repeat[aria-pressed='true']::after {
    content: '';
    position: absolute;
    left: calc(50% - 2px);
    bottom: 5px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
  }
`;

/** With no hours, which keeps the time left narrow */
function minutesAndSeconds(seconds: number): string {
  const rest = String(seconds % 60).padStart(2, '0');
  return `${Math.floor(seconds / 60)}:${rest}`;
}

/** How a time on the scrubber is written, for a sentence about a loop */
export const loopTime = (seconds: number): string =>
  formatDuration(seconds, CLOCK);

/**
 * The loop's points over the scrubber: a bracket above the rail, so it shows by
 * shape as well as color. Set `--loop-inset--` to half the thumb's width.
 */
export const loopMarkStyles = css`
  .loop-marks {
    position: absolute;
    top: 50%;
    left: calc(var(--loop-inset--) + ${unsafeCSS(SEEK_INPUT_MARGIN)}px);
    right: calc(var(--loop-inset--) - ${unsafeCSS(SEEK_INPUT_MARGIN)}px);
    height: 0;
    pointer-events: none;
  }

  .loop-marks span {
    position: absolute;
    top: -9px;
    background: var(--av-player-loop-color--, #00a1dd);
  }

  .loop-start,
  .loop-end {
    width: 2px;
    height: 17px;
    margin-left: -1px;
  }

  .loop-start {
    left: var(--loop-start--);
  }

  .loop-end {
    left: var(--loop-end--);
  }

  .loop-band {
    left: var(--loop-start--);
    width: calc(var(--loop-end--) - var(--loop-start--));
    height: 3px;
  }
`;

/**
 * How the sleep timer's time left and the loop's chip look, in either set of
 * controls
 */
export const chipStyles = css`
  .sleep-left,
  .loop-chip {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 4px;
    width: auto;
    height: 24px;
    padding: 0 8px;
    border-radius: 12px;
    background: var(--av-player-menu-color--, #262626);
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 12px;
    white-space: nowrap;
  }

  .sleep-left .ia-icon,
  .loop-chip .ia-icon {
    width: 14px;
    height: 14px;
  }
`;

/**
 * What the player's control sets share: the buttons, volume, settings menu,
 * scrubbing and keys. Every press is emitted as `avaction`, carrying an
 * `AVPlayerAction`.
 */
export abstract class AVControlsBase extends LitElement {
  @property({ attribute: false }) state: AVPlayerState = IDLE_STATE;

  @property({ type: Number }) trackCount = 0;

  @property({ type: Boolean }) canGoNext = false;

  /** Whether to offer shuffle */
  @property({ type: Boolean }) shuffleAvailable = false;

  @property({ type: Boolean }) shuffle = false;

  /** Whether to offer repeat */
  @property({ type: Boolean }) repeatAvailable = false;

  @property({ type: String }) repeat: AVRepeatMode = 'off';

  /** Whether to offer the sleep timer */
  @property({ type: Boolean }) sleepTimerAvailable = false;

  /** What the sleep timer is set to, `null` when it's off */
  @property({ attribute: false }) sleepTimer: AVSleepSetting | null = null;

  /** Seconds until the sleep timer stops playback, where known */
  @property({ attribute: false }) sleepTimerLeft: number | null = null;

  @property({ attribute: false }) sleepTimerMinutes =
    DEFAULT_SLEEP_TIMER_MINUTES;

  /** Whether to offer keeping each track's place */
  @property({ type: Boolean }) resumeAvailable = false;

  /** Whether the listener has that on */
  @property({ type: Boolean }) resumeEnabled = false;

  /** Whether to offer looping a section */
  @property({ type: Boolean }) loopAvailable = false;

  /** The loop's points, `null` when none is marked */
  @property({ attribute: false }) loopRange: AVLoopRange | null = null;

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

  /**
   * Whether there's room for the shuffle and repeat buttons. Unset until the
   * controls are measured, and they're offered nowhere until then.
   */
  @state() private orderButtonsFit?: boolean;

  /** The narrowest these controls have those buttons at, in px */
  protected abstract orderButtonsFrom: number;

  private readonly orderResizes = new ResizeObserver(([entry]) => {
    this.fitOrderButtons(entry.contentRect.width >= this.orderButtonsFrom);
  });

  /** A shuffle or repeat button that had focus before a render */
  private focusedOrderButton?: Element | null;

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

  protected send(action: AVPlayerAction): void {
    this.dispatchEvent(
      new CustomEvent<AVPlayerAction>('avaction', { detail: action }),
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

  private fitOrderButtons(fit: boolean): void {
    if (fit === this.orderButtonsFit) return;
    // An open menu is about to gain or lose sections, perhaps the focused one.
    const offered = this.shuffleAvailable || this.repeatAvailable;
    const menu = this.shadowRoot?.querySelector('ia-av-player-menu');
    if (this.menuOpen && offered && this.orderButtonsFit !== undefined) {
      if (menu && this.shadowRoot?.activeElement === menu) this.closeMenu();
      else this.menuOpen = false;
    }
    this.orderButtonsFit = fit;
  }

  protected get shuffleTemplate(): TemplateResult | typeof nothing {
    if (!this.shuffleAvailable || !this.orderButtonsFit) return nothing;
    return html`<button
      type="button"
      class="shuffle"
      aria-label=${msg('Shuffle')}
      aria-pressed=${this.shuffle ? 'true' : 'false'}
      @click=${() =>
        this.send({ type: 'setShuffle', value: this.shuffle ? 0 : 1 })}
    >
      ${iconBox(shuffleIcon)}
    </button>`;
  }

  protected get repeatTemplate(): TemplateResult | typeof nothing {
    if (!this.repeatAvailable || !this.orderButtonsFit) return nothing;
    const labels = {
      off: msg('Repeat'),
      all: msg('Repeat all'),
      one: msg('Repeat one'),
    };
    return html`<button
      type="button"
      class="repeat"
      aria-label=${labels[this.repeat]}
      aria-pressed=${this.repeat === 'off' ? 'false' : 'true'}
      @click=${this.cycleRepeat}
    >
      ${iconBox(this.repeat === 'one' ? repeatOneIcon : repeatIcon)}
    </button>`;
  }

  /** A single track has no list to repeat */
  private get repeatModes(): readonly AVRepeatMode[] {
    return this.trackCount > 1
      ? AV_REPEAT_MODES
      : AV_REPEAT_MODES.filter(mode => mode !== 'all');
  }

  private cycleRepeat(): void {
    const modes = this.repeatModes;
    const mode = modes[(modes.indexOf(this.repeat) + 1) % modes.length];
    this.send({ type: 'setRepeat', value: AV_REPEAT_MODES.indexOf(mode) });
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
    let valueText = msg(
      str`${formatDuration(time, CLOCK)} of ${formatDuration(duration, CLOCK)}`,
    );
    const loop = this.shownLoop;
    if (loop?.end != null) {
      const from = loopTime(loop.start);
      const to = loopTime(loop.end);
      valueText = `${valueText}, ${msg(str`loop ${from} to ${to}`)}`;
    }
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

  private get shownLoop(): AVLoopRange | null {
    return this.loopAvailable ? this.loopRange : null;
  }

  /** Goes beside the scrubber, in a positioned box of its size */
  protected get loopMarksTemplate(): TemplateResult | typeof nothing {
    const loop = this.shownLoop;
    if (!loop || !this.state.duration) return nothing;
    return html`<div class="loop-marks" aria-hidden="true">
      ${loop.end === null
        ? nothing
        : html`<span class="loop-band"></span><span class="loop-end"></span>`}
      <span class="loop-start"></span>
    </div>`;
  }

  /** Set through CSSOM, which a page's `style-src-attr` policy allows */
  private placeLoopMarks(): void {
    const marks = this.shadowRoot?.querySelector<HTMLElement>('.loop-marks');
    const loop = this.shownLoop;
    if (!marks || !loop) return;
    const percent = (seconds: number) =>
      `${Math.min(seconds / this.state.duration, 1) * 100}%`;
    marks.style.setProperty('--loop-start--', percent(loop.start));
    marks.style.setProperty('--loop-end--', percent(loop.end ?? loop.start));
  }

  /** Shows that a point is marked, and opens the menu to change it */
  protected get loopChipTemplate(): TemplateResult | typeof nothing {
    const loop = this.shownLoop;
    if (!loop) return nothing;
    const from = loopTime(loop.start);
    const to = loop.end === null ? null : loopTime(loop.end);
    // The name starts with what's on the button.
    const label =
      to === null
        ? msg(str`A loop start: ${from}`)
        : msg(str`A-B loop: ${from} to ${to}`);
    return html`<button
      type="button"
      class="loop-chip"
      aria-label=${label}
      aria-haspopup="menu"
      @click=${(e: Event) => this.toggleChipMenu(e, 'loop')}
    >
      ${iconBox(loopIcon)}<span>${loop.end === null ? 'A' : 'A-B'}</span>
    </button>`;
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

  /** The time left, which opens the menu to change or cancel it */
  protected get sleepLeftTemplate(): TemplateResult | typeof nothing {
    if (!this.sleepTimerAvailable || this.sleepTimer === null) return nothing;
    const left = this.sleepTimerLeft;
    // The name counts in minutes, so it doesn't change every second.
    const minutes = Math.ceil((left ?? 0) / 60);
    let label = msg(str`Sleep timer: ${minutes} minutes left`);
    if (this.sleepTimer === 'track') {
      label = msg('Sleep timer: end of track');
    } else if (minutes === 1) {
      label = msg('Sleep timer: 1 minute left');
    }
    return html`<button
      type="button"
      class=${classMap({ 'sleep-left': true, timed: left !== null })}
      aria-label=${label}
      aria-haspopup="menu"
      @click=${(e: Event) => this.toggleChipMenu(e, 'sleep')}
    >
      ${iconBox(sleepIcon)}
      ${left === null
        ? nothing
        : html`<span>${minutesAndSeconds(Math.ceil(left))}</span>`}
    </button>`;
  }

  private toggleChipMenu(e: Event, section: string): void {
    if (this.menuOpen) this.closeMenu();
    else this.openMenu(e.currentTarget as HTMLElement, section);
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
    const chips = this.shadowRoot?.querySelectorAll<HTMLElement>(CHIPS) ?? [];
    return [this.settingsButton, ...chips].filter(button => !!button);
  }

  protected get menuSections(): AVMenuSection[] {
    const sections = this.speedAvailable ? [this.speedSection] : [];
    if (this.orderButtonsFit === false) sections.push(...this.orderSections);
    if (this.sleepTimerAvailable) sections.push(this.sleepSection);
    if (this.loopAvailable) sections.push(this.loopSection);
    if (this.resumeAvailable) sections.push(this.resumeSection);
    return sections;
  }

  private get resumeSection(): AVMenuSection {
    return {
      id: 'resume',
      label: msg('Remember my place'),
      icon: resumeIcon,
      options: [
        { value: RESUME_TURN_ON, label: msg('On') },
        { value: RESUME_TURN_OFF, label: msg('Off, and clear saved places') },
        {
          value: RESUME_CLEAR,
          label: msg('Clear saved places'),
          action: true,
        },
      ],
      selected: this.resumeEnabled ? RESUME_TURN_ON : RESUME_TURN_OFF,
    };
  }

  private get sleepSection(): AVMenuSection {
    const setting = this.sleepTimer;
    let selected = setting === null ? SLEEP_OFF : SLEEP_END_OF_TRACK;
    if (typeof setting === 'number') selected = setting;
    return {
      id: 'sleep',
      label: msg('Sleep timer'),
      icon: sleepIcon,
      options: [
        { value: SLEEP_OFF, label: msg('Off') },
        // Ahead of the times, so it shows without scrolling.
        { value: SLEEP_END_OF_TRACK, label: msg('End of track') },
        ...this.sleepTimerMinutes.filter(isSleepSetting).map(minutes => ({
          value: minutes,
          label: minutes === 1 ? msg('1 minute') : msg(str`${minutes} minutes`),
        })),
      ],
      selected,
    };
  }

  private get loopSection(): AVMenuSection {
    const options = [
      { value: LOOP_MARK_START, label: msg('Start loop here') },
      { value: LOOP_MARK_END, label: msg('End loop here') },
    ];
    if (this.loopRange) {
      options.push({ value: LOOP_CLEAR, label: msg('Clear loop') });
    }
    return {
      id: 'loop',
      label: msg('Loop a section'),
      icon: loopIcon,
      options,
      selected: -1,
      actions: true,
    };
  }

  private get speedSection(): AVMenuSection {
    return {
      id: 'speed',
      label: msg('Playback speed'),
      icon: speedIcon,
      options: this.playbackRates.map(rate => ({
        value: rate,
        label: `${rate}x`,
      })),
      selected: this.state.playbackRate,
    };
  }

  private get orderSections(): AVMenuSection[] {
    const sections: AVMenuSection[] = [];
    if (this.shuffleAvailable) {
      sections.push({
        id: 'shuffle',
        label: msg('Shuffle'),
        icon: shuffleIcon,
        options: [
          { value: 0, label: msg('Off') },
          { value: 1, label: msg('On') },
        ],
        selected: this.shuffle ? 1 : 0,
      });
    }
    if (this.repeatAvailable) {
      const labels = { off: msg('Off'), all: msg('All'), one: msg('One') };
      sections.push({
        id: 'repeat',
        label: msg('Repeat'),
        icon: repeatIcon,
        options: this.repeatModes.map(mode => ({
          value: AV_REPEAT_MODES.indexOf(mode),
          label: labels[mode],
        })),
        selected: AV_REPEAT_MODES.indexOf(this.repeat),
      });
    }
    return sections;
  }

  /** What choosing an option in a section of the menu asks for */
  protected optionAction(
    detail: AVOptionSelectDetail,
  ): AVPlayerAction | undefined {
    if (detail.section === 'loop') {
      const actions = {
        [LOOP_MARK_START]: 'markLoopStart',
        [LOOP_MARK_END]: 'markLoopEnd',
        [LOOP_CLEAR]: 'clearLoop',
      } as const;
      return { type: actions[detail.value as keyof typeof actions] };
    }
    if (detail.section === 'resume' && detail.value === RESUME_CLEAR) {
      return { type: 'clearResumeHistory' };
    }
    const types = {
      resume: 'setResume',
      speed: 'setRate',
      shuffle: 'setShuffle',
      repeat: 'setRepeat',
      sleep: 'setSleepTimer',
    } as const;
    const type = types[detail.section as keyof typeof types];
    return type && { type, value: detail.value };
  }

  protected get menuTemplate(): TemplateResult {
    return html`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${(e: CustomEvent<AVOptionSelectDetail>) => {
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
    const loopAction = this.loopAvailable ? avLoopKeyAction(e.key) : null;
    const action =
      loopAction ?? this.keyAction(e.key, keyZone(e.composedPath()[0]));
    if (!action) return;
    e.preventDefault();
    e.stopPropagation();
    if (hasPointerFocus(e.composedPath()[0])) swallowRelease(e);
    // A held loop key would move the point it just set.
    if (loopAction && e.repeat) return;
    this.send(action);
  }

  protected keyAction(key: string, zone: AVKeyZone): AVPlayerAction | null {
    return avKeyAction(key, zone, {
      seek: this.seekStep,
      volume: this.volumeStep,
    });
  }

  willUpdate(changed: PropertyValues): void {
    // What the menu offers depends on where it's playing.
    if (changed.has('casting')) this.menuOpen = false;
    const focused = this.shadowRoot?.activeElement;
    this.focusedOrderButton = focused?.matches(`${ORDER_BUTTONS}, ${CHIPS}`)
      ? focused
      : null;
    if (changed.has('state')) {
      const previous = changed.get('state') as AVPlayerState | undefined;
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
    this.placeLoopMarks();
    if (changed.has('menuOpen')) {
      this.watchOutsidePresses(this.menuOpen);
    }
    if (this.restoreFocus) {
      this.restoreFocus = false;
      (this.retryButton ?? this.playButton)?.focus();
    }
    // Its choice is in the settings menu now, if anywhere.
    const lost = this.focusedOrderButton;
    if (lost && !lost.isConnected) {
      (this.settingsButton ?? this.playButton)?.focus();
    }
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.orderResizes.observe(this);
  }

  private watchOutsidePresses(watch: boolean): void {
    const method = watch ? 'addEventListener' : 'removeEventListener';
    document[method]('pointerdown', this.outsidePress, true);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.orderResizes.disconnect();
    clearTimeout(this.scrubTimer);
    this.watchOutsidePresses(false);
    this.menuOpen = false;
    this.volumeOpen = false;
  }
}
