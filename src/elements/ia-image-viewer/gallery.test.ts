import { fixture } from '@open-wc/testing-helpers';
import { html, nothing } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type { ImageViewerView } from './gallery';
import type { IAImageViewerViewControls } from './ia-imgview-view-controls';
import { VIEW_SETTINGS_KEY } from './view-settings';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import {
  makeImages,
  queryControls,
  querySlide,
  settle,
} from './image-viewer.test-helpers';

const PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/** A square thumbnail of a given side, unique by `id`. */
const square = (side: number, id = 0): string =>
  `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="${side}" height="${side}" data-id="${id}"/>`;

function images(count: number) {
  return makeImages(count).map((image, i) => ({
    ...image,
    url: PIXEL,
    thumbnail: square(192, i),
  }));
}

async function viewer(
  count: number,
  views?: string,
  dir = 'ltr',
  view?: ImageViewerView,
): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      dir=${dir}
      style="width: 700px; height: 500px"
      views=${views ?? nothing}
      view=${view ?? nothing}
      .images=${images(count)}
    ></ia-image-viewer>`,
  );
  await settle(el);
  return el;
}

const viewControls = (el: IAImageViewer): IAImageViewerViewControls | null =>
  el.shadowRoot?.querySelector('ia-imgview-view-controls') ?? null;

const viewButton = (
  el: IAImageViewer,
  view: ImageViewerView,
): HTMLButtonElement | null =>
  viewControls(el)?.shadowRoot?.querySelector(`[data-view="${view}"]`) ?? null;

const slider = (el: IAImageViewer): HTMLInputElement | null =>
  viewControls(el)?.shadowRoot?.querySelector('input[type="range"]') ?? null;

async function slide(el: IAImageViewer, size: number): Promise<void> {
  await vi.waitFor(() => expect(slider(el)).to.exist);
  const input = slider(el) as HTMLInputElement;
  input.value = String(size);
  input.dispatchEvent(new Event('input'));
  await settle(el);
  await vi.waitFor(() =>
    expect(tile(el, 0)?.offsetWidth ?? size).to.equal(size),
  );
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
  viewButton(el, 'grid')?.click();
  await vi.waitFor(() => expect(focusedIndex(el)).toBeDefined());
}

describe('image viewer gallery', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.removeItem(VIEW_SETTINGS_KEY);
  });

  test('is off by default, and leaves storage alone', async () => {
    const read = vi.spyOn(Storage.prototype, 'getItem');
    const write = vi.spyOn(Storage.prototype, 'setItem');
    const el = await viewer(20);
    expect(viewControls(el)).to.not.exist;
    expect(thumbnails(el)).to.not.exist;
    expect(queryControls(el, '.middle')).to.not.exist;
    expect(read).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  });

  test('offers nothing for a single image', async () => {
    const el = await viewer(1, 'single filmstrip grid', 'ltr', 'grid');
    expect(viewControls(el)).to.not.exist;
    expect(thumbnails(el)).to.not.exist;
  });

  test('shows a single image whatever view is asked for', async () => {
    for (const views of ['grid', 'filmstrip', 'filmstrip grid']) {
      const el = await viewer(1, views);
      expect(thumbnails(el), views).to.not.exist;
    }
  });

  test('can return to a grid named only by `view`', async () => {
    const el = await viewer(20, undefined, 'ltr', 'grid');
    viewButton(el, 'single')?.click();
    await el.updateComplete;
    expect(thumbnails(el)).to.not.exist;

    viewButton(el, 'grid')?.click();
    await el.updateComplete;
    expect(thumbnails(el)).to.exist;
  });

  test('offers only the views asked for, in one order', async () => {
    const el = await viewer(20, 'grid single nonsense');
    const radios = Array.from(
      viewControls(el)?.shadowRoot?.querySelectorAll<HTMLElement>(
        '[role="radio"]',
      ) ?? [],
    );
    expect(radios.map(r => r.dataset['view'])).to.deep.equal([
      'single',
      'grid',
    ]);
    expect(radios.map(r => r.tabIndex)).to.deep.equal([0, -1]);
    expect(radios[0].getAttribute('aria-checked')).to.equal('true');
    expect(radios[1].title).to.equal('Grid');
  });

  test('a lone view needs no switcher', async () => {
    const el = await viewer(20, 'filmstrip');
    expect(thumbnails(el)).to.exist;
    expect(viewButton(el, 'filmstrip')).to.not.exist;
  });

  test('switching views keeps the current image and says so', async () => {
    const el = await viewer(20, 'single filmstrip grid');
    el.currentImageName = 'photo9.jpg';
    await settle(el);
    const changed = vi.fn();
    el.addEventListener('viewChanged', changed);
    const slideBefore = querySlide(el, 'img.main-image');

    viewButton(el, 'filmstrip')?.click();
    await settle(el);

    expect(changed.mock.calls[0][0].detail).to.deep.equal({
      view: 'filmstrip',
    });
    expect(el.currentIndex).toBe(8);
    expect(querySlide(el, 'img.main-image')).to.equal(slideBefore);
  });

  test('arrow keys move through the switcher, not the images', async () => {
    const el = await viewer(20, 'single filmstrip grid');
    press(viewButton(el, 'single'), 'ArrowRight');
    await settle(el);
    expect(el.view).toBe('filmstrip');
    press(viewButton(el, 'filmstrip'), 'ArrowRight');
    await settle(el);
    expect(el.view).toBe('grid');
    expect(viewControls(el)?.shadowRoot?.activeElement).to.equal(
      viewButton(el, 'grid'),
    );
    expect(el.currentIndex).toBe(0);
  });

  test('remembers the view and size, with nothing about the item', async () => {
    const el = await viewer(20, 'single grid');
    await openGrid(el);
    await slide(el, 56);
    const stored = window.localStorage.getItem(VIEW_SETTINGS_KEY) ?? '';
    expect(JSON.parse(stored)).to.deep.equal({
      view: 'grid',
      gridTileSize: 56,
    });
    expect(stored).not.toContain('photo');

    const next = await viewer(20, 'single grid');
    expect(next.view).toBe('grid');
    await vi.waitFor(() => expect(tile(next, 0)?.offsetWidth).to.equal(56));
  });

  test('remembers nothing when told not to', async () => {
    window.localStorage.setItem(VIEW_SETTINGS_KEY, '{"view":"grid"}');
    const el = await fixture<IAImageViewer>(
      html`<ia-image-viewer
        no-stored-settings
        views="single grid"
        .images=${images(5)}
      ></ia-image-viewer>`,
    );
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
    viewButton(el, 'grid')?.click();
    viewButton(el, 'single')?.click();
    await settle(el);
    expect(window.localStorage.getItem(VIEW_SETTINGS_KEY)).to.equal(
      '{"view":"grid"}',
    );
  });

  test('works when storage is blocked', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const el = await viewer(20, 'single grid');
    await openGrid(el);
    expect(thumbnails(el)).to.exist;
  });

  test('resizing keeps the images on screen where they were', async () => {
    const el = await viewer(400, 'grid');
    el.currentImageName = 'photo200.jpg';
    await settle(el);
    await vi.waitFor(() => expect(tile(el, 199)).to.exist);
    const top = (): number =>
      (tile(el, 199)?.getBoundingClientRect().top ?? 0) -
      (thumbnails(el)?.getBoundingClientRect().top ?? 0);
    const before = top() + (tile(el, 199)?.offsetHeight ?? 0) / 2;

    for (const size of [64, 52, 80]) {
      await slide(el, size);
      await vi.waitFor(() => expect(top() + size / 2).to.be.closeTo(before, 2));
    }
  });

  test('resizing back after running into the top restores the place', async () => {
    const el = await viewer(400, 'grid');
    el.currentImageName = 'photo30.jpg';
    await settle(el);
    await vi.waitFor(() => expect(tile(el, 29)).to.exist);
    const top = (): number => tile(el, 29)?.getBoundingClientRect().top ?? 0;
    await slide(el, 96);
    const before = top();
    await slide(el, 48);
    await slide(el, 96);
    await vi.waitFor(() => expect(top()).to.be.closeTo(before, 2));
  });

  test('resizing keeps the thumbnail elements it already has', async () => {
    const el = await viewer(3000, 'grid');
    await vi.waitFor(() => expect(tile(el, 0)).to.exist);
    const img = tile(el, 0)?.querySelector('img');
    await slide(el, 56);
    await slide(el, 80);
    expect(tile(el, 0)?.querySelector('img')).to.equal(img);
    expect(tiles(el).length).toBeLessThan(400);
  });

  test('draws the slider in the text color, so its thumb shows', async () => {
    const el = await viewer(8, 'single grid', 'ltr', 'grid');
    const input = slider(el) as HTMLInputElement;

    expect(getComputedStyle(input).color).toBe('rgb(255, 255, 255)');
  });

  test('stops the slider where a thumbnail would be upscaled', async () => {
    const el = await fixture<IAImageViewer>(
      html`<ia-image-viewer
        views="grid"
        style="width: 700px; height: 500px"
        .images=${[80, 60].map((side, i) => ({
          name: `${i}`,
          url: PIXEL,
          thumbnail: square(side, i),
        }))}
      ></ia-image-viewer>`,
    );
    const ratio = window.devicePixelRatio;
    await vi.waitFor(() =>
      expect(slider(el)?.max).to.equal(String(Math.floor(80 / ratio))),
    );
    await vi.waitFor(() => {
      const drawn = tiles(el).map(t => t.querySelector('img')?.offsetWidth);
      expect(drawn).to.deep.equal([80 / ratio, 60 / ratio]);
    });
  });

  test('opens the grid on the current image and focuses it', async () => {
    const el = await viewer(200, 'single grid');
    el.currentImageName = 'photo150.jpg';
    await settle(el);
    await openGrid(el);

    expect(focusedIndex(el)).toBe('149');
    expect(tile(el, 149)?.getAttribute('aria-current')).toBe('true');
    expect(tile(el, 149)?.getAttribute('aria-label')).toBe(
      'Image 150 of 200: photo150.jpg',
    );
    expect(viewButton(el, 'grid')?.getAttribute('aria-checked')).toBe('true');
    expect(queryControls<HTMLElement>(el, '.prev')?.offsetWidth).toBe(0);
  });

  test('renders, and so requests, only the tiles near the screen', async () => {
    const el = await viewer(3000, 'single grid');
    await openGrid(el);
    expect(tiles(el).length).toBeGreaterThan(5);
    expect(tiles(el).length).toBeLessThan(50);
    const srcs = tiles(el).map(t => t.querySelector('img')?.src);
    expect(srcs.every(src => src?.startsWith('data:image/svg+xml'))).toBe(true);
  });

  test('picking a tile shows that image and focuses close', async () => {
    const el = await viewer(20, 'single grid');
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
      expect(el.shadowRoot?.activeElement?.className).toBe('close'),
    );
    expect(
      querySlide(el, 'img.main-image')?.getAttribute('data-image-name'),
    ).toBe('photo8.jpg');
  });

  test('picking the current image closes without a change event', async () => {
    const el = await viewer(20, 'single grid');
    const changed = vi.fn();
    el.addEventListener('imageChanged', changed);
    await openGrid(el);
    tile(el, 0)?.click();
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
    expect(changed).not.toHaveBeenCalled();
  });

  test('Escape closes the grid', async () => {
    const el = await viewer(20, 'single grid');
    await openGrid(el);
    press(tile(el, 0), 'Escape');
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
  });

  test('the switcher leaves the grid', async () => {
    const el = await viewer(20, 'single grid');
    await openGrid(el);
    viewButton(el, 'single')?.click();
    await settle(el);
    expect(thumbnails(el)).to.not.exist;
  });

  test('a grid on its own can still open its pick', async () => {
    const el = await viewer(20, 'grid');
    await vi.waitFor(() => expect(tile(el, 4)).to.exist);
    tile(el, 4)?.click();
    await settle(el);
    expect(el.currentIndex).toBe(4);
    expect(thumbnails(el)).to.not.exist;
    expect(viewButton(el, 'grid')).to.exist;
  });

  test('leaves modified arrows to the browser', async () => {
    const el = await viewer(20, 'single grid');
    const event = new KeyboardEvent('keydown', {
      key: 'ArrowLeft',
      altKey: true,
      bubbles: true,
      cancelable: true,
    });
    viewButton(el, 'single')?.dispatchEvent(event);
    await settle(el);
    expect(event.defaultPrevented).toBe(false);
    expect(thumbnails(el)).to.not.exist;
  });

  test('arrow keys move between tiles without changing the image', async () => {
    const el = await viewer(200, 'single grid');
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
    const el = await viewer(20, 'single grid', 'rtl');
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
      const el = await viewer(200, `single ${mode}`);
      el.currentImageName = 'photo14.jpg';
      await settle(el);
      viewButton(el, mode)?.click();
      await settle(el);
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
    const el = await viewer(20, 'single grid');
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
        views="filmstrip"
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

describe('the filmstrip in a box sized by its content', () => {
  test('does not widen the viewer to fit every tile', async () => {
    const box = await fixture<HTMLElement>(
      html`<div style="width: 400px; display: grid">
        <div>
          <ia-image-viewer
            style="height: 500px"
            views="single filmstrip"
            view="filmstrip"
            no-stored-settings
            .images=${images(168)}
          ></ia-image-viewer>
        </div>
      </div>`,
    );
    const el = box.querySelector('ia-image-viewer') as IAImageViewer;
    await settle(el);
    const content = () =>
      el.shadowRoot
        ?.querySelector('ia-imgview-thumbnails')
        ?.shadowRoot?.querySelector<HTMLElement>('.content');
    await vi.waitFor(() =>
      expect(content()?.offsetWidth ?? 0).toBeGreaterThan(400),
    );
    expect(el.offsetWidth).toBe(400);
  });
});
