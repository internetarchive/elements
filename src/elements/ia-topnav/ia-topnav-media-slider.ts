import type { CSSResultGroup, PropertyValues } from 'lit';
import { LitElement, css, html } from 'lit';
import './ia-topnav-media-subnav';
import KeyboardNavigation from './lib/keyboard-navigation';
import { property } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import type { IATopNavConfig, IATopNavMenuConfig } from './models';
import { TOPNAV_MOBILE_BREAKPOINT } from './models';
import { buildTopNavMenus, defaultTopNavConfig } from './data/menus';
import themeStyles from '@src/themes/theme-styles';
import topnavFocusStyles from './focus-styles';

@customElement('ia-topnav-media-slider')
export class MediaSlider extends LitElement {
  @property({ type: String }) baseHost = '';
  @property({ type: Object }) config: IATopNavConfig = defaultTopNavConfig;
  @property({ type: Boolean }) mediaSliderOpen = false;
  @property({ type: Object }) menus: IATopNavMenuConfig = buildTopNavMenus();
  @property({ type: String }) selectedMenuOption = 'texts';

  /**
   * Whether a newly selected menu takes focus. The host sets this to false
   * when the menu was opened with a mouse or touch, so the first tile doesn't
   * get a focus ring.
   */
  @property({ type: Boolean }) focusOnSelect = true;

  private previousKeydownListener: // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ((this: HTMLElement, ev: KeyboardEvent) => any) | undefined;

  shouldUpdate() {
    const scrollPane = this.shadowRoot
      ? this.shadowRoot.querySelector('.information-menu')
      : null;

    if (scrollPane) {
      scrollPane.scrollTop = 0;
    }
    return true;
  }

  updated(props: PropertyValues) {
    if (props.has('selectedMenuOption') && this.selectedMenuOption) {
      const container =
        this.shadowRoot?.querySelector('.has-focused')?.shadowRoot;
      if (container) {
        const keyboardNavigation = new KeyboardNavigation(
          container as unknown as HTMLElement,
          this.selectedMenuOption,
          this.focusOnSelect,
        );

        if (this.previousKeydownListener) {
          this.removeEventListener('keydown', this.previousKeydownListener);
        }
        this.addEventListener('keydown', keyboardNavigation.handleKeyDown);
        this.previousKeydownListener = keyboardNavigation.handleKeyDown;
      }
    }
  }

  render() {
    const sliderDetailsClass = this.mediaSliderOpen ? 'open' : 'closed';

    return html`
      <div class="media-slider-container">
        <div class="overflow-clip ${sliderDetailsClass}">
          <div class="information-menu ${sliderDetailsClass}">
            <div class="info-box">
              <ia-topnav-media-subnav
                .baseHost=${this.baseHost}
                .config=${this.config}
                class="${this.selectedMenuOption === 'audio'
                  ? 'has-focused'
                  : 'hidden'}"
                menu="audio"
                .menuItems=${this.menus.audio}
              ></ia-topnav-media-subnav>
              <ia-topnav-media-subnav
                .baseHost=${this.baseHost}
                .config=${this.config}
                class="${this.selectedMenuOption === 'images'
                  ? 'has-focused'
                  : 'hidden'}"
                menu="images"
                .menuItems=${this.menus.images}
              ></ia-topnav-media-subnav>
              <ia-topnav-media-subnav
                .baseHost=${this.baseHost}
                .config=${this.config}
                class="${this.selectedMenuOption === 'software'
                  ? 'has-focused'
                  : 'hidden'}"
                menu="software"
                .menuItems=${this.menus.software}
              ></ia-topnav-media-subnav>
              <ia-topnav-media-subnav
                .baseHost=${this.baseHost}
                .config=${this.config}
                class="${this.selectedMenuOption === 'texts'
                  ? 'has-focused'
                  : 'hidden'}"
                menu="texts"
                .menuItems=${this.menus.texts}
              ></ia-topnav-media-subnav>
              <ia-topnav-media-subnav
                .baseHost=${this.baseHost}
                .config=${this.config}
                class="${this.selectedMenuOption === 'video'
                  ? 'has-focused'
                  : 'hidden'}"
                menu="video"
                .menuItems=${this.menus.video}
              ></ia-topnav-media-subnav>
              <ia-topnav-media-subnav
                .baseHost=${this.baseHost}
                .config=${this.config}
                class="${this.selectedMenuOption === 'web'
                  ? 'has-focused'
                  : 'hidden'}"
                menu="web"
                .menuItems=${this.menus.web}
              ></ia-topnav-media-subnav>
              <ia-topnav-media-subnav
                .baseHost=${this.baseHost}
                .config=${this.config}
                class="${this.selectedMenuOption === 'more'
                  ? 'has-focused'
                  : 'hidden'}"
                menu="more"
                .menuItems=${this.menus.more}
              ></ia-topnav-media-subnav>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      topnavFocusStyles,
      css`
        .media-slider-container {
          position: relative;
        }

        .overflow-clip {
          display: none;
          position: absolute;
          top: 0;
          right: 0;
          left: 0;
          height: 0;
          overflow: hidden;
          transition: height 0.2s ease;
        }

        .information-menu {
          position: absolute;
          top: 0;
          right: 0;
          left: 0;
          padding: 0;
          height: calc(319 * var(--topnavUnit--));
          overflow-x: hidden;
          font-size: calc(14 * var(--topnavUnit--));
          background: var(--mediaSliderBg);
        }

        .open {
          display: block;
        }

        .hidden {
          display: none;
        }

        .info-box {
          padding: calc(10 * var(--topnavUnit--));
        }

        @media (max-width: ${TOPNAV_MOBILE_BREAKPOINT - 1}px) {
          .overflow-clip.open {
            display: block;
            height: calc(358 * var(--topnavUnit--));
            left: calc(40 * var(--topnavUnit--));
            top: 0;
          }
        }

        @media (min-width: ${TOPNAV_MOBILE_BREAKPOINT}px) {
          .overflow-clip {
            display: block;
          }

          .information-menu {
            left: 0;
            z-index: 3;
            height: auto;
            min-height: calc(210 * var(--topnavUnit--));
            background: var(--mediaSliderDesktopBg);
            transform: translate(0, -100%);
            transition: transform 0.2s ease;
          }

          .overflow-clip.open {
            height: calc(220 * var(--topnavUnit--));
          }

          .information-menu.open {
            transform: translate(0, 0);
          }

          .info-box {
            max-width: calc(1000 * var(--topnavUnit--));
            padding: calc(15 * var(--topnavUnit--)) 0;
            margin: 0 auto;
          }
        }
      `,
    ];
  }
}
