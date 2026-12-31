import {
  type ImageViewerView,
  parseViews,
} from '@src/elements/ia-image-viewer/gallery';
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
  many: {
    identifier: '',
    label: '3000 generated (no network)',
  },
} as const;

export type DemoItemKey = keyof typeof DEMO_ITEMS;

/** How many images the generated set has. */
const GENERATED_COUNT = 3000;

/** A numbered placeholder of one size, as a data URL. */
function placeholder(label: number, width: number, height: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="hsl(${(label * 37) % 360} 35% 30%)"/>
    <text x="50%" y="55%" font-family="sans-serif" font-size="${height / 4}"
      fill="#fff" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** A very long set, for trying how the thumbnails cope. */
function generatedImages(count = GENERATED_COUNT): ImageViewerImage[] {
  return Array.from({ length: count }, (_, i) => ({
    name: `generated-${i + 1}.svg`,
    url: placeholder(i + 1, 800, 600),
    thumbnail: placeholder(i + 1, 192, 144),
  }));
}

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
  item: DemoItemKey,
): Promise<ImageViewerImage[]> {
  if (item === 'many') return generatedImages();
  const { identifier } = DEMO_ITEMS[item];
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

/** What a link can preset: `?views=single,filmstrip,grid&item=slides`. */
export function readDemoParams(search = window.location.search): {
  views: ImageViewerView[];
  view?: ImageViewerView;
  item: DemoItemKey | '';
} {
  const params = new URLSearchParams(search);
  const item = params.get('item') ?? '';
  return {
    views: parseViews(params.get('views')),
    view: parseViews(params.get('view'))[0],
    item: Object.keys(DEMO_ITEMS).includes(item) ? (item as DemoItemKey) : '',
  };
}
