import { html, LitElement } from 'lit';
import { customElement } from '@src/utils/custom-element';

import '@demo/story-template';
import type { PropInputSettings } from '@demo/story-components/story-prop-settings';

import type { IaPdfTheater } from './ia-pdf-theater';
import type { PdfSourceFile, PdfTheaterItemDetails } from './types';
import './ia-pdf-theater';

/**
 * A real, public multi-page PDF item, so the demo exercises the viewable-files
 * menu, sorting, and the size-gated "display anyway" button against an actual
 * archive.org file rather than synthetic data.
 */
const DEMO_FILES: PdfSourceFile[] = [
  {
    name: 'sounds-78-03.pdf',
    title: 'Sounds, 3/78 (full issue)',
    format: 'Text PDF',
    source: 'original',
    size: 11_000_000,
  },
  {
    name: 'sounds-78-03_text.pdf',
    title: 'Sounds, 3/78 (OCR text layer)',
    format: 'Additional Text PDF',
    source: 'derivative',
    size: 2_500_000,
  },
];

const DEMO_ITEM_DETAILS: PdfTheaterItemDetails = {
  public_metadata: {
    creator: 'Sounds (Spotlight Publications Ltd.)',
  },
};

const propInputSettings: PropInputSettings<IaPdfTheater>[] = [
  {
    label: 'Identifier',
    propertyName: 'identifier',
    defaultValue: 'sounds-78-03',
    inputType: 'text',
  },
  {
    label: 'Base host',
    propertyName: 'baseHost',
    defaultValue: 'archive.org',
    inputType: 'text',
  },
  {
    label: 'Active file source (e.g. sounds-78-03_text.pdf)',
    propertyName: 'activeFileSource',
    defaultValue: '',
    inputType: 'text',
  },
];

@customElement('ia-pdf-theater-story')
export class IaPdfTheaterStory extends LitElement {
  render() {
    return html`
      <story-template
        elementTag="ia-pdf-theater"
        elementClassName="IaPdfTheater"
        .propInputData=${{ settings: propInputSettings }}
      >
        <ia-pdf-theater
          slot="demo"
          identifier="sounds-78-03"
          baseHost="archive.org"
          .files=${DEMO_FILES}
          .itemDetails=${DEMO_ITEM_DETAILS}
        ></ia-pdf-theater>
      </story-template>
    `;
  }
}
