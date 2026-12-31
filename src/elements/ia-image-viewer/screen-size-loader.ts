import type {
  ImageViewerImage,
  ScreenSizeOutcome,
  ScreenSizeRequestDetail,
} from './models';

/**
 * How long an image has to be on screen before its neighbours' copies are
 * asked for, so that flipping through a set doesn't ask for every one.
 */
export const SCREEN_SIZE_PRELOAD_DELAY_MS = 500;

/**
 * A move this soon after the one before is someone flipping through, and the
 * image they're on has to stay this long before its copy is asked for.
 */
export const SCREEN_SIZE_FLIP_DELAY_MS = 500;

/** An image that has a screen-size copy to load. */
export type ScreenSizeCopy = { url: string; image: ImageViewerImage };

type Held = ScreenSizeCopy & {
  element: HTMLImageElement;
  preload: boolean;
  startedAt: number;
  pending: boolean;
};

/**
 * Makes every request for a screen-size copy, so that each can be stopped,
 * timed and reported in one place. A slide showing the same URL shares the
 * request.
 *
 * Copies load ahead of time one at a time, because a server that makes them on
 * request is much slower when asked for several at once. Each copy's `<img>`
 * is held so that showing it needs no second request.
 */
export class ScreenSizeLoader {
  private held = new Map<string, Held>();

  /** Copies that have arrived, which the browser can show again from cache. */
  private arrived = new Set<string>();

  private queue: ScreenSizeCopy[] = [];

  private timer?: ReturnType<typeof setTimeout>;

  private readonly onEnd: (detail: ScreenSizeRequestDetail) => void;

  constructor(onEnd: (detail: ScreenSizeRequestDetail) => void) {
    this.onEnd = onEnd;
  }

  /** Whether a copy can be shown straight away. */
  has(url: string): boolean {
    return this.arrived.has(url);
  }

  /** Whether a copy has arrived or is on its way. */
  requested(url: string): boolean {
    return this.arrived.has(url) || this.held.has(url);
  }

  /** Loads the copy for the image on screen, now. */
  show(copy: ScreenSizeCopy): void {
    this.request(copy, false);
  }

  /** Loads these, in order, after a short wait. */
  preload(copies: ScreenSizeCopy[]): void {
    this.stopWaiting();
    if (savingData()) return;
    this.queue = copies;
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.loadNext();
    }, SCREEN_SIZE_PRELOAD_DELAY_MS);
  }

  /** Stops every request that isn't for one of these. */
  keepOnly(urls: (string | undefined)[]): void {
    this.stopWaiting();
    this.queue = [];
    const kept = new Set(urls);
    for (const url of [...this.held.keys()]) {
      if (!kept.has(url)) this.drop(url, 'canceled');
    }
  }

  /** Stops a request whose copy is no good. */
  giveUp(url: string, outcome: 'failed' | 'timeout'): void {
    this.queue = this.queue.filter(copy => copy.url !== url);
    this.drop(url, outcome);
    this.loadNext();
  }

  clear(): void {
    this.keepOnly([]);
  }

  private request(copy: ScreenSizeCopy, preload: boolean): void {
    if (this.held.has(copy.url)) return;
    const element = new Image();
    const entry: Held = {
      ...copy,
      element,
      preload,
      startedAt: performance.now(),
      // A copy that has arrived before comes from the browser's cache.
      pending: !this.arrived.has(copy.url),
    };
    element.onload = () => {
      this.arrived.add(copy.url);
      this.settle(entry, 'loaded');
      this.loadNext();
    };
    element.onerror = () => {
      this.giveUp(copy.url, 'failed');
    };
    this.held.set(copy.url, entry);
    element.src = copy.url;
  }

  /** Reports how a request ended, once. */
  private settle(entry: Held, outcome: ScreenSizeOutcome): void {
    if (!entry.pending) return;
    entry.pending = false;
    const { image, preload, startedAt } = entry;
    this.onEnd({
      image,
      preload,
      outcome,
      durationMs: performance.now() - startedAt,
    });
  }

  private drop(url: string, outcome: ScreenSizeOutcome): void {
    const entry = this.held.get(url);
    if (!entry) return;
    this.held.delete(url);
    entry.element.onload = entry.element.onerror = null;
    if (entry.pending) entry.element.removeAttribute('src');
    this.settle(entry, outcome);
  }

  private stopWaiting(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
  }

  private loadNext(): void {
    // Another copy finishing doesn't cut the wait short.
    if (this.timer !== undefined) return;
    if ([...this.held.values()].some(entry => entry.pending)) return;
    const next = this.queue.find(copy => !this.held.has(copy.url));
    if (next) this.request(next, true);
  }
}

/** Whether the person has asked their browser to use less data. */
function savingData(): boolean {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return !!connection?.saveData;
}
