/** One line of captions or a transcript, with times in seconds. */
export interface TimedCue {
  start: number;
  end: number;
  text: string;
}

const TIME = String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`;
/** Settings may follow the end time. */
const TIMING = new RegExp(String.raw`^\s*${TIME}\s*-->\s*${TIME}(?:\s.*)?$`);
/** Blocks that hold no cue: the WebVTT header, comments, styles and regions. */
const NOT_A_CUE = /^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/;
const TAG = /<\/?[a-z\d][^>]*>/gi;

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  nbsp: '\u00a0',
  lrm: '\u200e',
  rlm: '\u200f',
};
const ENTITY = new RegExp(`&(${Object.keys(ENTITIES).join('|')});`, 'g');

/** `[hours:]minutes:seconds`, with a comma or a dot before the fraction */
function seconds(time: string): number {
  return time
    .replace(',', '.')
    .split(':')
    .reduce((total, part) => total * 60 + Number(part), 0);
}

const plainText = (lines: string[]): string =>
  lines
    .join('\n')
    .replace(TAG, '')
    .replace(ENTITY, (_, name: string) => ENTITIES[name])
    .trim();

/** One blank-line separated block, or `null` if it isn't a usable cue */
function parseCue(block: string): TimedCue | null {
  const lines = block.split('\n');
  if (NOT_A_CUE.test(lines[0])) return null;
  // Anything before the timing line is the cue's id.
  const at = lines.findIndex(line => line.includes('-->'));
  const timing = at < 0 ? null : TIMING.exec(lines[at]);
  if (!timing) return null;
  const start = seconds(timing[1]);
  const end = seconds(timing[2]);
  const text = plainText(lines.slice(at + 1));
  return end > start && text ? { start, end, text } : null;
}

/**
 * Reads an SRT or WebVTT file into cues, in the order they start. Broken and
 * empty cues are left out.
 */
export function parseTimedText(text: string): TimedCue[] {
  return text
    .replace(/^\ufeff/, '')
    .replace(/\r\n?/g, '\n')
    .split(/\n(?:[ \t]*\n)+/)
    .map(block => parseCue(block.replace(/^\n+/, '')))
    .filter((cue): cue is TimedCue => !!cue)
    .sort((a, b) => a.start - b.start);
}
