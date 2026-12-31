import { formatDuration as format } from '@src/utils/format-duration';

/**
 * Formats a number of seconds as a playback timestamp, such as `0:35` or
 * `1:02:03`. Returns an empty string for anything that isn't a usable number.
 */
export function formatDuration(seconds: number): string {
  return format(seconds);
}
