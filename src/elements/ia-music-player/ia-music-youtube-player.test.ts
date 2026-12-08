import { describe, it, expect } from 'vitest';
import { html } from 'lit';
import { fixture } from '@open-wc/testing-helpers';
import type { IAMusicYouTubePlayer } from './ia-music-youtube-player';
import './ia-music-youtube-player';

describe('`<ia-music-youtube-player>`', () => {
  describe('Defaults', () => {
    it('displays iframe', async () => {
      const el = await fixture<IAMusicYouTubePlayer>(html`
        <ia-music-youtube-player
          iaUrn="urn:youtube:foobar123"
        ></ia-music-youtube-player>
      `);

      const iframe = el.shadowRoot?.querySelector('iframe');
      expect(iframe).to.exist;
      expect(iframe?.getAttribute('width')).to.equal('100%');
      expect(iframe?.getAttribute('height')).to.equal('200');
      expect(iframe?.getAttribute('src')).to.equal(el.youTubeUrl);
      expect(el.baseHost).to.equal('https://archive.org');
    });
    it("transforms IA's urn to a YouTube embed URL", async () => {
      const el = await fixture<IAMusicYouTubePlayer>(html`
        <ia-music-youtube-player
          iaUrn="urn:youtube:xyz123"
        ></ia-music-youtube-player>
      `);

      expect(el.youTubeUrl).to.equal(
        'https://www.youtube.com/embed/xyz123?origin=https://archive.org&widgetid=1&autoplay=1&rel=0',
      );
      expect(el.youTubeUrl).to.contain('rel=0'); // do not display related videos at the end
      expect(el.youTubeUrl).to.contain('autoplay=1'); // auto plays video after loading
      expect(el.youTubeUrl).to.contain('origin=https://archive.org'); // default origin
    });
    it('needs: `iaUrn` - displays empty without it', async () => {
      const el = await fixture<IAMusicYouTubePlayer>(
        html`<ia-music-youtube-player></ia-music-youtube-player>`,
      );

      expect(el.iaUrn).to.be.empty;
      expect(el.shadowRoot?.innerHTML).to.contain('<!---->');
    });
  });
});
