import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import type { IAImageViewer } from './ia-image-viewer';
import './ia-image-viewer';
import {
  type ImageViewerImage,
  isLargeImage,
  LARGE_IMAGE_BYTES,
} from './models';
import {
  areaWidth,
  failImage,
  makeImages,
  navigateAndSettle,
  queryControls,
  queryControlsAll,
  querySlide,
  querySlideAll,
  settle,
  slideElements,
  swipe,
} from './image-viewer.test-helpers';

/** Mounts a viewer showing `count` numbered images. */
async function viewerWith(
  count: number,
  extra: Partial<{ currentImageName: string }> = {},
): Promise<IAImageViewer> {
  return fixture<IAImageViewer>(
    html`<ia-image-viewer
      .images=${makeImages(count)}
      .currentImageName=${extra.currentImageName}
    ></ia-image-viewer>`,
  );
}

const counterText = (el: IAImageViewer): string | undefined =>
  queryControls(el, '.counter')?.textContent?.trim();

const currentSrc = (el: IAImageViewer): string | undefined =>
  querySlide<HTMLImageElement>(el, '.main-image')?.src;

/** Forces `prefers-reduced-motion` on or off for the rest of the test. */
function setReducedMotion(reduce: boolean): void {
  const real = window.matchMedia.bind(window);
  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) =>
    query.includes('prefers-reduced-motion')
      ? ({ matches: reduce, media: query } as MediaQueryList)
      : real(query),
  );
}

describe('IAImageViewer', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('renders nothing when given no images', async () => {
    const el = await fixture<IAImageViewer>(
      html`<ia-image-viewer></ia-image-viewer>`,
    );
    expect(slideElements(el).length).toBe(0);
    expect(el.shadowRoot?.querySelector('.viewer')).to.not.exist;
  });

  test('renders a single image without controls', async () => {
    const el = await viewerWith(1);
    expect(currentSrc(el)).toContain('photo1.jpg');
    expect(el.shadowRoot?.querySelector('ia-imgview-controls')).to.not.exist;
  });

  test('renders navigation controls for multiple images', async () => {
    const el = await viewerWith(3);
    expect(queryControlsAll(el, '.nav-btn').length).toBe(2);
    expect(counterText(el)).toBe('1 / 3');
  });

  test('renders only the images passed in', async () => {
    const images: ImageViewerImage[] = [
      { name: 'a.png', url: 'https://example.test/a.png' },
      { name: 'b.png', url: 'https://example.test/b.png' },
    ];
    const el = await fixture<IAImageViewer>(
      html`<ia-image-viewer .images=${images}></ia-image-viewer>`,
    );
    expect(counterText(el)).toBe('1 / 2');
    expect(currentSrc(el)).toContain('a.png');
  });

  test('exposes the current image', async () => {
    const el = await viewerWith(3);
    expect(el.currentImage?.name).toBe('photo1.jpg');
    expect(el.imageCount).toBe(3);
  });

  describe('navigation', () => {
    test('next button advances to the next image', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      expect(currentSrc(el)).toContain('photo2.jpg');
      expect(counterText(el)).toBe('2 / 3');
    });

    test('prev button goes to the previous image', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      await navigateAndSettle(el, queryControls(el, '.prev')!);
      expect(currentSrc(el)).toContain('photo1.jpg');
    });

    test('wraps from the last image to the first on next', async () => {
      const el = await viewerWith(2);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      expect(currentSrc(el)).toContain('photo1.jpg');
      expect(counterText(el)).toBe('1 / 2');
    });

    test('wraps from the first image to the last on prev', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.prev')!);
      expect(currentSrc(el)).toContain('photo3.jpg');
      expect(counterText(el)).toBe('3 / 3');
    });

    test('keyboard ArrowRight navigates forward', async () => {
      const el = await viewerWith(3);
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight' }),
      );
      await settle(el);
      el.shadowRoot
        ?.querySelector('.slide-track')
        ?.dispatchEvent(new Event('animationend'));
      await settle(el);
      expect(counterText(el)).toBe('2 / 3');
    });

    test('keyboard ArrowLeft navigates backward', async () => {
      const el = await viewerWith(3);
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowLeft' }),
      );
      await settle(el);
      el.shadowRoot
        ?.querySelector('.slide-track')
        ?.dispatchEvent(new Event('animationend'));
      await settle(el);
      expect(counterText(el)).toBe('3 / 3');
    });

    test('arrow keys typed in a field inside a shadow root are ignored', async () => {
      const el = await viewerWith(3);
      const host = document.createElement('div');
      const input = document.createElement('input');
      host.attachShadow({ mode: 'open' }).append(input);
      document.body.append(host);
      input.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'ArrowRight',
          bubbles: true,
          composed: true,
        }),
      );
      await settle(el);
      el.shadowRoot
        ?.querySelector('.slide-track')
        ?.dispatchEvent(new Event('animationend'));
      await settle(el);
      host.remove();
      expect(counterText(el)).toBe('1 / 3');
    });

    test('keyboard navigation is ignored with a single image', async () => {
      const el = await viewerWith(1);
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowRight' }),
      );
      await settle(el);
      expect(currentSrc(el)).toContain('photo1.jpg');
    });
  });

  describe('animation', () => {
    test('shows two slides while animating and one at rest', async () => {
      const el = await viewerWith(3);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      expect(slideElements(el).length).toBe(2);

      el.shadowRoot
        ?.querySelector('.slide-track')
        ?.dispatchEvent(new Event('animationend'));
      await settle(el);
      expect(slideElements(el).length).toBe(1);
    });

    test('applies sliding-next while moving forward', async () => {
      const el = await viewerWith(3);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      const track = el.shadowRoot?.querySelector('.slide-track');
      expect(track?.classList.contains('sliding-next')).toBe(true);
    });

    test('applies sliding-prev while moving backward', async () => {
      const el = await viewerWith(3);
      queryControls<HTMLButtonElement>(el, '.prev')!.click();
      await settle(el);
      const track = el.shadowRoot?.querySelector('.slide-track');
      expect(track?.classList.contains('sliding-prev')).toBe(true);
    });

    test('updates the counter immediately, before the animation lands', async () => {
      const el = await viewerWith(3);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      expect(counterText(el)).toBe('2 / 3');
    });

    test('interrupting an animation settles it and starts the next', async () => {
      const el = await viewerWith(4);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      // Interrupt mid-flight, before animationend.
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      el.shadowRoot
        ?.querySelector('.slide-track')
        ?.dispatchEvent(new Event('animationend'));
      await settle(el);
      expect(counterText(el)).toBe('3 / 4');
    });

    test('interrupting forward with backward returns to the original', async () => {
      const el = await viewerWith(4);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      queryControls<HTMLButtonElement>(el, '.prev')!.click();
      await settle(el);
      el.shadowRoot
        ?.querySelector('.slide-track')
        ?.dispatchEvent(new Event('animationend'));
      await settle(el);
      expect(counterText(el)).toBe('1 / 4');
    });

    test('shows the wrap glow going past the last image', async () => {
      const el = await viewerWith(2);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      const glow = el.shadowRoot?.querySelector('.wrap-glow');
      expect(glow).to.exist;
      expect(glow?.classList.contains('glow-end')).toBe(true);
    });

    test('shows the wrap glow going before the first image', async () => {
      const el = await viewerWith(2);
      queryControls<HTMLButtonElement>(el, '.prev')!.click();
      await settle(el);
      const glow = el.shadowRoot?.querySelector('.wrap-glow');
      expect(glow).to.exist;
      expect(glow?.classList.contains('glow-start')).toBe(true);
    });

    test('clears the wrap glow when its animation ends', async () => {
      const el = await viewerWith(2);
      queryControls<HTMLButtonElement>(el, '.prev')!.click();
      await settle(el);
      el.shadowRoot
        ?.querySelector('.wrap-glow')
        ?.dispatchEvent(new Event('animationend'));
      await settle(el);
      expect(el.shadowRoot?.querySelector('.wrap-glow')).to.not.exist;
    });
  });

  describe('reduced motion', () => {
    test('lands on the next image without waiting for an animation', async () => {
      setReducedMotion(true);
      const el = await viewerWith(3);
      // No animationend is dispatched: with reduced motion nothing animates,
      // so nothing would fire it.
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      expect(counterText(el)).toBe('2 / 3');
      expect(currentSrc(el)).toContain('photo2.jpg');
    });

    test('does not apply the sliding classes', async () => {
      setReducedMotion(true);
      const el = await viewerWith(3);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      const track = el.shadowRoot?.querySelector('.slide-track');
      expect(track?.classList.contains('sliding-next')).toBe(false);
      expect(track?.classList.contains('sliding-prev')).toBe(false);
    });

    test('never shows the wrap glow, which has no animationend to clear it', async () => {
      setReducedMotion(true);
      const el = await viewerWith(2);
      queryControls<HTMLButtonElement>(el, '.prev')!.click();
      await settle(el);
      expect(el.shadowRoot?.querySelector('.wrap-glow')).to.not.exist;
    });

    test('still reports the image it landed on', async () => {
      setReducedMotion(true);
      const el = await viewerWith(3);
      const changed = vi.fn();
      el.addEventListener('imageChanged', changed);
      queryControls<HTMLButtonElement>(el, '.next')!.click();
      await settle(el);
      expect(changed).toHaveBeenCalledOnce();
    });
  });

  describe('imageChanged', () => {
    test('fires with the image and index once a move lands', async () => {
      const el = await viewerWith(3);
      const changed = vi.fn();
      el.addEventListener('imageChanged', changed);

      await navigateAndSettle(el, queryControls(el, '.next')!);

      expect(changed).toHaveBeenCalledOnce();
      const detail = changed.mock.calls[0][0].detail;
      expect(detail.index).toBe(1);
      expect(detail.image.name).toBe('photo2.jpg');
    });

    test('does not fire on the initial render', async () => {
      const changed = vi.fn();
      const el = await fixture<IAImageViewer>(
        html`<ia-image-viewer
          .images=${makeImages(3)}
          @imageChanged=${changed}
        ></ia-image-viewer>`,
      );
      await settle(el);
      expect(changed).not.toHaveBeenCalled();
    });

    test('fires going backward too', async () => {
      const el = await viewerWith(3);
      const changed = vi.fn();
      el.addEventListener('imageChanged', changed);
      await navigateAndSettle(el, queryControls(el, '.prev')!);
      expect(changed.mock.calls[0][0].detail.image.name).toBe('photo3.jpg');
    });
  });

  describe('re-supplying the image list', () => {
    test('stays put when the same images arrive as a new array', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      expect(counterText(el)).toBe('2 / 3');

      // A host that builds its list in a getter hands over a fresh array on
      // every render, which says nothing about the images having changed.
      el.images = makeImages(3);
      await settle(el);

      expect(counterText(el)).toBe('2 / 3');
      expect(currentSrc(el)).toContain('photo2.jpg');
    });

    test('stays put when the list grows around the current image', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.next')!);

      el.images = [
        ...makeImages(3),
        { name: 'extra.jpg', url: 'https://example.test/extra.jpg' },
      ];
      await settle(el);

      expect(currentSrc(el)).toContain('photo2.jpg');
      expect(counterText(el)).toBe('2 / 4');
    });

    test('goes back to the start when the current image is gone', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.next')!);

      el.images = [
        { name: 'other1.jpg', url: 'https://example.test/other1.jpg' },
        { name: 'other2.jpg', url: 'https://example.test/other2.jpg' },
      ];
      await settle(el);

      expect(currentSrc(el)).toContain('other1.jpg');
      expect(counterText(el)).toBe('1 / 2');
    });

    test('an explicit currentImageName still wins', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.next')!);

      el.currentImageName = 'photo3.jpg';
      await settle(el);

      expect(currentSrc(el)).toContain('photo3.jpg');
    });
  });

  describe('currentImageName', () => {
    test('starts on the named image', async () => {
      const el = await viewerWith(3, { currentImageName: 'photo3.jpg' });
      expect(currentSrc(el)).toContain('photo3.jpg');
      expect(counterText(el)).toBe('3 / 3');
    });

    test('falls back to the first image when the name matches nothing', async () => {
      const el = await viewerWith(3, { currentImageName: 'nope.jpg' });
      expect(currentSrc(el)).toContain('photo1.jpg');
    });
  });

  describe('image link', () => {
    test('links to the full-size image in a new tab', async () => {
      const el = await viewerWith(1);
      const link = querySlide<HTMLAnchorElement>(el, '.image-link');
      expect(link?.getAttribute('href')).toBe(
        'https://example.test/photo1.jpg',
      );
      expect(link?.getAttribute('target')).toBe('_blank');
      expect(link?.getAttribute('rel')).toContain('noopener');
    });

    test('uses the title for alt text when there is one', async () => {
      const images: ImageViewerImage[] = [
        {
          name: 'photo.jpg',
          url: 'https://example.test/photo.jpg',
          title: 'A nice photo',
        },
      ];
      const el = await fixture<IAImageViewer>(
        html`<ia-image-viewer .images=${images}></ia-image-viewer>`,
      );
      expect(querySlide(el, '.main-image')?.getAttribute('alt')).toBe(
        'A nice photo',
      );
    });

    test('falls back to the name for alt text', async () => {
      const el = await viewerWith(1);
      expect(querySlide(el, '.main-image')?.getAttribute('alt')).toBe(
        'photo1.jpg',
      );
    });

    test('fires a cancelable imageActivated on click', async () => {
      const el = await viewerWith(1);
      const activated = vi.fn((e: Event) => e.preventDefault());
      el.addEventListener('imageActivated', activated);

      const link = querySlide<HTMLAnchorElement>(el, '.image-link')!;
      const click = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      link.dispatchEvent(click);

      expect(activated).toHaveBeenCalledOnce();
      expect(click.defaultPrevented).toBe(true);
    });
  });

  describe('touch swipe', () => {
    test('swiping left goes to the next image', async () => {
      const el = await viewerWith(3);
      await swipe(el, -areaWidth(el) * 0.4);
      expect(counterText(el)).toBe('2 / 3');
    });

    test('swiping right goes to the previous image', async () => {
      const el = await viewerWith(2);
      await swipe(el, areaWidth(el) * 0.4);
      expect(counterText(el)).toBe('2 / 2');
    });

    test('a short swipe snaps back without navigating', async () => {
      const el = await viewerWith(3);
      await swipe(el, -20);
      expect(counterText(el)).toBe('1 / 3');
    });

    test('a vertical drag is left alone', async () => {
      const el = await viewerWith(3);
      await swipe(el, -20, 200);
      expect(counterText(el)).toBe('1 / 3');
    });

    test('inserts neighbouring slides during the drag', async () => {
      const el = await viewerWith(3);
      const area = el.shadowRoot?.querySelector('.image-area') as HTMLElement;
      const touch = (x: number): Touch =>
        new Touch({ identifier: 0, target: area, clientX: x, clientY: 200 });

      area.dispatchEvent(
        new TouchEvent('touchstart', { bubbles: true, touches: [touch(300)] }),
      );
      area.dispatchEvent(
        new TouchEvent('touchmove', {
          bubbles: true,
          cancelable: true,
          touches: [touch(280)],
        }),
      );

      const track = el.shadowRoot?.querySelector('.slide-track') as HTMLElement;
      expect(track.querySelectorAll('ia-imgview-slide').length).toBe(3);
      expect(track.querySelectorAll('[data-drag-slide]').length).toBe(2);
      expect(track.classList.contains('dragging')).toBe(true);
    });

    test('reports the image a swipe lands on', async () => {
      const el = await viewerWith(3);
      const changed = vi.fn();
      el.addEventListener('imageChanged', changed);
      await swipe(el, -areaWidth(el) * 0.4);
      expect(changed.mock.calls[0][0].detail.image.name).toBe('photo2.jpg');
    });
  });

  describe('failed image loads', () => {
    test('shows a failure message instead of a spinner', async () => {
      const el = await viewerWith(2);
      expect(querySlide(el, '.image-failed')).to.not.exist;

      await failImage(el, 'photo1.jpg');

      expect(querySlide(el, '.image-failed')).to.exist;
      expect(querySlide(el, '.image-link.failed')).to.exist;
      expect(querySlide(el, '.main-image.loaded')).to.not.exist;
    });

    test('fires imageLoadFailed with the image that failed', async () => {
      const el = await viewerWith(2);
      const failed = vi.fn();
      el.addEventListener('imageLoadFailed', failed);

      await failImage(el, 'photo1.jpg');

      expect(failed).toHaveBeenCalledOnce();
      expect(failed.mock.calls[0][0].detail.image.name).toBe('photo1.jpg');
    });

    test('fires imageLoaded when an image loads', async () => {
      const el = await viewerWith(1);
      const loaded = vi.fn();
      el.addEventListener('imageLoaded', loaded);

      querySlide(el, '.main-image')?.dispatchEvent(new Event('load'));
      await settle(el);

      expect(loaded).toHaveBeenCalledOnce();
      expect(loaded.mock.calls[0][0].detail.image.name).toBe('photo1.jpg');
    });

    test('clears the message when a retry loads', async () => {
      const el = await viewerWith(2);
      await failImage(el, 'photo1.jpg');
      expect(querySlide(el, '.image-failed')).to.exist;

      querySlide(
        el,
        'img.main-image[data-image-name="photo1.jpg"]',
      )?.dispatchEvent(new Event('load'));
      await settle(el);

      expect(querySlide(el, '.image-failed')).to.not.exist;
      expect(querySlide(el, '.image-link.failed')).to.not.exist;
    });

    test('drops the loaded state when the next image fails', async () => {
      const el = await viewerWith(2);
      querySlide(el, 'img.main-image')?.dispatchEvent(new Event('load'));
      await settle(el);
      expect(querySlide(el, 'img.main-image.loaded')).to.exist;

      await navigateAndSettle(el, queryControls(el, '.next')!);
      await failImage(el, 'photo2.jpg');

      expect(querySlide(el, '.image-failed')).to.exist;
      expect(querySlide(el, 'img.main-image.loaded')).to.not.exist;
    });

    test('leaves the other images navigable', async () => {
      const el = await viewerWith(2);
      await failImage(el, 'photo1.jpg');
      await navigateAndSettle(el, queryControls(el, '.next')!);

      expect(counterText(el)).toBe('2 / 2');
      expect(querySlide(el, '.image-failed')).to.not.exist;
    });

    test('reports a broken image once, not on every pass over it', async () => {
      const el = await viewerWith(2);
      const failed = vi.fn();
      el.addEventListener('imageLoadFailed', failed);

      await failImage(el, 'photo1.jpg');
      // Away and back. The slide is recreated, so `error` fires again.
      await navigateAndSettle(el, queryControls(el, '.next')!);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      await failImage(el, 'photo1.jpg');

      expect(failed).toHaveBeenCalledOnce();
    });

    test('reports again after a retry loads and the image breaks once more', async () => {
      const el = await viewerWith(2);
      const failed = vi.fn();
      el.addEventListener('imageLoadFailed', failed);

      await failImage(el, 'photo1.jpg');
      querySlide(
        el,
        'img.main-image[data-image-name="photo1.jpg"]',
      )?.dispatchEvent(new Event('load'));
      await settle(el);
      await failImage(el, 'photo1.jpg');

      expect(failed).toHaveBeenCalledTimes(2);
    });

    test('reports again for a new image set using the same name', async () => {
      const el = await viewerWith(2);
      const failed = vi.fn();
      el.addEventListener('imageLoadFailed', failed);

      await failImage(el, 'photo1.jpg');

      // A different item, whose photo1.jpg is a different file.
      el.images = [
        { name: 'photo1.jpg', url: 'https://example.test/other/photo1.jpg' },
        { name: 'photo2.jpg', url: 'https://example.test/other/photo2.jpg' },
      ];
      await settle(el);
      await failImage(el, 'photo1.jpg');

      expect(failed).toHaveBeenCalledTimes(2);
    });
  });

  describe('gesture listeners follow the image area', () => {
    test('swipe still works after the image list empties and refills', async () => {
      const el = await viewerWith(3);
      await swipe(el, -areaWidth(el) * 0.4);
      expect(counterText(el)).toBe('2 / 3');

      // An empty list tears the image area down; refilling renders a new one.
      el.images = [];
      await settle(el);
      expect(el.shadowRoot?.querySelector('.image-area')).to.not.exist;

      el.images = makeImages(3);
      await settle(el);

      await swipe(el, -areaWidth(el) * 0.4);
      expect(counterText(el)).toBe('2 / 3');
    });

    test('swipe still works after the viewer is moved in the DOM', async () => {
      const el = await viewerWith(3);
      const parent = el.parentElement!;

      el.remove();
      parent.appendChild(el);
      await settle(el);

      await swipe(el, -areaWidth(el) * 0.4);
      expect(counterText(el)).toBe('2 / 3');
    });
  });

  describe('already-resolved images', () => {
    test('paints an image the browser had already cached', async () => {
      const el = await viewerWith(2);
      const img = querySlide<HTMLImageElement>(el, '.main-image')!;
      Object.defineProperty(img, 'complete', {
        value: true,
        configurable: true,
      });
      Object.defineProperty(img, 'naturalWidth', {
        value: 800,
        configurable: true,
      });

      const slide = slideElements(el)[0];
      slide.requestUpdate();
      await slide.updateComplete;
      // The check runs in updated(), so recording the load schedules a further
      // update, and that's the one that paints the image.
      await slide.updateComplete;

      expect(img.classList.contains('loaded')).toBe(true);
    });

    test('treats a complete image with no dimensions as failed', async () => {
      const el = await viewerWith(2);
      const img = querySlide<HTMLImageElement>(el, '.main-image')!;
      Object.defineProperty(img, 'complete', {
        value: true,
        configurable: true,
      });
      Object.defineProperty(img, 'naturalWidth', {
        value: 0,
        configurable: true,
      });

      const slide = slideElements(el)[0];
      slide.requestUpdate();
      await slide.updateComplete;
      await slide.updateComplete;

      expect(querySlide(el, '.image-failed')).to.exist;
      expect(querySlide(el, '.main-image.loaded')).to.not.exist;
    });
  });

  describe('images still downloading', () => {
    // The test server sends a whole 1x1 GIF and then holds the response open,
    // like a very large file partway through: the size is known and the image
    // can be painted, but `load` never fires.
    const stillDownloading: ImageViewerImage[] = [
      { name: 'big.gif', url: '/__test__/never-finishes.gif' },
    ];

    async function viewerStillDownloading(): Promise<IAImageViewer> {
      return fixture<IAImageViewer>(
        html`<ia-image-viewer .images=${stillDownloading}></ia-image-viewer>`,
      );
    }

    const mainImage = (el: IAImageViewer): HTMLImageElement =>
      querySlide<HTMLImageElement>(el, '.main-image')!;

    async function untilVisible(el: IAImageViewer): Promise<void> {
      await vi.waitFor(() => {
        expect(mainImage(el).classList.contains('visible')).toBe(true);
      });
    }

    test('starts hidden behind the spinner', async () => {
      const el = await viewerWith(1);
      expect(querySlide(el, '.main-image.visible')).to.not.exist;
      const spinner = querySlide<HTMLElement>(el, '.loading-spinner')!;
      expect(getComputedStyle(spinner).display).not.toBe('none');
    });

    test('shows the image once its size is known, before the download ends', async () => {
      const el = await viewerStillDownloading();
      await untilVisible(el);

      const img = mainImage(el);
      expect(img.complete).toBe(false);
      expect(img.naturalWidth).toBeGreaterThan(0);
      expect(img.classList.contains('loaded')).toBe(false);
      // Waits out the 0.2s fade-in.
      await vi.waitFor(() => expect(getComputedStyle(img).opacity).toBe('1'));
      const spinner = querySlide<HTMLElement>(el, '.loading-spinner')!;
      expect(getComputedStyle(spinner).display).toBe('none');
    });

    test('does not report the image as loaded until it is', async () => {
      const el = await viewerStillDownloading();
      const loaded = vi.fn();
      el.addEventListener('imageLoaded', loaded);

      await untilVisible(el);

      expect(loaded).not.toHaveBeenCalled();
    });

    test('hides it again if the download then fails', async () => {
      const el = await viewerStillDownloading();
      await untilVisible(el);

      await failImage(el, 'big.gif');

      expect(querySlide(el, '.main-image.visible')).to.not.exist;
      expect(querySlide(el, '.image-failed')).to.exist;
    });

    test('starts the next image set hidden again', async () => {
      const el = await viewerStillDownloading();
      await untilVisible(el);

      el.images = makeImages(1);
      await settle(el);

      expect(querySlide(el, '.main-image.visible')).to.not.exist;
    });

    // A browser keeps painting an <img>'s old picture after its `src` changes,
    // until the new file is fully in, and Firefox keeps reporting the old size
    // too. So a slide the viewer reuses for a new image must not reuse the
    // <img>, or the old picture would show captioned as the new one.
    describe('when the viewer reuses the slide for another image', () => {
      // An image the browser has asked for but has received none of yet.
      const notStarted: ImageViewerImage = {
        name: 'next.gif',
        url: '/__test__/never-starts.gif',
      };

      /** Lets a few frames pass, so the size watch gets its chances to run. */
      async function someFrames(): Promise<void> {
        for (let i = 0; i < 10; i++) {
          await new Promise(resolve => requestAnimationFrame(resolve));
        }
      }

      test('jumping to an image by name gives it a fresh, hidden <img>', async () => {
        const el = await fixture<IAImageViewer>(
          html`<ia-image-viewer
            .images=${[...stillDownloading, notStarted]}
          ></ia-image-viewer>`,
        );
        await untilVisible(el);
        const before = mainImage(el);

        // The way offshoot moves the viewer, through `currentImageName`.
        el.currentImageName = 'next.gif';
        await settle(el);
        await someFrames();

        const after = mainImage(el);
        expect(after.dataset.imageName).toBe('next.gif');
        expect(after).not.toBe(before);
        expect(after.classList.contains('visible')).toBe(false);
      });

      test('a new image set gives its first image a fresh, hidden <img>', async () => {
        const el = await viewerStillDownloading();
        await untilVisible(el);
        const before = mainImage(el);

        el.images = [notStarted];
        await settle(el);
        await someFrames();

        const after = mainImage(el);
        expect(after).not.toBe(before);
        expect(after.classList.contains('visible')).toBe(false);
      });
    });

    test('still shows an image that loads in full', async () => {
      const el = await viewerWith(1);
      querySlide(el, '.main-image')?.dispatchEvent(new Event('load'));
      await settle(el);

      expect(querySlide(el, '.main-image.loaded.visible')).to.exist;
    });
  });

  describe('accessibility', () => {
    test('announces the current image in a live region', async () => {
      const el = await viewerWith(3);
      const live = el.shadowRoot?.querySelector('[aria-live]');
      expect(live?.getAttribute('aria-live')).toBe('polite');
      expect(live?.textContent?.trim()).toContain('Image 1 of 3');
    });

    test('updates the announcement as the viewer moves', async () => {
      const el = await viewerWith(3);
      await navigateAndSettle(el, queryControls(el, '.next')!);
      const live = el.shadowRoot?.querySelector('[aria-live]');
      expect(live?.textContent?.trim()).toContain('Image 2 of 3');
    });

    test('includes the image title in the announcement', async () => {
      const images: ImageViewerImage[] = [
        { name: 'a.png', url: 'https://example.test/a.png', title: 'Sunrise' },
      ];
      const el = await fixture<IAImageViewer>(
        html`<ia-image-viewer .images=${images}></ia-image-viewer>`,
      );
      const live = el.shadowRoot?.querySelector('[aria-live]');
      expect(live?.textContent?.trim()).toContain('Sunrise');
    });

    test('labels the nav buttons', async () => {
      const el = await viewerWith(3);
      expect(queryControls(el, '.prev')?.getAttribute('aria-label')).toBe(
        'Previous image',
      );
      expect(queryControls(el, '.next')?.getAttribute('aria-label')).toBe(
        'Next image',
      );
    });

    test('keeps the image area swipeable without blocking vertical scroll', async () => {
      const el = await viewerWith(2);
      const area = el.shadowRoot?.querySelector('.image-area') as HTMLElement;
      expect(getComputedStyle(area).touchAction).toBe('pan-y pinch-zoom');
    });
  });

  const fire = async (
    el: IAImageViewer,
    name: string,
    type: 'load' | 'error',
  ): Promise<void> => {
    querySlide(el, `img.main-image[data-image-name="${name}"]`)?.dispatchEvent(
      new Event(type),
    );
    await settle(el);
  };

  describe('preloading', () => {
    const NEVER = (n: number): ImageViewerImage => ({
      name: `slow${n}.gif`,
      url: `/__test__/never-starts.gif?n=${n}`,
    });

    /** Records the URLs assigned to `new Image()`-style preloads. */
    function spyOnPreloads(): string[] {
      const urls: string[] = [];
      const real = Object.getOwnPropertyDescriptor(
        HTMLImageElement.prototype,
        'src',
      );
      vi.spyOn(HTMLImageElement.prototype, 'src', 'set').mockImplementation(
        function (this: HTMLImageElement, value: string) {
          urls.push(value);
          real?.set?.call(this, value);
        },
      );
      return urls;
    }

    const slowViewer = (count: number): Promise<IAImageViewer> =>
      fixture<IAImageViewer>(
        html`<ia-image-viewer
          .images=${Array.from({ length: count }, (_, i) => NEVER(i + 1))}
        ></ia-image-viewer>`,
      );

    test('does not preload with a single image', async () => {
      const urls = spyOnPreloads();
      await viewerWith(1);
      expect(urls).toEqual([]);
    });

    test('waits for the current image before preloading neighbours', async () => {
      const urls = spyOnPreloads();
      const el = await slowViewer(3);
      expect(urls).toEqual([]);
      await fire(el, 'slow1.gif', 'load');
      expect(urls).toHaveLength(2);
      expect(urls.some(u => u.endsWith('n=2'))).toBe(true);
      expect(urls.some(u => u.endsWith('n=3'))).toBe(true);
    });

    test('a failed current image also releases the neighbours', async () => {
      const urls = spyOnPreloads();
      const el = await slowViewer(3);
      await fire(el, 'slow1.gif', 'error');
      expect(urls).toHaveLength(2);
    });
  });

  describe('thumbnail preloading', () => {
    const image = (
      n: number,
      extra: Partial<ImageViewerImage> = {},
    ): ImageViewerImage => ({
      name: `t${n}.gif`,
      url: `/__test__/never-starts.gif?t=${n}`,
      thumbnail: `/__test__/never-starts.gif?small=${n}`,
      ...extra,
    });

    const preloads: string[] = [];

    /** Mounts a viewer, recording what `new Image()`-style preloads ask for. */
    async function mount(images: ImageViewerImage[]): Promise<IAImageViewer> {
      preloads.length = 0;
      const real = Object.getOwnPropertyDescriptor(
        HTMLImageElement.prototype,
        'src',
      );
      vi.spyOn(HTMLImageElement.prototype, 'src', 'set').mockImplementation(
        function (this: HTMLImageElement, value: string) {
          if (!this.isConnected) preloads.push(value.split('?')[1]);
          real?.set?.call(this, value);
        },
      );
      return fixture<IAImageViewer>(
        html`<ia-image-viewer .images=${images}></ia-image-viewer>`,
      );
    }

    const asked = (kind: 'small' | 't'): string[] =>
      preloads.filter(q => q.startsWith(`${kind}=`)).sort();

    test('asks for both neighbours without waiting for the current image', async () => {
      await mount([image(1), image(2), image(3), image(4)]);
      expect(asked('small')).toEqual(['small=2', 'small=4']);
      expect(asked('t')).toEqual([]);
    });

    test('asks around the target as a move starts, each only once', async () => {
      const el = await mount([1, 2, 3, 4, 5].map(n => image(n)));
      el.showNext();
      expect(asked('small')).toEqual([
        'small=1',
        'small=2',
        'small=3',
        'small=5',
      ]);
      el.showPrevious();
      el.showNext();
      expect(asked('small')).toHaveLength(new Set(asked('small')).size);
    });

    test('asks for one neighbour once in a set of two', async () => {
      await mount([image(1), image(2)]);
      expect(asked('small')).toEqual(['small=2']);
    });

    test('asks for nothing with a single image', async () => {
      await mount([image(1)]);
      expect(preloads).toEqual([]);
    });

    test('skips an image with no thumbnail', async () => {
      await mount([image(1), image(2, { thumbnail: undefined }), image(3)]);
      expect(asked('small')).toEqual(['small=3']);
    });

    test('gets a large neighbour a thumbnail but never its full image', async () => {
      const large = { fileSize: 75_000_000 };
      const el = await mount([1, 2, 3].map(n => image(n, large)));
      await fire(el, 't1.gif', 'load');
      expect(asked('small')).toEqual(['small=2', 'small=3']);
      expect(asked('t')).toEqual([]);
    });
  });

  describe('largeImageBytes', () => {
    const image = (n: number, fileSize?: number): ImageViewerImage => ({
      name: `s${n}.gif`,
      url: `/__test__/never-starts.gif?s=${n}`,
      fileSize,
    });

    async function viewerOf(
      images: ImageViewerImage[],
    ): Promise<IAImageViewer> {
      const el = await fixture<IAImageViewer>(
        html`<ia-image-viewer .images=${images}></ia-image-viewer>`,
      );
      await new Promise(resolve => requestAnimationFrame(resolve));
      await settle(el);
      return el;
    }

    const notice = (el: IAImageViewer): string =>
      el.shadowRoot
        ?.querySelector('.large-image-notice')
        ?.textContent?.trim() ?? '';

    async function setLimit(el: IAImageViewer, bytes: number): Promise<void> {
      el.largeImageBytes = bytes;
      await settle(el);
    }

    test('defaults to LARGE_IMAGE_BYTES', async () => {
      const el = await viewerOf([image(1, LARGE_IMAGE_BYTES)]);
      expect(el.largeImageBytes).toBe(LARGE_IMAGE_BYTES);
      expect(notice(el)).toBe('');
    });

    test('shows and drops the note as it changes', async () => {
      const el = await viewerOf([image(1, 2_000_000)]);
      await setLimit(el, 1_000_000);
      expect(notice(el)).toContain('(2 MB)');
      await setLimit(el, Infinity);
      expect(notice(el)).toBe('');
    });

    test.each([
      [0, 500, true],
      [0, undefined, false],
      [Infinity, 500_000_000, false],
      [NaN, LARGE_IMAGE_BYTES, false],
      [NaN, LARGE_IMAGE_BYTES + 1, true],
      [-1, LARGE_IMAGE_BYTES, false],
    ])(
      'with a limit of %s, a size of %s is large: %s',
      async (limit, fileSize, large) => {
        expect(isLargeImage(image(1, fileSize), limit)).toBe(large);
        const el = await viewerOf([image(1, fileSize)]);
        await setLimit(el, limit);
        expect(notice(el) !== '').toBe(large);
      },
    );

    test('never calls a note 0 MB', async () => {
      const el = await viewerOf([image(1, 500)]);
      await setLimit(el, 0);
      expect(notice(el)).toContain('(1 MB)');
    });

    test.each([
      ['1000000', 1_000_000],
      ['Infinity', Infinity],
      ['', LARGE_IMAGE_BYTES],
    ])('reads the attribute %j as %s', async (value, expected) => {
      const el = await fixture<IAImageViewer>(
        html`<ia-image-viewer large-image-bytes=${value}></ia-image-viewer>`,
      );
      expect(el.largeImageBytes).toBe(expected);
    });

    test('preloads a neighbour once it stops counting as large', async () => {
      const el = await viewerOf([image(1), image(2, 2_000_000)]);
      await setLimit(el, 1_000_000);
      await fire(el, 's1.gif', 'load');
      const urls: string[] = [];
      const real = Object.getOwnPropertyDescriptor(
        HTMLImageElement.prototype,
        'src',
      );
      vi.spyOn(HTMLImageElement.prototype, 'src', 'set').mockImplementation(
        function (this: HTMLImageElement, value: string) {
          urls.push(value);
          real?.set?.call(this, value);
        },
      );
      await setLimit(el, 5_000_000);
      expect(urls.some(u => u.endsWith('s=2'))).toBe(true);
    });

    test.each([
      [1_000_000, true],
      [Infinity, false],
    ])(
      'with a limit of %s, moving on stops the download: %s',
      async (limit, stops) => {
        const el = await viewerOf([image(1, 2_000_000), image(2), image(3)]);
        await setLimit(el, limit);
        const img = querySlide<HTMLImageElement>(el, '.main-image')!;
        Object.defineProperty(img, 'complete', { get: () => false });
        el.currentImageName = 's2.gif';
        await settle(el);
        expect(img.hasAttribute('src')).toBe(!stops);
      },
    );
  });

  describe('thumbnail placeholder', () => {
    const withThumb = (thumbnail?: string): Promise<IAImageViewer> =>
      fixture<IAImageViewer>(
        html`<ia-image-viewer
          .images=${[
            {
              name: 'big.gif',
              url: '/__test__/never-finishes.gif',
              thumbnail,
            },
          ]}
        ></ia-image-viewer>`,
      );

    test('renders no thumbnail when none is given', async () => {
      const el = await withThumb();
      expect(querySlide(el, '.thumbnail')).toBeNull();
    });

    test('shows the thumbnail while the full image loads', async () => {
      const el = await withThumb('/__test__/never-starts.gif?thumb');
      const thumb = querySlide<HTMLImageElement>(el, '.thumbnail');
      expect(thumb?.getAttribute('src')).toBe(
        '/__test__/never-starts.gif?thumb',
      );
      expect(thumb?.getAttribute('aria-hidden')).toBe('true');
      expect(querySlide(el, '.main-image')?.getAttribute('src')).toBe(
        '/__test__/never-finishes.gif',
      );
    });

    test('removes the thumbnail once the full image has loaded', async () => {
      const el = await withThumb('/__test__/never-starts.gif?thumb');
      await fire(el, 'big.gif', 'load');
      expect(querySlide(el, '.thumbnail')).toBeNull();
    });

    test('removes the thumbnail when the full image fails', async () => {
      const el = await withThumb('/__test__/never-starts.gif?thumb');
      await fire(el, 'big.gif', 'error');
      expect(querySlide(el, '.thumbnail')).toBeNull();
    });

    test('a broken thumbnail is dropped without reporting a failure', async () => {
      const el = await withThumb('/__test__/missing-thumb.gif');
      const failed = vi.fn();
      el.addEventListener('imageLoadFailed', failed);
      querySlide(el, '.thumbnail')?.dispatchEvent(new Event('error'));
      await settle(el);
      expect(querySlide(el, '.thumbnail')).toBeNull();
      expect(failed).not.toHaveBeenCalled();
    });
  });

  describe('large images', () => {
    const big = (
      n: number,
      fileSize: number | undefined = 75_400_000,
    ): ImageViewerImage => ({
      name: `big${n}.gif`,
      url: `/__test__/never-starts.gif?big=${n}`,
      thumbnail: `/__test__/never-starts.gif?thumb=${n}`,
      fileSize,
    });

    /** Mounts a viewer and waits for the frame the notice appears on. */
    async function viewerOf(
      images: ImageViewerImage[],
    ): Promise<IAImageViewer> {
      const el = await fixture<IAImageViewer>(
        html`<ia-image-viewer .images=${images}></ia-image-viewer>`,
      );
      await new Promise(resolve => requestAnimationFrame(resolve));
      await settle(el);
      return el;
    }

    const notice = (el: IAImageViewer): string =>
      el.shadowRoot
        ?.querySelector('.large-image-notice')
        ?.textContent?.trim() ?? '';

    const fullImages = (el: IAImageViewer): string[] =>
      querySlideAll<HTMLImageElement>(el, '.main-image').map(
        img => img.dataset.imageName!,
      );

    test('says a large image may take a while, in a live region', async () => {
      const el = await viewerOf([big(1)]);
      expect(notice(el)).toBe(
        'This is a large image (75 MB), so it may take a while to load.',
      );
      expect(
        el.shadowRoot
          ?.querySelector('.large-image-notice')
          ?.getAttribute('role'),
      ).toBe('status');
    });

    test.each([undefined, LARGE_IMAGE_BYTES])(
      'says nothing for a file size of %s',
      async fileSize => {
        const el = await viewerOf([{ ...big(1), fileSize }]);
        expect(notice(el)).toBe('');
      },
    );

    test.each(['load', 'error'] as const)(
      'drops the message on %s',
      async type => {
        const el = await viewerOf([big(1)]);
        await fire(el, 'big1.gif', type);
        expect(notice(el)).toBe('');
      },
    );

    test('lays the message over the top of the image without moving it', async () => {
      const el = await viewerOf([big(1)]);
      const box = (selector: string): DOMRect =>
        el.shadowRoot!.querySelector(selector)!.getBoundingClientRect();
      const slide = box('ia-imgview-slide');
      const gap = box('.large-image-notice p').top - box('.image-area').top;
      expect(gap).toBeGreaterThan(0);
      expect(gap).toBeLessThan(40);

      await fire(el, 'big1.gif', 'load');
      expect(box('ia-imgview-slide')).toEqual(slide);
    });

    test('adds the message to a live region that is already there', async () => {
      const el = await fixture<IAImageViewer>(
        html`<ia-image-viewer .images=${[big(1)]}></ia-image-viewer>`,
      );
      expect(notice(el)).toBe('');
      await vi.waitFor(() => expect(notice(el)).toContain('75 MB'));
    });

    test('a load during a drag leaves the drag slides alone', async () => {
      const el = await viewerOf([big(1), big(2), big(3)]);
      const gestures = (el as unknown as { gestures: { dragging: boolean } })
        .gestures;
      vi.spyOn(gestures, 'dragging', 'get').mockReturnValue(true);
      el.insertDragSlides();
      await settle(el);
      await fire(el, 'big1.gif', 'load');
      expect(slideElements(el).length).toBe(3);
      el.removeDragSlides();
    });

    test('warns again when a failed large image is tried again', async () => {
      setReducedMotion(true);
      const el = await viewerOf([big(1), big(2)]);
      await fire(el, 'big1.gif', 'error');
      el.showNext();
      await settle(el);
      el.showPrevious();
      await settle(el);
      expect(notice(el)).toContain('75 MB');
    });

    test('does not preload a large neighbour', async () => {
      const urls: string[] = [];
      const el = await viewerOf([
        big(1, 1000),
        big(2),
        big(3, LARGE_IMAGE_BYTES),
      ]);
      vi.spyOn(HTMLImageElement.prototype, 'src', 'set').mockImplementation(
        (value: string) => {
          urls.push(value);
        },
      );
      await fire(el, 'big1.gif', 'load');
      expect(urls).toEqual([big(3).url]);
    });

    test('a slide coming into view shows only the thumbnail', async () => {
      setReducedMotion(false);
      const el = await viewerOf([big(1), big(2)]);
      el.showNext();
      await settle(el);
      expect(slideElements(el).length).toBe(2);
      expect(fullImages(el)).toEqual(['big1.gif']);
      expect(querySlideAll(el, '.thumbnail').length).toBe(2);
    });

    test('drag slides do not ask for large neighbours', async () => {
      const el = await viewerOf([big(1), big(2), big(3)]);
      el.insertDragSlides();
      await settle(el);
      expect(slideElements(el).length).toBe(3);
      expect(fullImages(el)).toEqual(['big1.gif']);
      el.removeDragSlides();
    });

    test('flipping away stops a large download', async () => {
      setReducedMotion(true);
      const el = await viewerOf([big(1), big(2)]);
      const first = querySlide<HTMLImageElement>(el, '.main-image')!;
      el.showNext();
      await settle(el);
      expect(first.hasAttribute('src')).toBe(false);
      expect(fullImages(el)).toEqual(['big2.gif']);
    });

    test('flipping away leaves a small download running', async () => {
      setReducedMotion(true);
      const el = await viewerOf([big(1, 1000), big(2, 1000)]);
      const first = querySlide<HTMLImageElement>(el, '.main-image')!;
      el.showNext();
      await settle(el);
      expect(first.hasAttribute('src')).toBe(true);
    });

    test('keeps loading when the viewer is moved in the page', async () => {
      const el = await viewerOf([big(1)]);
      document.body.append(el);
      await Promise.resolve();
      expect(querySlide(el, '.main-image')?.getAttribute('src')).toBe(
        big(1).url,
      );
      el.remove();
    });

    test('asks again when a removed viewer is put back', async () => {
      const el = await viewerOf([big(1)]);
      const parent = el.parentElement!;
      el.remove();
      await Promise.resolve();
      expect(querySlide(el, '.main-image')?.hasAttribute('src')).toBe(false);
      parent.append(el);
      expect(querySlide(el, '.main-image')?.getAttribute('src')).toBe(
        big(1).url,
      );
    });
  });
});
