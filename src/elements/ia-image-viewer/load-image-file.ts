/**
 * Downloads a file into memory, saying how far along it is.
 *
 * `fraction` runs from 0 to 1, measured against the response's Content-Length,
 * or `knownBytes` when there isn't one. It's `null` when neither says how big
 * the file is. Rejects for a failed or aborted request.
 */
export async function loadImageFile(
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
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const total =
    Number(response.headers.get('content-length')) || knownBytes || 0;
  onProgress(total ? 0 : null);
  if (!response.body) return response.blob();

  let received = 0;
  const counter = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      received += chunk.byteLength;
      onProgress(total ? Math.min(1, received / total) : null);
      controller.enqueue(chunk);
    },
  });
  // Read through a Response, which builds the Blob without holding every chunk
  // in script memory.
  return new Response(response.body.pipeThrough(counter), {
    headers: {
      'content-type': response.headers.get('content-type') ?? '',
    },
  }).blob();
}
