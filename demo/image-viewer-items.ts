import type { ImageViewerGalleryMode } from '@src/elements/ia-image-viewer/gallery';
import type { ImageViewerImage } from '@src/elements/ia-image-viewer/models';
import { downloadUrl } from '@src/utils/download-url/download-url';

/**
 * Real archive.org items for the demo: a long one and a short one. Their file
 * lists are only fetched once one is picked.
 */
export const DEMO_ITEMS = {
  slides: {
    identifier: 'apple-macintosh-classic-iisi-product-slides',
    label: '168 product slides',
  },
  cards: {
    identifier: 'mat-comm-pubbl_044_048_stmp_1930_M',
    label: '5 trade cards',
  },
} as const;

export type DemoItemKey = keyof typeof DEMO_ITEMS;

/** The longest side of the screen-size copy asked of IIIF. */
const SCREEN_SIZE_PX = 2000;

type ItemFile = {
  name: string;
  format?: string;
  source?: string;
  size?: string;
  original?: string;
};

function screenSizeUrl(identifier: string, name: string): string {
  const id = encodeURIComponent(`${identifier}/${name}`);
  return `https://iiif.archive.org/image/iiif/3/${id}/full/!${SCREEN_SIZE_PX},${SCREEN_SIZE_PX}/0/default.jpg`;
}

/** An item's images as the viewer takes them, with their item thumbnails. */
export async function loadItemImages(
  identifier: string,
): Promise<ImageViewerImage[]> {
  const response = await fetch(
    `https://archive.org/metadata/${identifier}/files`,
  );
  if (!response.ok) throw new Error(`${response.status}`);
  const { result } = (await response.json()) as { result: ItemFile[] };
  const thumbnails = new Map(
    result
      .filter(file => file.format === 'JPEG Thumb' && file.original)
      .map(file => [file.original, file.name]),
  );
  return result
    .filter(
      file =>
        file.source === 'original' &&
        (file.format === 'PNG' || file.format === 'JPEG'),
    )
    .map(({ name, size }) => {
      const thumbnail = thumbnails.get(name);
      return {
        name,
        url: downloadUrl(identifier, name),
        thumbnail: thumbnail && downloadUrl(identifier, thumbnail),
        fileSize: Number(size) || undefined,
        screenSizeUrl: screenSizeUrl(identifier, name),
      };
    });
}

/** What a link can preset: `?gallery=grid&item=slides`. */
export function readDemoParams(search = window.location.search): {
  gallery: ImageViewerGalleryMode | '';
  item: DemoItemKey | '';
} {
  const params = new URLSearchParams(search);
  const gallery = params.get('gallery');
  const item = params.get('item') ?? '';
  return {
    gallery: gallery === 'grid' || gallery === 'filmstrip' ? gallery : '',
    item: item === 'slides' || item === 'cards' ? item : '',
  };
}
