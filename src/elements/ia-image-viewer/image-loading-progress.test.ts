import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import { PROGRESS_DELAY_MS } from './ia-imgview-slide';
import { querySlide, settle } from './image-viewer.test-helpers';
import { loadImageFile } from './load-image-file';
import type { ImageViewerImage } from './models';

const GIF = Uint8Array.from(
  atob('R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=='),
  c => c.charCodeAt(0),
);

const image = (
  n: number,
  fileSize: number | undefined = 20_000_000,
): ImageViewerImage => ({ name: `p${n}.gif`, url: `/big/${n}`, fileSize });

/** A download the test feeds by hand. */
type Download = {
  url: string;
  signal: AbortSignal;
  send: (bytes: Uint8Array) => Promise<void>;
  end: () => Promise<void>;
  fail: () => Promise<void>;
};

const pause = (ms = 20): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

/** Stands in for `fetch`, leaving each response open. */
function fakeFetch(length?: number, status = 200): Download[] {
  const downloads: Download[] = [];
  vi.spyOn(window, 'fetch').mockImplementation(async (url, init) => {
    let stream!: ReadableStreamDefaultController<Uint8Array>;
    const body = new ReadableStream<Uint8Array>({
      start: controller => {
        stream = controller;
      },
    });
    const signal = init!.signal!;
    signal.addEventListener('abort', () => stream.error(signal.reason));
    downloads.push({
      url: String(url),
      signal,
      send: async bytes => {
        stream.enqueue(bytes);
        await pause();
      },
      end: async () => {
        stream.close();
        await pause();
      },
      fail: async () => {
        stream.error(new TypeError('network'));
        await pause();
      },
    });
    const headers = new Headers({ 'content-type': 'image/gif' });
    if (length) headers.set('content-length', String(length));
    return new Response(body, { status, headers });
  });
  return downloads;
}

async function viewerOf(images: ImageViewerImage[]): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer .images=${images}></ia-image-viewer>`,
  );
  await pause();
  await settle(el);
  return el;
}

const bar = (el: IAImageViewer): HTMLElement | null =>
  querySlide<HTMLElement>(el, '[role="progressbar"]');

const mainImage = (el: IAImageViewer): HTMLImageElement =>
  querySlide<HTMLImageElement>(el, '.main-image')!;

const barShown = async (el: IAImageViewer): Promise<void> => {
  await pause(PROGRESS_DELAY_MS + 50);
  await settle(el);
};

/** Finishes a download and waits for the picture to show from it. */
async function finish(el: IAImageViewer, download: Download): Promise<void> {
  await download.send(GIF);
  await download.end();
  await vi.waitFor(() =>
    expect(mainImage(el).classList.contains('loaded')).toBe(true),
  );
  await settle(el);
}

describe('large image progress', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.querySelectorAll('ia-image-viewer').forEach(e => e.remove());
  });

  test('waits a moment before showing a bar', async () => {
    fakeFetch(100);
    const el = await viewerOf([image(1)]);
    expect(bar(el)).toBeNull();
    await barShown(el);
    expect(bar(el)?.getAttribute('aria-label')).toBe('Loading image');
  });

  test('shows the percent downloaded', async () => {
    const downloads = fakeFetch(GIF.length * 4);
    const el = await viewerOf([image(1)]);
    await barShown(el);
    await downloads[0].send(GIF);
    await settle(el);
    expect(bar(el)?.getAttribute('aria-valuenow')).toBe('25');
    expect(querySlide<HTMLElement>(el, '.progress-fill')?.style.width).toBe(
      '25%',
    );
  });

  test('measures against the known size with no Content-Length', async () => {
    const downloads = fakeFetch();
    const el = await viewerOf([image(1)]);
    await barShown(el);
    await downloads[0].send(new Uint8Array(2_000_000));
    await settle(el);
    expect(bar(el)?.getAttribute('aria-valuenow')).toBe('10');
  });

  test('has no percent when the size is unknown', async () => {
    const fractions: (number | null)[] = [];
    const downloads = fakeFetch();
    const loading = loadImageFile('/big/1', {
      signal: new AbortController().signal,
      onProgress: fraction => fractions.push(fraction),
    });
    await pause();
    await downloads[0].send(GIF);
    await downloads[0].end();
    expect((await loading).size).toBe(GIF.length);
    expect(new Set(fractions)).toEqual(new Set([null]));
  });

  test('asks for the file once and shows it from a blob URL', async () => {
    const downloads = fakeFetch(GIF.length);
    const revoke = vi.spyOn(URL, 'revokeObjectURL');
    const el = await viewerOf([image(1)]);
    expect(mainImage(el).hasAttribute('src')).toBe(false);
    await finish(el, downloads[0]);
    const src = mainImage(el).getAttribute('src')!;
    expect(src.startsWith('blob:')).toBe(true);
    // The link stays good while it's on screen.
    expect(revoke).not.toHaveBeenCalled();
    el.images = [image(1)];
    await settle(el);
    expect(downloads).toHaveLength(1);
    el.remove();
    await pause();
    expect(revoke).toHaveBeenCalledWith(src);
  });

  test('has a live URL again when put back', async () => {
    const downloads = fakeFetch(GIF.length);
    const el = await viewerOf([image(1)]);
    await finish(el, downloads[0]);
    const before = mainImage(el).getAttribute('src');
    const parent = el.parentElement!;
    el.remove();
    await pause();
    parent.append(el);
    await pause();
    await settle(el);
    const after = mainImage(el).getAttribute('src')!;
    expect(after).not.toBe(before);
    const probe = new Image();
    probe.src = after;
    await probe.decode();
    expect(downloads).toHaveLength(1);
  });

  test('keeps no file that would not show', async () => {
    const downloads = fakeFetch(3);
    const el = await viewerOf([
      { ...image(1), url: '/__test__/never-starts.gif?bad' },
    ]);
    const offered = vi.fn();
    el.shadowRoot!.addEventListener('imageFile', offered);
    await downloads[0].send(new Uint8Array([1, 2, 3]));
    await downloads[0].end();
    await vi.waitFor(() =>
      expect(mainImage(el).getAttribute('src')).toContain('never-starts'),
    );
    expect(offered).not.toHaveBeenCalled();
  });

  test('asks for nothing when removed part way', async () => {
    const downloads = fakeFetch(100);
    const el = await viewerOf([image(1)]);
    const img = mainImage(el);
    el.remove();
    await pause();
    expect(downloads[0].signal.aborted).toBe(true);
    expect(img.hasAttribute('src')).toBe(false);
  });

  test('fades the bar out once the image is in', async () => {
    const downloads = fakeFetch(GIF.length);
    const el = await viewerOf([image(1)]);
    await barShown(el);
    await finish(el, downloads[0]);
    expect(bar(el)?.classList.contains('done')).toBe(true);
    expect(bar(el)?.getAttribute('aria-valuenow')).toBe('100');
    await vi.waitFor(() =>
      expect(getComputedStyle(bar(el)!).visibility).toBe('hidden'),
    );
  });

  test.each([
    ['the request is refused', 403],
    ['the download breaks off', 200],
  ])('falls back to a plain <img> when %s', async (_why, status) => {
    const downloads = fakeFetch(100, status);
    // The plain <img> really asks for this, and hears nothing back.
    const url = '/__test__/never-starts.gif?plain';
    const el = await viewerOf([{ ...image(1), url }]);
    await barShown(el);
    if (status === 200) await downloads[0].fail();
    await settle(el);
    expect(mainImage(el).getAttribute('src')).toBe(url);
    expect(bar(el)?.classList.contains('indeterminate')).toBe(true);
    expect(bar(el)?.hasAttribute('aria-valuenow')).toBe(false);
  });

  test('stops the download on moving to another image', async () => {
    const downloads = fakeFetch(100);
    const el = await viewerOf([image(1), image(2)]);
    el.currentImageName = 'p2.gif';
    await settle(el);
    expect(downloads.map(d => d.signal.aborted)).toEqual([true, false]);
    expect(downloads[1].url).toBe('/big/2');
    expect(bar(el)).toBeNull();
  });

  test('keeps the two files last viewed, and asks again for an older one', async () => {
    const downloads = fakeFetch(GIF.length);
    const el = await viewerOf([image(1), image(2), image(3)]);
    const show = async (n: number): Promise<void> => {
      el.currentImageName = `p${n}.gif`;
      await settle(el);
      await pause();
    };
    await finish(el, downloads[0]);
    await show(2);
    await finish(el, downloads[1]);
    await show(1);
    expect(downloads).toHaveLength(2);
    await show(3);
    await finish(el, downloads[2]);
    await show(1);
    expect(downloads).toHaveLength(3);
    await show(2);
    expect(downloads.map(d => d.url)).toEqual([
      '/big/1',
      '/big/2',
      '/big/3',
      '/big/2',
    ]);
  });

  test('leaves a small image to a plain <img>', async () => {
    const downloads = fakeFetch(100);
    const el = await viewerOf([image(1, 500)]);
    await barShown(el);
    expect(downloads).toHaveLength(0);
    expect(mainImage(el).getAttribute('src')).toBe('/big/1');
    expect(bar(el)).toBeNull();
  });
});
