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
