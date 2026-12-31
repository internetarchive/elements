/** How long things take to move to a new spot, unless the host says. */
export const TRANSITION_MS = 300;

/** How things speed up and slow down as they move, unless the host says. */
export const TRANSITION_EASING = 'cubic-bezier(0.2, 0, 0, 1)';

/** How long a fade takes, unless the host says. */
export const FADE_MS = 150;

export type Timing = { duration: number; fade: number; easing: string };

export type Box = {
  left: number;
  top: number;
  width: number;
  height: number;
};

/** A CSS time in milliseconds, or the fallback for anything else. */
export function parseTime(value: string, fallback: number): number {
  const match = /^\s*(\d*\.?\d+)(ms|s)\s*$/.exec(value);
  if (!match) return fallback;
  return Number(match[1]) * (match[2] === 's' ? 1000 : 1);
}

/** The durations and easing set on an element by CSS custom properties. */
export function readTiming(element: Element): Timing {
  const style = getComputedStyle(element);
  const read = (name: string): string =>
    style.getPropertyValue(`--image-viewer-${name}`).trim();
  return {
    duration: parseTime(read('transition-duration'), TRANSITION_MS),
    fade: parseTime(read('fade-duration'), FADE_MS),
    easing: read('transition-easing') || TRANSITION_EASING,
  };
}

/** Where a picture of this width-to-height ratio sits when fitted in a box. */
export function containBox(box: Box, ratio: number): Box {
  const width = Math.min(box.width, box.height * ratio);
  const height = width / ratio;
  return {
    left: box.left + (box.width - width) / 2,
    top: box.top + (box.height - height) / 2,
    width,
    height,
  };
}

/**
 * The transform that draws an element laid out at `to` over `from`, with its
 * origin at the top left.
 */
export function transformBetween(from: Box, to: Box): string {
  const x = from.left - to.left;
  const y = from.top - to.top;
  const scaleX = from.width / to.width;
  const scaleY = from.height / to.height;
  return `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`;
}

/**
 * The images whose thumbnails stand along a scrubber with room for `cells` of
 * them: evenly spaced, each from the middle of the stretch it covers.
 */
export function sampleIndices(count: number, cells: number): number[] {
  const shown = Math.max(0, Math.min(count, Math.floor(cells)));
  return Array.from({ length: shown }, (_, i) =>
    Math.floor(((i + 0.5) * count) / shown),
  );
}
