/**
 * Whether to download a large image by script, to show how far along it is.
 * That holds the file in memory on top of the picture, which a phone or tablet
 * can't spare, so a device whose main pointer is a finger uses a plain `<img>`.
 * The pointer is asked about because iPadOS calls itself a Mac.
 */
export const canMeasureProgress = (): boolean =>
  !window.matchMedia('(pointer: coarse)').matches;

/**
 * Downloads a file into memory, saying how far along it is.
 *
 * `fraction` runs from 0 to 1, measured against the response's Content-Length,
 * or `knownBytes` when there isn't one. It's `null` when neither says how big
 * the file is. Rejects for a failed or aborted request.
 *
 * It uses `XMLHttpRequest`, which takes much less memory in Safari than
 * counting the bytes of a `fetch` stream does.
 */
export function loadImageFile(
  url: string,
  {
    signal,
    knownBytes,
    onProgress,
  }: {
    signal: AbortSignal;
    knownBytes?: number;
    onProgress: (fraction: number | null) => void;
  },
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const request = new XMLHttpRequest();
    request.open('GET', url);
    request.responseType = 'blob';
    request.onprogress = ({ loaded, lengthComputable, total }) => {
      const size = lengthComputable ? total : knownBytes;
      onProgress(size ? Math.min(1, loaded / size) : null);
    };
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        resolve(request.response as Blob);
      } else reject(new Error(`HTTP ${request.status}`));
    };
    request.onerror = () => reject(new TypeError('Network request failed'));
    request.onabort = () => reject(signal.reason);
    signal.addEventListener('abort', () => request.abort(), { once: true });
    request.send();
  });
}
