import type {
  CSSResultGroup,
  PropertyValues,
  SVGTemplateResult,
  TemplateResult,
} from 'lit';
import { css, unsafeCSS, html, LitElement, nothing, svg } from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { localized, msg } from '@lit/localize';

import themeStyles from '@src/themes/theme-styles';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

import audioIcon from '@src/icons/mediatype-audio';
import collectionIcon from '@src/icons/mediatype-collection';
import etreeIcon from '@src/icons/mediatype-etree';
import imagesIcon from '@src/icons/mediatype-images';
import searchIcon from '@src/icons/search';
import softwareIcon from '@src/icons/mediatype-software';
import textsIcon from '@src/icons/mediatype-texts';
import tvIcon from '@src/icons/mediatype-tv';
import videoIcon from '@src/icons/mediatype-video';
import webIcon from '@src/icons/mediatype-web';

/** How long a mode change takes to fade. Drives both the CSS and the timer. */
const FADE_DURATION_MS = 250;

/** One layer per mode, always rendered in this order. See render(). */
const LAYER_ORDER: LoadingStatus[] = ['ready', 'loading', 'success', 'error'];

export type LoadingStatus = 'ready' | 'loading' | 'success' | 'error';

/**
 * The mediatype glyphs this element ships. These are *icon* names, which do not
 * map one-to-one onto archive.org mediatype values — a consumer holding a
 * `MediaType` translates at its own call site (e.g. `movies` -> `video`).
 */
export type MediaTypeIcon =
  | 'audio'
  | 'collection'
  | 'etree'
  | 'images'
  | 'search'
  | 'software'
  | 'texts'
  | 'tv'
  | 'video'
  | 'web';

const MEDIATYPE_ICONS: Record<MediaTypeIcon, SVGTemplateResult> = {
  audio: audioIcon,
  collection: collectionIcon,
  etree: etreeIcon,
  images: imagesIcon,
  search: searchIcon,
  software: softwareIcon,
  texts: textsIcon,
  tv: tvIcon,
  video: videoIcon,
  web: webIcon,
};

/**
 * Renders an SVG indicator, which defaults to an animated circular indicator.
 *
 * In `loading` mode the middle of the ring resolves in this order:
 *   1. slotted `icon` content
 *   2. the `mediatype` glyph
 *   3. nothing, when `hideDots` is set
 *   4. three animated dots (the default)
 */
@customElement('ia-status-indicator')
@localized()
export class IAStatusIndicator extends LitElement {
  /* An optional title to use for the loading state of the indicator. Will be used for screen readers. Defaults to "Loading...". */
  @property({ type: String }) loadingTitle?: string;

  /* An optional title to use for the success state of the indicator. Will be used for screen readers. Defaults to "Success". */
  @property({ type: String }) successTitle?: string;

  /* An optional title to use for the error state of the indicator. Will be used for screen readers. Defaults to "Error". */
  @property({ type: String }) errorTitle?: string;

  /* The state of the indicator that should be shown */
  @property({ type: String }) mode: LoadingStatus = 'loading';

  /* An optional mediatype glyph to render in the middle of the loading ring */
  @property({ type: String }) mediatype?: MediaTypeIcon;

  /* Renders a bare ring, with no dots in the middle. Ignored when a center icon is present. */
  @property({ type: Boolean }) hideDots = false;

  /**
   * How long, in milliseconds, the indicator may stay in `loading` before it
   * shows a "taking longer than usual" note and fires `loadingSlow`. 0 turns
   * the note off.
   */
  @property({ type: Number, attribute: 'slow-after' }) slowAfter = 0;

  /* Overrides the default text of the slow note. Defaults to "Taking longer than usual...". */
  @property({ type: String, attribute: 'slow-message' }) slowMessage?: string;

  /* Shows a Retry button in `error` mode. The button fires `retryRequested`; the element doesn't change mode itself. */
  @property({ type: Boolean }) retryable = false;

  /* Overrides the label of the Retry button. Defaults to "Retry". */
  @property({ type: String, attribute: 'retry-label' }) retryLabel?: string;

  /* Optional visible text shown under the icon in `error` mode */
  @property({ type: String, attribute: 'error-message' }) errorMessage?: string;

  /**
   * Reflects whether the slow note is showing, for styling. Set by the
   * element itself.
   */
  @property({ type: Boolean, reflect: true }) slow = false;

  /* Whether a consumer has slotted their own center icon */
  @state() private hasSlottedIcon = false;

  /* The modes still fading out after a change. More than one when changes overlap. */
  @state() private _outgoingModes: ReadonlySet<LoadingStatus> = new Set();

  /* Set once the first render is done, so the element doesn't fade in on mount */
  @state() private _canAnimate = false;

  /* One per outgoing mode, clearing it once its own fade is over */
  private _fadeTimers = new Map<LoadingStatus, ReturnType<typeof setTimeout>>();

  /* Counts down to the slow note while loading */
  private _slowTimer?: ReturnType<typeof setTimeout>;

  render(): TemplateResult {
    // Every mode has its own layer element that never moves, whatever order
    // the changes come in. Moving an element cancels the transition it's in
    // the middle of, so a layer partway through a fade would snap to its end
    // value. A layer only has content while it's on screen.
    return html`
      <div
        class="layers ${this._canAnimate ? 'animate' : ''}"
        aria-busy=${this.usesStates && this.mode === 'loading'
          ? 'true'
          : nothing}
      >
        ${LAYER_ORDER.map(mode => this.layerTemplate(mode))}
      </div>
      ${this.messagesTemplate}
    `;
  }

  /**
   * The text and Retry button under the indicator. Only rendered when one of
   * the opt-in props is in use, so existing usages keep their shadow tree.
   * The polite live region stays in the DOM from the start so that the notes
   * added to it are announced.
   */
  private get messagesTemplate(): TemplateResult | typeof nothing {
    if (!this.usesStates) return nothing;

    const isSlow = this.mode === 'loading' && this.slow;
    const isError = this.mode === 'error';

    return html`
      <div class="messages">
        <div class="announcer" role="status" aria-live="polite">
          ${isSlow
            ? html`<p class="message slow-message">
                ${this.slowMessage ?? msg('Taking longer than usual...')}
              </p>`
            : nothing}
          ${isError && this.errorMessage
            ? html`<p class="message error-message">${this.errorMessage}</p>`
            : nothing}
        </div>
        ${isError && this.retryable
          ? html`<button
              type="button"
              class="retry-button"
              @click=${this.handleRetryClick}
            >
              ${this.retryLabel ?? msg('Retry')}
            </button>`
          : nothing}
      </div>
    `;
  }

  /** Whether any of the opt-in slow, error or retry props is in use */
  private get usesStates(): boolean {
    return this.slowAfter > 0 || !!this.errorMessage || this.retryable;
  }

  private handleRetryClick(): void {
    this.dispatchEvent(
      new CustomEvent('retryRequested', { bubbles: true, composed: true }),
    );
  }

  /**
   * Starts (or restarts) the slow countdown when the element is loading and
   * has a `slowAfter`; otherwise clears it and hides the note.
   */
  private syncSlowTimer(): void {
    clearTimeout(this._slowTimer);
    this._slowTimer = undefined;
    this.slow = false;

    if (this.mode !== 'loading' || !(this.slowAfter > 0) || !this.isConnected) {
      return;
    }

    this._slowTimer = setTimeout(() => {
      this._slowTimer = undefined;
      this.slow = true;
      this.dispatchEvent(
        new CustomEvent('loadingSlow', { bubbles: true, composed: true }),
      );
    }, this.slowAfter);
  }

  /**
   * One mode's artwork, stacked in the same cell as the other layers so that
   * a mode change fades between them. At rest only the active layer has
   * content; an outgoing one is emptied as soon as its fade is over, so the
   * shadow tree holds a single mode's markup and a single `<title>`.
   */
  private layerTemplate(mode: LoadingStatus): TemplateResult {
    // `mode` is a public string attribute, so a consumer can hand us anything.
    // An unrecognised one matches no layer and draws nothing.
    const isActive = mode === this.mode;
    const isOutgoing = !isActive && this._outgoingModes.has(mode);
    const state = isActive ? 'active' : isOutgoing ? 'outgoing' : '';

    return html`<div
      class="layer ${state}"
      aria-hidden=${isActive ? nothing : 'true'}
    >
      ${isActive || isOutgoing ? this.modeTemplate(mode) : nothing}
    </div>`;
  }

  private modeTemplate(mode: LoadingStatus): TemplateResult {
    switch (mode) {
      case 'ready':
        return this.placeholderTemplate;
      case 'loading':
        return this.loadingIndicatorTemplate;
      case 'success':
        return this.successIndicatorTemplate;
      case 'error':
        return this.errorIndicatorTemplate;
    }
  }

  connectedCallback(): void {
    super.connectedCallback();
    // The first connect is handled by willUpdate, once the props are set.
    if (this.hasUpdated) this.syncSlowTimer();
  }

  willUpdate(changedProps: PropertyValues): void {
    // A slowAfter change while the note is showing leaves it alone, so
    // loadingSlow still fires once per loading entry.
    if (
      changedProps.has('mode') ||
      (changedProps.has('slowAfter') && !this.slow)
    ) {
      this.syncSlowTimer();
    }

    if (!changedProps.has('mode')) return;
    // Hold on to the mode we're leaving so both can be on screen together for
    // the length of the fade.
    const previous = changedProps.get('mode') as LoadingStatus | undefined;
    if (previous === undefined || previous === this.mode) return;

    // The mode coming back in may still be fading out from an earlier change.
    // Its layer just turns around, so it's no longer outgoing.
    this.stopFadingOut(this.mode);

    this._outgoingModes = new Set(this._outgoingModes).add(previous);
    clearTimeout(this._fadeTimers.get(previous));
    this._fadeTimers.set(
      previous,
      setTimeout(() => this.stopFadingOut(previous), FADE_DURATION_MS),
    );
  }

  private stopFadingOut(mode: LoadingStatus): void {
    clearTimeout(this._fadeTimers.get(mode));
    this._fadeTimers.delete(mode);
    if (!this._outgoingModes.has(mode)) return;

    const outgoing = new Set(this._outgoingModes);
    outgoing.delete(mode);
    this._outgoingModes = outgoing;
  }

  firstUpdated(): void {
    // Fading applies to mode changes, not to the element appearing. Waiting a
    // frame is what makes that true: enabling it inline would put the
    // transition in the element's very first computed style, and it would
    // fade up from nothing on mount.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        this._canAnimate = true;
      });
    });
  }

  disconnectedCallback(): void {
    this._fadeTimers.forEach(timer => clearTimeout(timer));
    this._fadeTimers.clear();
    clearTimeout(this._slowTimer);
    this._slowTimer = undefined;
    this.slow = false;
    // Nothing reschedules these timers, so leaving the modes set would strand
    // the outgoing layers on reconnect.
    this._outgoingModes = new Set();
    super.disconnectedCallback();
  }

  /**
   * The `ready` state: reserves the indicator's space without drawing, so a
   * consumer's layout doesn't shift once the indicator appears.
   */
  private get placeholderTemplate(): TemplateResult {
    return html`<div class="placeholder"></div>`;
  }

  /**
   * The glyph for the current mediatype, if it maps to one we ship.
   *
   * Unmapped values (e.g. archive.org's `account` or `data`) resolve to
   * undefined and degrade to the default dots.
   */
  private get mediatypeGlyph(): SVGTemplateResult | undefined {
    if (!this.mediatype) return undefined;
    return MEDIATYPE_ICONS[this.mediatype];
  }

  /** Whether the middle of the ring is occupied by a glyph rather than dots */
  private get hasCenterIcon(): boolean {
    return this.hasSlottedIcon || !!this.mediatypeGlyph;
  }

  /**
   * A circular loading indicator to render when processing.
   *
   * Two ring geometries are kept deliberately: the original 120x120 ring is
   * tuned for the dots, and the roomier 100x100 ring leaves space for a center
   * glyph. Keeping both means existing consumers see no visual change.
   */
  private get loadingIndicatorTemplate(): TemplateResult {
    const hasCenterIcon = this.hasCenterIcon;
    return html`
      <div class="indicator">
        ${hasCenterIcon ? this.iconRingSvg : this.dottedRingSvg}
        <span class="center" ?hidden=${!hasCenterIcon}>
          <slot name="icon" @slotchange=${this.handleIconSlotChange}>
            ${this.mediatypeIconTemplate}
          </slot>
        </span>
      </div>
    `;
  }

  /** The original ring, with the three animated dots in the middle */
  private get dottedRingSvg(): SVGTemplateResult {
    return svg`
      <svg
        class="loading-indicator"
        viewBox="0 0 120 120"
        preserveAspectRatio="none"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        role="status"
      >
        <title>${this.loadingTitle ?? msg('Loading...')}</title>
        <g stroke="none" stroke-width="1" fill-rule="evenodd">
          <path
            class="loading-ring"
            d="M60,10 C69.8019971,10 78.9452178,12.8205573 86.6623125,17.6943223 L76.4086287,27.9484118 C71.4880919,25.4243078 65.9103784,24 60,24 C40.117749,24 24,40.117749 24,60 C24,79.882251 40.117749,96 60,96 C79.882251,96 96,79.882251 96,60 C96,53.3014663 94.1704984,47.0302355 90.9839104,41.6587228 L101.110332,31.5326452 C106.715332,39.6116982 110,49.4222615 110,60 C110,87.6142375 87.6142375,110 60,110 C32.3857625,110 10,87.6142375 10,60 C10,32.3857625 32.3857625,10 60,10 Z"
          ></path>
          <g
            class="loading-dots ${this.hideDots ? 'hidden' : ''}"
            transform="translate(40.000000, 55.000000)"
          >
            <circle id="left-dot" cx="5" cy="5" r="5"></circle>
            <circle id="middle-dot" cx="20" cy="5" r="5"></circle>
            <circle id="right-dot" cx="35" cy="5" r="5"></circle>
          </g>
        </g>
      </svg>
    `;
  }

  /** The roomier ring, used when a glyph occupies the middle */
  private get iconRingSvg(): SVGTemplateResult {
    return svg`
      <svg
        class="loading-indicator icon-ring"
        viewBox="0 0 100 100"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        role="status"
      >
        <title>${this.loadingTitle ?? msg('Loading...')}</title>
        <g fill-rule="evenodd">
          <path
            class="loading-ring"
            fill-rule="nonzero"
            d="m17.8618849 11.6970233c18.5864635-15.59603144 45.6875867-15.59603102 64.2740497.000001 1.9271446 1.6170806 2.1785128 4.4902567.5614466 6.4174186-1.6170661 1.9271618-4.4902166 2.1785323-6.4173612.5614517-15.1996922-12.75416882-37.3625282-12.75416916-52.5622206-.000001-15.19969387 12.7541707-19.04823077 34.5805019-9.1273354 51.7641499 9.9208955 17.183646 30.7471499 24.7638499 49.3923323 17.9774983 18.6451823-6.7863521 29.7266014-25.9801026 26.2811129-45.5206248-.436848-2.4775114 1.2174186-4.8400696 3.6949079-5.2769215 2.4774893-.4368518 4.8400264 1.2174296 5.2768744 3.694941 4.2132065 23.8945096-9.3373563 47.3649806-32.137028 55.6634567-22.799672 8.2984758-48.2663986-.9707372-60.39785211-21.9832155-12.1314534-21.012481-7.42539173-47.7021198 11.16107351-63.2981544z"
          ></path>
        </g>
      </svg>
    `;
  }

  /**
   * The bundled mediatype glyph. The generated svg is decorative
   * (`aria-hidden`); this component supplies the size and paint.
   */
  private get mediatypeIconTemplate(): TemplateResult | typeof nothing {
    const glyph = this.mediatypeGlyph;
    if (!glyph) return nothing;

    return iconBox(glyph);
  }

  private handleIconSlotChange(e: Event): void {
    const slot = e.target as HTMLSlotElement;
    this.hasSlottedIcon = slot.assignedNodes({ flatten: false }).length > 0;
  }

  /** A check mark to render on success */
  private get successIndicatorTemplate(): TemplateResult {
    return html`
      <svg
        class="success-indicator"
        viewBox="0 0 120 120"
        preserveAspectRatio="none"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        role="status"
      >
        <title>${this.successTitle ?? msg('Success')}</title>
        <g stroke="none" stroke-width="1" fill-rule="evenodd">
          <path
            class="success-icon"
            d="M60,10 C70.5816709,10 80.3955961,13.2871104 88.4763646,18.8959201 L78.3502633,29.0214223 C72.9767592,25.8315427 66.7022695,24 60,24 C40.117749,24 24,40.117749 24,60 C24,79.882251 40.117749,96 60,96 C79.882251,96 96,79.882251 96,60 L95.995,59.46 L108.327675,47.128668 C109.350926,50.9806166 109.925886,55.015198 109.993301,59.1731586 L110,60 C110,87.6142375 87.6142375,110 60,110 C32.3857625,110 10,87.6142375 10,60 C10,32.3857625 32.3857625,10 60,10 Z"
          ></path>
          <polygon
            class="success-icon"
            transform="translate(75.000000, 41.500000) rotate(44.000000) translate(-75.000000, -41.500000) "
            points="96 85 54 85 54 65 76 64.999 76 -2 96 -2"
          ></polygon>
        </g>
      </svg>
    `;
  }

  /** An "!" to render on error */
  private get errorIndicatorTemplate(): TemplateResult {
    return html`
      <svg
        class="error-indicator"
        viewBox="0 0 120 120"
        preserveAspectRatio="none"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        role="status"
      >
        <title>${this.errorTitle ?? msg('Error')}</title>
        <path
          class="error-icon"
          d="m56.4612493 8.80450354 41.8901185 75.94632926c1.7706782 2.8433173 2.1150372 5.2623412 1.0330766 7.2570716-1.0819604 1.9947304-3.26978 2.9920956-6.5634587 2.9920956h-85.69973905c-3.29367873 0-5.46954894-.9973652-6.52761065-2.9920956-1.0580617-1.9947304-.70175345-4.4137543 1.06892476-7.2570716l41.89011844-75.12308969c1.8184757-2.84331737 3.9693609-4.37738627 6.4526556-4.60220671s4.6341799 1.03483527 6.4526556 3.77896714zm28.5387507 75.19549646-35.037482-62-34.962518 62zm-31-34.7484359v-10.2515641h-8v10.2515641l2.089172 14.7484359h3.8184713zm-8 19.7484359v8h8v-8z"
        />
      </svg>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      iconBoxStyles,
      css`
        :host {
          --indicator-width--: var(--icon-width);

          /* Loading */
          --loading-ring-color--: var(--primary-text-color);
          --loading-dot-color--: var(--primary-text-color);
          --loading-icon-color--: var(--primary-text-color);

          /* Success */
          --success-icon-color--: var(--color-success);

          /* Error */
          --error-icon-color--: var(--color-danger);

          display: inline-block;
          width: var(--indicator-width--);
        }

        /* Every mode occupies the same cell, so the element keeps one size */
        .layers {
          display: grid;
        }

        .layer {
          grid-area: 1 / 1;
          opacity: 0;
        }

        .animate .layer {
          transition: opacity ${unsafeCSS(FADE_DURATION_MS)}ms ease-out;
        }

        .layer.active {
          opacity: 1;
        }

        /* A ring on its way out would otherwise keep animating unseen */
        .layer.outgoing .loading-ring,
        .layer.outgoing .loading-dots > * {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate .layer {
            transition: none;
          }
        }

        /*
         * Centered under the indicator without adding to the host's width: the
         * zero-width column lets its children overflow evenly on both sides.
         */
        .messages {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 0;
          margin-inline: auto;
        }

        .messages > *,
        .announcer > .message {
          width: max-content;
          /* A measure for a short note, which no size token covers */
          max-width: min(calc(288 * var(--ia-unit, 1px)), 90vw);
          box-sizing: border-box;
        }

        .message {
          margin: var(--ia-space-2--) 0 0;
          font-size: var(--ia-font-size-md--);
          line-height: var(--ia-font-line-height-tight--);
          text-align: center;
          color: var(--primary-text-color);
          animation: message-in var(--ia-motion-duration-base--)
            var(--ia-motion-easing-enter--);
        }

        .retry-button {
          width: auto;
          margin-top: var(--ia-space-2--);
          padding: var(--ia-space-1--) var(--ia-space-3--);
          font: inherit;
          font-size: var(--ia-font-size-md--);
          color: var(--primary-text-color);
          background: transparent;
          border: var(--ia-size-border-width--) solid currentColor;
          border-radius: var(--ia-radius-default--);
          cursor: pointer;
        }

        .retry-button:focus-visible {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus--);
          outline-offset: var(--ia-size-focus-ring-offset--);
        }

        @media (prefers-reduced-motion: reduce) {
          .message {
            animation: none;
          }
        }

        @keyframes message-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .placeholder {
          height: var(--indicator-width--);
        }

        /* Stacks the center glyph over the ring */
        .indicator {
          position: relative;
          display: block;
        }

        .indicator > svg {
          display: block;
          width: 100%;
          height: auto;
        }

        .center {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
        }

        .center[hidden] {
          display: none;
        }

        /*
         * Sized to fit within the icon ring's inner diameter. The glyph paints
         * with currentColor, so it recolors with the ring.
         */
        .ia-icon {
          width: 50%;
          height: 50%;
          color: var(--loading-icon-color--);
        }

        /* Block, so the svg isn't padded out by the line box it would sit in */
        .success-indicator,
        .error-indicator {
          display: block;
        }

        .success-icon {
          fill: var(--success-icon-color--);
        }

        .error-icon {
          fill: var(--error-icon-color--);
        }

        .loading-ring {
          fill: var(--loading-ring-color--);
          animation: rotate 1.3s infinite linear;
          transform-origin: 50px 50px;
          transform-box: fill-box;
        }

        .loading-dots {
          fill: var(--loading-dot-color--);
          transition: opacity 0.25s ease-out;
        }

        .loading-dots.hidden {
          display: none;
        }

        .loading-dots > * {
          opacity: 0;
          animation: dot 1.3s infinite;
        }

        .loading-dots #left-dot {
          animation-delay: 0.2s;
        }

        .loading-dots #middle-dot {
          animation-delay: 0.4s;
        }

        .loading-dots #right-dot {
          animation-delay: 0.6s;
        }

        @keyframes rotate {
          0% {
            transform: rotate(-360deg);
          }
          100% {
            /* This frame is supposed to be inferred, but Safari doesn't rotate it unless we're explicit */
            transform: rotate(0deg);
          }
        }

        @keyframes dot {
          0% {
            opacity: 0;
          }
          25% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-status-indicator': IAStatusIndicator;
  }
}
