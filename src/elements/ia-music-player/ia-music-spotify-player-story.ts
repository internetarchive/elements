import { html, LitElement } from 'lit';
import { state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';

import '@demo/story-template';
import './ia-music-spotify-player';

/** From KM2010-09-10, an archive.org item with a Spotify artist urn. */
const ITEM_URN = 'urn:spotify:artist:4N1Sigw37UfElIUUR981QS';

@customElement('ia-music-spotify-player-story')
@localized()
export class IAMusicSpotifyPlayerStory extends LitElement {
  @state() private iaUrn = ITEM_URN;

  render() {
    return html`
      <story-template
        elementTag="ia-music-spotify-player"
        elementClassName="IAMusicSpotifyPlayer"
        importPath="ia-music-player/ia-music-spotify-player"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <ia-music-spotify-player
            .iaUrn=${this.iaUrn}
          ></ia-music-spotify-player>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__urn">IA Spotify urn</label></td>
              <td>
                <input
                  type="text"
                  id="settings__urn"
                  size="42"
                  .value=${this.iaUrn}
                  @input=${(e: Event) => {
                    this.iaUrn = (e.target as HTMLInputElement).value;
                  }}
                />
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Embeds the Spotify player for an item's
            <code>external-identifier</code> urn, like
            <code>urn:spotify:track:...</code> or
            <code>urn:spotify:album:...</code>. Anything that isn't a Spotify
            urn shows an error message.
          </p>
        </div>
      </story-template>
    `;
  }

  private get exampleUsage(): string {
    return `<ia-music-spotify-player
  iaUrn="${this.iaUrn}"
></ia-music-spotify-player>`;
  }
}
