import { vi } from 'vitest';
import type { BookReaderInterface } from './bookreader-interface';

export type FakeBookReader = BookReaderInterface & {
  fullscreen: boolean;
  css: ReturnType<typeof vi.fn>;
};

/** A stand-in for BookReader with spies on what the shell calls. */
export function fakeBookReader(
  options: BookReaderInterface['options'] = {},
): FakeBookReader {
  const css = vi.fn();
  const br = {
    fullscreen: false,
    css,
    options,
    refs: {
      get $br() {
        return [document.querySelector('#BookReader') ?? undefined];
      },
      $brContainer: { css },
    },
    resize: vi.fn(),
    zoom: vi.fn(),
    isFullscreen: () => br.fullscreen,
    exitFullScreen: vi.fn(),
  } as FakeBookReader;
  return br;
}

export const sampleItem = {
  metadata: {
    identifier: 'sample-book',
    title: 'A Sample Book',
    creator: ['An Author', 'Another'],
  },
};
