import { css, html, LitElement, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import { downloadUrl } from '@src/utils/download-url/download-url';

import type { PropInputSettings } from '@demo/story-components/story-prop-settings';
import type { StyleInputSettings } from '@demo/story-components/story-styles-settings';
import type { IAAvPlayer } from './ia-av-player';
import type { AvTrack } from './models';

import './ia-av-player';
import '@demo/story-template';

import arrowMp3 from '@src/elements/ia-audio-element/assets/arrow.mp3';
import arrowOgg from '@src/elements/ia-audio-element/assets/arrow.ogg';
import springMp3 from '@src/elements/ia-audio-element/assets/spring.mp3';
import springOgg from '@src/elements/ia-audio-element/assets/spring.ogg';

/** A file in a public item, as an MP3 with an Ogg behind it */
const sources = (identifier: string, mp3: string, ogg: string) => [
  { url: downloadUrl(identifier, mp3), mimetype: 'audio/mpeg' },
  { url: downloadUrl(identifier, ogg), mimetype: 'audio/ogg' },
];

const ART_OF_WAR: [file: string, title: string, seconds: number][] = [
  ['01-02', '1 Laying Plans - 2 Waging War', 506],
  ['03-04', '3 Attack By Stratagem - 4 Tactical Dispositions', 465],
  ['05-06', '5 Energy - 6 Weak Points and Strong', 636],
  ['07-08', '7 Maneuvering - 8 Variation in Tactics', 530],
  ['09-10', '9 The Army on the March - 10 Terrain', 882],
  ['11', '11 The Nine Situations', 776],
  ['12-13', '12 The Attack By Fire - 13 The Use of Spies', 539],
];

/** A made-up waveform: black, with the audio's shape cut out of it */
const generatedWaveform = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="60" viewBox="0 0 800 60" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H800V60H0Z${Array.from(
    { length: 200 },
    (_, i) => {
      const h = 4 + Math.abs(Math.sin(i / 3) * 24 + Math.sin(i / 11) * 24);
      return `M${i * 4} ${30 - h / 2}h3v${h}h-3Z`;
    },
  ).join('')}"/></svg>`,
)}`;

interface DemoItem {
  name: string;
  albumTitle: string;
  tracks: AvTrack[];
}

const ITEMS: DemoItem[] = [
  {
    name: 'Album',
    albumTitle: 'The Art of War',
    tracks: ART_OF_WAR.map(([number, title, duration]) => {
      const file = `art_of_war_${number}_sun_tzu`;
      const identifier = 'art_of_war_librivox';
      return {
        id: file,
        title,
        duration,
        sources: sources(identifier, `${file}_64kb.mp3`, `${file}.ogg`),
        waveformUrl: downloadUrl(identifier, `${file}.png`),
      };
    }),
  },
  {
    name: 'Single track',
    albumTitle: 'I Have a Dream',
    tracks: [
      {
        id: 'MLKDream',
        title: 'I Have a Dream',
        duration: 987,
        sources: sources('MLKDream', 'MLKDream.mp3', 'MLKDream.ogg'),
        waveformUrl: downloadUrl('MLKDream', 'MLKDream.png'),
      },
    ],
  },
  {
    name: 'Two formats',
    albumTitle: 'Democracy Now! November 25, 1997',
    tracks: (['mp3', 'ogg'] as const).map(format => ({
      id: format,
      title: `Democracy Now! (${format.toUpperCase()} only)`,
      duration: 3525,
      sources: [
        {
          url: downloadUrl('dn1997-1125', `dn1997-1125.${format}`),
          mimetype: format === 'mp3' ? 'audio/mpeg' : 'audio/ogg',
        },
      ],
      waveformUrl: downloadUrl('dn1997-1125', 'dn1997-1125.png'),
    })),
  },
  {
    name: 'Offline',
    albumTitle: 'Bundled clips',
    tracks: [
      {
        id: 'arrow',
        title: 'Arrow',
        sources: [
          { url: arrowMp3, mimetype: 'audio/mpeg' },
          { url: arrowOgg, mimetype: 'audio/ogg' },
        ],
        waveformUrl: generatedWaveform,
      },
      {
        id: 'spring',
        title: 'Spring',
        sources: [
          { url: springMp3, mimetype: 'audio/mpeg' },
          { url: springOgg, mimetype: 'audio/ogg' },
        ],
        waveformUrl: generatedWaveform,
      },
      {
        id: 'broken',
        title: 'A broken file',
        sources: [
          { url: 'data:audio/mpeg;base64,AAAA', mimetype: 'audio/mpeg' },
        ],
      },
    ],
  },
];

const WIDTHS = [780, 380];

const propInputSettings: PropInputSettings<IAAvPlayer>[] = [
  {
    label: 'Back button seconds',
    propertyName: 'backSeconds',
    defaultValue: 10,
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
    label: 'Selected track color',
    cssVariable: '--ia-theme-av-player-selected-track-color',
    defaultValue: '#00a1dd',
    inputType: 'color',
  },
];

@customElement('ia-av-player-story')
export class IAAvPlayerStory extends LitElement {
  /* The bundled clips, so nothing is downloaded until an item is picked. */
  @state() private item = ITEMS[ITEMS.length - 1];

  @state() private width = WIDTHS[0];

  render() {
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
            .tracks=${this.item.tracks}
            .albumTitle=${this.item.albumTitle}
          ></ia-av-player>
        </div>

        <div slot="demo" class="choices">
          <span>Item</span>
          ${ITEMS.map(
            item =>
              html`<button
                aria-pressed=${item === this.item}
                @click=${() => (this.item = item)}
              >
                ${item.name}
              </button>`,
          )}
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
            An audio player with a playlist. Nothing is downloaded until Play is
            pressed, apart from waveform images. Give each track its sources
            best first. The player takes the first one the browser says it can
            play, and moves to the next if it fails.
          </p>
          <p>
            Keys, while the controls have focus: Space or Enter plays and
            pauses, Left and Right seek, Up and Down change the volume, M mutes,
            and 0 to 9 jump through the track.
          </p>
        </div>
      </story-template>
    `;
  }

  static get styles(): CSSResultGroup {
    return css`
      .stage {
        max-width: 100%;
        min-height: 430px;
        padding: 10px 0;
        background: linear-gradient(#3d3c32, #000);
        overflow-x: auto;
      }

      ia-av-player {
        max-width: 100%;
        margin: 0 auto;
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
