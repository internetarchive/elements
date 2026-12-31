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
  /** Height of the title under each tile. Absent or 0 for none. */
  caption?: number;
};

export type GalleryLayout = {
  columns: number;
  rows: number;
  /** The distance from one tile to the next along a row. */
  pitch: number;
  /** The distance from one row of the grid to the next. */
  rowPitch: number;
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
  { width, height, tile, gap, caption = 0 }: GalleryMetrics,
): GalleryLayout {
  const pitch = tile + gap;
  const fit = Math.max(1, Math.floor((width - gap) / pitch));
  const columns = strip ? count : Math.min(fit, count);
  const rows = Math.ceil(count / Math.max(columns, 1));
  const used = columns * pitch - gap;
  const rowPitch = pitch + caption;
  const tall = rows * rowPitch - gap;
  const startInline = Math.max(gap, (width - used) / 2);
  const startBlock = strip ? gap : Math.max(gap, (height - tall) / 2);
  return {
    columns,
    rows,
    pitch,
    rowPitch,
    startInline,
    startBlock,
    width: Math.max(width, used + 2 * gap),
    height: strip ? tile + caption + 2 * gap : Math.max(height, tall + 2 * gap),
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
  const pitch = strip ? layout.pitch : layout.rowPitch;
  const extra = Math.max(0, Math.floor(overscan) || 0);
  const clamp = (line: number) => Math.min(lines - 1, Math.max(0, line));
  const top = clamp(Math.floor((scrolled - start) / pitch) - extra);
  const bottom = clamp(
    Math.floor((scrolled + viewport - start) / pitch) + extra,
  );
  return {
    first: top * perLine,
    last: Math.min(count - 1, (bottom + 1) * perLine - 1),
  };
}

/** The ways the viewer can show a set, in the order the switcher lists them. */
export const IMAGE_VIEWER_VIEWS = ['single', 'filmstrip', 'grid'] as const;

export type ImageViewerView = (typeof IMAGE_VIEWER_VIEWS)[number];

/** The default for the smallest tile the size slider goes down to, in pixels. */
export const MIN_TILE_SIZE = 48;

/** How far one step of the size slider changes a tile, in pixels. */
export const TILE_SIZE_STEP = 4;

/**
 * The longest side of an archive.org item thumbnail. Taken as the size of the
 * thumbnails until one has loaded.
 */
export const ASSUMED_THUMBNAIL_SIZE = 192;

/**
 * The default for how many screen pixels one thumbnail pixel may cover. At 1 a
 * thumbnail is never upscaled, on any screen.
 */
export const THUMBNAIL_MAX_SCALE = 1;

/** The tile sizes the slider offers, and the one in use, in CSS pixels. */
export type TileRange = { min: number; max: number; size: number };

/** What `tileRangeChanged` carries. */
export type TileRangeChangedDetail = TileRange;

/** The views named in a list, without repeats, in the switcher's order. */
export function parseViews(
  views: readonly string[] | string | null | undefined,
): ImageViewerView[] {
  const named = typeof views === 'string' ? views.split(/[\s,]+/) : views;
  return IMAGE_VIEWER_VIEWS.filter(view => named?.includes(view));
}

/**
 * The largest tile, in CSS pixels, that keeps a thumbnail of this longest side
 * within `maxScale` screen pixels per image pixel.
 */
export function largestTileSize(
  thumbnailSide: number,
  pixelRatio: number,
  maxScale: number,
): number {
  const scale = maxScale > 0 ? maxScale : THUMBNAIL_MAX_SCALE;
  return Math.floor((thumbnailSide * scale) / (pixelRatio || 1));
}

/** Where a tile's middle is along the scrolling axis. */
export function tileCentre(
  index: number,
  strip: boolean,
  layout: GalleryLayout,
  tile: number,
): number {
  const line = strip ? index : Math.floor(index / layout.columns);
  const start = strip ? layout.startInline : layout.startBlock;
  const pitch = strip ? layout.pitch : layout.rowPitch;
  return start + line * pitch + tile / 2;
}

/**
 * The image to hold still while the tiles change size: the current one if it's
 * on screen, otherwise the first one in the middle line of the screen.
 */
export function anchorIndex(
  current: number,
  count: number,
  strip: boolean,
  layout: GalleryLayout,
  tile: number,
  viewport: number,
  scrolled: number,
): number {
  const centre = tileCentre(current, strip, layout, tile) - scrolled;
  if (centre >= 0 && centre <= viewport) return current;
  const start = strip ? layout.startInline : layout.startBlock;
  const pitch = strip ? layout.pitch : layout.rowPitch;
  const line = Math.floor((scrolled + viewport / 2 - start) / pitch);
  const index = Math.max(0, line) * (strip ? 1 : layout.columns);
  return Math.min(count - 1, index);
}
