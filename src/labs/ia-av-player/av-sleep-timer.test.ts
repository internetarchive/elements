import { describe, expect, test } from 'vitest';

import { AVSleepTimer } from './av-sleep-timer';

/** A timer whose clock is moved by hand */
function made() {
  let ms = 0;
  const timer = new AVSleepTimer(() => ms);
  /** `seconds` of clock time pass, and the media reports `position` */
  const report = (seconds: number, position: number, speed = 1) => {
    ms += seconds * 1000;
    return timer.count(position, speed);
  };
  return { timer, report };
}

describe('AVSleepTimer', () => {
  test('is off to start with, and never runs out', () => {
    const { timer, report } = made();
    expect(timer.setting).to.equal(null);
    expect(timer.remaining).to.equal(null);
    report(0, 0);
    expect(report(9000, 9000)).to.be.false;
    expect(timer.trackEnded(9000, 1)).to.be.false;
  });

  test('counts media played, however rarely it is reported', () => {
    const { timer, report } = made();
    timer.set(15);
    report(0, 100);
    expect(report(600, 700)).to.be.false;
    expect(timer.remaining).to.equal(300);
    expect(report(301, 1001)).to.be.true;
  });

  test('counts nothing while the position stands still', () => {
    const { timer, report } = made();
    timer.set(1);
    report(0, 10);
    report(3600, 10);
    expect(timer.remaining).to.equal(60);
  });

  test('counts listening time at other speeds', () => {
    const { timer, report } = made();
    timer.set(1);
    report(0, 0, 2);
    report(10, 20, 2);
    expect(timer.remaining).to.equal(50);
    // What played before a change of speed counts at the old one.
    report(10, 40, 0.5);
    expect(timer.remaining).to.equal(40);
    report(10, 45, 0.5);
    expect(timer.remaining).to.equal(30);
  });

  test('leaves out a seek or a new source', () => {
    const { timer, report } = made();
    timer.set(1);
    report(0, 0);
    report(5, 5);
    timer.rebase();
    report(0, 500);
    report(5, 505);
    expect(timer.remaining).to.equal(50);
    // Back to the start of another track
    report(1, 0);
    expect(timer.remaining).to.equal(50);
  });

  test('takes no more than the time that passed for an unreported jump', () => {
    const { timer, report } = made();
    timer.set(1);
    report(0, 0);
    report(2, 4000);
    expect(timer.remaining).to.equal(57);
  });

  test('starts over when set again', () => {
    const { timer, report } = made();
    timer.set(1);
    report(0, 0);
    report(30, 30);
    timer.set(1);
    expect(timer.remaining).to.equal(60);
    timer.set(null);
    expect(timer.remaining).to.equal(null);
  });

  test('stops at the end of a track when asked to', () => {
    const { timer } = made();
    timer.set('track');
    expect(timer.count(30, 1)).to.be.false;
    expect(timer.remaining).to.equal(null);
    expect(timer.trackEnded(31, 1)).to.be.true;
  });

  test('stops at a track end its time runs out on', () => {
    const { timer, report } = made();
    timer.set(1);
    report(0, 0);
    report(59, 59);
    expect(timer.trackEnded(59.5, 1)).to.be.false;
    // The next track's reports start afresh.
    report(0, 0);
    expect(timer.remaining).to.equal(0.5);
    expect(timer.trackEnded(1, 1)).to.be.true;
  });
});
