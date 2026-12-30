/**
 * A second audio element that loads the next track while this one plays, so it
 * can start the moment this one ends.
 */
export class AvPreloader {
  /** The element not in use */
  private spare: HTMLAudioElement;

  /** The address the spare is loading, if any */
  private url = '';

  constructor(spare: HTMLAudioElement) {
    this.spare = spare;
  }

  prepare(url: string): void {
    if (url === this.url) return;
    this.url = url;
    this.spare.preload = 'auto';
    this.spare.src = url;
    this.spare.load();
  }

  /** Forgets what was being loaded, which stops the download */
  discard(): void {
    if (!this.url) return;
    this.url = '';
    this.spare.preload = 'none';
    this.spare.removeAttribute('src');
    this.spare.load();
  }

  /** Whether the spare holds `url` */
  holds(url: string): boolean {
    return url === this.url;
  }

  /**
   * Hands over the spare if it has `url` and can start it, taking `used` as the
   * next spare.
   */
  take(url: string, used: HTMLAudioElement): HTMLAudioElement | undefined {
    const ready = this.spare;
    if (
      url !== this.url ||
      ready.error ||
      ready.readyState < HTMLMediaElement.HAVE_CURRENT_DATA
    ) {
      return undefined;
    }
    this.spare = used;
    this.url = '';
    // In use, it loads only what's played, like the element it replaces.
    ready.preload = 'none';
    return ready;
  }

  /** Takes back the spare when it couldn't be used */
  restore(spare: HTMLAudioElement): void {
    this.url = '';
    this.spare = spare;
    spare.preload = 'none';
    spare.removeAttribute('src');
    spare.load();
  }
}
