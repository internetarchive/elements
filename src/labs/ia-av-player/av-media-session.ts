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
  artworkUrl?: string;
  /** With several tracks the OS gets previous and next, else back and forward */
  multiTrack: boolean;
  /** How far the OS back and forward buttons move */
  seekSeconds: number;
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
    owner = this.id;
    this.update(info);
    navigator.mediaSession.playbackState = 'playing';
  }

  /** Refreshes what the OS shows, if this player holds the controls */
  update(info: AvMediaSessionInfo): void {
    if (!this.isOwner) return;
    const { title, artist, album, artworkUrl, multiTrack } = info;
    if (typeof MediaMetadata !== 'undefined') {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: artist ?? '',
        album: album ?? '',
        artwork: artworkUrl ? [{ src: artworkUrl }] : [],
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

  release(): void {
    if (!this.isOwner) return;
    owner = null;
    if (!this.available) return;
    navigator.mediaSession.metadata = null;
    navigator.mediaSession.playbackState = 'none';
    for (const action of ACTIONS) setHandler(action, null);
  }
}
