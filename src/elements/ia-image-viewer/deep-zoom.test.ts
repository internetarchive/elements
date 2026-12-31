import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type OpenSeadragon from 'openseadragon';
import type { IAImageViewerDeepZoom } from './ia-imgview-deep-zoom';
import type { ImageViewerImage } from './models';
import { iiifInfoUrlOf } from './models';

const pause = (ms = 20): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

const IIIF = '/__test__/iiif';

/** A 400x300 picture, which has a real size to compare boxes by. */
const BASE = `${IIIF}/base.svg`;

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
      style="display: block; width: 1000px; height: 600px"
      .images=${images}
      .zoomEngine=${attributes.zoomEngine ?? 'default'}
      .zoomScope=${attributes.zoomScope ?? 'all'}
      .zoomStart=${attributes.zoomStart ?? 'zoom'}
      .largeImageBytes=${attributes.largeImageBytes ?? 10_000_000}
    ></ia-image-viewer>`,
  );
  await pause();
  return el;
}

const once = (target: EventTarget, name: string): Promise<Event> =>
  new Promise(resolve =>
    target.addEventListener(name, resolve, { once: true }),
  );

const until = async (check: () => unknown, ms = 8000): Promise<void> => {
  const end = Date.now() + ms;
  while (!check()) {
    if (Date.now() > end) throw new Error('Timed out waiting for: ' + check);
    await pause(25);
  }
};

const osdOf = (zoom: IAImageViewerDeepZoom): OpenSeadragon.Viewer | undefined =>
  (zoom as never as { osd?: OpenSeadragon.Viewer }).osd;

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

  test('is not shown at fit, and shows once zoomed', async () => {
    const el = await viewerOf([iiifImage({ url: BASE })], {
      zoomEngine: 'openseadragon',
    });
    const opened = once(el, 'deepZoomOpened');
    openButtonOf(el).click();
    await opened;
    await el.updateComplete;
    expect(
      el.shadowRoot!.querySelector('.image-area.deep-zoomed'),
    ).not.toBeNull();
    expect(zoomOf(el)!.shadowRoot!.querySelector('canvas')).not.toBeNull();
  });

  test('goes back to the slide at fit', async () => {
    const el = await viewerOf([iiifImage({ url: BASE })], {
      zoomEngine: 'openseadragon',
    });
    const opened = once(el, 'deepZoomOpened');
    openButtonOf(el).click();
    await opened;
    const fit = zoomOf(el)!.shadowRoot!.querySelector(
      '[aria-label="Fit image to screen"]',
    ) as HTMLElement;
    fit.click();
    await until(() => !el.shadowRoot!.querySelector('.image-area.deep-zoomed'));
    expect(zoomOf(el)!.shadowRoot!.querySelector('.osd.shown')).toBeNull();
  });

  test('draws the picture where the slide had it', async () => {
    const el = await viewerOf([iiifImage({ url: BASE })], {
      zoomEngine: 'openseadragon',
    });
    const slide = el.shadowRoot!.querySelector('ia-imgview-slide')!;
    await until(() => slide.shadowRoot!.querySelector('.main-image.visible'));
    const before = slide
      .shadowRoot!.querySelector('.main-image')!
      .getBoundingClientRect();
    const zoom = zoomOf(el)!;
    openButtonOf(el).click();
    await until(() => osdOf(zoom)?.world.getItemCount());
    await until(() => (zoom as never as { ready: boolean }).ready);
    const osd = osdOf(zoom)!;
    // Read before the first zoom step has moved anything.
    osd.viewport.goHome(true);
    const box = osd.container.getBoundingClientRect();
    const rect = osd.viewport.viewportToViewerElementRectangle(
      osd.world.getItemAt(0).getBounds(true),
    );
    expect(Math.abs(box.left + rect.x - before.left)).toBeLessThan(1);
    expect(Math.abs(box.top + rect.y - before.top)).toBeLessThan(1);
    expect(Math.abs(rect.width - before.width)).toBeLessThan(1);
    expect(Math.abs(rect.height - before.height)).toBeLessThan(1);
  });

  test('asks for no tiles until the zoom is past the picture', async () => {
    const info = `${IIIF}/info.json?own=${Date.now()}`;
    const asked = (): boolean =>
      performance.getEntriesByType('resource').some(e => e.name.endsWith(info));
    const el = await viewerOf([iiifImage({ url: BASE, iiifInfoUrl: info })], {
      zoomEngine: 'openseadragon',
      zoomStart: 'open',
    });
    await until(() => osdOf(zoomOf(el)!)?.world.getItemCount());
    await pause(300);
    expect(asked()).toBe(false);
    const opened = once(el, 'deepZoomOpened');
    openButtonOf(el).click();
    await opened;
    await until(asked);
  });

  test('starts by itself when asked to, for the image on screen only', async () => {
    const el = await viewerOf(
      [
        iiifImage({ url: BASE }),
        iiifImage({ name: 'b.png', url: `${IIIF}/b.gif` }),
      ],
      { zoomEngine: 'openseadragon', zoomStart: 'open' },
    );
    await until(() => zoomOf(el)?.hasAttribute('active'));
    expect(el.shadowRoot!.querySelectorAll('ia-imgview-deep-zoom').length).toBe(
      1,
    );
    expect(el.shadowRoot!.querySelector('.image-area.deep-zoomed')).toBeNull();
  });

  test('draws the picture the slide loaded and asks for it once', async () => {
    const url = `${BASE}?once=${Date.now()}`;
    const el = await viewerOf([iiifImage({ url })], {
      zoomEngine: 'openseadragon',
      zoomStart: 'open',
    });
    await until(() => zoomOf(el)?.hasAttribute('active'));
    const zoom = zoomOf(el)!;
    await until(() => (zoom as never as { ready: boolean }).ready);
    const slideImage = el
      .shadowRoot!.querySelector('ia-imgview-slide')!
      .shadowRoot!.querySelector('img.main, img:not(.thumbnail)');
    const source = osdOf(zoom)!.world.getItemAt(0).source as never as {
      image: Element;
    };
    expect(source.image).toBe(slideImage);
    const requests = performance
      .getEntriesByType('resource')
      .filter(e => e.name.endsWith(url));
    expect(requests.length).toBe(1);
  });

  test('draws the loaded picture of the next image too', async () => {
    const stamp = Date.now();
    const urls = [`${BASE}?a=${stamp}`, `${BASE}?b=${stamp}`];
    const el = await viewerOf(
      urls.map((url, i) => iiifImage({ name: `${i}.png`, url })),
      { zoomEngine: 'openseadragon', zoomStart: 'open' },
    );
    await until(() => zoomOf(el)?.hasAttribute('active'));
    await pause(300);
    el.shadowRoot!.querySelector('ia-imgview-controls')!
      .shadowRoot!.querySelector<HTMLElement>('.next')!
      .click();
    await until(() => el.currentImage?.name === '1.png');
    await until(() => zoomOf(el)?.hasAttribute('active'));
    const zoom = zoomOf(el)!;
    await until(() => (zoom as never as { ready: boolean }).ready);
    const source = osdOf(zoom)!.world.getItemAt(0).source as never as {
      image: HTMLImageElement;
    };
    expect(source.image.currentSrc.endsWith(urls[1])).toBe(true);
    // The neighbor preload and the slide may both ask, and the browser
    // answers the second from the first. OpenSeadragon adds nothing.
    const requests = performance
      .getEntriesByType('resource')
      .filter(
        e =>
          e.name.endsWith(urls[1]) &&
          (e as PerformanceResourceTiming).transferSize > 0,
      );
    expect(requests.length).toBe(1);
  });

  test('a zoom press right after it opens zooms the picture', async () => {
    const el = await viewerOf([iiifImage({ url: BASE })], {
      zoomEngine: 'openseadragon',
      zoomStart: 'open',
    });
    await until(() => zoomOf(el)?.hasAttribute('active'));
    openButtonOf(el).click();
    const viewer = await until(() => osdOf(zoomOf(el)!)).then(
      () => osdOf(zoomOf(el)!)!,
    );
    await until(
      () => viewer.viewport.getZoom() > viewer.viewport.getHomeZoom(),
    );
  });

  test('waits for the first zoom press by default', async () => {
    const el = await viewerOf([iiifImage({ url: BASE })], {
      zoomEngine: 'openseadragon',
    });
    await pause(300);
    expect(zoomOf(el)!.hasAttribute('active')).toBe(false);
  });

  test('does not open the original on a click when it starts by itself', async () => {
    const el = await viewerOf([iiifImage({ url: BASE })], {
      zoomEngine: 'openseadragon',
      zoomStart: 'open',
    });
    await until(() => zoomOf(el)?.hasAttribute('active'));
    const link = el
      .shadowRoot!.querySelector('ia-imgview-slide')!
      .shadowRoot!.querySelector('.image-link') as HTMLElement;
    const allowed = link.dispatchEvent(
      new CustomEvent('imageActivated', {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: { image: el.images[0] },
      }),
    );
    expect(allowed).toBe(false);
  });

  test('falls back to the plain viewer when the tiles are missing', async () => {
    const el = await viewerOf(
      [iiifImage({ iiifInfoUrl: `${IIIF}-missing/info.json` })],
      { zoomEngine: 'openseadragon', zoomStart: 'open' },
    );
    // The base picture still opens, so the plain viewer stays and only the
    // tiles are lost once someone zooms past it.
    const failed = once(el, 'deepZoomFailed');
    await until(() => zoomOf(el)?.hasAttribute('active'));
    openButtonOf(el).click();
    expect(((await failed) as CustomEvent).detail.reason).toBe('tiles');
    expect(el.shadowRoot!.querySelector('ia-imgview-slide')).not.toBeNull();
  });

  test('falls back when the picture itself is missing', async () => {
    const el = await viewerOf(
      [
        iiifImage({
          url: `${IIIF}-missing/a.png`,
          iiifInfoUrl: `${IIIF}-missing/info.json`,
        }),
      ],
      { zoomEngine: 'openseadragon' },
    );
    const failed = once(el, 'deepZoomFailed');
    openButtonOf(el).click();
    expect(((await failed) as CustomEvent).detail.reason).toBe('failed');
    await el.updateComplete;
    expect(zoomOf(el)).toBeNull();
    expect(el.shadowRoot!.querySelector('ia-imgview-slide')).not.toBeNull();
  });

  describe('previous and next while zoomed in', () => {
    // Wide enough for the buttons to sit at the sides of the picture.
    beforeAll(async () => {
      await page.viewport(1100, 800);
    });
    afterAll(async () => {
      await page.viewport(414, 896);
    });

    const zoomedIn = async (): Promise<IAImageViewer> => {
      const el = await viewerOf(
        [
          iiifImage({ url: BASE }),
          iiifImage({ name: 'b.png', url: `${IIIF}/b.gif` }),
          iiifImage({ name: 'c.png', url: `${IIIF}/c.gif` }),
        ],
        { zoomEngine: 'openseadragon' },
      );
      const opened = once(el, 'deepZoomOpened');
      openButtonOf(el).click();
      await opened;
      await until(() =>
        el.shadowRoot!.querySelector('.image-area.deep-zoomed'),
      );
      return el;
    };

    const nextButton = (el: IAImageViewer): HTMLElement =>
      el
        .shadowRoot!.querySelector('ia-imgview-controls')!
        .shadowRoot!.querySelector('.next') as HTMLElement;

    test('nothing sits over the buttons', async () => {
      const el = await zoomedIn();
      nextButton(el).scrollIntoView();
      const box = nextButton(el).getBoundingClientRect();
      const hit = el.shadowRoot!.elementFromPoint(
        box.left + box.width / 2,
        box.top + box.height / 2,
      );
      expect(hit?.tagName).toBe('IA-IMGVIEW-CONTROLS');
    });

    test('the next button changes the image, by a real click', async () => {
      const el = await zoomedIn();
      await userEvent.click(nextButton(el));
      await until(() => el.currentImage?.name === 'b.png');
      await until(
        () => !el.shadowRoot!.querySelector('.image-area.deep-zoomed'),
      );
      expect(zoomOf(el)!.shadowRoot!.querySelector('canvas')).toBeNull();
    });

    test('shift and an arrow pans without changing the image', async () => {
      const el = await zoomedIn();
      osdOf(zoomOf(el)!)!.canvas.focus();
      await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');
      await pause(400);
      expect(el.currentImage?.name).toBe('a.png');
    });

    test('the arrow keys change the image, by real key presses', async () => {
      const el = await zoomedIn();
      osdOf(zoomOf(el)!)!.canvas.focus();
      await userEvent.keyboard('{ArrowRight}');
      await until(() => el.currentImage?.name === 'b.png');
      await pause(700);
      await userEvent.keyboard('{ArrowLeft}');
      await until(() => el.currentImage?.name === 'a.png');
    });
  });

  test('leaves deep zoom when the image changes', async () => {
    const el = await viewerOf(
      [
        iiifImage({ url: BASE }),
        iiifImage({ name: 'b.png', url: `${IIIF}/b.gif` }),
      ],
      { zoomEngine: 'openseadragon' },
    );
    const opened = once(el, 'deepZoomOpened');
    openButtonOf(el).click();
    await opened;
    const first = zoomOf(el)!;
    el.showNext();
    await pause(700);
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.image-area.deep-zoomed')).toBeNull();
    expect(first.isConnected).toBe(false);
    expect(first.shadowRoot!.querySelector('canvas')).toBeNull();
  });

  test('leaves deep zoom when the host names another image', async () => {
    const el = await viewerOf(
      [
        iiifImage({ url: BASE }),
        iiifImage({ name: 'b.png', url: `${IIIF}/b.gif` }),
      ],
      { zoomEngine: 'openseadragon' },
    );
    const opened = once(el, 'deepZoomOpened');
    openButtonOf(el).click();
    await opened;
    el.currentImageName = 'b.png';
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.image-area.deep-zoomed')).toBeNull();
    expect(el.gesturesPaused).toBe(false);
  });

  test('is not left blank when the viewer is moved', async () => {
    const el = await viewerOf([iiifImage({ url: BASE })], {
      zoomEngine: 'openseadragon',
    });
    const opened = once(el, 'deepZoomOpened');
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
