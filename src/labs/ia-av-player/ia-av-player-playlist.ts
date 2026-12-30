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
import { repeat } from 'lit/directives/repeat.js';
import { customElement } from '@src/utils/custom-element';
import { formatDuration } from '@src/utils/format-duration';

import arrowLeftIcon from '@src/icons/arrow-left';
import arrowRightIcon from '@src/icons/arrow-right';
import { iconBox, iconBoxStyles } from '@src/utils/icon-box';

import {
  hasPointerFocus,
  notePointerClick,
  swallowRelease,
} from './av-pointer-focus';
import {
  COLUMNS_PER_PAGE,
  MAX_PAGE_DOTS,
  ROWS_PER_COLUMN,
  TWO_COLUMN_FROM,
} from './constants';
import type { AVListTrack, AVPageChangeDetail } from './models';

const CLOCK = { clock: true };
const PAGE_SIZE = ROWS_PER_COLUMN * COLUMNS_PER_PAGE;

const rowStyles = css`
  :host {
    display: block;
    margin: 10px 25px 0;
    color: var(--av-player-text-color--, #fff);
  }

  .list {
    position: relative;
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

  li button {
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
`;

/* Paging shows only where the list is wide enough to have two columns. */
const pageStyles = css`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${unsafeCSS(TWO_COLUMN_FROM)}px) {
    ol {
      display: grid;
      grid-template-columns: 100%;
      align-content: start;
      height: 350px;
      max-height: none;
    }

    li {
      width: 49%;
      margin: 0 0.5%;
    }

    ol.paged {
      grid-template-columns: none;
      grid-template-rows: repeat(${unsafeCSS(ROWS_PER_COLUMN)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${unsafeCSS(100 / COLUMNS_PER_PAGE)}%;
      overflow: auto hidden;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
    }

    ol.paged::-webkit-scrollbar {
      display: none;
    }

    /* Padding, not margin, so a page's snap point is its column's edge. */
    ol.paged li {
      box-sizing: border-box;
      width: 100%;
      margin: 0;
      padding: 0 1%;
    }

    li.page-start {
      scroll-snap-align: start;
    }

    /* Fills out a short last page, so it can still line up. */
    ol.paged.short-end::after {
      content: '';
      grid-row: 1;
      grid-column: var(--last-column--);
    }

    .paged .title-text,
    .paged .artist {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }

    /* A row with an artist has one line for each. */
    .paged .with-artist .title-text,
    .paged .artist {
      -webkit-line-clamp: 1;
    }

    .arrow {
      position: absolute;
      z-index: 1;
      top: 145px;
      display: grid;
      place-items: center;
      width: 37px;
      height: 27px;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      opacity: 0.6;
      cursor: pointer;
    }

    .arrow[hidden] {
      display: none;
    }

    .arrow:hover,
    .arrow:focus-visible {
      opacity: 1;
    }

    /* Flush with the player's edges, so nothing sticks out of it. */
    .previous {
      left: -25px;
    }

    .next {
      right: -25px;
    }

    .arrow .ia-icon {
      width: 25px;
      height: 25px;
    }

    .pages {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 22px;
      font-size: 13px;
    }

    .dot {
      display: grid;
      place-items: center;
      width: 29px;
      height: 22px;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      cursor: pointer;
    }

    .dot span {
      box-sizing: border-box;
      width: 15px;
      height: 15px;
      border: 1px solid currentColor;
      border-radius: 50%;
    }

    .dot[aria-current] span {
      background: currentColor;
    }
  }
`;

/**
 * The track list of an `<ia-av-player>`. It emits `trackselect` with the
 * chosen track's `index`, and `pagechange` with an `AVPageChangeDetail` when a
 * page control is pressed. Space or Enter on a clicked row emits a cancelable
 * `playtoggle`, and canceling it keeps the key from the row.
 */
@customElement('ia-av-player-playlist')
@localized()
export class IAAVPlayerPlaylist extends LitElement {
  @property({ attribute: false }) tracks: AVListTrack[] = [];

  /** The position of the track that's loaded, or -1 */
  @property({ type: Number }) currentIndex = -1;

  /** Shown for a track with no length */
  @property({ type: String }) unknownLength = '';

  /** The page showing, counted from 0 */
  @state() private page = 0;

  @query('ol') private list?: HTMLOListElement;

  /** The page a scroll is on its way to, so a second press counts from it */
  private target: number | null = null;

  private focusedArrow: Element | null = null;

  private resizeObserver?: ResizeObserver;

  /** Whether the list was laid out sideways at the last resize */
  private sideways?: boolean;

  /** The list's width at the last resize, which its pages are measured by */
  private width = 0;

  private resizeFrame = 0;

  private get paged(): boolean {
    return this.tracks.length > ROWS_PER_COLUMN;
  }

  private get pages(): number {
    return Math.max(1, Math.ceil(this.tracks.length / PAGE_SIZE));
  }

  private get columns(): number {
    return Math.ceil(this.tracks.length / ROWS_PER_COLUMN);
  }

  render(): TemplateResult {
    const shortEnd = this.pages > 1 && this.columns % COLUMNS_PER_PAGE !== 0;
    return html`
      <div class="list">
        ${this.pages > 1 ? this.arrowsTemplate : nothing}
        <ol
          class=${classMap({ paged: this.paged, 'short-end': shortEnd })}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${repeat(
            this.tracks,
            track => track.id,
            (track, index) => this.rowTemplate(track, index),
          )}
        </ol>
      </div>
      ${this.pages > 1 ? this.pagesTemplate : nothing}
    `;
  }

  private rowTemplate(track: AVListTrack, index: number): TemplateResult {
    const current = index === this.currentIndex;
    return html`
      <li class=${classMap({ 'page-start': index % PAGE_SIZE === 0 })}>
        <button
          type="button"
          class=${classMap({ 'with-artist': !!track.artist })}
          aria-current=${current ? 'true' : nothing}
          @click=${(e: MouseEvent) => {
            notePointerClick(e);
            this.select(index);
          }}
          @focus=${() => this.showPageOf(index)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${index + 1}</span>
          <span class="title" title=${this.paged ? track.title : nothing}>
            <span class="title-text">${track.title}</span>
            ${track.artist
              ? html`<span class="artist">${track.artist}</span>`
              : nothing}
          </span>
          <span class="length">
            ${track.duration
              ? formatDuration(track.duration, CLOCK)
              : this.unknownLength}
          </span>
        </button>
      </li>
    `;
  }

  private get arrowsTemplate(): TemplateResult {
    return html`<button
        type="button"
        class="arrow previous"
        aria-label=${msg('Previous page of tracks')}
        ?hidden=${this.page === 0}
        @click=${() => this.press(this.headedFor - 1, 'arrow')}
      >
        ${iconBox(arrowLeftIcon)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${msg('Next page of tracks')}
        ?hidden=${this.page >= this.pages - 1}
        @click=${() => this.press(this.headedFor + 1, 'arrow')}
      >
        ${iconBox(arrowRightIcon)}
      </button>`;
  }

  private get pagesTemplate(): TemplateResult {
    const { pages } = this;
    if (pages > MAX_PAGE_DOTS) {
      return html`<div class="pages">${this.page + 1} / ${pages}</div>`;
    }
    return html`<div class="pages">
      ${Array.from({ length: pages }, (_, i) => {
        const number = i + 1;
        return html`<button
          type="button"
          class="dot"
          aria-label=${msg(str`Page ${number} of ${pages}`)}
          aria-current=${i === this.page ? 'true' : nothing}
          @click=${() => this.press(i, 'dot')}
        >
          <span></span>
        </button>`;
      })}
    </div>`;
  }

  /** Focuses the first row, scrolling the list to it but never the page */
  focusFirstRow(): void {
    const list = this.list;
    const row = list?.querySelector('button');
    if (!list || !row) return;
    list.scrollTop = 0;
    row.focus({ preventScroll: true });
  }

  private select(index: number): void {
    this.dispatchEvent(
      new CustomEvent<{ index: number }>('trackselect', { detail: { index } }),
    );
  }

  private press(page: number, control: AVPageChangeDetail['control']): void {
    if (page === this.headedFor || page < 0 || page >= this.pages) return;
    this.scrollToPage(page, this.motion);
    this.dispatchEvent(
      new CustomEvent<AVPageChangeDetail>('pagechange', {
        detail: { page: page + 1, pages: this.pages, control },
      }),
    );
  }

  private get motion(): ScrollBehavior {
    return matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
  }

  /**
   * The browser's own scroll to a focused row can stop between two pages,
   * where snapping may take the row out of view again.
   */
  private showPageOf(index: number): void {
    if (this.isSideways) {
      this.scrollToPage(Math.floor(index / PAGE_SIZE), 'auto');
    }
  }

  private scrollToPage(page: number, behavior: ScrollBehavior): void {
    const list = this.list;
    if (!list) return;
    const left = page * list.clientWidth;
    // With nowhere to go there's no scroll event to clear a target.
    this.target = Math.abs(list.scrollLeft - left) < 1 ? null : page;
    list.scrollTo({ left, behavior });
  }

  private get headedFor(): number {
    return this.target ?? this.page;
  }

  /** The listener is scrolling by hand */
  private dropTarget(): void {
    this.target = null;
  }

  private syncPage(): void {
    const list = this.list;
    if (!list?.clientWidth) return;
    // A scroll made by a change of width waits for the resize to set it right.
    if (this.sideways && list.clientWidth !== this.width) return;
    this.page = Math.min(
      Math.round(list.scrollLeft / list.clientWidth),
      this.pages - 1,
    );
    if (this.page === this.target) this.target = null;
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (this.hasUpdated) this.watchSize();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
    cancelAnimationFrame(this.resizeFrame);
  }

  firstUpdated(): void {
    this.watchSize();
  }

  private watchSize(): void {
    const list = this.list;
    if (!list) return;
    this.sideways = undefined;
    // Handled a frame later: laying out from inside the report makes the
    // browser log that it couldn't deliver every resize.
    this.resizeObserver ??= new ResizeObserver(() => {
      cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = requestAnimationFrame(() => this.handleResize());
    });
    this.resizeObserver.observe(list);
  }

  private handleResize(): void {
    const width = this.list?.clientWidth;
    // A hidden list can't scroll, so showing it turns to the current row.
    if (!width) {
      this.sideways = undefined;
      return;
    }
    const sideways = this.isSideways;
    const layoutChanged = sideways !== this.sideways;
    const widthChanged = width !== this.width;
    this.sideways = sideways;
    this.width = width;
    if (layoutChanged) {
      this.revealCurrent('auto');
    } else if (sideways && widthChanged) {
      // The scroll offset is in pixels, which now fall on another page.
      this.scrollToPage(this.headedFor, 'auto');
    } else {
      return;
    }
    this.syncPage();
  }

  private get isSideways(): boolean {
    return !!this.list && getComputedStyle(this.list).gridAutoFlow === 'column';
  }

  willUpdate(changed: PropertyValues): void {
    if (changed.has('tracks')) {
      this.page = Math.min(this.page, this.pages - 1);
      this.target = null;
    }
    // Read before rendering, since hiding a focused button can blur it.
    const focused = this.shadowRoot?.activeElement;
    this.focusedArrow = focused?.matches('.arrow') ? focused : null;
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
    // An arrow that goes away hands its focus to the other one.
    if (this.focusedArrow?.matches('[hidden]')) {
      this.shadowRoot
        ?.querySelector<HTMLElement>('.arrow:not([hidden])')
        ?.focus({ preventScroll: true });
    }
    if (changed.has('tracks')) {
      // Set through CSSOM, which a page's `style-src-attr` policy allows.
      this.list?.style.setProperty('--last-column--', String(this.columns + 1));
    }
    if (this.hasNewTracks(changed)) this.revealCurrent('auto');
    else if (changed.has('currentIndex')) this.revealCurrent(this.motion);
    if (changed.has('tracks')) this.syncPage();
  }

  /** Whether the listed tracks have been swapped for different ones */
  private hasNewTracks(changed: PropertyValues): boolean {
    const before = changed.get('tracks') as AVListTrack[] | undefined;
    if (!before?.length) return false;
    return (
      before.length !== this.tracks.length ||
      before.some((track, i) => track.id !== this.tracks[i].id)
    );
  }

  /** Scrolls the list, never the page, so the current row shows */
  private revealCurrent(behavior: ScrollBehavior): void {
    const list = this.list;
    const row = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !row) return;

    if (this.isSideways) {
      this.scrollToPage(
        Math.floor(this.currentIndex / PAGE_SIZE),
        list.classList.contains('paged') ? behavior : 'auto',
      );
      return;
    }
    const listBox = list.getBoundingClientRect();
    const rowBox = row.getBoundingClientRect();
    if (rowBox.top < listBox.top) {
      list.scrollTop -= listBox.top - rowBox.top;
    } else if (rowBox.bottom > listBox.bottom) {
      list.scrollTop += rowBox.bottom - listBox.bottom;
    }
  }

  static get styles(): CSSResultGroup {
    return [iconBoxStyles, rowStyles, pageStyles];
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-playlist': IAAVPlayerPlaylist;
  }
}
