/**
 * The BookReader fields ia-music-player uses. Temporary: this file goes away
 * when BookReader ships its own types (WEBDEV-10229), and these become
 * `import type` from @internetarchive/bookreader.
 */
export interface IaItemMetadata {
  title: string;
  identifier: string;
}

export type BRImageInfo = {
  height: number;
  width: number;
  leafNum: number;
  pageSide: 'R' | 'L';
  pageType: 'Normal' | string;
  uri: string;
};

export type BookManifest = {
  data: {
    streamOnly: boolean;
    isRestricted: boolean;
    id: IaItemMetadata['identifier'];
    subPrefix: IaItemMetadata['identifier'] | string; // sub file path
    bookUrl: string;
  };
  brOptions: {
    data: [[BRImageInfo] | [BRImageInfo, BRImageInfo]];
  };
  metadata: object;
};

export interface BookReader {
  init: () => void;
  resize: () => void;
  jumpToIndex: (index: number) => void;
  getPageURI: (index: number, reduce: number, rotate: number) => string;
  isFullscreen: () => boolean;
  exitFullScreen: () => void;
}

/**
 * BookReader's constructor. The host page imports it and passes it to the
 * elements that need it.
 */
export interface BookReaderConstructor {
  new (options: Record<string, unknown>): BookReader;
  prototype: {
    getPageURI: BookReader['getPageURI'];
  };
}
