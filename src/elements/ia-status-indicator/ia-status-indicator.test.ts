import { fixture, waitUntil } from '@open-wc/testing-helpers';
import axe from 'axe-core';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import type { MediaTypeIcon, IAStatusIndicator } from './ia-status-indicator';
import './ia-status-indicator';

/** slotchange lands after the initial render, so give it a turn of the loop */
async function settle(el: IAStatusIndicator): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 0));
  await el.updateComplete;
}

const ALL_MEDIATYPES: MediaTypeIcon[] = [
  'audio',
  'collection',
  'etree',
  'images',
  'search',
  'software',
  'texts',
  'tv',
  'video',
  'web',
];

describe('IA Status Indicator', () => {
  test('renders a loading indicator by default', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator></ia-status-indicator>`,
    );
    const loadingIndicator = el.shadowRoot?.querySelector('.loading-indicator');
    expect(loadingIndicator).to.exist;
  });

  test('uses a custom loading text for the indicator if desired', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        .loadingTitle=${'Download in progress...'}
      ></ia-status-indicator>`,
    );
    const indicatorTitle = el.shadowRoot?.querySelector('title');
    expect(indicatorTitle?.innerHTML).to.contain('Download in progress...');
  });

  test('uses a default title if no title provided', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator></ia-status-indicator>`,
    );

    const indicatorTitle = el.shadowRoot?.querySelector('title');
    expect(indicatorTitle?.innerHTML).to.contain('Loading...');
  });

  test('shows loading dots inside the ring by default', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator></ia-status-indicator>`,
    );

    const loadingRing = el.shadowRoot?.querySelector('.loading-ring');
    expect(loadingRing).to.exist;
    const loadingDots = el.shadowRoot?.querySelector('.loading-dots');
    expect(loadingDots).to.exist;
  });

  test('uses the original ring geometry when there is no center icon', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator></ia-status-indicator>`,
    );

    const svgEl = el.shadowRoot?.querySelector('.loading-indicator');
    expect(svgEl?.getAttribute('viewBox')).to.equal('0 0 120 120');
  });

  test('renders no center icon by default', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.ia-icon')).to.not.exist;
  });

  test('can hide the loading dots if requested', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .hideDots=${true}></ia-status-indicator>`,
    );

    const loadingDots = el.shadowRoot?.querySelector(
      '.loading-dots',
    ) as HTMLElement;
    expect(loadingDots.computedStyleMap().get('display')?.toString()).to.equal(
      'none',
    );
  });

  test('hideDots with no mediatype leaves a bare ring', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .hideDots=${true}></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.loading-ring')).to.exist;
    expect(el.shadowRoot?.querySelector('.ia-icon')).to.not.exist;
  });

  test('renders a center icon when a mediatype is set', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mediatype=${'texts'}></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.ia-icon')).to.exist;
  });

  test('suppresses the loading dots when a center icon is present', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mediatype=${'texts'}></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.loading-dots')).to.not.exist;
  });

  test('uses the roomier ring geometry when a center icon is present', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mediatype=${'texts'}></ia-status-indicator>`,
    );

    const svgEl = el.shadowRoot?.querySelector('.loading-indicator');
    expect(svgEl?.getAttribute('viewBox')).to.equal('0 0 100 100');
  });

  test('the center icon does not animate, but the ring does', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mediatype=${'texts'}></ia-status-indicator>`,
    );

    const icon = el.shadowRoot?.querySelector('.ia-icon') as HTMLElement;
    const ring = el.shadowRoot?.querySelector('.loading-ring') as SVGElement;
    expect(getComputedStyle(icon).animationName).to.equal('none');
    expect(getComputedStyle(ring).animationName).to.equal('rotate');
  });

  ALL_MEDIATYPES.forEach(mediatype => {
    test(`renders a glyph for the ${mediatype} mediatype`, async () => {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator
          .mediatype=${mediatype}
        ></ia-status-indicator>`,
      );

      const glyph = el.shadowRoot?.querySelector('.ia-icon > svg');
      expect(glyph).to.exist;
      expect(glyph?.getAttribute('viewBox')).to.match(/^[\d.\s-]+$/);
    });
  });

  test('maps every mediatype to a distinct glyph', async () => {
    // Distinct markup is what proves the mapping is wired up rather than every
    // entry pointing at the same glyph.
    const glyphsSeen = new Map<string, MediaTypeIcon>();

    for (const mediatype of ALL_MEDIATYPES) {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator
          .mediatype=${mediatype}
        ></ia-status-indicator>`,
      );
      const glyph = el.shadowRoot?.querySelector(
        '.ia-icon > svg',
      ) as SVGElement;
      const markup = glyph.innerHTML;

      const collision = glyphsSeen.get(markup);
      expect(
        collision,
        `${mediatype} resolved to the same glyph as ${collision}`,
      ).to.equal(undefined);
      glyphsSeen.set(markup, mediatype);
    }

    expect(glyphsSeen.size).to.equal(ALL_MEDIATYPES.length);
  });

  test('degrades to the default dots for an unmapped mediatype', async () => {
    const el = await fixture<IAStatusIndicator>(
      // 'account' and 'data' are real archive.org mediatypes with no glyph here
      html`<ia-status-indicator
        .mediatype=${'account' as MediaTypeIcon}
      ></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.ia-icon')).to.not.exist;
    expect(el.shadowRoot?.querySelector('.loading-dots')).to.exist;
  });

  test('hides the decorative center glyph from assistive tech', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mediatype=${'texts'}></ia-status-indicator>`,
    );

    const glyph = el.shadowRoot?.querySelector('.ia-icon > svg') as SVGElement;
    expect(glyph.getAttribute('aria-hidden')).to.equal('true');
  });

  test('keeps the svg title as the only accessible name with an icon present', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mediatype=${'texts'}></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelectorAll('title').length).to.equal(1);
  });

  test('lets slotted icon content override the bundled glyph', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator>
        <span slot="icon" id="custom-glyph"></span>
      </ia-status-indicator>`,
    );
    await settle(el);

    const slot = el.shadowRoot?.querySelector(
      'slot[name="icon"]',
    ) as HTMLSlotElement;
    const assigned = slot.assignedElements();
    expect(assigned.length).to.equal(1);
    expect(assigned[0].id).to.equal('custom-glyph');
  });

  test('treats slotted icon content as a center icon for ring geometry', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator>
        <span slot="icon" id="custom-glyph"></span>
      </ia-status-indicator>`,
    );
    await settle(el);

    const svgEl = el.shadowRoot?.querySelector('.loading-indicator');
    expect(svgEl?.getAttribute('viewBox')).to.equal('0 0 100 100');
    expect(el.shadowRoot?.querySelector('.loading-dots')).to.not.exist;
  });

  test('can render a success indicator instead if requested', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mode=${'success'}></ia-status-indicator>`,
    );
    const successIndicator = el.shadowRoot?.querySelector('.success-indicator');
    expect(successIndicator).to.exist;
  });

  test('uses a custom success title for the indicator if desired', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        .mode=${'success'}
        .successTitle=${'Download successful'}
      ></ia-status-indicator>`,
    );
    const indicatorTitle = el.shadowRoot?.querySelector('title');
    expect(indicatorTitle?.innerHTML).to.contain('Download successful');
  });

  test('uses a default success title if no title provided', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mode=${'success'}></ia-status-indicator>`,
    );

    const indicatorTitle = el.shadowRoot?.querySelector('title');
    expect(indicatorTitle?.innerHTML).to.contain('Success');
  });

  test('ignores the mediatype in success mode', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        .mode=${'success'}
        .mediatype=${'texts'}
      ></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.success-indicator')).to.exist;
    expect(el.shadowRoot?.querySelector('.ia-icon')).to.not.exist;
  });

  test('can render an error indicator instead if requested', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mode=${'error'}></ia-status-indicator>`,
    );
    const errorIndicator = el.shadowRoot?.querySelector('.error-indicator');
    expect(errorIndicator).to.exist;
  });

  test('uses a custom error title for the indicator if desired', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        .mode=${'error'}
        .errorTitle=${'Download failed'}
      ></ia-status-indicator>`,
    );
    const indicatorTitle = el.shadowRoot?.querySelector('title');
    expect(indicatorTitle?.innerHTML).to.contain('Download failed');
  });

  test('uses a default error title if no title provided', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mode=${'error'}></ia-status-indicator>`,
    );

    const indicatorTitle = el.shadowRoot?.querySelector('title');
    expect(indicatorTitle?.innerHTML).to.contain('Error');
  });

  test('ignores the mediatype in error mode', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        .mode=${'error'}
        .mediatype=${'texts'}
      ></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.error-indicator')).to.exist;
    expect(el.shadowRoot?.querySelector('.ia-icon')).to.not.exist;
  });

  test('can render a placeholder instead if requested', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator .mode=${'ready'}></ia-status-indicator>`,
    );

    expect(el.shadowRoot?.querySelector('.placeholder')).to.exist;
    expect(el.shadowRoot?.querySelector('.loading-indicator')).to.not.exist;
  });

  describe('rendered appearance', () => {
    /** A sized indicator showing a glyph, so geometry is measurable. */
    async function sized(width: string, mediatype: MediaTypeIcon = 'texts') {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator
          .mediatype=${mediatype}
          style="--ia-theme-icon-width: ${width}"
        ></ia-status-indicator>`,
      );
      const glyph = el.shadowRoot?.querySelector('.ia-icon') as HTMLElement;
      expect(glyph, 'a mediatype glyph should be rendering').to.exist;
      return { el, glyph };
    }

    test('centres the glyph in the ring', async () => {
      const { el, glyph } = await sized('200px');

      const host = el.getBoundingClientRect();
      const ink = glyph.getBoundingClientRect();

      expect(
        Math.abs(ink.left + ink.width / 2 - (host.left + host.width / 2)),
        'glyph is off-centre horizontally',
      ).to.be.lessThan(1);
      expect(
        Math.abs(ink.top + ink.height / 2 - (host.top + host.height / 2)),
        'glyph is off-centre vertically',
      ).to.be.lessThan(1);
    });

    test('fills the glyph box with the svg, at half the indicator width', async () => {
      const { el, glyph } = await sized('200px');
      const svg = glyph.querySelector('svg') as SVGElement;

      const box = glyph.getBoundingClientRect();
      const drawn = svg.getBoundingClientRect();
      expect(drawn.width).to.be.closeTo(box.width, 0.5);
      expect(drawn.height).to.be.closeTo(box.height, 0.5);
      expect(box.width).to.be.closeTo(
        el.getBoundingClientRect().width / 2,
        0.5,
      );
    });

    test('keeps the glyph inside the ring', async () => {
      const { el, glyph } = await sized('200px');

      const host = el.getBoundingClientRect();
      const ink = glyph.getBoundingClientRect();

      // Half the host leaves the ring's stroke clear on every side. A glyph
      // that grew past this would start colliding with the ring it sits in.
      expect(
        ink.width,
        `glyph is ${ink.width}px wide in a ${host.width}px indicator`,
      ).to.be.lessThan(host.width / 2 + 1);
      expect(ink.left, 'glyph overflows the ring on the left').to.be.at.least(
        host.left,
      );
      expect(ink.right, 'glyph overflows the ring on the right').to.be.at.most(
        host.right,
      );
    });

    test('paints the glyph the same colour as the ring', async () => {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator
          .mediatype=${'texts'}
          style="--ia-theme-icon-width: 200px; --ia-theme-primary-text-color: rgb(12, 34, 56)"
        ></ia-status-indicator>`,
      );

      const glyph = el.shadowRoot?.querySelector(
        '.ia-icon > svg',
      ) as SVGElement;
      const ring = el.shadowRoot?.querySelector('.loading-ring') as SVGElement;

      // The glyph is monochrome with the ring by design -- offshoot's
      // per-mediatype brand colours are deliberately not carried over.
      expect(getComputedStyle(glyph).color).to.equal('rgb(12, 34, 56)');
      expect(getComputedStyle(glyph).fill).to.equal('rgb(12, 34, 56)');
      expect(getComputedStyle(ring).fill).to.equal('rgb(12, 34, 56)');
    });

    test('scales the glyph with the indicator width', async () => {
      const small = await sized('100px');
      const large = await sized('200px');

      const smallInk = small.glyph.getBoundingClientRect().width;
      const largeInk = large.glyph.getBoundingClientRect().width;

      expect(
        largeInk / smallInk,
        `glyph went from ${smallInk}px to ${largeInk}px when the indicator doubled`,
      ).to.be.closeTo(2, 0.05);
    });
  });

  (['ready', 'loading', 'success', 'error'] as const).forEach(mode => {
    test(`keeps a square footprint in ${mode} mode`, async () => {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator
          mode=${mode}
          style="--ia-theme-icon-width: 20px"
        ></ia-status-indicator>`,
      );

      const { width, height } = el.getBoundingClientRect();
      expect({ width, height }).to.eql({ width: 20, height: 20 });
    });
  });

  describe('fading between modes', () => {
    /** Long enough for the fade to be well under way but nowhere near done */
    const MID_FADE_MS = 60;

    /** Mirrors the element's own fade length */
    const FADE_DURATION_MS = 250;

    /** The layers drawing something. The rest sit empty until they're needed. */
    const layers = (el: IAStatusIndicator) =>
      Array.from(el.shadowRoot?.querySelectorAll('.layer') ?? [])
        .filter(l => l.childElementCount > 0)
        .map(l => ({
          outgoing: l.classList.contains('outgoing'),
          opacity: Number(getComputedStyle(l).opacity),
        }));

    /** Every layer's opacity transition that is running or held */
    const fades = (el: IAStatusIndicator) =>
      Array.from(el.shadowRoot?.querySelectorAll('.layer') ?? [])
        .flatMap(layer => layer.getAnimations())
        .filter(
          a => a instanceof CSSTransition && a.transitionProperty === 'opacity',
        );

    /**
     * Parks every fade at `ms` into its run, so the opacities read back are
     * the same on a slow machine as on a fast one. Asking for the animations
     * is what makes the browser start the transitions the last change set up.
     */
    function holdFades(el: IAStatusIndicator, ms: number) {
      const held = fades(el);
      for (const fade of held) {
        fade.pause();
        fade.currentTime = ms;
      }
      expect(held.length, 'a mode change should start fades').to.be.above(0);
    }

    /** Runs the fade timers out and puts every layer at its final opacity */
    function finishFades(el: IAStatusIndicator) {
      vi.advanceTimersByTime(FADE_DURATION_MS);
      for (const fade of fades(el)) fade.finish();
    }

    /** The fade timers are the clock under test, so the test owns them */
    async function mounted(mode: string): Promise<IAStatusIndicator> {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator mode=${mode}></ia-status-indicator>`,
      );
      await settle(el);
      // the element is allowed to animate only after its first render
      await waitUntil(() => el.shadowRoot?.querySelector('.layers.animate'));
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
      return el;
    }

    afterEach(() => {
      vi.useRealTimers();
    });

    test('does not fade in when it first appears', async () => {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator mode="loading"></ia-status-indicator>`,
      );
      await settle(el);

      expect(layers(el)).to.eql([{ outgoing: false, opacity: 1 }]);
    });

    test('crossfades the old mode out as the new one comes in', async () => {
      const el = await mounted('loading');
      expect(layers(el)).to.eql([{ outgoing: false, opacity: 1 }]);

      el.mode = 'success';
      await el.updateComplete;
      holdFades(el, MID_FADE_MS);

      const [outgoing, incoming] = layers(el);
      expect(outgoing.outgoing, 'the old mode is still on screen').to.be.true;
      expect(outgoing.opacity).to.be.within(0.05, 0.95);
      expect(incoming.outgoing).to.be.false;
      expect(incoming.opacity).to.be.within(0.05, 0.95);
      expect(
        outgoing.opacity + incoming.opacity,
        'one fades out as the other fades in',
      ).to.be.closeTo(1, 0.15);
    });

    test('drops the old mode once the fade is over', async () => {
      const el = await mounted('loading');

      el.mode = 'success';
      await el.updateComplete;
      finishFades(el);
      await el.updateComplete;

      expect(layers(el)).to.eql([{ outgoing: false, opacity: 1 }]);
      expect(
        el.shadowRoot?.querySelectorAll('svg title').length,
        'only the current mode leaves a title behind',
      ).to.equal(1);
    });

    test('draws nothing for a mode it does not recognise', async () => {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator mode="nonsense"></ia-status-indicator>`,
      );
      await settle(el);

      // `mode` is a public string attribute, so this has to degrade rather
      // than take the element out. It draws nothing, and crucially render()
      // still completes, so the element is alive and recovers when set to a
      // real mode.
      expect(el.shadowRoot?.querySelector('.layers')).to.exist;
      expect(el.shadowRoot?.querySelector('.layer.active')).to.not.exist;
      expect(el.shadowRoot?.querySelector('svg')).to.not.exist;

      el.mode = 'success';
      await settle(el);
      expect(el.shadowRoot?.querySelector('.success-icon')).to.exist;
    });

    test('reverses a fade without snapping', async () => {
      const el = await mounted('loading');

      el.mode = 'success';
      await el.updateComplete;
      holdFades(el, MID_FADE_MS);
      el.mode = 'loading';
      await el.updateComplete;
      // a reversed fade starts from where the old one had got to, so its first
      // instant is the opacity the layer was showing
      holdFades(el, 0);

      // going back mid-fade turns both fades around from where they got to,
      // rather than snapping them to their end values
      const opacities = layers(el).map(l => l.opacity);
      expect(
        Math.max(...opacities),
        'a layer is still part way through its fade',
      ).to.be.within(0.05, 0.95);
    });

    test('does not strand the outgoing layer when disconnected mid-fade', async () => {
      const el = await mounted('loading');
      const parent = el.parentNode as Node;

      el.mode = 'success';
      await el.updateComplete;
      expect(layers(el)).to.have.lengthOf(2);

      el.remove();
      parent.appendChild(el);
      await el.updateComplete;

      // the timer that would have cleared it is gone, and nothing reschedules
      expect(layers(el)).to.have.lengthOf(1);
      expect(el.shadowRoot?.querySelectorAll('svg title')).to.have.lengthOf(1);
    });

    test('switching to a third mode mid-fade does not blink', async () => {
      const el = await mounted('loading');

      el.mode = 'success';
      await el.updateComplete;
      holdFades(el, MID_FADE_MS);
      const successLayer = el.shadowRoot?.querySelector('.success-indicator')
        ?.parentElement as HTMLElement;
      const before = Number(getComputedStyle(successLayer).opacity);

      el.mode = 'error';
      await el.updateComplete;
      holdFades(el, 0);

      // the half faded in layer fades back out from where it got to, rather
      // than snapping to nothing
      const after = Number(getComputedStyle(successLayer).opacity);
      expect(before).to.be.within(0.05, 0.95);
      expect(after, `success went from ${before} to ${after}`).to.be.closeTo(
        before,
        0.2,
      );
    });

    test('keeps only the current mode when set back and forth quickly', async () => {
      const el = await mounted('loading');

      el.mode = 'success';
      await el.updateComplete;
      el.mode = 'error';
      await el.updateComplete;
      finishFades(el);
      await el.updateComplete;

      expect(layers(el)).to.eql([{ outgoing: false, opacity: 1 }]);
      expect(el.shadowRoot?.querySelector('.error-icon')).to.exist;
    });
  });
});

describe('IA Status Indicator states', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  const noteText = (el: IAStatusIndicator) =>
    el.shadowRoot?.querySelector('.slow-message')?.textContent?.trim();

  test('shows the slow note once slowAfter elapses', async () => {
    vi.useFakeTimers();
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator slow-after="1000"></ia-status-indicator>`,
    );
    expect(noteText(el)).to.be.undefined;
    expect(el.slow).to.be.false;

    vi.advanceTimersByTime(999);
    await el.updateComplete;
    expect(noteText(el)).to.be.undefined;

    vi.advanceTimersByTime(1);
    await el.updateComplete;
    expect(noteText(el)).to.equal('Taking longer than usual...');
    expect(el.slow).to.be.true;
    expect(el.hasAttribute('slow')).to.be.true;
  });

  test('slowMessage overrides the default note', async () => {
    vi.useFakeTimers();
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        slow-after="100"
        slow-message="Hang tight"
      ></ia-status-indicator>`,
    );
    vi.advanceTimersByTime(100);
    await el.updateComplete;
    expect(noteText(el)).to.equal('Hang tight');
  });

  test('leaving loading clears the note and the timer', async () => {
    vi.useFakeTimers();
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator slow-after="1000"></ia-status-indicator>`,
    );
    const onSlow = vi.fn();
    el.addEventListener('loadingSlow', onSlow);

    vi.advanceTimersByTime(900);
    el.mode = 'success';
    await el.updateComplete;
    vi.advanceTimersByTime(5000);
    await el.updateComplete;
    expect(onSlow).not.toHaveBeenCalled();
    expect(el.slow).to.be.false;

    // Re-entering loading starts a fresh countdown
    el.mode = 'loading';
    await el.updateComplete;
    vi.advanceTimersByTime(999);
    await el.updateComplete;
    expect(el.slow).to.be.false;
    vi.advanceTimersByTime(1);
    await el.updateComplete;
    expect(el.slow).to.be.true;
    expect(onSlow).toHaveBeenCalledTimes(1);

    el.mode = 'error';
    await el.updateComplete;
    expect(el.slow).to.be.false;
    expect(noteText(el)).to.be.undefined;
  });

  test('loadingSlow fires once, bubbling and composed', async () => {
    vi.useFakeTimers();
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator slow-after="500"></ia-status-indicator>`,
    );
    const onSlow = vi.fn();
    document.body.addEventListener('loadingSlow', onSlow);
    vi.advanceTimersByTime(5000);
    await el.updateComplete;
    document.body.removeEventListener('loadingSlow', onSlow);
    expect(onSlow).toHaveBeenCalledTimes(1);
    expect(onSlow.mock.calls[0][0].composed).to.be.true;
  });

  test('stops the timer when disconnected', async () => {
    vi.useFakeTimers();
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator slow-after="500"></ia-status-indicator>`,
    );
    const onSlow = vi.fn();
    el.addEventListener('loadingSlow', onSlow);
    el.remove();
    vi.advanceTimersByTime(5000);
    expect(onSlow).not.toHaveBeenCalled();
  });

  test('no slow note when slowAfter is unset', async () => {
    vi.useFakeTimers();
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator></ia-status-indicator>`,
    );
    vi.advanceTimersByTime(60_000);
    await el.updateComplete;
    expect(el.slow).to.be.false;
  });

  test('Retry button only shows when retryable and in error', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator mode="error"></ia-status-indicator>`,
    );
    const button = () => el.shadowRoot?.querySelector('button');
    expect(button()).to.not.exist;

    el.retryable = true;
    await el.updateComplete;
    expect(button()).to.exist;
    expect(button()?.textContent?.trim()).to.equal('Retry');

    el.retryLabel = 'Try again';
    await el.updateComplete;
    expect(button()?.textContent?.trim()).to.equal('Try again');

    el.mode = 'loading';
    await el.updateComplete;
    expect(button()).to.not.exist;
  });

  test('shows the error message when set', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        mode="error"
        error-message="Could not load"
      ></ia-status-indicator>`,
    );
    expect(
      el.shadowRoot?.querySelector('.error-message')?.textContent?.trim(),
    ).to.equal('Could not load');
  });

  test('clicking Retry fires retryRequested and leaves the mode alone', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator mode="error" retryable></ia-status-indicator>`,
    );
    const onRetry = vi.fn();
    document.body.addEventListener('retryRequested', onRetry);
    el.shadowRoot?.querySelector('button')?.click();
    document.body.removeEventListener('retryRequested', onRetry);

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onRetry.mock.calls[0][0].composed).to.be.true;
    expect(el.mode).to.equal('error');
  });

  test('aria-busy follows loading mode, on the layers and not the host', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator></ia-status-indicator>`,
    );
    const layers = () => el.shadowRoot!.querySelector('.layers')!;
    expect(layers().hasAttribute('aria-busy')).to.be.false;

    el.slowAfter = 1000;
    await el.updateComplete;
    expect(layers().getAttribute('aria-busy')).to.equal('true');
    expect(el.hasAttribute('aria-busy')).to.be.false;

    el.mode = 'success';
    await el.updateComplete;
    expect(layers().hasAttribute('aria-busy')).to.be.false;

    el.mode = 'loading';
    await el.updateComplete;
    expect(layers().getAttribute('aria-busy')).to.equal('true');
  });

  test('aria-busy is set when retryable or errorMessage opt in', async () => {
    for (const attrs of [{ retryable: true }, { errorMessage: 'Oops' }]) {
      const el = await fixture<IAStatusIndicator>(
        html`<ia-status-indicator
          .retryable=${attrs.retryable ?? false}
          .errorMessage=${attrs.errorMessage}
        ></ia-status-indicator>`,
      );
      expect(
        el.shadowRoot!.querySelector('.layers')!.getAttribute('aria-busy'),
      ).to.equal('true');
    }
  });

  test('changing slowAfter while the note shows keeps it and fires once', async () => {
    vi.useFakeTimers();
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator slow-after="100"></ia-status-indicator>`,
    );
    const onSlow = vi.fn();
    el.addEventListener('loadingSlow', onSlow);
    vi.advanceTimersByTime(100);
    await el.updateComplete;
    expect(el.slow).to.be.true;

    el.slowAfter = 200;
    await el.updateComplete;
    vi.advanceTimersByTime(1000);
    await el.updateComplete;
    expect(el.slow).to.be.true;
    expect(onSlow).toHaveBeenCalledTimes(1);
  });

  test('the announcer is not inside an aria-busy element', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator slow-after="100"></ia-status-indicator>`,
    );
    const announcer = el.shadowRoot!.querySelector('.announcer')!;
    expect(announcer.closest('[aria-busy]')).to.equal(null);
    expect(el.closest('[aria-busy]')).to.equal(null);
  });

  test('defaults render no message block', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator mode="error"></ia-status-indicator>`,
    );
    expect(el.shadowRoot?.querySelector('.messages')).to.not.exist;
    expect(el.slowAfter).to.equal(0);
    expect(el.retryable).to.be.false;
    expect(el.slow).to.be.false;
    expect(el.hasAttribute('slow')).to.be.false;
  });

  test('the message block does not widen the host', async () => {
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        mode="error"
        retryable
        error-message="Something went wrong while loading this very long thing"
        style="--ia-theme-icon-width: 48px"
      ></ia-status-indicator>`,
    );
    expect(el.getBoundingClientRect().width).to.equal(48);
  });

  test('has no axe violations in the slow and error states', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const el = await fixture<IAStatusIndicator>(
      html`<ia-status-indicator
        slow-after="100"
        retryable
        error-message="Could not load"
      ></ia-status-indicator>`,
    );
    vi.advanceTimersByTime(100);
    await el.updateComplete;
    // axe schedules its own timers
    vi.useRealTimers();
    expect((await axe.run(el)).violations).to.deep.equal([]);

    el.mode = 'error';
    await el.updateComplete;
    expect((await axe.run(el)).violations).to.deep.equal([]);
  });
});
