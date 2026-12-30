import { AV_STANDBY_PRELOAD_DELAY_MS } from './constants';

/**
 * Two long-lived audio elements: `current` plays, and `standby` loads the next
 * track so it can start the moment it's due. They trade places at each swap.
 * No DOM tree and no framework, so any player can use it.
 *
 * The standby is muted, and only `current` should be listened to.
 */
export class AvStandby {
  /** How long after `current` starts playing the standby starts loading */
  delayMs = AV_STANDBY_PRELOAD_DELAY_MS;

  current: HTMLAudioElement;

  private standby: HTMLAudioElement;

  /** The next track's address, as named */
  private next?: string;

  /** What the standby holds or is loading */
  private held?: string;

  /** An address that wouldn't load, which isn't tried again */
  private failed?: string;

  private timer?: number;

  private unlocked = false;

  constructor(current: HTMLAudioElement, standby: HTMLAudioElement) {
    this.current = current;
    this.standby = standby;
    standby.muted = true;
    for (const element of [current, standby]) {
      element.addEventListener('playing', () => {
        if (element === this.current) this.schedule();
      });
      element.addEventListener('pause', () => {
        if (element === this.current) this.clearTimer();
      });
      element.addEventListener('error', () => {
        if (element !== this.standby || !this.held) return;
        this.failed = this.held;
        this.empty();
      });
    }
  }

  /** Names what plays next, if anything does */
  preloadNext(url: string | undefined): void {
    if (url === this.next) return;
    this.next = url;
    this.clearTimer();
    this.empty();
    const { paused, readyState } = this.current;
    if (!paused && readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      this.schedule();
    }
  }

  /**
   * Makes the standby the current element if it holds `url`, and returns it.
   * The caller stops and empties the one it leaves.
   */
  swap(url: string): HTMLAudioElement | undefined {
    if (url !== this.held || this.standby.error) return undefined;
    this.clearTimer();
    this.next = undefined;
    this.held = undefined;
    this.trade();
    // In use, it loads only what's played, like the element it replaces.
    this.current.preload = 'none';
    return this.current;
  }

  /** Undoes a swap whose element wouldn't play */
  swapBack(): void {
    this.trade();
    this.empty();
    this.settle();
  }

  /**
   * Call once the element left by a swap is finished with, which keeps it
   * silent until it's next used.
   */
  settle(): void {
    this.standby.muted = true;
  }

  /**
   * Call from a listener's gesture. iOS and strict autoplay settings only let
   * an element start later without one if a gesture has touched it.
   */
  unlock(): void {
    if (this.unlocked || navigator.userActivation?.isActive === false) return;
    this.unlocked = true;
    if (!this.standby.hasAttribute('src')) this.standby.load();
  }

  /** Forgets the next track and stops loading it */
  release(): void {
    this.next = undefined;
    this.clearTimer();
    this.empty();
  }

  private trade(): void {
    [this.current, this.standby] = [this.standby, this.current];
  }

  private schedule(): void {
    const url = this.next;
    if (this.timer !== undefined || !url) return;
    this.timer = window.setTimeout(() => {
      this.timer = undefined;
      this.load();
    }, this.delayMs);
  }

  private load(): void {
    const url = this.next;
    // A track that's the same file as this one replays from `current`.
    if (!url || url === this.held || url === this.failed) return;
    if (this.current.src === new URL(url, document.baseURI).href) return;
    this.held = url;
    this.standby.preload = 'auto';
    this.standby.src = url;
    // A seek asked of an earlier track would otherwise carry over.
    this.standby.currentTime = 0;
  }

  private empty(): void {
    this.held = undefined;
    if (!this.standby.hasAttribute('src')) return;
    this.standby.preload = 'none';
    this.standby.removeAttribute('src');
    this.standby.load();
  }

  private clearTimer(): void {
    window.clearTimeout(this.timer);
    this.timer = undefined;
  }
}
