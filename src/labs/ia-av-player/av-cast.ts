/**
 * The casting types, and finding out whether a media element has a device to
 * play on. The player loads no cast script: a host that wants one passes an
 * `AvCastAdapter`.
 */

/** What a device is asked to play. */
export interface AvCastMedia {
  url: string;
  mimetype: string;
  title: string;
  artist?: string;
  album?: string;
  imageUrl?: string;
  /** In seconds. */
  startTime: number;
}

/** What a device says it's doing. */
export interface AvCastState {
  currentTime: number;
  duration: number;
  paused: boolean;
  buffering: boolean;
  ended: boolean;
  volume: number;
  muted: boolean;
  error?: boolean;
}

/** A connection to one device. */
export interface AvCastSession {
  readonly deviceName: string;
  /** Resolves once the device has the media, and rejects if it can't. */
  load(media: AvCastMedia, play: boolean): Promise<void>;
  play(): void;
  pause(): void;
  seekTo(seconds: number): void;
  setVolume(volume: number): void;
  setMuted(muted: boolean): void;
  /** Without it, the player offers no speeds while casting. */
  setRate?(rate: number): void;
  onState(listener: (state: AvCastState) => void): void;
  /** Called when the connection ends from the device's side. */
  onEnd(listener: () => void): void;
  end(): void;
}

/** Called on the press. May load the sender script. Null if cancelled. */
export interface AvCastAdapter {
  connect(): Promise<AvCastSession | null>;
}

export interface AvCastChangeDetail {
  active: boolean;
  /** Known only for a device reached through a `castAdapter`. */
  deviceName?: string;
}

/**
 * How the cast button reaches a device: Safari's AirPlay picker, the host's
 * adapter, or the browser's own Remote Playback prompt.
 */
export type AvCastKind = 'airplay' | 'adapter' | 'remote';

/** Safari's AirPlay, on a media element */
export type AirPlayMedia = HTMLMediaElement & {
  webkitShowPlaybackTargetPicker?: () => void;
  webkitCurrentPlaybackTargetIsWireless?: boolean;
};

export function castKind(
  media: HTMLMediaElement,
  hasAdapter: boolean,
): AvCastKind | null {
  if ((media as AirPlayMedia).webkitShowPlaybackTargetPicker) return 'airplay';
  if (!media.remote) return null;
  return hasAdapter ? 'adapter' : 'remote';
}

export interface AvCastWatchHandlers {
  /** Whether there's a device to offer */
  available: (available: boolean) => void;
  /** Whether the browser itself is playing the element on a device */
  active: (active: boolean) => void;
  /** The browser has started connecting the element to a device */
  connecting?: () => void;
}

function watchAirPlay(
  media: AirPlayMedia,
  handlers: AvCastWatchHandlers,
  signal: AbortSignal,
): void {
  media.addEventListener(
    'webkitplaybacktargetavailabilitychanged',
    e => {
      const { availability } = e as Event & { availability?: string };
      handlers.available(availability === 'available');
    },
    { signal },
  );
  media.addEventListener(
    'webkitcurrentplaybacktargetiswirelesschanged',
    () => handlers.active(!!media.webkitCurrentPlaybackTargetIsWireless),
    { signal },
  );
}

function watchRemote(
  media: HTMLMediaElement,
  shownIfUnsupported: boolean,
  handlers: AvCastWatchHandlers,
  signal: AbortSignal,
): void {
  const { remote } = media;
  remote.addEventListener('connecting', () => handlers.connecting?.(), {
    signal,
  });
  remote.addEventListener('connect', () => handlers.active(true), { signal });
  remote.addEventListener('disconnect', () => handlers.active(false), {
    signal,
  });
  const watch = remote.watchAvailability(available => {
    if (!signal.aborted) handlers.available(available);
  });
  watch.then(
    id => {
      const cancel = () => {
        remote.cancelWatchAvailability(id).catch(() => {});
      };
      if (signal.aborted) cancel();
      else signal.addEventListener('abort', cancel);
    },
    () => {
      // A browser that can't watch may still find a device when asked.
      if (!signal.aborted) handlers.available(shownIfUnsupported);
    },
  );
}

/** Watches for devices until `signal` aborts */
export function watchCastDevices(
  media: HTMLMediaElement,
  kind: AvCastKind | null,
  handlers: AvCastWatchHandlers,
  signal: AbortSignal,
): void {
  if (kind === 'airplay') watchAirPlay(media, handlers, signal);
  else if (kind) watchRemote(media, kind === 'adapter', handlers, signal);
}
