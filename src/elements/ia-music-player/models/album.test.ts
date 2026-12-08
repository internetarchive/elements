import { describe, it, expect } from 'vitest';
import { Album } from './album';

const item = (files: Record<string, unknown>[]) => ({
  created: 1,
  d1: 'ia1',
  d2: 'ia2',
  dir: '/1/items/my-album',
  files,
  files_count: files.length,
  item_last_updated: 1,
  item_size: 1,
  metadata: {
    identifier: 'my-album',
    title: 'My Album',
    creator: 'Some Band',
    'external-identifier': ['urn:spotify:album:abc', 'urn:youtube:xyz'],
  },
  server: 'ia1.us.archive.org',
  uniq: 1,
  workable_servers: [],
});

describe('Album', () => {
  it('reads title, creator and external ids from the item metadata', () => {
    const album = new Album(item([]), []);
    expect(album.title).toBe('My Album');
    expect(album.creator).toBe('Some Band');
    expect(album.externalIds).toEqual([
      'urn:spotify:album:abc',
      'urn:youtube:xyz',
    ]);
  });

  it('uses the item image for the album image', () => {
    const album = new Album(
      item([{ name: 'cover.jpg', format: 'Item Image', source: 'original' }]),
      [],
    );
    expect(album.albumImage).toBe(
      'https://archive.org/download/my-album/cover.jpg',
    );
  });

  it('encodes file names that have # ? % and spaces', () => {
    const album = new Album(
      item([
        {
          name: 'sub dir/cover #1?.jpg',
          format: 'Item Image',
          source: 'original',
        },
      ]),
      [],
    );
    expect(album.albumImage).toBe(
      'https://archive.org/download/my-album/sub%20dir/cover%20%231%3F.jpg',
    );
  });

  it('falls back to the item thumbnail when there is no image', () => {
    const album = new Album(item([]), []);
    expect(album.albumImage).toBe(
      'https://archive.org/download/my-album/__ia_thumb.jpg',
    );
  });
});
