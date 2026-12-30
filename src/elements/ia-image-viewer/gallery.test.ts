import { fixture } from '@open-wc/testing-helpers';
import { html, nothing } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type { ImageViewerGalleryMode } from './gallery';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import {
  makeImages,
  queryControls,
  querySlide,
  settle,
} from './image-viewer.test-helpers';

const PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

function images(count: number) {
  return makeImages(count).map((image, i) => ({
    ...image,
    url: PIXEL,
    thumbnail: `${PIXEL}#${i}`,
  }));
}

async function viewer(
  count: number,
  gallery?: ImageViewerGalleryMode,
  dir = 'ltr',
): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      dir=${dir}
      style="width: 700px; height: 500px"
      gallery=${gallery ?? nothing}
      .images=${images(count)}
    ></ia-image-viewer>`,
  );
  await settle(el);
  return el;
}

const thumbnails = (el: IAImageViewer): IAImageViewerThumbnails | null =>
  el.shadowRoot?.querySelector('ia-imgview-thumbnails') ?? null;

const tiles = (el: IAImageViewer): HTMLButtonElement[] =>
  Array.from(
    thumbnails(el)?.shadowRoot?.querySelectorAll<HTMLButtonElement>('.tile') ??
      [],
  );

const tile = (el: IAImageViewer, index: number): HTMLButtonElement | null =>
  thumbnails(el)?.shadowRoot?.querySelector(`.tile[data-index="${index}"]`) ??
  null;

const galleryButton = (el: IAImageViewer): HTMLButtonElement | null =>
  queryControls<HTMLButtonElement>(el, '.gallery-btn');

const focusedIndex = (el: IAImageViewer): string | undefined =>
  (thumbnails(el)?.shadowRoot?.activeElement as HTMLElement | null)?.dataset[
    'index'
  ];

const press = (target: Element | null | undefined, key: string): void => {
  target?.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, composed: true }),
  );
};

async function openGrid(el: IAImageViewer): Promise<void> {
  galleryButton(el)?.click();
  await vi.waitFor(() => expect(focusedIndex(el)).toBeDefined());
}

describe('image viewer gallery', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('is off by default', async () => {
    const el = await viewer(20);
    expect(galleryButton(el)).to.not.exist;
    expect(thumbnails(el)).to.not.exist;
    expect(queryControls(el, '.middle')).to.not.exist;
  });

  test.each(['grid', 'filmstrip'] as const)(
    'offers no %s for a single image',
    async mode => {
      const el = await viewer(1, mode);
      expect(galleryButton(el)).to.not.exist;
      expect(thumbnails(el)).to.not.exist;
    },
  );

  test('opens the grid on the current image and focuses it', async () => {
    const el = await viewer(200, 'grid');
    el.currentImageName = 'photo150.jpg';
    await settle(el);
    await openGrid(el);

    expect(focusedIndex(el)).toBe('149');
    expect(tile(el, 149)?.getAttribute('aria-current')).toBe('true');
    expect(tile(el, 149)?.getAttribute('aria-label')).toBe(
      'Image 150 of 200: photo150.jpg',
    );
    expect(galleryButton(el)?.getAttribute('aria-expanded')).toBe('true');
    expect(queryControls<HTMLElement>(el, '.prev')?.offsetWidth).toBe(0);
  });

  test('renders, and so requests, only the tiles near the screen', async () => {
    const el = await viewer(3000, 'grid');
    await openGrid(el);
    expect(tiles(el).length).toBeGreaterThan(5);
    expect(tiles(el).length).toBeLessThan(50);
    const srcs = tiles(el).map(t => t.querySelector('img')?.src);
    expect(srcs.every(src => src?.startsWith(`${PIXEL}#`))).toBe(true);
  });

  test('picking a tile shows that image and returns focus', async () => {
    const el = await viewer(20, 'grid');
    const changed = vi.fn();
    el.addEventListener('imageChanged', changed);
    await openGrid(el);

    tile(el, 7)?.click();
    await settle(el);

    expect(thumbnails(el)).to.not.exist;
    expect(queryControls(el, '.counter')?.textContent?.trim()).toBe('8 / 20');
    expect(changed).toHaveBeenCalledOnce();
    expect(changed.mock.calls[0][0].detail.index).toBe(7);
    await vi.waitFor(() =>
      expect(
        queryControls(el, '.gallery-btn')?.getRootNode() as ShadowRoot,
      ).to.have.property('activeElement', galleryButton(el)),
    );
    expect(
      querySlide(el, 'img.main-image')?.getAttribute('data-image-name'),
    ).toBe('photo8.jpg');
  });

  test('picking the current image closes without a change event', async () => {
    const el = await viewer(20, 'grid');
    const changed = vi.fn();
    el.addEventListener('imageChanged', changed);
    await openGrid(el);
    tile(el, 0)?.click();
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
    expect(changed).not.toHaveBeenCalled();
  });

  test('Escape closes the grid', async () => {
    const el = await viewer(20, 'grid');
    await openGrid(el);
    press(tile(el, 0), 'Escape');
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
  });

  test('the button closes the grid', async () => {
    const el = await viewer(20, 'grid');
    await openGrid(el);
    galleryButton(el)?.click();
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
  });

  test('arrow keys move between tiles without changing the image', async () => {
    const el = await viewer(200, 'grid');
    await openGrid(el);
    const columns = tiles(el).filter(
      t => t.style.top === tiles(el)[0].style.top,
    ).length;

    press(tile(el, 0), 'ArrowRight');
    await vi.waitFor(() => expect(focusedIndex(el)).toBe('1'));
    press(tile(el, 1), 'ArrowDown');
    await vi.waitFor(() => expect(focusedIndex(el)).toBe(`${1 + columns}`));
    press(tile(el, 1 + columns), 'End');
    await vi.waitFor(() => expect(focusedIndex(el)).toBe('199'));
    press(tile(el, 199), 'Home');
    await vi.waitFor(() => expect(focusedIndex(el)).toBe('0'));

    expect(el.currentIndex).toBe(0);
  });

  test('arrow keys are mirrored right to left', async () => {
    const el = await viewer(20, 'grid', 'rtl');
    await openGrid(el);
    press(tile(el, 0), 'ArrowLeft');
    await vi.waitFor(() => expect(focusedIndex(el)).toBe('1'));
  });

  test('the filmstrip follows the current image', async () => {
    const el = await viewer(200, 'filmstrip');
    expect(tile(el, 0)).to.exist;
    el.currentImageName = 'photo150.jpg';
    await settle(el);

    await vi.waitFor(() => expect(tile(el, 149)).to.exist);
    expect(tile(el, 149)?.getAttribute('aria-current')).toBe('true');
    expect(tiles(el).length).toBeLessThan(30);
  });

  test.each(['ltr', 'rtl'])(
    'the filmstrip has the current tile on screen, %s',
    async dir => {
      const el = await viewer(200, 'filmstrip', dir);
      el.currentImageName = 'photo100.jpg';
      await settle(el);
      await vi.waitFor(() => {
        const strip = thumbnails(el)?.getBoundingClientRect();
        const box = tile(el, 99)?.getBoundingClientRect();
        expect(box?.left).toBeGreaterThanOrEqual(strip?.left ?? 0);
        expect(box?.right).toBeLessThanOrEqual(strip?.right ?? 0);
      });
    },
  );

  test.each(['grid', 'filmstrip'] as const)(
    'shows a current image that is only a little way along, %s',
    async mode => {
      const el = await viewer(200, mode);
      el.currentImageName = 'photo14.jpg';
      await settle(el);
      if (mode === 'grid') await openGrid(el);
      await vi.waitFor(() => {
        const area = thumbnails(el)?.getBoundingClientRect();
        const box = tile(el, 13)?.getBoundingClientRect();
        expect(box?.right).toBeLessThanOrEqual(area?.right ?? 0);
        expect(box?.bottom).toBeLessThanOrEqual(area?.bottom ?? 0);
      });
    },
  );

  test('stays put when handed the same images again', async () => {
    const el = await viewer(200, 'filmstrip');
    await vi.waitFor(() => expect(tile(el, 0)).to.exist);
    const scroller = thumbnails(el)?.shadowRoot?.querySelector('.viewport');
    if (scroller) scroller.scrollLeft = 5000;
    await vi.waitFor(() => expect(tile(el, 11)).to.not.exist);

    el.images = images(200);
    await settle(el);
    await thumbnails(el)?.updateComplete;
    expect(scroller?.scrollLeft).toBe(5000);
  });

  test('leaves the image alone while the grid is open', async () => {
    const el = await viewer(20, 'grid');
    await openGrid(el);
    press(document.body, 'ArrowRight');
    await settle(el);
    expect(queryControls(el, '.counter')?.textContent?.trim()).toBe('1 / 20');

    press(document.body, 'Escape');
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
  });

  test('picking in the filmstrip changes the image', async () => {
    const el = await viewer(20, 'filmstrip');
    tile(el, 3)?.click();
    await settle(el);
    expect(el.currentIndex).toBe(3);
    expect(thumbnails(el)).to.exist;
  });

  test('keeps a blank tile for a missing or broken thumbnail', async () => {
    const el = await fixture<IAImageViewer>(
      html`<ia-image-viewer
        gallery="filmstrip"
        style="width: 700px; height: 500px"
        .images=${[
          { name: 'a', url: PIXEL },
          { name: 'b', url: PIXEL, thumbnail: 'data:image/png;base64,AAAA' },
        ]}
      ></ia-image-viewer>`,
    );
    await settle(el);
    await vi.waitFor(() => {
      expect(tiles(el).length).toBe(2);
      expect(tiles(el).flatMap(t => [...t.children]).length).toBe(0);
    });
  });
});
