import { html, type TemplateResult } from 'lit';
import '@src/elements/ia-item-navigator/menus/ia-itemnav-viewable-files-panel';
import '@src/elements/ia-item-navigator/menus/ia-itemnav-sort-files-button';
import { viewableFilesIcon } from '@src/elements/ia-item-navigator/menus/ia-itemnav-viewable-files-panel';
import type { IAItemNavViewableFilesPanel } from '@src/elements/ia-item-navigator/menus/ia-itemnav-viewable-files-panel';
import type { IAItemNavSortFilesButton } from '@src/elements/ia-item-navigator/menus/ia-itemnav-sort-files-button';
import type {
  FileSortOption,
  ViewableFileInfo,
} from '@src/elements/ia-item-navigator/menus/models';
import type {
  BaseProviderConfig,
  BookReaderAnalyticsInterface,
  BookReaderInterface,
  ShellMenuProvider,
} from './bookreader-interface';

/** The "Viewable files" menu, listed when a book has several volumes. */
export class ViewableFilesProvider implements ShellMenuProvider {
  id = 'volumes';

  label: string;

  icon: TemplateResult = viewableFilesIcon;

  identifier: string;

  baseHost: string;

  subPrefix: string;

  menuDetails = '';

  sortOrderBy: FileSortOption = 'default';

  viewableFiles: ViewableFileInfo[];

  volumeCount: number;

  /** The panel element. */
  panel: IAItemNavViewableFilesPanel;

  component: TemplateResult;

  sortFilesComponent: IAItemNavSortFilesButton;

  /** Rendered in the panel header. */
  actionButton: TemplateResult;

  private bookreader: BookReaderInterface;

  private onProviderChange: BaseProviderConfig['onProviderChange'];

  private analytics?: BookReaderAnalyticsInterface;

  constructor({
    baseHost,
    bookreader,
    item,
    analytics,
    onProviderChange,
  }: BaseProviderConfig) {
    this.bookreader = bookreader;
    this.onProviderChange = onProviderChange;
    this.analytics = analytics;
    this.baseHost = baseHost;
    this.identifier = item?.metadata.identifier ?? '';
    this.subPrefix = bookreader.options.subPrefix || '';

    const files = bookreader.options.multipleBooksList?.by_subprefix ?? {};
    this.viewableFiles = Object.values(files);
    this.volumeCount = this.viewableFiles.length;
    this.label = `Viewable files (${this.volumeCount})`;

    this.panel = document.createElement(
      'ia-itemnav-viewable-files-panel',
    ) as IAItemNavViewableFilesPanel;
    this.panel.addSortToUrl = true;
    this.panel.subPrefix = this.subPrefix;
    this.panel.baseHost = baseHost;
    this.panel.fileList = [...this.viewableFiles];
    this.component = html`${this.panel}`;

    this.sortFilesComponent = document.createElement(
      'ia-itemnav-sort-files-button',
    ) as IAItemNavSortFilesButton;
    this.sortFilesComponent.fileListRaw = this.viewableFiles;
    this.sortFilesComponent.addEventListener('fileListSorted', e =>
      this.handleFileListSorted(e as CustomEvent),
    );
    this.actionButton = html`${this.sortFilesComponent}`;

    // The sort order comes from the query param.
    const { urlPlugin } = bookreader;
    if (urlPlugin) {
      urlPlugin.pullFromAddressBar();
      const urlSortValue = urlPlugin.getUrlParam('sort');
      if (urlSortValue === 'title_asc' || urlSortValue === 'title_desc') {
        this.sortOrderBy = urlSortValue;
      }
    }

    this.sortFilesComponent.sortVolumes(this.sortOrderBy);
    this.onProviderChange(this.bookreader);
  }

  private async handleFileListSorted(event: CustomEvent): Promise<void> {
    const { sortType, sortedFiles } = event.detail as {
      sortType: FileSortOption;
      sortedFiles: ViewableFileInfo[];
    };

    this.viewableFiles = sortedFiles;
    this.sortOrderBy = sortType;

    this.panel.sortOrderBy = sortType;
    this.panel.fileList = [...this.viewableFiles];
    // A panel that isn't on the page never finishes updating.
    if (this.panel.isConnected) await this.panel.updateComplete;

    const { urlPlugin } = this.bookreader;
    if (urlPlugin) {
      urlPlugin.pullFromAddressBar();
      if (this.sortOrderBy !== 'default') {
        urlPlugin.setUrlParam('sort', this.sortOrderBy);
      } else {
        urlPlugin.removeUrlParam('sort');
      }
    }

    this.onProviderChange(this.bookreader);

    this.analytics?.send_event(
      'BookReader',
      `VolumesSort|${this.sortOrderBy}`,
      window.location.pathname,
    );
  }
}
