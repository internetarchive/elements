import { describe, expect, test } from 'vitest';

import { parseTimedText } from './timed-text';

describe('parseTimedText', () => {
  test('reads an SRT with 2-digit fractions', () => {
    const srt = `1
00:00:06,87 --> 00:00:13,80
You. Know you should have been
passionate about it.

2
00:00:15,38 --> 00:00:17,19
You a special constable
`;

    expect(parseTimedText(srt)).to.deep.equal([
      {
        start: 6.87,
        end: 13.8,
        text: 'You. Know you should have been\npassionate about it.',
      },
      { start: 15.38, end: 17.19, text: 'You a special constable' },
    ]);
  });

  test('skips a WebVTT header, with text on its first line', () => {
    const vtt = `WEBVTT Kind: captions; Language: en

00:00:15.001 --> 00:00:18.001
No, I'm sorry,`;

    expect(parseTimedText(vtt)).to.deep.equal([
      { start: 15.001, end: 18.001, text: "No, I'm sorry," },
    ]);
  });

  test('accepts a BOM, CRLF, no hours, cue ids and settings', () => {
    const vtt = [
      '\ufeffWEBVTT',
      'Kind: captions',
      '',
      'NOTE a comment',
      '00:01.000 --> 00:02.000',
      '',
      'STYLE',
      '::cue { color: red }',
      '',
      'intro',
      '01:02.5 --> 01:03 align:start',
      'Skipped, its end has no fraction',
      '',
      'intro',
      '01:02.5 --> 01:03.5 align:start line:0',
      'Kept',
    ].join('\r\n');

    expect(parseTimedText(vtt)).to.deep.equal([
      { start: 62.5, end: 63.5, text: 'Kept' },
    ]);
  });

  test('strips tags and decodes entities', () => {
    const srt = `00:00:01,000 --> 00:00:02,000
<i>Fish</i> <c.red>&amp;</c> <00:00:01.500>chips &lt;b&gt;&nbsp;&lrm;&rlm;`;

    expect(parseTimedText(srt)[0].text).to.equal(
      'Fish & chips <b>\u00a0\u200e\u200f',
    );
  });

  test('leaves out broken and empty cues, and sorts the rest', () => {
    const srt = `00:00:05,000 --> 00:00:06,000
second

00:03:11.000 --> 00:03:10.001
ends before it starts

00:00:02,000 --> 00:00:03,000
<i></i>

nonsense --> here
text

00:00:01,000 --> 00:00:02,000
first`;

    expect(parseTimedText(srt).map(cue => cue.text)).to.deep.equal([
      'first',
      'second',
    ]);
  });

  test('gives nothing for input that has no cues', () => {
    expect(parseTimedText('')).to.deep.equal([]);
    expect(parseTimedText('<!DOCTYPE html>\n<p>Not found</p>')).to.deep.equal(
      [],
    );
  });
});
