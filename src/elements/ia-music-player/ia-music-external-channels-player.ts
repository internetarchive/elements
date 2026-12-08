import type { TemplateResult } from 'lit';
import { LitElement, html, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';
import type { Track } from './models/track';
import type { Album } from './models/album';
import type { IAMusicYouTubePlayer } from './ia-music-youtube-player';
import './ia-music-youtube-player';
import type { IAMusicSpotifyPlayer } from './ia-music-spotify-player';
import './ia-music-spotify-player';
import { channelTypes } from './channels';

/** The page-supplied player API driving the YouTube/Spotify track lists. */
export interface ExternalPlayerApi {
  /** Called with the track numbers to list, and a click callback. No args clears the list. */
  headless: (
    tracklist?: number[],
    onTrackSelected?: (trackNum: number) => void,
  ) => void;
}

@customElement('ia-music-external-channels-player')
@localized()
export class IAMusicExternalChannelsPlayer extends LitElement {
  @property({ type: String, attribute: true, reflect: true }) selectedChannel:
    | channelTypes
    | '' = '';

  @property({ type: Object }) playerApi?: ExternalPlayerApi;

  @property({ type: Object }) album?: Album;

  @property({ type: Object }) selectedTrack?: Track;

  @state()
  currentTrackNum?: number;

  @query('ia-music-spotify-player') spotifyPlayer?: IAMusicSpotifyPlayer;

  @query('ia-music-youtube-player') youtubePlayer?: IAMusicYouTubePlayer;

  updated(changed: Map<string, any>) {
    if (changed.has('album') && this.album) {
      this.dispatchAlbumInfo();
    }

    if (changed.has('selectedChannel') && this.selectedChannel && this.album) {
      this.updateToSelectedChannel();
    }

    if (changed.has('selectedTrack') && this.selectedTrack) {
      this.dispatchSelectedTrack();
    }
  }

  dispatchSelectedTrack(): void {
    this.dispatchEvent(
      new CustomEvent('externalChannelsSelectedTrack', {
        detail: {
          track: this.selectedTrack,
        },
      }),
    );
  }

  dispatchAlbumInfo(): void {
    this.dispatchEvent(
      new CustomEvent('externalChannelsPlayerLoaded', {
        detail: {
          album: this.album,
          spotifyTracks: this.album?.spotifyTracks || [],
          youtubeTracks: this.album?.youtubeTracks || [],
        },
      }),
    );
  }

  onTracklistClickCallback(iaTrackNum: number): void {
    this.currentTrackNum = iaTrackNum + 1;
    let selectedTrack = this.album?.tracks.find(
      tr => tr.track === this.currentTrackNum,
    );
    if (this.selectedChannel === channelTypes.spotify) {
      const spotifyTrack = this.album?.spotifyTracks.find(
        tr => tr.track === this.currentTrackNum,
      );
      selectedTrack = spotifyTrack ?? this.album?.spotifyTracks[0];
    } else if (this.selectedChannel === channelTypes.youtube) {
      const ytTrack = this.album?.youtubeTracks.find(
        tr => tr.track === this.currentTrackNum,
      );
      selectedTrack = ytTrack ?? this.album?.youtubeTracks[0];
    }

    this.selectedTrack = selectedTrack;
  }

  /** Zero-based IA track numbers for the tracks that have an integer track number. */
  private static iaTracklist(tracks: Track[]): number[] {
    return tracks
      .filter(tr => Number.isInteger(tr.track))
      .map(tr => Number(tr.track) - 1);
  }

  updateToSelectedChannel(): void {
    if (this.selectedChannel === 'youtube') {
      const youtubeTracks = this.album!.youtubeTracks || [];
      if (youtubeTracks.length) {
        this.playerApi?.headless(
          IAMusicExternalChannelsPlayer.iaTracklist(youtubeTracks),
          (iaTrackNumSelected: number) =>
            this.onTracklistClickCallback(iaTrackNumSelected),
        );
      }
    } else if (this.selectedChannel === 'spotify') {
      const spotifyTracks = this.album?.spotifyTracks || [];
      if (spotifyTracks.length) {
        this.playerApi?.headless(
          IAMusicExternalChannelsPlayer.iaTracklist(spotifyTracks),
          (iaTrackNumSelected: number) =>
            this.onTracklistClickCallback(iaTrackNumSelected),
        );
      }
    } else {
      this.playerApi?.headless();
    }
  }

  override render(): TemplateResult {
    const isValidExteralChannel =
      this.selectedChannel === 'youtube' || this.selectedChannel === 'spotify';
    if (!isValidExteralChannel) {
      return nothing as unknown as TemplateResult;
    }

    if (this.selectedChannel === 'spotify') {
      const trackFound = this.album?.spotifyTracks.find(
        tr => tr?.track === this.selectedTrack?.track,
      );
      if (trackFound) {
        return html`
          <ia-music-spotify-player
            .iaUrn=${trackFound?.spotifyId}
          ></ia-music-spotify-player>
        `;
      }
    } else if (this.selectedChannel === 'youtube') {
      const trackFound = this.album?.youtubeTracks.find(
        tr => tr.track === this.selectedTrack?.track,
      );
      if (trackFound) {
        return html`
          <ia-music-youtube-player
            .iaUrn=${trackFound.youtubeId}
          ></ia-music-youtube-player>
        `;
      }
    }

    return nothing as unknown as TemplateResult;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-music-external-channels-player': IAMusicExternalChannelsPlayer;
  }
}
