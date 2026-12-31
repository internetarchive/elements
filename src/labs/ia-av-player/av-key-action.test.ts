import { describe, expect, test } from 'vitest';

import { avKeyAction, type AvKeyZone } from './av-key-action';

const STEPS = { seek: 5, volume: 0.1 };
const ZONES: AvKeyZone[] = ['pill', 'button', 'seek', 'volume'];
const act = (key: string, zone: AvKeyZone) => avKeyAction(key, zone, STEPS);

describe('avKeyAction', () => {
  test('Space and Enter toggle play, except on a button', () => {
    for (const key of [' ', 'Enter']) {
      for (const zone of ['pill', 'seek', 'volume'] as const) {
        expect(act(key, zone)).to.deep.equal({ type: 'togglePlay' });
      }
      expect(act(key, 'button')).to.be.null;
    }
  });

  test('Left and Right seek, except on the volume slider', () => {
    for (const zone of ['pill', 'button', 'seek'] as const) {
      expect(act('ArrowLeft', zone)).to.deep.equal({
        type: 'seekBy',
        value: -5,
      });
      expect(act('ArrowRight', zone)).to.deep.equal({
        type: 'seekBy',
        value: 5,
      });
    }
  });

  test('Up and Down change the volume everywhere', () => {
    for (const zone of ZONES) {
      expect(act('ArrowUp', zone)).to.deep.equal({
        type: 'changeVolume',
        value: 0.1,
      });
      expect(act('ArrowDown', zone)).to.deep.equal({
        type: 'changeVolume',
        value: -0.1,
      });
    }
  });

  test('every arrow on the volume slider changes only the volume', () => {
    expect(act('ArrowLeft', 'volume')).to.deep.equal({
      type: 'changeVolume',
      value: -0.1,
    });
    expect(act('ArrowRight', 'volume')).to.deep.equal({
      type: 'changeVolume',
      value: 0.1,
    });
  });

  test('M mutes and digits jump', () => {
    for (const zone of ZONES) {
      expect(act('m', zone)).to.deep.equal({ type: 'toggleMute' });
      expect(act('M', zone)).to.deep.equal({ type: 'toggleMute' });
      expect(act('0', zone)).to.deep.equal({ type: 'seekToPercent', value: 0 });
      expect(act('9', zone)).to.deep.equal({
        type: 'seekToPercent',
        value: 90,
      });
    }
  });

  test('leaves other keys to the browser', () => {
    for (const zone of ZONES) {
      for (const key of ['Home', 'End', 'Tab', 'Escape', 'f', 'k', 'PageUp']) {
        expect(act(key, zone), `${key} in ${zone}`).to.be.null;
      }
    }
  });

  test('f is full screen for video only', () => {
    for (const zone of ZONES) {
      for (const key of ['f', 'F']) {
        expect(avKeyAction(key, zone, STEPS, true)).to.deep.equal({
          type: 'toggleFullscreen',
        });
      }
    }
  });
});
