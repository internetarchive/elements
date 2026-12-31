import { elementUpdated, fixture } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html } from 'lit';

import './ia-av-player-audio-controls';
import type { IAAVPlayerAudioControls } from './ia-av-player-audio-controls';
import type { AVPlayerAction, AVPlayerState } from './models';

const STATE: AVPlayerState = {
  status: 'paused',
  wantsToPlay: false,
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
  const actions: AVPlayerAction[] = [];
  const el = await fixture<IAAVPlayerAudioControls>(
    html`<ia-av-player-audio-controls
      style="width: 780px"
      .state=${state}
      .trackCount=${3}
      @avaction=${(e: CustomEvent<AVPlayerAction>) => actions.push(e.detail)}
    ></ia-av-player-audio-controls>`,
  );
  const scrubber = el.shadowRoot!.querySelector('ia-scrubber-bar')!;
  const emit = (name: string, value?: number) =>
    scrubber.dispatchEvent(new CustomEvent(name, { detail: { value } }));
  const elapsed = () =>
    el.shadowRoot!.querySelector('.elapsed')!.textContent?.trim();
  return { el, actions, emit, elapsed };
}

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

describe('IA AV Player audio controls: scrubbing', () => {
  test('shows the dragged time and seeks on release', async () => {
    const { el, actions, emit, elapsed } = await controls();

    emit('userInteractionStarted');
    emit('valuechange', 61);
    await wait(300);
    await elementUpdated(el);
    expect(elapsed()).to.equal('01:01');
    expect(actions).to.deep.equal([]);

    emit('userInteractionEnded');
    // The `change` that follows a release repeats the value.
    emit('valuechange', 61);
    await wait(300);
    expect(actions).to.deep.equal([{ type: 'scrubTo', value: 61 }]);
  });

  test('seeks shortly after a change with no release', async () => {
    const { actions, emit } = await controls();

    emit('valuechange', 30);
    emit('valuechange', 40);
    await wait(300);

    expect(actions).to.deep.equal([{ type: 'scrubTo', value: 40 }]);
  });

  test('ignores a release with no movement', async () => {
    const { actions, emit } = await controls();

    emit('userInteractionStarted');
    emit('userInteractionEnded');

    expect(actions).to.deep.equal([]);
  });

  test('ignores scrubs while the length is unknown', async () => {
    const { actions, emit } = await controls({ ...STATE, duration: 0 });

    emit('userInteractionStarted');
    emit('valuechange', 0.5);
    emit('userInteractionEnded');

    expect(actions).to.deep.equal([]);
  });
});

describe('IA AV Player audio controls: devices', () => {
  test('leaves out the volume slider where volume is fixed', async () => {
    const { el } = await controls();
    el.volumeAdjustable = false;
    await elementUpdated(el);

    expect(el.shadowRoot!.querySelector('.volume-range')).to.be.null;
    expect(el.shadowRoot!.querySelector('.mute')).to.exist;
  });

  test('never opens the slider for a touch', async () => {
    const { el } = await controls();
    const group = el.shadowRoot!.querySelector('.volume')!;
    const open = () => el.shadowRoot!.querySelector('.volume-open');

    group.dispatchEvent(
      new PointerEvent('pointerenter', { pointerType: 'touch' }),
    );
    await elementUpdated(el);
    expect(open()).to.be.null;

    group.dispatchEvent(
      new PointerEvent('pointerenter', { pointerType: 'mouse' }),
    );
    await elementUpdated(el);
    expect(open()).to.exist;

    group.dispatchEvent(new PointerEvent('pointerleave'));
    await elementUpdated(el);
    expect(open()).to.be.null;
  });

  test('labels a different back interval', async () => {
    const { el, actions } = await controls();
    el.backSeconds = 30;
    await elementUpdated(el);
    const back = el.shadowRoot!.querySelector<HTMLButtonElement>('.back')!;

    expect(back.getAttribute('aria-label')).to.equal('Back 30 seconds');
    expect(back.textContent?.trim()).to.equal('30');
    back.click();
    expect(actions).to.deep.equal([{ type: 'seekBy', value: -30 }]);
  });
});
