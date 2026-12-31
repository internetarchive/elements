import { msg } from '@lit/localize';

import type { AvPlayerAction } from './models';

/** A row of the keyboard shortcuts dialog. */
export interface AvShortcut {
  /** Called at render time, so the text follows the locale. */
  key: () => string;
  label: () => string;
  videoOnly?: boolean;
}

export const AV_KEY_SHORTCUTS: readonly AvShortcut[] = [
  { key: () => msg('Space'), label: () => msg('Play or pause') },
  { key: () => '↑', label: () => msg('Increase volume') },
  { key: () => '↓', label: () => msg('Decrease volume') },
  { key: () => '→', label: () => msg('Seek forward') },
  { key: () => '←', label: () => msg('Seek backward') },
  { key: () => 'M', label: () => msg('Mute or unmute') },
  { key: () => '0-9', label: () => msg('Jump to 0% to 90%') },
  { key: () => 'F', label: () => msg('Full screen'), videoOnly: true },
  { key: () => 'C', label: () => msg('Captions on or off'), videoOnly: true },
];

/** What has focus when a key is pressed inside the player's controls. */
export type AvKeyZone = 'pill' | 'button' | 'seek' | 'volume';

export interface AvKeySteps {
  seek: number;
  volume: number;
}

/** -1 or 1 for an arrow that lowers or raises a slider, else 0. */
function arrowDirection(key: string): number {
  if (key === 'ArrowLeft' || key === 'ArrowDown') return -1;
  if (key === 'ArrowRight' || key === 'ArrowUp') return 1;
  return 0;
}

function arrowAction(
  key: string,
  zone: AvKeyZone,
  steps: AvKeySteps,
): AvPlayerAction | null {
  const direction = arrowDirection(key);
  if (!direction) return null;

  const vertical = key === 'ArrowUp' || key === 'ArrowDown';
  return vertical || zone === 'volume'
    ? { type: 'changeVolume', value: direction * steps.volume }
    : { type: 'seekBy', value: direction * steps.seek };
}

/**
 * The action a key stands for, or `null` to leave the key to the browser.
 * Modifier combinations are the caller's to filter out.
 */
export function avKeyAction(
  key: string,
  zone: AvKeyZone,
  steps: AvKeySteps,
  video = false,
): AvPlayerAction | null {
  if (video && (key === 'f' || key === 'F')) {
    return { type: 'toggleFullscreen' };
  }
  if (video && (key === 'c' || key === 'C')) {
    return { type: 'toggleCaptions' };
  }
  if (key === ' ' || key === 'Enter') {
    return zone === 'button' ? null : { type: 'togglePlay' };
  }
  if (key === 'm' || key === 'M') return { type: 'toggleMute' };
  if (/^[0-9]$/.test(key)) {
    return { type: 'seekToPercent', value: Number(key) * 10 };
  }
  return arrowAction(key, zone, steps);
}
