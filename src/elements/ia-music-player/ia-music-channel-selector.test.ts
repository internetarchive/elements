import { describe, it, expect, vi } from 'vitest';
import { html } from 'lit';
import { fixture } from '@open-wc/testing-helpers';

import type { IAMusicChannelSelector } from './ia-music-channel-selector';
import './ia-music-channel-selector';
import type { channelSpecs } from './channels';
import { channelTypes, channelIcons, createDropdownOptions } from './channels';

describe('`<ia-music-channel-selector>`', () => {
  describe('Defaults', () => {
    it('Selects IA  by default', async () => {
      const el = await fixture<IAMusicChannelSelector>(
        html`<ia-music-channel-selector></ia-music-channel-selector>`,
      );

      const iaChannelSelected = el.shadowRoot!.querySelector('li.selected .ia');

      await expect(iaChannelSelected).to.exist;
      await expect(el.selected).to.equal('ia');
    });
    it('displays IA by default', async () => {
      const el = await fixture<IAMusicChannelSelector>(
        html`<ia-music-channel-selector></ia-music-channel-selector>`,
      );

      const iaChannel = el.shadowRoot!.querySelector('.selected .ia');

      await expect(iaChannel).to.exist;
      await expect(iaChannel?.innerHTML).to.contain('Internet Archive');
      await expect(iaChannel?.innerHTML).to.contain('Player');
    });
    it('displays WEBAMP by default', async () => {
      const el = await fixture<IAMusicChannelSelector>(
        html`<ia-music-channel-selector></ia-music-channel-selector>`,
      );

      const webampChannel = el.shadowRoot!.querySelector('.wa');

      await expect(webampChannel).to.exist;
      await expect(webampChannel?.innerHTML).to.contain('Webamp');
      await expect(el.getAttribute('webamp')).to.exist;
    });
    it('displays RADIO style by default', async () => {
      const el = await fixture<IAMusicChannelSelector>(
        html`<ia-music-channel-selector></ia-music-channel-selector>`,
      );

      await expect(el.getAttribute('displayStyle')).to.equal('radio');
    });
    describe('Dropdown view', () => {
      it('shows selected icon at toggle button', async () => {
        const el = await fixture<IAMusicChannelSelector>(
          html`<ia-music-channel-selector
            displaystyle="dropdown"
            selected=${channelTypes.beta}
          ></ia-music-channel-selector>`,
        );

        await expect(el.currentlySelectedIcon).to.deep.equal(channelIcons.beta);

        const dropdown = el.shadowRoot?.querySelector('ia-dropdown');
        await expect(dropdown).to.exist;
        await expect(dropdown?.querySelector('img.ia-beta')).to.exist;

        el.selected = channelTypes.ia;
        await el.updateComplete;
        await expect(el.currentlySelectedIcon).to.deep.equal(channelIcons.ia);
        await expect(dropdown?.querySelector('img.ia')).to.exist;

        el.selected = channelTypes.spotify;
        await el.updateComplete;
        await expect(el.currentlySelectedIcon).to.deep.equal(
          channelIcons.spotify,
        );
        await expect(dropdown?.querySelector('img.spotify')).to.exist;

        el.selected = channelTypes.youtube;
        await el.updateComplete;
        await expect(el.currentlySelectedIcon).to.deep.equal(
          channelIcons.youtube,
        );
        await expect(dropdown?.querySelector('img.youtube')).to.exist;

        el.selected = channelTypes.webamp;
        await el.updateComplete;
        await expect(el.currentlySelectedIcon).to.deep.equal(
          channelIcons.webamp,
        );
        await expect(dropdown?.querySelector('img.webamp')).to.exist;
      });

      it('calls for dropdown options before draw', async () => {
        const el = await fixture<IAMusicChannelSelector>(
          html`<ia-music-channel-selector
            selected=${channelTypes.beta}
          ></ia-music-channel-selector>`,
        );

        const spy = vi.spyOn(el, 'dropdownOptions', 'get');
        el.displayStyle = 'dropdown';
        await el.updateComplete;
        expect(spy).toHaveBeenCalled();
      });

      it('`createDropdownOptions` creates array of possible options', async () => {
        const onClick = vi.fn();
        const baseConfig: channelSpecs = {
          onClick,
          selected: true,
          samples: true,
        };
        let options = createDropdownOptions({
          ...baseConfig,
          selectedOption: channelTypes.ia,
          spotify: true,
          youtube: true,
          webamp: true,
          beta: true,
        });
        expect(options).to.have.lengthOf(5);

        options = createDropdownOptions({
          ...baseConfig,
          selectedOption: channelTypes.webamp,
          spotify: false,
          youtube: true,
          webamp: true,
          beta: true,
        });
        expect(options).to.have.lengthOf(4);

        options = createDropdownOptions({
          ...baseConfig,
          selectedOption: channelTypes.webamp,
          spotify: false,
          youtube: false,
          webamp: true,
          beta: true,
        });
        expect(options).to.have.lengthOf(3);

        options = createDropdownOptions({
          ...baseConfig,
          selectedOption: channelTypes.webamp,
          spotify: false,
          youtube: false,
          webamp: true,
          beta: true,
        });
        expect(options).to.have.lengthOf(3);

        options = createDropdownOptions({
          ...baseConfig,
          selectedOption: channelTypes.webamp,
          spotify: false,
          youtube: false,
          webamp: true,
          beta: false,
        });
        expect(options).to.have.lengthOf(2);
      });
    });
    describe('Events', () => {
      it('emits `postInit` on firstUpdate', async () => {
        let postInitEventReceived = false;
        await fixture<IAMusicChannelSelector>(
          html`<ia-music-channel-selector
            @postInit=${() => {
              postInitEventReceived = true;
            }}
          ></ia-music-channel-selector>`,
        );

        await expect(postInitEventReceived).to.be.true;
      });
      it('emits `channelChanged` when new channel is clicked', async () => {
        let channelChangeEventReceived = false;
        let channelChangedTo = '';
        const el = await fixture<IAMusicChannelSelector>(
          html`<ia-music-channel-selector
            spotify
            @channelChange=${(e: CustomEvent) => {
              channelChangeEventReceived = true;
              channelChangedTo = e.detail.channel;
            }}
          ></ia-music-channel-selector>`,
        );
        const spotifyButton = el.shadowRoot!.querySelector(
          '.sp',
        ) as HTMLButtonElement;

        await expect(spotifyButton.classList.contains('selected')).to.be.false;

        spotifyButton!.click();
        await el.updateComplete;
        await expect(channelChangeEventReceived).to.equal(true);
        await expect(channelChangedTo).to.equal('spotify');
      });
    });
  });

  it('can select any channel at creation', async () => {
    const el = await fixture<IAMusicChannelSelector>(
      html`<ia-music-channel-selector
        beta
        .selected=${channelTypes.beta}
      ></ia-music-channel-selector>`,
    );

    const streamingSelectedAtStart = el.shadowRoot!.querySelector(
      'li.selected .ia-beta',
    );

    await expect(streamingSelectedAtStart).to.exist;
    await expect(streamingSelectedAtStart?.innerHTML).to.contain('Beta');
  });

  it('updates IA label when playing samples', async () => {
    const el = await fixture<IAMusicChannelSelector>(
      html`<ia-music-channel-selector samples></ia-music-channel-selector>`,
    );

    const iaChannel = el.shadowRoot!.querySelector('li.selected .ia');

    await expect(iaChannel?.innerHTML).to.contain('Internet Archive');
    await expect(iaChannel?.innerHTML).to.contain('Samples');
  });

  it('displays Beta with `beta` attribute', async () => {
    const el = await fixture<IAMusicChannelSelector>(
      html`<ia-music-channel-selector beta></ia-music-channel-selector>`,
    );

    const streamingChannel = el.shadowRoot!.querySelector('.ia-beta');

    await expect(streamingChannel).to.exist;
    await expect(streamingChannel?.innerHTML).to.contain('Beta');
    await expect(el.getAttribute('beta')).to.exist;
  });

  it('displays SPOTIFY with `spotify` attribute', async () => {
    const el = await fixture<IAMusicChannelSelector>(
      html`<ia-music-channel-selector spotify></ia-music-channel-selector>`,
    );

    const spotifyChannel = el.shadowRoot!.querySelector('.sp');

    await expect(spotifyChannel).to.exist;
    await expect(spotifyChannel?.innerHTML).to.contain('Spotify');
    await expect(el.getAttribute('spotify')).to.exist;
  });

  it('displays YOUTUBE with `youtube` attribute', async () => {
    const el = await fixture<IAMusicChannelSelector>(
      html`<ia-music-channel-selector youtube></ia-music-channel-selector>`,
    );

    const youtubeChannel = el.shadowRoot!.querySelector('.yt');

    await expect(youtubeChannel).to.exist;
    await expect(youtubeChannel?.innerHTML).to.contain('YouTube');
    await expect(el.getAttribute('youtube')).to.exist;
  });
});
