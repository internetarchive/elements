import { fixture, fixtureCleanup } from '@open-wc/testing-helpers';
import axe from 'axe-core';
import { html, render } from 'lit';
import { afterEach, describe, expect, test, vi } from 'vitest';

import './ia-bookreader-visual-adjustments';
import type { IABookreaderVisualAdjustments } from './ia-bookreader-visual-adjustments';
import {
  createVisualAdjustmentOptions,
  VisualAdjustmentsProvider,
} from './visual-adjustments-provider';
import { fakeBookReader, sampleItem } from '../bookreader.test-helper';

const OPTION_ORDER = ['brightness', 'contrast', 'invert', 'grayscale'];

/** The checkbox for an option, found by its position. */
function box(
  panel: IABookreaderVisualAdjustments,
  id: string,
): HTMLInputElement {
  return panel.shadowRoot!.querySelectorAll<HTMLInputElement>(
    'input[type="checkbox"]',
  )[OPTION_ORDER.indexOf(id)];
}

async function renderPanel() {
  const options = createVisualAdjustmentOptions();
  const el = await fixture<IABookreaderVisualAdjustments>(html`
    <ia-bookreader-visual-adjustments
      .options=${options}
    ></ia-bookreader-visual-adjustments>
  `);
  return el;
}

describe('ia-bookreader-visual-adjustments', () => {
  afterEach(() => fixtureCleanup());

  test('reports its options when it first renders', async () => {
    const options = createVisualAdjustmentOptions();
    const listener = vi.fn();
    const host = document.createElement('div');
    host.addEventListener('visualAdjustmentOptionChanged', listener);
    document.body.appendChild(host);
    render(
      html`<ia-bookreader-visual-adjustments
        .options=${options}
      ></ia-bookreader-visual-adjustments>`,
      host,
    );
    await (host.firstElementChild as IABookreaderVisualAdjustments)
      .updateComplete;

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0][0].detail).to.deep.include({
      activeCount: 0,
      changedOptionId: '',
    });
    host.remove();
  });

  test('turns an option on and shows its slider', async () => {
    const el = await renderPanel();
    const listener = vi.fn();
    el.addEventListener('visualAdjustmentOptionChanged', listener);

    const checkbox = el.shadowRoot!.querySelector<HTMLInputElement>(
      'input[type="checkbox"]',
    )!;
    expect(el.shadowRoot!.querySelector('.range.visible')).to.not.exist;

    checkbox.click();
    await el.updateComplete;

    expect(el.activeCount).to.equal(1);
    expect(listener.mock.lastCall![0].detail.changedOptionId).to.equal(
      'brightness',
    );
    expect(el.shadowRoot!.querySelectorAll('.range.visible').length).to.equal(
      1,
    );
  });

  test('keeps its checkboxes available to the keyboard', async () => {
    const el = await renderPanel();

    const checkbox = box(el, 'invert');
    expect(getComputedStyle(checkbox).display).to.not.equal('none');
    checkbox.focus();
    expect(el.shadowRoot!.activeElement).to.equal(checkbox);
  });

  test('moves focus to the slider when an option with one is turned on', async () => {
    const el = await renderPanel();

    box(el, 'brightness').click();
    await el.updateComplete;

    await vi.waitFor(() =>
      expect(el.shadowRoot!.activeElement).to.equal(
        el.shadowRoot!.querySelector('input[name="brightness_range"]'),
      ),
    );
  });

  test('reports a slider change', async () => {
    const el = await renderPanel();
    box(el, 'contrast').click();
    await el.updateComplete;
    const listener = vi.fn();
    el.addEventListener('visualAdjustmentOptionChanged', listener);

    const slider = el.shadowRoot!.querySelector<HTMLInputElement>(
      'input[name="contrast_range"]',
    )!;
    slider.value = '120';
    slider.dispatchEvent(new Event('input'));
    slider.dispatchEvent(new Event('change'));
    await el.updateComplete;

    const contrast = listener.mock.lastCall![0].detail.options.find(
      (o: { id: string }) => o.id === 'contrast',
    );
    expect(contrast.value).to.equal(120);
    expect(
      el.shadowRoot!.querySelector('.range.visible [aria-hidden]')?.textContent,
    ).to.equal('120%');
  });

  test('fires zoom events from its buttons, and hides them on request', async () => {
    const el = await renderPanel();
    const zoomIn = vi.fn();
    const zoomOut = vi.fn();
    el.addEventListener('visualAdjustmentZoomIn', zoomIn);
    el.addEventListener('visualAdjustmentZoomOut', zoomOut);

    el.shadowRoot!.querySelector<HTMLButtonElement>('.zoom_in')!.click();
    el.shadowRoot!.querySelector<HTMLButtonElement>('.zoom_out')!.click();
    expect(zoomIn).toHaveBeenCalledOnce();
    expect(zoomOut).toHaveBeenCalledOnce();

    el.showZoomControls = false;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.zoom_in')).to.not.exist;
  });

  test('has no axe violations', async () => {
    const el = await renderPanel();
    el.renderHeader = true;
    el.shadowRoot!.querySelector<HTMLInputElement>(
      'input[type="checkbox"]',
    )!.click();
    await el.updateComplete;

    const { violations } = await axe.run(el);
    expect(violations).toEqual([]);
  });
});

describe('VisualAdjustmentsProvider', () => {
  afterEach(() => fixtureCleanup());

  function setup() {
    const bookreader = fakeBookReader();
    const onProviderChange = vi.fn();
    const provider = new VisualAdjustmentsProvider({
      baseHost: 'archive.org',
      bookreader,
      item: sampleItem,
      signedIn: false,
      isAdmin: false,
      onProviderChange,
    });
    return { bookreader, onProviderChange, provider };
  }

  test('applies the active filters to the book and counts them', async () => {
    const { bookreader, onProviderChange, provider } = setup();
    const host = await fixture<HTMLElement>(
      html`<div>${provider.component}</div>`,
    );
    const panel = host.querySelector(
      'ia-bookreader-visual-adjustments',
    ) as IABookreaderVisualAdjustments;
    await panel.updateComplete;
    bookreader.css.mockClear();
    onProviderChange.mockClear();

    box(panel, 'brightness').click();
    box(panel, 'invert').click();

    expect(bookreader.css).toHaveBeenLastCalledWith(
      'filter',
      'brightness(120%) invert(100%)',
    );
    expect(provider.menuDetails).to.equal('(2 active)');
    expect(onProviderChange).toHaveBeenCalled();
  });

  test('counts options that are already on when rebuilt', () => {
    const options = createVisualAdjustmentOptions();
    options[0].active = true;
    options[2].active = true;

    const provider = new VisualAdjustmentsProvider(
      {
        baseHost: 'archive.org',
        bookreader: fakeBookReader(),
        item: sampleItem,
        signedIn: false,
        isAdmin: false,
        onProviderChange: () => {},
      },
      options,
    );

    expect(provider.activeCount).to.equal(2);
    expect(provider.menuDetails).to.equal('(2 active)');
  });

  test('zooms BookReader', async () => {
    const { bookreader, provider } = setup();
    const host = await fixture<HTMLElement>(
      html`<div>${provider.component}</div>`,
    );
    const panel = host.querySelector(
      'ia-bookreader-visual-adjustments',
    ) as IABookreaderVisualAdjustments;
    await panel.updateComplete;

    panel.shadowRoot!.querySelector<HTMLButtonElement>('.zoom_in')!.click();
    panel.shadowRoot!.querySelector<HTMLButtonElement>('.zoom_out')!.click();

    expect(bookreader.zoom).toHaveBeenNthCalledWith(1, 1);
    expect(bookreader.zoom).toHaveBeenNthCalledWith(2, -1);
  });

  test('each call gets its own options unless some are passed', () => {
    expect(createVisualAdjustmentOptions()).to.not.equal(
      createVisualAdjustmentOptions(),
    );
  });
});
