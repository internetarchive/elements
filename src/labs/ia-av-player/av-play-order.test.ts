import { describe, expect, test } from 'vitest';

import {
  AvPlayOrder,
  PLAY_HISTORY_LIMIT,
  type AvOrderItem,
} from './av-play-order';

const IDS = ['a', 'b', 'c', 'd', 'e'];

const items = (ids: string[] = IDS, silent: string[] = []): AvOrderItem[] =>
  ids.map(id => ({ id, autoplay: !silent.includes(id) }));

/** The same "random" numbers every run */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

function order(
  { shuffle = true, seed = 7, silent = [] as string[], ids = IDS } = {},
  at = 'a',
): AvPlayOrder {
  const made = new AvPlayOrder(seeded(seed));
  made.setItems(items(ids, silent));
  made.shuffle = shuffle;
  made.start(at);
  return made;
}

/** The ids that playing on by itself reaches, up to `count` of them */
function run(made: AvPlayOrder, count = 20): string[] {
  const played: string[] = [];
  while (played.length < count) {
    const step = made.advance();
    if (step.type !== 'play') break;
    played.push(step.id);
  }
  return played;
}

const sorted = (ids: string[]) => [...ids].sort();

describe('AvPlayOrder: list order', () => {
  test('goes through the list and says when it is over', () => {
    const made = order({ shuffle: false });
    expect(run(made)).to.deep.equal(['b', 'c', 'd', 'e']);
    expect(made.advance()).to.deep.equal({ type: 'stop', over: true });
    expect(made.hasNext).to.be.false;
    expect(made.next()).to.equal(undefined);
  });

  test('stops before a track that does not autoplay, which Next reaches', () => {
    const made = order({ shuffle: false, silent: ['b'] });
    expect(made.advance()).to.deep.equal({ type: 'stop', over: false });
    expect(made.next()).to.equal('b');
  });

  test('goes round with repeat all, both ways', () => {
    const made = order({ shuffle: false }, 'e');
    made.repeat = 'all';
    expect(made.hasNext).to.be.true;
    expect(made.advance()).to.deep.equal({ type: 'play', id: 'a' });
    expect(made.previous()).to.equal('e');
    expect(made.next()).to.equal('a');
  });

  test('passes over tracks that do not autoplay while repeating all', () => {
    const made = order({ shuffle: false, silent: ['b', 'd'] });
    made.repeat = 'all';
    expect(run(made, 4)).to.deep.equal(['c', 'e', 'a', 'c']);
  });

  test('replays with repeat one, and still lets Next move on', () => {
    const made = order({ shuffle: false });
    made.repeat = 'one';
    expect(made.advance()).to.deep.equal({ type: 'replay' });
    expect(made.next()).to.equal('b');
    expect(made.advance()).to.deep.equal({ type: 'replay' });
  });

  test('has nowhere to go back to from the first track', () => {
    expect(order({ shuffle: false }).previous()).to.equal(undefined);
  });
});

describe('AvPlayOrder: shuffle', () => {
  test('plays every track once, then stops', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const made = order({ seed });
      expect(sorted(['a', ...run(made)])).to.deep.equal(IDS);
      expect(made.advance()).to.deep.equal({ type: 'stop', over: true });
    }
  });

  test('repeat all deals whole rounds, never the same track twice running', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const made = order({ seed });
      made.repeat = 'all';
      const played = ['a', ...run(made, 14)];
      for (let at = 0; at < played.length; at += IDS.length) {
        expect(sorted(played.slice(at, at + IDS.length))).to.deep.equal(IDS);
      }
      played.forEach((id, i) => expect(id).not.to.equal(played[i - 1]));
    }
  });

  test('goes back through what was played, then forward the same way', () => {
    const made = order();
    const first = made.next()!;
    const second = made.next()!;
    expect(made.previous()).to.equal(first);
    expect(made.previous()).to.equal('a');
    expect(made.previous()).to.equal(undefined);
    expect(made.next()).to.equal(first);
    expect(made.next()).to.equal(second);
  });

  test('turned on mid-list, starts a round at the current track', () => {
    const made = order({ shuffle: false }, 'c');
    made.shuffle = true;
    expect(made.previous()).to.equal(undefined);
    expect(sorted(['c', ...run(made)])).to.deep.equal(IDS);
  });

  test('turned off, carries on down the list from the current track', () => {
    const made = order();
    const at = made.next()!;
    made.shuffle = false;
    expect(made.next()).to.equal(IDS[IDS.indexOf(at) + 1]);
  });

  test('a track chosen by hand does not come up again in the round', () => {
    const made = order();
    made.jump('d');
    expect(sorted(['a', 'd', ...run(made)])).to.deep.equal(IDS);
  });

  test('goes back from a hand choice to what was playing', () => {
    const made = order();
    const first = made.next()!;
    made.previous();
    const chosen = IDS.find(id => id !== 'a' && id !== first)!;
    made.jump(chosen);
    expect(made.previous()).to.equal('a');
    expect(made.previous()).to.equal(first);
  });

  test('a choice after the round is over begins another', () => {
    const made = order();
    const played = run(made);
    made.jump('a');
    expect(sorted(['a', ...run(made)])).to.deep.equal(IDS);
    expect(played).to.have.length(IDS.length - 1);
  });

  test('takes in added tracks and drops removed ones', () => {
    const made = order();
    const first = made.next()!;
    const gone = IDS.find(id => id !== 'a' && id !== first)!;
    const ids = [...IDS.filter(id => id !== gone), 'f', 'g'];
    made.setItems(items(ids));
    expect(sorted(['a', first, ...run(made)])).to.deep.equal(sorted(ids));
    expect(made.hasNext).to.be.false;
  });

  test('starts over with a replaced list', () => {
    const made = order();
    made.next();
    made.setItems(items(['x', 'y', 'z']));
    made.start('x');
    expect(made.previous()).to.equal(undefined);
    expect(sorted(['x', ...run(made)])).to.deep.equal(['x', 'y', 'z']);
  });

  test('keeps the rest of the round when the current track is removed', () => {
    const made = order();
    const first = made.next()!;
    const ids = IDS.filter(id => id !== first);
    made.setItems(items(ids));
    made.jump(ids.find(id => id !== 'a')!);
    expect(made.previous()).to.equal('a');
  });

  test('deals tracks that do not autoplay last, where only Next goes', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const made = order({ seed, silent: ['b', 'd'] });
      expect(sorted(run(made))).to.deep.equal(['c', 'e']);
      expect(made.advance()).to.deep.equal({ type: 'stop', over: false });
      expect(sorted([made.next()!, made.next()!])).to.deep.equal(['b', 'd']);
    }
  });

  test('never rolls into a track that does not autoplay with repeat all', () => {
    const made = order({ silent: ['b', 'd'] });
    made.repeat = 'all';
    const played = run(made, 12);
    expect(played).to.have.length(12);
    expect(played).not.to.include('b');
    expect(played).not.to.include('d');
  });

  test('stops when nothing may autoplay', () => {
    const made = order({ silent: IDS });
    made.repeat = 'all';
    expect(made.advance()).to.deep.equal({ type: 'stop', over: false });
  });

  test('repeats a single track only when asked', () => {
    const made = order({ ids: ['a'] });
    expect(made.hasNext).to.be.false;
    expect(made.advance()).to.deep.equal({ type: 'stop', over: true });
    made.repeat = 'all';
    expect(made.advance()).to.deep.equal({ type: 'replay' });
    expect(made.next()).to.equal('a');
  });

  test('forgets the oldest tracks past the history limit', () => {
    const made = order({ ids: ['a', 'b'] });
    made.repeat = 'all';
    run(made, PLAY_HISTORY_LIMIT + 10);
    let steps = 0;
    while (made.previous() !== undefined) steps += 1;
    expect(steps).to.equal(PLAY_HISTORY_LIMIT - 1);
  });

  test('works before there are any tracks', () => {
    const made = new AvPlayOrder();
    made.shuffle = true;
    expect(made.hasNext).to.be.false;
    expect(made.next()).to.equal(undefined);
    made.setItems(items());
    made.start('b');
    expect(sorted(['b', ...run(made)])).to.deep.equal(IDS);
  });
});
