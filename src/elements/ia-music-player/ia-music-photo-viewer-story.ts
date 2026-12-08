import type { CSSResultGroup } from 'lit';
import { css, html, LitElement } from 'lit';
import { state } from 'lit/decorators.js';
import { localized } from '@lit/localize';
import { customElement } from '@src/utils/custom-element';

import '@demo/story-template';
import './ia-music-photo-viewer';
import './ia-music-image-placeholder';

@customElement('ia-music-photo-viewer-story')
@localized()
export class IAMusicPhotoViewerStory extends LitElement {
  @state() private identifier = 'my-album-identifier';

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

  static get styles(): CSSResultGroup {
    return css`
      .demo-box {
        width: 300px;
        height: 300px;
      }
    `;
  }
}
