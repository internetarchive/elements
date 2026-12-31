/**
 * Which track comes next and which came before, with shuffle and repeat. It
 * knows tracks only by id and uses nothing from the DOM, so any player can
 * drive it.
 */

/** What plays again: nothing, the current track or the whole list */
export type AVRepeatMode = 'off' | 'one' | 'all';

/** The modes in the order a repeat button goes through them */
export const AV_REPEAT_MODES: readonly AVRepeatMode[] = ['off', 'all', 'one'];

/** How many played tracks shuffle remembers for going back */
export const PLAY_HISTORY_LIMIT = 500;

export interface AVOrderItem {
  id: string;
  /** `false` means playback never rolls into this track by itself */
  autoplay?: boolean;
}

/** What happens once a track has ended */
export type AVOrderStep =
  | { type: 'play'; id: string }
  /** The current track starts over */
  | { type: 'replay' }
  /** `over` when there's nothing left, even to choose with Next */
  | { type: 'stop'; over: boolean };

const mayAutoplay = (item?: AVOrderItem): boolean =>
  !!item && item.autoplay !== false;

/**
 * With shuffle on, tracks play in rounds: each track comes up once before any
 * comes up again. Tracks that don't autoplay are dealt to the end of a round,
 * where only Next reaches them.
 */
export class AVPlayOrder {
  repeat: AVRepeatMode = 'off';

  private readonly random: () => number;

  private items: AVOrderItem[] = [];

  private current?: string;

  private shuffled = false;

  /** While shuffled, what has played, oldest first */
  private history: string[] = [];

  /** Where in `history` the current track is */
  private cursor = -1;

  /** While shuffled, what's still to come in this round */
  private queue: string[] = [];

  constructor(random: () => number = Math.random) {
    this.random = random;
  }

  get shuffle(): boolean {
    return this.shuffled;
  }

  /** Turning it on starts a round at the current track */
  set shuffle(value: boolean) {
    if (value === this.shuffled) return;
    this.shuffled = value;
    this.start(this.current);
  }

  /** Forgets what has played, and begins at `id` */
  start(id?: string): void {
    this.current = id;
    this.history = this.shuffled && id !== undefined ? [id] : [];
    this.cursor = this.history.length - 1;
    this.queue = this.shuffled ? this.deal().filter(other => other !== id) : [];
  }

  /** A track chosen by hand */
  jump(id: string): void {
    if (id === this.current) return;
    this.current = id;
    if (!this.shuffled) return;
    // Once every track has played, the choice begins another round.
    if (!this.queue.length) this.queue = this.deal();
    this.queue = this.queue.filter(other => other !== id);
    this.record(id);
  }

  /** The list was added to, cut down, reordered or replaced */
  setItems(items: readonly AVOrderItem[]): void {
    const known = new Set(this.items.map(item => item.id));
    this.items = items.map(({ id, autoplay }) => ({ id, autoplay }));
    const ids = new Set(this.items.map(item => item.id));
    if (this.current !== undefined && !ids.has(this.current)) {
      this.current = undefined;
    }
    if (!this.shuffled) return;

    const has = (id: string) => ids.has(id);
    const behind = this.history.slice(0, this.cursor + 1).filter(has).length;
    this.history = this.history.filter(has);
    this.cursor =
      this.current === undefined ? this.history.length - 1 : behind - 1;
    this.queue = this.queue.filter(has);
    for (const { id } of this.items) {
      if (known.has(id) || id === this.current) continue;
      const at = Math.floor(this.random() * (this.queue.length + 1));
      this.queue.splice(at, 0, id);
    }
    this.queue = this.autoplayFirst(this.queue);
  }

  get hasNext(): boolean {
    if (this.repeat === 'all' && this.items.length) return true;
    if (!this.shuffled) return this.listNext !== undefined;
    return this.cursor < this.history.length - 1 || !!this.queue.length;
  }

  /** Moves on, or gives `undefined` at the end */
  next(): string | undefined {
    if (!this.shuffled) {
      const id =
        this.listNext ??
        (this.repeat === 'all' ? this.items[0]?.id : undefined);
      if (id !== undefined) this.current = id;
      return id;
    }
    if (this.cursor < this.history.length - 1) {
      this.cursor += 1;
      this.current = this.history[this.cursor];
      return this.current;
    }
    if (!this.queue.length) {
      if (this.repeat !== 'all' || !this.items.length) return undefined;
      this.newRound();
    }
    return this.takeQueued();
  }

  /** Goes back, or gives `undefined` at the start */
  previous(): string | undefined {
    let id: string | undefined;
    if (this.shuffled) {
      if (this.cursor > 0) {
        this.cursor -= 1;
        id = this.history[this.cursor];
      }
    } else {
      const at = this.indexOf(this.current);
      if (at > 0) id = this.items[at - 1].id;
      else if (this.repeat === 'all') {
        id = this.items[this.items.length - 1]?.id;
      }
    }
    if (id !== undefined) this.current = id;
    return id;
  }

  /** Moves on by itself from a track that has ended */
  advance(): AVOrderStep {
    if (this.repeat === 'one') return { type: 'replay' };
    if (this.repeat === 'off') return this.advanceOnce();
    const ended = this.current;
    const id = this.shuffled ? this.loopShuffled() : this.loopList();
    if (id === undefined) return { type: 'stop', over: false };
    return id === ended ? { type: 'replay' } : { type: 'play', id };
  }

  private advanceOnce(): AVOrderStep {
    if (!this.hasNext) return { type: 'stop', over: true };
    const upcoming = this.shuffled
      ? (this.history[this.cursor + 1] ?? this.queue[0])
      : this.listNext;
    if (!mayAutoplay(this.item(upcoming))) {
      return { type: 'stop', over: false };
    }
    return { type: 'play', id: this.next()! };
  }

  /** The next track in the list that autoplays, going round */
  private loopList(): string | undefined {
    const { length } = this.items;
    const from = this.indexOf(this.current);
    for (let step = 1; step <= length; step += 1) {
      const item = this.items[(from + step) % length];
      if (!mayAutoplay(item)) continue;
      this.current = item.id;
      return item.id;
    }
    return undefined;
  }

  /** The next shuffled track that autoplays, dealing a new round as needed */
  private loopShuffled(): string | undefined {
    while (this.cursor < this.history.length - 1) {
      this.cursor += 1;
      const id = this.history[this.cursor];
      if (!mayAutoplay(this.item(id))) continue;
      this.current = id;
      return id;
    }
    if (!this.items.some(mayAutoplay)) return undefined;
    if (!mayAutoplay(this.item(this.queue[0]))) this.newRound();
    return this.takeQueued();
  }

  private takeQueued(): string | undefined {
    const id = this.queue.shift();
    if (id === undefined) return undefined;
    this.current = id;
    this.record(id);
    return id;
  }

  /** Puts a track at the end of the history, after the one it follows */
  private record(id: string): void {
    // Gone back and then chose: the track being left stays the one before.
    if (this.cursor >= 0 && this.cursor < this.history.length - 1) {
      this.history.push(...this.history.splice(this.cursor, 1));
    }
    this.history.push(id);
    this.history.splice(0, this.history.length - PLAY_HISTORY_LIMIT);
    this.cursor = this.history.length - 1;
  }

  /** Deals every track again, not starting with the one that just played */
  private newRound(): void {
    const queue = this.deal();
    if (queue[0] === this.current) {
      const autoplays = mayAutoplay(this.item(queue[0]));
      const swap = queue.findIndex(
        (id, i) => i > 0 && mayAutoplay(this.item(id)) === autoplays,
      );
      if (swap > 0) [queue[0], queue[swap]] = [queue[swap], queue[0]];
    }
    this.queue = queue;
  }

  /** Every id in a random order, those that autoplay first */
  private deal(): string[] {
    const ids = this.items.map(item => item.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(this.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return this.autoplayFirst(ids);
  }

  private autoplayFirst(ids: string[]): string[] {
    const autoplays = (id: string) => mayAutoplay(this.item(id));
    return [...ids.filter(autoplays), ...ids.filter(id => !autoplays(id))];
  }

  private item(id?: string): AVOrderItem | undefined {
    return this.items[this.indexOf(id)];
  }

  private indexOf(id?: string): number {
    return this.items.findIndex(item => item.id === id);
  }

  /** The list's next id, without going round */
  private get listNext(): string | undefined {
    return this.items[this.indexOf(this.current) + 1]?.id;
  }
}
