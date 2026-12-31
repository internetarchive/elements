import {
  elementUpdated,
  fixture,
  fixtureCleanup,
  oneEvent,
} from '@open-wc/testing-helpers';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import { tracks } from './player.test-helpers';

const PAGE = 'https://example.org/item?q=1#top';

async function player(): Promise<IAAVPlayer> {
  return fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: 780px"
      share-url=${PAGE}
      .tracks=${tracks()}
    ></ia-av-player>`,
  );
}

const root = (el: IAAVPlayer, tag: string) =>
  el.shadowRoot!.querySelector(tag)!.shadowRoot!;
const pill = (el: IAAVPlayer) =>
  root(el, 'ia-av-player-audio-controls').querySelector<HTMLElement>('.pill')!;
const playButton = (el: IAAVPlayer) =>
  root(el, 'ia-av-player-audio-controls').querySelector<HTMLElement>('.play')!;
const menu = (el: IAAVPlayer) =>
  root(el, 'ia-av-player-context-menu').querySelector('[role="menu"]');
const items = (el: IAAVPlayer) => [
  ...root(el, 'ia-av-player-context-menu').querySelectorAll('button'),
];
const focused = (el: IAAVPlayer) =>
  root(el, 'ia-av-player-context-menu').activeElement;
const status = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent?.trim();
const dialog = (el: IAAVPlayer) =>
  root(el, 'ia-av-player-shortcuts').querySelector('dialog')!;

function contextMenu(target: Element, init: MouseEventInit = {}): MouseEvent {
  const event = new MouseEvent('contextmenu', {
    bubbles: true,
    composed: true,
    cancelable: true,
    button: 2,
    clientX: 100,
    clientY: 30,
    ...init,
  });
  target.dispatchEvent(event);
  return event;
}

async function open(el: IAAVPlayer): Promise<void> {
  contextMenu(pill(el));
  await vi.waitFor(() => expect(focused(el)).to.equal(items(el)[0]));
}

const stubClipboard = () => vi.spyOn(navigator.clipboard, 'writeText');

afterEach(() => {
  vi.restoreAllMocks();
  fixtureCleanup();
});

describe('IA AV Player share links', () => {
  test('getShareUrl sets start only when asked', async () => {
    const el = await player();
    expect(el.getShareUrl()).to.equal(PAGE);
    expect(el.getShareUrl({ atCurrentTime: true })).to.equal(
      'https://example.org/item?q=1&start=0#top',
    );

    el.seekTo(42.7);
    expect(el.getShareUrl({ atCurrentTime: true })).to.equal(
      'https://example.org/item?q=1&start=42#top',
    );
  });

  test('defaults to the current address', async () => {
    const el = await player();
    el.shareUrl = undefined;
    expect(el.getShareUrl()).to.equal(location.href);
  });
});

describe('IA AV Player context menu', () => {
  test('opens over the pill, inside the player', async () => {
    const el = await player();
    const event = contextMenu(pill(el), { clientX: 5000, clientY: 30 });
    await vi.waitFor(() => expect(menu(el)).to.exist);

    expect(event.defaultPrevented).to.be.true;
    expect(items(el).map(item => item.textContent?.trim())).to.deep.equal([
      'Copy audio link',
      'Copy audio link at current time',
      'Keyboard shortcuts',
    ]);
    const box = menu(el)!.getBoundingClientRect();
    expect(box.width).to.equal(229);
    expect(box.right).to.be.closeTo(el.getBoundingClientRect().right, 1);
  });

  test("leaves the browser's menu with Shift, and off the pill", async () => {
    const el = await player();
    const shifted = contextMenu(pill(el), { shiftKey: true });
    const row = root(el, 'ia-av-player-playlist').querySelector('button')!;
    const onList = contextMenu(row);
    await elementUpdated(el);

    expect(shifted.defaultPrevented).to.be.false;
    expect(onList.defaultPrevented).to.be.false;
    expect(menu(el)).to.be.null;
  });

  test('opens under the focused button from the keyboard', async () => {
    const el = await player();
    playButton(el).focus({
      focusVisible: true,
      preventScroll: true,
    } as FocusOptions);
    contextMenu(playButton(el), { button: 0, clientX: 0, clientY: 0 });
    await vi.waitFor(() => expect(menu(el)).to.exist);

    const button = playButton(el).getBoundingClientRect();
    const box = menu(el)!.getBoundingClientRect();
    expect(box.top).to.be.closeTo(button.bottom, 1);
    expect(box.left).to.be.closeTo(button.left, 1);
  });

  test('moves with the keys, and Escape hands focus back', async () => {
    const el = await player();
    playButton(el).focus({ preventScroll: true });
    await open(el);

    await userEvent.keyboard('{ArrowUp}');
    expect(focused(el)).to.equal(items(el)[2]);
    await userEvent.keyboard('{ArrowDown}');
    expect(focused(el)).to.equal(items(el)[0]);
    await userEvent.keyboard('{End}');
    expect(focused(el)).to.equal(items(el)[2]);
    await userEvent.keyboard('{Home}{Escape}');
    await elementUpdated(el);

    expect(menu(el)).to.be.null;
    expect(root(el, 'ia-av-player-audio-controls').activeElement).to.equal(
      playButton(el),
    );
  });

  test.each(['pointerdown', 'scroll'])(
    'closes on an outside %s',
    async type => {
      const el = await player();
      await open(el);

      document.body.dispatchEvent(new Event(type));
      await elementUpdated(el);
      await vi.waitFor(() => expect(menu(el)).to.be.null);
    },
  );

  test('closes when the track list scrolls', async () => {
    const el = await player();
    await open(el);

    // Like a real element scroll, this stays inside the list's shadow root.
    root(el, 'ia-av-player-playlist')
      .querySelector('ol')!
      .dispatchEvent(new Event('scroll'));

    await vi.waitFor(() => expect(menu(el)).to.be.null);
  });

  test('closes when a scroller around the player scrolls', async () => {
    const host = await fixture<HTMLElement>(html`<div></div>`);
    const shadow = host.attachShadow({ mode: 'open' });
    const scroller = shadow.appendChild(document.createElement('div'));
    const el = await player();
    scroller.append(el);
    await open(el);

    scroller.dispatchEvent(new Event('scroll'));

    await vi.waitFor(() => expect(menu(el)).to.be.null);
  });

  test('copies the link, says so, then closes', async () => {
    const el = await player();
    const write = stubClipboard().mockResolvedValue();
    el.seekTo(30);
    await open(el);

    setTimeout(() => items(el)[1].click());
    const event = await oneEvent(el, 'linkcopied');
    const url = 'https://example.org/item?q=1&start=30#top';
    expect(event.detail).to.deep.equal({ url, atCurrentTime: true });
    expect(write).toHaveBeenCalledWith(url);
    await vi.waitFor(() => {
      expect(items(el)[1].textContent?.trim()).to.equal('Link copied');
      expect(status(el)).to.equal('Link copied');
    });
    await vi.waitFor(() => expect(menu(el)).to.be.null, 3000);
  });

  test('says when the link could not be copied', async () => {
    const el = await player();
    stubClipboard().mockRejectedValue(new Error('denied'));
    let copied = false;
    el.addEventListener('linkcopied', () => (copied = true));
    await open(el);

    items(el)[0].click();
    await vi.waitFor(() => {
      expect(items(el)[0].textContent?.trim()).to.equal(
        "Couldn't copy the link.",
      );
      expect(status(el)).to.equal("Couldn't copy the link.");
    });
    expect(copied).to.be.false;
  });

  test('has no axe violations when open', async () => {
    const el = await player();
    await open(el);
    const { violations } = await axe.run(el);
    expect(violations).to.deep.equal([]);
  });
});

describe('IA AV Player shortcuts dialog', () => {
  test('lists the keys and returns focus on close', async () => {
    const el = await player();
    playButton(el).focus({ preventScroll: true });
    await open(el);

    items(el)[2].click();
    await vi.waitFor(() => expect(dialog(el).open).to.be.true);
    expect(menu(el)).to.be.null;
    expect(dialog(el).querySelectorAll('dt').length).to.equal(10);
    expect((await axe.run(el)).violations).to.deep.equal([]);

    dialog(el).querySelector('button')!.click();
    await vi.waitFor(() =>
      expect(root(el, 'ia-av-player-audio-controls').activeElement).to.equal(
        playButton(el),
      ),
    );
    expect(dialog(el).open).to.be.false;
  });

  test('closes when the player leaves the page', async () => {
    const el = await player();
    const shortcuts = el.shadowRoot!.querySelector('ia-av-player-shortcuts')!;
    shortcuts.open();
    el.remove();
    expect(dialog(el).open).to.be.false;
  });
});

describe('IA AV Player video menu', () => {
  const videoPlayer = () =>
    fixture<IAAVPlayer>(
      html`<ia-av-player
        media-type="video"
        style="width: 800px"
        .tracks=${tracks()}
      ></ia-av-player>`,
    );
  const surface = (el: IAAVPlayer) =>
    root(el, 'ia-av-player-video-controls').querySelector('.surface')!;

  test('names the video and offers picture in picture', async () => {
    const el = await videoPlayer();
    const video = el.shadowRoot!.querySelector('video')!;
    const request = vi.fn(async () => ({}) as PictureInPictureWindow);
    video.requestPictureInPicture = request;
    contextMenu(surface(el));
    await vi.waitFor(() => expect(focused(el)).to.equal(items(el)[0]));

    expect(items(el).map(item => item.textContent?.trim())).to.deep.equal([
      'Copy video link',
      'Copy video link at current time',
      'Keyboard shortcuts',
      'Picture in picture',
    ]);
    items(el)[3].click();
    expect(request).toHaveBeenCalledOnce();
  });

  test('stays inside the video and lists the full screen key', async () => {
    const el = await videoPlayer();
    const box = el.shadowRoot!.querySelector('.stage')!.getBoundingClientRect();
    contextMenu(surface(el), {
      clientX: box.right - 5,
      clientY: box.bottom - 5,
    });
    await vi.waitFor(() => expect(focused(el)).to.equal(items(el)[0]));
    const shown = menu(el)!.getBoundingClientRect();

    expect(shown.right).to.be.at.most(box.right + 0.5);
    expect(shown.bottom).to.be.at.most(box.bottom + 0.5);
    items(el)[2].click();
    await elementUpdated(el);
    expect(dialog(el).textContent).to.contain('Full screen');
  });
});
