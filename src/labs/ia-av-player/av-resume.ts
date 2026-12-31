/**
 * Picking up where the listener left off. It uses nothing from the DOM beyond
 * the storage it's given, and it makes no requests, events, URLs or logs. A
 * place that's picked up becomes the player's position, like any other.
 *
 * Nothing kept is shown or loaded until playback is asked for, since a page's
 * analytics and its server's logs would learn what was played before from the
 * track, position and files that appeared by themselves. A page that calls
 * `play()` is asking. The `autoplay` setting isn't.
 *
 * It's a listening history, often on a shared computer, so it keeps as little
 * as will do, in one `localStorage` entry:
 *
 * `{"v":1,"items":{"<item>":{"<track>":[<position>,<saved at>]}}}`
 *
 * The position is whole seconds into the track, and the time it was saved is
 * whole seconds since 1970. The item and track are hashes, since an identifier
 * or a file name can hold a person's name and only a match is ever needed. A
 * hash hides a name from a glance, not from someone who guesses the identifier
 * and hashes it. Places expire, only the most recent ones are kept, and the
 * listener's choice to turn it off is kept under its own key, so that writing a
 * place can't undo it.
 *
 * Storage that's missing, full, corrupt or throwing only means that places
 * aren't kept. Every write reads the entry afresh and changes one place in it,
 * so two tabs don't lose each other's.
 */

export type AVResumeStorage = Pick<
  Storage,
  'getItem' | 'setItem' | 'removeItem'
>;

export interface AVResumeSettings {
  /** What the page calls the item. Without one, nothing is read or written. */
  itemId?: string;
  /** Set by a page that takes the feature away */
  off: boolean;
  /** How many items have places kept */
  maxItems: number;
  /** How many tracks of one item have places kept */
  maxTracks: number;
  /** Days a place is kept after it was last saved */
  expireDays: number;
  /** A place this close to the start, in seconds, isn't kept */
  nearStartSeconds: number;
  /** A place this close to the end, in seconds, isn't kept */
  nearEndSeconds: number;
  /** The least time between saves while playing, in seconds */
  saveSeconds: number;
  storageKey: string;
}

/** Position in seconds, and when it was saved, in seconds since 1970 */
type Place = [number, number];
type Tracks = Record<string, Place>;
type Items = Record<string, Tracks>;

export const RESUME_FORMAT = 1;
/** Added to the storage key, for the listener's choice to turn this off */
export const RESUME_OFF_SUFFIX = '-off';
/** A place saved further than this past the clock, in seconds, is dropped */
export const RESUME_CLOCK_SLACK_SECONDS = 86400;

const SECONDS_PER_DAY = 86400;
const HASH = /^[0-9a-z]{1,13}$/;
const FNV_OFFSET = BigInt('0xcbf29ce484222325');
const FNV_PRIME = BigInt('0x100000001b3');

/** 64 bit FNV-1a, in base 36. For matching a name without keeping it. */
export function resumeHash(text: string): string {
  let hash = FNV_OFFSET;
  for (const byte of new TextEncoder().encode(text)) {
    hash = BigInt.asUintN(64, (hash ^ BigInt(byte)) * FNV_PRIME);
  }
  return hash.toString(36);
}

/** The same file name in two items gets two hashes */
const trackHash = (itemId: string, trackId: string): string =>
  resumeHash(JSON.stringify([itemId, trackId]));

const itemHash = (itemId: string): string =>
  resumeHash(JSON.stringify([itemId]));

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);

const isPlace = (value: unknown): value is Place =>
  Array.isArray(value) &&
  value.length === 2 &&
  value.every(part => Number.isFinite(part) && part >= 0);

const latest = (tracks: Tracks): number =>
  Math.max(...Object.values(tracks).map(([, savedAt]) => savedAt));

/** The `count` entries saved most recently */
function newest<T>(
  record: Record<string, T>,
  count: number,
  savedAt: (value: T) => number,
): Record<string, T> {
  return Object.fromEntries(
    Object.entries(record)
      .sort(([, a], [, b]) => savedAt(b) - savedAt(a))
      .slice(0, Math.max(Math.floor(count) || 0, 0)),
  );
}

export class AVResume {
  private readonly settings: () => AVResumeSettings;

  private readonly getStorage: () => AVResumeStorage;

  private readonly now: () => number;

  /** The loaded track's hashes, when its place can be kept */
  private bound?: { item: string; track: string };

  /** Whether the loaded track has been played */
  private played = false;

  /** Set by a clear, so the loaded track isn't written straight back */
  private held = false;

  private savedAt = 0;

  /** The position this instance last saved or removed, in whole seconds */
  private savedPosition?: number;

  /** The listener's choice, for storage too full to take it */
  private declined = false;

  /** `now` gives the time in milliseconds */
  constructor(
    settings: () => AVResumeSettings,
    getStorage: () => AVResumeStorage = () => localStorage,
    now: () => number = Date.now,
  ) {
    this.settings = settings;
    this.getStorage = getStorage;
    this.now = now;
  }

  /** The storage, if it can be read */
  private get storage(): AVResumeStorage | undefined {
    try {
      const storage = this.getStorage();
      storage.getItem(this.settings().storageKey);
      return storage;
    } catch {
      return undefined;
    }
  }

  private get offKey(): string {
    return `${this.settings().storageKey}${RESUME_OFF_SUFFIX}`;
  }

  /** Whether places can be kept for what's on this page */
  get available(): boolean {
    const { itemId, off } = this.settings();
    return !off && !!itemId && !!this.storage;
  }

  /** Whether the listener leaves it on */
  get enabled(): boolean {
    if (this.declined) return false;
    return this.storage?.getItem(this.offKey) === null;
  }

  /** The listener's choice. Turning it off removes every place. */
  setEnabled(enabled: boolean): void {
    // Choosing "on" again mustn't bring back what a clear took away.
    if (enabled && this.enabled) return;
    this.savedPosition = undefined;
    const { storage } = this;
    this.declined = false;
    if (enabled) this.held = false;
    else this.erase();
    try {
      if (enabled) storage?.removeItem(this.offKey);
      else storage?.setItem(this.offKey, '1');
    } catch {
      this.declined = !enabled;
    }
  }

  /** Removes every place, and leaves the loaded track out until it's reloaded */
  clear(): void {
    this.held = true;
    this.erase();
  }

  /** For a clear made elsewhere, such as in another tab */
  hold(): void {
    this.held = true;
  }

  private erase(): void {
    try {
      this.storage?.removeItem(this.settings().storageKey);
    } catch {
      // Storage that can't be changed can't be helped.
    }
  }

  /** Whether a place is far enough from both ends to go back to */
  worthResuming(position: number, duration?: number): boolean {
    const { nearStartSeconds, nearEndSeconds } = this.settings();
    if (!(position > 0) || position < nearStartSeconds) return false;
    if (!duration || !Number.isFinite(duration)) return true;
    return duration - position > nearEndSeconds;
  }

  /** Where to start this track, if the listener left off in it */
  positionFor(trackId: string, duration?: number): number | null {
    const { itemId } = this.settings();
    if (!this.available || !this.enabled) return null;
    const tracks = this.read()[itemHash(itemId!)];
    const position = tracks?.[trackHash(itemId!, trackId)]?.[0];
    if (position === undefined) return null;
    return this.worthResuming(position, duration) ? position : null;
  }

  /** Which of these tracks was left most recently, -1 for none */
  lastTrack(trackIds: readonly string[]): number {
    const { itemId } = this.settings();
    if (!this.available || !this.enabled) return -1;
    const tracks = this.read()[itemHash(itemId!)];
    if (!tracks) return -1;
    let found = -1;
    let at = -1;
    trackIds.forEach((id, index) => {
      const savedAt = tracks[trackHash(itemId!, id)]?.[1] ?? -1;
      if (savedAt > at) [found, at] = [index, savedAt];
    });
    return found;
  }

  /** Follows the track that's loaded now, which hasn't been played */
  load(trackId: string | undefined): void {
    const { itemId } = this.settings();
    this.bound =
      itemId && trackId !== undefined
        ? { item: itemHash(itemId), track: trackHash(itemId, trackId) }
        : undefined;
    this.played = false;
    this.held = false;
    this.savedAt = 0;
    this.savedPosition = undefined;
  }

  /** Only a track that has been heard or watched has a place to keep */
  playing(): void {
    this.played = true;
  }

  /** A position while playing, saved if it's been long enough */
  report(position: number, duration: number): void {
    const wait = this.settings().saveSeconds * 1000;
    if (this.now() - this.savedAt >= wait) this.keep(position, duration);
  }

  /**
   * Saves the place now, or removes it if it's near either end. A position that
   * hasn't moved isn't written again, so a tab left paused can't overwrite what
   * another has played since.
   */
  keep(position: number, duration: number): void {
    if (!this.played || Math.floor(position) === this.savedPosition) return;
    this.savedPosition = Math.floor(position);
    const place = this.worthResuming(position, duration)
      ? Math.floor(position)
      : null;
    this.write(place);
  }

  /** A track played to its end starts from the beginning next time */
  finished(): void {
    this.write(null);
    this.played = false;
  }

  /** Drops what has expired or can't be read, and everything while it's off */
  prune(): void {
    const { off, storageKey } = this.settings();
    if (off) return;
    const raw = this.storage?.getItem(storageKey);
    if (raw === null || raw === undefined) return;
    if (!this.enabled) this.erase();
    else {
      const items = this.read();
      if (this.encode(items) !== raw) this.store(items);
    }
  }

  private write(position: number | null): void {
    const { bound } = this;
    if (!bound || this.held || this.settings().off || !this.enabled) return;
    this.savedAt = this.now();
    const items = this.read();
    const tracks = items[bound.item] ?? {};
    if (position === null) {
      if (!tracks[bound.track]) return;
      delete tracks[bound.track];
    } else {
      tracks[bound.track] = [position, Math.floor(this.savedAt / 1000)];
    }
    items[bound.item] = tracks;
    this.store(items);
  }

  /** What's stored and still good, with nothing else from the entry */
  private read(): Items {
    let data: unknown;
    try {
      const raw = this.storage?.getItem(this.settings().storageKey);
      data = JSON.parse(raw ?? 'null');
    } catch {
      return {};
    }
    if (!isRecord(data) || data.v !== RESUME_FORMAT) return {};
    if (!isRecord(data.items)) return {};
    return this.trim(data.items);
  }

  private trim(stored: Record<string, unknown>): Items {
    const { maxItems, maxTracks } = this.settings();
    const items: Items = {};
    for (const [item, tracks] of Object.entries(stored)) {
      if (!HASH.test(item) || !isRecord(tracks)) continue;
      const kept = Object.entries(tracks).filter(
        (entry): entry is [string, Place] =>
          HASH.test(entry[0]) && isPlace(entry[1]) && this.fresh(entry[1]),
      );
      if (!kept.length) continue;
      items[item] = newest(
        Object.fromEntries(kept),
        maxTracks,
        place => place[1],
      );
      if (!Object.keys(items[item]).length) delete items[item];
    }
    return newest(items, maxItems, latest);
  }

  private fresh([, savedAt]: Place): boolean {
    const age = this.now() / 1000 - savedAt;
    const most = this.settings().expireDays * SECONDS_PER_DAY;
    return age <= most && age >= -RESUME_CLOCK_SLACK_SECONDS;
  }

  private encode(items: Items): string {
    return JSON.stringify({ v: RESUME_FORMAT, items });
  }

  /**
   * Writes the places, keeping the newer half of the items if there isn't room
   * for them all. If even that fails they're removed, rather than left out of
   * date.
   */
  private store(items: Items): void {
    const { storageKey } = this.settings();
    const all = this.trim(items);
    const half = newest(all, Object.keys(all).length / 2, latest);
    for (const kept of [all, half]) {
      try {
        this.storage?.setItem(storageKey, this.encode(kept));
        return;
      } catch {
        // Full. The smaller set may fit.
      }
    }
    this.erase();
  }
}
