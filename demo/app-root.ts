import { html, LitElement, nothing, type TemplateResult } from 'lit';
import { query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { html as staticHtml, literal } from 'lit/static-html.js';
import { customElement } from '@src/utils/custom-element';
// unsafeHTML is needed to render dynamic custom-element tag names;
// Lit's html`` tag cannot render variable tag names directly.
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

import { HASH_PREFIX, tagFromHash } from './element-hash';
import { displayName } from './nav-names';
import {
  ELEMENT_GROUPS,
  groupEntries,
  type NavGroup,
  type NavTier,
  SERVICE_GROUPS,
} from './nav-groups';
import { type NavSort, readNavSort, writeNavSort } from './nav-sort';
import {
  type DemoLocale,
  getLocale,
  localeFromUrl,
  setLocale,
  writeLocaleToUrl,
} from './demo-localization';
import iaLogo from '../icons/ia-logo.svg';
import { renderTiles } from './tiles/home';

// Globbed without `eager`, so the keys give us the full element list at build
// time while each module is only fetched when its story is displayed.
const storyLoaders = import.meta.glob([
  '../src/elements/**/*-story.ts',
  '../src/labs/**/*-story.ts',
  '../src/services/**/*-story.ts',
]);

interface StoryEntry {
  /** The component's tag name, e.g. `ia-button`. */
  tag: string;
  /** What people see the element called, e.g. `Button`. */
  name: string;
  /** The story wrapper's tag name, e.g. `ia-button-story`. */
  storyTag: string;
  /** Anchor id and hash fragment, e.g. `elem-ia-button`. */
  id: string;
  labs: boolean;
  /** Whether this is a service, which has no UI and gets its own group. */
  service: boolean;
  load: () => Promise<unknown>;
}

type LoadState = 'loading' | 'loaded' | 'error';

// Unsorted: groupEntries orders each group.
const storyEntries: StoryEntry[] = Object.keys(storyLoaders).map(path => {
  const parts = path.split('/');
  const filename = parts[parts.length - 1]; // e.g. "ia-button-story.ts"
  const tag = filename.replace(/-story\.ts$/, '');
  return {
    tag,
    name: displayName(tag),
    storyTag: `${tag}-story`,
    id: `${HASH_PREFIX}${tag}`,
    labs: path.includes('/src/labs/'),
    service: path.includes('/src/services/'),
    load: storyLoaders[path],
  };
});

/**
 * The nav's sections, in order, with what each holds and how it can be split.
 * Production elements and services split into groups by what they are; Labs
 * is short enough to stay one list either way.
 */
const TIER_SOURCES = [
  {
    heading: 'Production-Ready',
    entries: storyEntries.filter(e => !e.labs && !e.service),
    groups: ELEMENT_GROUPS,
  },
  {
    heading: 'Labs 🧪',
    entries: storyEntries.filter(e => e.labs),
  },
  {
    heading: 'Services',
    entries: storyEntries.filter(e => e.service),
    groups: SERVICE_GROUPS,
  },
];

function buildTiers(sort: NavSort): NavTier<StoryEntry>[] {
  return TIER_SOURCES.map(({ heading, entries, groups }) => ({
    heading,
    groups: groupEntries(entries, sort === 'category' ? groups : undefined),
  }));
}

/** The nav's sections for each sort: in their groups, or A–Z. */
export const NAV_TIERS: Readonly<
  Record<NavSort, readonly NavTier<StoryEntry>[]>
> = {
  category: buildTiers('category'),
  alpha: buildTiers('alpha'),
};

function tierEntries(tier: NavTier<StoryEntry>): StoryEntry[] {
  return tier.groups.flatMap(group => group.entries);
}

// The order the phone layout's arrows step through, which follows the nav.
const ALL_ENTRIES: Readonly<Record<NavSort, readonly StoryEntry[]>> = {
  category: NAV_TIERS.category.flatMap(tierEntries),
  alpha: NAV_TIERS.alpha.flatMap(tierEntries),
};

/**
 * Resolves a URL hash to the element it opens, or undefined for the home
 * grid. Hashes naming an unknown element also get the grid, so links to
 * renamed or removed elements still land somewhere useful.
 */
function entryFromHash(hash: string): StoryEntry | undefined {
  const tag = tagFromHash(hash);
  return storyEntries.find(e => e.tag === tag);
}

/**
 * The width at or below which the demo switches to its phone layout. The
 * sidebar is a fixed 200px, which on a phone leaves too little room to look at
 * an element in, so the phone layout drops it for a bar along the bottom to
 * step between elements. Exported so the tests can pin
 * the query rather than guess at the width the test browser gives them.
 */
export const NARROW_VIEWPORT = '(max-width: 640px)';

/** Where the sidebar's width is remembered, as a bare number of pixels. */
const SIDEBAR_WIDTH_KEY = 'ia-elements-demo-sidebar-width';
export const SIDEBAR_DEFAULT_WIDTH = 200;
export const SIDEBAR_MIN_WIDTH = 140;
export const SIDEBAR_MAX_WIDTH = 480;
const SIDEBAR_KEY_STEP = 16;
const SIDEBAR_KEY_STEP_LARGE = 64;

/** The most the sidebar is allowed here: the limit, or 35% of a narrow window. */
function sidebarMaxWidth(): number {
  return Math.max(
    SIDEBAR_MIN_WIDTH,
    Math.min(SIDEBAR_MAX_WIDTH, Math.floor(window.innerWidth * 0.35)),
  );
}

function clampSidebarWidth(width: number): number {
  return Math.min(sidebarMaxWidth(), Math.max(SIDEBAR_MIN_WIDTH, width));
}

/** The remembered width, or the default when there's none or it isn't a number. */
function readSidebarWidth(): number {
  try {
    const stored = window.localStorage.getItem(SIDEBAR_WIDTH_KEY);
    const width = stored === null ? NaN : Number(stored);
    return Number.isFinite(width)
      ? clampSidebarWidth(Math.round(width))
      : SIDEBAR_DEFAULT_WIDTH;
  } catch {
    // Storage can be blocked, and the demo works without it.
    return SIDEBAR_DEFAULT_WIDTH;
  }
}

/** Remembers the width, or forgets it when it's the default. */
function writeSidebarWidth(width: number) {
  try {
    if (width === SIDEBAR_DEFAULT_WIDTH) {
      window.localStorage.removeItem(SIDEBAR_WIDTH_KEY);
    } else {
      window.localStorage.setItem(SIDEBAR_WIDTH_KEY, String(width));
    }
  } catch {
    // Not remembering is fine.
  }
}

/**
 * The nav narrowed to what the picker's filter matches: an entry's name, its
 * tag, or the name of its group, so "media" lists every media element. Empty
 * groups and tiers are dropped so no heading sits over nothing.
 */
function filterTiers(
  tiers: readonly NavTier<StoryEntry>[],
  filter: string,
): readonly NavTier<StoryEntry>[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return tiers;
  const matches = (entry: StoryEntry) =>
    entry.tag.includes(needle) || entry.name.toLowerCase().includes(needle);
  return tiers
    .map(tier => ({
      ...tier,
      groups: tier.groups
        .map(group => ({
          ...group,
          entries: group.name?.toLowerCase().includes(needle)
            ? group.entries
            : group.entries.filter(matches),
        }))
        .filter(group => group.entries.length > 0),
    }))
    .filter(tier => tier.groups.length > 0);
}

function isNarrowViewport(): boolean {
  return window.matchMedia(NARROW_VIEWPORT).matches;
}

@customElement('app-root')
export class AppRoot extends LitElement {
  createRenderRoot() {
    return this;
  }

  /** The element the URL opens, or undefined for the home grid. */
  @state() private _focused = entryFromHash(window.location.hash);

  /** What the home grid's filter field is narrowing it to. */
  @state() private _filter = '';

  /** The demo's own locale, so the EN/ES/FR control can show which is active. */
  @state() private _locale = getLocale();

  /** How the nav orders its entries, remembered between visits. */
  @state() private _sort = readNavSort();

  /** Whether the viewport calls for the phone layout. */
  @state() private _narrow = isNarrowViewport();

  /** Whether the sidebar is showing. The viewport picks the opening state. */
  @state() private _navOpen = !isNarrowViewport();

  /** The sidebar's width in pixels, set by dragging or the keyboard. */
  @state() private _sidebarWidth = readSidebarWidth();

  /** Whether the sidebar's edge is being dragged. */
  @state() private _resizing = false;

  /** Whether the phone layout's element picker is open. */
  @state() private _pickerOpen = false;

  /** What the picker's search field is narrowing its list to. */
  @state() private _pickerFilter = '';

  @query('#ia-nav-toggle') private _navToggle?: HTMLButtonElement;

  @query('#ia-sidebar') private _sidebar?: HTMLElement;

  @query('#ia-sidebar-resizer') private _resizer?: HTMLElement;

  @query('#ia-picker') private _picker?: HTMLDialogElement;

  @query('#ia-bar-name') private _barName?: HTMLButtonElement;

  // Set once the toggle has been used, which is what stops a viewport change
  // from overruling the choice. Plain field: nothing renders off it.
  private _navPinned = false;

  // Plain map rather than reactive state: Lit doesn't observe mutation, so
  // _loadStory requests its own update once a module settles.
  private _loadStates = new Map<string, LoadState>();

  /** Where the home grid was scrolled to, and which tile was opened. */
  private _homeScroll = 0;
  private _openedTag?: string;
  private _abortController?: AbortController;

  connectedCallback() {
    super.connectedCallback();
    // Built per connection, since aborting on disconnect spends the controller
    // and its signal is what holds the listener open.
    this._abortController = new AbortController();
    const { signal } = this._abortController;
    // The hash can move while this element is detached.
    this._focused = entryFromHash(window.location.hash);
    window.addEventListener('hashchange', this._onHashChange, { signal });
    // The window is what caps how wide the sidebar may be.
    window.addEventListener('resize', () => this.requestUpdate(), { signal });
    // So can the viewport, and its width is what picks the nav's default.
    const narrowQuery = window.matchMedia(NARROW_VIEWPORT);
    narrowQuery.addEventListener('change', this._onNarrowChange, { signal });
    this._applyNarrow(narrowQuery.matches);
    // A `?lang=es` or `?lang=fr` deep link gives a reviewer a one-click way to
    // see elements in Spanish or French, so it wins over whatever locale the page started in.
    const urlLocale = localeFromUrl();
    if (urlLocale !== this._locale) {
      this._setLocale(urlLocale).catch(e =>
        console.warn('Failed to apply the deep-linked demo locale:', e),
      );
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._abortController?.abort();
  }

  /** Switches the demo's language, reflecting it in the URL and the page. */
  private _setLocale = async (locale: DemoLocale) => {
    await setLocale(locale);
    this._locale = locale;
    document.documentElement.lang = locale;
    writeLocaleToUrl(locale);
  };

  private _onHashChange = () => {
    const { hash } = window.location;
    // A hash naming something on the page rather than an element, like the
    // skip link's #ia-content, is a jump within the current view.
    if (!tagFromHash(hash) && document.getElementById(hash.slice(1))) {
      return;
    }
    const focused = entryFromHash(hash);
    const previous = this._focused;
    if (focused === previous) return;
    if (!previous && focused) {
      this._homeScroll = window.scrollY;
      this._openedTag = focused.tag;
    }
    this._focused = focused;
    if (!focused) this._pickerOpen = false;
    this._showView(!previous);
  };

  /**
   * Scrolls and focuses the view just navigated to. An element's page starts
   * at the top. The grid comes back where it was left, with focus on the tile
   * that was opened.
   */
  private async _showView(fromHome: boolean) {
    const focused = this._focused;
    await this.updateComplete;
    if (focused !== this._focused) return;
    if (focused) {
      window.scrollTo({ top: 0 });
      if (fromHome) {
        this.querySelector<HTMLElement>('#ia-story-title')?.focus({
          preventScroll: true,
        });
      }
      return;
    }
    window.scrollTo({ top: this._homeScroll });
    this.querySelector<HTMLElement>(
      `.ia-tile[data-tag="${this._openedTag}"] a`,
    )?.focus({ preventScroll: true });
  }

  private _onNarrowChange = (event: MediaQueryListEvent) => {
    this._applyNarrow(event.matches);
  };

  /**
   * Takes the viewport width as the nav's default: wide enough and it starts
   * up, since that is where it earns its space, narrow and it starts hidden.
   * Someone who has worked the toggle keeps whatever they picked, so dragging
   * a window across the breakpoint doesn't undo it.
   */
  private _applyNarrow(narrow: boolean) {
    this._narrow = narrow;
    // The picker only exists in the phone layout, and leaving it takes the
    // open dialog out of the page with it.
    if (narrow) this._resizing = false;
    if (!narrow) {
      this._pickerOpen = false;
      this._pickerFilter = '';
    }
    if (this._navPinned) return;
    if (narrow) this._closeNav();
    else this._navOpen = true;
  }

  /**
   * The one way the nav closes, so every route to it lands focus somewhere
   * that still exists. The sidebar goes `display: none`, which would drop
   * focus to the body if it were sitting on a link in there.
   */
  private _closeNav() {
    this._navOpen = false;
    // The handle goes with the sidebar, taking an unfinished drag with it.
    this._resizing = false;
    const active = document.activeElement;
    if (this._sidebar?.contains(active) || active === this._resizer) {
      this._navToggle?.focus();
    }
  }

  private _toggleNav = () => {
    if (this._navOpen) this._closeNav();
    else this._navOpen = true;
    this._navPinned = true;
  };

  /** Every entry in the order the current sort puts them. */
  private get _entries(): readonly StoryEntry[] {
    return ALL_ENTRIES[this._sort];
  }

  private _setSort(sort: NavSort) {
    if (sort === this._sort) return;
    this._sort = sort;
    writeNavSort(sort);
  }

  /**
   * The element the phone layout's arrows would step to. The ends don't wrap:
   * the name in the middle already says where you are.
   */
  private _neighbour(offset: 1 | -1): StoryEntry | undefined {
    const entries = this._entries;
    if (!this._focused) return undefined;
    return entries[entries.indexOf(this._focused) + offset];
  }

  /** Moves through the hash, so every step leaves a URL that can be shared. */
  private _step(offset: 1 | -1) {
    const target = this._neighbour(offset);
    if (target) window.location.hash = target.id;
  }

  private _stepBack = () => this._step(-1);

  private _stepForward = () => this._step(1);

  private _openPicker = () => {
    const picker = this._picker;
    if (!picker || picker.open) return;
    this._pickerOpen = true;
    picker.showModal();
    // Onto the entry for where you are rather than the search field, which
    // would bring the keyboard up over a list that already fits the screen.
    picker.querySelector<HTMLElement>('[aria-current="page"]')?.focus();
  };

  private _closePicker = () => {
    this._picker?.close();
  };

  /**
   * Every way the picker closes ends here, whether that's the close button,
   * Escape, a tap outside the sheet or a pick, so each one hands focus back
   * to the button that opened it.
   */
  private _onPickerClose = () => {
    this._pickerOpen = false;
    this._pickerFilter = '';
    this._barName?.focus();
  };

  private _onPickerClick = (event: MouseEvent) => {
    const target = event.target;
    // A tap on the backdrop is dispatched to the dialog itself, while a tap
    // anywhere on the sheet lands on something inside it.
    if (target === this._picker) {
      this._closePicker();
      return;
    }
    // A pick closes the sheet and leaves the link to change the hash.
    if (target instanceof Element && target.closest('a')) this._closePicker();
  };

  private _onPickerFilter = (event: Event) => {
    if (event.target instanceof HTMLInputElement) {
      this._pickerFilter = event.target.value;
    }
  };

  /**
   * Sets the width the sidebar's CSS reads. Set through the CSSOM on this
   * element, since a `style` attribute written from a template is what a
   * strict Content-Security-Policy blocks.
   */
  private _applySidebarWidth() {
    this.style.setProperty('--ia-sidebar-width', `${this._shownWidth()}px`);
  }

  /** The width on screen: the chosen one, held to what this window allows. */
  private _shownWidth(): number {
    return Math.min(this._sidebarWidth, sidebarMaxWidth());
  }

  private _setSidebarWidth(width: number, remember: boolean) {
    this._sidebarWidth = clampSidebarWidth(Math.round(width));
    if (remember) writeSidebarWidth(this._sidebarWidth);
  }

  private _onResizeStart = (event: PointerEvent) => {
    if (event.button !== 0) return;
    event.preventDefault();
    const handle = event.currentTarget as HTMLElement;
    try {
      handle.setPointerCapture(event.pointerId);
    } catch {
      // Not an active pointer, so there's nothing to capture. The drag still
      // follows events that reach the handle.
    }
    this._resizing = true;
    // Focus doesn't follow a prevented pointerdown, so a drag still leaves the
    // keyboard on the handle.
    handle.focus();
  };

  private _onResizeMove = (event: PointerEvent) => {
    if (!this._resizing || !this._sidebar) return;
    this._setSidebarWidth(
      event.clientX - this._sidebar.getBoundingClientRect().left,
      false,
    );
  };

  private _onResizeEnd = () => {
    if (!this._resizing) return;
    this._resizing = false;
    writeSidebarWidth(this._shownWidth());
  };

  private _onResizeKey = (event: KeyboardEvent) => {
    // Leave browser shortcuts like Alt+Left (back) alone.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.shiftKey ? SIDEBAR_KEY_STEP_LARGE : SIDEBAR_KEY_STEP;
    let width: number;
    switch (event.key) {
      case 'ArrowLeft':
        width = this._shownWidth() - step;
        break;
      case 'ArrowRight':
        width = this._shownWidth() + step;
        break;
      case 'Home':
        width = SIDEBAR_MIN_WIDTH;
        break;
      case 'End':
        width = SIDEBAR_MAX_WIDTH;
        break;
      default:
        return;
    }
    event.preventDefault();
    this._setSidebarWidth(width, true);
  };

  private _resetSidebarWidth = () => {
    this._setSidebarWidth(SIDEBAR_DEFAULT_WIDTH, true);
  };

  willUpdate() {
    this._applySidebarWidth();
    if (this._focused) this._loadStory(this._focused);
  }

  private async _loadStory(entry: StoryEntry) {
    if (this._loadStates.has(entry.tag)) return;
    this._loadStates.set(entry.tag, 'loading');
    try {
      await entry.load();
      this._loadStates.set(entry.tag, 'loaded');
    } catch (err) {
      console.error(`Could not load the story for <${entry.tag}>`, err);
      this._loadStates.set(entry.tag, 'error');
    }
    this.requestUpdate();
  }

  render() {
    return this._focused
      ? this._renderElementPage(this._focused)
      : this._renderHome();
  }

  private _renderHeader(toggle: boolean, locale: boolean): TemplateResult {
    return html`
      <div id="ia-content-header">
        ${toggle ? this._renderNavToggle() : nothing}
        <h1>
          <img class="ia-logo-mark" src=${iaLogo} alt="" />Internet Archive
          Elements
        </h1>
        ${locale ? this._renderLocaleSwitch() : nothing}
      </div>
    `;
  }

  private _renderElementPage(entry: StoryEntry): TemplateResult {
    const contentClasses = {
      'ia-focused': true,
      'ia-narrow': this._narrow,
      'ia-resizing': this._resizing,
    };
    // In the phone layout the bar comes first in the DOM, though it's pinned
    // to the bottom of the screen, so the tab order runs from it into the page.
    return html`
      ${this._narrow ? this._renderBar(entry) : this._renderSidebar()}
      <main id="ia-content" class=${classMap(contentClasses)}>
        ${this._renderHeader(!this._narrow, !this._narrow)}
        ${this._renderFocused(entry)}
      </main>
      ${this._narrow ? this._renderPicker() : nothing}
    `;
  }

  private _renderHome(): TemplateResult {
    const tiers = filterTiers(NAV_TIERS[this._sort], this._filter);
    return html`
      <main id="ia-content" class="ia-home">
        ${this._renderHeader(false, true)}
        <div class="ia-toolbar">
          <input
            id="ia-filter"
            type="search"
            placeholder="Filter components"
            aria-label="Filter components by name or tag"
            autocomplete="off"
            autocapitalize="none"
            spellcheck="false"
            .value=${this._filter}
            @input=${this._onFilter}
            @keydown=${this._onFilterKey}
          />
          ${this._renderSortSwitch()}
        </div>
        ${renderTiles(tiers)}
        <p class="ia-no-matches" role="status">
          ${tiers.length === 0 ? 'No components match.' : nothing}
        </p>
      </main>
    `;
  }

  private _onFilter = (event: Event) => {
    if (event.target instanceof HTMLInputElement) {
      this._filter = event.target.value;
    }
  };

  /** Enter opens the first match. */
  private _onFilterKey = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || !this._filter.trim()) return;
    const first = filterTiers(NAV_TIERS[this._sort], this._filter)[0]?.groups[0]
      .entries[0];
    if (first) window.location.hash = first.id;
  };

  private _renderNavToggle(): TemplateResult {
    return html`
      <button
        id="ia-nav-toggle"
        type="button"
        aria-expanded="${this._navOpen}"
        aria-controls="ia-sidebar"
        @click="${this._toggleNav}"
      >
        ${this._navOpen ? 'Hide nav' : 'Show nav'}
      </button>
    `;
  }

  /** A link to one element, for the sidebar or the picker. */
  private _renderEntryLink(entry: StoryEntry, className: string) {
    const marked = entry.tag === this._focused?.tag;
    return html`
      <a
        href="#${entry.id}"
        class="${className} ${marked ? 'current' : ''}"
        aria-current="${marked ? 'page' : 'false'}"
      >
        <code class="ia-entry-tag"
          ><span aria-hidden="true">&lt;</span>${entry.tag}<span
            aria-hidden="true"
            >&gt;</span
          ></code
        >
        <span class="ia-entry-name">${entry.name}</span>
      </a>
    `;
  }

  /**
   * Demo-only EN/ES/FR toggle so a reviewer can see elements in Spanish or
   * French from a
   * PR preview, without digging through dev tools. It's the one place in
   * this repo that owns a locale switch; everything under src/ just renders
   * whatever locale this picks.
   */
  private _renderLocaleSwitch(): TemplateResult {
    const localeButton = (locale: DemoLocale, label: string) => html`
      <button
        type="button"
        id="ia-locale-${locale}"
        class="ia-locale-btn ${this._locale === locale
          ? 'ia-locale-active'
          : ''}"
        aria-pressed="${this._locale === locale}"
        @click=${() =>
          this._setLocale(locale).catch(e =>
            console.warn('Failed to switch the demo locale:', e),
          )}
      >
        ${label}
      </button>
    `;

    return html`
      <div id="ia-locale-switch" role="group" aria-label="Demo language">
        ${localeButton('en', 'EN')} ${localeButton('es', 'ES')}
        ${localeButton('fr', 'FR')}
      </div>
    `;
  }

  /** The Category / A–Z switch, for the sidebar and the picker alike. */
  private _renderSortSwitch(): TemplateResult {
    const sortButton = (sort: NavSort, label: string) => html`
      <button
        type="button"
        class="ia-sort-btn ${this._sort === sort ? 'ia-sort-active' : ''}"
        data-sort="${sort}"
        aria-pressed="${this._sort === sort}"
        @click=${() => this._setSort(sort)}
      >
        ${label}
      </button>
    `;
    // Low-key on purpose: a reading preference, so it shouldn't compete
    // with the list it sorts.
    return html`
      <div class="ia-sort-switch" role="group" aria-label="Sort elements">
        <span aria-hidden="true">Sort:</span>
        ${sortButton('category', 'Category')}
        <span aria-hidden="true">·</span>
        ${sortButton('alpha', 'A–Z')}
      </div>
    `;
  }

  private _renderSidebar() {
    const link = (entry: StoryEntry) =>
      this._renderEntryLink(entry, 'ia-elem-link');

    return html`
      <!-- A landmark around the nav and its resize handle. -->
      <div id="ia-side" role="complementary" aria-label="Sidebar">
        <nav id="ia-sidebar" aria-label="Elements" ?hidden="${!this._navOpen}">
          <a id="ia-all-link" href="#">← All components</a>
          ${this._renderSortSwitch()}
          ${NAV_TIERS[this._sort].map(
            tier => html`
              <h2>${tier.heading}</h2>
              ${tier.groups.map(group =>
                this._renderNavGroup(group, 'h3', link),
              )}
            `,
          )}
        </nav>
        ${this._navOpen ? this._renderResizer() : nothing}
      </div>
    `;
  }

  /**
   * One group's entries as a list, under its own heading when it has a name.
   * The sidebar and the picker nest their headings at different levels.
   */
  private _renderNavGroup(
    group: NavGroup<StoryEntry>,
    level: 'h3' | 'h4',
    link: (entry: StoryEntry) => TemplateResult,
  ) {
    const tag = level === 'h3' ? literal`h3` : literal`h4`;
    return html`
      ${group.name ? staticHtml`<${tag}>${group.name}</${tag}>` : nothing}
      <ul class="ia-entry-list">
        ${group.entries.map(entry => html`<li>${link(entry)}</li>`)}
      </ul>
    `;
  }

  /**
   * The draggable edge of the sidebar. A separator that takes focus, so the
   * arrow keys can move it, and double-clicking puts it back to its default.
   */
  private _renderResizer(): TemplateResult {
    return html`
      <div
        id="ia-sidebar-resizer"
        class="${this._resizing ? 'ia-resizing' : ''}"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize sidebar"
        aria-controls="ia-sidebar"
        aria-valuemin="${SIDEBAR_MIN_WIDTH}"
        aria-valuemax="${sidebarMaxWidth()}"
        aria-valuenow="${this._shownWidth()}"
        tabindex="0"
        title="Drag to resize. Double-click to reset."
        @pointerdown="${this._onResizeStart}"
        @pointermove="${this._onResizeMove}"
        @pointerup="${this._onResizeEnd}"
        @pointercancel="${this._onResizeEnd}"
        @keydown="${this._onResizeKey}"
        @dblclick="${this._resetSidebarWidth}"
      ></div>
    `;
  }

  /**
   * The phone layout's way around: step to the element either side, or tap
   * the name in the middle for the full list, or switch the demo's language.
   * Along the bottom of the screen where a thumb reaches it, and there at any
   * scroll position.
   */
  private _renderBar(entry: StoryEntry): TemplateResult {
    const back = this._neighbour(-1);
    const forward = this._neighbour(1);
    // aria-disabled rather than disabled, so an arrow that has just reached
    // the end keeps the focus it was pressed with instead of dropping it.
    return html`
      <nav id="ia-bar" aria-label="Elements">
        <button
          id="ia-bar-prev"
          class="ia-bar-step"
          type="button"
          aria-label="${back
            ? `Previous element: ${back.name}`
            : 'Previous element'}"
          aria-disabled="${back ? 'false' : 'true'}"
          @click="${this._stepBack}"
        >
          ‹
        </button>
        <button
          id="ia-bar-name"
          type="button"
          aria-label="Choose element, current: ${entry.name}"
          aria-haspopup="dialog"
          aria-expanded="${this._pickerOpen}"
          aria-controls="ia-picker"
          @click="${this._openPicker}"
        >
          <span class="ia-bar-label">${entry.name}</span>
          <span aria-hidden="true">▾</span>
        </button>
        <button
          id="ia-bar-next"
          class="ia-bar-step"
          type="button"
          aria-label="${forward
            ? `Next element: ${forward.name}`
            : 'Next element'}"
          aria-disabled="${forward ? 'false' : 'true'}"
          @click="${this._stepForward}"
        >
          ›
        </button>
        ${this._renderLocaleSwitch()}
      </nav>
    `;
  }

  /**
   * The full list for the phone layout, as a sheet up from the bottom. A
   * modal dialog, so the browser keeps focus and taps inside it while it's
   * open and closes it on Escape.
   */
  private _renderPicker(): TemplateResult {
    const tiers = filterTiers(NAV_TIERS[this._sort], this._pickerFilter);
    const link = (entry: StoryEntry) => this._renderEntryLink(entry, 'ia-pick');

    return html`
      <dialog
        id="ia-picker"
        aria-labelledby="ia-picker-title"
        @close="${this._onPickerClose}"
        @click="${this._onPickerClick}"
      >
        <div class="ia-picker-sheet">
          <div class="ia-picker-head">
            <h2 id="ia-picker-title">Elements</h2>
            <button
              id="ia-picker-close"
              type="button"
              aria-label="Close"
              @click="${this._closePicker}"
            >
              ✕
            </button>
          </div>
          <input
            id="ia-picker-search"
            type="search"
            placeholder="Filter by name or tag"
            aria-label="Filter elements by name or tag"
            autocomplete="off"
            autocapitalize="none"
            spellcheck="false"
            .value="${this._pickerFilter}"
            @input="${this._onPickerFilter}"
          />
          ${this._renderSortSwitch()}
          <div class="ia-picker-list">
            <a href="#" class="ia-pick ia-pick-all">All components</a>
            ${tiers.map(
              tier => html`
                <h3>${tier.heading}</h3>
                ${tier.groups.map(group =>
                  this._renderNavGroup(group, 'h4', link),
                )}
              `,
            )}
            ${tiers.length === 0
              ? html`<p class="ia-picker-empty">No elements match.</p>`
              : nothing}
          </div>
        </div>
      </dialog>
    `;
  }

  private _renderFocused(entry: StoryEntry): TemplateResult {
    return html`
      ${this._narrow
        ? html`<a class="ia-back" href="#">← All components</a>`
        : nothing}
      <h2 id="ia-story-title" tabindex="-1">${entry.name}</h2>
      <p class="ia-story-kind">
        ${entry.service
          ? 'Service'
          : entry.labs
            ? 'Labs Element'
            : 'Production-Ready Element'}
      </p>
      ${this._renderStory(entry)}
    `;
  }

  private _renderStory(entry: StoryEntry): TemplateResult {
    const loadState = this._loadStates.get(entry.tag);

    let contents;
    if (loadState === 'loaded') {
      contents = unsafeHTML(`<${entry.storyTag}></${entry.storyTag}>`);
    } else if (loadState === 'error') {
      contents = html`
        <p class="ia-story-message">
          Could not load &lt;${entry.tag}&gt;. Check the console for details.
        </p>
      `;
    } else {
      contents = html`
        <p class="ia-story-message">Loading &lt;${entry.tag}&gt;…</p>
      `;
    }

    return html`<div id="${entry.id}" class="ia-anchor">${contents}</div>`;
  }
}
