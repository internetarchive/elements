import { html, LitElement } from 'lit';
import { customElement } from '@src/utils/custom-element';

import '@demo/story-template';
import type { StyleInputSettings } from '@demo/story-components/story-styles-settings';
import type { PropInputSettings } from '@demo/story-components/story-prop-settings';

import type { IAButton } from './ia-button';
import './ia-button';

const propInputSettings: PropInputSettings<IAButton>[] = [
  {
    label: 'Mode',
    propertyName: 'mode',
    defaultValue: 'primary',
    inputType: 'radio',
    radioOptions: [
      'primary',
      'secondary',
      'danger',
      'warning',
      'donate',
      'disabled',
      'ghost',
      'custom',
      'link',
      'danger-link',
    ],
  },
  {
    label: 'Size',
    propertyName: 'size',
    defaultValue: 'md',
    inputType: 'radio',
    radioOptions: ['sm', 'md', 'lg'],
  },
  {
    label: 'Disabled',
    propertyName: 'disabled',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'Loading',
    propertyName: 'loading',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'Loading text',
    propertyName: 'loadingText',
    defaultValue: '',
    inputType: 'text',
  },
  {
    label: 'Type',
    propertyName: 'type',
    defaultValue: 'button',
    inputType: 'radio',
    radioOptions: ['button', 'submit', 'reset'],
  },
  {
    label: 'Link to attach to button',
    propertyName: 'href',
    defaultValue: '',
    inputType: 'text',
  },
  {
    label: 'Open link in new tab',
    propertyName: 'openLinksNewTab',
    defaultValue: false,
    inputType: 'radio',
    radioOptions: [true, false],
  },
  {
    label: 'Role',
    propertyName: 'role',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
  {
    label: 'aria-checked',
    propertyName: 'ariaChecked',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
  {
    label: 'aria-disabled',
    propertyName: 'ariaDisabled',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
  {
    label: 'aria-haspopup',
    propertyName: 'ariaHasPopup',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
  {
    label: 'aria-expanded',
    propertyName: 'ariaExpanded',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
  {
    label: 'aria-busy',
    propertyName: 'ariaBusy',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
  {
    label: 'aria-current',
    propertyName: 'ariaCurrent',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
  {
    label: 'Description',
    propertyName: 'description',
    defaultValue: '',
    inputType: 'text',
    section: 'Accessibility (set on the button or link)',
  },
];

const styleInputSettings: StyleInputSettings[] = [
  {
    label: 'Button padding',
    cssVariable: '--ia-theme-button-padding',
    defaultValue: '0 3rem',
    inputType: 'text',
  },
  {
    label: 'Button width',
    cssVariable: '--ia-theme-button-width',
    defaultValue: 'fit-content',
    inputType: 'text',
  },
  {
    label: 'Button height',
    cssVariable: '--ia-theme-button-height',
    defaultValue: '3.6rem',
    inputType: 'text',
  },
  {
    label: 'Button border width',
    cssVariable: '--ia-theme-button-border-width',
    defaultValue: '1px',
    inputType: 'text',
  },
  {
    label: 'Font',
    cssVariable: '--ia-font-family-base',
    defaultValue: "'Helvetica Neue', Helvetica, Arial, 'Noto Sans', sans-serif",
    inputType: 'text',
  },
  {
    label: 'Transition',
    cssVariable: '--ia-button-transition',
    defaultValue: 'transform 50ms cubic-bezier(0.4, 0, 0.2, 1)',
    inputType: 'text',
  },
  {
    label: 'Text color (primary)',
    cssVariable: '--ia-color-action-primary-text',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Background color (primary)',
    cssVariable: '--ia-color-action-primary-fill',
    defaultValue: '#194880',
    inputType: 'color',
  },
  {
    label: 'Border color (primary)',
    cssVariable: '--ia-color-action-primary-border',
    defaultValue: '#c5d1df',
    inputType: 'color',
  },
  {
    label: 'Text color (secondary)',
    cssVariable: '--ia-color-action-secondary-text',
    defaultValue: '#2c2c2c',
    inputType: 'color',
  },
  {
    label: 'Background color (secondary)',
    cssVariable: '--ia-color-action-secondary-fill',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Border color (secondary)',
    cssVariable: '--ia-color-action-secondary-border',
    defaultValue: '#666666',
    inputType: 'color',
  },
  {
    label: 'Text color (danger)',
    cssVariable: '--ia-color-action-danger-text',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Background color (danger)',
    cssVariable: '--ia-color-action-danger-fill',
    defaultValue: '#e51c23',
    inputType: 'color',
  },
  {
    label: 'Border color (danger)',
    cssVariable: '--ia-color-action-danger-border',
    defaultValue: '#b8161c',
    inputType: 'color',
  },
  {
    label: 'Text color (warning)',
    cssVariable: '--ia-color-action-warning-text',
    defaultValue: '#2c2c2c',
    inputType: 'color',
  },
  {
    label: 'Background color (warning)',
    cssVariable: '--ia-color-action-warning-fill',
    defaultValue: '#ffb000',
    inputType: 'color',
  },
  {
    label: 'Border color (warning)',
    cssVariable: '--ia-color-action-warning-border',
    defaultValue: '#cc7a00',
    inputType: 'color',
  },
  {
    label: 'Text color (donate)',
    cssVariable: '--ia-color-action-donate-text',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Background color (donate)',
    cssVariable: '--ia-color-action-donate-fill',
    defaultValue: '#20705a',
    inputType: 'color',
  },
  {
    label: 'Border color (donate)',
    cssVariable: '--ia-color-action-donate-border',
    defaultValue: '#20705a',
    inputType: 'color',
  },
  {
    label: 'Text color (disabled)',
    cssVariable: '--ia-color-action-disabled-text',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Background color (disabled)',
    cssVariable: '--ia-color-action-disabled-fill',
    defaultValue: '#666666',
    inputType: 'color',
  },
  {
    label: 'Border color (disabled)',
    cssVariable: '--ia-color-action-disabled-border',
    defaultValue: '#999999',
    inputType: 'color',
  },
  {
    label: 'Text color (custom)',
    cssVariable: '--ia-button-custom-text-color',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Background color (custom)',
    cssVariable: '--ia-button-custom-fill',
    defaultValue: '#194880',
    inputType: 'color',
  },
  {
    label: 'Border color (custom)',
    cssVariable: '--ia-button-custom-border',
    defaultValue: '#c5d1df',
    inputType: 'color',
  },
  {
    label: 'Text color (custom, on hover)',
    cssVariable: '--ia-button-custom-active-text-color',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    label: 'Background color (custom, on hover)',
    cssVariable: '--ia-button-custom-active-fill',
    defaultValue: '#194880',
    inputType: 'color',
  },
  {
    label: 'Border color (custom, on hover)',
    cssVariable: '--ia-button-custom-active-border',
    defaultValue: '#c5d1df',
    inputType: 'color',
  },
  {
    label: 'Link color',
    cssVariable: '--ia-color-text-link',
    defaultValue: '#3a4fd6',
    inputType: 'color',
  },
  {
    label: 'Danger color',
    cssVariable: '--ia-color-status-danger',
    defaultValue: '#b8161c',
    inputType: 'color',
  },
];

@customElement('ia-button-story')
export class IAButtonStory extends LitElement {
  render() {
    return html`
      <story-template
        elementTag="ia-button"
        elementClassName="IAButton"
        .defaultUsageProps=${`@click=\${() => alert('Button clicked!')}`}
        .defaultSlottedContent=${'Click Me'}
        .styleInputData=${{ settings: styleInputSettings }}
        .propInputData=${{ settings: propInputSettings }}
      >
        <ia-button slot="demo" @click=${() => alert('Button clicked!')}>
          Click Me
        </ia-button>
      </story-template>
    `;
  }
}
