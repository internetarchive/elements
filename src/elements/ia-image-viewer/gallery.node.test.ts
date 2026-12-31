import { describe, expect, test } from 'vitest';

import {
  anchorIndex,
  galleryLayout,
  largestTileSize,
  parseViews,
  tileCentre,
  visibleRange,
} from './gallery';

const metrics = { width: 700, height: 400, tile: 128, gap: 8 };

describe('galleryLayout', () => {
  test('fits as many columns as the width takes, centred', () => {
    const layout = galleryLayout(168, false, metrics);
    expect(layout.columns).toBe(5);
    expect(layout.rows).toBe(34);
    expect(layout.startInline).toBe((700 - (5 * 136 - 8)) / 2);
    expect(layout.startBlock).toBe(8);
  });

  test('centres a short set in both directions', () => {
    const layout = galleryLayout(3, false, metrics);
    expect(layout.columns).toBe(3);
    expect(layout.startInline).toBe((700 - 400) / 2);
    expect(layout.startBlock).toBe((400 - 128) / 2);
    expect(layout.height).toBe(400);
  });

  test('keeps one column when not even one tile fits', () => {
    const layout = galleryLayout(4, false, { ...metrics, width: 100 });
    expect(layout.columns).toBe(1);
  });

  test('lays a strip out in one row', () => {
    const layout = galleryLayout(168, true, metrics);
    expect(layout.rows).toBe(1);
    expect(layout.width).toBe(168 * 136 - 8 + 16);
    expect(layout.height).toBe(144);
  });
});

describe('visibleRange', () => {
  test('covers the screen and the overscan of a long grid', () => {
    const layout = galleryLayout(5000, false, metrics);
    const { first, last } = visibleRange(5000, false, layout, 400, 13_600, 2);
    expect(first).toBe(97 * 5);
    expect(last - first + 1).toBeLessThanOrEqual(8 * 5);
    expect(first).toBeGreaterThan(0);
  });

  test('stays inside the set at both ends', () => {
    const layout = galleryLayout(12, true, metrics);
    expect(visibleRange(12, true, layout, 700, 0, 2).first).toBe(0);
    expect(visibleRange(12, true, layout, 700, 9999, 2).last).toBe(11);
  });

  test('treats a bad overscan as none', () => {
    const layout = galleryLayout(500, true, metrics);
    expect(visibleRange(500, true, layout, 700, 1360, NaN)).toEqual(
      visibleRange(500, true, layout, 700, 1360, 0),
    );
  });
});

describe('parseViews', () => {
  test('takes a list or a string, once each, in one order', () => {
    expect(parseViews('grid, single grid')).toEqual(['single', 'grid']);
    expect(parseViews(['filmstrip', 'x'])).toEqual(['filmstrip']);
    expect(parseViews(undefined)).toEqual([]);
  });
});

describe('largestTileSize', () => {
  test('keeps a thumbnail pixel to a screen pixel', () => {
    expect(largestTileSize(192, 1, 1)).toBe(192);
    expect(largestTileSize(192, 2, 1)).toBe(96);
    expect(largestTileSize(192, 3, 1)).toBe(64);
  });

  test('allows more when asked, and ignores a bad scale', () => {
    expect(largestTileSize(192, 2, 2)).toBe(192);
    expect(largestTileSize(192, 2, -1)).toBe(96);
  });
});

describe('anchorIndex', () => {
  const layout = galleryLayout(500, false, metrics);

  test('is the current image while it is on screen', () => {
    expect(anchorIndex(7, 500, false, layout, 128, 400, 0)).toBe(7);
  });

  test('is the middle of the screen once it is not', () => {
    const index = anchorIndex(0, 500, false, layout, 128, 400, 5000);
    expect(index).toBe(Math.floor((5200 - 8) / 136) * 5);
  });
});

describe('titles under the tiles', () => {
  const metrics = { width: 320, height: 200, tile: 90, gap: 10, caption: 30 };

  test('spaces the rows of the grid apart, not the columns', () => {
    const layout = galleryLayout(30, false, metrics);

    expect(layout.pitch).to.equal(100);
    expect(layout.rowPitch).to.equal(130);
    expect(layout.height).to.equal(10 * 130 - 10 + 20);
    expect(tileCentre(3, false, layout, 120)).to.equal(10 + 130 + 60);
  });

  test('makes the filmstrip taller', () => {
    expect(galleryLayout(30, true, metrics).height).to.equal(90 + 30 + 20);
  });
});
