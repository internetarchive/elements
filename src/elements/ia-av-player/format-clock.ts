/**
 * Formats a number of seconds as a clock reading with two-digit fields:
 * `506` is `08:26` and `4338` is `01:12:18`. Anything that isn't a positive,
 * finite number reads as `00:00`.
 */
export function formatClock(seconds: number): string {
  const total =
    Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const hours = Math.floor(total / 3600);
  const parts = [Math.floor(total / 60) % 60, total % 60];
  if (hours) parts.unshift(hours);
  return parts.map(part => String(part).padStart(2, '0')).join(':');
}
