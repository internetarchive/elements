import { html, LitElement, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';

import '@demo/story-template';
import './ia-music-external-channels-player';
import type { ExternalPlayerApi } from './ia-music-external-channels-player';
import { Album } from './models/album';
import type { channelTypes } from './channels';

/** Real archive.org items. One has a Spotify urn, the other a YouTube urn. */
const ITEMS: { label: string; id: string; channel: channelTypes }[] = [
  {
    label: 'Kenny Mehler, Live at Indian Ledge Park (Spotify)',
    id: 'KM2010-09-10',
    channel: 'spotify' as channelTypes,
  },
  {
    label: 'Swing Man, Jack McVea (YouTube)',
    id: '78_swing-man_jack-mcvea-and-his-orchestra-sammy-yates-yates-woode_gbia0043740a',
    channel: 'youtube' as channelTypes,
  },
];

@customElement('ia-music-external-channels-player-story')
@localized()
export class IAMusicExternalChannelsPlayerStory extends LitElement {
  @state() private itemIndex = 0;

  @state() private channel: channelTypes | '' = '';

  @state() private album?: Album;

  @state() private loadError = '';

  /** Zero-based IA track numbers the element asked to list. */
  @state() private tracklist: number[] = [];

  private onTrackSelected?: (trackNum: number) => void;

  private playerApi: ExternalPlayerApi = {
    headless: (tracks, onTrackSelected) => {
      this.tracklist = tracks ?? [];
      this.onTrackSelected = onTrackSelected;
    },
  };

  connectedCallback(): void {
    super.connectedCallback();
    this.loadItem();
  }

  private async loadItem(): Promise<void> {
    const { id, channel } = ITEMS[this.itemIndex];
    this.album = undefined;
    this.tracklist = [];
    this.channel = '';
    this.loadError = '';
    try {
      const [metadata, playlist] = await Promise.all([
        fetch(`https://archive.org/metadata/${id}`).then(r => r.json()),
        fetch(`https://archive.org/embed/${id}?output=json`).then(r =>
          r.json(),
        ),
      ]);
      this.album = new Album(metadata, playlist);
      this.channel = channel;
    } catch (e) {
      this.loadError = `Couldn't load ${id}`;
    }
  }

  render() {
    return html`
      <story-template
        elementTag="ia-music-external-channels-player"
        elementClassName="IAMusicExternalChannelsPlayer"
        importPath="ia-music-player/ia-music-external-channels-player"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          ${this.loadError ? html`<p>${this.loadError}</p>` : nothing}
          <ia-music-external-channels-player
            .album=${this.album}
            .playerApi=${this.playerApi}
            selectedChannel=${this.channel}
          ></ia-music-external-channels-player>
          <p>Tracks listed through <code>playerApi.headless</code>:</p>
          <ul>
            ${this.tracklist.map(
              n => html`
                <li>
                  <button @click=${() => this.onTrackSelected?.(n)}>
                    Track ${n + 1}
                  </button>
                </li>
              `,
            )}
          </ul>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__item">Item</label></td>
              <td>
                <select
                  id="settings__item"
                  @change=${(e: Event) => {
                    this.itemIndex = Number(
                      (e.target as HTMLSelectElement).value,
                    );
                    this.loadItem();
                  }}
                >
                  ${ITEMS.map(
                    (item, i) =>
                      html`<option value=${i}>${item.label}</option>`,
                  )}
                </select>
              </td>
            </tr>
            <tr>
              <td><label for="settings__channel">Channel</label></td>
              <td>
                <select
                  id="settings__channel"
                  .value=${this.channel}
                  @change=${(e: Event) => {
                    this.channel = (e.target as HTMLSelectElement)
                      .value as channelTypes;
                  }}
                >
                  <option value="">none</option>
                  <option value="spotify">spotify</option>
                  <option value="youtube">youtube</option>
                </select>
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Shows the Spotify or YouTube player for the selected channel and the
            album's tracks. Give it an <code>Album</code> built from an item's
            metadata and playlist, plus a <code>playerApi</code> with a
            <code>headless(tracklist, onTrackSelected)</code> method that lists
            the tracks. It fires <code>externalChannelsPlayerLoaded</code> when
            the album is set and <code>externalChannelsSelectedTrack</code> when
            a track is picked.
          </p>
        </div>
      </story-template>
    `;
  }

  private get exampleUsage(): string {
    return `<ia-music-external-channels-player
  selectedChannel="spotify"
  .album=\${this.album}
  .playerApi=\${this.playerApi}
></ia-music-external-channels-player>`;
  }
}
