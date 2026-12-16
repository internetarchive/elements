import { fixture } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html } from 'lit';

import type { IAItemTitleBar } from './ia-item-title-bar';
import './ia-item-title-bar';

/** The anchor pointing back at the item. */
function linkOf(el: IAItemTitleBar): HTMLAnchorElement | null | undefined {
  return el.shadowRoot?.querySelector<HTMLAnchorElement>('a.item-link');
}

/** The element carrying the item's name. */
function titleOf(el: IAItemTitleBar): HTMLElement | null | undefined {
  return el.shadowRoot?.querySelector<HTMLElement>('.title');
}

describe('IA item title bar', () => {
  test('shows the title it was given, as slotted content', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody"
        >The Goody Book</ia-item-title-bar
      >`,
    );

    const slot = el.shadowRoot?.querySelector('slot');
    const assigned = slot?.assignedNodes({ flatten: true });
    expect(assigned?.map(n => n.textContent).join('')).to.equal(
      'The Goody Book',
    );
  });

  test('points at the item on archive.org', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );

    expect(linkOf(el)?.getAttribute('href')).to.equal(
      'https://archive.org/details/goody',
    );
  });

  test('follows baseHost, so a mirror or dev box links to itself', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody" baseHost="example.org"
        >Goody</ia-item-title-bar
      >`,
    );

    expect(linkOf(el)?.getAttribute('href')).to.equal(
      'https://example.org/details/goody',
    );
  });

  test('opens in a new tab, since the bar is usually inside an iframe', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );

    const link = linkOf(el);
    expect(link?.getAttribute('target')).to.equal('_blank');
    // A target of _blank without this hands the opened page a handle back to
    // the opener, so the pairing is the point rather than either attribute.
    const rel = link?.getAttribute('rel') ?? '';
    expect(rel.split(/\s+/)).to.include('noopener');
    expect(rel.split(/\s+/)).to.include('noreferrer');
  });

  test('names the item it goes to, for a screen reader and on hover', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody"
        >The Goody Book</ia-item-title-bar
      >`,
    );
    await el.updateComplete;

    const link = linkOf(el);
    const expected = 'Go to The Goody Book on the Internet Archive';
    // Same string in both: a sighted reader hovering and a screen reader
    // announcing should be told the same thing.
    expect(link?.getAttribute('aria-label')).to.equal(expected);
    expect(link?.getAttribute('title')).to.equal(expected);
  });

  test('falls back to naming no item when none was slotted', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody"></ia-item-title-bar>`,
    );
    await el.updateComplete;

    expect(linkOf(el)?.getAttribute('aria-label')).to.equal(
      'Go to this item on the Internet Archive',
    );
  });

  test('follows the title when the host swaps the node', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">First</ia-item-title-bar>`,
    );
    await el.updateComplete;

    el.textContent = 'Second';
    await new Promise(resolve => requestAnimationFrame(resolve));
    await el.updateComplete;

    expect(linkOf(el)?.getAttribute('aria-label')).to.equal(
      'Go to Second on the Internet Archive',
    );
  });

  test('follows the title when the host rewrites the same text node', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">First</ia-item-title-bar>`,
    );
    await el.updateComplete;

    // This is what a bound title does. lit-html keeps the text node it
    // already made and writes to its data, so the slot assignment never
    // changes and `slotchange` never fires -- the case a test that replaces
    // the node cannot reach.
    (el.firstChild as Text).data = 'Second';
    await new Promise(resolve => requestAnimationFrame(resolve));
    await el.updateComplete;

    expect(linkOf(el)?.getAttribute('aria-label')).to.equal(
      'Go to Second on the Internet Archive',
    );
  });

  test('leaves the logo out of the accessibility tree', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('aria-hidden')).to.equal('true');
    expect(svg?.getAttribute('focusable')).to.equal('false');
    expect(svg?.hasAttribute('aria-labelledby')).to.be.false;
  });

  test('keeps the logo stripped when the placement rebuilds it', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );
    await el.updateComplete;
    const first = el.shadowRoot?.querySelector('svg');

    el.placement = 'over';
    await el.updateComplete;
    const second = el.shadowRoot?.querySelector('svg');

    // Switching placement renders a different tree, so Lit builds a fresh
    // SVG carrying the shared asset's title and desc again. Stripping once
    // and remembering that would pass every other test here and still show
    // "Internet Archive logo" the moment a host changed placement.
    expect(second).to.not.equal(first);
    expect(second?.querySelector('title')).to.not.exist;
    expect(second?.querySelector('desc')).to.not.exist;
    expect(second?.getAttribute('aria-hidden')).to.equal('true');
  });

  test('shows no tooltip of its own on the logo', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    // An SVG title beats an ancestor's, so one left here would show
    // "Internet Archive logo" where the destination should be.
    expect(svg?.querySelector('title')).to.not.exist;
    expect(svg?.querySelector('desc')).to.not.exist;
  });

  test('still renders a usable link when no identifier is set', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar>Untitled</ia-item-title-bar>`,
    );

    // An empty identifier lands on the details index rather than on a broken
    // item page, and the bar still names what it was given.
    expect(linkOf(el)?.getAttribute('href')).to.equal(
      'https://archive.org/details/',
    );
  });
});

describe('IA item title bar placed above the player', () => {
  test('is the placement a host gets without asking', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );

    expect(el.placement).to.equal('above');
    expect(el.getAttribute('placement')).to.equal('above');
  });

  test('makes the whole bar one link, title included', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody" style="width: 600px"
        >Goody</ia-item-title-bar
      >`,
    );

    const title = titleOf(el);
    expect(title).to.exist;
    expect(linkOf(el)?.contains(title!)).to.be.true;

    // Containing the title is not the same as being the whole bar. A short
    // title in a wide strip leaves most of the bar looking like a link and
    // behaving like dead space, so the anchor has to reach the padding.
    const hostBox = el.getBoundingClientRect();
    const linkBox = linkOf(el)!.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(el).paddingLeft);
    expect(linkBox.width).to.be.closeTo(hostBox.width - 2 * padding, 1);
  });

  test('takes the height the host reserves for it', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar
        identifier="goody"
        style="--ia-item-title-bar-height: 50px"
        >Goody</ia-item-title-bar
      >`,
    );

    expect(el.getBoundingClientRect().height).to.equal(50);
  });

  test('falls back to the strip petabox draws when the host reserves none', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );

    // 34px flat, not 3.4rem: the bar has to match the embed it sits beside
    // whatever root font size the page around it happens to use.
    expect(el.getBoundingClientRect().height).to.equal(34);
  });

  test('keeps its strip when a flex host would rather squash it', async () => {
    const host = await fixture<HTMLDivElement>(
      // The spacer asks for more than the box has, so the flex shrink step
      // actually runs. With a zero-basis spacer there is free space to hand
      // out instead, and the bar keeps its height either way.
      html`<div style="display: flex; flex-direction: column; height: 40px">
        <ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>
        <div style="flex: 1 1 60px; min-height: 0"></div>
      </div>`,
    );

    const el = host.querySelector<IAItemTitleBar>('ia-item-title-bar')!;
    // The host reserved this height out of the player's box, so giving any of
    // it back crops the chrome the reservation was made for.
    expect(el.getBoundingClientRect().height).to.equal(34);
  });

  test('centres the logo in the strip rather than hanging it off the top', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );

    const host = el.getBoundingClientRect();
    const logo = el.shadowRoot!.querySelector('svg')!.getBoundingClientRect();
    const above = logo.top - host.top;
    const below = host.bottom - logo.bottom;

    // An inline SVG in a block box puts all its slack underneath, which reads
    // as the mark being clipped by the top edge.
    expect(above).to.be.closeTo(below, 1.5);
    expect(above).to.be.greaterThan(0);
  });

  test('keeps that strip when the page root is not 10px', async () => {
    const root = document.documentElement;
    const original = root.style.fontSize;
    root.style.fontSize = '24px';

    try {
      const el = await fixture<IAItemTitleBar>(
        html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
      );
      expect(el.getBoundingClientRect().height).to.equal(34);
      expect(getComputedStyle(el).fontSize).to.equal('14px');
    } finally {
      root.style.fontSize = original;
    }
  });

  test('stays in flow, because the host gave it a strip to fill', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar identifier="goody">Goody</ia-item-title-bar>`,
    );

    expect(getComputedStyle(el).position).to.equal('static');
  });
});

describe('IA item title bar placed over the player', () => {
  test('leaves the title outside the link, so the link is the logo alone', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar placement="over" identifier="goody"
        >Goody</ia-item-title-bar
      >`,
    );

    const title = titleOf(el);
    const link = linkOf(el);
    expect(title).to.exist;
    expect(link).to.exist;
    // The whole point of this placement: a full-width link across the top of
    // a player would swallow clicks meant for the player underneath.
    expect(link?.contains(title!)).to.be.false;
    expect(link?.querySelector('svg')).to.exist;
  });

  test('still names the item, as text rather than as link text', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar placement="over" identifier="goody"
        >The Goody Book</ia-item-title-bar
      >`,
    );

    const slot = titleOf(el)?.querySelector('slot');
    const assigned = slot?.assignedNodes({ flatten: true });
    expect(assigned?.map(n => n.textContent).join('')).to.equal(
      'The Goody Book',
    );
  });

  test('is taken out of flow so the player keeps its whole box', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar placement="over" identifier="goody"
        >Goody</ia-item-title-bar
      >`,
    );

    expect(getComputedStyle(el).position).to.equal('absolute');
  });

  test('passes clicks through except on the link itself', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar placement="over" identifier="goody"
        >Goody</ia-item-title-bar
      >`,
    );

    expect(getComputedStyle(el).pointerEvents).to.equal('none');
    expect(getComputedStyle(linkOf(el)!).pointerEvents).to.equal('auto');
  });

  test('paints no background of its own', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar placement="over" identifier="goody"
        >Goody</ia-item-title-bar
      >`,
    );

    const bg = getComputedStyle(el).backgroundColor;
    // Either spelling counts as "nothing painted"; which one a browser
    // reports is not this element's business.
    expect(['rgba(0, 0, 0, 0)', 'transparent']).to.include(bg);
  });

  test('lets a host that letterboxes on black drop the title shadow', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar
        placement="over"
        identifier="goody"
        style="--ia-item-title-bar-text-shadow: none"
        >Goody</ia-item-title-bar
      >`,
    );

    expect(getComputedStyle(titleOf(el)!).textShadow).to.equal('none');
  });

  test('lets a host ask for a solid, unghosted logo', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar
        placement="over"
        identifier="goody"
        style="--ia-item-title-bar-logo-filter: none"
        >Goody</ia-item-title-bar
      >`,
    );

    const logo = el.shadowRoot?.querySelector<SVGElement>('a.item-link svg');
    expect(getComputedStyle(logo!).filter).to.equal('none');
  });

  test('puts the title and the link at opposite ends', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar
        placement="over"
        identifier="goody"
        style="width: 400px"
        >Goody</ia-item-title-bar
      >`,
    );

    const titleBox = titleOf(el)!.getBoundingClientRect();
    const linkBox = linkOf(el)!.getBoundingClientRect();
    const hostBox = el.getBoundingClientRect();

    expect(titleBox.left).to.be.lessThan(linkBox.left);
    // The link is nearer the right edge than the title is, which is what
    // "opposite ends" has to mean at any width.
    expect(hostBox.right - linkBox.right).to.be.lessThan(
      titleBox.left - hostBox.left + 1,
    );
  });

  test('paints above a player that follows it in the markup', async () => {
    const host = await fixture<HTMLDivElement>(
      html`<div style="position: relative; width: 300px; height: 200px">
        <ia-item-title-bar
          placement="over"
          identifier="goody"
          style="pointer-events: auto"
          >Goody</ia-item-title-bar
        >
        <div
          id="player"
          style="position: absolute; inset: 0; background: #000"
        ></div>
      </div>`,
    );

    const el = host.querySelector<IAItemTitleBar>('ia-item-title-bar')!;
    const title = titleOf(el)!.getBoundingClientRect();
    const onTop = document.elementFromPoint(
      title.left + 4,
      title.top + title.height / 2,
    );

    // Hit testing is the only way to ask which element is really on top, and
    // it answers with whatever takes pointer events — so the bar's own
    // `pointer-events: none` is lifted here, inline, to leave stacking as the
    // only thing under test. Source order alone would hand these pixels to
    // the player, which is an overlay that has stopped being one.
    expect(onTop?.closest('ia-item-title-bar')).to.equal(el);
  });

  test('keeps the logo clickable over a player that layers its own chrome', async () => {
    const host = await fixture<HTMLDivElement>(
      html`<div style="position: relative; width: 300px; height: 200px">
        <ia-item-title-bar placement="over" identifier="goody"
          >Goody</ia-item-title-bar
        >
        <div id="player" style="position: absolute; inset: 0; background: #000">
          <button
            id="next-page"
            style="position: absolute; top: 0; bottom: 0; right: 0; width: 60px; z-index: 1"
          ></button>
        </div>
      </div>`,
    );

    const el = host.querySelector<IAItemTitleBar>('ia-item-title-bar')!;
    const logo = linkOf(el)!.getBoundingClientRect();
    const onTop = document.elementFromPoint(
      logo.left + logo.width / 2,
      logo.top + logo.height / 2,
    );

    // The logo is the one thing this placement leaves clickable, and a
    // player's page arrows run the full height of its right edge -- exactly
    // where the logo sits. Chrome like that carries a layer of its own, so a
    // single layer here ties and source order hands the pixels to the player,
    // leaving the bar with nothing a reader can press.
    expect(onTop?.closest('ia-item-title-bar')).to.equal(el);
  });

  test('switches back when the host changes its mind', async () => {
    const el = await fixture<IAItemTitleBar>(
      html`<ia-item-title-bar placement="over" identifier="goody"
        >Goody</ia-item-title-bar
      >`,
    );

    el.placement = 'above';
    await el.updateComplete;

    expect(getComputedStyle(el).position).to.equal('static');
    expect(linkOf(el)?.contains(titleOf(el)!)).to.be.true;
  });
});
