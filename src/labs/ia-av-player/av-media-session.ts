import type { AvArtwork, AvTrack } from './models';

export interface AvMediaSessionHandlers {
  play: () => void;
  pause: () => void;
  seekTo: (seconds: number) => void;
  seekBy: (seconds: number) => void;
  previous: () => void;
  next: () => void;
}

export interface AvMediaSessionInfo {
  title: string;
  artist?: string;
  album?: string;
  artwork?: AvArtwork[];
  /** With several tracks the OS gets previous and next, else back and forward */
  multiTrack: boolean;
  /** How far the OS back and forward buttons move */
  seekSeconds: number;
}

/** The player's own details, for a track that doesn't have them */
export interface AvTrackFallbacks {
  artist?: string;
  album?: string;
  artwork?: AvArtwork[];
  artworkUrl?: string;
}

/** The pictures with a usable address, made absolute */
function usable(artwork: AvArtwork[] = []): AvArtwork[] {
  return artwork.flatMap(image => {
    if (!image.src) return [];
    try {
      return [{ ...image, src: new URL(image.src, document.baseURI).href }];
    } catch {
      // An address that can't be parsed would make `MediaMetadata` throw.
      return [];
    }
  });
}

const single = (src?: string): AvArtwork[] => (src ? [{ src }] : []);

/** What to call a track, and picture it with */
export function describeTrack(
  track: AvTrack | undefined,
  fallbacks: AvTrackFallbacks,
): Pick<AvMediaSessionInfo, 'title' | 'artist' | 'album' | 'artwork'> {
  const choices = [
    track?.artwork,
    single(track?.posterUrl),
    fallbacks.artwork,
    single(fallbacks.artworkUrl),
  ];
  return {
    title: track?.title ?? '',
    artist: track?.artist || fallbacks.artist || undefined,
    album: track?.album || fallbacks.album || undefined,
    artwork: choices.map(usable).find(images => images.length) ?? [],
  };
}

/** The pixel count of the biggest size listed, 0 when none is */
function area({ sizes = '' }: AvArtwork): number {
  const areas = [...sizes.matchAll(/(\d+)x(\d+)/gi)].map(
    ([, width, height]) => Number(width) * Number(height),
  );
  return Math.max(0, ...areas);
}

/** For where there's room for only one picture: the biggest, else the first */
export function largestArtwork(
  artwork: AvArtwork[] = [],
): AvArtwork | undefined {
  return [...artwork].sort((a, b) => area(b) - area(a))[0];
}

/** The session that last claimed the page's one set of OS controls */
let owner: symbol | null = null;

function setHandler(
  action: MediaSessionAction,
  handler: MediaSessionActionHandler | null,
): void {
  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch {
    // The browser doesn't know this action.
  }
}

const ACTIONS: MediaSessionAction[] = [
  'play',
  'pause',
  'seekto',
  'previoustrack',
  'nexttrack',
  'seekbackward',
  'seekforward',
];

/** Connects one player to `navigator.mediaSession`. */
export class AvMediaSession {
  private readonly handlers: AvMediaSessionHandlers;

  private readonly id = Symbol('av-media-session');

  constructor(handlers: AvMediaSessionHandlers) {
    this.handlers = handlers;
  }

  private get available(): boolean {
    return 'mediaSession' in navigator && !!navigator.mediaSession;
  }

  get isOwner(): boolean {
    return owner === this.id;
  }

  /** Takes over the OS controls */
  claim(info: AvMediaSessionInfo): void {
    if (!this.available) return;
    const takenOver = owner !== null && !this.isOwner;
    owner = this.id;
    // The last player's position says nothing about this one.
    if (takenOver) this.clearPosition();
    this.update(info);
    navigator.mediaSession.playbackState = 'playing';
  }

  /** Refreshes what the OS shows, if this player holds the controls */
  update(info: AvMediaSessionInfo): void {
    if (!this.isOwner) return;
    const { title, artist, album, artwork, multiTrack } = info;
    if (typeof MediaMetadata !== 'undefined') {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: artist ?? '',
        album: album ?? '',
        artwork: artwork ?? [],
      });
    }
    this.setHandlers(multiTrack, info.seekSeconds);
  }

  private setHandlers(multiTrack: boolean, seekSeconds: number): void {
    const { play, pause, seekTo, seekBy, previous, next } = this.handlers;
    setHandler('play', () => play());
    setHandler('pause', () => pause());
    setHandler('seekto', details => {
      if (details.seekTime !== undefined) seekTo(details.seekTime);
    });
    // iOS has room for only one of these two pairs.
    setHandler('previoustrack', multiTrack ? () => previous() : null);
    setHandler('nexttrack', multiTrack ? () => next() : null);
    setHandler('seekbackward', multiTrack ? null : () => seekBy(-seekSeconds));
    setHandler('seekforward', multiTrack ? null : () => seekBy(seekSeconds));
  }

  setPlaying(playing: boolean): void {
    if (!this.isOwner) return;
    navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
  }

  setPosition(duration: number, position: number, rate: number): void {
    if (!this.isOwner) return;
    if (![duration, position, rate].every(Number.isFinite)) return;
    if (!(duration > 0) || !(rate > 0)) return;
    navigator.mediaSession.setPositionState?.({
      duration,
      position: Math.min(Math.max(position, 0), duration),
      playbackRate: rate,
    });
  }

  /** Forgets the position, until there's one to report */
  clearPosition(): void {
    if (!this.isOwner) return;
    navigator.mediaSession.setPositionState?.();
  }

  release(): void {
    if (!this.isOwner) return;
    this.clearPosition();
    owner = null;
    if (!this.available) return;
    navigator.mediaSession.metadata = null;
    navigator.mediaSession.playbackState = 'none';
    for (const action of ACTIONS) setHandler(action, null);
  }
}
