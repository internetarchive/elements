import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { describe, expect, test } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type { IAImageViewerDeepZoom } from './ia-imgview-deep-zoom';
import type { ImageViewerImage } from './models';
import { iiifInfoUrlOf } from './models';

const pause = (ms = 20): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

const IIIF = '/__test__/iiif';

const iiifImage = (
  extra: Partial<ImageViewerImage> = {},
): ImageViewerImage => ({
  name: 'a.png',
  url: `${IIIF}/full/full/0/default.gif`,
  fileSize: 1000,
  iiifInfoUrl: `${IIIF}/info.json`,
  ...extra,
});

async function viewerOf(
  images: ImageViewerImage[],
  attributes: Partial<IAImageViewer> = {},
): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      .images=${images}
      .zoomEngine=${attributes.zoomEngine ?? 'default'}
      .zoomScope=${attributes.zoomScope ?? 'all'}
      .largeImageBytes=${attributes.largeImageBytes ?? 10_000_000}
    ></ia-image-viewer>`,
  );
  await pause();
  return el;
}

const zoomOf = (el: IAImageViewer): IAImageViewerDeepZoom | null =>
  el.shadowRoot!.querySelector('ia-imgview-deep-zoom');

const openButtonOf = (el: IAImageViewer): HTMLButtonElement =>
  zoomOf(el)!.shadowRoot!.querySelector('.open')!;

describe('iiifInfoUrlOf', () => {
  test("uses the image's own address first", () => {
    expect(
      iiifInfoUrlOf({
        name: 'a',
        url: 'u',
        iiifInfoUrl: 'https://x/info.json',
      }),
    ).toBe('https://x/info.json');
  });

  test('works the info.json out of an IIIF screen-size URL', () => {
    expect(
      iiifInfoUrlOf({
        name: 'a',
        url: 'u',
        screenSizeUrl:
          'https://iiif.archive.org/image/iiif/3/item%2Fa%20b.png/full/!1600,1600/0/default.jpg',
      }),
    ).toBe('https://iiif.archive.org/image/iiif/3/item%2Fa%20b.png/info.json');
  });

  test('has none for a screen-size URL that is not IIIF', () => {
    expect(
      iiifInfoUrlOf({
        name: 'a',
        url: 'u',
        screenSizeUrl: 'https://archive.org/services/img/item',
      }),
    ).toBeUndefined();
    expect(iiifInfoUrlOf({ name: 'a', url: 'u' })).toBeUndefined();
  });
});

describe('deep zoom', () => {
  test('is absent by default', async () => {
    const el = await viewerOf([iiifImage()]);
    expect(zoomOf(el)).toBeNull();
  });

  test('an unknown engine means the default', async () => {
    const el = await viewerOf([iiifImage()], {
      zoomEngine: 'something-else' as never,
    });
    expect(zoomOf(el)).toBeNull();
  });

  test('offers a zoom button for an IIIF image', async () => {
    const el = await viewerOf([iiifImage()], { zoomEngine: 'openseadragon' });
    expect(openButtonOf(el).getAttribute('aria-label')).toBe('Zoom in');
  });

  test('offers nothing for an image with no IIIF address', async () => {
    const el = await viewerOf([iiifImage({ iiifInfoUrl: undefined })], {
      zoomEngine: 'openseadragon',
    });
    expect(zoomOf(el)).toBeNull();
  });

  test('scope "large" leaves a small image alone', async () => {
    const small = await viewerOf([iiifImage()], {
      zoomEngine: 'openseadragon',
      zoomScope: 'large',
    });
    expect(zoomOf(small)).toBeNull();
    const large = await viewerOf([iiifImage({ fileSize: 20_000_000 })], {
      zoomEngine: 'openseadragon',
      zoomScope: 'large',
    });
    expect(zoomOf(large)).not.toBeNull();
  });

  test('opens, hides the slide, and lets go when closed', async () => {
    const el = await viewerOf([iiifImage()], { zoomEngine: 'openseadragon' });
    const opened = new Promise(resolve =>
      el.addEventListener('deepZoomOpened', resolve),
    );
    openButtonOf(el).click();
    await opened;
    await el.updateComplete;
    const zoom = zoomOf(el)!;
    expect(
      el.shadowRoot!.querySelector('.image-area.deep-zoomed'),
    ).not.toBeNull();
    expect(zoom.shadowRoot!.querySelector('canvas')).not.toBeNull();

    (
      zoom.shadowRoot!.querySelector('[aria-label="Close zoom"]') as HTMLElement
    ).click();
    await el.updateComplete;
    await zoom.updateComplete;
    expect(el.shadowRoot!.querySelector('.image-area.deep-zoomed')).toBeNull();
    expect(zoom.shadowRoot!.querySelector('canvas')).toBeNull();
  });

  test('falls back to the plain viewer when the tiles are missing', async () => {
    const el = await viewerOf(
      [iiifImage({ iiifInfoUrl: `${IIIF}-missing/info.json` })],
      {
        zoomEngine: 'openseadragon',
      },
    );
    const failed = new Promise<CustomEvent>(resolve =>
      el.addEventListener('deepZoomFailed', e => resolve(e as CustomEvent)),
    );
    openButtonOf(el).click();
    expect((await failed).detail.reason).toBe('failed');
    await el.updateComplete;
    expect(zoomOf(el)).toBeNull();
    expect(el.shadowRoot!.querySelector('ia-imgview-slide')).not.toBeNull();
  });

  test('leaves deep zoom when the image changes', async () => {
    const el = await viewerOf(
      [iiifImage(), iiifImage({ name: 'b.png', url: `${IIIF}/b.gif` })],
      { zoomEngine: 'openseadragon' },
    );
    const opened = new Promise(resolve =>
      el.addEventListener('deepZoomOpened', resolve),
    );
    openButtonOf(el).click();
    await opened;
    el.showNext();
    await pause(700);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.image-area.deep-zoomed')).toBeNull();
    expect(zoomOf(el)!.shadowRoot!.querySelector('canvas')).toBeNull();
  });

  test('leaves deep zoom when the host names another image', async () => {
    const el = await viewerOf(
      [iiifImage(), iiifImage({ name: 'b.png', url: `${IIIF}/b.gif` })],
      { zoomEngine: 'openseadragon' },
    );
    const opened = new Promise(resolve =>
      el.addEventListener('deepZoomOpened', resolve),
    );
    openButtonOf(el).click();
    await opened;
    el.currentImageName = 'b.png';
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.image-area.deep-zoomed')).toBeNull();
    expect(el.gesturesPaused).toBe(false);
  });

  test('is not left blank when the viewer is moved', async () => {
    const el = await viewerOf([iiifImage()], { zoomEngine: 'openseadragon' });
    const opened = new Promise(resolve =>
      el.addEventListener('deepZoomOpened', resolve),
    );
    openButtonOf(el).click();
    await opened;
    const parent = el.parentElement!;
    el.remove();
    parent.appendChild(el);
    await pause(50);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.image-area.deep-zoomed')).toBeNull();
    expect(el.gesturesPaused).toBe(false);
  });
});
