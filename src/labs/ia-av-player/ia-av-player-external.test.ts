import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAVPlayer } from './ia-av-player';
import type { AVExternalSelectDetail, AVListTrack, AVTrack } from './models';
import { arrowMp3, track, tracks } from './player.test-helpers';
import testCard from './assets/test-card.webm';

const list = (count = 3): AVListTrack[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `ext-${i}`,
    title: `External ${i}`,
    duration: i ? 60 : undefined,
  }));

const made: IAAVPlayer[] = [];

async function player({
  own = tracks(),
  external = null as AVListTrack[] | null,
  autoplay = false,
  mediaType = 'audio',
} = {}) {
  const el = await fixture<IAAVPlayer>(
    html`<ia-av-player
      style="width: 780px; background: #000"
      media-type=${mediaType}
      ?autoplay=${autoplay}
      .externalTracks=${external}
      .tracks=${own}
    >
      <div slot="external">Embed</div>
    </ia-av-player>`,
  );
  made.push(el);
  await settle(el);
  return el;
}

const find = <T extends Element = HTMLElement>(
  el: IAAVPlayer,
  selector: string,
) => el.shadowRoot!.querySelector<T>(selector)!;
const playlist = (el: IAAVPlayer) => find(el, 'ia-av-player-playlist');
const rows = (el: IAAVPlayer) =>
  Array.from(playlist(el).shadowRoot!.querySelectorAll('li button'));
const current = (el: IAAVPlayer) =>
  rows(el).findIndex(row => row.hasAttribute('aria-current'));
const controls = (el: IAAVPlayer) => find(el, 'ia-av-player-audio-controls');
const shown = (element: Element) => element.getClientRects().length > 0;

async function settle(el: IAAVPlayer): Promise<void> {
  await elementUpdated(el);
  await elementUpdated(playlist(el));
  await aTimeout(30);
}

async function playing(el: IAAVPlayer): Promise<void> {
  el.play();
  await vi.waitFor(() => expect(el.status).to.equal('playing'));
}

afterEach(() => {
  for (const el of made.splice(0)) el.remove();
  vi.restoreAllMocks();
});

describe('external mode', () => {
  test('never plays, whatever asks it to', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play');
    const el = await player({ external: list(), autoplay: true });

    el.play();
    el.togglePlay();
    el.next();
    el.previous();
    el.selectTrack('two');
    await el.togglePictureInPicture();
    (rows(el)[1] as HTMLButtonElement).click();
    controls(el).dispatchEvent(
      new CustomEvent('avaction', { detail: { type: 'scrubTo', value: 1 } }),
    );
    await settle(el);

    expect(play).not.toHaveBeenCalled();
    expect(el.paused).to.equal(true);
    expect(el.currentTrack!.id).to.equal('one');
  });

  test('leaves Space on a clicked row to the row', async () => {
    const el = await player({ external: list() });
    const picked: number[] = [];
    el.addEventListener('externaltrackselect', e =>
      picked.push((e as CustomEvent<AVExternalSelectDetail>).detail.index),
    );

    await userEvent.click(rows(el)[1]);
    await userEvent.keyboard(' ');

    expect(picked).to.deep.equal([1, 1]);
  });

  test('shows the slot and the external list in place of the controls', async () => {
    const el = await player({ external: list() });
    const slot = find<HTMLSlotElement>(el, 'slot[name="external"]');

    expect(shown(slot.assignedElements()[0])).to.equal(true);
    expect(shown(controls(el))).to.equal(false);
    expect(rows(el).length).to.equal(3);
    expect(find(el, 'section').getAttribute('aria-label')).to.equal(
      'Audio player',
    );
    const lengths = rows(el).map(row =>
      row.querySelector('.length')!.textContent!.trim(),
    );
    expect(lengths).to.deep.equal(['-:--', '01:00', '01:00']);

    el.externalTracks = null;
    await settle(el);
    expect(shown(slot.assignedElements()[0])).to.equal(false);
    expect(shown(controls(el))).to.equal(true);
  });

  test('pauses mid-play, and gives back the same place', async () => {
    const el = await player();
    el.selectTrack('two');
    await vi.waitFor(() => expect(el.currentTime).to.be.greaterThan(0));

    el.externalTracks = list();
    await settle(el);
    const at = el.currentTime;
    expect(el.paused).to.equal(true);
    expect(find<HTMLAudioElement>(el, 'audio').paused).to.equal(true);

    el.externalTracks = null;
    await settle(el);
    expect(el.paused).to.equal(true);
    expect(el.currentTrack!.id).to.equal('two');
    expect(el.currentTime).to.equal(at);
    expect(current(el)).to.equal(1);
  });

  test('pauses the element if something else starts it', async () => {
    const el = await player({ external: list() });
    const audio = find<HTMLAudioElement>(el, 'audio');

    await audio.play().catch(() => {});

    await vi.waitFor(() => expect(audio.paused).to.equal(true));
    expect(el.paused).to.equal(true);
  });

  test('does not play when it is turned on from a trackchange', async () => {
    const el = await player();
    el.addEventListener('trackchange', () => (el.externalTracks = list()));
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play');

    el.selectTrack('two');
    await settle(el);

    expect(play).not.toHaveBeenCalled();
  });

  test('releases the system media controls', async () => {
    const handlers = new Map<string, unknown>();
    const real = navigator.mediaSession.setActionHandler.bind(
      navigator.mediaSession,
    );
    vi.spyOn(navigator.mediaSession, 'setActionHandler').mockImplementation(
      (action, handler) => {
        handlers.set(action, handler);
        real(action, handler);
      },
    );
    const el = await player();
    await playing(el);
    await vi.waitFor(() => expect(handlers.get('play')).to.be.a('function'));

    el.externalTracks = list();
    await settle(el);

    expect([...handlers.values()].filter(Boolean)).to.deep.equal([]);
    expect(navigator.mediaSession.metadata).to.equal(null);
  });

  test('tries an autoplay once it is turned off', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play');
    const el = await player({ external: list(), autoplay: true });
    expect(play).not.toHaveBeenCalled();

    el.externalTracks = null;
    await settle(el);

    expect(play).toHaveBeenCalledOnce();
  });

  test('reports a chosen row, and only the host moves the highlight', async () => {
    const external = list();
    const el = await player({ external });
    const chosen: AVExternalSelectDetail[] = [];
    el.addEventListener('externaltrackselect', e =>
      chosen.push((e as CustomEvent<AVExternalSelectDetail>).detail),
    );

    (rows(el)[2] as HTMLButtonElement).click();
    await settle(el);
    expect(chosen).to.deep.equal([{ track: external[2], index: 2 }]);
    expect(current(el)).to.equal(-1);

    el.externalTrackId = 'ext-2';
    await settle(el);
    expect(current(el)).to.equal(2);
  });

  test('pages a long list and follows the highlight', async () => {
    const el = await player({ external: list(40) });
    const root = playlist(el).shadowRoot!;
    expect(root.querySelectorAll('.dot').length).to.equal(3);

    el.externalTrackId = 'ext-35';

    await vi.waitFor(() =>
      expect(
        root.querySelector('.dot[aria-current]')!.getAttribute('aria-label'),
      ).to.equal('Page 3 of 3'),
    );
  });

  test('takes an empty list', async () => {
    const el = await player({ external: [] });

    expect(rows(el).length).to.equal(0);
    expect(shown(controls(el))).to.equal(false);
    expect((await axe.run(el)).violations).to.deep.equal([]);
  });

  test('allows the tracks to be set meanwhile', async () => {
    const el = await player({ external: list() });
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play');

    el.tracks = [track('new', [arrowMp3])];
    await settle(el);
    expect(rows(el).length).to.equal(3);

    el.externalTracks = null;
    await settle(el);
    expect(rows(el).length).to.equal(1);
    expect(play).not.toHaveBeenCalled();
  });

  test('closes the settings menu and the transcript', async () => {
    const own: AVTrack[] = [
      track('words', [arrowMp3], { transcriptUrl: 'words.vtt' }),
    ];
    const el = await player({ own });
    el.loadTimedText = async () => 'WEBVTT\n\n00:01.000 --> 00:02.000\nLine';
    el.transcriptOpen = true;
    const settings = () =>
      controls(el).shadowRoot!.querySelector<HTMLButtonElement>('.settings')!;
    settings().click();
    await settle(el);

    el.externalTracks = list();
    await settle(el);
    expect(el.transcriptOpen).to.equal(false);
    expect(shown(find(el, 'ia-av-player-transcript'))).to.equal(false);

    el.externalTracks = null;
    await settle(el);
    expect(settings().getAttribute('aria-expanded')).to.equal('false');
  });

  test('moves focus from the controls to the first row', async () => {
    const el = await player();
    controls(el).shadowRoot!.querySelector<HTMLElement>('.play')!.focus();

    el.externalTracks = list();

    await vi.waitFor(() =>
      expect(playlist(el).shadowRoot!.activeElement).to.equal(rows(el)[0]),
    );
  });

  test('leaves focus alone when it was elsewhere', async () => {
    const el = await player();

    el.externalTracks = list();
    await settle(el);

    expect(document.activeElement).to.equal(document.body);
  });

  test('hides the video stage', async () => {
    const own = [
      track('clip', [], {
        sources: [{ url: testCard, mimetype: 'video/webm' }],
      }),
    ];
    const el = await player({ own, mediaType: 'video' });

    el.externalTracks = list();
    await settle(el);

    expect(shown(find(el, '.stage'))).to.equal(false);
  });

  test('has no accessibility violations', async () => {
    const el = await player({ external: list(20) });
    el.externalTrackId = 'ext-1';
    await settle(el);

    expect((await axe.run(el)).violations).to.deep.equal([]);
  });
});
