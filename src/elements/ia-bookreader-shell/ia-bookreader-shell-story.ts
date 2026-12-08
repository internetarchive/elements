import { css, html, LitElement, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import '@demo/story-template';
import type { StyleInputData } from '@demo/story-components/story-styles-settings';
import './ia-bookreader-shell';
import type {
  BookReaderInterface,
  DownloadableType,
} from './bookreader-interface';

const DEMO_ITEM = {
  metadata: {
    identifier: 'isbn_9780590899352',
    title: 'Coat of Many Colors',
    creator: 'Dolly Parton',
  },
};

const DEMO_DOWNLOADS: DownloadableType[] = [
  ['pdf', '#pdf'],
  ['epub', '#epub'],
];

/**
 * Stands in for BookReader so the shell can be demoed without it. It does
 * what the shell reads: reports fullscreen, zooms and resizes.
 */
function createStubBookReader(
  getPages: () => HTMLElement | null,
): BookReaderInterface & {
  fullscreen: boolean;
  zoomLevel: number;
  filter: string;
} {
  const stub = {
    fullscreen: false,
    zoomLevel: 0,
    filter: '',
    options: { enableFSLogoShortcut: true } as BookReaderInterface['options'],
    refs: {
      get $br() {
        return [getPages() ?? undefined];
      },
      $brContainer: {
        css(_property: string, value: string) {
          stub.filter = value;
          const pages = getPages();
          if (pages) pages.style.filter = value;
        },
      },
    },
    resize() {},
    zoom(direction: number) {
      stub.zoomLevel += direction;
    },
    isFullscreen: () => stub.fullscreen,
    exitFullScreen() {
      stub.fullscreen = false;
      window.dispatchEvent(
        new CustomEvent('BookReader:fullscreenToggled', {
          detail: { props: stub },
        }),
      );
    },
  };
  return stub;
}

@customElement('ia-bookreader-shell-story')
export class IABookreaderShellStory extends LitElement {
  @state() private downloads = true;

  @state() private signedIn = false;

  private stub = createStubBookReader(() =>
    this.renderRoot.querySelector<HTMLElement>('#BookReader'),
  );

  /** Hands the shell its BookReader, as BookReader's own init would. */
  private loadBookReader(): void {
    window.dispatchEvent(
      new CustomEvent('BookReader:PostInit', {
        detail: { props: this.stub },
      }),
    );
  }

  private toggleFullscreen(): void {
    this.stub.fullscreen = !this.stub.fullscreen;
    window.dispatchEvent(
      new CustomEvent('BookReader:fullscreenToggled', {
        detail: { props: this.stub },
      }),
    );
  }

  private get styleInputData(): StyleInputData {
    return {
      settings: [
        {
          label: 'Reader height',
          cssVariable: '--br-height',
          defaultValue: 480,
          inputType: 'range',
          min: 300,
          max: 800,
          step: 10,
          unit: 'px',
        },
        {
          label: 'Background',
          cssVariable: '--primaryBGColor',
          defaultValue: '#000000',
          inputType: 'color',
        },
        {
          label: 'Side menu background',
          cssVariable: '--secondaryBGColor',
          defaultValue: '#222222',
          inputType: 'color',
        },
        {
          label: 'Active button background',
          cssVariable: '--tertiaryBGColor',
          defaultValue: '#333333',
          inputType: 'color',
        },
        {
          label: 'Text and icon color',
          cssVariable: '--primaryTextColor',
          defaultValue: '#ffffff',
          inputType: 'color',
        },
        {
          label: 'Primary button fill',
          cssVariable: '--primaryCTAFill',
          defaultValue: '#194880',
          inputType: 'color',
        },
        {
          label: 'Primary button border',
          cssVariable: '--primaryCTABorder',
          defaultValue: '#c5d1df',
          inputType: 'color',
        },
        {
          label: 'Menu edge color',
          cssVariable: '--secondaryCTABorder',
          defaultValue: '#999999',
          inputType: 'color',
        },
      ],
      revertable: true,
      showCssVariables: true,
    };
  }

  private get exampleUsage(): string {
    return `<ia-bookreader-shell
  baseHost="archive.org"
  .item=\${item}
  .analytics=\${analytics}
  .downloadableTypes=\${[['pdf', pdfUrl]]}
  ?signedIn=\${signedIn}
>
  <div slot="header">…your header…</div>
  <div slot="main"><div id="BookReader"></div></div>
</ia-bookreader-shell>

<!-- BookReader hands itself to the shell on BookReader:PostInit. -->`;
  }

  render() {
    return html`
      <story-template
        elementTag="ia-bookreader-shell"
        elementClassName="IABookreaderShell"
        .styleInputData=${this.styleInputData}
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <ia-bookreader-shell
            baseHost="archive.org"
            .item=${DEMO_ITEM}
            .downloadableTypes=${this.downloads ? DEMO_DOWNLOADS : []}
            ?signedIn=${this.signedIn}
          >
            <div slot="header" class="demo-header">Internet Archive</div>
            <div slot="main">
              <div id="BookReader" class="demo-pages">
                A stand-in for BookReader
              </div>
            </div>
          </ia-bookreader-shell>
        </div>

        <div slot="settings">
          <p>
            <button @click=${this.loadBookReader}>Load the reader</button>
            <button @click=${this.toggleFullscreen}>Toggle fullscreen</button>
          </p>
          <label>
            <input
              type="checkbox"
              .checked=${this.downloads}
              @change=${(e: Event) => {
                this.downloads = (e.target as HTMLInputElement).checked;
              }}
            />
            Downloads available
          </label>
          <label>
            <input
              type="checkbox"
              .checked=${this.signedIn}
              @change=${(e: Event) => {
                this.signedIn = (e.target as HTMLInputElement).checked;
              }}
            />
            Signed in
          </label>
        </div>

        <div slot="usage-notes">
          <p>
            Slot BookReader into <code>slot="main"</code>. When BookReader
            starts it dispatches <code>BookReader:PostInit</code> and the shell
            picks the instance up, or set it yourself with
            <code>.bookreader</code>. Menus show once the reader has loaded.
          </p>
          <p>
            The shell doesn't import BookReader and doesn't read page globals.
            Lending status, downloadable types and analytics come in as
            properties.
          </p>
        </div>
      </story-template>
    `;
  }

  static get styles(): CSSResultGroup {
    return css`
      .demo-header {
        padding: 0.5em 1em;
        background: #222;
        color: #fff;
      }

      .demo-pages {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100%;
        color: #fff;
        background: #444;
      }

      label {
        display: block;
      }
    `;
  }
}
