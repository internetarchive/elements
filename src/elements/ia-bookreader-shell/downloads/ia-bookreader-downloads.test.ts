import { fixture, fixtureCleanup } from '@open-wc/testing-helpers';
import axe from 'axe-core';
import { html } from 'lit';
import { afterEach, describe, expect, test } from 'vitest';

import './ia-bookreader-downloads';
import type { IABookreaderDownloads } from './ia-bookreader-downloads';
import { DownloadsProvider } from './downloads-provider';
import { fakeBookReader, sampleItem } from '../bookreader.test-helper';

const config = (isProtected: boolean) => ({
  baseHost: 'archive.org',
  bookreader: fakeBookReader({ isProtected }),
  item: sampleItem,
  signedIn: false,
  isAdmin: false,
  onProviderChange: () => {},
});

describe('ia-bookreader-downloads', () => {
  afterEach(() => fixtureCleanup());

  test('renders a button and note per format', async () => {
    const el = await fixture<IABookreaderDownloads>(html`
      <ia-bookreader-downloads
        .downloads=${[
          { type: 'PDF', url: 'https://x.test/a.pdf', note: 'Pretty pages.' },
          { type: 'ePub', url: 'https://x.test/a.epub' },
        ]}
      ></ia-bookreader-downloads>
    `);

    const links =
      el.shadowRoot!.querySelectorAll<HTMLAnchorElement>('a.ia-button');
    expect(Array.from(links).map(a => a.textContent?.trim())).to.deep.equal([
      'Get PDF',
      'Get ePub',
    ]);
    expect(links[0].getAttribute('href')).to.equal('https://x.test/a.pdf');
    expect(el.shadowRoot!.querySelectorAll('li p').length).to.equal(1);
    expect(el.hasLCPOption).to.equal(false);
    expect(el.shadowRoot!.textContent).to.not.include('LCP software');
  });

  test('explains LCP software when an LCP format is offered', async () => {
    const el = await fixture<IABookreaderDownloads>(html`
      <ia-bookreader-downloads
        .downloads=${[{ type: 'LCP PDF', url: '#' }]}
      ></ia-bookreader-downloads>
    `);

    expect(el.hasLCPOption).to.equal(true);
    expect(el.shadowRoot!.textContent).to.include('LCP software');
  });

  test('shows the header and expiry only when asked', async () => {
    const el = await fixture<IABookreaderDownloads>(html`
      <ia-bookreader-downloads
        .downloads=${[{ type: 'PDF', url: '#' }]}
      ></ia-bookreader-downloads>
    `);
    expect(el.shadowRoot!.querySelector('header')).to.not.exist;
    expect(el.shadowRoot!.querySelector('h2')).to.not.exist;

    el.renderHeader = true;
    el.expiration = 14;
    await el.updateComplete;

    expect(el.shadowRoot!.querySelector('header')?.textContent).to.include(
      '1 format',
    );
    expect(el.shadowRoot!.querySelector('h2')?.textContent).to.include(
      'expire in 14 days',
    );
  });

  test('has no axe violations', async () => {
    const el = await fixture<IABookreaderDownloads>(html`
      <ia-bookreader-downloads
        renderHeader
        .downloads=${[
          { type: 'PDF', url: 'https://x.test/a.pdf', note: 'Note' },
          { type: 'LCP ePub', url: 'https://x.test/a.epub' },
        ]}
      ></ia-bookreader-downloads>
    `);

    const { violations } = await axe.run(el);
    expect(violations).toEqual([]);
  });
});

describe('DownloadsProvider', () => {
  test('labels formats plainly for an unprotected book', () => {
    const provider = new DownloadsProvider(config(false));
    provider.update([
      ['pdf', 'https://x.test/a.pdf'],
      ['LCPEPUB', 'https://x.test/a.epub'],
      ['mobi', 'https://x.test/a.mobi'],
    ]);

    expect(provider.downloads.map(d => d.type)).to.deep.equal([
      'PDF',
      'LCP ePub',
    ]);
    expect(provider.downloads[0].url).to.equal('https://x.test/a.pdf');
    expect(provider.menuDetails).to.equal('(2 formats)');
  });

  test('names the encrypted formats for a protected book', () => {
    const provider = new DownloadsProvider(config(true));
    provider.update([
      ['pdf', '#'],
      ['epub', '#'],
      ['lcppdf', '#'],
    ]);

    expect(provider.downloads.map(d => d.type)).to.deep.equal([
      'Encrypted Adobe PDF',
      'Encrypted Adobe ePub',
      'LCP PDF',
    ]);
  });

  test('uses the singular for one format', () => {
    const provider = new DownloadsProvider(config(false));
    provider.update([['epub', '#']]);

    expect(provider.menuDetails).to.equal('(1 format)');
  });
});
