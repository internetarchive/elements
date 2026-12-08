import { describe, it, expect } from 'vitest';
import { html } from 'lit';
import { fixture } from '@open-wc/testing-helpers';

import type { IAMusicSpotifyPlayer } from './ia-music-spotify-player';
import './ia-music-spotify-player';

describe('`<ia-music-spotify-player>`', () => {
  describe('Defaults', () => {
    it('displays iframe', async () => {
      const el = await fixture<IAMusicSpotifyPlayer>(html`
        <ia-music-spotify-player
          iaUrn="urn:spotify:album:foobar123"
        ></ia-music-spotify-player>
      `);

      el.iaUrn = 'urn:spotify:album:foobar123';
      await el.updateComplete;

      const iframe = el.shadowRoot?.querySelector('iframe');
      expect(iframe).to.exist;
      expect(iframe?.getAttribute('width')).to.equal('100%');
      expect(iframe?.getAttribute('height')).to.equal('80'); // important to keep at 80px
      expect(iframe?.getAttribute('src')).to.equal(el.spotifyUrl);
    });
    it("transforms IA's urn to a spotify embed URL", async () => {
      const el = await fixture<IAMusicSpotifyPlayer>(html`
        <ia-music-spotify-player
          iaUrn="urn:spotify:playlist:xyz123"
        ></ia-music-spotify-player>
      `);

      expect(el.spotifyUrl).to.equal(
        'https://open.spotify.com/embed/playlist/xyz123',
      );
    });
    it('needs: `iaUrn`', async () => {
      const el = await fixture<IAMusicSpotifyPlayer>(
        html`<ia-music-spotify-player></ia-music-spotify-player>`,
      );

      expect(el.iaUrn).to.be.empty;

      const invalidUriPlaceholder = el.shadowRoot?.querySelector('h3');
      expect(invalidUriPlaceholder).to.exist;
      expect(invalidUriPlaceholder?.innerHTML).to.contain(
        'Invalid Spotify URI:',
      );
    });
  });
});
