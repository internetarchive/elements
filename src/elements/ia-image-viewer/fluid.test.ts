import { fixture, fixtureCleanup } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type { IAImageViewerScrubber } from './ia-imgview-scrubber';
import type { IAImageViewerScrubPreview } from './ia-imgview-scrub-preview';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import type { IAImageViewerViewControls } from './ia-imgview-view-controls';
import { VIEW_SETTINGS_KEY } from './view-settings';
import { makeImages, settle, swipe } from './image-viewer.test-helpers';

const COUNT = 168;

/** A thumbnail that loads, unique by `id`. */
const thumbnail = (id: number): string =>
  `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="192" height="144" data-id="${id}"/>`;

function images(count: number) {
  return makeImages(count).map((image, i) => ({
    ...image,
    thumbnail: thumbnail(i),
  }));
}

async function viewer(
  views = 'single filmstrip grid',
  count = COUNT,
  style = '',
): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      style="width: 700px; height: 500px; ${style}"
      views=${views}
      no-stored-settings
      .images=${images(count)}
    ></ia-image-viewer>`,
  );
  await settle(el);
  return el;
}

const find = <T extends Element>(el: IAImageViewer, selector: string) =>
  el.shadowRoot?.querySelector<T>(selector) ?? null;

const thumbnails = (el: IAImageViewer) =>
  find<IAImageViewerThumbnails>(el, 'ia-imgview-thumbnails');

const tile = (el: IAImageViewer, index: number) =>
  thumbnails(el)?.shadowRoot?.querySelector<HTMLButtonElement>(
    `.tile[data-index="${index}"]`,
  ) ?? null;

const scrubber = (el: IAImageViewer) =>
  find<IAImageViewerScrubber>(el, 'ia-imgview-scrubber');

const track = (el: IAImageViewer): HTMLElement =>
  scrubber(el)?.shadowRoot?.querySelector('.track') as HTMLElement;

const flyer = (el: IAImageViewer) => find<HTMLImageElement>(el, '.flight img');

const closeButton = (el: IAImageViewer) =>
  find<HTMLButtonElement>(el, '.close');

function chooseView(el: IAImageViewer, view: string): void {
  find<IAImageViewerViewControls>(el, 'ia-imgview-view-controls')
    ?.shadowRoot?.querySelector<HTMLButtonElement>(`[data-view="${view}"]`)
    ?.click();
}

async function openTile(el: IAImageViewer, index: number): Promise<void> {
  chooseView(el, 'grid');
  await vi.waitFor(() => expect(tile(el, index)).to.exist);
  tile(el, index)?.click();
  await vi.waitFor(() => expect(closeButton(el)).to.exist);
}

const press = (target: Element | null, key: string): void => {
  target?.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, composed: true }),
  );
};

function pointer(target: HTMLElement, type: string, fraction: number): void {
  const box = target.getBoundingClientRect();
  target.dispatchEvent(
    new PointerEvent(type, {
      pointerId: 1,
      button: 0,
      bubbles: true,
      clientX: box.left + box.width * fraction,
      clientY: box.top + box.height / 2,
    }),
  );
}

/** Every image URL on the test host asked for from here on. */
function watchRequests(): string[] {
  const asked: string[] = [];
  const note = (url: unknown) => {
    if (typeof url === 'string') asked.push(url);
  };
  const { set } = Object.getOwnPropertyDescriptor(
    HTMLImageElement.prototype,
    'src',
  ) as { set: (value: string) => void };
  vi.spyOn(HTMLImageElement.prototype, 'src', 'set').mockImplementation(
    function (this: HTMLImageElement, url: string) {
      note(url);
      set.call(this, url);
    },
  );
  const setAttribute = Element.prototype.setAttribute;
  vi.spyOn(Element.prototype, 'setAttribute').mockImplementation(function (
    this: Element,
    name: string,
    value: string,
  ) {
    if (name === 'src') note(value);
    setAttribute.call(this, name, value);
  });
  return asked;
}

const fullImages = (asked: string[]) =>
  new Set(asked.filter(url => url.startsWith('https://example.test/')));

describe('image viewer movement, close button and scrubber', () => {
  afterEach(() => {
    // Every viewer on the page answers Escape, so none is left behind.
    fixtureCleanup();
    vi.restoreAllMocks();
    window.localStorage.removeItem(VIEW_SETTINGS_KEY);
  });

  test('adds nothing without thumbnails to move between', async () => {
    for (const views of ['', 'single']) {
      const el = await viewer(views);
      expect(scrubber(el), views).to.not.exist;
      expect(closeButton(el), views).to.not.exist;
    }
  });

  test('grows the picked thumbnail into the single view', async () => {
    const el = await viewer(
      'single grid',
      COUNT,
      '--image-viewer-transition-duration: 20s',
    );
    chooseView(el, 'grid');
    await vi.waitFor(() => expect(tile(el, 3)).to.exist);
    tile(el, 3)?.click();
    await vi.waitFor(() => expect(flyer(el)).to.exist);

    expect(flyer(el)?.getAttribute('src')).to.equal(thumbnail(3));
    const flight = flyer(el)?.getAnimations()[0];
    const frames = (flight?.effect as KeyframeEffect).getKeyframes();
    expect(frames[0]['transform']).to.contain('scale');
    expect(frames[1]['transform']).to.equal('none');
    expect(find(el, '.viewer')?.hasAttribute('data-flying')).to.be.true;

    flight?.finish();
    await vi.waitFor(() => expect(flyer(el)).to.not.exist);
    expect(find(el, '.viewer')?.hasAttribute('data-flying')).to.be.false;
  });

  test('starts again from where a flight had got to', async () => {
    const el = await viewer(
      'single grid',
      COUNT,
      '--image-viewer-transition-duration: 20s',
    );
    await openTile(el, 3);
    await vi.waitFor(() => expect(flyer(el)).to.exist);
    const flight = flyer(el)?.getAnimations()[0] as Animation;
    flight.pause();
    flight.currentTime = 100;
    const midway = flyer(el)?.getBoundingClientRect() as DOMRect;

    closeButton(el)?.click();
    await vi.waitFor(() => expect(flyer(el)).to.exist);
    const next = flyer(el)?.getAnimations()[0] as Animation;
    next.pause();
    next.currentTime = 0;
    const start = flyer(el)?.getBoundingClientRect() as DOMRect;
    expect(start.left).to.be.closeTo(midway.left, 2);
    expect(start.width).to.be.closeTo(midway.width, 2);
    expect(el.shadowRoot?.querySelectorAll('.flight img')).to.have.length(1);
  });

  test('moving on lands a flight straight away', async () => {
    const el = await viewer(
      'single grid',
      COUNT,
      '--image-viewer-transition-duration: 20s',
    );
    await openTile(el, 3);
    await vi.waitFor(() => expect(flyer(el)).to.exist);
    el.showNext();
    expect(flyer(el)).to.not.exist;
  });

  test('only fades with reduced motion', async () => {
    const matchMedia = window.matchMedia.bind(window);
    vi.spyOn(window, 'matchMedia').mockImplementation(query =>
      query.includes('reduce')
        ? ({ matches: true } as MediaQueryList)
        : matchMedia(query),
    );
    const animate = vi.spyOn(Element.prototype, 'animate');
    const el = await viewer();
    await openTile(el, 3);
    await vi.waitFor(() => expect(animate).toHaveBeenCalled());
    expect(flyer(el)).to.not.exist;
    for (const [frames] of animate.mock.calls) {
      expect(JSON.stringify(frames)).to.not.contain('transform');
    }
  });

  test('closes back to the tile it was opened from', async () => {
    const el = await viewer();
    // The grid opens on the current image, so its neighbors are there to pick.
    el.currentImageName = 'photo100.jpg';
    await settle(el);
    await openTile(el, 100);
    expect(el.currentIndex).to.equal(100);
    expect(closeButton(el)?.getAttribute('aria-label')).to.equal(
      'Back to grid',
    );
    expect(closeButton(el)?.offsetWidth).to.equal(44);
    expect(closeButton(el)?.offsetHeight).to.equal(44);

    closeButton(el)?.click();
    await vi.waitFor(() =>
      expect(thumbnails(el)?.shadowRoot?.activeElement).to.equal(tile(el, 100)),
    );
    expect(thumbnails(el)?.strip).to.be.false;
    expect(closeButton(el)).to.not.exist;
  });

  test('closes to the last tile, fully on screen', async () => {
    const el = await viewer('single grid', COUNT, 'width: 320px');
    el.currentImageName = `photo${COUNT}.jpg`;
    await settle(el);
    await openTile(el, COUNT - 1);
    closeButton(el)?.click();
    await vi.waitFor(() => {
      const last = tile(el, COUNT - 1)?.getBoundingClientRect() as DOMRect;
      const grid = thumbnails(el)?.getBoundingClientRect() as DOMRect;
      expect(last.bottom).to.be.at.most(grid.bottom + 1);
      expect(last.top).to.be.at.least(grid.top - 1);
    });
  });

  test('closes with Escape, to the filmstrip too', async () => {
    const el = await viewer();
    chooseView(el, 'filmstrip');
    await el.updateComplete;
    expect(closeButton(el)).to.not.exist;
    chooseView(el, 'single');
    await vi.waitFor(() => expect(closeButton(el)).to.exist);
    expect(closeButton(el)?.getAttribute('aria-label')).to.equal(
      'Back to filmstrip',
    );

    press(document.body, 'Escape');
    await vi.waitFor(() =>
      expect(thumbnails(el)?.shadowRoot?.activeElement).to.equal(tile(el, 0)),
    );
    expect(thumbnails(el)?.strip).to.be.true;
  });

  test('does not add to browser history', async () => {
    const length = window.history.length;
    const el = await viewer();
    await openTile(el, 3);
    closeButton(el)?.click();
    await el.updateComplete;
    expect(window.history.length).to.equal(length);
  });

  test('is a slider over the whole set', async () => {
    const el = await viewer();
    const changed = vi.fn();
    el.addEventListener('imageChanged', changed);
    const slider = track(el);
    expect(slider.getAttribute('role')).to.equal('slider');
    expect(slider.getAttribute('aria-valuemax')).to.equal(String(COUNT));

    press(slider, 'ArrowRight');
    press(slider, 'ArrowRight');
    press(slider, 'PageUp');
    await settle(el);
    await scrubber(el)?.updateComplete;
    expect(slider.getAttribute('aria-valuenow')).to.equal('20');
    expect(changed).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(changed).toHaveBeenCalledOnce());
    expect(el.currentIndex).to.equal(19);

    press(slider, 'End');
    await vi.waitFor(() => expect(el.currentIndex).to.equal(COUNT - 1));
    // At the far end, nothing reaches past the scrubber.
    const host = scrubber(el) as HTMLElement;
    expect(host.scrollWidth).to.equal(host.clientWidth);
  });

  test('asks for few images over a whole scrub', async () => {
    const el = await viewer();
    el.images = el.images.map(image => ({
      ...image,
      fileSize: 20_000_000,
      screenSizeUrl: `${image.url}?screen`,
    }));
    await settle(el);
    const changed = vi.fn();
    el.addEventListener('imageChanged', changed);
    const cells = () =>
      scrubber(el)?.shadowRoot?.querySelectorAll('.cell').length ?? 0;
    await vi.waitFor(() => expect(cells()).to.be.greaterThan(0));
    expect(cells()).to.be.lessThan(40);

    const asked = watchRequests();
    const slider = track(el);
    pointer(slider, 'pointerdown', 0);
    for (let step = 1; step < COUNT; step++) {
      pointer(slider, 'pointermove', step / COUNT);
      await settle(el);
    }
    expect(fullImages(asked).size, 'while dragging').to.equal(0);
    expect(changed).not.toHaveBeenCalled();
    const preview = find<IAImageViewerScrubPreview>(
      el,
      'ia-imgview-scrub-preview',
    );
    expect(preview).to.exist;

    pointer(slider, 'pointerup', 1 - 0.5 / COUNT);
    await settle(el);
    expect(changed).toHaveBeenCalledOnce();
    expect(el.currentIndex).to.equal(COUNT - 1);
    // The image landed on, and nothing for the ones passed over.
    expect([...fullImages(asked)]).to.deep.equal([
      `https://example.test/photo${COUNT}.jpg?screen`,
    ]);
  });

  test('loads in full when the drag rests', async () => {
    const el = await viewer();
    el.scrubSettleMs = 20;
    await settle(el);
    const slider = track(el);
    pointer(slider, 'pointerdown', 0.5);
    await vi.waitFor(() => expect(el.currentIndex).to.equal(COUNT / 2));
    pointer(slider, 'pointerup', 0.5);
  });

  test('lands a slide before closing, so one image is followed', async () => {
    const el = await viewer();
    await openTile(el, 3);
    el.showNext();
    await el.closeImage();
    await settle(el);
    expect(el.currentIndex).to.equal(4);
    await vi.waitFor(() =>
      expect(thumbnails(el)?.shadowRoot?.activeElement).to.equal(tile(el, 4)),
    );
  });

  test('ends a scrub when the host changes the view or images', async () => {
    const el = await viewer();
    const preview = () => find(el, 'ia-imgview-scrub-preview');
    pointer(track(el), 'pointerdown', 0.9);
    await settle(el);
    expect(preview()).to.exist;
    el.view = 'filmstrip';
    await settle(el);
    expect(preview()).to.not.exist;

    el.view = 'single';
    await settle(el);
    pointer(track(el), 'pointerdown', 0.9);
    el.images = images(5);
    await settle(el);
    await scrubber(el)?.updateComplete;
    pointer(track(el), 'pointerup', 0.9);
    await settle(el);
    expect(el.currentIndex).to.be.lessThan(5);
  });

  test('does not jump to a scrub that was overtaken', async () => {
    const el = await viewer();
    el.scrubSettleMs = 30;
    await settle(el);
    press(track(el), 'End');
    el.showNext();
    await new Promise(r => setTimeout(r, 80));
    await el.closeImage();
    expect(el.currentIndex).to.not.equal(COUNT - 1);
  });

  test('leaves a pinch to the browser', async () => {
    const el = await viewer();
    const area = find<HTMLElement>(el, '.image-area') as HTMLElement;
    const touch = (identifier: number, clientX: number) =>
      new Touch({ identifier, target: area, clientX, clientY: 100 });
    const fire = (type: string, xs: number[]) =>
      area.dispatchEvent(
        new TouchEvent(type, {
          cancelable: true,
          touches: xs.map((x, i) => touch(i, x)),
          changedTouches: xs.map((x, i) => touch(i, x)),
        }),
      );
    fire('touchstart', [300, 320]);
    fire('touchmove', [100, 340]);
    fire('touchend', [100, 340]);
    expect(find(el, '[data-drag-slide]')).to.not.exist;
    expect(el.currentIndex).to.equal(0);
  });

  test('swipes on from a settle that a new touch interrupts', async () => {
    const el = await viewer();
    const done = swipe(el, -500);
    await swipe(el, -500);
    await done;
    expect(el.currentIndex).to.equal(2);
    expect(el.shadowRoot?.querySelector('[data-drag-slide]')).to.not.exist;
  });
});
