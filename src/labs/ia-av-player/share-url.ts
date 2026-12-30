/**
 * `base` with its `start` parameter set to whole `seconds`, or removed when
 * there are none. The other parameters and the hash stay as written.
 *
 * `base` has to be an absolute URL.
 */
export function shareUrl(base: string, seconds?: number): string {
  const url = new URL(base);
  const params = url.search
    .slice(1)
    .split('&')
    .filter(part => part && part.split('=')[0] !== 'start');
  if (seconds !== undefined && Number.isFinite(seconds)) {
    params.push(`start=${Math.max(0, Math.floor(seconds))}`);
  }
  url.search = params.join('&');
  return url.href;
}
