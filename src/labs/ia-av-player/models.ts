import type { AudioSource } from '@src/elements/ia-audio-element/models';

/** One playable file for a track. */
export interface AvSource extends AudioSource {
  width?: number;
  height?: number;
  label?: string;
}

/** One entry in the playlist of an `<ia-av-player>`. */
export interface AvTrack {
  /** Stable and unique within the playlist. */
  id: string;
  title: string;
  /** Shown under the title when set. */
  artist?: string;
  /** Length in seconds, from metadata. */
  duration?: number;
  /** Best first. */
  sources: AvSource[];
  waveformUrl?: string;
  /** The picture shown before a video starts. */
  posterUrl?: string;
  /** `false` means playback never rolls into this track by itself. */
  autoplay?: boolean;
}

export type AvMediaType = 'audio' | 'video';

export type AvPlayerStatus =
  | 'idle'
  | 'loading'
  | 'playing'
  | 'paused'
  | 'ended'
  | 'error';

export interface AvPlayerState {
  status: AvPlayerStatus;
  /** Whether the listener wants sound, whether or not it has started. */
  wantsToPlay: boolean;
  /** -1 with no tracks. */
  trackIndex: number;
  currentTime: number;
  /** 0 when unknown. */
  duration: number;
  /** End of the buffered range holding `currentTime`, in seconds, else 0. */
  bufferedEnd: number;
  volume: number;
  muted: boolean;
  playbackRate: number;
}

export type AvPlayerAction =
  | {
      type:
        | 'togglePlay'
        | 'toggleMute'
        | 'next'
        | 'previous'
        | 'toggleFullscreen'
        | 'togglePictureInPicture';
    }
  | {
      type:
        | 'seekBy'
        | 'seekTo'
        | 'scrubTo'
        | 'seekToPercent'
        | 'setVolume'
        | 'changeVolume'
        | 'setRate';
      value: number;
    };

export type AvTrackChangeReason = 'initial' | 'user' | 'auto';

export interface AvTrackDetail {
  track: AvTrack;
  index: number;
}

export interface AvPageChangeDetail {
  /** Counted from 1. */
  page: number;
  pages: number;
  control: 'arrow' | 'dot';
}

export interface AvLinkCopiedDetail {
  url: string;
  atCurrentTime: boolean;
}

/** The events an `<ia-av-player>` emits, and each one's `detail`. */
export interface AvPlayerEventMap {
  trackchange: AvTrackDetail & { reason: AvTrackChangeReason };
  trackstarted: AvTrackDetail;
  trackended: AvTrackDetail;
  playlistended: undefined;
  statuschange: { status: AvPlayerStatus };
  timeupdate: { currentTime: number; duration: number };
  volumechange: { volume: number; muted: boolean };
  ratechange: { playbackRate: number };
  playbackblocked: undefined;
  playbackerror: { track: AvTrack };
  linkcopied: AvLinkCopiedDetail;
  playlistpagechange: AvPageChangeDetail;
  fullscreenchange: { active: boolean };
  pictureinpicturechange: { active: boolean };
}

export type AvEmit = <K extends keyof AvPlayerEventMap>(
  type: K,
  detail: AvPlayerEventMap[K],
) => void;
