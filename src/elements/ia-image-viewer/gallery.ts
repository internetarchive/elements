/**
 * How the viewer offers thumbnails of the whole set: a grid that takes the
 * place of the big image, or a filmstrip under it.
 */
export type ImageViewerGalleryMode = 'grid' | 'filmstrip';

/**
 * The default for how much the thumbnails render, and so download, beyond what
 * is on screen: rows of the grid, or tiles of the filmstrip, on each side.
 */
export const GALLERY_OVERSCAN = 2;

/** What `thumbnailSelected` carries. */
export type ThumbnailSelectedDetail = { index: number };

/** What the windowing needs to know about the space and the tiles, in pixels. */
export type GalleryMetrics = {
  width: number;
  height: number;
  tile: number;
  gap: number;
};

export type GalleryLayout = {
  columns: number;
  rows: number;
  /** The distance from one tile to the next. */
  pitch: number;
  /** The space before the first tile, along the inline and block axes. */
  startInline: number;
  startBlock: number;
  /** The size of the scrollable content. */
  width: number;
  height: number;
};

/**
 * Where the tiles go. A strip is a single row. Tiles that don't fill the space
 * are centred in it.
 */
export function galleryLayout(
  count: number,
  strip: boolean,
  { width, height, tile, gap }: GalleryMetrics,
): GalleryLayout {
  const pitch = tile + gap;
  const fit = Math.max(1, Math.floor((width - gap) / pitch));
  const columns = strip ? count : Math.min(fit, count);
  const rows = Math.ceil(count / Math.max(columns, 1));
  const used = columns * pitch - gap;
  const tall = rows * pitch - gap;
  const startInline = Math.max(gap, (width - used) / 2);
  const startBlock = strip ? gap : Math.max(gap, (height - tall) / 2);
  return {
    columns,
    rows,
    pitch,
    startInline,
    startBlock,
    width: Math.max(width, used + 2 * gap),
    height: strip ? tile + 2 * gap : Math.max(height, tall + 2 * gap),
  };
}

/**
 * The first and last index to render: what is on screen at this scroll
 * position, plus `overscan` rows (tiles, for a strip) on each side.
 */
export function visibleRange(
  count: number,
  strip: boolean,
  layout: GalleryLayout,
  viewport: number,
  scrolled: number,
  overscan: number,
): { first: number; last: number } {
  const start = strip ? layout.startInline : layout.startBlock;
  const lines = strip ? count : layout.rows;
  const perLine = strip ? 1 : layout.columns;
  const extra = Math.max(0, Math.floor(overscan) || 0);
  const clamp = (line: number) => Math.min(lines - 1, Math.max(0, line));
  const top = clamp(Math.floor((scrolled - start) / layout.pitch) - extra);
  const bottom = clamp(
    Math.floor((scrolled + viewport - start) / layout.pitch) + extra,
  );
  return {
    first: top * perLine,
    last: Math.min(count - 1, (bottom + 1) * perLine - 1),
  };
}
