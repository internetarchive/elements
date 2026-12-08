import type { BookReader } from '@internetarchive/bookreader';

class BookReaderStub {
  init: () => void;

  resize: () => void;

  isFullscreen: () => boolean;

  exitFullScreen: () => void;

  jumpToIndex: (index: number) => void;

  getPageURI: (index: number, reduce: number, rotate: number) => string;

  constructor() {
    this.init = () => {};
    this.resize = () => {};
    this.isFullscreen = () => false;
    this.exitFullScreen = () => {};
    this.jumpToIndex = () => {};
    this.getPageURI = (index: number, reduce: number, rotate: number) =>
      `${index}/${reduce}/${rotate}`;
  }
}

/** The stub, typed as the real class so it can be passed where one is expected. */
export const BookReaderClass = BookReaderStub as unknown as typeof BookReader;
