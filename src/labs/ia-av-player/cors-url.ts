import { downloadUrl } from '@src/utils/download-url/download-url';

/** The origin if there is one, then the first folder of the path */
const FIRST_FOLDER = /^((?:[a-z]+:\/\/[^/]*)?)\/[^/]+/i;

/**
 * The address of a file in an item that a page on any origin may `fetch()`,
 * for captions and transcripts.
 *
 * @param baseHost Origin to put in front of the path. Pass an empty string for
 *   a root-relative URL.
 */
export function corsUrl(
  identifier: string,
  fileName: string,
  baseHost?: string,
): string {
  return downloadUrl(identifier, fileName, baseHost).replace(
    FIRST_FOLDER,
    '$1/cors',
  );
}
