import type { TemplateResult } from 'lit';
import type {
  MenuProviderInterface,
  MenuShortcutInterface,
} from '@src/elements/ia-item-navigator/interfaces/menu-interfaces';
import type { ViewableFileInfo } from '@src/elements/ia-item-navigator/menus/models';

/**
 * The slice of BookReader's API that `ia-bookreader-shell` and its menu
 * providers use. The shell never imports BookReader. The page hands it an
 * instance through the `bookreader` property, or through the
 * `BookReader:PostInit` event, and anything that satisfies this interface
 * works.
 */
export interface BookReaderInterface {
  options: BookReaderOptionsInterface;
  /** The book's sub-prefix, for a multi-volume item. */
  subPrefix?: string;
  refs: {
    /** The jQuery-wrapped element BookReader draws into. */
    $br?: ArrayLike<Element | undefined>;
    /** The jQuery-wrapped element that holds the pages. */
    $brContainer: { css(property: string, value: string): unknown };
  };
  /** True while BookReader is mid-animation. */
  animating?: boolean;
  urlPlugin?: BookReaderUrlPluginInterface;
  /** Set by the shell to itself so plugins can register menus. */
  shell?: unknown;
  resize(): void;
  zoom(direction: number): void;
  isFullscreen(): boolean;
  exitFullScreen(): void | Promise<void>;
}

export interface BookReaderOptionsInterface {
  enableFSLogoShortcut?: boolean;
  enableMultipleBooks?: boolean;
  /** Read by the menu providers the search slice adds. */
  enableSearch?: boolean;
  /** Read by the menu providers the bookmarks slice adds. */
  enableBookmarks?: boolean;
  isProtected?: boolean;
  subPrefix?: string;
  multipleBooksList?: {
    by_subprefix: Record<string, ViewableFileInfo>;
  };
}

export interface BookReaderUrlPluginInterface {
  pullFromAddressBar(): void;
  getUrlParam(name: string): string | undefined;
  setUrlParam(name: string, value: string): void;
  removeUrlParam(name: string): void;
}

/** The `BookReader:*` events BookReader dispatches on `window`. */
export interface BookReaderEvent extends Event {
  detail: { props?: BookReaderInterface };
}

/**
 * Reports a UI event to analytics. Shaped like the `archive_analytics` object
 * archive.org pages carry, which is what a page passes in.
 */
export interface BookReaderAnalyticsInterface {
  send_event(
    category: string,
    action: string,
    label?: string,
    additionalEventParams?: Record<string, unknown>,
  ): void;
  send_event_no_sampling?(
    category: string,
    action: string,
    label?: string,
    additionalEventParams?: Record<string, unknown>,
  ): void;
}

/**
 * One available download format: `[type, url]`, with `type` being `pdf`,
 * `epub`, `lcppdf` or `lcpepub`.
 */
export type DownloadableType = [string, string];

/** The lending details the shell reads to decide whether to offer downloads. */
export interface LendingStatusInterface {
  /** An empty array stands in for "no loan" (an artifact of PHP arrays). */
  user_loan_record?: { type?: string } | unknown[];
}

/**
 * A menu the shell can list. Providers a plugin registers need only the
 * shortcut fields. The rest is optional.
 */
export type ShellMenuProvider = MenuShortcutInterface &
  Partial<
    Omit<MenuProviderInterface, keyof MenuShortcutInterface | 'menuDetails'>
  > & {
    /** Shown beside the label, e.g. `(2 active)`. */
    menuDetails?: TemplateResult | string;
  };

/** The values every provider the shell builds is given. */
export interface BaseProviderConfig {
  baseHost: string;
  bookreader: BookReaderInterface;
  item?: ShellItemInterface;
  signedIn: boolean;
  isAdmin: boolean;
  analytics?: BookReaderAnalyticsInterface;
  onProviderChange: (bookreader?: BookReaderInterface) => void;
}

/** The item metadata the shell reads. */
export interface ShellItemInterface {
  metadata: {
    identifier: string;
    creator?: string | string[];
    title?: string;
  };
}
