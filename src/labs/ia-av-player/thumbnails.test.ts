import { describe, expect, test } from 'vitest';

import { corsUrl } from './cors-url';
import { thumbnailAt, thumbnailsFromFiles } from './thumbnails';

describe('corsUrl', () => {
  test('points at the folder any origin may fetch', () => {
    expect(corsUrl('item', 'a.vtt')).to.equal(
      'https://archive.org/cors/item/a.vtt',
    );
  });

  test('encodes names and keeps subfolders', () => {
    expect(corsUrl('item', "sub folder/Bob's #1.srt")).to.equal(
      "https://archive.org/cors/item/sub%20folder/Bob's%20%231.srt",
    );
  });

  test('takes another host, or none', () => {
    expect(corsUrl('download', 'a.vtt', 'https://example.org/')).to.equal(
      'https://example.org/cors/download/a.vtt',
    );
    expect(corsUrl('item', 'a.vtt', '')).to.equal('/cors/item/a.vtt');
  });
});

describe('thumbnailsFromFiles', () => {
  const names = [
    'item.thumbs/a_000060.jpg',
    'item.thumbs/a_000001.jpg',
    'item.thumbs/a_000030.jpg',
    'item.thumbs/a_b_000090.jpg',
    'item.thumbs/a_000030.png',
    'other.thumbs/a_000030.jpg',
    'a.mp4',
  ];

  test('lists one video, the first from 0 and the others early', () => {
    const list = thumbnailsFromFiles('item', names, 'a');

    expect(list.map(t => t.start)).to.deep.equal([0, 25, 55]);
    expect(list[1].url).to.equal(
      'https://archive.org/download/item/item.thumbs/a_000030.jpg',
    );
  });

  test('takes another lead', () => {
    const list = thumbnailsFromFiles('item', names, 'a', 0);

    expect(list.map(t => t.start)).to.deep.equal([0, 30, 60]);
  });

  test('picks the last one started', () => {
    const list = thumbnailsFromFiles('item', names, 'a');
    const at = (time: number) => thumbnailAt(list, time)?.start;

    expect([at(0), at(24.9), at(25), at(999)]).to.deep.equal([0, 0, 25, 55]);
    expect(thumbnailAt([], 5)).to.be.undefined;
    expect(thumbnailAt(list.slice(1), 5)).to.be.undefined;
  });
});
