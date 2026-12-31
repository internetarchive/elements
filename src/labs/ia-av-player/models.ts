import type { AudioSource } from '@src/elements/ia-audio-element/models';
import type { AVCastChangeDetail } from './av-cast';
import type { AVLoopRange } from './av-loop';
import type { AVRepeatMode } from './av-play-order';
import type { AVSleepSetting } from './av-sleep-timer';

export type { AVLoopRange, AVRepeatMode, AVSleepSetting };

/** One playable file for a track. */
export interface AVSource extends AudioSource {
  width?: number;
  height?: number;
  label?: string;
}

/** A caption or subtitle file, SRT or WebVTT. */
export interface AVCaption {
  /** Fetched by the page, so its server has to allow that. */
  url: string;
  label: string;
  lang: string;
  /** Turned on until the listener chooses otherwise. */
  default?: boolean;
}

/** A picture of a video at one time. */
export interface AVThumbnail {
  /** Seconds from the start. */
  start: number;
  url: string;
}

/** A height the current track can be watched at. */
export interface AVQuality {
  /** Into the track's `sources`. */
  index: number;
  source: AVSource;
}

/** A picture for the system's media controls and cast devices. */
export interface AVArtwork {
  /** Absolute, or relative to the page. */
  src: string;
  /** As on a `<link>` icon, such as "512x512". */
  sizes?: string;
  /** Such as "image/png". */
  type?: string;
}

/** One entry in the playlist of an `<ia-av-player>`. */
export interface AVTrack {
  /** Stable and unique within the playlist. */
  id: string;
  title: string;
  /** Shown under the title when set. Falls back to the player's `artist`. */
  artist?: string;
  /** Falls back to the player's `albumTitle`. */
  album?: string;
  /** One picture at several sizes. Comes before `posterUrl`. */
  artwork?: AVArtwork[];
  /** Length in seconds, from metadata. */
  duration?: number;
  /** Best first. */
  sources: AVSource[];
  waveformUrl?: string;
  /** The picture shown before a video starts. */
  posterUrl?: string;
  /** For a video. */
  captions?: AVCaption[];
  /** For a video's seek preview, in ascending order of `start`. */
  thumbnails?: AVThumbnail[];
  /**
   * The words or lyrics, as SRT or WebVTT. Fetched by the page, so its server
   * has to allow that.
   */
  transcriptUrl?: string;
  /** `false` means playback never rolls into this track by itself. */
  autoplay?: boolean;
}

/** A row the playlist can show. External ones have no files of their own. */
export type AVListTrack = Omit<AVTrack, 'sources'>;

export type AVMediaType = 'audio' | 'video';

export type AVPlayerStatus =
  | 'idle'
  | 'loading'
  | 'playing'
  | 'paused'
  | 'ended'
  | 'error';

export interface AVPlayerState {
  status: AVPlayerStatus;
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

export type AVPlayerAction =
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
        | 'toggleCast'
        | 'markLoopStart'
        | 'markLoopEnd'
        | 'clearLoop'
        | 'clearResumeHistory';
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
        | 'setRepeat'
        /** Minutes, `SLEEP_OFF` or `SLEEP_END_OF_TRACK`. */
        | 'setSleepTimer'
        /** 1 for on, 0 for off. */
        | 'setResume';
      value: number;
    };

export type AVTrackChangeReason = 'initial' | 'user' | 'auto';

export interface AVTrackDetail {
  track: AVTrack;
  index: number;
}

export interface AVExternalSelectDetail {
  track: AVListTrack;
  /** Into `externalTracks`. */
  index: number;
}

export interface AVPageChangeDetail {
  /** Counted from 1. */
  page: number;
  pages: number;
  control: 'arrow' | 'dot';
}

export interface AVLinkCopiedDetail {
  url: string;
  atCurrentTime: boolean;
}

export interface AVSleepTimerDetail {
  /** What it's set to now, `null` when it's off. */
  sleepTimer: AVSleepSetting | null;
  /** `fired` when it has just stopped playback. */
  reason: 'set' | 'cancelled' | 'fired';
}

export interface AVLoopChangeDetail {
  /** The points marked now, `null` when there are none. */
  loop: AVLoopRange | null;
  /** `trackchange` when leaving the track cleared it. */
  reason: 'set' | 'cleared' | 'trackchange';
}

export interface AVEndScreenDetail {
  shown: boolean;
  /** What showed it, or `closed` once it's gone. */
  reason: 'ended' | 'button' | 'closed';
}

/** The events an `<ia-av-player>` emits, and each one's `detail`. */
export interface AVPlayerEventMap {
  trackchange: AVTrackDetail & { reason: AVTrackChangeReason };
  trackstarted: AVTrackDetail;
  trackended: AVTrackDetail;
  playlistended: undefined;
  statuschange: { status: AVPlayerStatus };
  timeupdate: { currentTime: number; duration: number };
  volumechange: { volume: number; muted: boolean };
  ratechange: { playbackRate: number };
  playbackblocked: undefined;
  playbackerror: { track: AVTrack };
  linkcopied: AVLinkCopiedDetail;
  playlistpagechange: AVPageChangeDetail;
  fullscreenchange: { active: boolean };
  pictureinpicturechange: { active: boolean };
  captionchange: { caption: AVCaption | null };
  qualitychange: { source: AVSource };
  endscreenchange: AVEndScreenDetail;
  transcripttoggle: { open: boolean };
  externaltrackselect: AVExternalSelectDetail;
  castchange: AVCastChangeDetail;
  shufflechange: { shuffle: boolean };
  repeatchange: { repeat: AVRepeatMode };
  sleeptimerchange: AVSleepTimerDetail;
  loopchange: AVLoopChangeDetail;
}

export type AVEmit = <K extends keyof AVPlayerEventMap>(
  type: K,
  detail: AVPlayerEventMap[K],
) => void;
