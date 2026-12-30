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
import { property, query } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { repeat } from 'lit/directives/repeat.js';
import { customElement } from '@src/utils/custom-element';
import { formatDuration } from '@src/utils/format-duration';

import {
  hasPointerFocus,
  notePointerClick,
  swallowRelease,
} from './av-pointer-focus';
import { SINGLE_COLUMN_MAX_TRACKS, TWO_COLUMN_FROM } from './constants';
import type { AvTrack } from './models';

const CLOCK = { clock: true };

/**
 * The track list of an `<ia-av-player>`. It emits `trackselect` with the
 * chosen track's `index`. Space or Enter on a clicked row emits a cancelable
 * `playtoggle`, and canceling it keeps the key from the row.
 */
@customElement('ia-av-player-playlist')
export class IAAvPlayerPlaylist extends LitElement {
  @property({ attribute: false }) tracks: AvTrack[] = [];

  /** The position of the track that's loaded, or -1 */
  @property({ type: Number }) currentIndex = -1;

  @query('ol') private list?: HTMLOListElement;

  render(): TemplateResult {
    const columns = this.columns;
    return html`
      <ol class=${classMap({ columns: columns === 2 })}>
        ${repeat(
          this.tracks,
          track => track.id,
          (track, index) => this.rowTemplate(track, index),
        )}
      </ol>
    `;
  }

  private get columns(): number {
    return this.tracks.length > SINGLE_COLUMN_MAX_TRACKS ? 2 : 1;
  }

  private rowTemplate(track: AvTrack, index: number): TemplateResult {
    const current = index === this.currentIndex;
    return html`
      <li>
        <button
          type="button"
          aria-current=${current ? 'true' : nothing}
          @click=${(e: MouseEvent) => {
            notePointerClick(e);
            this.select(index);
          }}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${index + 1}</span>
          <span class="title">
            ${track.title}
            ${track.artist
              ? html`<span class="artist">${track.artist}</span>`
              : nothing}
          </span>
          <span class="length">
            ${track.duration ? formatDuration(track.duration, CLOCK) : ''}
          </span>
        </button>
      </li>
    `;
  }

  private select(index: number): void {
    this.dispatchEvent(
      new CustomEvent<{ index: number }>('trackselect', { detail: { index } }),
    );
  }

  private handleRowKey(e: KeyboardEvent): void {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== ' ' && e.key !== 'Enter') return;
    if (!hasPointerFocus(e.currentTarget ?? undefined)) return;

    const toggle = new CustomEvent('playtoggle', { cancelable: true });
    if (this.dispatchEvent(toggle)) return;
    e.preventDefault();
    e.stopPropagation();
    swallowRelease(e);
  }

  updated(changed: PropertyValues): void {
    // Set through CSSOM, which a page's `style-src-attr` policy allows.
    const rows = Math.ceil(this.tracks.length / this.columns);
    this.list?.style.setProperty('--rows--', String(rows));
    if (changed.has('currentIndex')) this.revealCurrent();
  }

  /** Scrolls the list, never the page, so the current row shows */
  private revealCurrent(): void {
    const list = this.list;
    const row = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !row) return;

    const listBox = list.getBoundingClientRect();
    const rowBox = row.getBoundingClientRect();
    if (rowBox.top < listBox.top) {
      list.scrollTop -= listBox.top - rowBox.top;
    } else if (rowBox.bottom > listBox.bottom) {
      list.scrollTop += rowBox.bottom - listBox.bottom;
    }
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        display: block;
        margin: 10px 25px 0;
        color: var(--av-player-text-color--, #fff);
      }

      ol {
        list-style: none;
        margin: 0;
        padding: 0;
        max-height: 280px;
        overflow-y: auto;
      }

      li {
        display: flex;
      }

      button {
        display: grid;
        grid-template-columns: 9% 60% 1fr;
        /* The row's text sits in its middle, with every column top aligned. */
        align-content: center;
        align-items: start;
        width: 100%;
        min-height: 40px;
        box-sizing: border-box;
        padding: 0;
        border: 3px solid transparent;
        border-radius: 5px;
        background: none;
        color: inherit;
        font-family: inherit;
        font-size: 13.3px;
        line-height: 15px;
        text-align: left;
        cursor: pointer;
      }

      button[aria-current] {
        border-color: var(--av-player-selected-track-color--, #00a1dd);
      }

      button:focus-visible {
        outline: 2px solid var(--av-player-focus-color--, #5b9dff);
        outline-offset: -2px;
      }

      /* Some browsers ring a clicked row once any key is pressed. */
      button[data-pointer-focus]:focus-visible {
        outline: none;
      }

      .number,
      .length {
        box-sizing: border-box;
        padding-right: 10px;
        text-align: right;
        font-weight: 100;
      }

      .title {
        padding-left: 3px;
        overflow-wrap: anywhere;
      }

      .artist {
        display: block;
        font-weight: 100;
      }

      @container (min-width: ${unsafeCSS(TWO_COLUMN_FROM)}px) {
        ol {
          display: grid;
          grid-template-columns: 100%;
          align-content: start;
          height: 350px;
          max-height: none;
        }

        ol.columns {
          grid-template-columns: 50% 50%;
          grid-template-rows: repeat(var(--rows--), max-content);
          grid-auto-flow: column;
        }

        li {
          width: 49%;
          margin: 0 0.5%;
        }

        ol.columns li {
          width: 98%;
          margin: 0 1%;
        }
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-playlist': IAAvPlayerPlaylist;
  }
}
