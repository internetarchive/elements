import {
  aTimeout,
  elementUpdated,
  fixture,
  oneEvent,
} from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import './ia-av-player';
import type { IAAvPlayer } from './ia-av-player';
import type { AvPlayerStatus, AvSource, AvTrack } from './models';
import testCard from './assets/test-card.webm';

const BROKEN = 'data:video/webm;base64,AAAA';

/** A source of the bundled clip, told apart by a fragment */
const source = (height: number, url = `${testCard}#${height}`): AvSource => ({
  url,
  mimetype: 'video/webm',
  height,
});

const clip = (id: string, sources: AvSource[]): AvTrack => ({
  id,
  title: `Video ${id}`,
  duration: 3,
  sources,
});
const two = () => [source(240), source(480)];

const made: IAAvPlayer[] = [];

async function player(tracks: AvTrack[]): Promise<IAAvPlayer> {
  const el = await fixture<IAAvPlayer>(
    html`<ia-av-player
      media-type="video"
      style="width: 800px"
      .tracks=${tracks}
    ></ia-av-player>`,
  );
  made.push(el);
  await settle(el);
  return el;
}

const host = (el: IAAvPlayer) =>
  el.shadowRoot!.querySelector('ia-av-player-video-controls')!;
const video = (el: IAAvPlayer) => el.shadowRoot!.querySelector('video')!;

async function settle(el: IAAvPlayer): Promise<void> {
  await elementUpdated(el);
  await aTimeout(50);
  await elementUpdated(host(el));
}

const until = (el: IAAvPlayer, value: AvPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(value), 4000);

/** The labels and checked state in the menu's quality section */
async function qualityMenu(el: IAAvPlayer): Promise<HTMLElement[]> {
  host(el).shadowRoot!.querySelector<HTMLElement>('.settings')!.click();
  await settle(el);
  const menu = host(el).shadowRoot!.querySelector('ia-av-player-menu')!;
  return [
    ...menu.shadowRoot!.querySelectorAll<HTMLElement>(
      '[role="menu"][aria-label="Quality"] [role="menuitemradio"]',
    ),
  ];
}

const text = (items: HTMLElement[]) => items.map(i => i.textContent?.trim());

afterEach(() => {
  made.splice(0).forEach(el => el.pause());
});

describe('IA AV Player quality', () => {
  test('lists each playable height once, lowest first', async () => {
    const el = await player([
      clip('a', [
        source(480),
        { url: 'x', mimetype: 'video/nope', height: 1080 },
        source(240),
        { ...source(480), label: 'Other 480' },
        { ...source(720), label: 'HD' },
      ]),
    ]);
    el.play();
    await until(el, 'playing');

    const items = await qualityMenu(el);

    expect(text(items)).to.deep.equal(['240p', '480p', 'HD']);
    expect(items[1].getAttribute('aria-checked')).to.equal('true');
  });

  test('has no section with one height', async () => {
    const el = await player([clip('a', [source(240)])]);

    expect(await qualityMenu(el)).to.deep.equal([]);
  });

  test('keeps the place while playing, and says what changed', async () => {
    const el = await player([clip('a', two())]);
    el.volume = 0.3;
    el.playbackRate = 0.5;
    el.play();
    await until(el, 'playing');
    el.seekTo(1.5);
    const changed = oneEvent(el, 'qualitychange');

    el.selectQuality(1);

    expect((await changed).detail.source.height).to.equal(480);
    expect(el.paused).to.be.false;
    expect(el.currentTime).to.be.closeTo(1.5, 0.2);
    await until(el, 'playing');
    expect(video(el).src).to.contain('#480');
    expect(video(el).currentTime).to.be.closeTo(1.5, 0.4);
    expect(video(el).volume).to.equal(0.3);
    expect(video(el).playbackRate).to.equal(0.5);
  });

  test('stays paused at the same place, and draws it', async () => {
    const el = await player([clip('a', two())]);
    el.play();
    await until(el, 'playing');
    el.pause();
    el.seekTo(1.5);
    const loaded = oneEvent(video(el), 'loadeddata');

    el.selectQuality(1);
    await loaded;

    expect(el.paused).to.be.true;
    expect(video(el).paused).to.be.true;
    expect(video(el).currentTime).to.be.closeTo(1.5, 0.2);
    expect(video(el).preload).to.equal('none');
  });

  test('loads nothing before the video is started', async () => {
    const el = await player([clip('a', two())]);
    const load = vi.spyOn(video(el), 'load');

    el.selectQuality(1);
    await settle(el);

    expect(load).not.toHaveBeenCalled();
    expect(video(el).preload).to.equal('none');
    expect(video(el).readyState).to.equal(HTMLMediaElement.HAVE_NOTHING);
  });

  test('carries the height to later tracks that have it', async () => {
    const el = await player([
      clip('a', two()),
      clip('b', two()),
      clip('c', [source(360), source(720)]),
    ]);
    el.selectQuality(1);

    el.next();
    expect(video(el).src).to.contain('#480');
    el.next();
    expect(video(el).src).to.contain('#360');
  });

  test('falls back to an earlier source after the last one fails', async () => {
    const el = await player([clip('a', [source(240), source(480, BROKEN)])]);
    el.play();
    await until(el, 'playing');

    el.selectQuality(1);

    await vi.waitFor(() => expect(video(el).src).to.contain('#240'), 4000);
    await until(el, 'playing');
  });

  test('reports an error once every source has failed', async () => {
    const el = await player([
      clip('a', [source(240, BROKEN), source(480, `${BROKEN}AAAA`)]),
    ]);

    el.play();

    await until(el, 'error');
  });
});
