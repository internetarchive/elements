import { html, LitElement, nothing } from 'lit';
import { query, state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';

/* BookReader reads jQuery from the global scope, so load it first. */
import '@internetarchive/bookreader/BookReader/jquery-3.js';
import { BookReader } from '@internetarchive/bookreader';
import '@internetarchive/bookreader/BookReader/BookReader.css';
import '@demo/story-template';
import './ia-music-photo-viewer';
import type { IAMusicPhotoViewer } from './ia-music-photo-viewer';
import type { BookManifest } from './interfaces-types';
import { generateBookReaderManifest } from './bookreader-utils';

/** An item with cover art and photos, from the Grateful Dead collection. */
const ITEM_ID = 'gd73-06-10.sbd.hollister.174.sbeok.shnf';
const ITEM_IMAGES = [
  'RFKJune73extras/Covers/GD6-10-73FrontCowboys.jpg',
  'RFKJune73extras/Covers/GD6-10-73BackCowboys.jpg',
  'RFKJune73extras/Covers/GD6-10-73fronttyedie.jpg',
  'RFKJune73extras/Covers/GD6-10-73backtyedie.jpg',
];

/**
 * BookReader adds a modal-manager to the page that stays after the story
 * goes. It paints while closed on this demo page, so it stays hidden until it
 * opens. The rule lives in the document head so it outlasts the story.
 */
const pageStyle = document.createElement('style');
pageStyle.textContent = `modal-manager[mode='closed'] { display: none; }`;
document.head.append(pageStyle);

@customElement('ia-music-photo-viewer-story')
@localized()
export class IAMusicPhotoViewerStory extends LitElement {
  @state() private identifier = 'my-album-identifier';

  @state() private manifest?: BookManifest;

  @state() private loadError = '';

  /**
   * BookReader finds its mount point with a document-level query, so the
   * story renders into the document instead of a shadow root.
   */
  protected createRenderRoot(): HTMLElement {
    return this;
  }

  @query('#liner-notes-viewer') private viewer!: IAMusicPhotoViewer;

  firstUpdated(): void {
    this.viewer.lightDomHook = this.viewer;
    /* BookReader only starts when the listener opens the photos. */
    this.viewer.addEventListener('click', () => {
      if (!this.manifest) this.loadManifest();
    });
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
      <style>
        ia-music-photo-viewer-story .demo-box {
          width: 480px;
          height: 480px;
        }
        ia-music-photo-viewer-story ia-music-photo-viewer .BookReader {
          height: 480px;
        }
      </style>
      <story-template
        elementTag="ia-music-photo-viewer"
        elementClassName="IAMusicPhotoViewer"
        importPath="ia-music-player/ia-music-photo-viewer"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <p>
            Photos from <code>${ITEM_ID}</code>. Click the cover to open the
            photos in BookReader.
          </p>
          ${this.loadError ? html`<p>${this.loadError}</p>` : nothing}
          <div class="demo-box">
            <ia-music-photo-viewer
              id="liner-notes-viewer"
              .itemIdentifier=${ITEM_ID}
              .linerNotesManifest=${this.manifest}
              .bookReaderConstructor=${BookReader}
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
  .bookReaderConstructor=\${BookReader}
></ia-music-photo-viewer>`;
  }
}
