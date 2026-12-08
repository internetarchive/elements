import type { BookReader } from '../interfaces-types';

export class BookReaderClass implements BookReader {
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
