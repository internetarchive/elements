import { describe, expect, test } from 'vitest';

import { formatClock } from './format-clock';

describe('formatClock', () => {
  test.each([
    [0, '00:00'],
    [4.9, '00:04'],
    [506, '08:26'],
    [3599, '59:59'],
    [3600, '01:00:00'],
    [4338, '01:12:18'],
    [NaN, '00:00'],
    [Infinity, '00:00'],
    [-3, '00:00'],
  ])('formats %s as %s', (seconds, expected) => {
    expect(formatClock(seconds)).to.equal(expected);
  });
});
