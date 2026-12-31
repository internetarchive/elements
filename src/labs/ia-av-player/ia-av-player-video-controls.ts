import { localized, msg, str } from '@lit/localize';
import {
  css,
  html,
  nothing,
  unsafeCSS,
  type CSSResultGroup,
  type PropertyValues,
  type SVGTemplateResult,
  type TemplateResult,
} from 'lit';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { customElement } from '@src/utils/custom-element';

import captionsIcon from '@src/icons/captions';
import fullscreenIcon from '@src/icons/fullscreen';
import fullscreenExitIcon from '@src/icons/fullscreen-exit';
import gearIcon from '@src/icons/gear-outline';
import pauseIcon from '@src/icons/pause';
import pipIcon from '@src/icons/picture-in-picture';
import qualityIcon from '@src/icons/quality';
import thumbnailsIcon from '@src/icons/thumbnails';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

import './ia-av-player-preview';

import {
  AVControlsBase,
  ORDER_BUTTONS,
  chipStyles,
  loopMarkStyles,
  orderButtonStyles,
} from './av-controls-base';
import { avKeyAction, type AVKeyZone } from './av-key-action';
import {
  hasPointerFocus,
  markPointerFocus,
  notePointerClick,
} from './av-pointer-focus';
import {
  CAST_COMPACT_ELAPSED_BELOW,
  CAST_ELAPSED_ONLY_BELOW,
  CAST_NARROW_BAR_BELOW,
  CAST_NARROWEST_BAR_BELOW,
  COMPACT_ELAPSED_ONLY_FROM,
  COMPACT_VIDEO_BELOW,
  DEFAULT_CONTROLS_HIDE_DELAY_MS,
  END_SCREEN_NARROW_BAR_BELOW,
  NARROW_BAR_BELOW,
  VIDEO_ORDER_BUTTONS_FROM,
  VIDEO_SEEK_THUMB_WIDTH,
} from './constants';
import type { AVMenuSection, AVOptionSelectDetail } from './ia-av-player-menu';
import { AVSeekHover } from './ia-av-player-preview';
import type {
  AVCaption,
  AVPlayerAction,
  AVPlayerState,
  AVQuality,
  AVThumbnail,
} from './models';
import { thumbnailAt } from './thumbnails';

/** A press on one of these is theirs, not a press on the video */
const OWN_PRESS = 'button, input, .bar, .endscreen';

/** Whether an event came from the end screen or something in it */
export const fromEndScreen = (e: Event): boolean =>
  e
    .composedPath()
    .some(node => node instanceof Element && node.matches('.endscreen'));

const buttonStyles = css`
  button {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font-family: inherit;
    cursor: pointer;
  }

  button:hover:not([aria-disabled='true']),
  button:focus-visible {
    color: var(--av-player-icon-active-color--, #fff);
  }

  .cast[aria-pressed='true'] {
    color: var(--av-player-icon-active-color--, #fff);
  }

  button[aria-disabled='true'] {
    opacity: 0.4;
    cursor: default;
  }

  button:focus-visible,
  .volume-range:focus-visible,
  .surface:focus-visible {
    outline: 2px solid var(--av-player-focus-color--, #5b9dff);
    outline-offset: -2px;
  }

  /* Some browsers ring a clicked button once any key is pressed. */
  button[data-pointer-focus]:focus-visible {
    outline: none;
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

  .back .ia-icon {
    width: 22px;
    height: 20px;
  }

  .seconds {
    position: absolute;
    left: 16px;
    bottom: 9px;
    font-size: 10px;
  }

  .previous .ia-icon,
  .next .ia-icon,
  .shuffle .ia-icon,
  .repeat .ia-icon,
  .fullscreen .ia-icon {
    width: 20px;
    height: 20px;
  }

  .end-button .ia-icon {
    width: 18px;
    height: 20px;
  }

  /* The gear has no fill of its own. */
  .settings .ia-icon {
    fill: currentColor;
  }
`;

const barStyles = css`
  .bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 61px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
    transition: opacity 0.2s;
  }

  .seek {
    position: absolute;
    left: 10px;
    right: 14px;
    bottom: 43.5px;
    height: 17px;
    /* A finger dragging along the row scrubs rather than scrolls. */
    touch-action: none;
  }

  /*
    The scrubber draws its rail 2px above the middle and centres its thumb on
    the track, so the thumb is raised to meet the rail and both move down.
  */
  ia-scrubber-bar {
    display: block;
    transform: translateY(2px);
    --ia-theme-scrubber-bar-height: 17px;
    --ia-theme-scrubber-track-height: 5px;
    --ia-theme-scrubber-track-border: none;
    --ia-theme-scrubber-thumb-diameter: ${unsafeCSS(VIDEO_SEEK_THUMB_WIDTH)}px;
    --ia-theme-scrubber-thumb-border: none;
    --ia-theme-scrubber-thumb-top-margin: -6px;
    --ia-theme-scrubber-track-color: var(
      --ia-theme-av-player-rail-color,
      rgba(255, 255, 255, 0.2)
    );
    --ia-theme-scrubber-track-fill-color: var(
      --ia-theme-av-player-progress-color,
      #f2f2f2
    );
    --ia-theme-scrubber-buffer-color: var(
      --ia-theme-av-player-buffered-color,
      rgba(255, 255, 255, 0.4)
    );
    --ia-theme-scrubber-focus-outline: 2px solid
      var(--av-player-focus-color--, #5b9dff);
  }

  .buttons {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 0;
    display: flex;
    align-items: center;
  }

  .time {
    display: flex;
    gap: 4px;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 12px;
    white-space: nowrap;
  }

  .gap {
    flex: 1;
  }
`;

const volumeStyles = css`
  .volume {
    position: relative;
  }

  /* Reaches down to the button, so the pointer can cross to the rail. */
  .slider {
    position: absolute;
    bottom: 100%;
    left: 0;
    width: 44px;
    height: 120px;
    opacity: 0;
    pointer-events: none;
  }

  .volume-open .slider {
    opacity: 1;
    pointer-events: auto;
  }

  .volume-open .mute::after {
    content: '';
    position: absolute;
    left: calc(50% - 12px);
    bottom: 0;
    width: 24px;
    height: 2px;
    background: var(--av-player-icon-active-color--, #fff);
  }

  /* A level range turned upright, which every browser draws the same. */
  .volume-range {
    -webkit-appearance: none;
    appearance: none;
    position: absolute;
    left: -22px;
    bottom: 63.5px;
    width: 88px;
    height: 13px;
    margin: 0;
    transform: rotate(-90deg);
    background: linear-gradient(currentColor, currentColor) center / 100% 5px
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
`;

const stageStyles = css`
  :host {
    display: block;
    /* The menu's height comes from the stage's. */
    container-type: size;
    color: var(--av-player-icon-color--, rgba(255, 255, 255, 0.8));
  }

  .surface {
    position: absolute;
    inset: 0;
    -webkit-tap-highlight-color: transparent;
  }

  .surface:focus:not(:focus-visible) {
    outline: none;
  }

  .hidden .bar,
  .hidden .center.hideable {
    opacity: 0;
    pointer-events: none;
  }

  .hidden.playing {
    cursor: none;
  }

  .center {
    transition: opacity 0.2s;
  }

  .big,
  .spinner-box {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 88px;
    height: 88px;
    transform: translate(-50%, -50%);
  }

  /* A fixed cell, so a glyph box larger than the button stays centred. */
  .big {
    grid-template: 100% / 100%;
    justify-items: center;
  }

  .big .ia-icon,
  .big.play .ia-icon {
    width: 72px;
    height: 72px;
  }

  .big.play.pausable .ia-icon {
    width: 160px;
    height: 160px;
  }

  ia-status-indicator {
    display: block;
    width: 100%;
    height: 100%;
    --indicator-width--: 100%;
    --loading-ring-color--: var(--av-player-icon-active-color--, #fff);
  }

  .error {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 0 12px;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 13px;
    text-align: center;
  }

  .error .fullscreen {
    position: absolute;
    right: 12px;
    bottom: 0;
  }

  /* The center button is the one Play before the video starts. */
  .idle .bar .play {
    visibility: hidden;
  }

  .retry {
    width: auto;
    height: 30px;
    padding: 0 12px;
    border: 1px solid currentColor;
    border-radius: 15px;
    font-size: 13px;
  }

  ia-av-player-menu {
    position: absolute;
    z-index: 1;
    right: 12px;
    bottom: 57px;
    width: 284px;
    --av-player-menu-options-max-height--: min(242px, calc(100cqh - 115px));
  }
`;

const captionStyles = css`
  .captions {
    position: absolute;
    left: 5%;
    right: 5%;
    bottom: 69px;
    color: var(--av-player-caption-color--, #fff);
    font-size: clamp(16px, 2.5cqi, 32px);
    line-height: 1.4;
    text-align: center;
    white-space: pre-line;
    pointer-events: none;
  }

  .hidden .captions {
    bottom: 12px;
  }

  .captions span {
    padding: 0 4px;
    background: var(--av-player-caption-background--, #000);
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }

  ia-av-player-preview {
    bottom: 68px;
  }

  .hidden ia-av-player-preview {
    display: none;
  }

  .casting {
    position: absolute;
    left: 12px;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 16px;
    text-align: center;
    text-shadow: 0 0 4px #000;
    pointer-events: none;
  }

  /* Above the loading ring, which takes the center. */
  .casting.busy {
    top: calc(50% - 68px);
  }

  /* Clear of the compact layout's center buttons. */
  .compact .casting {
    top: calc(50% - 40px);
  }

  @container (max-width: ${unsafeCSS(NARROW_BAR_BELOW - 0.02)}px) {
    .surface:not(.compact) .buttons button {
      width: 40px;
    }

    .surface.has-end-screen:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${unsafeCSS(END_SCREEN_NARROW_BAR_BELOW - 0.02)}px) {
    .surface.has-end-screen:not(.compact) .buttons button {
      width: 40px;
    }
  }

  /*
    With the cast button, the full bar has to give up room sooner. These come
    after the rules above, to win over them.
  */
  @container (max-width: ${unsafeCSS(CAST_NARROW_BAR_BELOW - 0.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 40px;
    }
  }

  @container (max-width: ${unsafeCSS(CAST_ELAPSED_ONLY_BELOW - 0.02)}px) {
    .surface.has-cast:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${unsafeCSS(CAST_NARROWEST_BAR_BELOW - 0.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 36px;
    }
  }

  @container (max-width: ${unsafeCSS(CAST_COMPACT_ELAPSED_BELOW - 0.02)}px) {
    .surface.has-cast.compact .total {
      display: none;
    }
  }
`;

/*
  Stops above the buttons. The padding keeps what's in it clear of the seek
  row, which the bar paints over it.
*/
const endScreenStyles = css`
  .endscreen {
    position: absolute;
    inset: 0 0 44px 0;
    box-sizing: border-box;
    padding-bottom: 17px;
    overflow: auto;
    background: rgba(0, 0, 0, 0.7);
    color: var(--av-player-icon-active-color--, #fff);
  }
`;

const compactStyles = css`
  .compact .buttons {
    left: 4px;
    right: 4px;
    bottom: 6px;
  }

  .compact .buttons button {
    width: 32px;
    height: 32px;
  }

  .compact .big,
  .compact .spinner-box {
    width: 44px;
    height: 44px;
  }

  .compact .big .ia-icon,
  .compact .big.play .ia-icon {
    width: 36px;
    height: 36px;
  }

  .compact .big.play.pausable .ia-icon {
    width: 80px;
    height: 80px;
  }

  .center .back {
    position: absolute;
    top: 50%;
    left: calc(50% - 100px);
    transform: translate(-50%, -50%);
  }

  .center .back .ia-icon {
    width: 44px;
    height: 40px;
  }

  .compact ~ ia-av-player-menu {
    inset: 0;
    width: auto;
    overflow: hidden;
    background: var(--av-player-menu-color--, #262626);
    --av-player-menu-options-max-height--: calc(100cqh - 58px);
  }
`;

/**
 * The controls laid over the video of an `<ia-av-player>`: the center button,
 * and a bar that hides while the video plays. Every press is emitted as
 * `avaction`, carrying an `AVPlayerAction`.
 */
@customElement('ia-av-player-video-controls')
@localized()
export class IAAVPlayerVideoControls extends AVControlsBase {
  @property({ type: Boolean }) fullscreenAvailable = false;

  @property({ type: Boolean }) fullscreen = false;

  @property({ type: Boolean }) pictureInPictureAvailable = false;

  @property({ type: Boolean }) pictureInPicture = false;

  /** The current track's captions */
  @property({ attribute: false }) captions: readonly AVCaption[] = [];

  /** Which captions are on, -1 for none */
  @property({ type: Number }) captionIndex = -1;

  /** The caption to show now */
  @property({ type: String }) captionText = '';

  /** The heights the current track can be watched at, lowest first */
  @property({ attribute: false }) qualities: readonly AVQuality[] = [];

  /** The source index of the height being watched */
  @property({ type: Number }) quality = -1;

  /** The current track's thumbnails, for the seek preview */
  @property({ attribute: false }) thumbnails: readonly AVThumbnail[] = [];

  /** How long the bar stays while playing with no input, in ms */
  @property({ type: Number, attribute: 'controls-hide-delay' })
  controlsHideDelay = DEFAULT_CONTROLS_HIDE_DELAY_MS;

  /** Whether a press went to closing a menu outside these controls */
  @property({ attribute: false }) pressDismissed: (e: Event) => boolean = () =>
    false;

  /** Whether there's anything for the end screen to show */
  @property({ type: Boolean }) hasEndScreen = false;

  @property({ type: Boolean }) endScreenShown = false;

  /** Whether its button put the end screen up, so it can take it down */
  @property({ type: Boolean }) endScreenOpened = false;

  @property({ type: String }) endScreenLabel = '';

  @state() private compact = false;

  /** Set once the bar has been sent away, by time or by a tap */
  @state() private dismissed = false;

  @state() private barFocused = false;

  protected scrubAction = 'seekTo' as const;

  protected orderButtonsFrom = VIDEO_ORDER_BUTTONS_FROM;

  private hideTimer?: ReturnType<typeof setTimeout>;

  /** A compact stage previews only while dragging */
  private readonly seekHover = new AVSeekHover(this, () => !this.compact);

  private pointerOnBar = false;

  private press = { type: '', onlyCloses: false, barShown: true };

  /** What had focus before a render that can take buttons away */
  private focusedBefore?: Element | null;

  /**
   * The button that had focus from a pointer before a render. Read then,
   * since removing a button blurs it, which takes its mark off.
   */
  private pointerFocused: Element | null = null;

  private readonly resizes = new ResizeObserver(([entry]) => {
    this.compact = entry.contentRect.width < COMPACT_VIDEO_BELOW;
  });

  protected get keyRoot(): HTMLElement | null | undefined {
    return this.shadowRoot?.querySelector<HTMLElement>('.surface');
  }

  protected get settingsIcon(): SVGTemplateResult {
    return gearIcon;
  }

  /** Where the center shows the loading ring, the bar keeps its pause glyph */
  protected get playGlyph(): TemplateResult {
    return this.state.status === 'loading' && !this.compact
      ? iconBox(pauseIcon)
      : super.playGlyph;
  }

  protected get menuButtons(): HTMLElement[] {
    const captions = this.shadowRoot?.querySelector<HTMLElement>('.cc');
    const buttons = super.menuButtons;
    return captions ? [...buttons, captions] : buttons;
  }

  protected get menuSections(): AVMenuSection[] {
    const sections = super.menuSections;
    if (this.qualities.length > 1) sections.unshift(this.qualitySection);
    if (this.captions.length) sections.push(this.captionSection);
    return sections;
  }

  private get qualitySection(): AVMenuSection {
    return {
      id: 'quality',
      label: msg('Quality'),
      icon: qualityIcon,
      options: this.qualities.map(({ index, source }) => ({
        value: index,
        label: source.label ?? `${source.height}p`,
      })),
      selected: this.quality,
    };
  }

  private get captionSection(): AVMenuSection {
    return {
      id: 'captions',
      label: msg('Captions'),
      icon: captionsIcon,
      options: [
        { value: -1, label: msg('Off') },
        ...this.captions.map(({ label }, value) => ({ value, label })),
      ],
      selected: this.captionIndex,
    };
  }

  protected optionAction(
    detail: AVOptionSelectDetail,
  ): AVPlayerAction | undefined {
    const { section, value } = detail;
    if (section === 'quality') return { type: 'setQuality', value };
    if (section === 'captions') return { type: 'setCaption', value };
    return super.optionAction(detail);
  }

  protected keyAction(key: string, zone: AVKeyZone): AVPlayerAction | null {
    const steps = { seek: this.seekStep, volume: this.volumeStep };
    return avKeyAction(key, zone, steps, true);
  }

  protected handleKeyDown(e: KeyboardEvent): void {
    this.activity();
    const closable = this.endScreenShown && this.endScreenOpened;
    if (e.key === 'Escape' && !this.menuOpen && closable) {
      e.preventDefault();
      e.stopPropagation();
      this.send({ type: 'toggleEndScreen' });
      this.shadowRoot?.querySelector<HTMLElement>('.end-button')?.focus();
      return;
    }
    // The end screen's links take their own keys.
    if (e.key !== 'Escape' && fromEndScreen(e)) return;
    super.handleKeyDown(e);
  }

  /**
   * Before playing there's no bar, unless focus is in it. It stays with the end
   * screen.
   */
  private get barHidden(): boolean {
    // While casting, the bar is all there is to the picture's controls.
    if (this.endScreenShown || this.casting) return false;
    return this.state.status === 'idle' ? !this.barFocused : this.dismissed;
  }

  render(): TemplateResult {
    const { status } = this.state;
    return html`
      <div
        class=${classMap({
          surface: true,
          compact: this.compact,
          idle: status === 'idle' && !this.endScreenShown && !this.casting,
          hidden: this.barHidden,
          playing: status === 'playing',
          'has-end-screen': this.hasEndScreen,
          'has-cast': this.castAvailable,
        })}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${status === 'error'
          ? this.errorTemplate
          : [
              this.castingTemplate,
              this.captionTemplate,
              this.endScreenTemplate,
              this.centerTemplate,
              this.barTemplate,
              this.previewTemplate,
              this.endScreenShown ? nothing : this.sleepLeftTemplate,
              this.endScreenShown ? nothing : this.loopChipTemplate,
            ]}
      </div>
      ${this.menuOpen ? this.menuTemplate : nothing}
    `;
  }

  private get errorTemplate(): TemplateResult {
    return html`<div class="error">
      <span>${msg("This video can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${() => this.send({ type: 'togglePlay' })}
      >
        ${msg('Try again')}
      </button>
      ${this.casting ? this.castTemplate : nothing}
      ${this.fullscreen ? this.fullscreenTemplate : nothing}
    </div>`;
  }

  private get castingTemplate(): TemplateResult | typeof nothing {
    const device = this.castDevice;
    if (!this.casting || !device || this.endScreenShown) return nothing;
    const busy = this.state.status === 'loading' && !this.compact;
    return html`<div class=${classMap({ casting: true, busy })}>
      ${msg(str`Playing on ${device}`)}
    </div>`;
  }

  /** `hidden` keeps its links out of the Tab order while it's away */
  private get endScreenTemplate(): TemplateResult {
    return html`<div
      class="endscreen"
      part="endscreen"
      role="region"
      aria-label=${this.endScreenLabel}
      ?hidden=${!this.endScreenShown}
    >
      <slot name="endscreen"></slot>
    </div>`;
  }

  /**
   * The compact layout keeps its play button here. A wider one has it here only
   * before the video starts.
   */
  private get centerTemplate(): TemplateResult | typeof nothing {
    const { status, wantsToPlay } = this.state;
    const idle = status === 'idle';
    if (this.endScreenShown) return nothing;
    if (!this.compact) {
      if (status === 'loading') return this.spinnerTemplate;
      // While casting, the bar's Play is there and the device is named here.
      return idle && !this.casting
        ? this.bigPlayTemplate(wantsToPlay)
        : nothing;
    }
    return html`<div class=${classMap({ center: true, hideable: !idle })}>
      ${idle ? nothing : this.backTemplate} ${this.bigPlayTemplate(wantsToPlay)}
    </div>`;
  }

  private get spinnerTemplate(): TemplateResult {
    return html`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`;
  }

  private bigPlayTemplate(wantsToPlay: boolean): TemplateResult {
    return html`<button
      type="button"
      class=${classMap({ play: true, big: true, pausable: wantsToPlay })}
      aria-label=${wantsToPlay ? msg('Pause') : msg('Play')}
      @click=${() => this.send({ type: 'togglePlay' })}
    >
      ${this.playGlyph}
    </button>`;
  }

  private get barTemplate(): TemplateResult {
    const long = this.state.duration >= COMPACT_ELAPSED_ONLY_FROM;
    return html`<div
      class=${classMap({ bar: true, long })}
      @pointerenter=${() => (this.pointerOnBar = true)}
      @pointerleave=${() => (this.pointerOnBar = false)}
      @focusin=${() => (this.barFocused = true)}
      @focusout=${this.handleBarBlur}
    >
      <div
        class="seek"
        @pointerenter=${this.seekHover.move}
        @pointermove=${this.seekHover.move}
        @pointerleave=${this.seekHover.leave}
        @pointerdown=${this.seekHover.down}
      >
        ${this.scrubberTemplate} ${this.loopMarksTemplate}
      </div>
      <div class=${classMap({ buttons: true, 'volume-open': this.volumeOpen })}>
        ${this.barStartTemplate}
        <span class="gap"></span>
        ${this.shuffleTemplate} ${this.repeatTemplate}
        ${this.trackCount > 1 ? this.trackButtonsTemplate : nothing}
        ${this.endButtonTemplate} ${this.castTemplate} ${this.captionsTemplate}
        ${this.settingsTemplate} ${this.pictureInPictureTemplate}
        ${this.fullscreenTemplate}
      </div>
    </div>`;
  }

  /**
   * A compact bar has no room for both a play button and the time, so while the
   * end screen covers the center button, Play takes the time's place. Each
   * control keeps its place in the list, so a focused one isn't rebuilt.
   */
  private get barStartTemplate(): unknown[] {
    const { compact, endScreenShown } = this;
    return [
      !compact || endScreenShown ? this.playTemplate : nothing,
      compact ? nothing : this.backTemplate,
      this.volumeTemplate,
      !compact || !endScreenShown ? this.timeTemplate : nothing,
    ];
  }

  /** It can't take down an end screen that the end of the video put up */
  private get endButtonTemplate(): TemplateResult | typeof nothing {
    if (!this.hasEndScreen) return nothing;
    const fixed = this.endScreenShown && !this.endScreenOpened;
    return html`<button
      type="button"
      class="end-button"
      aria-label=${this.endScreenLabel}
      aria-pressed=${this.endScreenShown ? 'true' : 'false'}
      aria-disabled=${fixed ? 'true' : 'false'}
      @click=${() => {
        if (!fixed) this.send({ type: 'toggleEndScreen' });
      }}
    >
      ${iconBox(thumbnailsIcon)}
    </button>`;
  }

  private get captionsTemplate(): TemplateResult | typeof nothing {
    if (!this.captions.length) return nothing;
    return html`<button
      type="button"
      class="cc"
      aria-label=${msg('Captions')}
      aria-pressed=${this.captionIndex >= 0 ? 'true' : 'false'}
      @click=${this.toggleCaptionMenu}
    >
      ${iconBox(captionsIcon)}
    </button>`;
  }

  private toggleCaptionMenu(e: Event): void {
    if (this.menuOpen && this.menuSection === 'captions') {
      this.closeMenu();
    } else {
      this.openMenu(e.currentTarget as HTMLElement, 'captions');
    }
  }

  private get captionTemplate(): TemplateResult | typeof nothing {
    if (!this.captionText) return nothing;
    return html`<div class="captions"><span>${this.captionText}</span></div>`;
  }

  private get previewTemplate(): TemplateResult | typeof nothing {
    const { pointer } = this.seekHover;
    const { duration } = this.state;
    if (!pointer || !duration) return nothing;
    const seconds = pointer.fraction * duration;
    return html`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${seconds}
      .url=${thumbnailAt(this.thumbnails, seconds)?.url}
      .pointerX=${pointer.x}
      .stageWidth=${pointer.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`;
  }

  private get pictureInPictureTemplate(): TemplateResult | typeof nothing {
    if (!this.pictureInPictureAvailable || this.compact) return nothing;
    return html`<button
      type="button"
      class="pip"
      aria-label=${msg('Picture in picture')}
      aria-pressed=${this.pictureInPicture ? 'true' : 'false'}
      @click=${() => this.send({ type: 'togglePictureInPicture' })}
    >
      ${iconBox(pipIcon)}
    </button>`;
  }

  private get fullscreenTemplate(): TemplateResult | typeof nothing {
    if (!this.fullscreenAvailable) return nothing;
    return html`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen
        ? msg('Exit full screen')
        : msg('Full screen')}
      @click=${() => this.send({ type: 'toggleFullscreen' })}
    >
      ${iconBox(this.fullscreen ? fullscreenExitIcon : fullscreenIcon)}
    </button>`;
  }

  private handleBarBlur(e: FocusEvent): void {
    const bar = e.currentTarget as HTMLElement;
    this.barFocused = bar.contains(e.relatedTarget as Node | null);
  }

  /** Whether something is in use that the bar has to stay up for */
  private get held(): boolean {
    let focused = this.shadowRoot?.activeElement;
    // The seek slider is in the scrubber's own shadow root.
    while (focused?.shadowRoot?.activeElement) {
      focused = focused.shadowRoot.activeElement;
    }
    return (
      this.menuOpen ||
      this.scrubbing ||
      this.scrubValue !== null ||
      this.pointerOnBar ||
      (!!focused &&
        !focused.classList.contains('surface') &&
        !hasPointerFocus(focused) &&
        focused.matches(':focus-visible'))
    );
  }

  /** Shows the bar and starts its time over */
  private activity(): void {
    this.dismissed = false;
    this.armHide();
  }

  private armHide(): void {
    clearTimeout(this.hideTimer);
    if (this.state.status !== 'playing') return;
    this.hideTimer = setTimeout(() => {
      if (this.held) this.armHide();
      else this.dismissed = true;
    }, this.controlsHideDelay);
  }

  private handlePointerDown(e: PointerEvent): void {
    this.press = {
      type: e.pointerType,
      onlyCloses: this.dismissedBy === e || this.pressDismissed(e),
      barShown: !this.barHidden,
    };
    // A tap decides what to show when it lands, so the bar doesn't move first.
    if (e.pointerType !== 'touch') this.activity();
  }

  private handlePointerMove(e: PointerEvent): void {
    if (e.pointerType === 'mouse') this.activity();
  }

  /** A press on the video itself */
  private handleClick(e: Event): void {
    const { status } = this.state;
    if (status === 'error') return;
    const theirs = e
      .composedPath()
      .some(node => node instanceof Element && node.matches(OWN_PRESS));
    if (theirs || this.press.onlyCloses) {
      this.activity();
    } else if (this.press.type === 'touch' && status !== 'idle') {
      this.toggleBar(this.press.barShown);
    } else {
      this.send({ type: 'togglePlay' });
    }
  }

  private toggleBar(shown: boolean): void {
    if (!shown) {
      this.activity();
      return;
    }
    clearTimeout(this.hideTimer);
    this.dismissed = true;
  }

  willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);
    this.pointerFocused = this.pointerFocusedButton();
    if (
      changed.has('compact') ||
      changed.has('fullscreen') ||
      changed.has('endScreenShown') ||
      changed.has('casting')
    ) {
      this.focusedBefore = this.shadowRoot?.activeElement;
    }
    if (!changed.has('state')) return;
    const previous = changed.get('state') as AVPlayerState | undefined;
    const { status } = this.state;
    if (status === previous?.status) return;
    this.keepPlayFocused(previous?.status);
    if (status !== 'playing') this.dismissed = false;
    // The bar leaves without saying the pointer or focus did.
    if (status === 'error') {
      this.pointerOnBar = false;
      this.barFocused = false;
      this.seekHover.reset();
    }
  }

  /** Moves focus between the two Play buttons as one replaces the other */
  private keepPlayFocused(previous?: AVPlayerState['status']): void {
    const focused = this.shadowRoot?.activeElement;
    // The center button goes away once the video starts.
    if (previous === 'idle' && focused?.classList.contains('big')) {
      this.restoreFocus = !this.compact;
    }
    // A refused play takes the bar's button away again.
    if (this.state.status === 'idle' && focused?.matches('.bar .play')) {
      this.restoreFocus = true;
    }
  }

  updated(changed: PropertyValues): void {
    super.updated(changed);
    const previous = changed.get('state') as AVPlayerState | undefined;
    if (changed.has('state') && previous?.status !== this.state.status) {
      this.armHide();
    }
    this.handOnFocus();
    // A button that focus was handed to keeps the pointer's claim on it.
    const now = this.shadowRoot?.activeElement;
    if (this.pointerFocused && now !== this.pointerFocused) {
      markPointerFocus(now);
    }
  }

  firstUpdated(): void {
    // Ahead of the buttons' own listeners: a press can redraw the controls,
    // and remove its button, before the click bubbles up.
    this.keyRoot?.addEventListener('click', notePointerClick, true);
  }

  private pointerFocusedButton(): Element | null {
    const focused = this.shadowRoot?.activeElement;
    return focused && hasPointerFocus(focused) ? focused : null;
  }

  /** Focuses the stand-in for a button that the last render took away */
  private handOnFocus(): void {
    const before = this.focusedBefore;
    this.focusedBefore = undefined;
    // The base class places focus from a shuffle or repeat button.
    if (!before || before.isConnected || before.matches(ORDER_BUTTONS)) return;
    const same = before.classList.contains('back') ? '.back' : '.play';
    const next =
      this.shadowRoot?.querySelector<HTMLElement>(same) ??
      this.retryButton ??
      this.playButton;
    next?.focus();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.resizes.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizes.disconnect();
    clearTimeout(this.hideTimer);
    this.pointerOnBar = false;
    this.barFocused = false;
  }

  static get styles(): CSSResultGroup {
    return [
      iconBoxStyles,
      stageStyles,
      barStyles,
      buttonStyles,
      orderButtonStyles,
      chipStyles,
      loopMarkStyles,
      volumeStyles,
      captionStyles,
      endScreenStyles,
      compactStyles,
      css`
        .sleep-left {
          top: 8px;
          right: 8px;
        }

        .loop-chip {
          top: 8px;
          left: 8px;
        }

        .loop-marks {
          --loop-inset--: ${unsafeCSS(VIDEO_SEEK_THUMB_WIDTH / 2)}px;
        }

        .hidden.playing .sleep-left,
        .hidden.playing .loop-chip {
          opacity: 0;
          pointer-events: none;
        }

        .compact .long .total {
          display: none;
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-video-controls': IAAVPlayerVideoControls;
  }
}
