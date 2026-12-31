/**
 * One image the viewer can show.
 *
 * Deliberately plain data. The viewer doesn't know where the images come from
 * or how their URLs were built, so a host can feed it archive.org derivatives,
 * a local directory listing, or anything else.
 */
export type ImageViewerImage = {
  /** Identifies the image within the set. Used as the key in change events. */
  name: string;

  /** Where to load the image from, and where the link points. */
  url: string;

  /**
   * A small version of the image, shown in place of `url` until `url` has
   * loaded. Optional. It should have the same aspect ratio as the full image.
   */
  thumbnail?: string;

  /**
   * Alt text, which falls back to `name` when absent, and the caption when
   * titles are showing, which falls back to a tidied file name.
   */
  title?: string;

  /**
   * Size of the file at `url`, in bytes. Optional. A file over the viewer's
   * `largeImageBytes` is only downloaded while it's the image on screen, and
   * the viewer says it may take a while.
   */
  fileSize?: number;

  /**
   * A copy of the image sized for the screen. Optional, and only used for a
   * large image (see `largeImageBytes`): the viewer shows this copy, and the
   * file at `url` is left for the link to open. If the copy fails or is too
   * slow, the viewer loads `url` instead.
   */
  screenSizeUrl?: string;

  /**
   * The IIIF Image API `info.json` for the file, which deep zoom reads tiles
   * from. Optional: when absent, it's worked out from `screenSizeUrl` if that is
   * an IIIF image URL. An image with neither has no deep zoom.
   */
  iiifInfoUrl?: string;
};

/**
 * The default for what counts as a large image: a file bigger than this is
 * slow enough to hold back and to warn about.
 */
export const LARGE_IMAGE_BYTES = 10 * 1000 * 1000;

/**
 * Whether an image's file is bigger than `largeImageBytes`. An image with no
 * known size never is. `0` makes every image with a size large and `Infinity`
 * makes none. A limit that isn't a number of 0 or more means the default.
 */
export function isLargeImage(
  image: ImageViewerImage,
  largeImageBytes: number = LARGE_IMAGE_BYTES,
): boolean {
  const limit =
    typeof largeImageBytes === 'number' && largeImageBytes >= 0
      ? largeImageBytes
      : LARGE_IMAGE_BYTES;
  return (image.fileSize ?? 0) > limit;
}

/** The default for how long a screen-size copy gets before the original is used. */
export const SCREEN_SIZE_TIMEOUT_MS = 20 * 1000;

/**
 * The copy to show instead of the image's own file, if it has one and the file
 * is large enough to be worth avoiding.
 */
export function screenSizeUrlOf(
  image: ImageViewerImage,
  largeImageBytes: number = LARGE_IMAGE_BYTES,
): string | undefined {
  return isLargeImage(image, largeImageBytes) ? image.screenSizeUrl : undefined;
}

/** How a request for a screen-size copy ended. */
export type ScreenSizeOutcome = 'loaded' | 'failed' | 'timeout' | 'canceled';

/** What the viewer's `screenSizeRequestEnded` event carries. */
export type ScreenSizeRequestDetail = {
  image: ImageViewerImage;

  /** Asked for ahead of time, rather than for the image on screen. */
  preload: boolean;

  outcome: ScreenSizeOutcome;

  durationMs: number;
};

/** Which way the viewer is moving through the set. */
export type SlideDirection = 'next' | 'prev';

/** Which edge the viewer just wrapped around. */
export type WrapEdge = 'start' | 'end';

/** What the viewer's deep zoom can be tuned with. */
export type DeepZoomLimits = {
  /** Tile requests in flight at once. Kept low so the server isn't flooded. */
  imageLoaderLimit: number;

  /** Tiles kept in memory. Fewer means less memory and more re-fetching. */
  maxImageCacheCount: number;

  /** How far in you can go, as screen pixels per image pixel. */
  maxZoomPixelRatio: number;

  /** How long deep zoom gets to show its first sharp picture before giving up. */
  timeoutMs: number;

  /**
   * How far in, as a multiple of the fit-to-screen zoom, before tiles are
   * asked for. Up to there the picture the viewer already has is sharp enough.
   */
  tilesAfterZoom: number;
};

export const DEEP_ZOOM_LIMITS: DeepZoomLimits = {
  imageLoaderLimit: 2,
  maxImageCacheCount: 100,
  maxZoomPixelRatio: 2,
  timeoutMs: 30 * 1000,
  tilesAfterZoom: 1.25,
};

/** The part of an IIIF image URL after the image id: region/size/rotation/file. */
const IIIF_IMAGE_REQUEST =
  /^(.+\/iiif\/\d\/[^/?#]+)\/(?:full|square|\d+,\d+,\d+,\d+)\/[^/]+\/[^/]+\/[^/?#]+\.\w+(?:[?#].*)?$/;

/**
 * Where an image's IIIF `info.json` is, or `undefined` if it has none. Uses the
 * image's own `iiifInfoUrl`, and otherwise derives it from an IIIF
 * `screenSizeUrl`.
 */
export function iiifInfoUrlOf(image: ImageViewerImage): string | undefined {
  if (image.iiifInfoUrl) return image.iiifInfoUrl;
  const match = image.screenSizeUrl?.match(IIIF_IMAGE_REQUEST);
  return match ? `${match[1]}/info.json` : undefined;
}

/** The zoom the viewer uses: its own, or OpenSeadragon's deep zoom. */
export type ZoomEngine = 'default' | 'openseadragon';

/**
 * When deep zoom starts. `open` starts it by itself once the picture on screen
 * has loaded, so every zoom gesture works at once. `zoom` starts it on the
 * first press of the zoom button.
 */
export type ZoomStart = 'zoom' | 'open';

/** Which images deep zoom takes over for. */
export type ZoomScope = 'all' | 'large';
