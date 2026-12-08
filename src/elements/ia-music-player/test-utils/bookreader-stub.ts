import type { BookReader } from '../interfaces-types';
import { linerNotesManifestStub } from './liner-notes-stub';

export class BookReaderClass implements BookReader {
  init: () => void;

  resize: () => void;

  isFullscreen: () => boolean;

  exitFullScreen: () => void;

  enterFullScreen: () => void;

  jumpToIndex: (index: number) => void;

  getPageURI: (index: number, reduce: number, rotate: number) => string;

  ppi: string;

  options: BookReader['options'];

  constructor() {
    this.init = () => {};
    this.resize = () => {};
    this.isFullscreen = () => false;
    this.enterFullScreen = () => {};
    this.exitFullScreen = () => {};
    this.jumpToIndex = () => {};
    this.getPageURI = (index: number, reduce: number, rotate: number) =>
      `${index}/${reduce}/${rotate}`;
    this.ppi = '';
    this.options = {
      data: linerNotesManifestStub.brOptions
        .data as BookReader['options']['data'],
    };
  }
}
