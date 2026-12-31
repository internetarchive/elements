import { aTimeout, elementUpdated, fixture } from '@open-wc/testing-helpers';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';
import axe from 'axe-core';

import './ia-av-player';
import type { IAAvPlayer } from './ia-av-player';
import type { AvCaption, AvPlayerStatus, AvTrack } from './models';
import testCard from './assets/test-card.webm';

const FILES: Record<string, string> = {
  en: `WEBVTT

00:00.000 --> 00:01.000
one

00:01.000 --> 00:03.000
two &lt;img src=x&gt; &amp;`,
  de: `WEBVTT

00:00.000 --> 00:03.000
eins`,
  de2: `WEBVTT

00:00.000 --> 00:03.000
zwei`,
  empty: 'WEBVTT',
};

const caption = (
  url: string,
  lang = url,
  extra: Partial<AvCaption> = {},
): AvCaption => ({ url, lang, label: lang, ...extra });

const clip = (id: string, captions?: AvCaption[]): AvTrack => ({
  id,
  title: `Video ${id}`,
  duration: 3,
  sources: [{ url: testCard, mimetype: 'video/webm' }],
  captions,
});

const made: IAAvPlayer[] = [];

const loader = () =>
  vi.fn(async (url: string) => {
    if (!(url in FILES)) throw new Error('404');
    return FILES[url];
  });

async function player(
  tracks: AvTrack[] = [clip('a', [caption('en'), caption('de')])],
  load: (url: string) => Promise<string> = loader(),
  width = 800,
): Promise<IAAvPlayer> {
  const el = await fixture<IAAvPlayer>(
    html`<ia-av-player
      media-type="video"
      style="width: ${width}px"
      .loadTimedText=${load}
      .tracks=${tracks}
    ></ia-av-player>`,
  );
  made.push(el);
  await settle(el);
  return el;
}

const host = (el: IAAvPlayer) =>
  el.shadowRoot!.querySelector('ia-av-player-video-controls')!;
const controls = (el: IAAvPlayer) => host(el).shadowRoot!;
const $ = (el: IAAvPlayer, selector: string) =>
  controls(el).querySelector<HTMLElement>(selector)!;
const video = (el: IAAvPlayer) => el.shadowRoot!.querySelector('video')!;
const overlay = (el: IAAvPlayer) => $(el, '.captions')?.textContent ?? '';
const status = (el: IAAvPlayer) =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent?.trim();

async function settle(el: IAAvPlayer): Promise<void> {
  await elementUpdated(el);
  await aTimeout(50);
  await elementUpdated(host(el));
}

const until = (el: IAAvPlayer, value: AvPlayerStatus) =>
  vi.waitFor(() => expect(el.status).to.equal(value), 4000);

const shows = (el: IAAvPlayer, text: string) =>
  vi.waitFor(() => expect(overlay(el)).to.equal(text), 4000);

/** Plays then pauses, so there's media to hang cues on, and goes to `time` */
async function pausedAt(el: IAAvPlayer, time: number): Promise<void> {
  el.play();
  await until(el, 'playing');
  el.pause();
  el.seekTo(time);
}

const events = (el: IAAvPlayer) => {
  const seen: (string | null)[] = [];
  el.addEventListener('captionchange', e =>
    seen.push(
      (e as CustomEvent<{ caption: AvCaption | null }>).detail.caption?.url ??
        null,
    ),
  );
  return seen;
};

/** The option labelled so in the open menu */
const option = (el: IAAvPlayer, label: string) =>
  [
    ...$(el, 'ia-av-player-menu').shadowRoot!.querySelectorAll<HTMLElement>(
      '[role="menuitemradio"]',
    ),
  ].find(item => item.textContent?.trim() === label)!;

afterEach(() => {
  made.splice(0).forEach(el => el.pause());
});

describe('IA AV Player captions', () => {
  test('are off, and nothing loads, until turned on', async () => {
    const load = loader();
    const el = await player(undefined, load);
    await pausedAt(el, 0.5);
    await settle(el);

    expect(load).not.toHaveBeenCalled();
    expect(overlay(el)).to.equal('');
    expect($(el, '.cc').getAttribute('aria-pressed')).to.equal('false');
  });

  test('follow a seek, as plain text, loading each file once', async () => {
    const load = loader();
    const el = await player(undefined, load);
    const seen = events(el);
    await pausedAt(el, 0.5);
    el.selectCaption(0);
    await shows(el, 'one');

    el.seekTo(2);
    await shows(el, 'two <img src=x> &');
    expect($(el, '.captions img')).to.be.null;

    el.selectCaption(-1);
    await shows(el, '');
    el.selectCaption(0);
    await shows(el, 'two <img src=x> &');
    expect(load).toHaveBeenCalledOnce();
    expect(seen).to.deep.equal(['en', null, 'en']);
  });

  test('keeps the video one hidden track, shown in iPhone fullscreen', async () => {
    const el = await player();
    await pausedAt(el, 0.5);
    el.selectCaption(0);
    await shows(el, 'one');
    el.selectCaption(1);
    await shows(el, 'eins');
    const media = video(el);

    expect(media.textTracks.length).to.equal(1);
    expect(media.textTracks[0].mode).to.equal('hidden');
    media.dispatchEvent(new Event('webkitbeginfullscreen'));
    expect(media.textTracks[0].mode).to.equal('showing');
    media.dispatchEvent(new Event('webkitendfullscreen'));
    expect(media.textTracks[0].mode).to.equal('hidden');
  });

  /** A video playing captions, with its events and its one track's mode */
  async function captioned() {
    const el = await player();
    await pausedAt(el, 0.5);
    el.selectCaption(0);
    await shows(el, 'one');
    const media = video(el) as HTMLVideoElement & {
      webkitPresentationMode?: string;
    };
    const send = (type: string) => media.dispatchEvent(new Event(type));
    const present = (mode: string) => {
      media.webkitPresentationMode = mode;
      send('webkitpresentationmodechanged');
    };
    const mode = () => media.textTracks[0].mode;
    return { el, send, present, mode };
  }

  test('are drawn by the browser in picture in picture', async () => {
    const { send, mode } = await captioned();

    send('enterpictureinpicture');
    expect(mode()).to.equal('showing');
    send('leavepictureinpicture');
    expect(mode()).to.equal('hidden');
  });

  test("follow Safari's presentation mode", async () => {
    const { present, mode } = await captioned();

    present('picture-in-picture');
    expect(mode()).to.equal('showing');
    present('inline');
    expect(mode()).to.equal('hidden');
  });

  test('stay shown until neither fullscreen nor PiP is left', async () => {
    const { send, present, mode } = await captioned();

    send('webkitbeginfullscreen');
    send('enterpictureinpicture');
    send('leavepictureinpicture');
    expect(mode()).to.equal('showing');
    send('enterpictureinpicture');
    send('webkitendfullscreen');
    expect(mode()).to.equal('showing');
    send('leavepictureinpicture');
    expect(mode()).to.equal('hidden');

    send('webkitbeginfullscreen');
    present('fullscreen');
    expect(mode()).to.equal('showing');
  });

  test('turned on during picture in picture are shown there', async () => {
    const el = await player();
    await pausedAt(el, 0.5);
    video(el).dispatchEvent(new Event('enterpictureinpicture'));

    el.selectCaption(0);

    await vi.waitFor(() =>
      expect(video(el).textTracks[0]?.mode).to.equal('showing'),
    );
  });

  test('turn on by default, until the listener says otherwise', async () => {
    const on = caption('en', 'en', { default: true });
    const el = await player([clip('a', [on]), clip('b', [on])]);
    await settle(el);
    expect($(el, '.cc').getAttribute('aria-pressed')).to.equal('true');

    el.selectCaption(-1);
    el.next();
    await settle(el);

    expect($(el, '.cc').getAttribute('aria-pressed')).to.equal('false');
  });

  test('carry the choice by language and label, else language', async () => {
    const el = await player([
      clip('a', [caption('en'), caption('de')]),
      clip('b', [caption('de2', 'de', { label: 'Deutsch' }), caption('en')]),
      clip('c'),
      clip('d', [caption('empty', 'fr'), caption('de')]),
    ]);
    const seen = events(el);
    el.selectCaption(1);

    el.next();
    el.next();
    el.next();
    await settle(el);

    expect(seen).to.deep.equal(['de', 'de2', null, 'de']);
  });

  test('ignore an answer that comes after the choice changed', async () => {
    let answer: (text: string) => void = () => {};
    const load = (url: string) =>
      url === 'en'
        ? new Promise<string>(resolve => {
            answer = resolve;
          })
        : Promise.resolve(FILES[url]);
    const el = await player(undefined, load);
    await pausedAt(el, 0.5);
    el.selectCaption(0);
    el.selectCaption(1);
    await shows(el, 'eins');

    answer(FILES.en);
    await settle(el);

    expect(overlay(el)).to.equal('eins');
    expect(video(el).textTracks[0].cues!.length).to.equal(1);
  });

  for (const file of ['missing', 'empty']) {
    test(`turn off and say so for a ${file} file`, async () => {
      const el = await player([clip('a', [caption(file)])]);
      const seen = events(el);
      el.selectCaption(0);

      await vi.waitFor(() =>
        expect(status(el)).to.equal("Captions couldn't be loaded."),
      );
      await settle(el);
      expect($(el, '.cc').getAttribute('aria-pressed')).to.equal('false');
      expect(seen).to.deep.equal([file, null]);
    });
  }

  test('have no button for a video without them', async () => {
    const el = await player([clip('a')]);

    expect($(el, '.cc')).to.be.null;
  });

  test('toggle with C, back to the last one used', async () => {
    const el = await player();
    const seen = events(el);
    $(el, '.big.play').focus();

    await userEvent.keyboard('c');
    await userEvent.keyboard('c');
    el.selectCaption(1);
    await userEvent.keyboard('c');
    await userEvent.keyboard('c');

    expect(seen).to.deep.equal(['en', null, 'de', null, 'de']);
  });

  test('are chosen from the CC button', async () => {
    const el = await player();
    await pausedAt(el, 0.5);
    await settle(el);

    $(el, '.cc').focus();
    await userEvent.keyboard('{Enter}');
    await settle(el);
    option(el, 'de').click();
    await settle(el);

    expect($(el, 'ia-av-player-menu')).to.be.null;
    expect(controls(el).activeElement).to.equal($(el, '.cc'));
    await shows(el, 'eins');
  });

  test('sit higher while the bar is up', async () => {
    const el = await player();
    await pausedAt(el, 0.5);
    el.selectCaption(0);
    await shows(el, 'one');
    const gap = () =>
      video(el).getBoundingClientRect().bottom -
      $(el, '.captions').getBoundingClientRect().bottom;

    expect(gap()).to.be.closeTo(69, 1);
    $(el, '.surface').classList.add('hidden');
    expect(gap()).to.be.closeTo(12, 1);
  });

  for (const width of [480, 320]) {
    test(`leave room for every button at ${width}px`, async () => {
      // Before playing, the time shows the hour-long length from the track.
      const list = [clip('a', [caption('en')]), clip('b')];
      list[0].duration = 4000;
      const el = await player(list, loader(), width);
      const box = video(el).getBoundingClientRect();

      for (const button of controls(el).querySelectorAll('button')) {
        const r = button.getBoundingClientRect();
        expect(r.left).to.be.at.least(box.left - 0.5);
        expect(r.right).to.be.at.most(box.right + 0.5);
      }
    });
  }

  test('have no violations with their menu open', async () => {
    const el = await player();
    $(el, '.cc').click();
    await settle(el);

    const { violations } = await axe.run(el);
    expect(violations.map(v => v.id)).to.deep.equal([]);
  });
});
