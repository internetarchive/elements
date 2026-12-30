import { elementUpdated, fixture } from '@open-wc/testing-helpers';
import { describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import './ia-av-player-video-controls';
import type { IAAvPlayerVideoControls } from './ia-av-player-video-controls';
import { seekPointer } from './ia-av-player-preview';
import type { AvPlayerState } from './models';

const STATE: AvPlayerState = {
  status: 'paused',
  wantsToPlay: false,
  trackIndex: 0,
  sourceIndex: 0,
  currentTime: 10,
  duration: 100,
  bufferedEnd: 0,
  volume: 0.9,
  muted: false,
  playbackRate: 1,
};

const PICTURE =
  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"/>';

async function controls(width = 800, url = PICTURE) {
  const el = await fixture<IAAvPlayerVideoControls>(
    html`<ia-av-player-video-controls
      style="position: relative; width: ${width}px; height: 600px"
      .state=${STATE}
      .thumbnails=${[{ start: 0, url }]}
    ></ia-av-player-video-controls>`,
  );
  // The controls hear their size a frame later.
  await new Promise(resolve => setTimeout(resolve, 100));
  const $ = (selector: string) =>
    el.shadowRoot!.querySelector<HTMLElement>(selector)!;
  const preview = () => el.shadowRoot!.querySelector('ia-av-player-preview');
  const settled = async () => {
    await elementUpdated(el);
    const shown = preview();
    if (shown) await elementUpdated(shown);
  };
  /** Sends a pointer event at a distance along the seek row */
  const pointer = async (
    type: string,
    x: number,
    pointerType = 'mouse',
    target: EventTarget = $('.seek'),
  ) => {
    const row = $('.seek').getBoundingClientRect();
    target.dispatchEvent(
      new PointerEvent(type, {
        pointerType,
        clientX: row.left + x,
        clientY: row.top + 5,
        button: 0,
        bubbles: true,
        composed: true,
      }),
    );
    await settled();
  };
  const box = () => preview()!.getBoundingClientRect();
  const label = () => preview()!.shadowRoot!.textContent?.trim();
  const caret = () =>
    preview()!.shadowRoot!.querySelector('.caret')!.getBoundingClientRect();
  return { el, $, preview, pointer, settled, box, label, caret };
}

describe('seekPointer', () => {
  test('insets the ends by half the thumb', () => {
    const row = new DOMRect(10, 0, 113, 17);
    const stage = new DOMRect(0, 0, 133, 100);
    const at = (x: number) => seekPointer(x, row, stage).fraction;

    expect([at(10), at(16.5), at(66.5), at(116.5), at(123)]).to.deep.equal([
      0, 0, 0.5, 1, 1,
    ]);
    expect(seekPointer(30, row, stage).x).to.equal(30);
  });
});

describe('IA AV Player seek preview', () => {
  test('shows over the pointer while a mouse hovers', async () => {
    const { el, preview, pointer, box, label, caret } = await controls();
    await pointer('pointermove', 388);
    const stage = el.getBoundingClientRect();

    expect(label()).to.equal('00:50');
    expect(preview()!.getAttribute('aria-hidden')).to.equal('true');
    expect(box().width).to.equal(240);
    expect(box().height).to.equal(204);
    expect(box().left + 120 - stage.left).to.be.closeTo(398, 1);
    expect(stage.bottom - caret().bottom).to.be.closeTo(63, 1);

    await pointer('pointerleave', 388);
    expect(preview()).to.be.null;
  });

  for (const [end, x, side] of [
    ['start', 0, 12],
    ['end', 776, 788],
  ] as const) {
    test(`stays inside the stage at the ${end}, caret on the pointer`, async () => {
      const { el, pointer, box, caret } = await controls();
      await pointer('pointermove', x);
      const stage = el.getBoundingClientRect();
      const edge = end === 'start' ? box().left : box().right;

      expect(edge - stage.left).to.be.closeTo(side, 1);
      expect(caret().left + caret().width / 2 - stage.left).to.be.closeTo(
        x + 10,
        1,
      );
    });
  }

  test('follows a drag past the row, then goes away', async () => {
    const { preview, pointer, label } = await controls();
    await pointer('pointerdown', 100, 'touch');
    await pointer('pointermove', 2000, 'touch', window);
    expect(label()).to.equal('01:40');

    await pointer('pointerup', 2000, 'touch', window);
    expect(preview()).to.be.null;
  });

  test('is smaller and only for a drag on a compact stage', async () => {
    const { preview, pointer, box } = await controls(320);
    await pointer('pointermove', 100);
    expect(preview()).to.be.null;

    await pointer('pointerdown', 100);
    expect(box().width).to.equal(120);
    expect(box().height).to.equal(114);
    await pointer('pointerup', 100, 'mouse', window);
    expect(preview()).to.be.null;
  });

  test('shows the time alone without a thumbnail', async () => {
    const { el, preview, pointer, box } = await controls();
    el.thumbnails = [];
    await pointer('pointermove', 388);

    expect(preview()!.shadowRoot!.querySelector('img')).to.be.null;
    expect(box().height).to.equal(24);
  });

  test('shows the time alone when the picture fails', async () => {
    const { preview, pointer } = await controls(800, 'data:image/png,nope');
    await pointer('pointermove', 388);

    await vi.waitFor(
      () => expect(preview()!.shadowRoot!.querySelector('img')).to.be.null,
    );
  });
});
