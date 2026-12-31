import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { describe, expect, test, vi } from 'vitest';

import { IAItemNavigator } from './ia-item-navigator';
import './ia-item-navigator';
import type { IAItemNavMenuSlider } from './ia-itemnav-menu-slider';
import type { IAItemNavNoTheaterAvailable } from './ia-itemnav-no-theater-available';
import type { IAStatusIndicator } from '@src/elements/ia-status-indicator/ia-status-indicator';
import type {
  MenuProviderInterface,
  MenuShortcutInterface,
} from './interfaces/menu-interfaces';
/** Builds a minimal, well-typed menu provider for tests. */
function provider(
  id: string,
  overrides: Partial<MenuProviderInterface> = {},
): MenuProviderInterface {
  return {
    id,
    label: `${id} label`,
    icon: html`<span class="test-icon">${id}</span>`,
    identifier: 'test-item',
    baseHost: 'archive.org',
    subPrefix: '',
    component: html`<div class="panel-body">${id} body</div>`,
    ...overrides,
  };
}

describe('IAItemNavigator', () => {
  test('renders the frame with sensible defaults', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );

    expect(el).to.be.instanceOf(IAItemNavigator);
    expect(el.shadowRoot?.querySelector('#frame')).to.exist;
    expect(el.viewAvailable).to.equal(true);
    expect(el.loaded).to.equal(false);
    expect(el.menuOpened).to.equal(false);
    expect(el.baseHost).to.equal('archive.org');
  });

  test('renders no side menu when there are no providers', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );

    expect(el.shouldRenderMenu).to.equal(false);
    expect(el.shadowRoot?.querySelector('nav')).to.not.exist;
  });

  test('renders the drawer and toggle button once providers are set', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    el.menuContents = [provider('contents'), provider('about')];
    await el.updateComplete;

    expect(el.shouldRenderMenu).to.equal(true);
    expect(el.shadowRoot?.querySelector('nav')).to.exist;
    expect(el.shadowRoot?.querySelector('button.toggle-menu')).to.exist;
    expect(el.shadowRoot?.querySelector('ia-itemnav-menu-slider')).to.exist;
  });

  test('toggleMenu / closeMenu drive the menuOpened state', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    el.menuContents = [provider('contents')];
    await el.updateComplete;

    el.toggleMenu();
    expect(el.menuOpened).to.equal(true);

    el.toggleMenu();
    expect(el.menuOpened).to.equal(false);

    el.toggleMenu(true);
    expect(el.menuOpened).to.equal(true);

    el.closeMenu();
    expect(el.menuOpened).to.equal(false);
  });

  test('clicking the toggle button opens the drawer and marks the frame open', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    el.menuContents = [provider('contents')];
    await el.updateComplete;

    const toggle = el.shadowRoot?.querySelector(
      'button.toggle-menu',
    ) as HTMLButtonElement;
    toggle.click();
    await el.updateComplete;

    expect(el.menuOpened).to.equal(true);
    expect(el.shadowRoot?.querySelector('#frame')?.className).to.contain(
      'open',
    );
  });

  test('passes providers and selected menu through to the slider', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    const providers = [provider('contents'), provider('about')];
    el.menuContents = providers;
    el.openMenu = 'about';
    await el.updateComplete;

    const slider = el.shadowRoot?.querySelector<IAItemNavMenuSlider>(
      'ia-itemnav-menu-slider',
    );
    expect(slider).to.exist;
    expect(slider?.menus).to.have.lengthOf(2);
    expect(slider?.selectedMenu).to.equal('about');
  });

  test('shows the no-theater placeholder when the view is unavailable', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator identifier="abc123"></ia-item-navigator>`,
    );
    el.viewAvailable = false;
    await el.updateComplete;

    const placeholder =
      el.shadowRoot?.querySelector<IAItemNavNoTheaterAvailable>(
        'ia-itemnav-no-theater-available',
      );
    expect(placeholder).to.exist;
    expect(placeholder?.identifier).to.equal('abc123');
  });

  test('loadingStateUpdated marks the navigator loaded', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );

    el.loadingStateUpdated(
      new CustomEvent('loadingStateUpdated', {
        detail: { loaded: true },
      }) as never,
    );
    expect(el.loaded).to.equal(true);
  });

  describe('loading state', () => {
    const loadingArea = (el: IAItemNavigator) =>
      el.shadowRoot?.querySelector('.loading-area');
    const reader = (el: IAItemNavigator) =>
      el.shadowRoot?.querySelector('#reader');

    test('shows a loading indicator in place of the reader until loaded', async () => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator>
          <div slot="main">theater</div>
        </ia-item-navigator>`,
      );

      const indicator = loadingArea(el)?.querySelector<IAStatusIndicator>(
        'ia-status-indicator',
      );
      expect(indicator).to.exist;
      expect(indicator?.mode).to.equal('loading');
      expect(reader(el)?.classList.contains('hidden')).to.equal(true);
      expect(reader(el)?.getAttribute('aria-busy')).to.equal('true');

      el.loaded = true;
      await el.updateComplete;

      expect(loadingArea(el)).to.not.exist;
      expect(reader(el)?.classList.contains('hidden')).to.equal(false);
      expect(reader(el)?.hasAttribute('aria-busy')).to.equal(false);
    });

    test('only the reader is busy, so the status and rail are not held back', async () => {
      // A screen reader may hold back updates inside an aria-busy subtree,
      // which would swallow the indicator's "Loading viewer" status. The
      // rail beside it also stays usable while the theater loads.
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator
          .menuContents=${[provider('files')]}
        ></ia-item-navigator>`,
      );

      const busy = el.shadowRoot!.querySelectorAll('[aria-busy]');
      expect([...busy].map(n => n.id)).to.deep.equal(['reader']);
      expect(loadingArea(el)!.closest('[aria-busy]')).to.equal(null);
      expect(
        el.shadowRoot!.querySelector('nav')!.closest('[aria-busy]'),
      ).to.equal(null);
    });

    describe('following the drawer', () => {
      // Real layout again, as in the drawer column test: animation off so the
      // values read are the settled ones.
      const openNavigator = async (width: number) => {
        const el = await fixture<IAItemNavigator>(
          html`<ia-item-navigator
            style="display: block; width: ${width}px; height: 300px; --item-navigator-animation-timing: 0ms;"
            .menuContents=${[provider('files')]}
          ></ia-item-navigator>`,
        );
        el.menuOpened = true;
        await el.updateComplete;
        return el;
      };
      const rects = (el: IAItemNavigator) => {
        const shadow = el.shadowRoot!;
        return {
          frame: el.getBoundingClientRect(),
          menu: shadow.querySelector('#menu')!.getBoundingClientRect(),
          area: shadow.querySelector('.loading-area')!.getBoundingClientRect(),
          ring: shadow
            .querySelector('.loading-area ia-status-indicator')!
            .getBoundingClientRect(),
        };
      };

      test('clears an open drawer where it would otherwise cover the ring', async () => {
        // 660px is the case from review: centered on the whole frame the ring
        // would sit at 305–355px, under a drawer that runs to 320px.
        const el = await openNavigator(660);
        const { frame, menu, area, ring } = rects(el);

        expect(area.left).to.equal(menu.right);
        expect(ring.left).to.be.greaterThan(menu.right);
        // Centered on the theater's column, not on the whole frame.
        const ringCenter = ring.left + ring.width / 2;
        expect(ringCenter).to.be.closeTo((menu.right + frame.right) / 2, 1);
      });

      test('stays full width when the drawer overlays a narrow frame', async () => {
        const el = await openNavigator(400);
        const { frame, area } = rects(el);

        expect(area.left).to.equal(frame.left);
        expect(area.width).to.equal(frame.width);
      });
    });

    test('brings the indicator back if the theater unloads', async () => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator loaded></ia-item-navigator>`,
      );
      expect(loadingArea(el)).to.not.exist;

      el.loaded = false;
      await el.updateComplete;

      expect(loadingArea(el)?.querySelector('ia-status-indicator')).to.exist;
    });

    test('announces "Loading viewer" once, with a matching visible caption', async () => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator></ia-item-navigator>`,
      );
      const indicator = loadingArea(el)?.querySelector<IAStatusIndicator>(
        'ia-status-indicator',
      );
      await indicator?.updateComplete;

      // The indicator is the announced status; the caption repeats it for
      // sighted users only, so a screen reader doesn't hear it twice.
      const status = indicator?.shadowRoot?.querySelector('[role="status"]');
      expect(status?.querySelector('title')?.textContent).to.equal(
        'Loading viewer',
      );
      const caption = loadingArea(el)?.querySelector('.loading-caption');
      expect(caption?.textContent).to.equal('Loading viewer');
      expect(caption?.getAttribute('aria-hidden')).to.equal('true');
    });

    describe('mediatype glyph', () => {
      const defaultIndicator = async (el: IAItemNavigator) => {
        const indicator = loadingArea(el)!.querySelector<IAStatusIndicator>(
          'ia-status-indicator',
        )!;
        await indicator.updateComplete;
        return indicator;
      };
      const glyph = (indicator: IAStatusIndicator) =>
        indicator.shadowRoot?.querySelector('.center .ia-icon svg');
      const dots = (indicator: IAStatusIndicator) =>
        indicator.shadowRoot?.querySelector('.loading-dots:not(.hidden)');

      test('shows the dots while the mediatype is unknown', async () => {
        const el = await fixture<IAItemNavigator>(
          html`<ia-item-navigator></ia-item-navigator>`,
        );
        const indicator = await defaultIndicator(el);

        expect(dots(indicator)).to.exist;
        expect(glyph(indicator)).to.not.exist;
      });

      test('swaps the dots for the glyph once the mediatype is known', async () => {
        const el = await fixture<IAItemNavigator>(
          html`<ia-item-navigator></ia-item-navigator>`,
        );

        // The consumer usually learns the mediatype after the navigator is
        // already on screen, e.g. once item metadata arrives.
        el.mediatype = 'video';
        await el.updateComplete;
        const indicator = await defaultIndicator(el);

        expect(indicator.mediatype).to.equal('video');
        expect(glyph(indicator)).to.exist;
        expect(dots(indicator)).to.not.exist;
      });

      test('takes the mediatype from the attribute', async () => {
        const el = await fixture<IAItemNavigator>(
          html`<ia-item-navigator mediatype="texts"></ia-item-navigator>`,
        );
        const indicator = await defaultIndicator(el);

        expect(indicator.mediatype).to.equal('texts');
        expect(glyph(indicator)).to.exist;
      });

      test('falls back to the dots for a mediatype with no glyph', async () => {
        // `movies` is an archive.org value, not an icon name, so it maps to
        // nothing. The consumer should have translated it to `video`.
        const el = await fixture<IAItemNavigator>(
          html`<ia-item-navigator mediatype="movies"></ia-item-navigator>`,
        );
        const indicator = await defaultIndicator(el);

        expect(dots(indicator)).to.exist;
        expect(glyph(indicator)).to.not.exist;
      });
    });

    test('the no-theater placeholder clears the indicator on its own', async () => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator
          identifier="abc123"
          .viewAvailable=${false}
        ></ia-item-navigator>`,
      );
      await el.updateComplete;

      expect(el.loaded).to.equal(true);
      expect(loadingArea(el)).to.not.exist;
    });

    test('a slotted loading view replaces the default entirely', async () => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator>
          <div slot="loading" id="custom-loading">Fetching the book…</div>
        </ia-item-navigator>`,
      );

      const slot = loadingArea(el)?.querySelector(
        'slot[name="loading"]',
      ) as HTMLSlotElement;
      expect(slot.assignedElements().map(n => n.id)).to.deep.equal([
        'custom-loading',
      ]);
      // Fallback content stays in the shadow tree but isn't rendered once
      // something is slotted, so the default doesn't show alongside it.
      const fallbackIndicator = slot.querySelector('ia-status-indicator')!;
      const fallbackCaption = slot.querySelector('.loading-caption')!;
      expect(fallbackIndicator.checkVisibility()).to.equal(false);
      expect(fallbackCaption.checkVisibility()).to.equal(false);
      expect(el.querySelector('#custom-loading')!.checkVisibility()).to.equal(
        true,
      );

      el.loaded = true;
      await el.updateComplete;
      expect(loadingArea(el)).to.not.exist;
    });

    test('a slotted indicator can carry its own center glyph', async () => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator>
          <ia-status-indicator slot="loading" mode="loading">
            <span slot="icon" id="book-glyph"></span>
          </ia-status-indicator>
        </ia-item-navigator>`,
      );
      const indicator = el.querySelector<IAStatusIndicator>(
        'ia-status-indicator',
      )!;
      // The icon slot reports its content on slotchange, a task later.
      await new Promise(resolve => setTimeout(resolve, 0));
      await indicator.updateComplete;

      const slot = loadingArea(el)?.querySelector(
        'slot[name="loading"]',
      ) as HTMLSlotElement;
      expect(slot.assignedElements()).to.deep.equal([indicator]);
      expect(
        indicator.shadowRoot?.querySelector('.loading-indicator.icon-ring'),
      ).to.exist;
      expect(indicator.shadowRoot?.querySelector('.loading-dots')).to.not.exist;
    });

    test('a slotted indicator can show a mediatype glyph', async () => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator>
          <ia-status-indicator
            slot="loading"
            mode="loading"
            mediatype="texts"
          ></ia-status-indicator>
        </ia-item-navigator>`,
      );
      const indicator = el.querySelector<IAStatusIndicator>(
        'ia-status-indicator',
      )!;
      await indicator.updateComplete;

      const slot = loadingArea(el)?.querySelector(
        'slot[name="loading"]',
      ) as HTMLSlotElement;
      expect(slot.assignedElements()).to.deep.equal([indicator]);
      expect(indicator.shadowRoot?.querySelector('.center .ia-icon svg')).to
        .exist;
      expect(indicator.shadowRoot?.querySelector('.loading-dots')).to.not.exist;
    });
  });

  test('slotChange re-dispatches a slotChange event with the slot type', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    const listener = vi.fn();
    el.addEventListener('slotChange', listener);

    const slot = el.shadowRoot?.querySelector(
      'slot[name="header"]',
    ) as HTMLSlotElement;
    slot.dispatchEvent(new Event('slotchange'));

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0][0].detail.type).to.equal('header');
  });

  test('manageViewportFullscreen reflects state and re-emits fullscreenToggled', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    const listener = vi.fn();
    el.addEventListener('fullscreenToggled', listener);

    el.manageViewportFullscreen(
      new CustomEvent('x', { detail: { isFullScreen: true } }) as never,
    );
    expect(el.viewportInFullscreen).to.equal(true);
    expect(listener).toHaveBeenCalledOnce();

    el.manageViewportFullscreen(
      new CustomEvent('x', { detail: { isFullScreen: false } }) as never,
    );
    expect(el.viewportInFullscreen).to.equal(null);
  });

  test('gives the drawer its own column above 600px and overlays below it', async () => {
    // A container query drives this, so it has to be measured in real layout
    // rather than by poking a method. Animation off so the computed values are
    // the settled ones, not a frame mid-transition.
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator
        style="display: block; width: 900px; --item-navigator-animation-timing: 0ms;"
        .menuContents=${[provider('files')]}
      ></ia-item-navigator>`,
    );
    el.menuOpened = true;
    await el.updateComplete;

    const reader = el.shadowRoot?.querySelector('#reader') as HTMLElement;

    // Wide: the reader is inset by the drawer's width, so they sit side by side.
    reader.getBoundingClientRect();
    expect(getComputedStyle(reader).marginLeft).to.equal('320px');

    // Narrow: no room for a column, so the drawer covers a full-width reader.
    el.style.width = '400px';
    reader.getBoundingClientRect();
    expect(getComputedStyle(reader).marginLeft).to.equal('0px');

    // And back, to show the query tracks the frame rather than latching.
    el.style.width = '900px';
    reader.getBoundingClientRect();
    expect(getComputedStyle(reader).marginLeft).to.equal('320px');
  });

  test('the breakpoint follows the component width, not the viewport', async () => {
    // Two navigators in one document share a viewport, so any difference
    // between them can only come from their own widths — which is what a
    // container query buys over a media query.
    const wide = await fixture<IAItemNavigator>(
      html`<ia-item-navigator
        style="display: block; width: 900px; --item-navigator-animation-timing: 0ms;"
        .menuContents=${[provider('files')]}
      ></ia-item-navigator>`,
    );
    const narrow = await fixture<IAItemNavigator>(
      html`<ia-item-navigator
        style="display: block; width: 380px; --item-navigator-animation-timing: 0ms;"
        .menuContents=${[provider('files')]}
      ></ia-item-navigator>`,
    );
    wide.menuOpened = true;
    narrow.menuOpened = true;
    await Promise.all([wide.updateComplete, narrow.updateComplete]);

    const readerOf = (el: IAItemNavigator) =>
      el.shadowRoot?.querySelector('#reader') as HTMLElement;

    readerOf(wide).getBoundingClientRect();
    expect(getComputedStyle(readerOf(wide)).marginLeft).to.equal('320px');
    expect(getComputedStyle(readerOf(narrow)).marginLeft).to.equal('0px');
  });

  describe('theater inset while the rail floats over it', () => {
    const theaterPadding = async (style: string, open = false) => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator
          style="display: block; width: 900px; --item-navigator-animation-timing: 0ms; ${style}"
          .menuContents=${[provider('files')]}
          .loaded=${true}
        >
          <div slot="main">theater</div>
        </ia-item-navigator>`,
      );
      el.menuOpened = open;
      await el.updateComplete;
      const theater = el.shadowRoot?.querySelector(
        '#reader > *',
      ) as HTMLElement;
      const rail = el.shadowRoot?.querySelector(
        '[part="minimized-menu"]',
      ) as HTMLElement;
      return {
        padding: getComputedStyle(theater).paddingLeft,
        railWidth: getComputedStyle(rail).width,
      };
    };

    test('pads the theater by the rail width by default', async () => {
      const { padding, railWidth } = await theaterPadding('');
      expect(padding).to.equal('42px');
      expect(railWidth).to.equal('42px');
    });

    test('follows a custom rail width unless told otherwise', async () => {
      const { padding, railWidth } = await theaterPadding(
        '--item-navigator-menu-margin: 56px;',
      );
      expect(padding).to.equal('56px');
      expect(railWidth).to.equal('56px');
    });

    test('--item-navigator-theater-inset: 0 lets the theater run under the rail, which keeps its width', async () => {
      const { padding, railWidth } = await theaterPadding(
        '--item-navigator-theater-inset: 0px;',
      );
      expect(padding).to.equal('0px');
      expect(railWidth).to.equal('42px');
    });

    test('the inset only applies while the drawer is closed', async () => {
      const { padding } = await theaterPadding(
        '--item-navigator-theater-inset: 30px;',
        true,
      );
      expect(padding).to.equal('0px');
    });
  });

  test('setOpenMenu toggles the selected panel on repeat selection', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );

    el.setOpenMenu(new CustomEvent('x', { detail: { id: 'share' } }) as never);
    expect(el.openMenu).to.equal('share');

    el.setOpenMenu(new CustomEvent('x', { detail: { id: 'share' } }) as never);
    expect(el.openMenu).to.equal(undefined);
  });

  test('openShortcut opens the drawer at the requested menu', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );

    el.openShortcut('contents');
    expect(el.openMenu).to.equal('contents');
    expect(el.menuOpened).to.equal(true);
  });

  describe('opening straight to a panel', () => {
    const navigatorWith = async (menus: string[]) => {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator></ia-item-navigator>`,
      );
      el.menuContents = menus.map(id => provider(id));
      await el.updateComplete;
      return el;
    };

    test('marks the drawer as entering so the panel rides in', async () => {
      const el = await navigatorWith(['contents']);

      el.openShortcut('contents');
      await el.updateComplete;

      // The panel is nested in the drawer, so sliding both would compound
      // their transforms; the marker tells the panel to hold still.
      expect(el.menuClass).to.contain('drawer-entering');
    });

    test('leaves the panel free to animate when the drawer is already open', async () => {
      const el = await navigatorWith(['contents', 'share']);
      el.openShortcut('contents');
      await el.updateComplete;

      // A second shortcut with the drawer already open is a panel change, not
      // a drawer opening, so the panel should slide across as usual.
      el.openShortcut('share');
      await el.updateComplete;
      expect(el.menuClass).to.not.contain('drawer-entering');
    });

    test.each([
      [
        'selecting another channel',
        (el: IAItemNavigator) =>
          el.setOpenMenu(
            new CustomEvent('menuTypeSelected', {
              detail: { id: 'share' },
            }) as never,
          ),
      ],
      ['closing the panel', (el: IAItemNavigator) => el.closeSidePanel()],
      ['closing the drawer', (el: IAItemNavigator) => el.closeMenu()],
    ])('%s clears the marker', async (_label, act) => {
      const el = await navigatorWith(['contents', 'share']);
      el.openShortcut('contents');
      await el.updateComplete;
      expect(el.menuClass).to.contain('drawer-entering');

      // Nothing waits on the drawer's transitionend to clear this — a
      // zero-duration transition never fires one, which would strand the
      // marker on and suppress the panel's animation for good.
      act(el);
      await el.updateComplete;
      expect(el.menuClass).to.not.contain('drawer-entering');
    });
  });

  test('closeSidePanel clears the open channel but leaves the drawer open', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    el.menuContents = [provider('contents')];
    el.openShortcut('contents');
    await el.updateComplete;
    expect(el.openMenu).to.equal('contents');
    expect(el.menuOpened).to.equal(true);

    el.closeSidePanel();
    expect(el.openMenu).to.equal(undefined);
    // The sub-panel closing must not close the drawer itself.
    expect(el.menuOpened).to.equal(true);
  });

  test("the slider's menuPanelClosed event clears openMenu without closing the drawer", async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    el.menuContents = [provider('contents')];
    el.openShortcut('contents');
    await el.updateComplete;

    const slider = el.shadowRoot?.querySelector('ia-itemnav-menu-slider');
    slider?.dispatchEvent(
      new CustomEvent('menuPanelClosed', {
        detail: { id: 'contents' },
        bubbles: true,
        composed: true,
      }),
    );
    await el.updateComplete;

    expect(el.openMenu).to.equal(undefined);
    expect(el.menuOpened).to.equal(true);
  });

  test('a channel can be reopened after its sub-panel is closed', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    el.menuContents = [provider('contents'), provider('share')];
    el.openShortcut('share');
    await el.updateComplete;

    el.closeSidePanel();
    await el.updateComplete;
    expect(el.openMenu).to.equal(undefined);

    // Reopening the same channel works because openMenu was cleared in sync.
    el.openShortcut('share');
    expect(el.openMenu).to.equal('share');
    expect(el.menuOpened).to.equal(true);
  });

  test('takes the identifier straight from the attribute', async () => {
    // A plain string needs no converter, which is why the attribute and the
    // property agree without one.
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator identifier="an-item"></ia-item-navigator>`,
    );
    expect(el.identifier).to.equal('an-item');
  });

  test('loadingStateUpdated defaults a missing loaded flag to false', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator loaded></ia-item-navigator>`,
    );
    expect(el.loaded).to.equal(true);
    el.loadingStateUpdated(new CustomEvent('x', { detail: {} }) as never);
    expect(el.loaded).to.equal(false);
  });

  test('re-dispatches slotChange for the main slot too', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    const listener = vi.fn();
    el.addEventListener('slotChange', listener);

    const mainSlot = el.shadowRoot?.querySelector(
      'slot[name="main"]',
    ) as HTMLSlotElement;
    mainSlot.dispatchEvent(new Event('slotchange'));

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0][0].detail.type).to.equal('main');
  });

  test('the header slot tracks its content, margins included', async () => {
    // The navigator used to measure the slotted header and write the height
    // back as an inline style. `offsetHeight` excludes margins, so a header
    // with vertical margins was under-sized and its bottom margin overlapped
    // the reader. The slot sizes itself now, so the margin is part of the box.
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator loaded>
        <div slot="header">
          <div style="height: 15px; margin: 12px 0">header</div>
        </div>
        <div slot="main">theater</div>
      </ia-item-navigator>`,
    );
    await el.updateComplete;

    const slot = el.shadowRoot?.querySelector(
      'slot[name="header"]',
    ) as HTMLElement;
    const reader = el.shadowRoot?.querySelector('#reader') as HTMLElement;

    // 15px of content plus 12px top and bottom margin.
    expect(Math.round(slot.getBoundingClientRect().height)).to.equal(39);

    // Nothing carries an imposed height any more.
    expect(slot.getAttribute('style')).to.equal(null);

    // And the header no longer bleeds into the theater below it.
    const headerBottom = slot.getBoundingClientRect().bottom;
    expect(headerBottom).to.be.at.most(reader.getBoundingClientRect().top);
  });

  test('the header slot follows a header that changes height', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator>
        <div slot="header"><div id="hdr" style="height: 20px">header</div></div>
      </ia-item-navigator>`,
    );
    await el.updateComplete;

    const slot = el.shadowRoot?.querySelector(
      'slot[name="header"]',
    ) as HTMLElement;
    expect(Math.round(slot.getBoundingClientRect().height)).to.equal(20);

    // No observer, no re-render — the slot is sized by its content.
    const inner = el.querySelector('#hdr') as HTMLElement;
    inner.style.height = '60px';
    expect(Math.round(slot.getBoundingClientRect().height)).to.equal(60);
  });

  test('setMenuContents and setMenuShortcuts copy the incoming arrays', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    const contents = [provider('a'), provider('b')];
    el.setMenuContents(new CustomEvent('x', { detail: contents }) as never);
    expect(el.menuContents).to.have.lengthOf(2);
    expect(el.menuContents).to.not.equal(contents); // copied, not aliased

    const shortcuts: MenuShortcutInterface[] = [
      { id: 'a', label: 'A', icon: html`a` },
    ];
    el.setMenuShortcuts(new CustomEvent('x', { detail: shortcuts }) as never);
    expect(el.menuShortcuts).to.have.lengthOf(1);
    expect(el.menuShortcuts).to.not.equal(shortcuts);
  });

  test('manageSideMenuEvents ignores empty ids and handles open/toggle', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );

    // No menuId → no-op.
    el.manageSideMenuEvents(
      new CustomEvent('x', { detail: { menuId: '', action: 'open' } }) as never,
    );
    expect(el.menuOpened).to.equal(false);

    // action: 'open' → opens at that menu.
    el.manageSideMenuEvents(
      new CustomEvent('x', {
        detail: { menuId: 'share', action: 'open' },
      }) as never,
    );
    expect(el.openMenu).to.equal('share');
    expect(el.menuOpened).to.equal(true);

    // action: 'toggle' → sets menu and toggles the drawer (closed here).
    el.manageSideMenuEvents(
      new CustomEvent('x', {
        detail: { menuId: 'about', action: 'toggle' },
      }) as never,
    );
    expect(el.openMenu).to.equal('about');
    expect(el.menuOpened).to.equal(false);

    // An unrecognized action is a no-op (neither open nor toggle).
    el.manageSideMenuEvents(
      new CustomEvent('x', {
        detail: { menuId: 'about', action: '' },
      }) as never,
    );
    expect(el.openMenu).to.equal('about');
    expect(el.menuOpened).to.equal(false);
  });

  test('renders shortcut buttons and passes through a fullscreen shortcut', async () => {
    const el = await fixture<IAItemNavigator>(
      html`<ia-item-navigator></ia-item-navigator>`,
    );
    el.menuContents = [provider('share')];
    el.menuShortcuts = [
      { id: 'share', label: 'Share', icon: html`<span class="sc">S</span>` },
      { id: 'fullscreen', label: 'FS', icon: html`<span class="fs">F</span>` },
    ];
    await el.updateComplete;

    // The non-fullscreen shortcut becomes a button; fullscreen renders raw.
    const shareShortcut = el.shadowRoot?.querySelector(
      'button.shortcut.share',
    ) as HTMLButtonElement;
    expect(shareShortcut).to.exist;
    expect(el.shadowRoot?.querySelector('button.shortcut.fullscreen')).to.not
      .exist;
    expect(el.shadowRoot?.querySelector('.fs')).to.exist;

    // Clicking a shortcut opens the drawer at that channel.
    shareShortcut.click();
    expect(el.openMenu).to.equal('share');
    expect(el.menuOpened).to.equal(true);
  });

  describe('toggle button icon', () => {
    async function navigator(style = ''): Promise<IAItemNavigator> {
      const el = await fixture<IAItemNavigator>(
        html`<ia-item-navigator style=${style}></ia-item-navigator>`,
      );
      el.menuContents = [provider('contents')];
      await el.updateComplete;
      return el;
    }

    test('draws the ellipses glyph as inline svg at the icon size', async () => {
      const el = await navigator('--item-navigator-icon-size: 40px');
      const glyph = el.shadowRoot?.querySelector(
        'button.toggle-menu .ia-icon > svg',
      ) as SVGElement;
      expect(glyph).to.exist;
      expect(glyph.getAttribute('viewBox')).to.equal('0 0 40 40');

      // The glyph fills the ring's border box, which is the area the ring's
      // border is drawn around.
      const ring = glyph.parentElement as HTMLElement;
      const glyphBox = glyph.getBoundingClientRect();
      const ringBox = ring.getBoundingClientRect();
      expect(glyphBox.width).to.be.closeTo(ringBox.width, 0.5);
      expect(glyphBox.height).to.be.closeTo(ringBox.height, 0.5);
      expect(glyphBox.left).to.be.closeTo(ringBox.left, 0.5);
      expect(glyphBox.top).to.be.closeTo(ringBox.top, 0.5);
    });

    test('keeps the ring geometry but does not draw it', async () => {
      const el = await navigator('--item-navigator-icon-size: 40px');
      const box = el.shadowRoot?.querySelector(
        'button.toggle-menu > .ia-icon',
      ) as HTMLElement;
      const glyph = box.querySelector('svg') as SVGElement;
      const style = getComputedStyle(box);

      expect(style.borderTopWidth).to.equal('2px');
      for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
        expect(style[`border${side}Color`], side).to.equal('rgba(0, 0, 0, 0)');
      }
      // The glyph covers exactly the span's border box.
      const outer = box.getBoundingClientRect();
      const inner = glyph.getBoundingClientRect();
      expect(inner.left).to.be.closeTo(outer.left, 0.01);
      expect(inner.top).to.be.closeTo(outer.top, 0.01);
      expect(inner.width).to.be.closeTo(outer.width, 0.01);
      expect(inner.height).to.be.closeTo(outer.height, 0.01);
    });

    test('recolors the glyph with the icon color knob', async () => {
      const el = await navigator('--item-navigator-icon-color: rgb(1, 2, 3)');
      const glyph = el.shadowRoot?.querySelector(
        'button.toggle-menu .ia-icon > svg',
      ) as SVGElement;

      expect(getComputedStyle(glyph).color).to.equal('rgb(1, 2, 3)');
      expect(getComputedStyle(glyph).fill).to.equal('rgb(1, 2, 3)');
    });

    test('keeps the toggle named by its aria-label, not the decorative glyph', async () => {
      const el = await navigator();
      const button = el.shadowRoot?.querySelector('button.toggle-menu');

      expect(button?.getAttribute('aria-label')).to.equal('Open side panel');
      expect(
        button?.querySelector('svg')?.getAttribute('aria-hidden'),
      ).to.equal('true');
    });
  });
});
