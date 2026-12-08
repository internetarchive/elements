import type { CSSResultGroup } from 'lit';
import { css, html, LitElement } from 'lit';
import { state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';
import type { StyleInputSettings } from '@demo/story-components/story-styles-settings';

import type { channelTypes } from './channels';

import '@demo/story-template';
import './ia-music-channel-selector';

const styleInputSettings: StyleInputSettings[] = [
  {
    label: 'Dropdown text color',
    cssVariable: '--channel-selector-dropdown-text-color',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Hover background (radio style only)',
    cssVariable: '--channel-selector-hover-bg-color',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
];

type ChannelFlag = 'youtube' | 'spotify' | 'beta' | 'webamp' | 'samples';

const FLAGS: { prop: ChannelFlag; label: string }[] = [
  { prop: 'youtube', label: 'YouTube' },
  { prop: 'spotify', label: 'Spotify' },
  { prop: 'beta', label: 'Beta player' },
  { prop: 'webamp', label: 'Webamp' },
  { prop: 'samples', label: 'Samples only' },
];

@customElement('ia-music-channel-selector-story')
@localized()
export class IAMusicChannelSelectorStory extends LitElement {
  @state() private displayStyle: 'dropdown' | 'radio' = 'radio';

  @state() private youtube = true;

  @state() private spotify = true;

  @state() private beta = false;

  @state() private webamp = true;

  @state() private samples = false;

  @state() private lastChannel = '(none yet)';

  render() {
    return html`
      <story-template
        elementTag="ia-music-channel-selector"
        elementClassName="IAMusicChannelSelector"
        importPath="ia-music-player/ia-music-channel-selector"
        .customExampleUsage=${this.exampleUsage}
        .styleInputData=${{ settings: styleInputSettings }}
      >
        <div slot="demo">
          <div class="demo-box">
            <ia-music-channel-selector
              displayStyle=${this.displayStyle}
              ?youtube=${this.youtube}
              ?spotify=${this.spotify}
              ?beta=${this.beta}
              ?webamp=${this.webamp}
              ?samples=${this.samples}
              @channelChange=${this.handleChannelChange}
            ></ia-music-channel-selector>
          </div>
          <p>Last channel: <strong>${this.lastChannel}</strong></p>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__display">Display style</label></td>
              <td>
                <select
                  id="settings__display"
                  @change=${(e: Event) => {
                    this.displayStyle = (e.target as HTMLSelectElement)
                      .value as 'dropdown' | 'radio';
                  }}
                >
                  <option value="radio" selected>radio</option>
                  <option value="dropdown">dropdown</option>
                </select>
              </td>
            </tr>
            ${FLAGS.map(
              ({ prop, label }) => html`
                <tr>
                  <td><label for="settings__${prop}">${label}</label></td>
                  <td>
                    <input
                      type="checkbox"
                      id="settings__${prop}"
                      .checked=${this[prop]}
                      @change=${(e: Event) => {
                        this[prop] = (e.target as HTMLInputElement).checked;
                      }}
                    />
                  </td>
                </tr>
              `,
            )}
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Lets the listener pick where to play an item from. Each channel is
            switched on with a boolean attribute. The element fires
            <code>postInit</code> once when it first renders and
            <code>channelChange</code> whenever the selection changes, both with
            the channel in <code>detail.channel</code>.
          </p>
        </div>
      </story-template>
    `;
  }

  private get exampleUsage(): string {
    return `<ia-music-channel-selector
  displayStyle="radio"
  youtube
  spotify
  @channelChange=\${this.handleChannelChange}
></ia-music-channel-selector>`;
  }

  private handleChannelChange(e: CustomEvent<{ channel: channelTypes }>) {
    this.lastChannel = e.detail.channel;
  }

  static get styles(): CSSResultGroup {
    return css`
      .demo-box {
        padding: 10px;
        background: #2c2c2c;
        border-radius: 4px;
      }
    `;
  }
}
