import {
  castKind,
  watchCastDevices,
  type AirPlayMedia,
  type AvCastAdapter,
  type AvCastKind,
  type AvCastMedia,
  type AvCastSession,
} from './av-cast';
import { AvRemoteMedia } from './av-remote-media';

export interface AvCastingOptions {
  adapter: () => AvCastAdapter | undefined;
  /** The element the player uses when it isn't casting */
  media: () => HTMLMediaElement;
  describe: (url: string) => AvCastMedia;
  /** Moves playback to the device */
  onStart: (remote: AvRemoteMedia) => void;
  /** Brings playback back to the player's own element */
  onStop: () => void;
  onActive: (active: boolean, deviceName?: string) => void;
  /** Called when whether there's a device changes */
  onUpdate: () => void;
  onFail: () => void;
}

/** A player's casting: which devices there are, and the one in use */
export class AvCasting {
  private readonly options: AvCastingOptions;

  private watcher?: AbortController;

  private _kind: AvCastKind | null = null;

  private available = false;

  /** Whether the browser itself is playing on a device */
  private native = false;

  private remote?: AvRemoteMedia;

  private connecting = false;

  /** While the browser's own device prompt is open */
  private prompting = false;

  /** Moves on when a connection still being made is no longer wanted */
  private generation = 0;

  constructor(options: AvCastingOptions) {
    this.options = options;
  }

  get kind(): AvCastKind | null {
    return this._kind;
  }

  /** Whether there's a button to show */
  get offered(): boolean {
    return this.available || this.active;
  }

  get active(): boolean {
    return this.native || !!this.remote;
  }

  /** Whether the player is driving a device through the adapter */
  get remoteControlled(): boolean {
    return !!this.remote;
  }

  /**
   * Whether playback is on a device, or on its way to one, so the player has to
   * stay on the element it's using.
   */
  get holdsElement(): boolean {
    const state = this.options.media().remote?.state;
    return (
      this.active || this.prompting || (!!state && state !== 'disconnected')
    );
  }

  get deviceName(): string | undefined {
    return this.remote?.session.deviceName;
  }

  get speedAvailable(): boolean {
    return !this.remote || !!this.remote.session.setRate;
  }

  /** Looks for devices for the element in use, in place of any earlier look */
  watch(): void {
    this.watcher?.abort();
    const media = this.options.media();
    const kind = castKind(media, !!this.options.adapter());
    // The same kind of search keeps its last answer until the new one.
    if (kind !== this._kind) this.available = false;
    this._kind = kind;
    this.watcher = new AbortController();
    watchCastDevices(
      media,
      this._kind,
      {
        available: available => {
          this.available = available;
          this.options.onUpdate();
        },
        active: active => this.setNative(active),
        connecting: () => this.options.onUpdate(),
      },
      this.watcher.signal,
    );
    this.options.onUpdate();
  }

  private unwatch(): void {
    this.watcher?.abort();
    this.available = false;
    this.setNative(false);
  }

  private setNative(active: boolean): void {
    if (active === this.native) return;
    this.native = active;
    this.options.onActive(active);
  }

  /**
   * The button's press. Call it from the press itself, which the browser's
   * pickers and a sender script's need.
   */
  toggle(): void {
    if (this.remote) {
      this.stop();
      return;
    }
    const media = this.options.media() as AirPlayMedia;
    const kind = castKind(media, !!this.options.adapter());
    if (kind === 'airplay') {
      media.webkitShowPlaybackTargetPicker!();
    } else if (kind === 'remote') {
      // A dismissed prompt rejects, and there's nothing to do about it.
      this.prompting = true;
      void media.remote
        .prompt()
        .catch(() => {})
        .finally(() => {
          this.prompting = false;
          this.options.onUpdate();
        });
    } else if (kind === 'adapter') {
      void this.connect(this.options.adapter()!);
    }
  }

  private async connect(adapter: AvCastAdapter): Promise<void> {
    if (this.connecting) return;
    this.connecting = true;
    const { generation } = this;
    let session: AvCastSession | null = null;
    try {
      session = await adapter.connect();
    } catch {
      if (generation === this.generation) this.options.onFail();
    } finally {
      this.connecting = false;
    }
    if (!session) return;
    if (generation !== this.generation) session.end();
    else this.start(session);
  }

  private start(session: AvCastSession): void {
    const remote = new AvRemoteMedia(session, this.options.describe);
    this.remote = remote;
    // The element being left has nothing more to say about devices.
    this.watcher?.abort();
    session.onEnd(() => {
      if (this.remote === remote) this.stop({ endSession: false });
    });
    this.options.onStart(remote);
    this.options.onActive(true, session.deviceName);
  }

  /**
   * Ends the adapter's session, if there is one, and gives up on one still
   * being made.
   */
  stop({ endSession = true }: { endSession?: boolean } = {}): void {
    this.generation += 1;
    const { remote } = this;
    if (!remote) return;
    this.remote = undefined;
    remote.close();
    if (endSession) remote.session.end();
    this.options.onStop();
    this.watch();
    this.options.onActive(false, remote.session.deviceName);
  }

  /** For a player that's going away, or changing elements */
  cancel(): void {
    this.stop();
    this.unwatch();
  }
}
