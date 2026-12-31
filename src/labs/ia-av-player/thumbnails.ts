import { downloadUrl } from '@src/utils/download-url/download-url';

import { THUMBNAIL_LEAD_SECONDS } from './constants';
import type { AVThumbnail } from './models';

/** The end of a thumbnail's name, holding its time in seconds */
const TIMED_ENDING = /^(\d{6})\.jpg$/;

/**
 * A video's thumbnails, found by name among an item's files:
 * `<identifier>.thumbs/<base>_000030.jpg` was taken 30 seconds in.
 *
 * @param base The video file's path in the item, without its ending.
 * @param lead How many seconds before its time a thumbnail takes over.
 */
export function thumbnailsFromFiles(
  identifier: string,
  fileNames: readonly string[],
  base: string,
  lead = THUMBNAIL_LEAD_SECONDS,
): AVThumbnail[] {
  const prefix = `${identifier}.thumbs/${base}_`;
  return fileNames
    .flatMap(name => {
      if (!name.startsWith(prefix)) return [];
      const time = TIMED_ENDING.exec(name.slice(prefix.length));
      return time ? [{ name, seconds: Number(time[1]) }] : [];
    })
    .sort((a, b) => a.seconds - b.seconds)
    .map(({ name, seconds }, i) => ({
      start: i === 0 ? 0 : Math.max(seconds - lead, 0),
      url: downloadUrl(identifier, name),
    }));
}

/** The thumbnail to show at a time, from a list in ascending order */
export function thumbnailAt(
  thumbnails: readonly AVThumbnail[],
  time: number,
): AVThumbnail | undefined {
  let found: AVThumbnail | undefined;
  for (const thumbnail of thumbnails) {
    if (thumbnail.start > time) break;
    found = thumbnail;
  }
  return found;
}
