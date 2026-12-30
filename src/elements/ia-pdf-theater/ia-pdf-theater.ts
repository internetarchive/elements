import {
  html,
  LitElement,
  css,
  nothing,
  type CSSResultGroup,
  type TemplateResult,
  type PropertyValues,
} from 'lit';
import { property, state, query } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { downloadUrl } from '@src/utils/download-url/download-url';

import '@src/elements/ia-item-navigator/ia-item-navigator';
import type { IAItemNavigator } from '@src/elements/ia-item-navigator/ia-item-navigator';
import '@src/elements/ia-item-navigator/menus/ia-itemnav-share-panel';
import '@src/elements/ia-item-navigator/menus/ia-itemnav-viewable-files-panel';
import '@src/elements/ia-item-navigator/menus/ia-itemnav-sort-files-button';
import { shareIcon } from '@src/elements/ia-item-navigator/menus/ia-itemnav-share-panel';
import { viewableFilesIcon } from '@src/elements/ia-item-navigator/menus/ia-itemnav-viewable-files-panel';
import type {
  MenuProviderInterface,
  MenuShortcutInterface,
} from '@src/elements/ia-item-navigator/interfaces/menu-interfaces';
import '@src/elements/ia-button/ia-button';

import { filterPdfFiles } from './filter-pdf-files';
import type {
  ActiveFileChangedDetail,
  PdfBookLikeFile,
  PdfSourceFile,
  PdfTheaterItemDetails,
} from './types';

@customElement('ia-pdf-theater')
export class IaPdfTheater extends LitElement {
  /** Item details from offshoot data flow */
  @property({ type: Object }) itemDetails?: PdfTheaterItemDetails;

  /** Files array from offshoot data flow */
  @property({ type: Array }) files: PdfSourceFile[] = [];

  @property({ type: String, reflect: true }) baseHost = 'archive.org';

  @property({ type: String, reflect: true }) identifier = '';

  /**
   * The `file_source`/`file_subprefix` of the file to show. Empty selects the
   * first file (the canonical, no-file-suffix state). pdf-theater doesn't
   * read or write the URL itself — a host page sets this from its own URL on
   * load and whenever it navigates (e.g. popstate), and listens for
   * `active-file-changed` to learn when the user picked a different file
   * from inside the component. See `ActiveFileChangedDetail`.
   */
  @property({ type: String }) activeFileSource = '';

  @property({ type: Array }) menuContents: MenuProviderInterface[] = [];

  @property({ type: Array }) menuShortcuts: MenuShortcutInterface[] = [];

  @property({ type: Array }) viewableFiles: PdfBookLikeFile[] = [];

  @property({ type: Boolean, reflect: true }) displayFile = false;

  @state() private filesRaw: PdfBookLikeFile[] = [];

  @query('ia-item-navigator') private itemNavigator?: IAItemNavigator;

  connectedCallback(): void {
    super.connectedCallback();

    // Offshoot's theater wrapper applies its own padding/margin/max-width,
    // which fights the item-navigator's own full-bleed layout. Reached by id
    // because it's the host page's own container, not something pdf-theater
    // can reach any other way.
    const theatreIaEl = document.querySelector<HTMLElement>('#theatre-ia');
    if (theatreIaEl) {
      theatreIaEl.style.padding = '0';
      theatreIaEl.style.margin = '0';
      theatreIaEl.style.maxWidth = '100%';
    }

    // Capture clicks on viewable files at capture phase to intercept before navigation
    this.addEventListener('click', this.handleFileClick.bind(this), {
      capture: true,
    });
  }

  /**
   * Handles clicks on viewable file links to update the displayed PDF
   * without navigating to a new page. Runs in capture phase to intercept
   * before default navigation. Doesn't touch the URL itself — see
   * `activeFileSource`.
   */
  private handleFileClick(e: MouseEvent): void {
    // Use composedPath to traverse shadow DOM boundaries
    const path = e.composedPath();
    const link = path.find(el => el instanceof HTMLAnchorElement) as
      | HTMLAnchorElement
      | undefined;

    if (!link || !link.href) {
      return;
    }

    // Check if link is inside viewable-files-panel
    const isViewableFileLink = path.some(
      el =>
        el instanceof HTMLElement &&
        el.tagName === 'IA-ITEMNAV-VIEWABLE-FILES-PANEL',
    );

    if (isViewableFileLink) {
      e.preventDefault();
      e.stopPropagation();

      // Extract filename from URL path
      const url = new URL(link.href);
      const pathParts = url.pathname.split('/');
      const filename = pathParts[pathParts.length - 1];

      // Reassigning a reactive property schedules a render, which `updated()`
      // picks up to redraw menus, re-run the size gate and refresh the
      // iframe against the new activePdf.
      this.activeFileSource = filename;

      const detail: ActiveFileChangedDetail = {
        identifier: this.identifier,
        fileSource: filename,
      };
      this.dispatchEvent(
        new CustomEvent('active-file-changed', {
          detail,
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  protected willUpdate(changed: PropertyValues): void {
    // When offshoot provides itemDetails and files, convert to internal format
    if (
      (changed.has('itemDetails') || changed.has('files')) &&
      this.itemDetails &&
      this.files.length > 0
    ) {
      this.convertOffshootData();
    }
  }

  /**
   * Converts offshoot's item metadata and file list into the internal
   * PdfBookLikeFile format expected by the PDF theater.
   */
  private convertOffshootData(): void {
    if (!this.itemDetails) return;

    const pdfFiles = filterPdfFiles(this.files);
    this.filesRaw = pdfFiles.map((file, index) => ({
      title: file.title ?? file.name,
      url_path: `/details/${this.identifier}/${file.name}`,
      file_source: file.name,
      file_subprefix: file.name,
      file_prefix: file.name,
      file_origin: file.source ?? 'original',
      file_format: file.format ?? 'PDF',
      orig_sort: index,
      image: '',
      author: '',
      raw: {
        name: file.name,
        source: file.source ?? 'original',
        size: String(file.size ?? '0'),
      },
    }));

    // Files already in natural order from filterPdfFiles
    this.viewableFiles = [...this.filesRaw];
  }

  updated(changed: PropertyValues): void {
    const filesJustLoaded =
      changed.has('viewableFiles') && this.viewableFiles.length > 0;

    // Re-run the size gate and redraw the menus (their subPrefix depends on
    // activePdf) whenever the active file changes, whether that's the files
    // loading in or activeFileSource moving to a different file.
    if (
      (filesJustLoaded || changed.has('activeFileSource')) &&
      this.viewableFiles.length > 0
    ) {
      this.displayFile = this.canDisplayFile();
      this.drawMenus();
    }

    if (filesJustLoaded) {
      this.openMultiFileMenu();

      // Signal to parent theater that player is ready
      this.dispatchEvent(
        new CustomEvent('player-ready', {
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  render(): TemplateResult {
    return html`
      <ia-item-navigator
        .identifier=${this.identifier}
        .menuContents=${this.menuContents}
        .menuShortcuts=${this.menuShortcuts}
        .baseHost=${this.baseHost}
        loaded
        viewAvailable
        class=${this.displayFile ? 'display-file' : 'no-display-file'}
      >
        ${this.displayFile ? nothing : this.selfLoadButton} ${this.iframePdf}
      </ia-item-navigator>
    `;
  }

  /**
   * Opens the multi-file menu if there are multiple viewable files.
   */
  private async openMultiFileMenu(): Promise<void> {
    if (this.viewableFiles.length > 1 && this.itemNavigator) {
      this.itemNavigator.openShortcut('viewable-files');
      await this.itemNavigator.updateComplete;
    }
  }

  /**
   * Builds the menu structure for the item navigator.
   */
  private drawMenus(): void {
    const subPrefix = this.activePdf?.file_subprefix || '';
    const { identifier, baseHost } = this;

    const shareMenu: MenuProviderInterface = {
      icon: shareIcon,
      label: 'Share this item',
      id: 'share',
      identifier,
      baseHost,
      subPrefix,
      component: html`<ia-itemnav-share-panel
        identifier=${identifier}
        type="pdf"
        .creator=${this.itemDetails?.public_metadata?.creator ||
        this.itemDetails?.public_metadata?.uploader ||
        'unknown'}
        description="list of test books"
        .baseHost=${baseHost}
        .fileSubPrefix=${subPrefix}
      ></ia-itemnav-share-panel>`,
    };

    const viewableFilesMenu: MenuProviderInterface = {
      id: 'viewable-files',
      icon: viewableFilesIcon,
      label: `Viewable Files (${this.viewableFiles.length})`,
      identifier,
      baseHost,
      subPrefix,
      actionButton: html`<ia-itemnav-sort-files-button
        @fileListSorted=${(e: CustomEvent) => this.sortFilesCallback(e)}
        .fileListRaw=${this.viewableFiles}
      ></ia-itemnav-sort-files-button>`,
      component: html`<ia-itemnav-viewable-files-panel
        .baseHost=${baseHost}
        .fileList=${[...this.viewableFiles]}
        .subPrefix=${subPrefix}
      ></ia-itemnav-viewable-files-panel>`,
    };

    this.menuContents = [shareMenu];
    this.menuShortcuts = [];
    if (this.viewableFiles.length > 1) {
      this.menuContents.unshift(viewableFilesMenu);
      this.menuShortcuts.unshift(viewableFilesMenu);
    }
  }

  /**
   * Handles file sorting callback from the sort button.
   */
  private async sortFilesCallback(e: CustomEvent): Promise<void> {
    const { sortedFiles } = e.detail;
    this.viewableFiles = sortedFiles;
    await this.updateComplete;
    this.drawMenus();
  }

  /**
   * Converts bytes to megabytes.
   */
  private bytesToMB(bytes?: string | number): number {
    const bytesToConvert = bytes || this.activePdf?.raw.size;
    if (!bytesToConvert) return 0;
    return Number(bytesToConvert) / 1000000;
  }

  /**
   * Checks if the active file can be displayed based on size.
   * Returns true if file is < 9MB.
   */
  private canDisplayFile(): boolean {
    const fileSizeCeilingMB = 9;
    const activeFile = this.activePdf;
    if (!activeFile) return false;

    const fileSizeB = activeFile.raw.size;
    const fileSizeInMB = this.bytesToMB(fileSizeB);
    return fileSizeInMB < fileSizeCeilingMB;
  }

  /**
   * Gets the active PDF based on `activeFileSource`, or returns the first
   * file when it's empty (the canonical, no-file-suffix state).
   */
  private get activePdf(): PdfBookLikeFile | undefined {
    if (this.viewableFiles.length === 0) return undefined;

    const firstFileInOrder = this.viewableFiles[0];

    if (!this.activeFileSource) {
      return firstFileInOrder;
    }

    // Find file matching activeFileSource
    const activeFile = this.viewableFiles.find(file => {
      const sourceMatchesFileSource =
        file.file_source === this.activeFileSource;
      const sourceMatchesFileSubprefix =
        file.file_subprefix === this.activeFileSource;
      return sourceMatchesFileSource || sourceMatchesFileSubprefix;
    });

    return activeFile || firstFileInOrder;
  }

  /**
   * Template for the PDF iframe.
   */
  private get iframePdf(): TemplateResult {
    const url =
      this.displayFile && this.activePdf
        ? downloadUrl(
            this.identifier,
            this.activePdf.file_source,
            `https://${this.baseHost}`,
          )
        : '';
    return html`
      <div class="iframe-container" slot="main">
        <iframe src=${url}></iframe>
      </div>
    `;
  }

  /**
   * Template for the "Display anyway" button shown for large files.
   */
  private get selfLoadButton(): TemplateResult {
    const fileSize = Math.floor(this.bytesToMB());
    return html`
      <section class="self-load-pdf" slot="main">
        <div class="too-large-msg">
          <h4>This file is large (${fileSize}MB).</h4>
          <ia-button
            mode="primary"
            @click=${(e: Event) => {
              const target = e.target as HTMLButtonElement;
              target.disabled = true;
              this.displayFile = true;
            }}
          >
            Display anyway
          </ia-button>
        </div>
      </section>
    `;
  }

  static get styles(): CSSResultGroup {
    return css`
      /*
       * ia-item-navigator sizes itself from its ancestor (height: inherit), so
       * this host still has to supply the explicit height; everything else —
       * theater background, menu sizing/colors, icon theming, the minimized
       * rail's layout compensation — now comes from ia-item-navigator's and
       * its menu panels' own default theme, so pdf-theater no longer needs to
       * carry its own copies of those custom properties.
       */
      :host,
      ia-item-navigator *[slot='main'] {
        min-height: 350px;
        height: calc(100vh - 20rem);
      }

      :host {
        display: block;
        width: 100%;
        position: relative;
      }

      ia-item-navigator.display-file .iframe-container {
        opacity: 1;
      }

      ia-item-navigator.no-display-file .iframe-container {
        min-height: 0;
        height: 0;
        opacity: 0;
      }

      ia-item-navigator .iframe-container {
        transition: opacity 1s linear;
      }

      iframe {
        border: none;
        width: 99%;
        width: -webkit-fill-available;
        display: block;
        min-height: inherit;
        height: inherit;
      }

      section.self-load-pdf {
        text-align: center;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        height: 100%;
      }

      section.self-load-pdf .too-large-msg {
        padding-bottom: 100px;
        width: 90%;
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-pdf-theater': IaPdfTheater;
  }
}
