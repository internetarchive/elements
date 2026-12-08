import { html, type TemplateResult } from 'lit';
import dlIcon from '@src/icons/dl';
import { iconBox } from '@src/utils/icon-box';
import './ia-bookreader-downloads';
import type { BookDownloadOption } from './ia-bookreader-downloads';
import type {
  BaseProviderConfig,
  DownloadableType,
  ShellMenuProvider,
} from '../bookreader-interface';

/** Per format: the button text for a protected book, and the panel note. */
const menuBase: Record<string, { type: string; note: string }> = {
  pdf: {
    type: 'Encrypted Adobe PDF',
    note: 'PDF files contain high quality images of pages.',
  },
  lcppdf: {
    type: 'LCP PDF',
    note: 'PDF files contain high quality images of pages.',
  },
  lcpepub: {
    type: 'LCP ePub',
    note: 'ePub files are smaller in size, but may contain errors.',
  },
  epub: {
    type: 'Encrypted Adobe ePub',
    note: 'ePub files are smaller in size, but may contain errors.',
  },
};

/** The button text for an unprotected book. */
const publicMenuBase: Record<string, string> = {
  pdf: 'PDF',
  epub: 'ePub',
  lcppdf: 'LCP PDF',
  lcpepub: 'LCP ePub',
};

/** The "Downloadable files" menu. Call `update` with the available types. */
export class DownloadsProvider implements ShellMenuProvider {
  id = 'downloads';

  label = 'Downloadable files';

  icon: TemplateResult = iconBox(dlIcon);

  menuDetails = '';

  downloads: BookDownloadOption[] = [];

  component: TemplateResult = html``;

  isBookProtected: boolean;

  identifier: string;

  baseHost: string;

  subPrefix: string;

  constructor({ bookreader, item, baseHost }: BaseProviderConfig) {
    this.isBookProtected = bookreader?.options?.isProtected || false;
    this.identifier = item?.metadata.identifier ?? '';
    this.baseHost = baseHost;
    this.subPrefix = bookreader?.options?.subPrefix || '';
  }

  update(downloadTypes: DownloadableType[]): void {
    this.computeAvailableTypes(downloadTypes);
    this.component = html`<ia-bookreader-downloads
      .downloads=${this.downloads}
      .isBookProtected=${this.isBookProtected}
    ></ia-bookreader-downloads>`;

    const ending = this.downloads.length === 1 ? '' : 's';
    this.menuDetails = `(${this.downloads.length} format${ending})`;
  }

  /** Builds `downloads` from the types the book offers. */
  computeAvailableTypes(availableTypes: DownloadableType[] = []): void {
    this.downloads = availableTypes.reduce<BookDownloadOption[]>(
      (found, incoming = ['', '']) => {
        const [type = '', link = ''] = incoming;
        const formattedType = type.toLowerCase();
        const downloadOption = menuBase[formattedType];

        if (downloadOption) {
          found.push({
            ...downloadOption,
            url: link,
            type: this.isBookProtected
              ? downloadOption.type
              : publicMenuBase[formattedType],
          });
        }
        return found;
      },
      [],
    );
  }
}
