export interface FormatDurationOptions {
  /**
   * Read like a clock: minutes are always two digits (`08:26`), and a value
   * that isn't a usable number reads `00:00` instead of an empty string.
   */
  clock?: boolean;
}

/**
 * Formats a number of seconds as a playback timestamp.
 *
 * Minutes and seconds always appear; hours only once there are any. Seconds are
 * always two digits, and minutes are padded to two when an hour is shown or
 * with the `clock` option.
 *
 * Without `clock`, returns an empty string for anything that isn't a usable
 * number, so a timestamp bound to a duration the browser hasn't worked out yet
 * renders as nothing rather than `NaN:NaN`.
 */
export function formatDuration(
  seconds: number,
  { clock = false }: FormatDurationOptions = {},
): string {
  const usable = typeof seconds === 'number' && Number.isFinite(seconds);
  if (!usable && !clock) return '';

  const wholeSeconds = usable ? Math.max(0, Math.floor(seconds)) : 0;
  const hours = Math.floor(wholeSeconds / 3600);
  const minutes = Math.floor(wholeSeconds / 60) % 60;
  const pad = (value: number) => String(value).padStart(2, '0');

  const secondsPart = pad(wholeSeconds % 60);
  if (hours === 0) {
    return `${clock ? pad(minutes) : minutes}:${secondsPart}`;
  }
  return `${clock ? pad(hours) : hours}:${pad(minutes)}:${secondsPart}`;
}
