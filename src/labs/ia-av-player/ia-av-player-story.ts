import { css, html, LitElement, nothing, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import type { PropInputSettings } from '@demo/story-components/story-prop-settings';
import type { StyleInputSettings } from '@demo/story-components/story-styles-settings';
import type { IAAvPlayer } from './ia-av-player';
import type { AvTrack, AvTrackDetail } from './models';

import './ia-av-player';
import '@demo/story-template';

import {
  RELATED_VIDEOS,
  storyLink,
  STORY_ITEMS,
  STORY_START,
  type DemoItem,
} from './ia-av-player-story-items';
import { thumbnailsFromFiles } from './thumbnails';

/** The item's tracks with their thumbnails, found in its file list */
async function tracksWithThumbnails(item: DemoItem): Promise<AvTrack[]> {
  const identifier = item.thumbnailsFrom!;
  const response = await fetch(`https://archive.org/metadata/${identifier}`);
  const { files } = (await response.json()) as { files: { name: string }[] };
  const names = files.map(file => file.name);
  return item.tracks.map(track => ({
    ...track,
    thumbnails: thumbnailsFromFiles(identifier, names, track.id),
  }));
}

const WIDTHS = [1140, 780, 380];
const START_WIDTH = 780;
/** How far from the end "Jump near the end" lands, in seconds */
const NEAR_END_SECONDS = 5;

const propInputSettings: PropInputSettings<IAAvPlayer>[] = [
  {
    label: 'Back button seconds',
    propertyName: 'backSeconds',
    defaultValue: 10,
    inputType: 'number',
  },
  {
    label: 'Video controls hide delay (ms)',
    propertyName: 'controlsHideDelay',
    defaultValue: 2000,
    inputType: 'number',
  },
  {
    label: 'Muted',
    propertyName: 'muted',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
];

const styleInputSettings: StyleInputSettings[] = [
  {
    label: 'Pill color',
    cssVariable: '--ia-theme-av-player-pill-color',
    defaultValue: '#000000',
    inputType: 'color',
  },
  {
    label: 'Played color',
    cssVariable: '--ia-theme-av-player-played-color',
    defaultValue: '#aaaaaa',
    inputType: 'color',
  },
  {
    label: 'Buffered color',
    cssVariable: '--ia-theme-av-player-buffered-color',
    defaultValue: '#999999',
    inputType: 'color',
  },
  {
    label: 'Caption color',
    cssVariable: '--ia-theme-av-player-caption-color',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Caption background',
    cssVariable: '--ia-theme-av-player-caption-background',
    defaultValue: '#000000',
    inputType: 'color',
  },
  {
    label: 'Selected track color',
    cssVariable: '--ia-theme-av-player-selected-track-color',
    defaultValue: '#00a1dd',
    inputType: 'color',
  },
];

@customElement('ia-av-player-story')
export class IAAvPlayerStory extends LitElement {
  @state() private item = STORY_START.item;

  @state() private width = START_WIDTH;

  /** Items whose thumbnails have been looked up, by key */
  @state() private previewed: Record<string, AvTrack[]> = {};

  private readonly lookedUp = new Set<string>();

  willUpdate(): void {
    void this.loadThumbnails(this.item);
  }

  /** Without them, there are just no preview pictures */
  private async loadThumbnails(item: DemoItem): Promise<void> {
    if (!item.thumbnailsFrom || this.lookedUp.has(item.key)) return;
    this.lookedUp.add(item.key);
    try {
      const tracks = await tracksWithThumbnails(item);
      this.previewed = { ...this.previewed, [item.key]: tracks };
    } catch {
      // No previews for this item.
    }
  }

  /** Keeps the copied link pointing at what's loaded */
  private handleTrackChange(e: CustomEvent<AvTrackDetail>): void {
    const player = e.target as IAAvPlayer;
    player.shareUrl = storyLink(this.item.key, e.detail.track.id);
  }

  /** Plays out the last track, where the end screen comes up */
  private jumpNearEnd(): void {
    const player = this.shadowRoot!.querySelector('ia-av-player')!;
    const last = player.tracks[player.tracks.length - 1];
    player.selectTrack(last.id);
    player.seekTo(Math.max((last.duration ?? 0) - NEAR_END_SECONDS, 0));
    player.play();
  }

  /** Lazy, so no picture loads until the end screen shows */
  private get endScreenTemplate() {
    return html`<div slot="endscreen" class="related">
      ${RELATED_VIDEOS.map(
        ([identifier, title]) =>
          html`<a href="https://archive.org/details/${identifier}">
            <img
              src="https://archive.org/services/img/${identifier}"
              alt=""
              loading="lazy"
            />
            <span>${title}</span>
          </a>`,
      )}
    </div>`;
  }

  render() {
    const linked = this.item === STORY_START.item;
    return html`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAvPlayer"
        labs
        .propInputData=${{ settings: propInputSettings }}
        .styleInputData=${{ settings: styleInputSettings }}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">
          <ia-av-player
            style="width: ${this.width}px"
            .initialTrackId=${linked ? STORY_START.trackId : undefined}
            .startTime=${linked ? STORY_START.seconds : 0}
            .mediaType=${this.item.mediaType ?? 'audio'}
            .tracks=${this.previewed[this.item.key] ?? this.item.tracks}
            .albumTitle=${this.item.albumTitle}
            .transcriptLabel=${this.item.transcriptLabel}
            @trackchange=${this.handleTrackChange}
          >
            ${this.endScreenTemplate}
          </ia-av-player>
        </div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${STORY_ITEMS.map(
            item =>
              html`<button
                aria-pressed=${item === this.item}
                @click=${() => (this.item = item)}
              >
                ${item.name}
              </button>`,
          )}
          ${this.item.mediaType === 'video'
            ? html`<button @click=${this.jumpNearEnd}>
                Jump near the end
              </button>`
            : nothing}
          <span>Width</span>
          ${WIDTHS.map(
            width =>
              html`<button
                aria-pressed=${width === this.width}
                @click=${() => (this.width = width)}
              >
                ${width}px
              </button>`,
          )}
        </div>

        <div slot="usage-notes">
          <p>
            An audio or video player with a playlist. No media is downloaded
            until Play is pressed, only waveform images, posters and captions
            that are on by default. This page also reads a video item's file
            list, to find its thumbnails. Give each track its sources best
            first. The player takes the first one the browser says it can play,
            and moves to the next if it fails.
          </p>
          <p>
            Keys, while the controls have focus: Space or Enter plays and
            pauses, Left and Right seek, Up and Down change the volume, M mutes,
            and 0 to 9 jump through the track. F makes a video full screen and C
            turns its captions on and off. Right-click the controls to copy a
            link or list the keys.
          </p>
          <p>
            A track with a <code>transcriptUrl</code> gets a button that opens
            its lines, loaded the first time. Picking a line goes to it. With
            the keyboard, Up, Down, Home and End move between lines, Enter picks
            one and Escape closes the panel.
          </p>
          <p>
            A video's <code>endscreen</code> slot shows once its playlist has
            ended, or from its button, which pauses. The tiles here are the
            page's own.
          </p>
          <p>
            This page reads <code>?item=</code>, <code>track=</code> and
            <code>start=</code> from the address, so a copied link reopens the
            same place.
          </p>
        </div>
      </story-template>
    `;
  }

  static get styles(): CSSResultGroup {
    return css`
      .stage {
        max-width: 100%;
        min-height: 465px;
        padding: 10px 0;
        background: linear-gradient(#3d3c32, #000);
        overflow-x: auto;
      }

      ia-av-player {
        max-width: 100%;
        margin: 0 auto;
      }

      .related {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        padding: 10px;
      }

      .related a {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 0;
        color: inherit;
        font-size: 12px;
        text-align: center;
      }

      .related img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: contain;
      }

      /* On a phone the player gets the screen's width, less 5px each side. */
      @media (max-width: 640px) {
        .stage {
          max-width: none;
          margin-inline: calc(50% - 50vw);
          padding-inline: 5px;
        }
      }

      .choices {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
      }

      button[aria-pressed='true'] {
        font-weight: bold;
      }
    `;
  }
}
