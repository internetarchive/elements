/** iPhone Safari only puts the video itself in fullscreen. */
type WebKitVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
};

export interface AvFullscreenOptions {
  video: HTMLVideoElement;
  /** The box that goes fullscreen, once it's rendered. */
  stage: () => HTMLElement | null | undefined;
  /** Starts the video, so that WebKit can load enough to enter. */
  play: () => void;
  onChange: (active: boolean) => void;
}

/**
 * Puts a player's stage in fullscreen, or the video itself where a page can't
 * do that with an element.
 */
export class AvFullscreen {
  private readonly options: AvFullscreenOptions;

  private readonly video: WebKitVideo;

  private videoActive = false;

  private lastActive = false;

  /** Waits for the metadata that WebKit needs before it can enter */
  private pending?: AbortController;

  constructor(options: AvFullscreenOptions) {
    this.options = options;
    this.video = options.video;
    this.video.addEventListener('webkitbeginfullscreen', () => {
      this.videoActive = true;
      this.sync();
    });
    this.video.addEventListener('webkitendfullscreen', () => {
      this.videoActive = false;
      this.sync();
    });
  }

  get supported(): boolean {
    const element = this.options.stage() ?? document.documentElement;
    return !!element.requestFullscreen || !!this.video.webkitEnterFullscreen;
  }

  get active(): boolean {
    if (this.videoActive) return true;
    const stage = this.options.stage();
    const root = stage?.getRootNode() as ShadowRoot | undefined;
    return !!stage && root?.fullscreenElement === stage;
  }

  /** Reports a change, if there's been one */
  sync(): void {
    const { active } = this;
    if (active === this.lastActive) return;
    this.lastActive = active;
    this.options.onChange(active);
  }

  /** Enters or leaves fullscreen. A refusal is ignored. */
  async toggle(): Promise<void> {
    try {
      if (this.active) await this.exit();
      else await this.enter();
    } catch {
      // The browser said no, and there's nothing else to try.
    }
  }

  private async exit(): Promise<void> {
    if (this.videoActive) this.video.webkitExitFullscreen?.();
    else await document.exitFullscreen();
  }

  private async enter(): Promise<void> {
    const stage = this.options.stage();
    if (stage?.requestFullscreen) {
      await stage.requestFullscreen();
    } else if (this.video.webkitEnterFullscreen) {
      this.enterVideo();
    }
  }

  private enterVideo(): void {
    this.pending?.abort();
    if (this.video.readyState !== HTMLMediaElement.HAVE_NOTHING) {
      this.video.webkitEnterFullscreen?.();
      return;
    }
    this.pending = new AbortController();
    this.video.addEventListener(
      'loadedmetadata',
      () => {
        try {
          this.video.webkitEnterFullscreen?.();
        } catch {
          // Refused.
        }
      },
      { once: true, signal: this.pending.signal },
    );
    this.options.play();
  }
}
