import { describe, expect, test } from 'vitest';

import { formatDuration } from './format-duration';

describe('formatDuration', () => {
  test.each([
    [0, '0:00', '00:00'],
    [4.9, '0:04', '00:04'],
    [506, '8:26', '08:26'],
    [3599, '59:59', '59:59'],
    [3600, '1:00:00', '01:00:00'],
    [4338, '1:12:18', '01:12:18'],
    [-3, '0:00', '00:00'],
    [NaN, '', '00:00'],
    [Infinity, '', '00:00'],
  ])('formats %s as "%s", or "%s" as a clock', (seconds, plain, clock) => {
    expect(formatDuration(seconds)).to.equal(plain);
    expect(formatDuration(seconds, { clock: true })).to.equal(clock);
  });
});
