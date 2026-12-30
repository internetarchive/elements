/** Reading an HLS playlist whose segments are whole tracks */

export const HLS_TYPE = 'application/vnd.apple.mpegurl';

/** One entry: a track's file, and how long the playlist says it is */
export interface AvHlsSegment {
  /** As `fileKey` gives it */
  key: string;
  seconds: number;
}

/** The folders that hold items, under which a file's path is the same */
const ITEM_ROOT = /^.*?\/(?:download|cors|serve|items)\//;

function decode(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

/** The same file's name, however its address is written */
export function fileKey(url: string): string {
  let path = url;
  try {
    path = new URL(url, document.baseURI).pathname;
  } catch {
    // Matched as written.
  }
  return decode(path).replace(ITEM_ROOT, '');
}

/** A playlist line may be a path with `#` or `?` left as they are in the name */
function entryKey(line: string): string {
  if (/^[a-z][a-z\d+.-]*:/i.test(line)) return fileKey(line);
  return decode(line).replace(ITEM_ROOT, '');
}

export function parseHlsPlaylist(text: string): AvHlsSegment[] {
  const segments: AvHlsSegment[] = [];
  let seconds: number | null = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('#EXTINF:')) {
      seconds = parseFloat(line.slice('#EXTINF:'.length));
    } else if (line && !line.startsWith('#') && seconds !== null) {
      if (seconds > 0) segments.push({ key: entryKey(line), seconds });
      seconds = null;
    }
  }
  return segments;
}

export async function fetchHlsPlaylist(url: string): Promise<AvHlsSegment[]> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Playlist: ${response.status}`);
  return parseHlsPlaylist(await response.text());
}

/** Safari's way of playing: native HLS, and AirPlay, which one element keeps */
export function playsOnOneElement(media: HTMLMediaElement): boolean {
  const { webkitShowPlaybackTargetPicker: picker } =
    media as HTMLMediaElement & {
      webkitShowPlaybackTargetPicker?: unknown;
    };
  return !!picker && media.canPlayType(HLS_TYPE) !== '';
}
