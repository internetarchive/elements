import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import { querySlide, settle } from './image-viewer.test-helpers';
import type { ImageViewerImage, ScreenSizeRequestDetail } from './models';
import {
  SCREEN_SIZE_FLIP_DELAY_MS,
  SCREEN_SIZE_PRELOAD_DELAY_MS,
  ScreenSizeLoader,
} from './screen-size-loader';

const GIF = Uint8Array.from(
  atob('R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=='),
  c => c.charCodeAt(0),
);

/** A URL of its own that loads. */
const picture = (): string =>
  URL.createObjectURL(new Blob([GIF], { type: 'image/gif' }));

/** A URL the test server never answers. */
const stuck = (name: string): string => `/__test__/never-starts.gif?${name}`;

const image = (n: number, screenSizeUrl = picture()): ImageViewerImage => ({
  name: `p${n}.png`,
  url: stuck(`original${n}`),
  fileSize: 20_000_000,
  screenSizeUrl,
});

const pause = (ms = 20): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

const afterPreloadDelay = (): Promise<void> =>
  pause(SCREEN_SIZE_PRELOAD_DELAY_MS + 100);

async function viewerOf(
  images: ImageViewerImage[],
  timeout = 20_000,
): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      .images=${images}
      .screenSizeTimeoutMs=${timeout}
    ></ia-image-viewer>`,
  );
  await pause();
  await settle(el);
  return el;
}

const mainImage = (el: IAImageViewer): HTMLImageElement =>
  querySlide<HTMLImageElement>(el, '.main-image')!;

/** The screen-size copies the loader is asked to preload, in order. */
function watchPreloads(): string[] {
  const asked: string[] = [];
  const preload = ScreenSizeLoader.prototype.preload;
  vi.spyOn(ScreenSizeLoader.prototype, 'preload').mockImplementation(function (
    this: ScreenSizeLoader,
    copies,
  ) {
    asked.push(...copies.map(copy => copy.url));
    preload.call(this, copies);
  });
  return asked;
}

describe('screen-size copies', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.querySelectorAll('ia-image-viewer').forEach(e => e.remove());
  });

  test('shows the copy of a large image and links to the original', async () => {
    const one = image(1);
    const el = await viewerOf([one]);
    expect(mainImage(el).getAttribute('src')).toBe(one.screenSizeUrl);
    expect(querySlide(el, 'a')?.getAttribute('href')).toBe(one.url);
  });

  test('shows a small image as it is', async () => {
    const one = { ...image(1), url: picture(), fileSize: 500 };
    const el = await viewerOf([one]);
    expect(mainImage(el).getAttribute('src')).toBe(one.url);
  });

  test('says nothing about the size while the copy loads', async () => {
    const el = await viewerOf([image(1, stuck('copy'))]);
    await pause(50);
    await settle(el);
    expect(
      el.shadowRoot!.querySelector('.large-image-notice')?.textContent?.trim(),
    ).toBe('');
  });

  test('loads the original when the copy fails', async () => {
    const one = image(1, 'data:image/gif;base64,AAAA');
    const el = await viewerOf([one]);
    await vi.waitFor(() =>
      expect(mainImage(el).getAttribute('src')).toBe(one.url),
    );
    // The notice waits a frame for its live region, which is slow under load.
    await vi.waitFor(() =>
      expect(
        el.shadowRoot!.querySelector('.large-image-notice')?.textContent,
      ).toContain('large image'),
    );
  });

  test('loads the original when the copy is too slow', async () => {
    const one = image(1, stuck('slow'));
    const el = await viewerOf([one], 50);
    await pause(100);
    await settle(el);
    expect(mainImage(el).getAttribute('src')).toBe(one.url);
  });

  test('preloads the next copy and then the previous one', async () => {
    const asked = watchPreloads();
    const images = [image(1), image(2), image(3), image(4)];
    await viewerOf(images);
    await afterPreloadDelay();
    expect([...new Set(asked)]).toEqual([
      images[1].screenSizeUrl,
      images[3].screenSizeUrl,
    ]);
  });

  test('preloads the way the person is going first', async () => {
    const images = [image(1), image(2), image(3), image(4)];
    const el = await viewerOf(images);
    await afterPreloadDelay();
    const asked = watchPreloads();
    el.showPrevious();
    await afterPreloadDelay();
    await settle(el);
    expect(asked[0]).toBe(images[2].screenSizeUrl);
  });

  test('says how the request on screen ended', async () => {
    const ended = vi.fn();
    const el = await viewerOf([image(1, stuck('mine'))], 100);
    el.addEventListener('screenSizeRequestEnded', e =>
      ended((e as CustomEvent<ScreenSizeRequestDetail>).detail.outcome),
    );
    await pause(150);
    expect(ended.mock.calls).toEqual([['timeout']]);
  });

  test('keeps the copy of the image just left, which is still next', async () => {
    const ended = vi.fn();
    const el = await viewerOf([
      image(1, stuck('left')),
      image(2, stuck('to')),
      image(3),
    ]);
    el.addEventListener('screenSizeRequestEnded', ended);
    el.showNext();
    await settle(el);
    await pause();
    expect(ended).not.toHaveBeenCalled();
  });

  test('goes on preloading after a move', async () => {
    const preloaded: string[] = [];
    const images = [image(1), image(2), image(3), image(4), image(5)];
    const el = await viewerOf(images);
    await pause(SCREEN_SIZE_PRELOAD_DELAY_MS * 3);
    el.addEventListener('screenSizeRequestEnded', e => {
      const { detail } = e as CustomEvent<ScreenSizeRequestDetail>;
      if (detail.preload) preloaded.push(detail.image.name);
    });
    el.showNext();
    await vi.waitFor(() => expect(preloaded).toContain('p3.png'), {
      timeout: 3000,
    });
  });

  test('reports a copy that failed to preload, once', async () => {
    const ended: string[] = [];
    const made = new ScreenSizeLoader(e => ended.push(e.outcome));
    const bad = 'data:image/gif;base64,AAAA';
    made.preload([{ url: bad, image: image(1, bad) }]);
    await vi.waitFor(() => expect(ended).toEqual(['failed']), {
      timeout: 3000,
    });
    await pause(100);
    expect(ended).toEqual(['failed']);
  });

  test('asks only for the first and last copy when flipping through', async () => {
    const images = [1, 2, 3, 4, 5].map(n => image(n, stuck(`flip${n}`)));
    const el = await viewerOf(images);
    el.screenSizePreloadCount = 0;
    const show = vi.spyOn(ScreenSizeLoader.prototype, 'show');

    for (let i = 0; i < 4; i += 1) {
      el.showNext();
      await settle(el);
    }
    const shown = (): string[] => [
      ...new Set(show.mock.calls.map(([copy]) => copy.url)),
    ];
    expect(shown()).toEqual([images[1].screenSizeUrl]);

    await pause(SCREEN_SIZE_FLIP_DELAY_MS + 100);
    await settle(el);
    expect(shown()).toEqual([images[1].screenSizeUrl, images[4].screenSizeUrl]);
  });

  test('loads no flipped-past copy when moves interrupt the slide', async () => {
    const images = [1, 2, 3, 4, 5].map(n => image(n, stuck(`mid${n}`)));
    const el = await viewerOf(images);
    el.screenSizePreloadCount = 0;
    const loading: (string | null)[] = [];

    for (let i = 0; i < 4; i += 1) {
      el.showNext();
      await el.updateComplete;
      await settle(el);
      loading.push(mainImage(el)?.getAttribute('src') ?? null);
    }

    // Each entry is the slide being left. Only the first image's copy was
    // still wanted when it was read.
    expect(loading.slice(1)).toEqual([null, null, null]);
  });

  test('asks for a held copy when the viewer is put back', async () => {
    const images = [1, 2, 3].map(n => image(n, stuck(`back${n}`)));
    const el = await viewerOf(images);
    for (const { name } of images.slice(1)) {
      el.currentImageName = name;
      await el.updateComplete;
    }
    await settle(el);
    expect(mainImage(el)).toBeNull();
    const parent = el.parentElement!;

    el.remove();
    await pause();
    parent.append(el);
    await settle(el);

    expect(mainImage(el).getAttribute('src')).toBe(images[2].screenSizeUrl);
  });

  test('drops a held copy when the images are emptied', async () => {
    const images = [1, 2, 3].map(n => image(n, stuck(`empty${n}`)));
    const el = await viewerOf(images);
    el.showNext();
    el.showNext();
    await settle(el);
    const show = vi.spyOn(ScreenSizeLoader.prototype, 'show');

    el.images = [];
    await pause(SCREEN_SIZE_FLIP_DELAY_MS + 100);

    expect(show).not.toHaveBeenCalled();
  });

  test('ignores an image that was replaced before it finished', async () => {
    const images = [
      { ...image(1), url: stuck('slow'), fileSize: 500 },
      image(2, stuck('copy2')),
    ];
    const el = await viewerOf(images);
    const replaced = mainImage(el);

    el.currentImageName = images[1].name;
    await el.updateComplete;
    await settle(el);
    replaced.dispatchEvent(new Event('load'));
    await settle(el);

    expect(mainImage(el).classList.contains('loaded')).toBe(false);
  });

  test('preloads none when the count is 0', async () => {
    const asked = watchPreloads();
    const el = await viewerOf([image(1), image(2), image(3)]);
    el.screenSizePreloadCount = 0;
    asked.length = 0;
    el.currentImageName = 'p2.png';
    await afterPreloadDelay();
    expect(asked).toEqual([]);
  });
});

describe('ScreenSizeLoader', () => {
  const copy = (url: string) => ({ url, image: image(1, url) });

  const loader = () => {
    const ended: ScreenSizeRequestDetail[] = [];
    const made = new ScreenSizeLoader(detail => ended.push(detail));
    const summary = (): string[] =>
      ended.map(e => `${e.preload ? 'preload' : 'shown'} ${e.outcome}`);
    return { made, ended, summary };
  };

  test('preloads one at a time, after a wait', async () => {
    const { made, summary } = loader();
    const b = picture();
    made.preload([copy(stuck('a')), copy(b)]);
    await afterPreloadDelay();
    expect(made.has(b)).toBe(false);
    expect(summary()).toEqual([]);
    made.clear();
    expect(summary()).toEqual(['preload canceled']);
  });

  test('reports each arrival once, and not a reuse', async () => {
    const { made, ended, summary } = loader();
    const [a, b] = [picture(), picture()];
    made.show(copy(a));
    await pause(50);
    made.preload([copy(b)]);
    await vi.waitFor(() => expect(made.has(b)).toBe(true), { timeout: 3000 });
    made.show(copy(b));
    made.keepOnly([]);
    made.show(copy(a));
    await pause(50);
    expect(summary()).toEqual(['shown loaded', 'preload loaded']);
    expect(ended[0].durationMs).toBeGreaterThanOrEqual(0);
  });

  test.each(['failed', 'timeout'] as const)('reports %s', outcome => {
    const { made, summary } = loader();
    made.show(copy(stuck(outcome)));
    made.giveUp(stuck(outcome), outcome);
    expect(summary()).toEqual([`shown ${outcome}`]);
  });

  test('keeps its wait when another copy finishes', async () => {
    const loader = new ScreenSizeLoader(() => {});
    const next = stuck('waits');
    loader.preload([{ url: next, image: image(2, next) }]);
    loader.show({ url: picture(), image: image(1) });
    await pause(100);
    expect(loader.requested(next)).toBe(false);

    await afterPreloadDelay();
    expect(loader.requested(next)).toBe(true);
    loader.clear();
  });

  test('preloads nothing when the browser is saving data', async () => {
    const { made, summary } = loader();
    Object.defineProperty(navigator, 'connection', {
      configurable: true,
      value: { saveData: true },
    });
    made.preload([copy(picture())]);
    await afterPreloadDelay();
    delete (navigator as { connection?: unknown }).connection;
    made.clear();
    expect(summary()).toEqual([]);
  });
});
