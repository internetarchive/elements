import { describe, expect, test } from 'vitest';

import { shareUrl } from './share-url';

const BASE = 'https://example.org/details/item';

describe('shareUrl', () => {
  test('adds whole seconds', () => {
    expect(shareUrl(BASE, 61.9)).to.equal(`${BASE}?start=61`);
    expect(shareUrl(BASE, 0)).to.equal(`${BASE}?start=0`);
  });

  test('replaces or removes an existing start', () => {
    expect(shareUrl(`${BASE}?start=5`, 9)).to.equal(`${BASE}?start=9`);
    expect(shareUrl(`${BASE}?start=5`)).to.equal(BASE);
  });

  test('keeps the other parameters and the hash as written', () => {
    expect(shareUrl(`${BASE}?q=a%20b&start=5&x=1#part`, 9)).to.equal(
      `${BASE}?q=a%20b&x=1&start=9#part`,
    );
    expect(shareUrl(`${BASE}?x=1#part`)).to.equal(`${BASE}?x=1#part`);
  });
});
