import type { AudioSource } from '@src/elements/ia-audio-element/models';
import type { AvCastChangeDetail } from './av-cast';
import type { AvRepeatMode } from './av-play-order';

export type { AvRepeatMode };

/** One playable file for a track. */
export interface AvSource extends AudioSource {
  width?: number;
  height?: number;
  label?: string;
}

/** A caption or subtitle file, SRT or WebVTT. */
export interface AvCaption {
  /** Fetched by the page, so its server has to allow that. */
  url: string;
  label: string;
  lang: string;
  /** Turned on until the listener chooses otherwise. */
  default?: boolean;
}

/** A picture of a video at one time. */
export interface AvThumbnail {
  /** Seconds from the start. */
  start: number;
  url: string;
}

/** A height the current track can be watched at. */
export interface AvQuality {
  /** Into the track's `sources`. */
  index: number;
  source: AvSource;
}

/** A picture for the system's media controls and cast devices. */
export interface AvArtwork {
  /** Absolute, or relative to the page. */
  src: string;
  /** As on a `<link>` icon, such as "512x512". */
  sizes?: string;
  /** Such as "image/png". */
  type?: string;
}

/** One entry in the playlist of an `<ia-av-player>`. */
export interface AvTrack {
  /** Stable and unique within the playlist. */
  id: string;
  title: string;
  /** Shown under the title when set. Falls back to the player's `artist`. */
  artist?: string;
  /** Falls back to the player's `albumTitle`. */
  album?: string;
  /** One picture at several sizes. Comes before `posterUrl`. */
  artwork?: AvArtwork[];
  /** Length in seconds, from metadata. */
  duration?: number;
  /** Best first. */
  sources: AvSource[];
  waveformUrl?: string;
  /** The picture shown before a video starts. */
  posterUrl?: string;
  /** For a video. */
  captions?: AvCaption[];
  /** For a video's seek preview, in ascending order of `start`. */
  thumbnails?: AvThumbnail[];
  /**
   * The words or lyrics, as SRT or WebVTT. Fetched by the page, so its server
   * has to allow that.
   */
  transcriptUrl?: string;
  /** `false` means playback never rolls into this track by itself. */
  autoplay?: boolean;
}

/** A row the playlist can show. External ones have no files of their own. */
export type AvListTrack = Omit<AvTrack, 'sources'>;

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
  /** Which of the track's sources is loaded, -1 for none. */
  sourceIndex: number;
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
        | 'togglePictureInPicture'
        | 'toggleCaptions'
        | 'toggleEndScreen'
        | 'toggleCast';
    }
  | {
      type:
        | 'seekBy'
        | 'seekTo'
        | 'scrubTo'
        | 'seekToPercent'
        | 'setVolume'
        | 'changeVolume'
        | 'setRate'
        /** Into the track's `captions`, -1 for off. */
        | 'setCaption'
        /** Into the track's `sources`. */
        | 'setQuality'
        /** 1 for on, 0 for off. */
        | 'setShuffle'
        /** Into `AV_REPEAT_MODES`. */
        | 'setRepeat';
      value: number;
    };

export type AvTrackChangeReason = 'initial' | 'user' | 'auto';

export interface AvTrackDetail {
  track: AvTrack;
  index: number;
}

export interface AvExternalSelectDetail {
  track: AvListTrack;
  /** Into `externalTracks`. */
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

export interface AvEndScreenDetail {
  shown: boolean;
  /** What showed it, or `closed` once it's gone. */
  reason: 'ended' | 'button' | 'closed';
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
  captionchange: { caption: AvCaption | null };
  qualitychange: { source: AvSource };
  endscreenchange: AvEndScreenDetail;
  transcripttoggle: { open: boolean };
  externaltrackselect: AvExternalSelectDetail;
  castchange: AvCastChangeDetail;
  shufflechange: { shuffle: boolean };
  repeatchange: { repeat: AvRepeatMode };
}

export type AvEmit = <K extends keyof AvPlayerEventMap>(
  type: K,
  detail: AvPlayerEventMap[K],
) => void;
