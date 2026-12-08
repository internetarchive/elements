import { fixture, fixtureCleanup, waitUntil } from '@open-wc/testing-helpers';
import axe from 'axe-core';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-bookreader-shell';
import { IABookreaderShell } from './ia-bookreader-shell';
import type { IAItemNavigator } from '@src/elements/ia-item-navigator/ia-item-navigator';
import { fakeBookReader, sampleItem } from './bookreader.test-helper';
import type { FakeBookReader } from './bookreader.test-helper';

function renderShell(props: Partial<IABookreaderShell> = {}) {
  return fixture<IABookreaderShell>(html`
    <ia-bookreader-shell
      .item=${sampleItem}
      .downloadableTypes=${props.downloadableTypes ?? []}
      .bookIsRestricted=${props.bookIsRestricted ?? false}
      .isAdmin=${props.isAdmin ?? false}
      .lendingStatus=${props.lendingStatus ?? {}}
      .analytics=${props.analytics}
      .sharedObserver=${props.sharedObserver}
      .bookReaderCannotLoad=${props.bookReaderCannotLoad ?? false}
    >
      <div slot="header" id="header">header</div>
      <div slot="main"><div id="BookReader">book</div></div>
    </ia-bookreader-shell>
  `);
}

function navigator(el: IABookreaderShell): IAItemNavigator {
  return el.shadowRoot!.querySelector('ia-item-navigator')!;
}

/** Hands the shell a BookReader the way BookReader's init does. */
async function postInit(el: IABookreaderShell, br: FakeBookReader) {
  window.dispatchEvent(
    new CustomEvent('BookReader:PostInit', { detail: { props: br } }),
  );
  await el.updateComplete;
  await navigator(el).updateComplete;
}

const menuIds = (el: IABookreaderShell) => el.menuContents.map(m => m.id);

describe('IABookreaderShell', () => {
  afterEach(() => {
    fixtureCleanup();
    document.querySelectorAll('modal-manager').forEach(m => m.remove());
    vi.restoreAllMocks();
  });

  test('renders an item navigator with defaults and no menus', async () => {
    const el = await renderShell();

    expect(el).to.be.instanceOf(IABookreaderShell);
    expect(el.baseHost).to.equal('archive.org');
    expect(el.fullscreen).to.equal(false);
    expect(navigator(el).identifier).to.equal('sample-book');
    expect(el.menuContents).to.deep.equal([]);
  });

  test('passes the header and main slots through', async () => {
    const el = await renderShell();

    const names = Array.from(el.shadowRoot!.querySelectorAll('slot')).map(
      slot => slot.name,
    );
    expect(names).to.include.members(['header', 'main']);
    expect(el.querySelector('#BookReader')).to.exist;
  });

  test('has no axe violations', async () => {
    const el = await renderShell();
    await postInit(el, fakeBookReader());

    const { violations } = await axe.run(el);
    expect(violations).toEqual([]);
  });

  describe('BookReader', () => {
    test('is picked up from BookReader:PostInit', async () => {
      const el = await renderShell();
      const br = fakeBookReader();
      await postInit(el, br);

      expect(el.bookreader).to.equal(br);
      expect(br.shell).to.equal(el);
      expect(el.loaded).to.equal(true);
      expect(navigator(el).loaded).to.equal(true);
    });

    test('is picked up from the bookreader property', async () => {
      const el = await renderShell();
      const br = fakeBookReader();

      el.bookreader = br;
      await el.updateComplete;

      expect(br.shell).to.equal(el);
      expect(el.loaded).to.equal(true);
      await waitUntil(() => menuIds(el).includes('visualAdjustments'));
    });

    test('is resized once after loading', async () => {
      const el = await renderShell({
        sharedObserver: {
          addObserver: vi.fn(),
          removeObserver: vi.fn(),
          shutdown: vi.fn(),
        },
      });
      const br = fakeBookReader();

      await postInit(el, br);
      await waitUntil(
        () => (br.resize as ReturnType<typeof vi.fn>).mock.calls.length > 0,
      );

      expect(br.resize).toHaveBeenCalledOnce();
    });

    test('stops being listened to once the shell is removed', async () => {
      const el = await renderShell();
      el.remove();

      const br = fakeBookReader();
      window.dispatchEvent(
        new CustomEvent('BookReader:PostInit', { detail: { props: br } }),
      );

      expect(el.bookreader).to.equal(undefined);
      expect(br.shell).to.equal(undefined);
    });
  });

  describe('menus', () => {
    test('lists visual adjustments and share once loaded', async () => {
      const el = await renderShell();
      await postInit(el, fakeBookReader());

      expect(menuIds(el)).to.deep.equal(['visualAdjustments', 'share']);
      expect(navigator(el).menuContents).to.equal(el.menuContents);
    });

    test('has no share menu without an item', async () => {
      const el = await renderShell();
      el.item = undefined;
      await el.updateComplete;

      await postInit(el, fakeBookReader());

      expect(menuIds(el)).to.deep.equal([]);
    });

    test('puts downloads ahead of visual adjustments and share', async () => {
      const el = await renderShell({
        downloadableTypes: [['pdf', 'https://example.com/book.pdf']],
      });
      await postInit(el, fakeBookReader());

      expect(menuIds(el)).to.deep.equal([
        'downloads',
        'visualAdjustments',
        'share',
      ]);
    });

    test('adds downloads when the types arrive after loading', async () => {
      const el = await renderShell();
      await postInit(el, fakeBookReader());
      expect(menuIds(el)).to.not.include('downloads');

      el.downloadableTypes = [['epub', 'https://example.com/book.epub']];
      await el.updateComplete;

      await waitUntil(() => menuIds(el).includes('downloads'));
    });

    describe('shouldShowDownloadsMenu', () => {
      const types: [string, string][] = [['pdf', 'https://example.com/a.pdf']];

      test('is false without downloadable types', async () => {
        const el = await renderShell();
        expect(el.shouldShowDownloadsMenu()).to.equal(false);
      });

      test('is true for a book that is not restricted', async () => {
        const el = await renderShell({ downloadableTypes: types });
        expect(el.shouldShowDownloadsMenu()).to.equal(true);
      });

      test('is true for an admin of a restricted book', async () => {
        const el = await renderShell({
          downloadableTypes: types,
          bookIsRestricted: true,
          isAdmin: true,
        });
        expect(el.shouldShowDownloadsMenu()).to.equal(true);
      });

      test('is false for a restricted book with no loan', async () => {
        const el = await renderShell({
          downloadableTypes: types,
          bookIsRestricted: true,
          lendingStatus: { user_loan_record: [] },
        });
        expect(el.shouldShowDownloadsMenu()).to.equal(false);
      });

      test('is false for a restricted book on a session loan', async () => {
        const el = await renderShell({
          downloadableTypes: types,
          bookIsRestricted: true,
          lendingStatus: { user_loan_record: { type: 'SESSION_LOAN' } },
        });
        expect(el.shouldShowDownloadsMenu()).to.equal(false);
      });

      test('is true for a restricted book on a full loan', async () => {
        const el = await renderShell({
          downloadableTypes: types,
          bookIsRestricted: true,
          lendingStatus: { user_loan_record: { type: 'FULL_LOAN' } },
        });
        expect(el.shouldShowDownloadsMenu()).to.equal(true);
      });
    });

    test('lists viewable files and its shortcut for a multi-volume book', async () => {
      const el = await renderShell();
      const br = fakeBookReader({
        enableMultipleBooks: true,
        multipleBooksList: {
          by_subprefix: {
            a: {
              url_path: '/details/sample-book/a',
              image: '',
              title: 'Volume A',
              author: '',
              file_subprefix: 'a',
              file_source: 'a',
            },
          },
        },
      });

      await postInit(el, br);
      await waitUntil(() => menuIds(el).includes('volumes'));

      expect(menuIds(el)[0]).to.equal('volumes');
      expect(el.menuShortcuts.map(s => s.id)).to.deep.equal(['volumes']);
      expect(el.menuContents[0].label).to.equal('Viewable files (1)');
    });

    test('lets a plugin register a menu and its shortcut', async () => {
      const el = await renderShell();
      const br = fakeBookReader();
      await postInit(el, br);

      const shell = br.shell as IABookreaderShell;
      shell.menuProviders.chapters = {
        id: 'chapters',
        label: 'Table of Contents',
        icon: html`<span>toc</span>`,
        component: html`<p>chapters</p>`,
      };
      shell.addMenuShortcut('chapters');
      shell.updateMenuContents();
      await el.updateComplete;

      expect(menuIds(el)).to.deep.equal([
        'chapters',
        'visualAdjustments',
        'share',
      ]);
      expect(el.menuShortcuts.map(s => s.id)).to.deep.equal(['chapters']);
    });

    test('keeps a plugin menu when the shell rebuilds its own', async () => {
      const el = await renderShell();
      await postInit(el, fakeBookReader());
      el.menuProviders.chapters = {
        id: 'chapters',
        label: 'Table of Contents',
        icon: html``,
      };

      el.signedIn = true;
      await el.updateComplete;

      await waitUntil(() => menuIds(el).includes('chapters'));
    });

    test("orders menus by the shell's order and puts unknown ones last", async () => {
      const el = await renderShell({
        downloadableTypes: [['pdf', '#']],
      });
      await postInit(el, fakeBookReader());
      const icon = html``;
      for (const id of ['experiments', 'translate', 'chapters', 'mystery']) {
        el.menuProviders[id] = { id, label: id, icon };
      }
      el.menuProviders.empty = null as never;

      el.updateMenuContents();

      expect(menuIds(el)).to.deep.equal([
        'chapters',
        'translate',
        'downloads',
        'visualAdjustments',
        'share',
        'experiments',
        'mystery',
      ]);
    });

    test('orders shortcuts and ignores ones without a provider', async () => {
      const el = await renderShell();
      const icon = html``;
      el.menuProviders.chapters = { id: 'chapters', label: 'C', icon };
      el.menuProviders.volumes = { id: 'volumes', label: 'V', icon };

      el.addMenuShortcut('chapters');
      el.addMenuShortcut('volumes');
      el.addMenuShortcut('volumes');
      el.addMenuShortcut('nothing-here');

      expect(el.menuShortcuts.map(s => s.id)).to.deep.equal([
        'volumes',
        'chapters',
      ]);

      el.removeMenuShortcut('volumes');
      expect(el.menuShortcuts.map(s => s.id)).to.deep.equal(['chapters']);
    });

    test('opens a menu panel in the navigator', async () => {
      const el = await renderShell();
      await postInit(el, fakeBookReader());

      el.updateSideMenu('share', 'open');
      await navigator(el).updateComplete;

      expect(navigator(el).menuOpened).to.equal(true);
      expect(navigator(el).openMenu).to.equal('share');

      el.updateSideMenu('', 'open');
      el.updateSideMenu('share', 'close');
      await navigator(el).updateComplete;
      expect(navigator(el).menuOpened).to.equal(false);
    });

    test('ignores a search toggle when there is no search menu', async () => {
      const el = await renderShell();
      await postInit(el, fakeBookReader());

      window.dispatchEvent(new CustomEvent('BookReader:ToggleSearchMenu'));
      await navigator(el).updateComplete;

      expect(navigator(el).menuOpened).to.equal(false);
    });

    test('toggles the search menu when a search menu is registered', async () => {
      const el = await renderShell();
      await postInit(el, fakeBookReader());
      el.menuProviders.search = {
        id: 'search',
        label: 'Search',
        icon: html``,
        component: html``,
      };
      el.updateMenuContents();
      await navigator(el).updateComplete;

      window.dispatchEvent(new CustomEvent('BookReader:ToggleSearchMenu'));
      await navigator(el).updateComplete;

      expect(navigator(el).menuOpened).to.equal(true);
      expect(navigator(el).openMenu).to.equal('search');
    });
  });

  describe('fullscreen', () => {
    async function toggleFullscreen(
      el: IABookreaderShell,
      br: FakeBookReader,
      fullscreen: boolean,
    ) {
      br.fullscreen = fullscreen;
      window.dispatchEvent(
        new CustomEvent('BookReader:fullscreenToggled', {
          detail: { props: br },
        }),
      );
      await el.updateComplete;
      await navigator(el).updateComplete;
    }

    test('reflects BookReader and fires fullscreenStateUpdated', async () => {
      const el = await renderShell();
      const br = fakeBookReader({ enableFSLogoShortcut: true });
      await postInit(el, br);
      const stateEvent = vi.fn();
      el.addEventListener('fullscreenStateUpdated', stateEvent);

      await toggleFullscreen(el, br, true);
      expect(el.fullscreen).to.equal(true);
      expect(el.hasAttribute('fullscreen')).to.equal(true);
      expect(navigator(el).viewportInFullscreen).to.equal(true);
      expect(stateEvent.mock.calls[0][0].detail).to.deep.equal({
        fullscreen: true,
      });

      await toggleFullscreen(el, br, false);
      expect(el.hasAttribute('fullscreen')).to.equal(false);
      expect(navigator(el).viewportInFullscreen).to.equal(null);
      expect(stateEvent.mock.calls[1][0].detail).to.deep.equal({
        fullscreen: false,
      });
    });

    test('adds an exit shortcut when BookReader asks for one', async () => {
      const el = await renderShell();
      const br = fakeBookReader({ enableFSLogoShortcut: true });
      await postInit(el, br);

      await toggleFullscreen(el, br, true);
      expect(el.menuShortcuts.map(s => s.id)).to.deep.equal(['fullscreen']);

      const exit = navigator(el).shadowRoot!.querySelector<HTMLButtonElement>(
        'button[aria-label="Exit fullscreen view"]',
      );
      expect(exit).to.exist;
      exit!.click();
      expect(br.exitFullScreen).toHaveBeenCalledOnce();

      await toggleFullscreen(el, br, false);
      expect(el.menuShortcuts).to.deep.equal([]);
    });

    test('does nothing unless BookReader asks for the fullscreen shortcut', async () => {
      const el = await renderShell();
      const br = fakeBookReader();
      await postInit(el, br);
      const stateEvent = vi.fn();
      el.addEventListener('fullscreenStateUpdated', stateEvent);

      await toggleFullscreen(el, br, true);

      expect(el.fullscreen).to.equal(false);
      expect(stateEvent).not.toHaveBeenCalled();
      expect(el.menuShortcuts).to.deep.equal([]);
    });
  });

  describe('context menu', () => {
    function contextMenuOn(className: string) {
      const target = document.createElement('div');
      target.className = className;
      document.body.appendChild(target);
      const event = new MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
      });
      target.dispatchEvent(event);
      target.remove();
      return event;
    }

    test('is blocked on pages of a restricted book', async () => {
      const send_event = vi.fn();
      const el = await renderShell({
        bookIsRestricted: true,
        analytics: { send_event },
      });

      expect(contextMenuOn('BRpageimage').defaultPrevented).to.equal(true);
      expect(contextMenuOn('BRscreen').defaultPrevented).to.equal(true);
      expect(contextMenuOn('other').defaultPrevented).to.equal(false);
      expect(send_event).toHaveBeenCalledWith(
        'BookReader',
        'contextmenu-restricted',
        'BRpageimage',
      );
      el.remove();
    });

    test('is allowed for an unrestricted book, and reported', async () => {
      const send_event = vi.fn();
      const el = await renderShell({ analytics: { send_event } });

      expect(contextMenuOn('BRpageimage').defaultPrevented).to.equal(false);
      expect(send_event).toHaveBeenCalledWith(
        'BookReader',
        'contextmenu-unrestricted',
        'BRpageimage',
      );
      el.remove();
    });

    test('is not touched once the shell is removed', async () => {
      const send_event = vi.fn();
      const el = await renderShell({
        bookIsRestricted: true,
        analytics: { send_event },
      });
      el.remove();

      expect(contextMenuOn('BRpageimage').defaultPrevented).to.equal(false);
      expect(send_event).not.toHaveBeenCalled();
    });
  });

  describe('resizing', () => {
    function fakeObserver() {
      return {
        addObserver: vi.fn(),
        removeObserver: vi.fn(),
        shutdown: vi.fn(),
      };
    }

    test('watches the BookReader container and resizes on change', async () => {
      const sharedObserver = fakeObserver();
      const el = await renderShell({ sharedObserver });
      const br = fakeBookReader();
      await postInit(el, br);

      const container = el.querySelector('#BookReader');
      expect(sharedObserver.addObserver).toHaveBeenCalled();
      const { target, handler } = sharedObserver.addObserver.mock.lastCall![0];
      expect(target).to.equal(container);

      (br.resize as ReturnType<typeof vi.fn>).mockClear();
      handler.handleResize({
        target: container,
        contentRect: { width: 800, height: 600 },
      });
      expect(br.resize).toHaveBeenCalledOnce();

      // Same size again: nothing to do.
      handler.handleResize({
        target: container,
        contentRect: { width: 800, height: 600 },
      });
      expect(br.resize).toHaveBeenCalledOnce();
    });

    test('does not resize while BookReader animates', async () => {
      const sharedObserver = fakeObserver();
      const el = await renderShell({ sharedObserver });
      const br = fakeBookReader();
      await postInit(el, br);
      br.animating = true;

      const container = el.querySelector('#BookReader');
      (br.resize as ReturnType<typeof vi.fn>).mockClear();
      sharedObserver.addObserver.mock.lastCall![0].handler.handleResize({
        target: container,
        contentRect: { width: 300, height: 300 },
      });

      expect(br.resize).not.toHaveBeenCalled();
    });

    test('watches again when the shell is moved and reconnected', async () => {
      const sharedObserver = fakeObserver();
      const el = await renderShell({ sharedObserver });
      await postInit(el, fakeBookReader());
      const parent = el.parentElement!;
      sharedObserver.addObserver.mockClear();

      el.remove();
      parent.appendChild(el);

      expect(sharedObserver.addObserver).toHaveBeenCalledOnce();
      expect(sharedObserver.addObserver.mock.lastCall![0].target).to.equal(
        el.querySelector('#BookReader'),
      );
    });

    test('stops watching when the shell is removed', async () => {
      const sharedObserver = fakeObserver();
      const el = await renderShell({ sharedObserver });
      await postInit(el, fakeBookReader());

      el.remove();

      expect(sharedObserver.removeObserver).toHaveBeenCalledWith({
        target: el.querySelector('#BookReader'),
        handler: sharedObserver.addObserver.mock.lastCall![0].handler,
      });
    });
  });

  describe('modal manager', () => {
    test('uses the modal manager on the page', async () => {
      const onPage = document.createElement('modal-manager');
      document.body.appendChild(onPage);
      const el = await renderShell();

      expect(el.modal).to.equal(onPage);
      onPage.remove();
    });

    test('leaves the page alone until a reader loads, then adds one', async () => {
      document.querySelectorAll('modal-manager').forEach(m => m.remove());
      const el = await renderShell();
      expect(document.querySelector('modal-manager')).to.equal(null);
      expect(el.modal).to.equal(undefined);

      await postInit(el, fakeBookReader());

      expect(el.modal).to.equal(document.querySelector('modal-manager'));
      expect(el.modal).to.exist;
      el.modal!.remove();
    });

    test('uses the one it is given', async () => {
      const modal = document.createElement('modal-manager');
      const el = await fixture<IABookreaderShell>(
        html`<ia-bookreader-shell .modal=${modal}></ia-bookreader-shell>`,
      );

      expect(el.modal).to.equal(modal);
    });
  });

  describe('layout', () => {
    test('--br-height sets the height of the reader area', async () => {
      const el = await fixture<IABookreaderShell>(html`
        <ia-bookreader-shell style="--br-height: 420px">
          <div slot="main">
            <div id="BookReader" style="height: 100%"></div>
          </div>
        </ia-bookreader-shell>
      `);
      el.loaded = true;
      await el.updateComplete;
      await navigator(el).updateComplete;

      expect(navigator(el).getBoundingClientRect().height).to.equal(420);
      const pages = el.querySelector('#BookReader')!.getBoundingClientRect();
      expect(pages.height).to.be.greaterThan(300);
      expect(pages.width).to.be.greaterThan(100);
    });

    test('fills the viewport in fullscreen', async () => {
      const el = await renderShell();
      const br = fakeBookReader({ enableFSLogoShortcut: true });
      await postInit(el, br);
      br.fullscreen = true;
      window.dispatchEvent(
        new CustomEvent('BookReader:fullscreenToggled', {
          detail: { props: br },
        }),
      );
      await el.updateComplete;
      await navigator(el).updateComplete;

      const rect = navigator(el).getBoundingClientRect();
      expect(rect.width).to.equal(window.innerWidth);
      expect(rect.height).to.equal(window.innerHeight);
    });
  });

  describe('a book that cannot load', () => {
    test('shows the cover image in place of the reader', async () => {
      const el = await renderShell({ bookReaderCannotLoad: true });

      const img = el.shadowRoot!.querySelector('img.cover-img');
      expect(img?.getAttribute('src')).to.equal(
        'https://archive.org/services/img/sample-book',
      );
      expect(el.shadowRoot!.querySelector('slot[name="main"]')).to.not.exist;
    });
  });
});
