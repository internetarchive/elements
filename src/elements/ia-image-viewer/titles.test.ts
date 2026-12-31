import { fixture } from '@open-wc/testing-helpers';
import { html, nothing } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import type { IAImageViewerViewControls } from './ia-imgview-view-controls';
import { makeImages, settle } from './image-viewer.test-helpers';
import { VIEW_SETTINGS_KEY } from './view-settings';

const PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

const MARKUP = '<b>bold</b> & more';

type Options = {
  views?: string;
  show?: boolean;
  toggle?: boolean;
  count?: number;
  title?: string;
};

async function viewer(options: Options = {}): Promise<IAImageViewer> {
  const { views, show = false, toggle = false, count = 6 } = options;
  const images = makeImages(count).map(image => ({
    ...image,
    name: 'folder/first_scan.jpg',
    url: PIXEL,
    thumbnail: PIXEL,
    title: options.title,
  }));
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      style="width: 700px; height: 500px"
      views=${views ?? nothing}
      ?show-titles=${show}
      ?title-toggle=${toggle}
      .images=${images}
    ></ia-image-viewer>`,
  );
  await settle(el);
  return el;
}

const caption = (el: IAImageViewer): HTMLElement | null =>
  el.shadowRoot?.querySelector('.image-title') ?? null;

const thumbnails = (el: IAImageViewer): IAImageViewerThumbnails | null =>
  el.shadowRoot?.querySelector('ia-imgview-thumbnails') ?? null;

const tile = (el: IAImageViewer): HTMLElement | null =>
  thumbnails(el)?.shadowRoot?.querySelector('.tile') ?? null;

const toggle = (el: IAImageViewer): HTMLButtonElement | null =>
  el.shadowRoot
    ?.querySelector<IAImageViewerViewControls>('ia-imgview-view-controls')
    ?.shadowRoot?.querySelector('.titles') ?? null;

describe('image viewer titles', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.removeItem(VIEW_SETTINGS_KEY);
  });

  test('shows no titles or toggle unless asked', async () => {
    const el = await viewer({ views: 'single filmstrip', title: 'A map' });
    expect(caption(el)).to.not.exist;
    expect(toggle(el)).to.not.exist;
    expect(tile(el)?.querySelector('.caption')).to.not.exist;
  });

  test('captions under the picture without covering it', async () => {
    const el = await viewer({ show: true, title: 'A map' });
    const area = el.shadowRoot?.querySelector('.image-area') as HTMLElement;

    expect(caption(el)?.textContent?.trim()).to.equal('A map');
    expect(caption(el)?.title).to.equal('A map');
    expect(area.getBoundingClientRect().bottom).to.be.at.most(
      (caption(el) as HTMLElement).getBoundingClientRect().top,
    );
  });

  test('uses a tidied file name without a title', async () => {
    const el = await viewer({ show: true });
    expect(caption(el)?.textContent?.trim()).to.equal('first scan');
  });

  test('shows a title that looks like markup as written', async () => {
    const el = await viewer({ show: true, views: 'grid', title: MARKUP });
    const text = tile(el)?.querySelector('.caption-text');

    expect(text?.textContent).to.equal(MARKUP);
    expect(text?.children.length).to.equal(0);
    expect(tile(el)?.title).to.equal(MARKUP);
  });

  test('gives each tile room for its title, at any size', async () => {
    const el = await viewer({ show: true, views: 'grid', title: 'A map' });

    await vi.waitFor(() => {
      const box = tile(el) as HTMLElement;
      const text = box.querySelector('.caption') as HTMLElement;
      expect(text.offsetHeight).to.be.greaterThan(0);
      expect(box.offsetHeight).to.equal(box.offsetWidth + text.offsetHeight);
    });
  });

  test('centres a title of one line', async () => {
    const el = await viewer({ show: true, views: 'filmstrip', title: 'Map' });
    const middle = (box: DOMRect): number => box.left + box.width / 2;
    // The text itself, since a box can be centred around text that isn't.
    const textMiddle = (node: Element): number => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return middle(range.getClientRects()[0]);
    };

    await vi.waitFor(() => {
      const box = tile(el) as HTMLElement;
      const text = box.querySelector('.caption-text') as HTMLElement;
      expect(textMiddle(text)).to.be.closeTo(
        middle(box.getBoundingClientRect()),
        2,
      );
    });
    expect(textMiddle(caption(el) as HTMLElement)).to.be.closeTo(
      middle(el.getBoundingClientRect()),
      2,
    );
  });

  // A centred line-clamp puts the ellipsis off to one side.
  test('does not centre the lines of a clamped title', async () => {
    const title = 'Macintosh Classic performance card '.repeat(12);
    const el = await viewer({ show: true, views: 'filmstrip', title });

    await vi.waitFor(() => expect(tile(el)).to.exist);
    const text = tile(el)?.querySelector('.caption-text') as HTMLElement;
    for (const node of [text, caption(el) as HTMLElement]) {
      expect(node.scrollHeight).to.be.greaterThan(node.clientHeight);
      expect(getComputedStyle(node).textAlign).to.equal('start');
    }
  });

  test('the toggle turns titles on, says so and remembers it', async () => {
    const el = await viewer({ toggle: true, title: 'A map' });
    const changed = vi.fn();
    el.addEventListener('titlesChanged', changed);
    expect(toggle(el)?.getAttribute('aria-pressed')).to.equal('false');

    toggle(el)?.click();
    await settle(el);

    expect(caption(el)).to.exist;
    expect(toggle(el)?.getAttribute('aria-pressed')).to.equal('true');
    expect(changed).toHaveBeenCalledOnce();
    expect(window.localStorage.getItem(VIEW_SETTINGS_KEY)).to.equal(
      '{"titles":true}',
    );
  });

  test('takes up the remembered choice', async () => {
    window.localStorage.setItem(VIEW_SETTINGS_KEY, '{"titles":true}');
    const el = await viewer({ toggle: true });
    expect(caption(el)).to.exist;
  });

  test('ignores a remembered choice without a toggle', async () => {
    window.localStorage.setItem(VIEW_SETTINGS_KEY, '{"titles":true}');
    const el = await viewer({ views: 'single filmstrip' });
    expect(caption(el)).to.not.exist;
  });

  test('applies each remembered choice when it is first offered', async () => {
    window.localStorage.setItem(
      VIEW_SETTINGS_KEY,
      '{"view":"filmstrip","titles":true}',
    );
    const el = await viewer({ toggle: true });
    expect(thumbnails(el)).to.not.exist;

    el.views = ['single', 'filmstrip'];
    await settle(el);

    expect(thumbnails(el)).to.exist;
    expect(caption(el)).to.exist;
  });

  test('a single image can be captioned but has no toggle', async () => {
    const el = await viewer({ count: 1, show: true, toggle: true });
    expect(caption(el)).to.exist;
    expect(toggle(el)).to.not.exist;
  });
});
