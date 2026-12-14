import { css, html, LitElement, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import type { PropInputSettings } from '@demo/story-components/story-prop-settings';
import type { StyleInputSettings } from '@demo/story-components/story-styles-settings';
import type { ItemTitleBarPlacement } from './ia-item-title-bar';
import type { ImageViewerImage } from '../ia-image-viewer/models';
import { downloadUrl } from '@src/utils/download-url/download-url';

import './ia-item-title-bar';
import '../ia-image-viewer/ia-image-viewer';
import '@demo/story-template';

/**
 * Stand-in pages, drawn rather than fetched so the demo works offline and
 * depends on no particular item staying up.
 *
 * One of them is deliberately pale: white chrome on a light page is the case
 * the `over` placement has to survive, and a demo made only of dark images
 * would hide the one thing worth checking.
 */
function page(label: string, background: string, ink: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${background}"/>
    <text x="400" y="330" font-family="serif" font-size="96"
      fill="${ink}" text-anchor="middle">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * The item the demo stands on, in one place.
 *
 * The stage's defaults, the settings panel's defaults and the values written
 * into the panel's fields all have to agree, or the panel ends up describing
 * an item the demo is not showing.
 */
/**
 * Real archive.org images, each the main one from its own item.
 *
 * They are chosen to put different things under the chrome: a dark
 * photograph, a painting on a pale ground, and a diagram on black. White
 * chrome has to stay readable over all of it, which one item's pages, all
 * shot the same way, would never ask of it.
 *
 * The first is the item whose petabox embed this bar is matched against, so
 * the demo can be read beside
 * https://archive.org/embed/as17-134-20382/as17-134-20382.jpg
 */
// Titles are the items' own metadata, verbatim — a demo that tidies them up
// stops being a sample of what the bar actually has to carry.
const SAMPLE_IMAGES = [
  {
    identifier: 'as17-134-20382',
    file: 'as17-134-20382.jpg',
    title:
      'Apollo 17 Mission image - station Lunar Module LM, LM, LRV, Flag, LMP',
  },
  {
    identifier: 'mma_scherzo_di_follia_285608',
    file: '285608.jpg',
    title: 'Scherzo di Follia',
  },
  {
    identifier: 'SPD-SLRSY-2823',
    file: 'Many_Moons.jpg',
    title: 'Moons of the Solar System',
  },
] as const;

/**
 * The item the bar names, in one place.
 *
 * The stage's defaults, the settings panel's defaults and the values written
 * into the panel's fields all have to agree, or the panel ends up describing
 * an item the demo is not showing. It is the first sample, so the bar names
 * what the viewer opens on.
 */
const DEMO_ITEM = {
  identifier: SAMPLE_IMAGES[0].identifier,
  baseHost: 'archive.org',
  title: SAMPLE_IMAGES[0].title,
} as const;

const ITEM_IMAGES: ImageViewerImage[] = SAMPLE_IMAGES.map(image => ({
  name: image.file,
  title: image.title,
  url: downloadUrl(image.identifier, image.file),
}));

/** Drawn pages, for working on the demo with no network. */
const DRAWN_IMAGES: ImageViewerImage[] = [
  { name: 'cover.svg', title: 'Cover', url: page('Q♥', '#f4f1ea', '#b3202a') },
  { name: 'plate.svg', title: 'Plate', url: page('K♠', '#1b1b1b', '#f4f1ea') },
  { name: 'back.svg', title: 'Back', url: page('J♦', '#d9d2c5', '#b3202a') },
];

const IMAGE_SETS = { real: ITEM_IMAGES, drawn: DRAWN_IMAGES } as const;

/** Which set of pages the viewer is showing. */
export type DemoImageSet = keyof typeof IMAGE_SETS;

/**
 * The player the bar is shown with, which is a real `ia-image-viewer` rather
 * than a drawing of one.
 *
 * The bar cannot be demonstrated on its own. `over` takes it out of flow, so
 * it needs a positioned ancestor to land in, and it is only legible as a
 * choice when there is something underneath for it to float on and let clicks
 * through to. Using the viewer makes the demo the arrangement an embed
 * actually ships: a strip of chrome and a player sharing one box. The story
 * template applies the settings to the first element it finds in the demo
 * slot, so this stage takes those settings and hands them down rather than
 * sitting between the reader and the control.
 *
 * Placement can be moved from here or from the settings panel, so the stage
 * announces every placement it lands on rather than only the ones its own
 * button caused. That is what lets the panel follow the button instead of
 * going stale behind it.
 *
 * Its button sits below the viewer rather than on it, so it neither covers
 * the player nor gets crowded by the title at either placement.
 */
@customElement('ia-item-title-bar-story-stage')
export class IAItemTitleBarStoryStage extends LitElement {
  @property({ type: String }) placement: ItemTitleBarPlacement = 'above';

  @property({ type: String }) identifier: string = DEMO_ITEM.identifier;

  @property({ type: String }) baseHost: string = DEMO_ITEM.baseHost;

  /** Which pages the viewer shows. See {@link IMAGE_SETS}. */
  @property({ type: String }) imageSet: DemoImageSet = 'real';

  /** The placement a press would move to, which is the one not in use. */
  private get otherPlacement(): ItemTitleBarPlacement {
    return this.placement === 'over' ? 'above' : 'over';
  }

  private togglePlacement(): void {
    this.placement = this.otherPlacement;
  }

  /**
   * Reports the placement after it settles, whichever control moved it. The
   * story listens, so the settings panel follows a press of the button here
   * as readily as the button follows the panel.
   */
  updated(changed: PropertyValues<this>): void {
    if (!changed.has('placement')) return;
    this.dispatchEvent(
      new CustomEvent<ItemTitleBarPlacement>('placement-changed', {
        detail: this.placement,
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <div class="stage">
        <ia-item-title-bar
          .placement=${this.placement}
          .identifier=${this.identifier}
          .baseHost=${this.baseHost}
        >
          ${DEMO_ITEM.title}
        </ia-item-title-bar>
        <ia-image-viewer
          .images=${IMAGE_SETS[this.imageSet] ?? ITEM_IMAGES}
        ></ia-image-viewer>
        <button
          class="toggle"
          @click=${this.togglePlacement}
          aria-pressed=${this.placement === 'over'}
        >
          Placement: <strong>${this.placement}</strong> — switch to
          ${this.otherPlacement}
        </button>
      </div>
    `;
  }

  static styles = css`
    /* The "over" placement is positioned, so the stage is what it positions
       against. A host that forgets this gets a bar pinned to the viewport. */
    .stage {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 400px;
      background: #222;
      overflow: hidden;
    }

    /*
     * The viewer takes whatever the bar leaves, which is the arrangement an
     * embed ships: at "above" that is the box minus the strip, and at "over"
     * it is the whole box, because the bar has left the flow.
     */
    ia-image-viewer {
      flex: 1 1 auto;
      min-height: 0;
    }

    /* Under the viewer inside the same box, so the composition stays three
       elements in one container and the button covers no part of the player. */
    .toggle {
      flex: none;
      align-self: center;
      margin: 0.8rem;
      font: inherit;
      padding: 0.4rem 0.9rem;
      border: 1px solid #8c8679;
      border-radius: 4px;
      background: #fff;
      color: inherit;
      cursor: pointer;
    }

    .toggle:hover {
      border-color: #2c2c2c;
    }

    .toggle strong {
      font-weight: 700;
    }
  `;
}

/** The shadow both the title and the logo carry, in their two spellings. */
const TITLE_SHADOW = '0 1px 3px rgba(0, 0, 0, 0.8)';
const LOGO_GHOST = `opacity(0.45) drop-shadow(${TITLE_SHADOW})`;

/**
 * Every custom property this element reads, grouped by the placement it
 * applies to, so the panel is the element's styling surface rather than a
 * sample of it.
 */
const styleInputSettings: StyleInputSettings[] = [
  {
    section: 'Both placements',
    label: 'Text colour',
    cssVariable: '--primaryTextColor',
    defaultValue: '#ffffff',
    inputType: 'color',
  },
  {
    section: 'Above',
    label: 'Strip height',
    cssVariable: '--ia-item-title-bar-height',
    // Pixels, matching what the element draws. A slider in rem would read
    // 3.4 here and mean something different on every page it is quoted onto.
    defaultValue: 34,
    inputType: 'range',
    min: 20,
    max: 80,
    step: 2,
    unit: 'px',
  },
  {
    section: 'Over',
    label: 'Title shadow',
    cssVariable: '--ia-item-title-bar-text-shadow',
    defaultValue: TITLE_SHADOW,
    inputType: 'text',
    presets: [
      { label: 'Shadow', value: TITLE_SHADOW, note: 'Readable on any page' },
      { label: 'Flat', value: 'none', note: 'What petabox uses' },
    ],
  },
  {
    section: 'Over',
    label: 'Logo filter',
    cssVariable: '--ia-item-title-bar-logo-filter',
    defaultValue: LOGO_GHOST,
    inputType: 'text',
    presets: [
      { label: 'Ghost', value: LOGO_GHOST, note: "petabox's weight" },
      { label: 'Solid', value: 'none', note: 'Full-strength mark' },
    ],
  },
];

/**
 * Placement has two controls — the radio here and the stage's own button —
 * so the story owns the value and both read from it rather than from each
 * other. The radio's checked state comes from `defaultValue`, so rebuilding
 * these settings whenever the placement changes is what keeps the panel
 * telling the truth after the demo's button has moved the bar.
 */
function propInputSettings(
  placement: ItemTitleBarPlacement,
): PropInputSettings<IAItemTitleBarStoryStage>[] {
  return [
    {
      label: 'Placement',
      propertyName: 'placement',
      defaultValue: placement,
      inputType: 'radio',
      radioOptions: ['above', 'over'],
    },
    {
      label: 'Images',
      propertyName: 'imageSet',
      defaultValue: 'real',
      inputType: 'radio',
      radioOptions: ['real', 'drawn'],
    },
    {
      label: 'Identifier',
      propertyName: 'identifier',
      defaultValue: DEMO_ITEM.identifier,
    },
    {
      label: 'Base host',
      propertyName: 'baseHost',
      defaultValue: DEMO_ITEM.baseHost,
    },
  ];
}

/**
 * Every input the settings panel rendered for one property, wherever the
 * panel keeps them.
 *
 * It walks shadow roots looking for the `data-prop` marker the panel puts on
 * its own inputs, rather than naming the components in between. That marker
 * is how the panel finds these inputs itself, so this follows the panel's
 * own contract and survives the components around it being renamed.
 */
function inputsForProp(root: ParentNode, prop: string): HTMLInputElement[] {
  const selector = `input[data-prop="${prop}"]`;
  const found = [...root.querySelectorAll<HTMLInputElement>(selector)];
  for (const el of root.querySelectorAll('*')) {
    if (el.shadowRoot) found.push(...inputsForProp(el.shadowRoot, prop));
  }
  return found;
}

@customElement('ia-item-title-bar-story')
export class IAItemTitleBarStory extends LitElement {
  /** The one placement both controls read from and write to. */
  @state() private placement: ItemTitleBarPlacement = 'above';

  /**
   * The stage reports every placement it lands on, whichever control moved
   * it, so the panel and the stage can never drift apart.
   */
  private onPlacementChanged(e: CustomEvent<ItemTitleBarPlacement>): void {
    this.placement = e.detail;
  }

  /**
   * Moves the panel's radio onto the placement in force.
   *
   * Rebuilding the settings is not enough on its own. The panel checks its
   * radios through the `checked` attribute, and once a reader has clicked one
   * the attribute no longer decides which is filled in, so a press of the
   * demo's own button would leave the panel describing a placement the bar
   * had already left. Setting the property is what actually moves it.
   */
  private syncPlacementControl(): void {
    for (const radio of inputsForProp(this.renderRoot, 'placement')) {
      radio.checked = radio.value === this.placement;
    }
  }

  /**
   * Fills the text settings in with the values the demo is actually using.
   *
   * The panel offers those values as a placeholder, which reads as a filled
   * field but submits as an empty one: a reader who edits the identifier and
   * then wants the original back has nothing to put back, and nothing to copy
   * out either. Writing the value in makes the field say what the demo is
   * doing. Only an empty field is filled, so this can never overwrite what
   * somebody is in the middle of typing.
   */
  private fillTextControls(): void {
    for (const [prop, value] of Object.entries(DEMO_ITEM)) {
      for (const input of inputsForProp(this.renderRoot, prop)) {
        if (input.type !== 'radio' && !input.value) input.value = value;
      }
    }
  }

  /**
   * Brings the panel into line with the demo, now and once more next frame.
   *
   * The panel renders after this element does, so on the first pass its
   * fields do not exist yet and there is nothing to set. Running again on the
   * next frame catches them. Both passes only write values, never read them,
   * so doing it twice costs nothing and settles the same way either way.
   */
  private syncPanel(): void {
    const apply = (): void => {
      this.syncPlacementControl();
      this.fillTextControls();
    };
    apply();
    requestAnimationFrame(apply);
  }

  updated(): void {
    this.syncPanel();
  }

  render() {
    return html`
      <story-template
        elementTag="ia-item-title-bar"
        elementClassName="IAItemTitleBar"
        .defaultSlottedContent=${DEMO_ITEM.title}
        .styleInputData=${{
          settings: styleInputSettings,
          showCssVariables: true,
          revertable: true,
        }}
        .propInputData=${{ settings: propInputSettings(this.placement) }}
      >
        <ia-item-title-bar-story-stage
          slot="demo"
          .placement=${this.placement}
          @placement-changed=${this.onPlacementChanged}
        ></ia-item-title-bar-story-stage>
        <div slot="usage-notes">
          <p>
            Names the item for a reader who arrived with no page chrome around
            the player, and gets them to the rest of it.
          </p>
          <ul>
            <li>
              <code>placement="above"</code> — host reserved a strip. The whole
              bar is one link, filling
              <code>--ia-item-title-bar-height</code> (34px).
            </li>
            <li>
              <code>placement="over"</code> — host reserved nothing. The bar
              leaves the flow and floats on the player, and
              <strong>only the logo is a link</strong>: a full-width link there
              would swallow the player's clicks.
            </li>
            <li>
              <code>over</code> is absolutely positioned, so its container must
              be a positioned ancestor, and that container does the clipping.
            </li>
            <li>
              Matches petabox's image embed: 22px, 10px from the left, 2px from
              the top and right, 30px mark.
            </li>
            <li>
              Sized in px, not rem. petabox's <code>2.2rem</code> is 22px only
              because its root is 10px; px holds that size under any root.
            </li>
            <li>
              White text carries a shadow, since the player beneath can be any
              colour. Set <code>--ia-item-title-bar-text-shadow</code> and
              <code>--ia-item-title-bar-logo-filter</code> to
              <code>none</code> on a player that always letterboxes on black.
            </li>
            <li>
              The title is slotted, not a property, so it reads correctly before
              this element upgrades.
            </li>
            <li>
              Demo pages are the real items. Switch <strong>Images</strong> to
              <code>drawn</code> to work offline.
            </li>
          </ul>
        </div>
      </story-template>
    `;
  }
}
