import { fixture } from '@open-wc/testing-helpers';
import { html } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import type { IAItemNavSharePanel } from './ia-itemnav-share-panel';
import './ia-itemnav-share-panel';

/** Reaches the private copy handler for the edge-case paths. */
type WithCopy = { copyToClipboard(e: MouseEvent): Promise<void> };

describe('IAItemNavSharePanel', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  test('auto-populates the social sharing options', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel
        identifier="my-item"
      ></ia-itemnav-share-panel>`,
    );
    await el.updateComplete;

    const links = el.shadowRoot?.querySelectorAll('a.share-option');
    expect(links).to.have.lengthOf(5);
    const names = [...(links ?? [])].map((a) => a.textContent?.trim());
    expect(names).to.deep.equal([
      'Twitter',
      'Facebook',
      'Tumblr',
      'Pinterest',
      'Email',
    ]);
  });

  test('builds share URLs from the identifier, host and sub-prefix', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel
        identifier="my-item"
        baseHost="example.org"
        fileSubPrefix="vol1"
      ></ia-itemnav-share-panel>`,
    );
    await el.updateComplete;

    const twitter = el.sharingOptions.find((o) => o.name === 'Twitter');
    expect(twitter?.url).to.contain(
      encodeURIComponent('https://example.org/details/my-item/vol1'),
    );
  });

  test('exposes iframe and bbcode embed snippets and a help URL', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel
        identifier="my-item"
        baseHost="example.org"
      ></ia-itemnav-share-panel>`,
    );
    expect(el.iframeEmbed).to.contain(
      'src="https://example.org/embed/my-item"',
    );
    expect(el.bbcodeEmbed).to.contain('[archiveorg my-item');
    expect(el.helpURL).to.contain('identifier=my-item');
  });

  test('renders a header only when renderHeader is set', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel type="book"></ia-itemnav-share-panel>`,
    );
    expect(el.shadowRoot?.querySelector('header')).to.not.exist;

    el.renderHeader = true;
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('header h3')?.textContent).to.contain(
      'Share this book',
    );
  });

  test('flashes the "copied" note when an embed block is clicked', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel
        identifier="my-item"
      ></ia-itemnav-share-panel>`,
    );
    await el.updateComplete;

    const code = el.shadowRoot?.querySelector('.code') as HTMLElement;
    const note = code.querySelector('small') as HTMLElement;
    expect(note.classList.contains('visible')).to.equal(false);

    code.click();
    // copy handler is async (Clipboard API, then note toggle)
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(note.classList.contains('visible')).to.equal(true);
  });

  test('copy is a no-op when the clicked target has no embed code', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel
        identifier="my-item"
      ></ia-itemnav-share-panel>`,
    );
    const bare = document.createElement('div');
    await expect(
      (el as unknown as WithCopy).copyToClipboard({
        currentTarget: bare,
      } as unknown as MouseEvent),
    ).resolves.toBeUndefined();
  });

  test('falls back to execCommand when the async clipboard rejects', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel
        identifier="my-item"
      ></ia-itemnav-share-panel>`,
    );
    await el.updateComplete;
    const code = el.shadowRoot?.querySelector('.code') as HTMLElement;
    const note = code.querySelector('small') as HTMLElement;

    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(
      new Error('no async clipboard'),
    );
    const exec = vi.spyOn(document, 'execCommand').mockReturnValue(true);

    await (el as unknown as WithCopy).copyToClipboard({
      currentTarget: code,
    } as unknown as MouseEvent);

    expect(exec).toHaveBeenCalledWith('copy');
    expect(note.classList.contains('visible')).to.equal(true);
  });

  test('clears the copied note after the timeout window', async () => {
    const el = await fixture<IAItemNavSharePanel>(
      html`<ia-itemnav-share-panel
        identifier="my-item"
      ></ia-itemnav-share-panel>`,
    );
    await el.updateComplete;
    const code = el.shadowRoot?.querySelector('.code') as HTMLElement;
    const note = code.querySelector('small') as HTMLElement;

    vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    vi.useFakeTimers();

    await (el as unknown as WithCopy).copyToClipboard({
      currentTarget: code,
    } as unknown as MouseEvent);
    expect(note.classList.contains('visible')).to.equal(true);

    vi.advanceTimersByTime(4000);
    expect(note.classList.contains('visible')).to.equal(false);
  });

  describe('icons', () => {
    test('every share option and the embed link draw an inline svg glyph', async () => {
      const el = await fixture<IAItemNavSharePanel>(
        html`<ia-itemnav-share-panel
          identifier="my-item"
        ></ia-itemnav-share-panel>`,
      );

      const rows = el.shadowRoot?.querySelectorAll(
        'a.share-option, summary.share-option',
      );
      expect(rows).to.have.lengthOf(6);
      const markup = new Set<string>();
      rows?.forEach((row) => {
        const glyph = row.querySelector('.ia-icon > svg') as SVGElement;
        expect(glyph, row.textContent?.trim()).to.exist;
        expect(glyph.getAttribute('aria-hidden')).to.equal('true');
        // The 2em icon box inherits the panel's base font size.
        const { width, height } = glyph.getBoundingClientRect();
        expect(width).to.be.greaterThan(0);
        expect(width).to.equal(height);
        markup.add(glyph.innerHTML);
      });
      expect(markup.size, 'each row has its own glyph').to.equal(6);
    });

    test('keeps each icon box geometry but does not draw its border', async () => {
      const el = await fixture<IAItemNavSharePanel>(
        html`<ia-itemnav-share-panel
          identifier="my-item"
        ></ia-itemnav-share-panel>`,
      );

      const boxes = el.shadowRoot?.querySelectorAll(
        '.share-option > .ia-icon',
      ) as NodeListOf<HTMLElement>;
      expect(boxes).to.have.lengthOf(6);
      boxes.forEach((box) => {
        const style = getComputedStyle(box);
        expect(style.borderTopWidth).to.equal('1px');
        for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
          expect(style[`border${side}Color`], side).to.equal(
            'rgba(0, 0, 0, 0)',
          );
        }
        // The glyph covers exactly the span's border box.
        const outer = box.getBoundingClientRect();
        const inner = (
          box.querySelector('svg') as SVGElement
        ).getBoundingClientRect();
        expect(inner.left).to.be.closeTo(outer.left, 0.01);
        expect(inner.top).to.be.closeTo(outer.top, 0.01);
        expect(inner.width).to.be.closeTo(outer.width, 0.01);
        expect(inner.height).to.be.closeTo(outer.height, 0.01);
      });
    });

    test('recolors the glyphs with the icon color knob', async () => {
      const el = await fixture<IAItemNavSharePanel>(
        html`<ia-itemnav-share-panel
          identifier="my-item"
          style="--item-navigator-icon-color: rgb(7, 8, 9)"
        ></ia-itemnav-share-panel>`,
      );

      const glyph = el.shadowRoot?.querySelector(
        'a.share-option .ia-icon > svg',
      ) as SVGElement;
      expect(getComputedStyle(glyph).color).to.equal('rgb(7, 8, 9)');
      expect(getComputedStyle(glyph).fill).to.equal('rgb(7, 8, 9)');
    });

    test('keeps each option named by its text', async () => {
      const el = await fixture<IAItemNavSharePanel>(
        html`<ia-itemnav-share-panel
          identifier="my-item"
        ></ia-itemnav-share-panel>`,
      );

      const names = [
        ...(el.shadowRoot?.querySelectorAll('a.share-option') ?? []),
      ].map((a) => a.textContent?.trim());
      expect(names.every((name) => !!name)).to.equal(true);
    });
  });
});
