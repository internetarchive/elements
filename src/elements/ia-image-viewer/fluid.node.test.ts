import { describe, expect, test } from 'vitest';

import {
  containBox,
  parseTime,
  sampleIndices,
  transformBetween,
} from './fluid';

describe('fluid helpers', () => {
  test('reads CSS times', () => {
    expect(parseTime('250ms', 1)).to.equal(250);
    expect(parseTime(' .5s ', 1)).to.equal(500);
    expect(parseTime('0s', 1)).to.equal(0);
    expect(parseTime('', 300)).to.equal(300);
    expect(parseTime('soon', 300)).to.equal(300);
  });

  test('fits a picture in a box', () => {
    const box = { left: 10, top: 20, width: 200, height: 100 };
    expect(containBox(box, 1)).to.deep.equal({
      left: 60,
      top: 20,
      width: 100,
      height: 100,
    });
    expect(containBox(box, 4)).to.deep.equal({
      left: 10,
      top: 45,
      width: 200,
      height: 50,
    });
  });

  test('works out the transform from one box to another', () => {
    const from = { left: 10, top: 20, width: 50, height: 25 };
    const to = { left: 0, top: 0, width: 200, height: 100 };
    expect(transformBetween(from, to)).to.equal(
      'translate(10px, 20px) scale(0.25, 0.25)',
    );
  });

  test('spreads a fixed number of thumbnails over a set', () => {
    expect(sampleIndices(5, 20)).to.deep.equal([0, 1, 2, 3, 4]);
    expect(sampleIndices(100, 4)).to.deep.equal([12, 37, 62, 87]);
    expect(sampleIndices(5000, 10)).to.have.length(10);
    expect(sampleIndices(10, 0)).to.deep.equal([]);
  });
});
