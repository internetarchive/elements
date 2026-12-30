import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { describe, expect, test, vi } from 'vitest';

import type { IaPdfTheater } from './ia-pdf-theater';
import './ia-pdf-theater';
import type { PdfSourceFile } from './types';

const SMALL_PDF: PdfSourceFile = {
  name: 'small.pdf',
  title: 'Small PDF',
  format: 'Text PDF',
  source: 'original',
  size: 1_000_000, // 1MB
};

const LARGE_PDF: PdfSourceFile = {
  name: 'large.pdf',
  title: 'Large PDF',
  format: 'Text PDF',
  source: 'original',
  size: 15_000_000, // 15MB
};

const NON_PDF: PdfSourceFile = {
  name: 'cover.jpg',
  title: 'Cover image',
  format: 'JPEG',
  source: 'derivative',
  size: 500_000,
};

/** Populates files + itemDetails and waits for the derived state to settle. */
async function loadFiles(
  el: IaPdfTheater,
  files: PdfSourceFile[],
): Promise<void> {
  el.files = files;
  el.itemDetails = { public_metadata: { creator: 'Some Creator' } };
  await el.updateComplete;
  // `updated()` reacts to the viewableFiles change it just caused, which
  // lands on a second update cycle.
  await el.updateComplete;
}

describe('IaPdfTheater', () => {
  test('filters out non-PDF files and converts the rest to viewable files', async () => {
    const el = await fixture<IaPdfTheater>(
      html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
    );
    await loadFiles(el, [SMALL_PDF, NON_PDF, LARGE_PDF]);

    expect(el.viewableFiles).to.have.lengthOf(2);
    expect(el.viewableFiles.map(f => f.file_source)).to.deep.equal([
      'small.pdf',
      'large.pdf',
    ]);
    expect(el.viewableFiles[0].title).to.equal('Small PDF');
    expect(el.viewableFiles[0].url_path).to.equal('/details/mybook/small.pdf');
    expect(el.viewableFiles[0].raw.size).to.equal('1000000');
  });

  test('falls back to the file name when a file has no title', async () => {
    const el = await fixture<IaPdfTheater>(
      html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
    );
    await loadFiles(el, [{ ...SMALL_PDF, title: undefined }]);

    expect(el.viewableFiles[0].title).to.equal('small.pdf');
  });

  test('dispatches player-ready once the viewable files are populated', async () => {
    const el = await fixture<IaPdfTheater>(
      html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
    );
    const listener = vi.fn();
    el.addEventListener('player-ready', listener);

    await loadFiles(el, [SMALL_PDF]);

    expect(listener).toHaveBeenCalledOnce();
  });

  describe('size-gated display', () => {
    test('a file under the 9MB ceiling displays immediately, with no self-load button', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF]);

      expect(el.displayFile).to.equal(true);
      const iframe = el.shadowRoot?.querySelector('iframe');
      expect(iframe?.getAttribute('src')).to.equal(
        'https://archive.org/download/mybook/small.pdf',
      );
      expect(el.shadowRoot?.querySelector('section.self-load-pdf')).to.equal(
        null,
      );
    });

    test('a file over the 9MB ceiling withholds display behind a sized warning', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [LARGE_PDF]);

      expect(el.displayFile).to.equal(false);
      expect(
        el.shadowRoot?.querySelector('iframe')?.getAttribute('src'),
      ).to.equal('');
      const message = el.shadowRoot?.querySelector('.too-large-msg h4');
      expect(message?.textContent).to.contain('15MB');
    });

    test('"Display anyway" reveals the file', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [LARGE_PDF]);

      const button = el.shadowRoot?.querySelector('ia-button');
      button?.dispatchEvent(new Event('click', { bubbles: true }));
      await el.updateComplete;

      expect(el.displayFile).to.equal(true);
      expect(
        el.shadowRoot?.querySelector('iframe')?.getAttribute('src'),
      ).to.equal('https://archive.org/download/mybook/large.pdf');
    });
  });

  describe('menu building', () => {
    test('a single file gets only the share menu, no viewable-files shortcut', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF]);

      expect(el.menuContents.map(m => m.id)).to.deep.equal(['share']);
      expect(el.menuShortcuts).to.have.lengthOf(0);
    });

    test('multiple files add a viewable-files menu and shortcut, ahead of share', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF, LARGE_PDF]);

      expect(el.menuContents.map(m => m.id)).to.deep.equal([
        'viewable-files',
        'share',
      ]);
      expect(el.menuShortcuts.map(m => m.id)).to.deep.equal(['viewable-files']);
      expect(el.menuContents[0].label).to.equal('Viewable Files (2)');
    });

    test('the share menu panel reads the creator from itemDetails', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      el.files = [SMALL_PDF];
      el.itemDetails = {
        public_metadata: { creator: 'Jane Doe', uploader: 'uploader@x.org' },
      };
      await el.updateComplete;
      await el.updateComplete;

      const navigator = el.shadowRoot?.querySelector('ia-item-navigator') as
        | (Element & { openShortcut: (id: string) => void })
        | undefined;
      navigator?.openShortcut('share');
      await (navigator as unknown as { updateComplete: Promise<unknown> })
        .updateComplete;

      const sharePanel = navigator?.shadowRoot
        ?.querySelector('ia-itemnav-menu-slider')
        ?.shadowRoot?.querySelector('ia-itemnav-share-panel');
      expect(sharePanel).to.exist;
      expect(
        (sharePanel as HTMLElement & { creator: string }).creator,
      ).to.equal('Jane Doe');
    });

    test('the share menu panel falls back to the uploader when there is no creator', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      el.files = [SMALL_PDF];
      el.itemDetails = { public_metadata: { uploader: 'uploader@x.org' } };
      await el.updateComplete;
      await el.updateComplete;

      const navigator = el.shadowRoot?.querySelector('ia-item-navigator') as
        | (Element & { openShortcut: (id: string) => void })
        | undefined;
      navigator?.openShortcut('share');
      await (navigator as unknown as { updateComplete: Promise<unknown> })
        .updateComplete;

      const sharePanel = navigator?.shadowRoot
        ?.querySelector('ia-itemnav-menu-slider')
        ?.shadowRoot?.querySelector('ia-itemnav-share-panel');
      expect(
        (sharePanel as HTMLElement & { creator: string }).creator,
      ).to.equal('uploader@x.org');
    });
  });

  describe('active file resolution from activeFileSource', () => {
    test('an empty activeFileSource (the canonical, no-file state) selects the first file', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF, LARGE_PDF]);

      expect(
        el.shadowRoot?.querySelector('iframe')?.getAttribute('src'),
      ).to.equal('https://archive.org/download/mybook/small.pdf');
    });

    test('a non-empty activeFileSource selects that file, not the first one', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater
          identifier="mybook"
          .activeFileSource=${'large.pdf'}
        ></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF, LARGE_PDF]);

      // large.pdf is over the size ceiling, so it should be withheld — proof
      // the size gate is being evaluated against the selected file, not the
      // first one in the list.
      expect(el.displayFile).to.equal(false);
      const message = el.shadowRoot?.querySelector('.too-large-msg h4');
      expect(message?.textContent).to.contain('15MB');
    });

    test('a host page moving activeFileSource after load (e.g. on popstate) re-runs the size gate', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF, LARGE_PDF]);
      expect(el.displayFile).to.equal(true);

      el.activeFileSource = 'large.pdf';
      await el.updateComplete;

      expect(el.displayFile).to.equal(false);
    });
  });

  describe('viewable-file link interception', () => {
    test('intercepts a click on a viewable-file link, prevents navigation, and reports the new active file', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF, LARGE_PDF]);

      const listener = vi.fn();
      el.addEventListener('active-file-changed', listener);

      // The real link lives inside ia-itemnav-viewable-files-panel's shadow
      // root; a minimal stand-in element with the same tag name is enough to
      // exercise handleFileClick's composedPath check without opening the
      // full menu drawer.
      const panel = document.createElement('ia-itemnav-viewable-files-panel');
      const link = document.createElement('a');
      link.href = 'https://archive.org/details/mybook/large.pdf';
      panel.appendChild(link);
      el.appendChild(panel);

      // handleFileClick calls stopPropagation on a match, which (correctly)
      // keeps this from reaching a listener on the link itself — so read
      // defaultPrevented off the dispatched event instance directly.
      const clickEvent = new MouseEvent('click', {
        bubbles: true,
        composed: true,
        cancelable: true,
      });
      link.dispatchEvent(clickEvent);
      await el.updateComplete;

      expect(clickEvent.defaultPrevented).to.equal(true);
      expect(el.activeFileSource).to.equal('large.pdf');
      // pdf-theater doesn't touch the URL itself — it only reports the pick,
      // leaving a host page's own adapter to translate it into its own URL
      // scheme (offshoot's is `/details/:identifier/:fileSource`).
      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0][0].detail).to.deep.equal({
        identifier: 'mybook',
        fileSource: 'large.pdf',
      });
    });

    test('ignores clicks on links outside the viewable-files panel', async () => {
      const el = await fixture<IaPdfTheater>(
        html`<ia-pdf-theater identifier="mybook"></ia-pdf-theater>`,
      );
      await loadFiles(el, [SMALL_PDF]);

      const listener = vi.fn();
      el.addEventListener('active-file-changed', listener);

      const link = document.createElement('a');
      link.href = 'https://archive.org/details/mybook/small.pdf';
      el.appendChild(link);

      const clickEvent = new MouseEvent('click', {
        bubbles: true,
        composed: true,
        cancelable: true,
      });
      link.dispatchEvent(clickEvent);
      await el.updateComplete;

      expect(clickEvent.defaultPrevented).to.equal(false);
      expect(listener).not.toHaveBeenCalled();
    });
  });
});
