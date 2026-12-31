import { localized, msg } from '@lit/localize';
import {
  css,
  html,
  nothing,
  unsafeCSS,
  type CSSResultGroup,
  type TemplateResult,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { customElement } from '@src/utils/custom-element';

import { iconBoxStyles } from '@src/utils/icon-box';

import '@src/elements/ia-waveform-progress/ia-waveform-progress';

import {
  AVControlsBase,
  chipStyles,
  loopMarkStyles,
  orderButtonStyles,
} from './av-controls-base';
import { notePointerClick } from './av-pointer-focus';
import {
  AUDIO_ORDER_BUTTONS_FROM,
  AUDIO_SEEK_THUMB_BORDER,
  AUDIO_SEEK_THUMB_WIDTH,
  HIDE_TIME_BELOW,
  HIDE_TOTAL_BELOW,
  SLEEP_ICON_FROM,
} from './constants';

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

  .cast[aria-pressed='true'] {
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
  .next .ia-icon,
  .shuffle .ia-icon,
  .repeat .ia-icon {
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
    --ia-theme-scrubber-thumb-diameter: ${unsafeCSS(AUDIO_SEEK_THUMB_WIDTH)}px;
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
    left: calc(59px + var(--cast-shift--, 0px));
    width: 322px;
    /* The caret sits under the settings button's centre. */
    --caret-x--: 162.5px;
  }

  ia-av-player-menu.single {
    left: var(--cast-shift--, 0px);
    --caret-x--: 151.5px;
  }

  /* The cast button moves the settings button over by its width. */
  ia-av-player-menu.with-cast {
    --cast-shift--: 35px;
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
      left: calc(50px + var(--cast-shift--, 0px));
      width: 223px;
      --caret-x--: 171.5px;
    }

    ia-av-player-menu.single {
      left: calc(40px + var(--cast-shift--, 0px));
      --caret-x--: 111.5px;
    }
  }

  /* Little waveform is left here, so the time takes some of its margin too. */
  @container (max-width: ${unsafeCSS(SLEEP_ICON_FROM - 0.02)}px) {
    .wave:has(.sleep-left, .loop-chip) {
      margin-right: 8px;
    }

    .sleep-left,
    .loop-chip {
      right: -4px;
      padding: 0 4px;
      font-size: 11px;
    }

    /* With no time to show, the icon is all there is. */
    .sleep-left.timed .ia-icon,
    .loop-chip .ia-icon {
      display: none;
    }
  }

  /* In the error state the message takes the waveform's room. */
  .pill.failed {
    padding-right: 25px;
  }
`;

export { canSetVolume } from './av-controls-base';

/**
 * The audio controls of an `<ia-av-player>`: the pill with its buttons, time
 * and waveform scrubber. Every press is emitted as `avaction`, carrying an
 * `AVPlayerAction`.
 */
@customElement('ia-av-player-audio-controls')
@localized()
export class IAAVPlayerAudioControls extends AVControlsBase {
  @property({ type: String }) waveformUrl?: string;

  @state() private failedWaveformUrl?: string;

  @query('.pill') private pill?: HTMLElement;

  protected scrubAction = 'scrubTo' as const;

  protected orderButtonsFrom = AUDIO_ORDER_BUTTONS_FROM;

  protected get keyRoot(): HTMLElement | undefined {
    return this.pill;
  }

  protected get menuClass(): string {
    const single = this.trackCount <= 1 ? 'single' : '';
    return this.castAvailable ? `${single} with-cast` : single;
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
      ${this.casting ? this.castTemplate : nothing}
    </div>`;
  }

  private get transportTemplate(): TemplateResult {
    const multi = this.trackCount > 1;
    return html`<div
      class=${classMap({ transport: true, 'volume-open': this.volumeOpen })}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${multi ? this.trackButtonsTemplate : nothing} ${this.castTemplate}
        ${this.settingsTemplate} ${this.shuffleTemplate} ${this.repeatTemplate}
      </div>
      ${this.timeTemplate}
    </div>`;
  }

  private get waveTemplate(): TemplateResult {
    const { duration } = this.state;
    const time = this.shownTime;
    const url = this.waveformUrl;
    return html`<div class="wave">
      ${url && url !== this.failedWaveformUrl
        ? html`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${url}
            .percentComplete=${duration ? (time / duration) * 100 : 0}
            @waveformerror=${() => (this.failedWaveformUrl = url)}
          ></ia-waveform-progress>`
        : nothing}
      ${this.scrubberTemplate} ${this.loopMarksTemplate}
      ${this.sleepLeftTemplate} ${this.loopChipTemplate}
    </div>`;
  }

  static get styles(): CSSResultGroup {
    return [
      iconBoxStyles,
      controlStyles,
      orderButtonStyles,
      waveStyles,
      chipStyles,
      loopMarkStyles,
      css`
        .sleep-left {
          top: 1px;
          right: 0;
        }

        /* Under the rail, clear of the time left. */
        .loop-chip {
          bottom: 0;
          right: 0;
        }

        .loop-marks {
          --loop-inset--: ${unsafeCSS(
            AUDIO_SEEK_THUMB_WIDTH / 2 + AUDIO_SEEK_THUMB_BORDER,
          )}px;
        }
      `,
      layoutStyles,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-audio-controls': IAAVPlayerAudioControls;
  }
}
