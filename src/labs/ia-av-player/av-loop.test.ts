import { describe, expect, test } from 'vitest';

import { AVLoop } from './av-loop';

const LENGTH = 100;

const loop = (min = 2): AVLoop => {
  const made = new AVLoop();
  made.minSeconds = min;
  return made;
};

describe('AVLoop points', () => {
  test('has none to start with', () => {
    const l = loop();
    expect(l.range).to.equal(null);
    expect(l.armed).to.be.false;
    expect(l.report(10)).to.equal(null);
  });

  test('marks a start, then an end', () => {
    const l = loop();
    l.markStart(10, LENGTH);
    expect(l.range).to.deep.equal({ start: 10, end: null });
    expect(l.report(50)).to.equal(null);
    l.markEnd(20, LENGTH);
    expect(l.range).to.deep.equal({ start: 10, end: 20 });
  });

  test('loops from the beginning with only an end', () => {
    const l = loop();
    l.markEnd(20, LENGTH);
    expect(l.range).to.deep.equal({ start: 0, end: 20 });
  });

  test('swaps an end marked before the start', () => {
    const l = loop();
    l.markStart(30, LENGTH);
    l.markEnd(10, LENGTH);
    expect(l.range).to.deep.equal({ start: 10, end: 30 });
    l.set(60, 40, LENGTH, 0);
    expect(l.range).to.deep.equal({ start: 40, end: 60 });
  });

  test('moves a start within the loop, and drops an end it passes', () => {
    const l = loop();
    l.set(10, 30, LENGTH, 0);
    l.markStart(15, LENGTH);
    expect(l.range).to.deep.equal({ start: 15, end: 30 });
    l.markStart(30, LENGTH);
    expect(l.range).to.deep.equal({ start: 30, end: null });
  });

  test('widens a short section, staying in the track', () => {
    const l = loop(5);
    l.set(10, 10, LENGTH, 0);
    expect(l.range).to.deep.equal({ start: 10, end: 15 });
    l.set(98, 99, LENGTH, 0);
    expect(l.range).to.deep.equal({ start: 95, end: 100 });
    l.set(1, 2, 3, 0);
    expect(l.range).to.deep.equal({ start: 0, end: 3 });
  });

  test('keeps within a known length only', () => {
    const l = loop();
    l.set(-5, 500, LENGTH, 0);
    expect(l.range).to.deep.equal({ start: 0, end: 100 });
    l.set(10, 500, 0, 0);
    expect(l.range).to.deep.equal({ start: 10, end: 500 });
  });

  test('keeps within a length learned later', () => {
    const l = loop();
    l.set(10, 500, 0, 0);
    expect(l.clampTo(0)).to.be.false;
    expect(l.clampTo(LENGTH)).to.be.true;
    expect(l.range).to.deep.equal({ start: 10, end: 100 });
    expect(l.clampTo(LENGTH)).to.be.false;
  });

  test('drops a loop that starts past the end', () => {
    const l = loop();
    l.set(500, 600, 0, 0);
    expect(l.clampTo(LENGTH)).to.be.true;
    expect(l.range).to.equal(null);
  });

  test('clears', () => {
    const l = loop();
    l.set(10, 20, LENGTH, 0);
    l.clear();
    expect(l.range).to.equal(null);
    expect(l.armed).to.be.false;
  });
});

describe('AVLoop jumping back', () => {
  test('says how long until the end, then that it is due', () => {
    const l = loop();
    l.set(10, 20, LENGTH, 0);
    expect(l.report(5)).to.equal(15);
    expect(l.report(19.9)).to.be.closeTo(0.1, 1e-9);
    expect(l.report(20.2)).to.be.closeTo(-0.2, 1e-9);
  });

  test('leaves a seek past the end alone', () => {
    const l = loop();
    l.set(10, 20, LENGTH, 0);
    l.moved(50);
    expect(l.report(50)).to.equal(null);
    expect(l.report(60)).to.equal(null);
    l.moved(12);
    expect(l.report(20)).to.equal(0);
  });

  test('jumps back when the end is marked where playback is', () => {
    const l = loop();
    l.markStart(10, LENGTH);
    l.markEnd(20, LENGTH);
    expect(l.report(20.1)).to.be.lessThan(0);
  });

  test('stays put when set well behind playback', () => {
    const l = loop();
    l.set(10, 20, LENGTH, 50);
    expect(l.report(50)).to.equal(null);
  });
});
