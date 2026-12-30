import { elementUpdated, fixture, oneEvent } from '@open-wc/testing-helpers';
import { describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import './ia-av-player-playlist';
import type { IAAVPlayerPlaylist } from './ia-av-player-playlist';
import { track } from './player.test-helpers';

const list = (count: number) =>
  Array.from({ length: count }, (_, i) => track(String(i)));

async function playlist(
  count: number,
  width = 780,
): Promise<IAAVPlayerPlaylist> {
  const box = await fixture<HTMLElement>(
    html`<div style="width: ${width}px; container-type: inline-size">
      <ia-av-player-playlist .tracks=${list(count)}></ia-av-player-playlist>
    </div>`,
  );
  const el = box.querySelector('ia-av-player-playlist')!;
  await elementUpdated(el);
  return el;
}

const $ = <T extends HTMLElement = HTMLElement>(
  el: IAAVPlayerPlaylist,
  selector: string,
) => el.shadowRoot!.querySelector<T>(selector)!;
const $$ = (el: IAAVPlayerPlaylist, selector: string) => [
  ...el.shadowRoot!.querySelectorAll<HTMLElement>(selector),
];
const rows = (el: IAAVPlayerPlaylist) => $$(el, 'li button');
const shown = (el: IAAVPlayerPlaylist, selector: string) => {
  const node = $(el, selector);
  return !!node && getComputedStyle(node).display !== 'none';
};

const nextFrames = () =>
  new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(resolve)),
  );

/** Waits for the list to settle on a page, counted from 0 */
const onPage = (el: IAAVPlayerPlaylist, page: number) =>
  vi.waitFor(() => {
    const ol = $(el, 'ol');
    expect(Math.abs(ol.scrollLeft - page * ol.clientWidth)).to.be.lessThan(2);
    const dots = $$(el, '.dot');
    if (dots.length) {
      expect(dots[page].getAttribute('aria-current')).to.equal('true');
    }
  }, 4000);

describe('IA AV Player playlist paging', () => {
  test.each([8, 9, 16])('%i tracks have no page controls', async count => {
    const el = await playlist(count);
    expect($(el, '.arrow')).to.be.null;
    expect($(el, '.pages')).to.be.null;
  });

  test('fills the first column with eight rows before the second', async () => {
    const el = await playlist(9);
    const boxes = rows(el).map(row => row.getBoundingClientRect());

    expect(boxes[7].left).to.equal(boxes[0].left);
    expect(boxes[8].left).to.be.greaterThan(boxes[0].left);
    expect(boxes[8].top).to.equal(boxes[0].top);
  });

  test.each([
    [17, 2],
    [31, 2],
    [123, 8],
  ])('%i tracks make %i pages of dots', async (count, pages) => {
    const el = await playlist(count);
    const dots = $$(el, '.dot');

    expect(dots.length).to.equal(pages);
    expect(dots[0].getAttribute('aria-label')).to.equal(`Page 1 of ${pages}`);
    expect(shown(el, '.previous')).to.be.false;
    expect(shown(el, '.next')).to.be.true;

    dots[pages - 1].click();
    await onPage(el, pages - 1);
    await elementUpdated(el);
    expect(shown(el, '.previous')).to.be.true;
    expect(shown(el, '.next')).to.be.false;
    // Even a last page with one column starts at the left edge.
    const first = rows(el)[(pages - 1) * 16].getBoundingClientRect();
    const box = $(el, 'ol').getBoundingClientRect();
    expect(first.left - box.left).to.be.lessThan(10);
  });

  test('counts instead of dotting past twelve pages', async () => {
    const el = await playlist(200);
    expect($$(el, '.dot').length).to.equal(0);
    expect($(el, '.pages').textContent?.trim()).to.equal('1 / 13');
  });

  test('reports presses and moves focus off a vanishing arrow', async () => {
    const el = await playlist(31);
    const next = $(el, '.next');
    next.focus();

    setTimeout(() => next.click());
    const event = await oneEvent(el, 'pagechange');
    expect(event.detail).to.deep.equal({
      page: 2,
      pages: 2,
      control: 'arrow',
    });
    await onPage(el, 1);
    await vi.waitFor(() =>
      expect(el.shadowRoot!.activeElement).to.equal($(el, '.previous')),
    );
  });

  test('counts a second press from where the first one is headed', async () => {
    const el = await playlist(123);
    const pages: number[] = [];
    el.addEventListener('pagechange', e =>
      pages.push((e as CustomEvent<{ page: number }>).detail.page),
    );

    $(el, '.next').click();
    $(el, '.next').click();

    await onPage(el, 2);
    expect(pages).to.deep.equal([2, 3]);
  });

  test('counts from the page a keyboard scroll ended on', async () => {
    const el = await playlist(31);
    // Already on its page, so focusing it scrolls nowhere.
    rows(el)[0].focus({ preventScroll: true });
    $(el, 'ol').scrollLeft = $(el, 'ol').clientWidth;
    await onPage(el, 1);

    setTimeout(() => $(el, '.previous').click());
    const event = await oneEvent(el, 'pagechange');

    expect(event.detail.page).to.equal(1);
    await onPage(el, 0);
  });

  test('shows the current row when other tracks arrive', async () => {
    const el = await playlist(31);
    el.currentIndex = 0;
    await elementUpdated(el);
    // The list's first resize report turns it to the current row.
    await nextFrames();
    $$(el, '.dot')[1].click();
    await onPage(el, 1);

    // The same tracks in a new array leave the page alone.
    el.tracks = list(31);
    await elementUpdated(el);
    await onPage(el, 1);

    el.tracks = list(31).map(each => ({ ...each, id: `new-${each.id}` }));
    await elementUpdated(el);
    await onPage(el, 0);
  });

  test('follows the current track across pages, never the page', async () => {
    const el = await playlist(123);
    const pageY = window.scrollY;
    let presses = 0;
    el.addEventListener('pagechange', () => (presses += 1));

    el.currentIndex = 40;
    await onPage(el, 2);
    el.currentIndex = 0;
    await onPage(el, 0);

    expect(window.scrollY).to.equal(pageY);
    expect(presses).to.equal(0);
  });

  test('shows a later page when a row on it takes focus', async () => {
    const el = await playlist(31);
    rows(el)[20].focus();
    await onPage(el, 1);
  });

  test('turns back to the current page when the layout widens', async () => {
    const el = await playlist(31, 400);
    el.currentIndex = 20;
    await elementUpdated(el);
    expect(shown(el, '.pages')).to.be.false;

    el.parentElement!.style.width = '780px';
    await onPage(el, 1);
  });

  /** A list whose offset stays as it is when its width changes */
  async function unsnapped(width: number): Promise<IAAVPlayerPlaylist> {
    const el = await playlist(128, width);
    $(el, 'ol').style.scrollSnapType = 'none';
    el.currentIndex = 40;
    await onPage(el, 2);
    return el;
  }

  test.each([
    [1190, 750],
    [750, 1190],
  ])('stays on the current page from %ipx to %ipx', async (from, to) => {
    const el = await unsnapped(from);

    el.parentElement!.style.width = `${to}px`;
    await nextFrames();

    await onPage(el, 2);
    const row = rows(el)[40].getBoundingClientRect();
    const box = $(el, 'ol').getBoundingClientRect();
    expect(row.left).to.be.at.least(box.left - 1);
    expect(row.right).to.be.at.most(box.right + 1);
  });

  test('stays on the page browsed to when the width changes', async () => {
    const el = await unsnapped(1190);
    $$(el, '.dot')[5].click();
    await onPage(el, 5);

    el.parentElement!.style.width = '750px';
    await nextFrames();

    await onPage(el, 5);
  });

  test('turns to a track that changed while the list was hidden', async () => {
    const el = await unsnapped(780);

    el.parentElement!.style.display = 'none';
    await nextFrames();
    await nextFrames();
    el.currentIndex = 100;
    await elementUpdated(el);
    el.parentElement!.style.display = '';

    await onPage(el, 6);
  });

  test('lays nothing out from inside a resize report', async () => {
    const Real = window.ResizeObserver;
    let reporting = false;
    const during: boolean[] = [];
    vi.stubGlobal(
      'ResizeObserver',
      class extends Real {
        constructor(report: ResizeObserverCallback) {
          super((entries, observer) => {
            reporting = true;
            report(entries, observer);
            reporting = false;
          });
        }
      },
    );
    const styles = window.getComputedStyle.bind(window);
    const spy = vi
      .spyOn(window, 'getComputedStyle')
      .mockImplementation((element, pseudo) => {
        if (element.localName === 'ol') during.push(reporting);
        return styles(element, pseudo);
      });

    try {
      await playlist(31);
      await vi.waitFor(() => expect(during.length).to.be.greaterThan(0));
      await nextFrames();
      expect(during).not.to.include(true);
    } finally {
      spy.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  test('clamps long titles and keeps the full one in title', async () => {
    const el = await playlist(17);
    const long = 'A very long title '.repeat(20);
    el.tracks = [track('long', ['x'], { title: long }), ...list(16)];
    await elementUpdated(el);

    expect(rows(el)[0].getBoundingClientRect().height).to.equal(40);
    expect($(el, '.title').title).to.equal(long);
  });
});
