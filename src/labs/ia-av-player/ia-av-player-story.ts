import { css, html, LitElement, nothing, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import type { PropInputSettings } from '@demo/story-components/story-prop-settings';
import type { StyleInputSettings } from '@demo/story-components/story-styles-settings';
import type { IAAVPlayer } from './ia-av-player';
import type {
  AVExternalSelectDetail,
  AVListTrack,
  AVTrack,
  AVTrackDetail,
} from './models';

import './ia-av-player';
import '@demo/story-template';

import {
  fakeCastAdapter,
  pretendDeviceNearby,
} from './ia-av-player-story-cast';
import {
  EXTERNAL_ITEM,
  EXTERNAL_LIST,
  RELATED_VIDEOS,
  storyLink,
  STORY_ITEMS,
  STORY_START,
  type DemoItem,
} from './ia-av-player-story-items';
import { thumbnailsFromFiles } from './thumbnails';

/** The item's tracks with their thumbnails, found in its file list */
async function tracksWithThumbnails(item: DemoItem): Promise<AVTrack[]> {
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

const propInputSettings: PropInputSettings<IAAVPlayer>[] = [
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
    label: 'Shuffle',
    propertyName: 'shuffle',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'Repeat',
    propertyName: 'repeat',
    defaultValue: 'off',
    inputType: 'radio',
    radioOptions: ['off', 'all', 'one'],
  },
  {
    label: 'No shuffle button',
    propertyName: 'noShuffle',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'No repeat button',
    propertyName: 'noRepeat',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'No sleep timer',
    propertyName: 'noSleepTimer',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'No loop',
    propertyName: 'noLoop',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'Do not remember places',
    propertyName: 'noResume',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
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

const RESUME_NOTE = html`<p>
  With an <code>itemId</code>, each track's place is kept in this browser for 30
  days. On the next visit the player opens as usual, and pressing Play returns
  to the track and place left, unless a track was picked first or the link says
  where to start. The settings menu turns that off or clears it.
</p>`;

@customElement('ia-av-player-story')
export class IAAVPlayerStory extends LitElement {
  @state() private item = STORY_START.item;

  @state() private width = START_WIDTH;

  /** Whether the external switch is on */
  @state() private external = false;

  /** The last external row chosen */
  @state() private picked?: AVListTrack;

  /** Items whose thumbnails have been looked up, by key */
  @state() private previewed: Record<string, AVTrack[]> = {};

  private readonly lookedUp = new Set<string>();

  /** Takes the pretend device away again, while the switch is on */
  @state() private removeFakeDevice?: () => void;

  private readonly fakeAdapter = fakeCastAdapter(url => this.lengthOf(url));

  private lengthOf(url: string): number | undefined {
    return this.item.tracks.find(track =>
      track.sources.some(
        source => new URL(source.url, location.href).href === url,
      ),
    )?.duration;
  }

  private toggleFakeDevice(): void {
    if (this.removeFakeDevice) {
      this.removeFakeDevice();
      this.removeFakeDevice = undefined;
    } else {
      this.removeFakeDevice = pretendDeviceNearby();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.removeFakeDevice) this.toggleFakeDevice();
  }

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
  private handleTrackChange(e: CustomEvent<AVTrackDetail>): void {
    const player = e.target as IAAVPlayer;
    player.shareUrl = storyLink(this.item.key, e.detail.track.id);
  }

  private get externalShown(): boolean {
    return this.external && this.item.key === EXTERNAL_ITEM;
  }

  private handleExternalSelect(e: CustomEvent<AVExternalSelectDetail>): void {
    this.picked = e.detail.track;
  }

  /** Where a host would put its Spotify or YouTube embed */
  private get embedTemplate() {
    return html`<div slot="external" class="embed">
      <span>A stand-in for an embed</span>
      <strong>${this.picked?.title ?? 'Nothing picked'}</strong>
    </div>`;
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

  private get playerTemplate() {
    const linked = this.item === STORY_START.item;
    return html`<ia-av-player
      style="width: ${this.width}px"
      .itemId=${this.item.key}
      .initialTrackId=${linked ? STORY_START.trackId : undefined}
      .startTime=${linked ? STORY_START.seconds : 0}
      .mediaType=${this.item.mediaType ?? 'audio'}
      .tracks=${this.previewed[this.item.key] ?? this.item.tracks}
      .albumTitle=${this.item.albumTitle}
      .artist=${this.item.artist}
      .artwork=${this.item.artwork}
      .transcriptLabel=${this.item.transcriptLabel}
      .externalTracks=${this.externalShown ? EXTERNAL_LIST : null}
      .externalTrackId=${this.picked?.id}
      .castAdapter=${this.removeFakeDevice ? this.fakeAdapter : undefined}
      @trackchange=${this.handleTrackChange}
      @externaltrackselect=${this.handleExternalSelect}
    >
      ${this.embedTemplate} ${this.endScreenTemplate}
    </ia-av-player>`;
  }

  render() {
    return html`
      <story-template
        elementTag="ia-av-player"
        elementClassName="IAAVPlayer"
        labs
        .propInputData=${{ settings: propInputSettings }}
        .styleInputData=${{ settings: styleInputSettings }}
        .defaultUsageProps=${'.tracks=${[{ id: "1", title: "Track", sources: [{ url: "/track.mp3", mimetype: "audio/mpeg" }] }]}'}
      >
        <div slot="demo" class="stage">${this.playerTemplate}</div>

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
          ${this.item.key === EXTERNAL_ITEM
            ? html`<button
                aria-pressed=${this.external}
                @click=${() => (this.external = !this.external)}
              >
                External
              </button>`
            : nothing}
          ${this.item.mediaType === 'video'
            ? html`<button @click=${this.jumpNearEnd}>
                Jump near the end
              </button>`
            : nothing}
          <button
            aria-pressed=${!!this.removeFakeDevice}
            @click=${this.toggleFakeDevice}
          >
            Fake cast device
          </button>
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
          ${RESUME_NOTE}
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
            The system's media controls show each track's <code>artist</code>,
            <code>album</code> and <code>artwork</code>, else the player's
            <code>artist</code>, <code>albumTitle</code> and
            <code>artwork</code> or <code>artworkUrl</code>. A track's
            <code>posterUrl</code> comes before the player's pictures.
          </p>
          <p>
            The sleep timer is in the settings menu. It counts what has played,
            so pausing and seeking don't use it up, and end of track stops there
            even with repeat on.
            <code>setSleepTimer()</code> sets it from the page.
          </p>
          <p>
            To loop a section, mark its start and end in the settings menu or
            with the A and B keys, and clear it with X.
            <code>setLoop()</code> sets it from the page.
          </p>
          <p>
            While <code>externalTracks</code> is set, the player stays paused,
            shows the <code>external</code> slot in place of its controls, and
            lists those tracks. A row only fires
            <code>externaltrackselect</code>; the highlight follows
            <code>externalTrackId</code>. The album has a switch for it.
          </p>
          <p>
            The cast button shows when there's a device: AirPlay in Safari,
            otherwise the browser's Remote Playback, or the host's
            <code>castAdapter</code> where one is set. The player loads no cast
            script. "Fake cast device" tries the adapter without a device.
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

      .embed {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        height: 80px;
        border: 1px solid #999;
        color: #fff;
        font-family: Arial, sans-serif;
        font-size: 13px;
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
