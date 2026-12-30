import { localized, msg } from '@lit/localize';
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
import { keyed } from 'lit/directives/keyed.js';
import { customElement } from '@src/utils/custom-element';

import caretIcon from '@src/icons/caret-open';
import lyricsIcon from '@src/icons/lyrics';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';
import type { IATranscriptView } from '@src/elements/ia-transcript-view/ia-transcript-view';
import {
  TranscriptConfig,
  TranscriptEntryConfig,
} from '@src/elements/ia-transcript-view/models';

import '@src/elements/ia-status-indicator/ia-status-indicator';
import '@src/elements/ia-transcript-view/ia-transcript-view';

import { fetchTimedText } from './av-captions';
import {
  SECONDS_PER_HOUR,
  TRANSCRIPT_LINE_EACH_FROM,
  TRANSCRIPT_LINE_END_TRIM,
} from './constants';
import { parseTimedText } from './timed-text';

/** The file's cues as the transcript view takes them */
function toTranscript(text: string): TranscriptConfig {
  const cues = parseTimedText(text);
  if (!cues.length) throw new Error('No cues in the transcript');
  return new TranscriptConfig(
    cues.map(
      (cue, id) =>
        new TranscriptEntryConfig(
          id,
          cue.start,
          cue.end - TRANSCRIPT_LINE_END_TRIM,
          cue.text,
          false,
        ),
    ),
  );
}

/**
 * The transcript of an `<ia-av-player>`'s current track: a button that opens a
 * panel of its lines. The file is loaded the first time it's opened.
 *
 * It emits `transcripttoggle` (`{ open }`) when the listener opens or closes it,
 * `transcriptpick` (`{ seconds }`) when they choose a line, and
 * `transcripterror` when the file can't be used.
 */
@customElement('ia-av-player-transcript')
@localized()
export class IAAvPlayerTranscript extends LitElement {
  /** The current track's SRT or WebVTT file, if it has one */
  @property({ type: String }) url?: string;

  @property({ type: String }) label = '';

  @property({ type: Boolean }) open = false;

  @property({ type: Number }) currentTime = 0;

  /** The track's length in seconds, 0 when unknown */
  @property({ type: Number }) duration = 0;

  @property({ attribute: false }) load = fetchTimedText;

  /** What loading `url` came to, `null` if it failed */
  @state() private result?: {
    url: string;
    transcript: TranscriptConfig | null;
  };

  @query('.toggle') private toggle?: HTMLButtonElement | null;

  @query('.panel') private panel?: HTMLElement | null;

  private readonly files = new Map<string, Promise<TranscriptConfig>>();

  /** Set while focus is in a panel that the next render empties */
  private refocus = false;

  private async show(url: string): Promise<void> {
    let file = this.files.get(url);
    if (!file) {
      file = this.load(url).then(toTranscript);
      this.files.set(url, file);
      file.catch(() => this.files.delete(url));
    }
    let transcript: TranscriptConfig | null = null;
    try {
      transcript = await file;
    } catch {
      // Shown and reported below.
    }
    // The track may have changed, or the panel closed, in the meantime.
    if (url !== this.url || !this.open || this.result?.url === url) return;
    this.result = { url, transcript };
    if (!transcript) this.dispatchEvent(new CustomEvent('transcripterror'));
  }

  willUpdate(changed: PropertyValues): void {
    if (!changed.has('url') && !changed.has('open')) return;
    // A failure is tried again the next time it's asked for.
    if (changed.has('url') || !this.result?.transcript) this.result = undefined;
    if (changed.has('url')) {
      const focused = this.shadowRoot?.activeElement;
      this.refocus = !!focused && !!this.panel?.contains(focused);
    }
  }

  updated(changed: PropertyValues): void {
    if (this.refocus) {
      this.refocus = false;
      this.toggle?.focus();
    }
    const wanted = changed.has('url') || changed.has('open');
    if (wanted && this.open && this.url && !this.result) {
      void this.show(this.url);
    }
  }

  render(): TemplateResult | typeof nothing {
    if (!this.url) return nothing;
    return html`
      <div class="row">
        <button
          type="button"
          class="toggle"
          aria-expanded=${this.open ? 'true' : 'false'}
          aria-controls="panel"
          @click=${() => this.setOpen(!this.open)}
        >
          ${iconBox(lyricsIcon)}
          <span>${this.label}</span>
          <span class=${classMap({ caret: true, closed: !this.open })}>
            ${iconBox(caretIcon)}
          </span>
        </button>
      </div>
      <div
        class="panel"
        id="panel"
        role="region"
        aria-label=${this.label}
        ?hidden=${!this.open}
        @keydown=${this.handleKeyDown}
      >
        ${this.open ? this.bodyTemplate : nothing}
      </div>
    `;
  }

  private get bodyTemplate(): unknown {
    const { result } = this;
    if (!result || result.url !== this.url) {
      return html`<div class="note" aria-hidden="true">
        <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
      </div>`;
    }
    if (!result.transcript) {
      return html`<div class="note">
        ${msg("The transcript couldn't be loaded.")}
      </div>`;
    }
    // A view of its own for each file, so none keeps another's place.
    const longest = Math.max(this.duration, this.currentTime);
    return keyed(
      result.url,
      html`<ia-transcript-view
        class=${classMap({ hours: longest >= SECONDS_PER_HOUR })}
        .config=${result.transcript}
        .currentTime=${this.currentTime}
        .keyboardNavigation=${true}
        @transcriptEntrySelected=${this.handlePick}
      ></ia-transcript-view>`,
    );
  }

  private setOpen(open: boolean): void {
    this.open = open;
    this.dispatchEvent(
      new CustomEvent('transcripttoggle', { detail: { open } }),
    );
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    this.toggle?.focus();
    this.setOpen(false);
  }

  private handlePick(e: CustomEvent<{ entry: TranscriptEntryConfig }>): void {
    const view = e.currentTarget as IATranscriptView;
    this.dispatchEvent(
      new CustomEvent('transcriptpick', {
        detail: { seconds: e.detail.entry.start },
      }),
    );
    // The view stops following once this event has been handled.
    queueMicrotask(() => (view.autoScroll = true));
  }

  static get styles(): CSSResultGroup {
    return [
      iconBoxStyles,
      css`
        :host {
          display: block;
        }

        .row {
          display: flex;
          align-items: center;
          height: 38px;
        }

        .toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 32px;
          margin-left: 12px;
          padding: 0 6px;
          border: 0;
          background: none;
          color: var(--av-player-text-color--, #fff);
          font-family: inherit;
          font-size: 16px;
          cursor: pointer;
        }

        .toggle:focus-visible {
          outline: 2px solid var(--av-player-focus-color--, #5b9dff);
        }

        .toggle .ia-icon {
          width: 20px;
          height: 20px;
        }

        .toggle .caret .ia-icon {
          display: block;
          width: 12px;
          height: 6px;
        }

        .caret.closed {
          transform: rotate(180deg);
        }

        .panel {
          /* The player's color, else the page's for any transcript. */
          --av-player-transcript-text-color--: var(
            --ia-theme-av-player-transcript-text-color,
            var(--ia-theme-transcript-normal-text-color, #999)
          );
          box-sizing: border-box;
          width: calc(100% - 24px);
          margin: 0 0 8px 14px;
          padding: 10px;
          border: 1px solid
            var(
              --ia-theme-av-player-transcript-border-color,
              rgba(255, 255, 255, 0.2)
            );
          border-radius: 4px;
          background: var(
            --ia-theme-av-player-transcript-background-color,
            rgba(0, 0, 0, 0.85)
          );
          color: var(--av-player-transcript-text-color--);
          font-size: 16px;
          line-height: 23px;
        }

        ia-transcript-view,
        .note {
          height: var(--ia-theme-av-player-transcript-height, 175px);
        }

        ia-transcript-view {
          display: block;
          --ia-theme-transcript-height: var(
            --ia-theme-av-player-transcript-height,
            175px
          );
          --ia-theme-transcript-normal-text-color: var(
            --av-player-transcript-text-color--
          );
          /* Each width holds its longest time and a gap before the lines. */
          --ia-theme-transcript-time-column-width: 50px;
          --ia-theme-transcript-time-line-height: 23px;
          --ia-theme-transcript-auto-scroll-button-width: 190px;
        }

        @container (min-width: ${unsafeCSS(TRANSCRIPT_LINE_EACH_FROM)}px) {
          ia-transcript-view {
            --ia-theme-transcript-entry-display: block;
          }
        }

        /* Room for times with hours, up to 99:59:59. */
        ia-transcript-view.hours {
          --ia-theme-transcript-time-column-width: 75px;
        }

        .note {
          display: grid;
          place-content: center;
        }

        ia-status-indicator {
          width: 24px;
          height: 24px;
          --indicator-width--: 24px;
          --loading-ring-color--: var(--av-player-icon-active-color--, #fff);
        }
      `,
    ];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-transcript': IAAvPlayerTranscript;
  }
}
