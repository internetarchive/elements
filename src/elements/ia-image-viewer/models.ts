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

  /** Alt text. Falls back to `name` when absent. */
  title?: string;

  /**
   * Size of the file at `url`, in bytes. Optional. A file over the viewer's
   * `largeImageBytes` is only downloaded while it's the image on screen, and
   * the viewer says it may take a while.
   */
  fileSize?: number;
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

/** Which way the viewer is moving through the set. */
export type SlideDirection = 'next' | 'prev';

/** Which edge the viewer just wrapped around. */
export type WrapEdge = 'start' | 'end';
