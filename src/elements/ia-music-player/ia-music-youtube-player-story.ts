import { html, LitElement } from 'lit';
import { state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';

import '@demo/story-template';
import './ia-music-youtube-player';

/** From the "Swing Man" 78 rpm item in the George Blood collection. */
const ITEM_URN = 'urn:youtube:IOO2dx0_cjk';

@customElement('ia-music-youtube-player-story')
@localized()
export class IAMusicYouTubePlayerStory extends LitElement {
  @state() private iaUrn = ITEM_URN;

  render() {
    return html`
      <story-template
        elementTag="ia-music-youtube-player"
        elementClassName="IAMusicYouTubePlayer"
        importPath="ia-music-player/ia-music-youtube-player"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <ia-music-youtube-player
            .iaUrn=${this.iaUrn}
          ></ia-music-youtube-player>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__urn">IA YouTube urn</label></td>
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
            Embeds the YouTube player for an item's
            <code>external-identifier</code> urn, like
            <code>urn:youtube:IOO2dx0_cjk</code>. The video starts playing when
            it loads. Anything that isn't a YouTube urn renders nothing.
          </p>
        </div>
      </story-template>
    `;
  }

  private get exampleUsage(): string {
    return `<ia-music-youtube-player
  iaUrn="${this.iaUrn}"
></ia-music-youtube-player>`;
  }
}
