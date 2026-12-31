import { elementUpdated, fixture } from '@open-wc/testing-helpers';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import './ia-av-player-video-controls';
import type { IAAvPlayerVideoControls } from './ia-av-player-video-controls';
import type { AvPlayerAction, AvPlayerState } from './models';

const STATE: AvPlayerState = {
  status: 'playing',
  wantsToPlay: true,
  trackIndex: 0,
  sourceIndex: 0,
  currentTime: 10,
  duration: 100,
  bufferedEnd: 0,
  volume: 0.9,
  muted: false,
  playbackRate: 1,
};

async function controls(state = STATE) {
  const actions: AvPlayerAction[] = [];
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  const el = await fixture<IAAvPlayerVideoControls>(
    html`<ia-av-player-video-controls
      style="position: relative; width: 800px; height: 600px"
      .state=${state}
      @avaction=${(e: CustomEvent<AvPlayerAction>) => actions.push(e.detail)}
    ></ia-av-player-video-controls>`,
  );
  const $ = (selector: string) =>
    el.shadowRoot!.querySelector<HTMLElement>(selector)!;
  const hidden = async () => {
    await elementUpdated(el);
    return $('.surface').classList.contains('hidden');
  };
  const pass = async (ms: number) => {
    await vi.advanceTimersByTimeAsync(ms);
  };
  const pointer = (type: string, pointerType: string, target = '.surface') =>
    $(target).dispatchEvent(
      new PointerEvent(type, { pointerType, bubbles: true, composed: true }),
    );
  const tap = async () => {
    pointer('pointerdown', 'touch');
    $('.surface').click();
    await elementUpdated(el);
  };
  return { el, $, actions, hidden, pass, pointer, tap };
}

afterEach(() => {
  vi.useRealTimers();
});

describe('IA AV Player video controls: hiding', () => {
  test('hides after the delay while playing', async () => {
    const { hidden, pass, pointer } = await controls();

    await pass(1900);
    expect(await hidden()).to.be.false;
    await pass(200);
    expect(await hidden()).to.be.true;

    pointer('pointermove', 'mouse');
    expect(await hidden()).to.be.false;
  });

  test('takes another delay', async () => {
    const { el, hidden, pass, pointer } = await controls();
    el.controlsHideDelay = 5000;
    pointer('pointermove', 'mouse');

    await pass(4900);
    expect(await hidden()).to.be.false;
    await pass(200);
    expect(await hidden()).to.be.true;
  });

  test('stays while paused', async () => {
    const { hidden, pass } = await controls({
      ...STATE,
      status: 'paused',
      wantsToPlay: false,
    });

    await pass(10_000);
    expect(await hidden()).to.be.false;
  });

  test('stays while a menu is open', async () => {
    const { $, hidden, pass } = await controls();
    $('.settings').click();

    await pass(10_000);
    expect(await hidden()).to.be.false;
  });

  test('stays during a scrub', async () => {
    const { $, hidden, pass } = await controls();
    $('ia-scrubber-bar').dispatchEvent(
      new CustomEvent('userInteractionStarted'),
    );

    await pass(10_000);
    expect(await hidden()).to.be.false;
    $('ia-scrubber-bar').dispatchEvent(new CustomEvent('userInteractionEnded'));
    await pass(2100);
    expect(await hidden()).to.be.true;
  });

  test('stays while a control has keyboard focus', async () => {
    const { $, hidden, pass } = await controls();
    $('.settings').focus({ focusVisible: true } as FocusOptions);

    await pass(10_000);
    expect(await hidden()).to.be.false;
  });

  test('stays while the seek slider has keyboard focus', async () => {
    const { $, hidden, pass } = await controls();
    $('ia-scrubber-bar')
      .shadowRoot!.querySelector('input')!
      .focus({ focusVisible: true } as FocusOptions);

    await pass(10_000);
    expect(await hidden()).to.be.false;
  });

  test('comes back for focus', async () => {
    const { $, hidden, pass } = await controls();
    await pass(2100);
    expect(await hidden()).to.be.true;

    $('.mute').focus();
    expect(await hidden()).to.be.false;
  });

  test('has no bar before playing, until focus is in it', async () => {
    const { $, hidden } = await controls({
      ...STATE,
      status: 'idle',
      wantsToPlay: false,
    });
    expect(await hidden()).to.be.true;

    $('.mute').focus();
    expect(await hidden()).to.be.false;
  });
});

describe('IA AV Player video controls: touch', () => {
  test('plays on a tap before playing', async () => {
    const { actions, tap } = await controls({
      ...STATE,
      status: 'idle',
      wantsToPlay: false,
    });

    await tap();
    expect(actions).to.deep.equal([{ type: 'togglePlay' }]);
  });

  test('shows and hides on a tap once started', async () => {
    const { actions, hidden, tap } = await controls();

    await tap();
    expect(await hidden()).to.be.true;
    await tap();
    expect(await hidden()).to.be.false;
    expect(actions).to.deep.equal([]);
  });
});

describe('IA AV Player video controls: keys', () => {
  test('changes the volume with every arrow on the volume slider', async () => {
    const { $, actions } = await controls();
    for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']) {
      $('.volume-range').dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, composed: true }),
      );
    }

    expect(actions.map(a => a.type)).to.deep.equal(
      Array(4).fill('changeVolume'),
    );
  });

  for (const name of ['play', 'back']) {
    test(`keeps focus on ${name} as the layout changes`, async () => {
      const { el, $ } = await controls();
      vi.useRealTimers();
      const focused = () => el.shadowRoot!.activeElement;
      $(`.bar .${name}`).focus();

      el.style.width = '320px';
      await vi.waitFor(() => expect(focused()).to.equal($(`.center .${name}`)));
      el.style.width = '800px';
      await vi.waitFor(() => expect(focused()).to.equal($(`.bar .${name}`)));
    });
  }

  test('shows elapsed time only for a long video when compact', async () => {
    const { el, $ } = await controls({ ...STATE, duration: 4000 });
    vi.useRealTimers();
    el.style.width = '320px';
    await vi.waitFor(() =>
      expect(getComputedStyle($('.total')).display).to.equal('none'),
    );
  });
});
