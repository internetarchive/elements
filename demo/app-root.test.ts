import { fixture, fixtureCleanup, waitUntil } from '@open-wc/testing-helpers';
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
  vi,
} from 'vitest';
import { html } from 'lit';

// The demo's stylesheet, applied only by the tests that need the real layout.
import demoCss from './index.css?raw';

import type { AppRoot } from './app-root';
import { NARROW_VIEWPORT, NAV_TIERS } from './app-root';
import { ELEMENT_GROUPS, OTHER_GROUP, SERVICE_GROUPS } from './nav-groups';
import { NAV_SORT_KEY } from './nav-sort';
import './app-root';
import {
  type DemoLocale,
  setLocale,
  writeLocaleToUrl,
} from './demo-localization';
import type { IAPlaybackControls } from '@src/elements/ia-playback-controls/ia-playback-controls';

/**
 * Sets the hash without firing hashchange, so a fixture created afterwards
 * picks it up as its initial view.
 */
function setHash(hash: string) {
  window.history.replaceState(null, '', hash);
}

function clearHash() {
  window.history.replaceState(
    null,
    '',
    window.location.pathname + window.location.search,
  );
}

function anchorIds(el: AppRoot): string[] {
  return Array.from(el.querySelectorAll('.ia-anchor')).map(anchor => anchor.id);
}

/** The sidebar link the scroll spy currently marks, by href. */
function inViewHref(el: AppRoot): string | null {
  const marked = el.querySelector('.ia-elem-link.in-view');
  return marked ? marked.getAttribute('href') : null;
}

function scrollToAnchor(el: AppRoot, id: string) {
  el.querySelector(`#${id}`)?.scrollIntoView();
}

function navToggle(el: AppRoot): HTMLButtonElement {
  return el.querySelector('#ia-nav-toggle') as HTMLButtonElement;
}

function sidebar(el: AppRoot): HTMLElement {
  return el.querySelector('#ia-sidebar') as HTMLElement;
}

type MediaListener = (event: MediaQueryListEvent) => void;

// Taken before any test spies on it, so a stub installed over another stub
// still passes other queries through to the browser.
const realMatchMedia = window.matchMedia.bind(window);

/**
 * Pins the demo's narrow-viewport query, and hands back a way to flip it the
 * way a real resize would. Install it before the fixture, since the opening
 * state is read as the element is built. Every other query goes through to
 * the real matchMedia, so nothing a story asks about changes.
 */
function stubNarrowViewport(narrow: boolean) {
  const real = realMatchMedia;
  const listeners = new Set<MediaListener>();
  let matches = narrow;

  vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => {
    if (query !== NARROW_VIEWPORT) return real(query);
    return {
      media: query,
      get matches() {
        return matches;
      },
      addEventListener(
        _type: string,
        listener: MediaListener,
        options?: AddEventListenerOptions,
      ) {
        listeners.add(listener);
        options?.signal?.addEventListener('abort', () =>
          listeners.delete(listener),
        );
      },
      removeEventListener(_type: string, listener: MediaListener) {
        listeners.delete(listener);
      },
    } as unknown as MediaQueryList;
  });

  return {
    /** Crosses the breakpoint, as dragging a window narrower would. */
    set(next: boolean) {
      matches = next;
      for (const listener of listeners) {
        listener({
          matches: next,
          media: NARROW_VIEWPORT,
        } as MediaQueryListEvent);
      }
    },
  };
}

// The same story modules the demo loads, so a test can wait on the loads
// themselves.
const storyLoaders = import.meta.glob([
  '../src/elements/**/*-story.ts',
  '../src/labs/**/*-story.ts',
  '../src/services/**/*-story.ts',
]);

/**
 * Waits for every story to have settled and the page to have grown past the
 * viewport, then parks the scroll at the top with the spy marking the first
 * element. Nothing about the scroll spy holds before that.
 *
 * Each story requests an update as it lands, and any still in flight would
 * rebuild the scroll spy on its own, hiding whether the thing under test
 * rebuilt it. How long the modules take to load depends on the machine, and
 * on a cold dev server on a loaded CI runner it varies a lot. So they're
 * loaded once up front, in a hook, and a story that fails to import fails
 * there with its own error. By the time a test gets here the app only needs a
 * turn or two to render them.
 */
async function settleScrollSpy(el: AppRoot, firstId: string) {
  await waitUntil(
    () => el.querySelectorAll('.ia-story-message').length === 0,
    'the stories loaded but the demo is still showing a loading message',
    { timeout: 5_000 },
  );
  await el.updateComplete;

  // Loaded stories are also what make the page taller than the viewport.
  // Without that, scrolling is a no-op and the assertions that follow would
  // blame the scroll spy for a page that simply never moved.
  await waitUntil(
    () => document.documentElement.scrollHeight > window.innerHeight,
    'the page never grew tall enough to scroll',
  );

  // The otp-input story puts focus in its first field as it loads, which
  // scrolls the page down to it. Start from the top instead, so the spy has
  // the first element to mark.
  window.scrollTo({ top: 0 });
  await waitUntil(
    () => inViewHref(el) === `#${firstId}`,
    'the scroll spy never marked the first element',
  );
}

const appRoot = () => fixture<AppRoot>(html`<app-root></app-root>`);

function barButton(el: AppRoot, which: 'prev' | 'name' | 'next') {
  return el.querySelector(`#ia-bar-${which}`) as HTMLButtonElement;
}

function picker(el: AppRoot): HTMLDialogElement {
  return el.querySelector('#ia-picker') as HTMLDialogElement;
}

/** The picker's element entries, in order, leaving out "Show all elements". */
function pickerEntries(el: AppRoot): HTMLAnchorElement[] {
  return Array.from(
    el.querySelectorAll<HTMLAnchorElement>(
      '#ia-picker .ia-pick:not(.ia-pick-all)',
    ),
  );
}

/** Every element's anchor id, in the order the bar steps through them. */
function entryIds(el: AppRoot): string[] {
  return pickerEntries(el).map(link =>
    (link.getAttribute('href') ?? '').slice(1),
  );
}

/**
 * Waits for the picker's close to land. A dialog fires `close` as a task of
 * its own after `close()` returns, and that event is where the demo tidies up.
 */
async function pickerClosed(el: AppRoot) {
  await waitUntil(
    () => barButton(el, 'name').getAttribute('aria-expanded') === 'false',
    'the picker never finished closing',
  );
}

async function openPicker(el: AppRoot) {
  barButton(el, 'name').click();
  await el.updateComplete;
  expect(picker(el).open, 'the picker never opened').to.be.true;
}

/** Applies the demo's real stylesheet for one test, returning its remover. */
function applyDemoCss(): () => void {
  const style = document.createElement('style');
  style.textContent = demoCss;
  document.head.append(style);
  return () => style.remove();
}

describe('AppRoot', () => {
  beforeAll(async () => {
    await Promise.all(Object.values(storyLoaders).map(load => load()));
  });

  // The desktop layout unless a test says otherwise, since the test browser's
  // own width would otherwise decide which layout every test gets.
  beforeEach(() => {
    stubNarrowViewport(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    fixtureCleanup();
    clearHash();
    // Tests that scroll would otherwise leave the next one part-way down.
    window.scrollTo({ top: 0 });
  });

  describe('all-elements view', () => {
    test('renders every element when there is no hash', async () => {
      const el = await appRoot();

      const ids = anchorIds(el);
      expect(ids.length).to.be.greaterThan(1);
      expect(ids).to.include('elem-ia-button');
    });

    test('marks the all-elements button as the current view', async () => {
      const el = await appRoot();

      const allLink = el.querySelector('#ia-all-link') as HTMLElement;
      expect(allLink.classList.contains('current')).to.be.true;
      expect(allLink.getAttribute('aria-current')).to.equal('page');
    });

    test('marks the scrolled-to element in-view rather than current', async () => {
      const el = await appRoot();

      await waitUntil(
        () => el.querySelector('.ia-elem-link.in-view'),
        'the scroll spy never marked an element',
      );

      const inView = el.querySelectorAll('.ia-elem-link.in-view');
      expect(inView.length).to.equal(1);
      expect(inView[0].getAttribute('aria-current')).to.equal('location');
      // `current` stays reserved for the view you're on, which here is the
      // all-elements button, so the two never wear the same treatment.
      expect(el.querySelectorAll('.ia-elem-link.current').length).to.equal(0);
    });

    test('marks the last element once the page is scrolled past it to the bottom', async () => {
      // The demo stylesheet's bottom padding is what lets the page scroll the
      // last element clear off the top.
      const removeCss = applyDemoCss();
      try {
        const el = await appRoot();
        const ids = anchorIds(el);
        const lastId = ids[ids.length - 1];
        await settleScrollSpy(el, ids[0]);

        window.scrollTo({ top: document.documentElement.scrollHeight });
        const last = el.querySelector(`#${lastId}`) as HTMLElement;
        expect(
          last.getBoundingClientRect().bottom,
          'the last element is still on screen, so this proves nothing',
        ).to.be.at.most(0);
        await waitUntil(
          () => inViewHref(el) === `#${lastId}`,
          `the scroll spy marked ${inViewHref(el)} rather than the last element`,
        );
      } finally {
        removeCss();
      }
    });

    test('keeps the page at the top when a story focuses its element on load', async () => {
      // ia-otp-input focuses its first box as it renders, and
      // ia-userlist-settings its name field a task after, either of which
      // would scroll the page down to it before the reader has done anything.
      const removeCss = applyDemoCss();
      try {
        const el = await appRoot();
        await waitUntil(
          () =>
            el
              .querySelector('ia-otp-input-story')
              ?.shadowRoot?.querySelector('ia-otp-input')
              ?.shadowRoot?.querySelector('input'),
          '<ia-otp-input> never rendered',
        );
        await waitUntil(
          () =>
            el
              .querySelector('ia-userlist-settings-story')
              ?.shadowRoot?.querySelector('ia-userlist-settings')
              ?.shadowRoot?.querySelector('#name'),
          '<ia-userlist-settings> never rendered',
        );
        // Its focus waits a task, and the focus scroll's scroll event comes a
        // frame after that.
        await new Promise(r => setTimeout(r));
        await new Promise(r => requestAnimationFrame(() => setTimeout(r)));

        expect(window.scrollY).to.equal(0);
        expect(
          el.querySelector('#ia-content')?.contains(document.activeElement),
        ).to.be.false;
      } finally {
        removeCss();
      }
    });

    test('lists the services in their own sidebar group, after the elements', async () => {
      const el = await appRoot();

      const headings = Array.from(sidebar(el).querySelectorAll('h2')).map(
        h => h.textContent,
      );
      expect(headings).to.deep.equal([
        'Production-Ready',
        'Labs 🧪',
        'Services',
      ]);
      const ids = anchorIds(el);
      expect(ids.indexOf('elem-field-parsers')).to.be.greaterThan(
        ids.indexOf('elem-ia-button'),
      );
    });

    test('splits each section of the sidebar into named groups', async () => {
      const el = await appRoot();

      // Each heading in document order, so the nesting shows: a section's
      // groups come under it, and Labs, with one entry, isn't split up.
      const headings = Array.from(sidebar(el).querySelectorAll('h2, h3')).map(
        h => `${h.tagName} ${h.textContent?.trim()}`,
      );
      expect(headings).to.deep.equal([
        'H2 Production-Ready',
        ...Object.keys(ELEMENT_GROUPS).map(name => `H3 ${name}`),
        'H2 Labs 🧪',
        'H2 Services',
        ...Object.keys(SERVICE_GROUPS).map(name => `H3 ${name}`),
      ]);
    });

    test('lists each group’s entries under its heading, by name', async () => {
      const el = await appRoot();

      const media = Array.from(sidebar(el).querySelectorAll('h3')).find(
        h => h.textContent?.trim() === 'Media',
      );
      const list = media?.nextElementSibling;
      expect(list?.tagName).to.equal('UL');
      const names = Array.from(
        list?.querySelectorAll('li > a .ia-entry-name') ?? [],
      ).map(name => name.textContent?.trim());
      expect(names).to.deep.equal([
        'Audio element',
        'Image viewer',
        'Playback controls',
        'Radio player',
        'Scrubber bar',
        'Transcript view',
        'Waveform progress',
      ]);
    });

    test('labels the sidebar and keeps every element link in a list', async () => {
      const el = await appRoot();

      expect(sidebar(el).getAttribute('aria-label')).to.equal('Elements');
      const links = sidebar(el).querySelectorAll('.ia-elem-link');
      expect(links.length).to.be.greaterThan(0);
      for (const link of links) {
        expect(link.parentElement?.tagName, link.textContent ?? '').to.equal(
          'LI',
        );
      }
    });

    test('shows each element by its tag with a readable name', async () => {
      const el = await appRoot();
      const entry = (tag: string) => {
        const link = sidebar(el).querySelector(`a[href="#elem-${tag}"]`);
        return [
          link?.querySelector('.ia-entry-tag')?.textContent?.trim(),
          link?.querySelector('.ia-entry-name')?.textContent?.trim(),
        ];
      };

      expect(entry('ia-otp-input')).to.deep.equal([
        '<ia-otp-input>',
        'OTP input',
      ]);
      expect(entry('ia-button')).to.deep.equal(['<ia-button>', 'Button']);
    });

    test('lays the stories out in the same order as the sidebar', async () => {
      const el = await appRoot();

      const navOrder = Array.from(
        sidebar(el).querySelectorAll('.ia-elem-link'),
      ).map(a => (a.getAttribute('href') ?? '').slice(1));
      expect(anchorIds(el)).to.deep.equal(navOrder);
    });

    test('falls back to every element when the hash names an unknown one', async () => {
      setHash('#elem-not-a-real-element');
      const el = await appRoot();

      expect(anchorIds(el).length).to.be.greaterThan(1);
    });

    test('falls back to every element for a hash without the elem- prefix', async () => {
      setHash('#some-other-anchor');
      const el = await appRoot();

      expect(anchorIds(el).length).to.be.greaterThan(1);
    });
  });

  describe('focused view', () => {
    test('renders a service named in the hash on its own', async () => {
      setHash('#elem-field-parsers');
      const el = await appRoot();

      expect(anchorIds(el)).to.deep.equal(['elem-field-parsers']);
      expect(el.querySelector('#ia-content h2')?.textContent?.trim()).to.equal(
        'Service',
      );
    });

    test('renders only the element named in the hash', async () => {
      setHash('#elem-ia-button');
      const el = await appRoot();

      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);
    });

    test('loads the focused story and lets it upgrade', async () => {
      setHash('#elem-ia-button');
      const el = await appRoot();

      // Loading the story is a lazy import, which a busy CI runner can take
      // more than the default second over.
      await waitUntil(
        () => el.querySelector('ia-button-story'),
        '<ia-button-story> was never rendered',
        { timeout: 5000 },
      );
      expect(customElements.get('ia-button-story')).to.exist;
    });

    test('marks only the focused element as the current view', async () => {
      setHash('#elem-ia-button');
      const el = await appRoot();

      const current = el.querySelectorAll('#ia-sidebar .ia-elem-link.current');
      expect(current.length).to.equal(1);
      expect(current[0].getAttribute('href')).to.equal('#elem-ia-button');
      expect(current[0].getAttribute('aria-current')).to.equal('page');
      // Nothing is merely scrolled to when only one element is on the page.
      expect(el.querySelectorAll('.ia-elem-link.in-view').length).to.equal(0);
    });

    test('does not mark the all-elements button', async () => {
      setHash('#elem-ia-button');
      const el = await appRoot();

      const allLink = el.querySelector('#ia-all-link') as HTMLElement;
      expect(allLink.classList.contains('current')).to.be.false;
      expect(allLink.getAttribute('aria-current')).to.equal('false');
    });
  });

  describe('navigation', () => {
    test('narrows to one element and back again as the hash changes', async () => {
      const el = await appRoot();
      expect(anchorIds(el).length).to.be.greaterThan(1);

      window.location.hash = '#elem-ia-button';
      await waitUntil(
        () => anchorIds(el).length === 1,
        'never narrowed to the focused element',
      );
      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);

      window.location.hash = '';
      await waitUntil(
        () => anchorIds(el).length > 1,
        'never returned to the all-elements view',
      );
    });

    test('stays on the focused element when the skip link is followed', async () => {
      setHash('#elem-ia-button');
      const el = await appRoot();
      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);

      window.location.hash = '#ia-content';
      await new Promise(resolve => setTimeout(resolve, 50));
      await el.updateComplete;
      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);
    });

    test('keeps following the hash after a disconnect and reconnect', async () => {
      const el = await appRoot();
      const parent = el.parentElement as HTMLElement;

      parent.removeChild(el);
      parent.appendChild(el);
      await el.updateComplete;

      window.location.hash = '#elem-ia-button';
      await waitUntil(
        () => anchorIds(el).length === 1,
        'hash navigation stopped working after reconnecting',
      );
      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);
    });

    test('keeps the scroll spy working after reconnecting with no hash change', async () => {
      const el = await appRoot();
      const parent = el.parentElement as HTMLElement;
      const ids = anchorIds(el);
      const firstId = ids[0];

      // Every story has to have settled before the disconnect below.
      await settleScrollSpy(el, firstId);

      // Move the highlight off the first element, so a spy that comes back
      // dead is distinguishable from one that never had to do anything. How
      // far down the last anchor gets depends on the page height, so this only
      // asserts the highlight moved, not where it landed.
      scrollToAnchor(el, ids[ids.length - 1]);
      expect(window.scrollY, 'the page did not scroll').to.be.greaterThan(0);
      await waitUntil(
        () => inViewHref(el) !== `#${firstId}`,
        'the scroll spy never followed the scroll away from the first element',
      );

      parent.removeChild(el);
      parent.appendChild(el);
      await el.updateComplete;

      window.scrollTo({ top: 0 });
      // Reconnecting rebuilds the spy for every story on the page, which a
      // busy CI runner can take more than the default second over.
      await waitUntil(
        () => inViewHref(el) === `#${firstId}`,
        'the scroll spy stopped following the scroll after reconnecting',
        { timeout: 5000 },
      );
    });

    test('picks up a hash that changed while it was detached', async () => {
      const el = await appRoot();
      const parent = el.parentElement as HTMLElement;

      parent.removeChild(el);
      setHash('#elem-ia-button');
      parent.appendChild(el);
      await el.updateComplete;

      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);
    });

    test('sidebar links address each element by hash', async () => {
      const el = await appRoot();

      const hrefs = Array.from(el.querySelectorAll('#ia-sidebar a')).map(link =>
        link.getAttribute('href'),
      );
      expect(hrefs[0]).to.equal('#');
      expect(hrefs).to.include('#elem-ia-button');
    });
  });

  describe('locale switch', () => {
    afterEach(async () => {
      // The configured locale and the URL param both outlive the fixture, so
      // a test that switches to another locale would otherwise leak into whatever
      // runs next in this file.
      await setLocale('en');
      writeLocaleToUrl('en');
    });

    function backButtonLabel(el: AppRoot): string | null | undefined {
      const controls = el
        .querySelector('ia-playback-controls-story')
        ?.shadowRoot?.querySelector<IAPlaybackControls>('ia-playback-controls');
      return controls?.shadowRoot
        ?.getElementById('back-btn')
        ?.getAttribute('aria-label');
    }

    test('the EN/ES control switches a loaded element to Spanish live', async () => {
      setHash('#elem-ia-playback-controls');
      const el = await appRoot();

      await waitUntil(
        () => el.querySelector('ia-playback-controls-story'),
        '<ia-playback-controls-story> was never rendered',
      );
      await waitUntil(
        () => backButtonLabel(el) != null,
        'the playback controls never rendered their back button',
      );
      expect(backButtonLabel(el)).to.equal('Skip back ten seconds');

      const esButton = el.querySelector('#ia-locale-es') as HTMLButtonElement;
      esButton.click();

      await waitUntil(
        () => backButtonLabel(el) === 'Retroceder diez segundos',
        'the playback controls never switched to Spanish',
      );
      expect(esButton.getAttribute('aria-pressed')).to.equal('true');
    });

    test('a ?lang=es deep link starts the demo in Spanish', async () => {
      window.history.replaceState(
        null,
        '',
        '?lang=es#elem-ia-playback-controls',
      );
      const el = await appRoot();

      await waitUntil(
        () => backButtonLabel(el) === 'Retroceder diez segundos',
        'the deep link never put the playback controls in Spanish',
      );
    });

    test('the FR button switches a loaded element to French live', async () => {
      setHash('#elem-ia-playback-controls');
      const el = await appRoot();
      await waitUntil(
        () => backButtonLabel(el) != null,
        'the playback controls never rendered their back button',
      );

      const frButton = el.querySelector('#ia-locale-fr') as HTMLButtonElement;
      frButton.click();

      await waitUntil(
        () => backButtonLabel(el) === 'Reculer de dix secondes',
        'the playback controls never switched to French',
      );
      expect(frButton.getAttribute('aria-pressed')).to.equal('true');
      const esButton = el.querySelector('#ia-locale-es') as HTMLButtonElement;
      expect(esButton.getAttribute('aria-pressed')).to.equal('false');
    });

    test('switching from Spanish to French loads the French strings', async () => {
      setHash('#elem-ia-playback-controls');
      const el = await appRoot();
      await waitUntil(
        () => backButtonLabel(el) != null,
        'the playback controls never rendered their back button',
      );

      (el.querySelector('#ia-locale-es') as HTMLButtonElement).click();
      await waitUntil(
        () => backButtonLabel(el) === 'Retroceder diez segundos',
        'the playback controls never switched to Spanish',
      );
      (el.querySelector('#ia-locale-fr') as HTMLButtonElement).click();
      await waitUntil(
        () => backButtonLabel(el) === 'Reculer de dix secondes',
        'the playback controls never moved from Spanish to French',
      );
    });

    test('a ?lang=fr deep link starts the demo in French', async () => {
      window.history.replaceState(
        null,
        '',
        '?lang=fr#elem-ia-playback-controls',
      );
      const el = await appRoot();

      await waitUntil(
        () => backButtonLabel(el) === 'Reculer de dix secondes',
        'the deep link never put the playback controls in French',
      );
    });

    test('a quick EN click after ES wins, even if the Spanish load resolves later', async () => {
      setHash('#elem-ia-playback-controls');
      const el = await appRoot();
      await waitUntil(
        () => backButtonLabel(el) != null,
        'the playback controls never rendered their back button',
      );

      // Neither await is started before the next fires, the way two quick
      // clicks would land. Spanish has to come over the network while
      // English is already loaded, so the ES call is still the one in
      // flight when the EN call starts.
      const setLocaleOnEl = (
        el as unknown as { _setLocale(locale: DemoLocale): Promise<void> }
      )._setLocale.bind(el);
      const first = setLocaleOnEl('es');
      const second = setLocaleOnEl('en');
      await Promise.all([first, second]);

      expect(backButtonLabel(el)).to.equal('Skip back ten seconds');
      const enButton = el.querySelector('#ia-locale-en') as HTMLButtonElement;
      expect(enButton.getAttribute('aria-pressed')).to.equal('true');
    });

    test('moves into the bottom bar on a narrow viewport', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();

      expect(el.querySelector('#ia-bar #ia-locale-switch')).to.exist;
      expect(el.querySelector('#ia-picker #ia-locale-switch')).to.not.exist;
      expect(el.querySelector('#ia-content-header #ia-locale-switch')).to.not
        .exist;
    });
  });

  describe('sidebar toggle', () => {
    test('starts with the sidebar up on a wide viewport', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();

      expect(sidebar(el).hidden).to.be.false;
      expect(navToggle(el).getAttribute('aria-expanded')).to.equal('true');
      expect(navToggle(el).textContent?.trim()).to.equal('Hide nav');
    });

    test('names the sidebar it controls', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();

      expect(navToggle(el).getAttribute('aria-controls')).to.equal(
        'ia-sidebar',
      );
      expect(sidebar(el).id).to.equal('ia-sidebar');
    });

    test('hides the sidebar, and brings it back, as it is pressed', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();

      navToggle(el).click();
      await el.updateComplete;
      expect(sidebar(el).hidden).to.be.true;
      expect(navToggle(el).getAttribute('aria-expanded')).to.equal('false');

      navToggle(el).click();
      await el.updateComplete;
      expect(sidebar(el).hidden).to.be.false;
      expect(navToggle(el).getAttribute('aria-expanded')).to.equal('true');
    });

    test('takes the hidden sidebar out of the page, not just out of sight', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();
      navToggle(el).click();
      await el.updateComplete;

      // Offscreening it instead would leave every link in the tab order.
      expect(getComputedStyle(sidebar(el)).display).to.equal('none');

      const link = el.querySelector('#ia-all-link') as HTMLElement;
      link.focus();
      expect(document.activeElement).to.not.equal(link);
    });

    test('keeps focus out of the sidebar as it is hidden', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();

      const link = el.querySelector('#ia-sidebar .ia-elem-link') as HTMLElement;
      link.focus();
      expect(document.activeElement).to.equal(link);

      navToggle(el).click();
      await el.updateComplete;

      // Leaving it on the link would put focus on a `display: none` element,
      // which the browser drops to the body.
      expect(document.activeElement).to.equal(navToggle(el));
      expect(sidebar(el).hidden).to.be.true;
    });

    test('leaves the sidebar up after a link is picked on a wide viewport', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();

      const link = el.querySelector('#ia-sidebar .ia-elem-link') as HTMLElement;
      link.click();
      await el.updateComplete;

      expect(sidebar(el).hidden).to.be.false;
    });

    test('follows the viewport until the toggle has been used', async () => {
      const viewport = stubNarrowViewport(false);
      const el = await appRoot();
      expect(sidebar(el).hidden).to.be.false;

      // Narrow, the phone layout takes over and the sidebar goes altogether.
      viewport.set(true);
      await el.updateComplete;
      expect(el.querySelector('#ia-sidebar')).to.not.exist;

      viewport.set(false);
      await el.updateComplete;
      expect(sidebar(el).hidden).to.be.false;
    });

    test('stops following the viewport once the toggle has been used', async () => {
      const viewport = stubNarrowViewport(false);
      const el = await appRoot();

      navToggle(el).click();
      await el.updateComplete;
      expect(sidebar(el).hidden).to.be.true;

      // A window dragged narrow and back would otherwise undo the choice.
      viewport.set(true);
      await el.updateComplete;
      viewport.set(false);
      await el.updateComplete;

      expect(sidebar(el).hidden).to.be.true;
    });

    test('still follows the hash while the sidebar is hidden', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();
      navToggle(el).click();
      await el.updateComplete;
      expect(sidebar(el).hidden).to.be.true;

      window.location.hash = '#elem-ia-button';
      await waitUntil(
        () => anchorIds(el).length === 1,
        'hash navigation stopped working with the sidebar hidden',
      );
      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);
    });

    test('keeps the scroll spy working once the sidebar is hidden', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();
      const ids = anchorIds(el);
      const firstId = ids[0];

      await settleScrollSpy(el, firstId);

      navToggle(el).click();
      await el.updateComplete;
      expect(sidebar(el).hidden).to.be.true;

      // Hiding the sidebar reflows the content it is measuring against, and
      // the marks it writes stay in the hidden sidebar to be read back.
      scrollToAnchor(el, ids[ids.length - 1]);
      expect(window.scrollY, 'the page did not scroll').to.be.greaterThan(0);
      await waitUntil(
        () => inViewHref(el) !== `#${firstId}`,
        'the scroll spy stopped following the scroll after the nav was hidden',
      );
    });
  });

  describe('phone layout', () => {
    test('opens on the first element when there is no hash', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();

      const [first] = entryIds(el);
      expect(anchorIds(el)).to.deep.equal([first]);
      // Written back, so the address bar can be shared as it stands.
      expect(window.location.hash).to.equal(`#${first}`);
    });

    test('keeps the element the hash names', async () => {
      setHash('#elem-ia-button');
      stubNarrowViewport(true);
      const el = await appRoot();

      expect(anchorIds(el)).to.deep.equal(['elem-ia-button']);
    });

    test('swaps the sidebar and its toggle for the bar and picker', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();

      expect(el.querySelector('#ia-bar')).to.exist;
      expect(el.querySelector('#ia-picker')).to.exist;
      expect(el.querySelector('#ia-sidebar')).to.not.exist;
      expect(el.querySelector('#ia-nav-toggle')).to.not.exist;
    });

    test('renders neither the bar nor the picker on desktop', async () => {
      stubNarrowViewport(false);
      const el = await appRoot();

      expect(el.querySelector('#ia-bar')).to.not.exist;
      expect(el.querySelector('#ia-picker')).to.not.exist;
      expect(el.querySelector('#ia-sidebar')).to.exist;
    });

    test('steps forward to the next element through the hash', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      const [first, second] = entryIds(el);
      expect(anchorIds(el)).to.deep.equal([first]);

      barButton(el, 'next').click();
      await waitUntil(
        () => window.location.hash === `#${second}`,
        'the next arrow never moved the hash',
      );
      await waitUntil(
        () => anchorIds(el)[0] === second,
        'the page never showed the next element',
      );
    });

    test('steps back to the previous element through the hash', async () => {
      stubNarrowViewport(true);
      const probe = await appRoot();
      const [first, second] = entryIds(probe);
      fixtureCleanup();

      setHash(`#${second}`);
      const el = await appRoot();
      barButton(el, 'prev').click();
      await waitUntil(
        () => window.location.hash === `#${first}`,
        'the previous arrow never moved the hash',
      );
    });

    test('disables back on the first element and forward on the last', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      const ids = entryIds(el);
      const last = ids[ids.length - 1];

      expect(barButton(el, 'prev').getAttribute('aria-disabled')).to.equal(
        'true',
      );
      barButton(el, 'prev').click();
      await new Promise(resolve => setTimeout(resolve, 50));
      expect(window.location.hash, "back didn't stay put").to.equal(
        `#${ids[0]}`,
      );

      window.location.hash = `#${last}`;
      await waitUntil(
        () => anchorIds(el)[0] === last,
        'never reached the last element',
      );
      expect(barButton(el, 'next').getAttribute('aria-disabled')).to.equal(
        'true',
      );
      expect(barButton(el, 'prev').getAttribute('aria-disabled')).to.equal(
        'false',
      );
      barButton(el, 'next').click();
      await new Promise(resolve => setTimeout(resolve, 50));
      // No wrapping round to the first element.
      expect(window.location.hash, "forward didn't stay put").to.equal(
        `#${last}`,
      );
    });

    test('names the current element on the picker button', async () => {
      setHash('#elem-ia-button');
      stubNarrowViewport(true);
      const el = await appRoot();

      expect(barButton(el, 'name').getAttribute('aria-label')).to.equal(
        'Choose element, current: Button',
      );
    });

    test('opens the picker with focus on the current element', async () => {
      setHash('#elem-ia-button');
      stubNarrowViewport(true);
      const el = await appRoot();

      await openPicker(el);

      expect(barButton(el, 'name').getAttribute('aria-expanded')).to.equal(
        'true',
      );
      const active = document.activeElement;
      expect(active?.getAttribute('href')).to.equal('#elem-ia-button');
      // Not the search field, which would bring up a phone's keyboard.
      expect(active?.id).to.not.equal('ia-picker-search');
    });

    test('closes the picker from its close button and hands focus back', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      await openPicker(el);

      (el.querySelector('#ia-picker-close') as HTMLButtonElement).click();
      await pickerClosed(el);

      expect(picker(el).open).to.be.false;
      expect(document.activeElement).to.equal(barButton(el, 'name'));
      expect(barButton(el, 'name').getAttribute('aria-expanded')).to.equal(
        'false',
      );
    });

    test('closes the picker on Escape', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      await openPicker(el);

      // Escape on a modal dialog is a close request, and this is the same
      // request without the key: it runs the dialog's cancel and close steps.
      picker(el).requestClose();
      await pickerClosed(el);

      expect(picker(el).open).to.be.false;
      expect(document.activeElement).to.equal(barButton(el, 'name'));
    });

    test('closes the picker on a tap outside the sheet', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      const hash = window.location.hash;
      await openPicker(el);

      // The browser dispatches a tap on the backdrop to the dialog itself.
      picker(el).dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await pickerClosed(el);

      expect(picker(el).open).to.be.false;
      expect(window.location.hash, 'a dismissal is not a pick').to.equal(hash);
    });

    test('leaves the picker open for a tap inside the sheet', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      await openPicker(el);

      (el.querySelector('.ia-picker-head') as HTMLElement).click();
      await el.updateComplete;

      expect(picker(el).open).to.be.true;
    });

    test('filters the list by name or tag as you type', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      await openPicker(el);
      const search = el.querySelector('#ia-picker-search') as HTMLInputElement;
      const filterTo = async (value: string) => {
        search.value = value;
        search.dispatchEvent(new Event('input'));
        await el.updateComplete;
      };
      const pickedNames = () =>
        pickerEntries(el).map(link =>
          link.querySelector('.ia-entry-name')?.textContent?.trim(),
        );
      const headings = () =>
        Array.from(el.querySelectorAll('#ia-picker h3, #ia-picker h4')).map(
          h => `${h.tagName} ${h.textContent?.trim()}`,
        );

      await filterTo('OTP');
      expect(pickedNames()).to.deep.equal(['OTP input', 'OTP form']);
      // A group or section with nothing left in it drops its heading too.
      expect(headings()).to.deep.equal([
        'H3 Production-Ready',
        'H4 Inputs',
        'H4 Forms',
      ]);

      // The tag works too, for anyone who knows the element by it.
      await filterTo('ia-sr-only');
      expect(pickedNames()).to.deep.equal(['Screen-reader-only text']);

      // So does a group's name, which brings the whole group.
      await filterTo('media');
      expect(pickedNames()).to.have.length(ELEMENT_GROUPS.Media.length);
      expect(headings()).to.deep.equal(['H3 Production-Ready', 'H4 Media']);

      search.value = 'no-such-element';
      search.dispatchEvent(new Event('input'));
      await el.updateComplete;
      expect(pickerEntries(el)).to.have.length(0);
      expect(el.querySelector('.ia-picker-empty')).to.exist;
    });

    test('starts the next open with the whole list', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      const total = pickerEntries(el).length;
      await openPicker(el);
      const search = el.querySelector('#ia-picker-search') as HTMLInputElement;
      search.value = 'otp';
      search.dispatchEvent(new Event('input'));
      await el.updateComplete;

      (el.querySelector('#ia-picker-close') as HTMLButtonElement).click();
      await pickerClosed(el);
      await openPicker(el);

      expect(search.value).to.equal('');
      expect(pickerEntries(el)).to.have.length(total);
    });

    test('goes to a picked element and closes the picker', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      await openPicker(el);

      (
        el.querySelector(
          '#ia-picker a[href="#elem-ia-combo-box"]',
        ) as HTMLElement
      ).click();
      await el.updateComplete;

      expect(picker(el).open).to.be.false;
      await waitUntil(
        () => anchorIds(el)[0] === 'elem-ia-combo-box',
        'the picked element never showed',
      );
      expect(window.location.hash).to.equal('#elem-ia-combo-box');
    });

    test('shows every element from the picker', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      expect(anchorIds(el)).to.have.length(1);
      await openPicker(el);

      (el.querySelector('#ia-picker .ia-pick-all') as HTMLElement).click();
      await waitUntil(
        () => anchorIds(el).length > 1,
        'never switched to the all-elements view',
      );
      expect(picker(el).open).to.be.false;
    });

    test('keeps the bar on screen and clear of the page end, scrolled to the bottom', async () => {
      const removeCss = applyDemoCss();
      try {
        setHash('#elem-ia-radio-player');
        stubNarrowViewport(true);
        const el = await appRoot();
        // Laid out at a phone's width, as the stubbed viewport claims, so the
        // story runs long enough to scroll past.
        el.style.width = '375px';
        await waitUntil(
          () => el.querySelector('ia-radio-player-story'),
          '<ia-radio-player-story> was never rendered',
        );
        await waitUntil(
          () => document.documentElement.scrollHeight > window.innerHeight * 2,
          'the page never grew long enough to test scrolling on',
        );

        window.scrollTo({ top: document.documentElement.scrollHeight });
        await waitUntil(() => window.scrollY > 0, 'the page never scrolled');

        const bar = (
          el.querySelector('#ia-bar') as HTMLElement
        ).getBoundingClientRect();
        expect(bar.top, 'the bar scrolled off the top').to.be.at.least(0);
        expect(bar.bottom, 'the bar sits below the screen').to.be.at.most(
          window.innerHeight + 1,
        );
        // On top of whatever is underneath it, not covered by it.
        const next = barButton(el, 'next').getBoundingClientRect();
        const hit = document.elementFromPoint(
          next.left + next.width / 2,
          next.top + next.height / 2,
        );
        expect(hit?.closest('#ia-bar-next')).to.equal(barButton(el, 'next'));
        // The end of the element's page can be scrolled out from under it.
        const story = (
          el.querySelector('#elem-ia-radio-player') as HTMLElement
        ).getBoundingClientRect();
        expect(story.bottom).to.be.at.most(bar.top);
      } finally {
        removeCss();
      }
    });

    test('keeps the bar and picker full size under a 10px root font', async () => {
      const removeCss = applyDemoCss();
      const root = document.documentElement;
      const setupRootSize = root.style.fontSize;
      try {
        stubNarrowViewport(true);
        const el = await appRoot();

        /** Every control's height and text size, at the current root size. */
        const measure = async () => {
          await openPicker(el);
          const controls = [
            barButton(el, 'prev'),
            barButton(el, 'name'),
            barButton(el, 'next'),
            ...Array.from(
              el.querySelectorAll<HTMLElement>('#ia-bar .ia-locale-btn'),
            ),
            el.querySelector('#ia-picker-close') as HTMLElement,
            el.querySelector('#ia-picker-search') as HTMLElement,
            ...Array.from(
              el.querySelectorAll<HTMLElement>('#ia-picker .ia-pick'),
            ),
          ];
          const sizes = controls.map(control => ({
            height: control.getBoundingClientRect().height,
            font: getComputedStyle(control).fontSize,
          }));
          (el.querySelector('#ia-picker-close') as HTMLButtonElement).click();
          await pickerClosed(el);
          return sizes;
        };

        // The test setup already sets a 10px root, so measure the browser
        // default explicitly.
        root.style.fontSize = '100%';
        const atDefault = await measure();
        // What a story does to suit an element sized for archive.org's root.
        root.style.fontSize = '10px';
        const atTenPx = await measure();

        expect(atTenPx).to.deep.equal(atDefault);
        for (const { height } of atTenPx) {
          expect(height, 'a tap target under 44px').to.be.at.least(44);
        }
      } finally {
        root.style.fontSize = setupRootSize;
        removeCss();
      }
    });

    test('keeps a demo wider than the phone from pushing the bar off screen', async () => {
      const removeCss = applyDemoCss();
      try {
        stubNarrowViewport(true);
        const el = await appRoot();
        // On the page, app-root sits right in the body and its content column
        // is one of the body's flex items. The fixture wraps it in a div of its
        // own, which would otherwise be the flex item, sized to fit the demo.
        (el.parentElement as HTMLElement).style.display = 'contents';
        // Stands in for a demo that lays itself out wider than the screen.
        const wide = document.createElement('div');
        wide.style.width = `${window.innerWidth * 2}px`;
        wide.style.height = '10px';
        el.querySelector('#ia-content')?.append(wide);

        const root = document.documentElement;
        expect(root.scrollWidth, 'the page scrolls sideways').to.be.at.most(
          root.clientWidth,
        );
        // Which is what keeps the bar to the width, and so the bottom, of
        // the screen rather than of a wider viewport laid out around the demo.
        const bar = (
          el.querySelector('#ia-bar') as HTMLElement
        ).getBoundingClientRect();
        expect(bar.width).to.equal(root.clientWidth);
      } finally {
        removeCss();
      }
    });
  });

  describe('sort switch', () => {
    beforeEach(() => window.localStorage.removeItem(NAV_SORT_KEY));
    // Unmocked first, since one test blocks storage and this runs before the
    // outer afterEach that would otherwise restore it.
    afterEach(() => {
      vi.restoreAllMocks();
      window.localStorage.removeItem(NAV_SORT_KEY);
    });

    const sortButton = (scope: ParentNode, sort: 'category' | 'alpha') =>
      scope.querySelector(
        `.ia-sort-btn[data-sort="${sort}"]`,
      ) as HTMLButtonElement;

    const pressed = (scope: ParentNode) =>
      Array.from(scope.querySelectorAll('.ia-sort-btn')).map(
        b => `${b.textContent?.trim()} ${b.getAttribute('aria-pressed')}`,
      );

    async function sortBy(
      el: AppRoot,
      scope: ParentNode,
      sort: 'category' | 'alpha',
    ) {
      sortButton(scope, sort).click();
      await el.updateComplete;
    }

    /** Each sidebar section's tags, in order, keyed by its heading. */
    const sidebarTags = (el: AppRoot) =>
      Array.from(sidebar(el).querySelectorAll('h2')).map(h2 => {
        const tags: string[] = [];
        let node = h2.nextElementSibling;
        while (node && node.tagName !== 'H2') {
          node
            .querySelectorAll('.ia-elem-link')
            .forEach(a => tags.push((a.getAttribute('href') ?? '').slice(6)));
          node = node.nextElementSibling;
        }
        return [h2.textContent, tags] as const;
      });

    test('starts in categories, with that button pressed', async () => {
      const el = await appRoot();

      expect(pressed(sidebar(el))).to.deep.equal([
        'Category true',
        'A–Z false',
      ]);
      expect(sidebar(el).querySelectorAll('h3').length).to.be.greaterThan(0);
    });

    test('A–Z lists each section by tag with no group headings', async () => {
      const el = await appRoot();
      await sortBy(el, sidebar(el), 'alpha');

      expect(pressed(sidebar(el))).to.deep.equal([
        'Category false',
        'A–Z true',
      ]);
      expect(sidebar(el).querySelectorAll('h3').length).to.equal(0);
      const sections = sidebarTags(el);
      // Still split into the same sections, each one plainly alphabetical.
      expect(sections.map(([heading]) => heading)).to.deep.equal([
        'Production-Ready',
        'Labs 🧪',
        'Services',
      ]);
      for (const [heading, tags] of sections) {
        expect(tags, heading ?? '').to.deep.equal(
          [...tags].sort((a, b) => a.localeCompare(b)),
        );
      }
      // Grouped, Actions leads with ia-book-actions; A–Z starts at the top
      // of the alphabet instead.
      expect(sections[0][1][0]).to.equal('ia-audio-element');
    });

    test('puts the page in the same order as the sidebar either way', async () => {
      const el = await appRoot();
      const navOrder = () =>
        Array.from(sidebar(el).querySelectorAll('.ia-elem-link')).map(a =>
          (a.getAttribute('href') ?? '').slice(1),
        );
      const grouped = anchorIds(el);
      expect(grouped).to.deep.equal(navOrder());

      await sortBy(el, sidebar(el), 'alpha');
      expect(anchorIds(el)).to.deep.equal(navOrder());
      expect(anchorIds(el), 'the sort changed nothing').to.not.deep.equal(
        grouped,
      );
    });

    test('moves each story rather than rebuilding it', async () => {
      const el = await appRoot();
      await waitUntil(
        () => el.querySelector('ia-button-story'),
        '<ia-button-story> was never rendered',
        { timeout: 5000 },
      );
      const story = el.querySelector('ia-button-story');

      await sortBy(el, sidebar(el), 'alpha');
      expect(el.querySelector('ia-button-story')).to.equal(story);
    });

    test('remembers A–Z, and forgets the choice going back', async () => {
      const el = await appRoot();
      await sortBy(el, sidebar(el), 'alpha');
      expect(window.localStorage.getItem(NAV_SORT_KEY)).to.equal('alpha');
      fixtureCleanup();

      const again = await appRoot();
      expect(pressed(sidebar(again))[1]).to.equal('A–Z true');
      await sortBy(again, sidebar(again), 'category');
      expect(window.localStorage.getItem(NAV_SORT_KEY)).to.equal(null);
    });

    test('ignores a remembered value it does not know', async () => {
      window.localStorage.setItem(NAV_SORT_KEY, 'by-colour');
      const el = await appRoot();

      expect(pressed(sidebar(el))[0]).to.equal('Category true');
    });

    test('still sorts when storage is blocked', async () => {
      const blocked = () => {
        throw new DOMException('blocked', 'SecurityError');
      };
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(blocked);
      const el = await appRoot();

      await sortBy(el, sidebar(el), 'alpha');
      expect(pressed(sidebar(el))[1]).to.equal('A–Z true');
      expect(sidebar(el).querySelectorAll('h3').length).to.equal(0);
    });

    test('keeps the element being read in view when the page reorders', async () => {
      const removeCss = applyDemoCss();
      try {
        const el = await appRoot();
        const firstId = anchorIds(el)[0];
        await settleScrollSpy(el, firstId);
        // Part way down, where the two orders put different elements.
        scrollToAnchor(el, 'elem-ia-reviews');
        await waitUntil(
          () => inViewHref(el) !== `#${firstId}`,
          'the scroll spy never moved off the first element',
        );
        const reading = inViewHref(el) as string;
        const before = anchorIds(el).indexOf(reading.slice(1));

        await sortBy(el, sidebar(el), 'alpha');
        expect(
          anchorIds(el).indexOf(reading.slice(1)),
          'this element sits at the same place in both orders, so it proves nothing',
        ).to.not.equal(before);
        await waitUntil(
          () => inViewHref(el) === reading,
          `after sorting, the scroll spy marked ${inViewHref(el)}, not ${reading}`,
        );
        // Where a jump to it would put it: the top, less the anchor's own
        // scroll margin.
        const anchor = el.querySelector(reading) as HTMLElement;
        const margin = parseFloat(getComputedStyle(anchor).scrollMarginTop);
        expect(
          Math.abs(anchor.getBoundingClientRect().top - margin),
          `${reading} isn't at the top`,
        ).to.be.below(2);
      } finally {
        removeCss();
      }
    });

    test('the phone picker has the switch and follows it', async () => {
      stubNarrowViewport(true);
      const el = await appRoot();
      await openPicker(el);
      const sheet = picker(el);

      expect(pressed(sheet)).to.deep.equal(['Category true', 'A–Z false']);
      expect(sheet.querySelectorAll('h4').length).to.be.greaterThan(0);

      await sortBy(el, sheet, 'alpha');
      expect(sheet.querySelectorAll('h4').length).to.equal(0);
      expect(picker(el).open, 'sorting closed the picker').to.be.true;
    });

    test('the phone arrows step in A–Z order', async () => {
      window.localStorage.setItem(NAV_SORT_KEY, 'alpha');
      stubNarrowViewport(true);
      const el = await appRoot();
      const [first, second] = entryIds(el);
      // A–Z opens on the first tag alphabetically, not the first group's.
      expect(first).to.equal('elem-ia-audio-element');

      barButton(el, 'next').click();
      await waitUntil(
        () => window.location.hash === `#${second}`,
        'the next arrow never moved the hash',
      );
      expect(second).to.equal('elem-ia-book-actions');
    });

    test('the picker filter works in A–Z too', async () => {
      window.localStorage.setItem(NAV_SORT_KEY, 'alpha');
      stubNarrowViewport(true);
      const el = await appRoot();
      await openPicker(el);
      const search = el.querySelector('#ia-picker-search') as HTMLInputElement;

      search.value = 'otp';
      search.dispatchEvent(new Event('input'));
      await el.updateComplete;
      expect(
        pickerEntries(el).map(link =>
          link.querySelector('.ia-entry-name')?.textContent?.trim(),
        ),
      ).to.deep.equal(['OTP form', 'OTP input']);
    });
  });

  describe('sidebar resize', () => {
    const WIDTH_KEY = 'ia-elements-demo-sidebar-width';

    const resizer = (el: AppRoot) =>
      el.querySelector('#ia-sidebar-resizer') as HTMLElement;

    const pointer = (type: string, clientX: number) =>
      new PointerEvent(type, {
        clientX,
        button: 0,
        pointerId: 1,
        bubbles: true,
        cancelable: true,
      });

    const key = (el: AppRoot, name: string, shiftKey = false) => {
      resizer(el).dispatchEvent(
        new KeyboardEvent('keydown', {
          key: name,
          shiftKey,
          bubbles: true,
          cancelable: true,
        }),
      );
    };

    // The sidebar is held to 35% of the window, so pin a window wide enough
    // that the whole 140 to 480 range is allowed.
    beforeEach(() => {
      window.localStorage.removeItem(WIDTH_KEY);
      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1400);
    });
    afterEach(() => window.localStorage.removeItem(WIDTH_KEY));

    test('is a keyboard-reachable separator reporting its width', async () => {
      const el = await appRoot();
      const handle = resizer(el);

      expect(handle.getAttribute('role')).to.equal('separator');
      expect(handle.getAttribute('aria-orientation')).to.equal('vertical');
      expect(handle.getAttribute('aria-controls')).to.equal('ia-sidebar');
      expect(handle.tabIndex).to.equal(0);
      expect(handle.getAttribute('aria-valuenow')).to.equal('200');
      expect(handle.getAttribute('aria-valuemin')).to.equal('140');
      expect(handle.getAttribute('aria-valuemax')).to.equal('480');
    });

    test('arrow keys step the width and stay within the limits', async () => {
      const el = await appRoot();

      key(el, 'ArrowRight');
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('216');

      key(el, 'ArrowLeft', true);
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('152');

      key(el, 'Home');
      key(el, 'ArrowLeft');
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('140');

      key(el, 'End');
      key(el, 'ArrowRight');
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('480');
    });

    test('leaves browser shortcuts alone', async () => {
      const el = await appRoot();
      const event = new KeyboardEvent('keydown', {
        key: 'ArrowLeft',
        altKey: true,
        bubbles: true,
        cancelable: true,
      });
      resizer(el).dispatchEvent(event);
      await el.updateComplete;
      expect(event.defaultPrevented).to.be.false;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('200');
    });

    test('reports the width this window allows', async () => {
      window.localStorage.setItem(WIDTH_KEY, '480');
      vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(600);
      const el = await appRoot();
      expect(resizer(el).getAttribute('aria-valuemax')).to.equal('210');
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('210');
      expect(el.style.getPropertyValue('--ia-sidebar-width')).to.equal('210px');
    });

    test('closing the nav mid-drag ends the drag and keeps focus', async () => {
      const el = await appRoot();
      const handle = resizer(el);
      handle.dispatchEvent(pointer('pointerdown', 200));
      await el.updateComplete;
      expect(el.querySelector('#ia-content.ia-resizing')).to.exist;

      navToggle(el).click();
      await el.updateComplete;
      expect(el.querySelector('#ia-content.ia-resizing')).to.not.exist;

      navToggle(el).click();
      await el.updateComplete;
      resizer(el).focus();
      navToggle(el).click();
      await el.updateComplete;
      expect(document.activeElement).to.equal(navToggle(el));
    });

    test('ignores other keys', async () => {
      const el = await appRoot();
      key(el, 'a');
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('200');
    });

    test('applies the width to the sidebar through a CSS property', async () => {
      const removeCss = applyDemoCss();
      try {
        const el = await appRoot();
        key(el, 'End');
        await el.updateComplete;

        expect(el.style.getPropertyValue('--ia-sidebar-width')).to.equal(
          '480px',
        );
        expect(sidebar(el).hasAttribute('style')).to.be.false;
        expect(sidebar(el).getBoundingClientRect().width).to.be.within(1, 480);
      } finally {
        removeCss();
      }
    });

    test('dragging the edge sets the width and remembers it on release', async () => {
      const el = await appRoot();
      const handle = resizer(el);
      const left = sidebar(el).getBoundingClientRect().left;

      handle.dispatchEvent(pointer('pointerdown', left + 200));
      handle.dispatchEvent(pointer('pointermove', left + 320));
      await el.updateComplete;
      expect(handle.getAttribute('aria-valuenow')).to.equal('320');
      expect(window.localStorage.getItem(WIDTH_KEY)).to.equal(null);

      handle.dispatchEvent(pointer('pointerup', left + 320));
      await el.updateComplete;
      expect(window.localStorage.getItem(WIDTH_KEY)).to.equal('320');
    });

    test('a drag past either limit stops at it', async () => {
      const el = await appRoot();
      const handle = resizer(el);
      const left = sidebar(el).getBoundingClientRect().left;

      handle.dispatchEvent(pointer('pointerdown', left + 200));
      handle.dispatchEvent(pointer('pointermove', left + 5000));
      await el.updateComplete;
      expect(handle.getAttribute('aria-valuenow')).to.equal('480');

      handle.dispatchEvent(pointer('pointermove', left - 50));
      await el.updateComplete;
      expect(handle.getAttribute('aria-valuenow')).to.equal('140');
    });

    test('moving the pointer without pressing does nothing', async () => {
      const el = await appRoot();
      resizer(el).dispatchEvent(pointer('pointermove', 400));
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('200');
    });

    test('double-click resets to the default and forgets the width', async () => {
      const el = await appRoot();
      key(el, 'End');
      await el.updateComplete;
      expect(window.localStorage.getItem(WIDTH_KEY)).to.equal('480');

      resizer(el).dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('200');
      expect(window.localStorage.getItem(WIDTH_KEY)).to.equal(null);
    });

    test('remembers the width as a bare number across a reload', async () => {
      const first = await appRoot();
      key(first, 'End');
      await first.updateComplete;
      expect(window.localStorage.getItem(WIDTH_KEY)).to.equal('480');
      fixtureCleanup();

      const second = await appRoot();
      expect(resizer(second).getAttribute('aria-valuenow')).to.equal('480');
    });

    test('falls back to the default for a stored value that is not a number', async () => {
      window.localStorage.setItem(WIDTH_KEY, '{"width":300}');
      const el = await appRoot();
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('200');
    });

    test('clamps a stored width that is out of range', async () => {
      window.localStorage.setItem(WIDTH_KEY, '9000');
      const el = await appRoot();
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('480');
    });

    test('still works when storage is blocked', async () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new DOMException('blocked', 'SecurityError');
      });
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new DOMException('blocked', 'SecurityError');
      });
      const el = await appRoot();
      key(el, 'ArrowRight');
      await el.updateComplete;
      expect(resizer(el).getAttribute('aria-valuenow')).to.equal('216');
    });

    test('has no handle while the sidebar is hidden or in the phone layout', async () => {
      const el = await appRoot();
      navToggle(el).click();
      await el.updateComplete;
      expect(resizer(el)).to.not.exist;
      fixtureCleanup();

      stubNarrowViewport(true);
      const narrow = await appRoot();
      expect(resizer(narrow)).to.not.exist;
    });
  });
});

describe('nav groups', () => {
  const tags = NAV_TIERS.category.flatMap(tier =>
    tier.groups.flatMap(group => group.entries.map(e => e.tag)),
  );

  test('puts every element and service in a named group', () => {
    // An entry under Other is one nobody has placed yet: add it to
    // ELEMENT_GROUPS or SERVICE_GROUPS in nav-groups.ts.
    const unplaced = NAV_TIERS.category.flatMap(tier =>
      tier.groups
        .filter(group => group.name === OTHER_GROUP)
        .flatMap(group => group.entries.map(e => e.tag)),
    );
    expect(unplaced).to.deep.equal([]);
  });

  test('names only tags that have a story, each once', () => {
    const listed = [ELEMENT_GROUPS, SERVICE_GROUPS].flatMap(groups =>
      Object.values(groups).flat(),
    );
    expect(listed.filter(tag => !tags.includes(tag))).to.deep.equal([]);
    expect(listed.length).to.equal(new Set(listed).size);
  });
});
