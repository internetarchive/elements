import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-image-viewer';
import type { IAImageViewer } from './ia-image-viewer';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import { settle } from './image-viewer.test-helpers';
import type { ImageViewerImage } from './models';

const PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/** A tag that runs script as soon as it's parsed. */
const TAG =
  '<img src="x" data-injected onerror="document.body.dataset.titleInjected=1">';
/** Tries to end an attribute and its tag, then adds its own. */
const QUOTE = `"'><b data-injected onmouseover="document.body.dataset.titleInjected=1">bold</b>`;
/** Markup in a file name, which captions an image that has no title. */
const NAMED =
  '<img src=x data-injected onerror=document.body.dataset.titleInjected=1 onfocus=document.body.dataset.titleInjected=1>';

type Hostile = ImageViewerImage & {
  /** What a caption should read. */
  caption: string;
  /** What names the image to a screen reader when titles aren't asked for. */
  label: string;
};

const images: Hostile[] = [
  { name: 'tag.jpg', title: TAG, caption: TAG, label: TAG },
  { name: 'quote.jpg', title: QUOTE, caption: QUOTE, label: QUOTE },
  { name: `scans/${NAMED}.jpg`, caption: NAMED, label: `scans/${NAMED}.jpg` },
].map(image => ({ ...image, url: PIXEL, thumbnail: PIXEL }));

async function viewer(
  views: string,
  showTitles = true,
): Promise<IAImageViewer> {
  const el = await fixture<IAImageViewer>(
    html`<ia-image-viewer
      style="width: 700px; height: 500px"
      views=${views}
      ?show-titles=${showTitles}
      no-stored-settings
      .images=${images}
    ></ia-image-viewer>`,
  );
  await settle(el);
  return el;
}

/** Every element the viewer renders, through all the shadow roots. */
function rendered(root: ParentNode): Element[] {
  return Array.from(root.querySelectorAll('*')).flatMap(node =>
    node.shadowRoot ? [node, ...rendered(node.shadowRoot)] : [node],
  );
}

/** Waits long enough for an injected broken image to have run its handler. */
async function brokenImageFailed(): Promise<void> {
  await new Promise<void>(resolve => {
    const image = new Image();
    image.onerror = () => resolve();
    image.src = 'x';
  });
}

/** Nothing was made from any title, and none of their script ran. */
async function expectNothingInjected(el: IAImageViewer): Promise<void> {
  const nodes = rendered(el.shadowRoot as ShadowRoot);
  for (const node of nodes) {
    node.dispatchEvent(new MouseEvent('mouseover'));
    node.dispatchEvent(new FocusEvent('focus'));
  }
  await brokenImageFailed();

  expect(document.body.dataset.titleInjected).to.not.exist;

  const made = nodes.filter(
    node =>
      node.hasAttribute('data-injected') ||
      node.getAttributeNames().some(name => name.startsWith('on')),
  );
  expect(made).to.deep.equal([]);
}

const announcement = (el: IAImageViewer): string | undefined =>
  el.shadowRoot?.querySelector('.sr-only[role="status"]')?.textContent?.trim();

/** The picture's alt text and the announcement, which every view renders. */
function expectNamedAsText(el: IAImageViewer, index: number): void {
  const { label } = images[index];
  const picture = el.shadowRoot
    ?.querySelector('ia-imgview-slide')
    ?.shadowRoot?.querySelector('.main-image');

  expect(picture?.getAttribute('alt')).to.equal(label);
  expect(announcement(el)).to.equal(
    `Image ${index + 1} of ${images.length}: ${label}`,
  );
}

async function show(el: IAImageViewer, index: number): Promise<void> {
  el.currentImageName = images[index].name;
  await settle(el);
}

/** The picture and its caption, for each image in turn. */
async function expectCaptionsAsText(el: IAImageViewer): Promise<void> {
  for (const [i, image] of images.entries()) {
    await show(el, i);
    const caption = el.shadowRoot?.querySelector<HTMLElement>('.image-title');

    expect(caption?.textContent?.trim()).to.equal(image.caption);
    expect(caption?.getAttribute('title')).to.equal(image.caption);
    expectNamedAsText(el, i);
    await expectNothingInjected(el);
  }
}

async function expectTilesAsText(el: IAImageViewer): Promise<void> {
  const thumbnails = el.shadowRoot?.querySelector<IAImageViewerThumbnails>(
    'ia-imgview-thumbnails',
  );
  const tiles = (): Element[] =>
    Array.from(thumbnails?.shadowRoot?.querySelectorAll('.tile') ?? []);
  await vi.waitFor(() => expect(tiles()).to.have.length(images.length));

  for (const [i, tile] of tiles().entries()) {
    const { caption } = images[i];
    expect(tile.querySelector('.caption-text')?.textContent).to.equal(caption);
    expect(tile.getAttribute('title')).to.equal(caption);
    expect(tile.getAttribute('aria-label')).to.equal(
      `Image ${i + 1} of ${images.length}: ${caption}`,
    );
  }
  await expectNothingInjected(el);
}

describe('image viewer titles holding markup', () => {
  afterEach(() => {
    delete document.body.dataset.titleInjected;
  });

  test('are text in the single view', async () => {
    const el = await viewer('single');
    await expectCaptionsAsText(el);
  });

  test('are text in tile labels with titles off', async () => {
    const el = await viewer('grid', false);
    const thumbnails = el.shadowRoot?.querySelector('ia-imgview-thumbnails');
    const tiles = (): Element[] =>
      Array.from(thumbnails?.shadowRoot?.querySelectorAll('.tile') ?? []);
    await vi.waitFor(() => expect(tiles()).to.have.length(images.length));

    for (const [i, tile] of tiles().entries()) {
      expect(tile.getAttribute('aria-label')).to.equal(
        `Image ${i + 1} of ${images.length}: ${images[i].label}`,
      );
    }
    await expectNothingInjected(el);
  });

  test('are text in the filmstrip and the picture above it', async () => {
    const el = await viewer('filmstrip');
    await expectTilesAsText(el);
    await expectCaptionsAsText(el);
  });

  test('are text in the grid', async () => {
    const el = await viewer('grid');
    await expectTilesAsText(el);
    for (const i of images.keys()) {
      await show(el, i);
      expectNamedAsText(el, i);
      await expectNothingInjected(el);
    }
  });
});
