import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import type { IATranscriptView } from '@src/elements/ia-transcript-view/ia-transcript-view';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import type { AVTrack } from './models';
import { arrowMp3, springMp3, track } from './player.test-helpers';
import testCard from './assets/test-card.webm';

const VTT = `WEBVTT

00:00:00.000 --> 00:00:10.000
First line

00:00:10.000 --> 00:00:20.000
Second line

00:00:20.000 --> 00:00:30.000
Third line
`;

const list = (): AVTrack[] => [
  track('one', [arrowMp3], { transcriptUrl: 'one.vtt' }),
  track('two', [springMp3], { transcriptUrl: 'two.vtt' }),
  track('three', [arrowMp3]),
];

const made: IAAVPlayer[] = [];

/** A loader that answers every file with `text` */
const loader = (text: string) =>
  vi.fn<(url: string) => Promise<string>>(async () => text);

async function player({
  tracks = list(),
  load = loader(VTT),
  mediaType = 'audio',
} = {}) {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: 780px; background: #000"
      media-type=${mediaType}
      .loadTimedText=${load}
      .tracks=${tracks}
    ></ia-av-player>`,
  );
  made.push(el);
  await settle(el);
  return { el, load };
}

const host = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('ia-av-player-transcript')!;
const panelRoot = (el: IAAVPlayer) => host(el).shadowRoot!;
const toggle = (el: IAAVPlayer) =>
  panelRoot(el).querySelector<HTMLButtonElement>('.toggle');
const panel = (el: IAAVPlayer) =>
  panelRoot(el).querySelector<HTMLElement>('.panel')!;
const view = (el: IAAVPlayer) =>
  panelRoot(el).querySelector<IATranscriptView>('ia-transcript-view');
const lines = (el: IAAVPlayer) =>
  Array.from(
    view(el)?.shadowRoot?.querySelectorAll<HTMLElement>(
      'ia-transcript-entry',
    ) ?? [],
  );
const activeText = (el: IAAVPlayer) =>
  lines(el)
    .filter(line => line.hasAttribute('isactive'))
    .map(line => line.shadowRoot!.textContent!.trim());
const status = (el: IAAVPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent!.trim();

async function settle(el: IAAVPlayer): Promise<void> {
  await elementUpdated(el);
  await aTimeout(30);
  await elementUpdated(host(el));
  const current = view(el);
  if (current) await elementUpdated(current);
  await aTimeout(30);
}

async function openPanel(el: IAAVPlayer): Promise<void> {
  toggle(el)!.click();
  await settle(el);
}

afterEach(() => {
  made.splice(0).forEach(el => el.pause());
});

describe('IA AV Player transcript', () => {
  test('loads nothing until opened, and only once', async () => {
    const { el, load } = await player();
    const seen = vi.fn();
    el.addEventListener('transcripttoggle', e =>
      seen((e as CustomEvent).detail),
    );
    expect(toggle(el)!.textContent!.trim()).to.equal('Transcript');
    expect(toggle(el)!.getAttribute('aria-expanded')).to.equal('false');
    expect(panel(el).hidden).to.be.true;
    expect(load).not.toHaveBeenCalled();

    await openPanel(el);
    expect(el.transcriptOpen).to.be.true;
    expect(toggle(el)!.getAttribute('aria-expanded')).to.equal('true');
    expect(toggle(el)!.getAttribute('aria-controls')).to.equal(panel(el).id);
    expect(panel(el).getAttribute('aria-label')).to.equal('Transcript');
    expect(lines(el).length).to.equal(3);
    await openPanel(el);
    expect(panel(el).hidden).to.be.true;
    await openPanel(el);

    expect(load.mock.calls).to.deep.equal([['one.vtt']]);
    expect(seen.mock.calls.map(([detail]) => detail.open)).to.deep.equal([
      true,
      false,
      true,
    ]);
  });

  test('takes a label, and opens when the host says, quietly', async () => {
    const { el } = await player();
    const seen = vi.fn();
    el.addEventListener('transcripttoggle', seen);
    el.transcriptLabel = 'Lyrics (AI)';
    el.transcriptOpen = true;
    await settle(el);

    expect(toggle(el)!.textContent!.trim()).to.equal('Lyrics (AI)');
    expect(panel(el).getAttribute('aria-label')).to.equal('Lyrics (AI)');
    expect(lines(el).length).to.equal(3);
    expect(seen).not.toHaveBeenCalled();
  });

  test('follows a seek', async () => {
    const { el } = await player();
    await openPanel(el);

    el.seekTo(12);
    await settle(el);
    expect(activeText(el)).to.deep.equal(['Second line']);
    expect(lines(el)[1].getAttribute('aria-current')).to.equal('true');
  });

  test('plays audio from a picked line, and keeps following', async () => {
    // Times inside the bundled clip, so playing it stays on the picked line.
    const short = VTT.replaceAll('00:00:10.000', '00:00:00.100').replaceAll(
      '00:00:20.000',
      '00:00:00.200',
    );
    const { el } = await player({ load: loader(short) });
    await openPanel(el);

    lines(el)[2].click();
    expect(el.currentTime).to.equal(0.2);
    expect(el.paused).to.be.false;
    await settle(el);

    expect(view(el)!.autoScroll).to.be.true;
    expect(activeText(el)).to.deep.equal(['Third line']);
  });

  test('seeks a paused video without playing it', async () => {
    const { el } = await player({
      mediaType: 'video',
      tracks: [
        {
          id: 'film',
          title: 'Film',
          duration: 30,
          sources: [{ url: testCard, mimetype: 'video/webm' }],
          transcriptUrl: 'film.vtt',
        },
      ],
    });
    await openPanel(el);

    lines(el)[1].click();

    expect(el.currentTime).to.equal(10);
    expect(el.paused).to.be.true;
  });

  test('stays open across tracks, and leaves one without', async () => {
    const { el, load } = await player();
    await openPanel(el);

    el.selectTrack('two', { play: false });
    await settle(el);
    expect(panel(el).hidden).to.be.false;
    expect(lines(el).length).to.equal(3);
    expect(load.mock.calls).to.deep.equal([['one.vtt'], ['two.vtt']]);

    el.selectTrack('three', { play: false });
    await settle(el);
    expect(toggle(el)).to.be.null;
    expect(view(el)).to.be.null;
  });

  test('keeps focus on the button when the track changes', async () => {
    const { el } = await player();
    await openPanel(el);
    lines(el)[0].focus();

    el.selectTrack('two', { play: false });
    await settle(el);

    expect(panelRoot(el).activeElement).to.equal(toggle(el));
  });

  test('ignores a file that arrives after the track changed', async () => {
    let answer: (text: string) => void = () => {};
    const load = vi.fn((url: string) =>
      url === 'one.vtt'
        ? new Promise<string>(resolve => (answer = resolve))
        : Promise.resolve(VTT.replace('First line', 'Another song')),
    );
    const { el } = await player({ load });
    await openPanel(el);
    el.selectTrack('two', { play: false });
    await settle(el);

    answer(VTT);
    await settle(el);

    expect(lines(el)[0].shadowRoot!.textContent).to.contain('Another song');
  });

  for (const [how, failing] of [
    ['cannot be had', () => Promise.reject(new Error('404'))],
    ['is empty', () => Promise.resolve('')],
  ] as const) {
    test(`says so when the file ${how}, and tries again`, async () => {
      const load = vi.fn<(url: string) => Promise<string>>(failing);
      const { el } = await player({ load });
      await openPanel(el);

      expect(panel(el).textContent!.trim()).to.equal(
        "The transcript couldn't be loaded.",
      );
      expect(status(el)).to.equal("The transcript couldn't be loaded.");

      load.mockImplementation(async () => VTT);
      await openPanel(el);
      await openPanel(el);
      expect(lines(el).length).to.equal(3);
    });
  }

  test('works from the keyboard', async () => {
    const { el } = await player();
    el.seekTo(12);
    await settle(el);
    toggle(el)!.focus();
    await userEvent.keyboard('{Enter}');
    await settle(el);

    const focused = () => view(el)!.shadowRoot!.activeElement;
    expect(lines(el).map(line => line.tabIndex)).to.deep.equal([-1, 0, -1]);
    await userEvent.tab();
    expect(focused()).to.equal(lines(el)[1]);
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).to.equal(lines(el)[2]);
    await userEvent.keyboard('{Home}');
    expect(focused()).to.equal(lines(el)[0]);
    await userEvent.keyboard('{End}');
    await userEvent.keyboard('{ArrowUp}');
    await userEvent.keyboard('{ArrowUp}');
    await userEvent.keyboard('{Enter}');
    expect(el.currentTime).to.equal(0);
    expect(el.paused).to.be.false;

    await userEvent.keyboard('{Escape}');
    await settle(el);
    expect(panel(el).hidden).to.be.true;
    expect(panelRoot(el).activeElement).to.equal(toggle(el));
  });

  for (const [time, seconds] of [
    ['59:59', 3599],
    ['1:02:03', 3723],
    ['10:02:03', 36123],
  ] as const) {
    test(`keeps ${time} clear of the lines`, async () => {
      const { el } = await player({
        tracks: [
          track('long', [arrowMp3], {
            duration: seconds,
            transcriptUrl: 'long.vtt',
          }),
        ],
      });
      el.seekTo(seconds);
      await openPanel(el);

      const root = view(el)!.shadowRoot!;
      const shown = root.querySelector<HTMLElement>('.time-display')!;
      const range = document.createRange();
      range.selectNodeContents(shown);
      const text = root.querySelectorAll('.col')[1].getBoundingClientRect();

      expect(shown.textContent!.trim()).to.equal(time);
      expect(range.getClientRects().length).to.be.greaterThan(0);
      expect(text.left - range.getBoundingClientRect().right).to.be.at.least(8);
    });
  }

  for (const [width, each] of [
    [780, true],
    [380, false],
  ] as const) {
    test(`lays out its lines for a ${width}px player`, async () => {
      const { el } = await player();
      el.style.width = `${width}px`;
      await openPanel(el);

      // The sample lines are short enough to share a row when run together.
      const [first, second] = lines(el).map(line =>
        line.getBoundingClientRect(),
      );
      expect(second.top > first.top).to.equal(each);
    });
  }

  test('takes colors from the page', async () => {
    const { el } = await player();
    const style = el.style;
    const colors = () => [
      getComputedStyle(lines(el)[1]).color,
      getComputedStyle(panel(el)).backgroundColor,
      getComputedStyle(panel(el)).borderTopColor,
    ];
    await openPanel(el);
    expect(colors()).to.deep.equal([
      'rgb(153, 153, 153)',
      'rgba(0, 0, 0, 0.85)',
      'rgba(255, 255, 255, 0.2)',
    ]);

    style.setProperty('--ia-theme-transcript-normal-text-color', '#010203');
    expect(colors()[0]).to.equal('rgb(1, 2, 3)');

    const theme = '--ia-theme-av-player-transcript';
    style.setProperty(`${theme}-text-color`, '#040506');
    style.setProperty(`${theme}-background-color`, '#070809');
    style.setProperty(`${theme}-border-color`, '#0a0b0c');
    expect(colors()).to.deep.equal([
      'rgb(4, 5, 6)',
      'rgb(7, 8, 9)',
      'rgb(10, 11, 12)',
    ]);
  });

  test('has no violations when open', async () => {
    const { el } = await player();
    el.seekTo(12);
    await openPanel(el);

    const { violations } = await axe.run(el);
    expect(violations.map(v => v.id)).to.deep.equal([]);
  });
});
