import { describe, expect, test } from 'vitest';

import { fileNameTitle, imageTitle } from './image-title';

describe('image titles', () => {
  test('uses the title when there is one', () => {
    const image = { name: 'a.jpg', url: '', title: '  A map  ' };
    expect(imageTitle(image)).toBe('A map');
  });

  test('falls back to the file name for a missing or blank title', () => {
    expect(imageTitle({ name: 'b/c.jpg', url: '' })).toBe('c');
    expect(imageTitle({ name: 'd.jpg', url: '', title: ' ' })).toBe('d');
  });

  test('takes folders, the extension and underscores off a name', () => {
    expect(fileNameTitle('scans/box 2/front_cover.v2.jpeg')).toBe(
      'front cover.v2',
    );
    expect(fileNameTitle('.hidden')).toBe('.hidden');
    expect(fileNameTitle('no-extension')).toBe('no-extension');
  });
});
