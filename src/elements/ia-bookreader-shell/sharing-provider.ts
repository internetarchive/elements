import { html, type TemplateResult } from 'lit';
import '@src/elements/ia-item-navigator/menus/ia-itemnav-share-panel';
import { shareIcon } from '@src/elements/ia-item-navigator/menus/ia-itemnav-share-panel';
import type {
  BaseProviderConfig,
  ShellMenuProvider,
} from './bookreader-interface';

/** The "Share this book" menu. Needs the item's metadata. */
export class SharingProvider implements ShellMenuProvider {
  id = 'share';

  label = 'Share this book';

  icon: TemplateResult = shareIcon;

  identifier: string;

  baseHost: string;

  subPrefix: string;

  component: TemplateResult;

  constructor({ item, baseHost, bookreader }: BaseProviderConfig) {
    const { identifier = '', creator, title } = item?.metadata ?? {};
    const creatorToUse = Array.isArray(creator) ? creator[0] : creator;
    const subPrefix = bookreader.options.subPrefix || '';

    this.identifier = identifier;
    this.baseHost = baseHost;
    this.subPrefix = subPrefix;
    this.component = html`<ia-itemnav-share-panel
      .identifier=${identifier}
      .type=${'book'}
      .creator=${creatorToUse ?? ''}
      .description=${title ?? ''}
      .baseHost=${baseHost}
      .fileSubPrefix=${subPrefix}
    ></ia-itemnav-share-panel>`;
  }
}
