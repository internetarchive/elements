import { elementUpdated, fixture } from '@open-wc/testing-helpers';
import { expect, test } from 'vitest';
import { html } from 'lit';

import './ia-av-player';
import type { IAAvPlayer } from './ia-av-player';
import { track } from './player.test-helpers';
import testCard from './assets/test-card.webm';

test('lays out under a policy that blocks style attributes', async () => {
  // The policy lasts as long as this file's page, so this test is on its own.
  const policy = document.createElement('meta');
  policy.httpEquiv = 'Content-Security-Policy';
  policy.content = "style-src-attr 'none'";
  document.head.append(policy);
  const blocked: string[] = [];
  document.addEventListener('securitypolicyviolation', e =>
    blocked.push(e.violatedDirective),
  );

  const list = Array.from({ length: 20 }, (_, i) =>
    track(String(i), undefined, {
      waveformUrl:
        'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>',
    }),
  );
  const el = await fixture<IAAvPlayer>(
    html`<ia-av-player .tracks=${list}></ia-av-player>`,
  );
  el.style.width = '780px';
  el.seekTo(45);
  await elementUpdated(el);
  el.shadowRoot!.querySelector('ia-av-player-audio-controls')!
    .shadowRoot!.querySelector('.pill')!
    .dispatchEvent(
      new MouseEvent('contextmenu', {
        bubbles: true,
        composed: true,
        cancelable: true,
        clientX: 60,
        clientY: 40,
      }),
    );
  await new Promise(resolve => setTimeout(resolve, 100));

  const root = (node: Element, selector: string) =>
    node.shadowRoot!.querySelector<HTMLElement>(selector)!;
  const playlist = root(el, 'ia-av-player-playlist');
  const controls = root(el, 'ia-av-player-audio-controls');
  const rows = root(playlist, 'ol');
  const fill = root(root(controls, 'ia-waveform-progress'), '#fill');
  const rail = root(root(controls, 'ia-scrubber-bar'), '.container');

  expect(rows.style.getPropertyValue('--last-column--')).to.equal('4');
  expect(getComputedStyle(rows).gridTemplateRows.split(' ').length).to.equal(8);
  const menu = el.shadowRoot!.querySelector<HTMLElement>(
    'ia-av-player-context-menu',
  )!;
  expect(menu.style.left).not.to.equal('');
  expect(fill.style.width).to.equal('50%');
  expect(rail.style.getPropertyValue('--fill-percent--')).to.equal('50%');
  expect(rail.style.getPropertyValue('--buffer-percent--')).to.equal('0%');

  const videoPlayer = await fixture<IAAvPlayer>(
    html`<ia-av-player
      media-type="video"
      .tracks=${[
        track('wide', undefined, {
          sources: [
            { url: testCard, mimetype: 'video/webm', width: 320, height: 180 },
          ],
        }),
      ]}
    ></ia-av-player>`,
  );
  videoPlayer.style.width = '640px';
  await new Promise(resolve => setTimeout(resolve, 100));
  const stage = root(videoPlayer, '.stage');
  expect(stage.style.getPropertyValue('--av-player-video-ratio--')).to.equal(
    String(320 / 180),
  );
  expect(stage.getBoundingClientRect().height).to.equal(360);

  videoPlayer.seekTo(1);
  const videoControls = root(videoPlayer, 'ia-av-player-video-controls');
  const seek = root(videoControls, '.seek');
  const row = seek.getBoundingClientRect();
  seek.dispatchEvent(
    new PointerEvent('pointermove', {
      pointerType: 'mouse',
      clientX: row.left + row.width / 2,
    }),
  );
  await new Promise(resolve => setTimeout(resolve, 100));
  const preview = root(videoControls, 'ia-av-player-preview');
  expect(preview.style.left).not.to.equal('');
  expect(preview.style.getPropertyValue('--caret-x--')).not.to.equal('');

  const transcribed = await fixture<IAAvPlayer>(
    html`<ia-av-player
      transcript-open
      .loadTimedText=${async () => 'WEBVTT\n\n00:01.000 --> 00:02.000\nLine'}
      .tracks=${[track('words', undefined, { transcriptUrl: 'words.vtt' })]}
    ></ia-av-player>`,
  );
  transcribed.seekTo(1.5);
  await new Promise(resolve => setTimeout(resolve, 100));
  const view = root(
    root(transcribed, 'ia-av-player-transcript'),
    'ia-transcript-view',
  );
  expect(root(view, '.time-display').style.top).not.to.equal('');
  expect(blocked).to.deep.equal([]);
});
