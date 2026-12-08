import type { Mock } from 'vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { html } from 'lit';
import { fixture } from '@open-wc/testing-helpers';
import type { IAMusicPhotoViewer } from './ia-music-photo-viewer';
import './ia-music-photo-viewer';
import { linerNotesManifestStub } from './test-utils/liner-notes-stub';
import { BookReaderClass } from './test-utils/bookreader-stub';

afterEach(async () => {
  // let any pending BookReader init finish before the test ends
  await new Promise(resolve => {
    setTimeout(resolve, 20);
  });
  vi.restoreAllMocks();
});

describe('`<ia-music-photo-viewer>`', () => {
  describe('Dispatches Events', () => {
    it('dispatches `coverImageLoaded`', async () => {
      const listenerStub = vi.fn();
      await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer
          .linerNotesManifest=${linerNotesManifestStub}
          .bookReaderConstructor=${BookReaderClass}
          .itemIdentifier=${linerNotesManifestStub.metadata.identifier}
          .itemMd=${linerNotesManifestStub.metadata}
          @coverImageLoaded=${(e: CustomEvent) => {
            listenerStub();

            expect(e.detail.height).to.exist;
            expect(e.detail.width).to.exist;
            expect(listenerStub.mock.calls.length).to.equal(1);
          }}
        ></ia-music-photo-viewer>`,
      );
    });
  });
  describe('Event Listeners', () => {
    it('listens for `BookReader:PostInit`', async () => {
      await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer></ia-music-photo-viewer>`,
      );

      const mockBr = new BookReaderClass();
      mockBr.jumpToIndex = vi.fn();
      mockBr.resize = vi.fn();
      const mockPostInitEvent = new CustomEvent('BookReader:PostInit', {
        detail: {
          props: mockBr,
        },
      });
      window.dispatchEvent(mockPostInitEvent);

      await new Promise(resolve => setTimeout(resolve, 1200));

      expect((mockBr.jumpToIndex as Mock).mock.calls.length).to.equal(1);
      expect((mockBr.resize as Mock).mock.calls.length).to.equal(1);
    });
    describe('listens for `BookReader:fullscreenToggled', () => {
      it('tells us when `fullscreenOpened` or `fullscreenClosed`', async () => {
        const mockBr = new BookReaderClass();
        mockBr.isFullscreen = () => true;
        const yesFullscreenListener = vi.fn();
        const noFullscreenListener = vi.fn();
        const el = await fixture<IAMusicPhotoViewer>(
          html`<ia-music-photo-viewer
            .bookreader=${mockBr}
            .linerNotesManifest=${linerNotesManifestStub}
            .bookReaderConstructor=${BookReaderClass}
            .itemIdentifier=${linerNotesManifestStub.metadata.identifier}
            .itemMd=${linerNotesManifestStub.metadata}
            @fullscreenOpened=${() => yesFullscreenListener()}
            @fullscreenClosed=${() => noFullscreenListener()}
          ></ia-music-photo-viewer>`,
        );

        window.dispatchEvent(new Event('BookReader:fullscreenToggled'));
        await el.updateComplete;

        expect(yesFullscreenListener.mock.calls.length).to.equal(1);
        expect(noFullscreenListener).not.toHaveBeenCalled();

        mockBr.isFullscreen = () => false;
        window.dispatchEvent(new Event('BookReader:fullscreenToggled'));
        await el.updateComplete;

        expect(noFullscreenListener.mock.calls.length).to.equal(1);
        expect(yesFullscreenListener.mock.calls.length).to.equal(1);
      });
    });
  });
  describe('Defaults', () => {
    it('Displays `<ia-music-image-placeholder>` with attribute flag `noimageavailable`', async () => {
      const el = await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer noimageavailable></ia-music-photo-viewer>`,
      );

      expect(el.shadowRoot).to.exist;
      expect(el.shadowRoot?.querySelector('div.no-images')).to.exist;
      expect(
        el.shadowRoot
          ?.querySelector('div.no-images')
          ?.querySelector('ia-music-image-placeholder'),
      ).to.exist;
      expect(
        el.shadowRoot
          ?.querySelector('ia-music-image-placeholder')
          ?.shadowRoot?.querySelector('.audio-icon svg'),
      ).to.exist;
    });
  });

  describe('Rendering with Liner Notes', () => {
    it('starts with album cover button', async () => {
      const el = await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer
          .linerNotesManifest=${linerNotesManifestStub}
          .bookReaderConstructor=${BookReaderClass}
          .itemIdentifier=${linerNotesManifestStub.metadata.identifier}
          .itemMd=${linerNotesManifestStub.metadata}
        ></ia-music-photo-viewer>`,
      );

      expect(el.shadowRoot?.querySelector('button.click-for-photos')).to.exist;
      expect(
        el.shadowRoot
          ?.querySelector('button.click-for-photos')
          ?.querySelector('img'),
      ).to.exist;
      expect(
        el.shadowRoot
          ?.querySelector('button.click-for-photos')
          ?.querySelector('#see-more-cta'),
      ).to.exist;
      expect(
        el.shadowRoot
          ?.querySelector('button.click-for-photos')
          ?.querySelector('span.sr-only'),
      ).to.exist;
    });
    it('Toggling bookreader view', async () => {
      const listenerStub = vi.fn();
      const el = await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer
          .linerNotesManifest=${linerNotesManifestStub}
          .bookReaderConstructor=${BookReaderClass}
          .itemIdentifier=${linerNotesManifestStub.metadata.identifier}
          .itemMd=${linerNotesManifestStub.metadata}
          @fullscreenClosed=${() => listenerStub()}
        ></ia-music-photo-viewer>`,
      );

      expect(el.showAllPhotos).to.be.false;

      const coverButton = el.shadowRoot?.querySelector(
        'button.click-for-photos',
      ) as HTMLButtonElement;
      expect(coverButton).to.exist;

      coverButton?.click();
      await el.updateComplete;

      expect(el.showAllPhotos).to.be.true;

      // dispatches event when fullscreen mode is being closed
      window.dispatchEvent(new Event('BookReader:fullscreenToggled'));
      await el.updateComplete;
      el.fullscreenActive = true;
      await el.updateComplete;
      expect(el.fullscreenActive).to.be.true; // confirm that fullscreen state is on
      expect(el.showAllPhotos).to.be.true; // still showing all photos

      const closeReaderButton = el.shadowRoot?.querySelector(
        'button#close-photo-viewer',
      ) as HTMLButtonElement;

      expect(closeReaderButton).to.exist;
      closeReaderButton?.click();
      await el.updateComplete;

      expect(el.fullscreenActive).to.be.false; // confirm that fullscreen state is off
      expect(el.showAllPhotos).to.be.false;
    });
  });

  describe('Selecting Primary Image', () => {
    it('returns undefined if nothing found', async () => {
      const el = await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer></ia-music-photo-viewer>`,
      );

      expect(el.primaryImage).to.be.undefined;
    });
    it('from liner notes manifest', async () => {
      const el = await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer
          .linerNotesManifest=${linerNotesManifestStub}
          .bookReaderConstructor=${BookReaderClass}
          .itemIdentifier=${linerNotesManifestStub.metadata.identifier}
          .itemMd=${linerNotesManifestStub.metadata}
        ></ia-music-photo-viewer>`,
      );
      expect(el.primaryImage).to.equal(
        'https://ia800103.us.archive.org/BookReader/BookReaderImages.php?zip=/29/items/cd_hanna-barbera-cartoon-sound-fx_william-hanna-joseph-barbera/cd_hanna-barbera-cartoon-sound-fx_william-hanna-joseph-barbera_jp2.zip&file=cd_hanna-barbera-cartoon-sound-fx_william-hanna-joseph-barbera_jp2/cd_hanna-barbera-cartoon-sound-fx_william-hanna-joseph-barbera_0000.jp2&id=cd_hanna-barbera-cartoon-sound-fx_william-hanna-joseph-barbera',
      );
    });
  });
  describe('Helpers', () => {
    it('creates an image ur', async () => {
      const el = await fixture<IAMusicPhotoViewer>(
        html`<ia-music-photo-viewer
          .linerNotesManifest=${linerNotesManifestStub}
          .bookReaderConstructor=${BookReaderClass}
          .itemIdentifier=${'barIdentifier'}
          .itemMd=${linerNotesManifestStub.metadata}
          .baseHost=${'foo.boop'}
        ></ia-music-photo-viewer>`,
      );

      expect(el.imageBaseUrl).to.equal(
        'https://foo.boop/download/barIdentifier',
      );
    });
  });
});
