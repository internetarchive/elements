import { describe, expect, test } from 'vitest';

import {
  AVResume,
  resumeHash,
  type AVResumeSettings,
  type AVResumeStorage,
} from './av-resume';

const KEY = 'test-places';
const ITEM = 'made-up-item';
const FILE = 'Jane Placeholder - interview.mp3';
const DAY_MS = 86400 * 1000;

class FakeStorage implements AVResumeStorage {
  readonly values = new Map<string, string>();

  /** The longest value there's room for */
  room = Infinity;

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    if (value.length > this.room) {
      throw new DOMException('Full', 'QuotaExceededError');
    }
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

function setup(changes: Partial<AVResumeSettings> = {}) {
  const storage = new FakeStorage();
  const clock = { at: 1_800_000_000_000 };
  const settings: AVResumeSettings = {
    itemId: ITEM,
    off: false,
    maxItems: 3,
    maxTracks: 3,
    expireDays: 30,
    nearStartSeconds: 15,
    nearEndSeconds: 15,
    saveSeconds: 5,
    storageKey: KEY,
    ...changes,
  };
  const make = () =>
    new AVResume(
      () => settings,
      () => storage,
      () => clock.at,
    );
  const resume = make();
  /** Plays a track and leaves it at `position` */
  const leave = (track: string, position: number, duration = 600) => {
    resume.load(track);
    resume.playing();
    resume.keep(position, duration);
  };
  return { storage, clock, settings, resume, leave, make };
}

describe('AV resume', () => {
  test('stores hashes, a position and a time, and nothing else', () => {
    const { storage, leave, resume } = setup();
    leave(FILE, 100.7);

    expect([...storage.values.keys()]).to.deep.equal([KEY]);
    const raw = storage.getItem(KEY)!;
    expect(raw).not.to.include('Jane');
    expect(raw).not.to.include('mp3');
    expect(raw).not.to.include(ITEM);
    const { v, items } = JSON.parse(raw);
    expect(v).to.equal(1);
    const [tracks] = Object.values(items) as object[];
    expect(Object.values(tracks)).to.deep.equal([[100, 1_800_000_000]]);
    expect(resume.positionFor(FILE, 600)).to.equal(100);
  });

  test('gives the same file name in another item its own hash', () => {
    const { storage, leave, settings } = setup();
    leave(FILE, 100);
    settings.itemId = 'another-made-up-item';
    leave(FILE, 200);
    const { items } = JSON.parse(storage.getItem(KEY)!);
    const names = Object.values(items).flatMap(t => Object.keys(t as object));
    expect(new Set(names).size).to.equal(2);
  });

  test('hashes to a short string that varies with the input', () => {
    expect(resumeHash('one')).to.equal(resumeHash('one'));
    expect(resumeHash('one')).not.to.equal(resumeHash('two'));
    expect(resumeHash('one').length).to.be.at.most(13);
  });

  test('does nothing without an item, or when the page turns it off', () => {
    for (const changes of [{ itemId: undefined }, { off: true }]) {
      const { storage, leave, resume } = setup(changes);
      leave('a', 100);
      resume.prune();
      expect(resume.available).to.equal(false);
      expect(storage.values.size).to.equal(0);
      expect(resume.positionFor('a')).to.equal(null);
    }
  });

  test('keeps nothing for a track that was only loaded', () => {
    const { storage, resume } = setup();
    resume.load('a');
    resume.keep(100, 600);
    expect(storage.values.size).to.equal(0);
  });

  test('forgets a place near the start or end, and a finished track', () => {
    const { leave, resume } = setup();
    for (const position of [3, 590]) {
      leave('a', 100);
      resume.keep(position, 600);
      expect(resume.positionFor('a', 600)).to.equal(null);
    }
    leave('a', 100);
    resume.finished();
    expect(resume.positionFor('a', 600)).to.equal(null);
  });

  test("doesn't go back to a place the file is now too short for", () => {
    const { leave, resume } = setup();
    leave('a', 300);
    expect(resume.positionFor('a', 310)).to.equal(null);
    expect(resume.positionFor('a', 100)).to.equal(null);
  });

  test('saves while playing no more often than asked', () => {
    const { resume, clock } = setup();
    resume.load('a');
    resume.playing();
    resume.report(100, 600);
    clock.at += 4000;
    resume.report(104, 600);
    expect(resume.positionFor('a')).to.equal(100);
    clock.at += 1000;
    resume.report(105, 600);
    expect(resume.positionFor('a')).to.equal(105);
  });

  test('expires places, and removes them from storage', () => {
    const { leave, resume, clock, storage } = setup();
    leave('a', 100);
    clock.at += 29 * DAY_MS;
    expect(resume.positionFor('a')).to.equal(100);
    clock.at += 2 * DAY_MS;
    expect(resume.positionFor('a')).to.equal(null);
    resume.prune();
    expect(JSON.parse(storage.getItem(KEY)!).items).to.deep.equal({});
  });

  test('keeps only the newest tracks and items', () => {
    const { leave, resume, clock, settings } = setup();
    for (const track of ['a', 'b', 'c', 'd']) {
      clock.at += 1000;
      leave(track, 100);
    }
    expect(resume.positionFor('a')).to.equal(null);
    expect(resume.positionFor('d')).to.equal(100);

    for (const item of ['two', 'three', 'four']) {
      clock.at += 1000;
      settings.itemId = item;
      leave('a', 100);
    }
    settings.itemId = ITEM;
    expect(resume.positionFor('d')).to.equal(null);
  });

  test('finds the track left most recently', () => {
    const { leave, resume, clock } = setup();
    expect(resume.lastTrack(['a', 'b'])).to.equal(-1);
    leave('b', 100);
    clock.at += 1000;
    leave('a', 100);
    expect(resume.lastTrack(['a', 'b'])).to.equal(0);
    expect(resume.lastTrack(['b', 'c'])).to.equal(0);
    expect(resume.lastTrack(['c'])).to.equal(-1);
  });

  test('removes everything when turned off, and stays off', () => {
    const { leave, resume, storage, make } = setup();
    leave('a', 100);
    resume.setEnabled(false);
    expect(storage.getItem(KEY)).to.equal(null);
    leave('a', 200);
    expect(storage.getItem(KEY)).to.equal(null);

    const next = make();
    expect(next.enabled).to.equal(false);
    next.setEnabled(true);
    expect(next.enabled).to.equal(true);
    expect([...storage.values.keys()]).to.deep.equal([]);
  });

  test("doesn't write the loaded track back after a clear", () => {
    const { leave, resume, storage } = setup();
    leave('a', 100);
    resume.clear();
    resume.keep(200, 600);
    expect(storage.getItem(KEY)).to.equal(null);
    leave('b', 100);
    expect(resume.positionFor('b')).to.equal(100);
  });

  test("keeps another tab's places when it writes", () => {
    const { resume, make } = setup();
    const other = make();
    resume.load('a');
    other.load('b');
    resume.playing();
    other.playing();
    resume.keep(100, 600);
    other.keep(200, 600);
    resume.keep(101, 600);
    expect(resume.positionFor('a')).to.equal(101);
    expect(resume.positionFor('b')).to.equal(200);
  });

  test("doesn't let a tab that hasn't moved overwrite another", () => {
    const { resume, make } = setup();
    const other = make();
    resume.load('a');
    resume.playing();
    resume.keep(100, 600);
    other.load('a');
    other.playing();
    other.keep(400, 600);
    resume.keep(100.4, 600);
    expect(resume.positionFor('a')).to.equal(400);
    other.finished();
    resume.keep(100, 600);
    expect(resume.positionFor('a')).to.equal(null);
  });

  test('keeps a clear when "on" is chosen again', () => {
    const { resume, leave, storage } = setup();
    leave('a', 100);
    resume.clear();
    resume.setEnabled(true);
    resume.keep(200, 600);
    expect(storage.getItem(KEY)).to.equal(null);
  });

  test('copes with corrupt data', () => {
    const corrupt = [
      'not json',
      'null',
      '[]',
      '{"v":2,"items":{}}',
      '{"v":1,"items":[1]}',
      '{"v":1,"items":{"abc":{"def":["x",1]},"__proto__":{}}}',
    ];
    for (const raw of corrupt) {
      const { storage, resume, leave } = setup();
      storage.setItem(KEY, raw);
      expect(resume.positionFor('a')).to.equal(null);
      resume.prune();
      expect(storage.getItem(KEY)).to.equal('{"v":1,"items":{}}');
      leave('a', 100);
      expect(resume.positionFor('a')).to.equal(100);
    }
  });

  test('keeps the newer items when storage fills, else removes all', () => {
    const { storage, leave, resume, clock, settings } = setup();
    leave('a', 100);
    storage.room = storage.getItem(KEY)!.length + 5;
    clock.at += 1000;
    settings.itemId = 'newer-made-up-item';
    leave('a', 200);
    expect(resume.positionFor('a')).to.equal(200);
    settings.itemId = ITEM;
    expect(resume.positionFor('a')).to.equal(null);
    storage.room = 0;
    leave('a', 300);
    expect(storage.getItem(KEY)).to.equal(null);
  });

  test('stays off for the page when the choice will not fit', () => {
    const { storage, resume, leave } = setup();
    storage.room = 0;
    resume.setEnabled(false);
    storage.room = Infinity;
    leave('a', 100);
    expect(resume.enabled).to.equal(false);
    expect(storage.getItem(KEY)).to.equal(null);
  });

  test('copes with storage that throws', () => {
    const resume = new AVResume(
      () => ({ ...setup().settings }),
      () => {
        throw new DOMException('No', 'SecurityError');
      },
    );
    resume.load('a');
    resume.playing();
    resume.keep(100, 600);
    resume.setEnabled(false);
    resume.clear();
    resume.prune();
    expect(resume.available).to.equal(false);
    expect(resume.positionFor('a')).to.equal(null);
  });
});
