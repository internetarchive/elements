import { html, type TemplateResult } from 'lit';
import visualAdjustmentIcon from '@src/icons/visual-adjustment';
import { iconBox } from '@src/utils/icon-box';
import './ia-bookreader-visual-adjustments';
import type {
  VisualAdjustmentChangeDetail,
  VisualAdjustmentOption,
} from './ia-bookreader-visual-adjustments';
import type {
  BaseProviderConfig,
  BookReaderInterface,
  ShellMenuProvider,
} from '../bookreader-interface';

/** A fresh set of the adjustments the panel offers, all off. */
export function createVisualAdjustmentOptions(): VisualAdjustmentOption[] {
  return [
    {
      id: 'brightness',
      name: 'Adjust brightness',
      active: false,
      min: 0,
      max: 200,
      step: 1,
      value: 120,
    },
    {
      id: 'contrast',
      name: 'Adjust contrast',
      active: false,
      min: 0,
      max: 200,
      step: 1,
      value: 120,
    },
    {
      id: 'invert',
      name: 'Invert colors (dark mode)',
      active: false,
    },
    {
      id: 'grayscale',
      name: 'Convert to grayscale',
      active: false,
    },
  ];
}

const filterFor: Record<string, (value?: number) => string> = {
  brightness: value => `brightness(${value}%)`,
  contrast: value => `contrast(${value}%)`,
  grayscale: () => 'grayscale(100%)',
  invert: () => 'invert(100%)',
};

/** The "Visual adjustments" menu. Applies its filters to BookReader's pages. */
export class VisualAdjustmentsProvider implements ShellMenuProvider {
  id = 'visualAdjustments';

  label = 'Visual Adjustments';

  icon: TemplateResult = iconBox(visualAdjustmentIcon);

  menuDetails = '';

  activeCount = 0;

  identifier: string;

  baseHost: string;

  subPrefix: string;

  component: TemplateResult;

  private bookreader: BookReaderInterface;

  private onProviderChange: BaseProviderConfig['onProviderChange'];

  /**
   * @param config the shell's provider config
   * @param options the adjustments to show. Pass the same array each time to
   *   keep the panel's state when the shell rebuilds its menus.
   */
  constructor(
    { bookreader, item, baseHost, onProviderChange }: BaseProviderConfig,
    options: VisualAdjustmentOption[] = createVisualAdjustmentOptions(),
  ) {
    this.bookreader = bookreader;
    this.onProviderChange = onProviderChange;
    this.identifier = item?.metadata.identifier ?? '';
    this.baseHost = baseHost;
    this.subPrefix = bookreader.options.subPrefix || '';
    this.activeCount = options.filter(option => option.active).length;
    this.updateOptionsCount();

    this.component = html`
      <ia-bookreader-visual-adjustments
        .options=${options}
        @visualAdjustmentOptionChanged=${(e: CustomEvent) =>
          this.onAdjustmentChange(e)}
        @visualAdjustmentZoomIn=${() => this.bookreader.zoom(1)}
        @visualAdjustmentZoomOut=${() => this.bookreader.zoom(-1)}
      ></ia-bookreader-visual-adjustments>
    `;
  }

  onAdjustmentChange(event: CustomEvent<VisualAdjustmentChangeDetail>): void {
    const { options, activeCount } = event.detail;
    const filters = options
      .filter(option => option.active)
      .map(option => filterFor[option.id]?.(option.value))
      .filter(Boolean)
      .join(' ');

    this.bookreader.refs.$brContainer.css('filter', filters);

    this.activeCount = activeCount;
    this.updateOptionsCount();
    this.onProviderChange();
  }

  updateOptionsCount(): void {
    this.menuDetails = `(${this.activeCount} active)`;
  }
}
