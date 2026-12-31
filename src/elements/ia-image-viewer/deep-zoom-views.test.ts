import { fixture, fixtureCleanup } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type { IAImageViewerDeepZoom } from './ia-imgview-deep-zoom';
import type { IAImageViewerScrubber } from './ia-imgview-scrubber';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import type { IAImageViewerViewControls } from './ia-imgview-view-controls';
import { settle, swipe } from './image-viewer.test-helpers';
import type { ZoomEngine, ZoomStart } from './models';

const IIIF = '/__test__/iiif';

const images = Array.from({ length: 5 }, (_, i) => ({
  name: `${i}.gif`,
  url: `${IIIF}/full/full/0/default.gif?i=${i}`,
  thumbnail: `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="192" height="144" data-id="${i}"/>`,
  iiifInfoUrl: `${IIIF}/info.json`,
}));

async function viewer(
  engine: ZoomEngine = 'openseadragon',
  zoomStart: ZoomStart = 'zoom',
): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      style="width: 700px; height: 500px"
      views="single filmstrip grid"
      no-stored-settings
      .zoomEngine=${engine}
      .zoomStart=${zoomStart}
      .images=${images}
    ></ia-image-viewer>`,
  );
  await settle(el);
  return el;
}

const find = <T extends Element>(el: IAImageViewer, selector: string) =>
  el.shadowRoot?.querySelector<T>(selector) ?? null;

const zoom = (el: IAImageViewer) =>
  find<IAImageViewerDeepZoom>(el, 'ia-imgview-deep-zoom');

const zoomButton = (el: IAImageViewer, selector: string) =>
  zoom(el)?.shadowRoot?.querySelector<HTMLButtonElement>(selector) ?? null;

const zoomed = (el: IAImageViewer) =>
  find(el, '.image-area.deep-zoomed') !== null;

const canvas = (el: IAImageViewer) =>
  zoom(el)?.shadowRoot?.querySelector('canvas') ?? null;

const tile = (el: IAImageViewer, index: number) =>
  find<IAImageViewerThumbnails>(
    el,
    'ia-imgview-thumbnails',
  )?.shadowRoot?.querySelector<HTMLButtonElement>(
    `.tile[data-index="${index}"]`,
  ) ?? null;

const chooseView = (el: IAImageViewer, view: string): void => {
  find<IAImageViewerViewControls>(el, 'ia-imgview-view-controls')
    ?.shadowRoot?.querySelector<HTMLButtonElement>(`[data-view="${view}"]`)
    ?.click();
};

async function openTile(el: IAImageViewer, index: number): Promise<void> {
  chooseView(el, 'grid');
  await vi.waitFor(() => expect(tile(el, index)).to.exist);
  tile(el, index)?.click();
  await vi.waitFor(() => expect(find(el, '.close')).to.exist);
}

async function zoomIn(el: IAImageViewer): Promise<void> {
  zoomButton(el, '.open')?.click();
  await vi.waitFor(() => expect(zoomed(el)).toBe(true), { timeout: 5000 });
}

const escape = (target: Element | null): void => {
  target?.dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      composed: true,
    }),
  );
};

describe('deep zoom with the views', () => {
  afterEach(() => fixtureCleanup());

  test('closes for the grid, and is offered again on the picked image', async () => {
    const el = await viewer();
    await zoomIn(el);
    chooseView(el, 'grid');
    await vi.waitFor(() => expect(tile(el, 3)).to.exist);
    expect(zoomed(el)).toBe(false);
    expect(canvas(el)).toBeNull();
    tile(el, 3)?.click();
    await vi.waitFor(() => expect(find(el, '.close')).to.exist);
    expect(el.currentIndex).toBe(3);
    await zoomIn(el);
  });

  test('Escape leaves the zoom first, then the image', async () => {
    const el = await viewer();
    await openTile(el, 2);
    await zoomIn(el);
    escape(zoomButton(el, '.open'));
    // The zoom eases back to fit before the slide returns.
    await vi.waitFor(() => expect(zoomed(el)).toBe(false), { timeout: 5000 });
    expect(tile(el, 2)).to.not.exist;
    escape(zoomButton(el, '.open'));
    await vi.waitFor(() => expect(tile(el, 2)).to.exist);
  });

  test('Escape on the page leaves the zoom before the image', async () => {
    const el = await viewer();
    await openTile(el, 2);
    await zoomIn(el);
    escape(document.body);
    // The zoom eases back to fit before the slide returns.
    await vi.waitFor(() => expect(zoomed(el)).toBe(false), { timeout: 5000 });
    expect(tile(el, 2)).to.not.exist;
  });

  test('Escape with focus around the viewer leaves the zoom', async () => {
    const el = await viewer();
    await zoomIn(el);
    // Safari focuses what's around a clicked button, not the button.
    const around = el.parentElement as HTMLElement;
    escape(around);
    await vi.waitFor(() => expect(zoomed(el)).toBe(false), { timeout: 5000 });
  });

  test('Escape with focus around the viewer goes on to close the image', async () => {
    const el = await viewer();
    await openTile(el, 2);
    await zoomIn(el);
    const around = el.parentElement as HTMLElement;
    escape(around);
    await vi.waitFor(() => expect(zoomed(el)).toBe(false), { timeout: 5000 });
    escape(around);
    await vi.waitFor(() => expect(tile(el, 2)).to.exist);
  });

  test('a finger down as the zoom arrives does not start a swipe', async () => {
    const el = await viewer();
    const area = find<HTMLElement>(el, '.image-area') as HTMLElement;
    const touch = (type: string, x: number): void => {
      const at = new Touch({ identifier: 0, target: area, clientX: x });
      area.dispatchEvent(
        new TouchEvent(type, {
          bubbles: true,
          cancelable: true,
          touches: type === 'touchend' ? [] : [at],
          changedTouches: [at],
        }),
      );
    };
    touch('touchstart', 300);
    await zoomIn(el);
    touch('touchmove', 200);
    touch('touchend', 200);
    expect(canvas(el)).not.toBeNull();
    expect(el.currentIndex).toBe(0);
  });

  test('an arrow key changes the image and leaves the zoom', async () => {
    const el = await viewer();
    await zoomIn(el);
    zoom(el)
      ?.shadowRoot?.querySelector('.osd')
      ?.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'ArrowRight',
          bubbles: true,
          composed: true,
        }),
      );
    await vi.waitFor(() => expect(el.currentIndex).toBe(1));
    expect(zoomed(el)).toBe(false);
  });

  test('the close button goes back to the grid from a zoomed image', async () => {
    const el = await viewer();
    await openTile(el, 1);
    await zoomIn(el);
    find<HTMLButtonElement>(el, '.close')?.click();
    await vi.waitFor(() => expect(tile(el, 1)).to.exist);
    expect(zoomed(el)).toBe(false);
    expect(canvas(el)).toBeNull();
  });

  test('scrubbing leaves the zoom', async () => {
    const el = await viewer();
    await zoomIn(el);
    find<IAImageViewerScrubber>(el, 'ia-imgview-scrubber')
      ?.shadowRoot?.querySelector('.track')
      ?.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'End', bubbles: true }),
      );
    await vi.waitFor(() => expect(el.currentIndex).toBe(4));
    expect(zoomed(el)).toBe(false);
    expect(canvas(el)).toBeNull();
  });

  test('the next button leaves the zoom as the slide starts', async () => {
    const el = await viewer();
    await zoomIn(el);
    el.showNext();
    await el.updateComplete;
    expect(zoomed(el)).toBe(false);
  });

  test('a swipe on a zoomed image pans it instead of changing image', async () => {
    const el = await viewer();
    await zoomIn(el);
    await swipe(el, -500);
    expect(el.currentIndex).toBe(0);
    expect(zoomed(el)).toBe(true);
  });

  test('a swipe stops a zoom that is still opening', async () => {
    const el = await viewer();
    zoomButton(el, '.open')?.click();
    await el.updateComplete;
    await swipe(el, -500);
    expect(el.currentIndex).toBe(1);
    expect(zoomed(el)).toBe(false);
    expect(canvas(el)).toBeNull();
  });

  test('set to open, a view switch starts a fresh zoom at fit', async () => {
    const el = await viewer('openseadragon', 'open');
    await vi.waitFor(() => expect(canvas(el)).not.toBeNull(), {
      timeout: 5000,
    });
    await zoomIn(el);
    const before = canvas(el);
    chooseView(el, 'filmstrip');
    await vi.waitFor(() => expect(tile(el, 0)).to.exist);
    await vi.waitFor(
      () => {
        expect(canvas(el)).not.toBeNull();
        expect(canvas(el)).not.toBe(before);
      },
      { timeout: 5000 },
    );
    expect(zoomed(el)).toBe(false);
    await zoomIn(el);
  });

  test('set to open, a swipe that snaps back leaves zoom working', async () => {
    const el = await viewer('openseadragon', 'open');
    await vi.waitFor(() => expect(canvas(el)).not.toBeNull(), {
      timeout: 5000,
    });
    await swipe(el, -25);
    expect(el.currentIndex).toBe(0);
    await zoomIn(el);
  });

  test.each([0, 50, 150, 400, 1000])(
    'one press zooms a picked image, %i ms after it opens',
    async wait => {
      const el = await viewer('openseadragon', 'open');
      await vi.waitFor(() => expect(canvas(el)).not.toBeNull(), {
        timeout: 5000,
      });
      await openTile(el, 2);
      await new Promise(resolve => setTimeout(resolve, wait));
      await zoomIn(el);
    },
  );

  test.each(['default', 'openseadragon'] as const)(
    'swipes, switches view and closes with the %s engine',
    async engine => {
      const el = await viewer(engine);
      await swipe(el, -500);
      expect(el.currentIndex).toBe(1);
      chooseView(el, 'filmstrip');
      await vi.waitFor(() => expect(tile(el, 1)).to.exist);
      chooseView(el, 'single');
      await vi.waitFor(() => expect(tile(el, 1)).to.not.exist);
      await openTile(el, 2);
      expect(el.currentIndex).toBe(2);
      find<HTMLButtonElement>(el, '.close')?.click();
      await vi.waitFor(() => expect(tile(el, 2)).to.exist);
    },
  );
});
