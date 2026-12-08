import type { CSSResultGroup } from 'lit';
import { css, html, LitElement, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';

/* BookReader expects jQuery as a global. */
import '@internetarchive/bookreader/BookReader/jquery-3.js';
import '@internetarchive/bookreader';
import '@demo/story-template';
import './ia-music-photo-viewer';
import type { BookManifest, BookReaderConstructor } from './interfaces-types';
import { generateBookReaderManifest } from './bookreader-utils';

/** Importing BookReader registers its class on `window.BookReader`. */
const BookReaderClass = (
  window as unknown as { BookReader: BookReaderConstructor }
).BookReader;

/** An item with cover art and photos, from the Grateful Dead collection. */
const ITEM_ID = 'gd73-06-10.sbd.hollister.174.sbeok.shnf';
const ITEM_IMAGES = [
  'RFKJune73extras/Covers/GD6-10-73FrontCowboys.jpg',
  'RFKJune73extras/Covers/GD6-10-73BackCowboys.jpg',
  'RFKJune73extras/Covers/GD6-10-73fronttyedie.jpg',
  'RFKJune73extras/Covers/GD6-10-73backtyedie.jpg',
];

@customElement('ia-music-photo-viewer-story')
@localized()
export class IAMusicPhotoViewerStory extends LitElement {
  @state() private identifier = 'my-album-identifier';

  @state() private manifest?: BookManifest;

  @state() private loadError = '';

  connectedCallback(): void {
    super.connectedCallback();
    this.loadManifest();
  }

  private async loadManifest(): Promise<void> {
    try {
      this.manifest = (await generateBookReaderManifest({
        images: ITEM_IMAGES,
        itemIdentifier: ITEM_ID,
        itemTitle: ITEM_ID,
      })) as BookManifest;
    } catch (e) {
      this.loadError = `Couldn't load the photos for ${ITEM_ID}`;
    }
  }

  render() {
    return html`
      <story-template
        elementTag="ia-music-photo-viewer"
        elementClassName="IAMusicPhotoViewer"
        importPath="ia-music-player/ia-music-photo-viewer"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <p>
            Photos from <code>${ITEM_ID}</code>. Click the cover to open them in
            BookReader.
          </p>
          ${this.loadError ? html`<p>${this.loadError}</p>` : nothing}
          <div class="demo-box">
            <ia-music-photo-viewer
              .itemIdentifier=${ITEM_ID}
              .linerNotesManifest=${this.manifest}
              .bookReaderConstructor=${BookReaderClass}
            ></ia-music-photo-viewer>
          </div>
          <p>
            No cover image. The placeholder's gradient is picked from the item
            identifier.
          </p>
          <div class="demo-box">
            <ia-music-photo-viewer
              noimageavailable
              .itemIdentifier=${this.identifier}
            ></ia-music-photo-viewer>
          </div>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__identifier">Item identifier</label></td>
              <td>
                <input
                  type="text"
                  id="settings__identifier"
                  .value=${this.identifier}
                  @input=${(e: Event) => {
                    this.identifier = (e.target as HTMLInputElement).value;
                  }}
                />
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Shows an album's cover image, and opens the liner notes in
            BookReader when it has them. Pass the BookReader manifest in
            <code>linerNotesManifest</code> (see
            <code>generateBookReaderManifest</code> in
            <code>ia-music-player/bookreader-utils</code>). Also pass the
            BookReader class in <code>bookReaderConstructor</code>. The element
            doesn't look it up on <code>window</code>, and it throws if it's
            missing.
          </p>
        </div>
      </story-template>
    `;
  }

  private get exampleUsage(): string {
    return `<ia-music-photo-viewer
  .itemIdentifier=\${this.identifier}
  .linerNotesManifest=\${this.manifest}
  .bookReaderConstructor=\${window.BookReader}
></ia-music-photo-viewer>`;
  }

  static get styles(): CSSResultGroup {
    return css`
      .demo-box {
        width: 300px;
        height: 300px;
      }
    `;
  }
}
