import { css, html, LitElement, nothing, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import './ia-item-navigator';
import './menus/ia-itemnav-viewable-files-panel';
import './menus/ia-itemnav-sort-files-button';
import './menus/ia-itemnav-share-panel';
import { viewableFilesIcon } from './menus/ia-itemnav-viewable-files-panel';
import { shareIcon } from './menus/ia-itemnav-share-panel';
import collapseSidebar from '@src/icons/collapse-sidebar';
import list from '@src/icons/list';
import { iconBox } from '@src/utils/icon-box';
import type {
  MenuProviderInterface,
  MenuShortcutInterface,
} from './interfaces/menu-interfaces';
import type { FileSortOption, ViewableFileInfo } from './menus/models';
import type { MediaTypeIcon } from '@src/elements/ia-status-indicator/ia-status-indicator';
import type {
  StyleInputData,
  StylePalette,
} from '@demo/story-components/story-styles-settings';
import '@demo/story-template';

/** A generic list-ish glyph for the "About" demo menu entry. */
const demoIcon = iconBox(list);

/**
 * Alternate themes for the demo's randomize control.
 *
 * Each one recolors the whole navigator at once, which makes any element that
 * fails to follow its color knob obvious — it keeps the old color while
 * everything around it changes. They are supplied as coordinated sets rather
 * than random colors so every pairing the component actually renders stays
 * legible: text on the drawer, the open panel and the embed field; icons over
 * the drawer and over the theater; active vs inactive icons; borders and the
 * active-file accent. All clear WCAG AA — 4.5:1 for text, 3:1 for icons,
 * borders and other non-text — with text landing at AAA throughout.
 *
 * The component's own defaults are deliberately absent: Revert already
 * restores those.
 */
const DEMO_PALETTES: StylePalette[] = [
  {
    name: 'Midnight',
    values: {
      '--item-navigator-theater-bg-color': '#0d1b2a',
      '--item-navigator-share-embed-bg': '#12233a',
      '--item-navigator-menu-slider-bg': '#1b263b',
      '--item-navigator-active-button-bg': '#2c3e50',
      '--item-navigator-text-color': '#e0e6ed',
      '--item-navigator-icon-color': '#e0e6ed',
      '--item-navigator-icon-active-color': '#7fd8ff',
      '--item-navigator-icon-inactive-color': '#9fb3c8',
      '--item-navigator-border-color': '#5c7799',
      '--item-navigator-active-file-border-color': '#4cc9f0',
    },
  },
  {
    name: 'Forest',
    values: {
      '--item-navigator-theater-bg-color': '#08160c',
      '--item-navigator-share-embed-bg': '#0e2413',
      '--item-navigator-menu-slider-bg': '#14301a',
      '--item-navigator-active-button-bg': '#1f4a29',
      '--item-navigator-text-color': '#e8f5e9',
      '--item-navigator-icon-color': '#e8f5e9',
      '--item-navigator-icon-active-color': '#7bd88f',
      '--item-navigator-icon-inactive-color': '#9dbca4',
      '--item-navigator-border-color': '#4d8259',
      '--item-navigator-active-file-border-color': '#7bd88f',
    },
  },
  {
    name: 'Plum',
    values: {
      '--item-navigator-theater-bg-color': '#150c1a',
      '--item-navigator-share-embed-bg': '#1f1226',
      '--item-navigator-menu-slider-bg': '#2b1733',
      '--item-navigator-active-button-bg': '#3d2147',
      '--item-navigator-text-color': '#f3e8f7',
      '--item-navigator-icon-color': '#f3e8f7',
      '--item-navigator-icon-active-color': '#d9a6ff',
      '--item-navigator-icon-inactive-color': '#b39ec0',
      '--item-navigator-border-color': '#8a6398',
      '--item-navigator-active-file-border-color': '#d09bff',
    },
  },
  {
    name: 'Solarized',
    values: {
      '--item-navigator-theater-bg-color': '#00212b',
      '--item-navigator-share-embed-bg': '#002b36',
      '--item-navigator-menu-slider-bg': '#073642',
      '--item-navigator-active-button-bg': '#0b4553',
      '--item-navigator-text-color': '#eee8d5',
      '--item-navigator-icon-color': '#eee8d5',
      '--item-navigator-icon-active-color': '#5fd3c8',
      '--item-navigator-icon-inactive-color': '#93a1a1',
      '--item-navigator-border-color': '#4d8fa1',
      '--item-navigator-active-file-border-color': '#5fd3c8',
    },
  },
  {
    name: 'High Contrast',
    values: {
      '--item-navigator-theater-bg-color': '#000000',
      '--item-navigator-share-embed-bg': '#000000',
      '--item-navigator-menu-slider-bg': '#000000',
      '--item-navigator-active-button-bg': '#1a1a1a',
      '--item-navigator-text-color': '#ffffff',
      '--item-navigator-icon-color': '#ffffff',
      '--item-navigator-icon-active-color': '#ffff00',
      '--item-navigator-icon-inactive-color': '#c0c0c0',
      '--item-navigator-border-color': '#ffffff',
      '--item-navigator-active-file-border-color': '#ffff00',
    },
  },
];

/** archive.org bases for embeddable item viewers and direct file downloads. */
const EMBED_BASE = 'https://archive.org/embed';
const DOWNLOAD_BASE = 'https://archive.org/download';

type DemoMediaType = 'image' | 'pdf' | 'video' | 'audio' | 'book';

/** A viewable file backed by a real, iframe-embeddable archive.org item. */
interface DemoFile extends ViewableFileInfo {
  identifier: string;
  mediatype: DemoMediaType;
  /** For PDFs, the direct file to load in the browser's native PDF viewer. */
  pdfFile?: string;
}

function demoFile(
  identifier: string,
  title: string,
  mediatype: DemoMediaType,
  orig_sort: number,
  pdfFile?: string,
): DemoFile {
  return {
    identifier,
    mediatype,
    pdfFile,
    title,
    file_prefix: identifier,
    file_subprefix: identifier,
    // file_source only drives the PDF flag in the panel.
    file_source: mediatype === 'pdf' ? `${identifier}.pdf` : identifier,
    url_path: `/details/${identifier}`,
    image: '',
    author: '',
    orig_sort,
  };
}

/**
 * A handful of real, public Dolly Parton items — one per media type, so the
 * demo shows the navigator hosting whatever a consumer slots into it.
 * Selecting one swaps the slotted theater. PDFs load the file directly in the
 * browser's own viewer; everything else embeds the archive.org player.
 *
 * The album and the book are lending items, so they embed as samples and
 * preview pages rather than the whole work — which is what a consumer would
 * hit in production too.
 */
const DEMO_FILES: DemoFile[] = [
  demoFile(
    'Dolly-Parton-Coat-Of-Many-Colors',
    'Coat of Many Colors (album cover)',
    'image',
    0,
  ),
  demoFile('9to-5and-odd-jobs', '9 to 5 and Odd Jobs', 'image', 1),
  demoFile('musikladen-77', 'Musikladen Concert, 1977', 'video', 2),
  demoFile(
    'lp_rhinestone-original-soundtrack-record_various-dolly-parton-floyd-parton-kin-v',
    'Rhinestone: Original Soundtrack Recording',
    'audio',
    3,
  ),
  demoFile('isbn_9780590899352', 'Coat of Many Colors', 'book', 4),
  demoFile('sounds-78-03', 'Sounds, 3/78', 'pdf', 5, 'sounds-78-03.pdf'),
];

/** The indicator glyph for each demo file kind, as a consumer would map it. */
const DEMO_LOADING_GLYPHS: Record<DemoMediaType, MediaTypeIcon> = {
  image: 'images',
  pdf: 'texts',
  video: 'video',
  audio: 'audio',
  book: 'texts',
};

@customElement('ia-item-navigator-story')
export class IAItemNavigatorStory extends LitElement {
  @state() private loaded = true;

  @state() private viewAvailable = true;

  @state() private mediatypeKnown = false;

  @state() private customLoading = false;

  @state() private headerOn = true;

  @state() private fullscreen = false;

  /** Whether the theater is inset beside the closed rail; the demo starts without. */
  @state() private theaterInset = false;

  @state() private animationsOn = true;

  @state() private sortOrderBy: FileSortOption = 'default';

  @state() private sortedFiles: ViewableFileInfo[] = [...DEMO_FILES];

  @state() private selectedSubPrefix = DEMO_FILES[0].file_subprefix;

  private handleFileListSorted(e: Event): void {
    const { sortType, sortedFiles } = (e as CustomEvent).detail;
    this.sortOrderBy = sortType;
    this.sortedFiles = sortedFiles;
  }

  private get selectedFile(): DemoFile {
    return (
      DEMO_FILES.find(f => f.file_subprefix === this.selectedSubPrefix) ??
      DEMO_FILES[0]
    );
  }

  /** PDFs load the file directly; everything else uses the item embed viewer. */
  private get theaterSrc(): string {
    const file = this.selectedFile;
    return file.mediatype === 'pdf' && file.pdfFile
      ? `${DOWNLOAD_BASE}/${file.identifier}/${encodeURIComponent(file.pdfFile)}`
      : `${EMBED_BASE}/${file.identifier}`;
  }

  /**
   * Intercepts clicks on the viewable-files links so, instead of navigating
   * away, the demo swaps the slotted theater to the chosen file — showing how
   * a host drives the navigator's `main` slot dynamically.
   */
  private handleFileClick(e: Event): void {
    const link = e
      .composedPath()
      .find((n): n is HTMLAnchorElement => n instanceof HTMLAnchorElement);
    if (!link) return;
    e.preventDefault();
    const href = link.getAttribute('href');
    const file = DEMO_FILES.find(f => `//archive.org${f.url_path}` === href);
    if (file) this.selectedSubPrefix = file.file_subprefix;
  }

  /** The archive.org identifier of whichever demo file is selected. */
  private get demoIdentifier(): string {
    return this.selectedFile.identifier;
  }

  private get menuContents(): MenuProviderInterface[] {
    const shared = {
      identifier: this.demoIdentifier,
      baseHost: 'archive.org',
      subPrefix: '',
    };
    return [
      {
        ...shared,
        id: 'viewable-files',
        label: `Viewable Files (${DEMO_FILES.length})`,
        icon: viewableFilesIcon,
        actionButton: html`
          <ia-itemnav-sort-files-button
            .fileListRaw=${DEMO_FILES}
            .sortOrderBy=${this.sortOrderBy}
          ></ia-itemnav-sort-files-button>
        `,
        component: html`
          <ia-itemnav-viewable-files-panel
            baseHost="archive.org"
            subPrefix=${this.selectedSubPrefix}
            .fileList=${this.sortedFiles}
            .sortOrderBy=${this.sortOrderBy}
            @click=${(e: Event) => this.handleFileClick(e)}
          ></ia-itemnav-viewable-files-panel>
        `,
      },
      {
        ...shared,
        id: 'share',
        label: 'Share this item',
        icon: shareIcon,
        component: html`
          <ia-itemnav-share-panel
            identifier=${this.selectedFile.identifier}
            baseHost="archive.org"
            type="item"
            .description=${this.selectedFile.title}
          ></ia-itemnav-share-panel>
        `,
      },
      {
        ...shared,
        id: 'about',
        label: 'About This Item',
        icon: demoIcon,
        component: html`
          <p>
            The item navigator is a shell: each menu entry here is a "provider"
            supplying its own panel body. The theater on the right is slotted in
            by the host.
          </p>
        `,
      },
    ];
  }

  /** Minimized-rail shortcuts, mirroring the upstream demo. */
  private get menuShortcuts(): MenuShortcutInterface[] {
    return [
      {
        id: 'viewable-files',
        label: 'Viewable Files',
        icon: viewableFilesIcon,
      },
      { id: 'share', label: 'Share this item', icon: shareIcon },
      // `fullscreen` is the navigator's hook for a shortcut the host renders
      // itself, so this is a plain button rather than one that opens a panel.
      {
        id: 'fullscreen',
        label: 'Toggle theater inset',
        icon: this.insetToggle,
      },
    ];
  }

  /**
   * Demo-only: flips --item-navigator-theater-inset between default and 0.
   * The chevron points right with no inset and left with the inset.
   * It renders inside the navigator's rail, so the same button styling that
   * sizes and spaces the real shortcuts applies.
   */
  private get insetToggle() {
    return html`<li>
      <button
        class="shortcut inset-toggle"
        title="Toggle theater inset"
        aria-label="Toggle theater inset"
        aria-pressed=${this.theaterInset ? 'false' : 'true'}
        @click=${() => (this.theaterInset = !this.theaterInset)}
      >
        <span
          class="ia-icon"
          style=${this.theaterInset ? nothing : 'transform: scaleX(-1)'}
          >${collapseSidebar}</span
        >
      </button>
    </li>`;
  }

  private get navigatorStyle() {
    return [
      this.animationsOn ? '' : '--item-navigator-animation-timing: 0ms;',
      this.theaterInset ? '' : '--item-navigator-theater-inset: 0px;',
    ].join(' ');
  }

  private get styleInputData(): StyleInputData {
    return {
      settings: [
        // Sizing / motion
        {
          label: 'Base font size',
          cssVariable: '--item-navigator-base-font-size',
          defaultValue: 10,
          inputType: 'range',
          min: 8,
          max: 16,
          step: 1,
          unit: 'px',
        },
        {
          label: 'Menu width',
          cssVariable: '--item-navigator-menu-width',
          defaultValue: 320,
          inputType: 'range',
          min: 200,
          max: 480,
          step: 10,
          unit: 'px',
        },
        {
          label: 'Shortcut rail width',
          cssVariable: '--item-navigator-menu-margin',
          defaultValue: 42,
          inputType: 'range',
          min: 30,
          max: 64,
          step: 2,
          unit: 'px',
        },
        {
          label: 'Loading indicator width',
          cssVariable: '--item-navigator-loading-indicator-width',
          defaultValue: 5,
          inputType: 'range',
          min: 3,
          max: 12,
          step: 0.5,
          unit: 'em',
        },
        {
          label: 'Animation timing',
          cssVariable: '--item-navigator-animation-timing',
          defaultValue: 200,
          inputType: 'range',
          min: 0,
          max: 800,
          step: 50,
          unit: 'ms',
        },
        // Text + icons
        {
          label: 'Text color',
          cssVariable: '--item-navigator-text-color',
          defaultValue: '#ffffff',
          inputType: 'color',
        },
        {
          label: 'Icon color',
          cssVariable: '--item-navigator-icon-color',
          defaultValue: '#ffffff',
          inputType: 'color',
        },
        {
          label: 'Icon color · active',
          cssVariable: '--item-navigator-icon-active-color',
          defaultValue: '#ffffff',
          inputType: 'color',
        },
        {
          label: 'Icon color · inactive',
          cssVariable: '--item-navigator-icon-inactive-color',
          defaultValue: '#999999',
          inputType: 'color',
        },
        // Borders / accents
        {
          label: 'Border color',
          cssVariable: '--item-navigator-border-color',
          defaultValue: '#4b4b4b',
          inputType: 'color',
        },
        {
          label: 'Active file border',
          cssVariable: '--item-navigator-active-file-border-color',
          defaultValue: '#538bc5',
          inputType: 'color',
        },
        // Backgrounds
        {
          label: 'Theater background',
          cssVariable: '--item-navigator-theater-bg-color',
          defaultValue: '#000000',
          inputType: 'color',
        },
        {
          label: 'Menu drawer background',
          cssVariable: '--item-navigator-menu-slider-bg',
          defaultValue: '#212121',
          inputType: 'color',
        },
        {
          label: 'Active panel background',
          cssVariable: '--item-navigator-active-button-bg',
          defaultValue: '#333333',
          inputType: 'color',
        },
        {
          label: 'Embed field background',
          cssVariable: '--item-navigator-share-embed-bg',
          defaultValue: '#151515',
          inputType: 'color',
        },
      ],
      palettes: DEMO_PALETTES,
      revertable: true,
      showCssVariables: true,
    };
  }

  render() {
    return html`
      <story-template
        elementTag="ia-item-navigator"
        elementClassName="IAItemNavigator"
        .styleInputData=${this.styleInputData}
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <div class="frame-wrapper ${this.fullscreen ? 'fullscreen' : ''}">
            <ia-item-navigator
              baseHost="archive.org"
              style=${this.navigatorStyle || nothing}
              identifier=${this.demoIdentifier}
              .menuContents=${this.menuContents}
              .menuShortcuts=${this.menuShortcuts}
              .viewportInFullscreen=${this.fullscreen || null}
              ?loaded=${this.loaded}
              ?viewAvailable=${this.viewAvailable}
              .mediatype=${this.mediatypeKnown
                ? DEMO_LOADING_GLYPHS[this.selectedFile.mediatype]
                : undefined}
              @fileListSorted=${this.handleFileListSorted}
            >
              ${this.headerTemplate} ${this.theaterTemplate}
              ${this.loadingTemplate}
            </ia-item-navigator>
          </div>
        </div>

        <div slot="settings">
          <table>
            ${this.toggleRow('Loaded', 'loaded')}
            ${this.toggleRow('Mediatype known', 'mediatypeKnown')}
            ${this.toggleRow('Custom loading view', 'customLoading')}
            ${this.toggleRow('View available (theater)', 'viewAvailable')}
            ${this.toggleRow('Header', 'headerOn')}
            ${this.toggleRow('Fullscreen', 'fullscreen')}
            ${this.toggleRow('Animate', 'animationsOn')}
          </table>
          <ul class="hint">
            <li>Turn "Loaded" off to see the loading view.</li>
            <li>
              "Mediatype known" swaps the loading view's dots for the selected
              file's glyph.
            </li>
            <li>
              "Custom loading view" slots a consumer's own indicator in place of
              the default.
            </li>
            <li>
              Turn "View available" off to show the no-theater placeholder.
            </li>
            <li>
              Open "Viewable Files" and use the sort button in its header.
            </li>
            <li>
              Narrow the demo below 600px to see the drawer switch from shift to
              overlay.
            </li>
          </ul>
        </div>

        <div slot="usage-notes">
          <p>
            The navigator is a shell: project a theater into
            <code>slot="main"</code> and an optional bar into
            <code>slot="header"</code>, then drive the drawer with the
            <code>menuContents</code> provider array (and the minimized rail
            with <code>menuShortcuts</code>). It never renders a viewer itself.
          </p>
          <p>
            Until <code>loaded</code> is set, the navigator shows a loading
            indicator with a "Loading viewer" caption. Set
            <code>mediatype</code> once you know it to put the item's glyph in
            the ring. To replace the whole view, project your own content into
            <code>slot="loading"</code>, for example an
            <code>ia-status-indicator</code> with its own
            <code>slot="icon"</code> glyph.
          </p>
        </div>
      </story-template>
    `;
  }

  /** A row with a labelled checkbox bound to the given boolean state field. */
  private toggleRow(
    label: string,
    field:
      | 'loaded'
      | 'mediatypeKnown'
      | 'customLoading'
      | 'viewAvailable'
      | 'headerOn'
      | 'fullscreen'
      | 'animationsOn',
  ) {
    return html`
      <tr>
        <td>${label}</td>
        <td>
          <input
            type="checkbox"
            .checked=${this[field]}
            @change=${(e: Event) => {
              this[field] = (e.target as HTMLInputElement).checked;
            }}
          />
        </td>
      </tr>
    `;
  }

  private get headerTemplate() {
    if (!this.headerOn && !this.fullscreen) return nothing;
    return html`
      <div slot="header" class="demo-header">
        <span class="brand">Internet Archive</span>
        <a
          class="title"
          href="https://archive.org/details/${this.selectedFile.identifier}"
          target="_blank"
          >${this.selectedFile.title}</a
        >
        ${this.fullscreen
          ? html`<button
              class="exit-fs"
              @click=${() => {
                this.fullscreen = false;
              }}
            >
              Exit fullscreen
            </button>`
          : nothing}
      </div>
    `;
  }

  private get theaterTemplate() {
    const file = this.selectedFile;
    return html`
      <div slot="main" class="demo-theater">
        <iframe
          class="theater-embed"
          src=${this.theaterSrc}
          title=${file.title}
          allow="fullscreen"
          allowfullscreen
        ></iframe>
      </div>
    `;
  }

  /**
   * What a consumer might slot over the default loading view: the indicator
   * with a glyph for the selected file's kind, and its own caption.
   */
  private get loadingTemplate() {
    if (!this.customLoading) return nothing;
    const file = this.selectedFile;
    return html`
      <div slot="loading" class="demo-loading">
        <ia-status-indicator
          mode="loading"
          mediatype=${DEMO_LOADING_GLYPHS[file.mediatype]}
          loadingTitle="Opening ${file.title}"
        ></ia-status-indicator>
        <p aria-hidden="true">Opening ${file.title}</p>
      </div>
    `;
  }

  private get exampleUsage(): string {
    return `<ia-item-navigator
  baseHost="archive.org"
  identifier="\${this.identifier}"
  .menuContents=\${this.menuProviders}
  .menuShortcuts=\${this.menuShortcuts}
  ?loaded=\${this.loaded}
  .mediatype=\${this.mediatypeIcon}
>
  <div slot="header">…your header…</div>
  <div slot="main">…your theater…</div>
  <!-- Optional: replaces the default loading view -->
  <div slot="loading">…your loading view…</div>
</ia-item-navigator>`;
  }

  static get styles(): CSSResultGroup {
    return css`
      .frame-wrapper {
        height: 460px;
        border: 1px solid #ccc;
      }

      /* Opt into menu-button labels (the component ships icon-only by
         default), matching the upstream demo. */
      ia-item-navigator {
        --item-navigator-menu-button-label-display: block;
      }

      .demo-header {
        display: flex;
        align-items: center;
        gap: 12px;
        background: #1a1a1a;
        color: #fff;
        padding: 8px 12px;
        font-size: 0.9rem;
      }

      .demo-header .brand {
        font-weight: 600;
        white-space: nowrap;
      }

      .demo-header .title {
        color: #6cb2ff;
        text-decoration: none;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .demo-header .exit-fs {
        margin-left: auto;
        cursor: pointer;
      }

      .demo-theater {
        height: 100%;
        width: 100%;
      }

      .theater-embed {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
      }

      .demo-loading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        color: #fff;
      }

      .demo-loading ia-status-indicator {
        --ia-theme-primary-text-color: #6cb2ff;
        width: 64px;
      }

      .demo-loading p {
        margin: 0;
        font-size: 0.9rem;
      }

      .hint {
        font-size: 0.78rem;
        color: #555;
        margin: 0.5rem 0;
        padding-left: 1.25rem;
      }

      table {
        margin-bottom: 0.5rem;
      }
    `;
  }
}
