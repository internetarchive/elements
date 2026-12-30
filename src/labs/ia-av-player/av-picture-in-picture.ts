/** Safari's own API, for where it lacks the standard one. */
type WebKitVideo = HTMLVideoElement & {
  webkitSupportsPresentationMode?: (mode: string) => boolean;
  webkitSetPresentationMode?: (mode: string) => void;
  webkitPresentationMode?: string;
};

const WEBKIT_MODE = 'picture-in-picture';

/** Moves a video into and out of picture in picture. */
export class AvPictureInPicture {
  private readonly video: WebKitVideo;

  private readonly onChange: (active: boolean) => void;

  private _active = false;

  constructor(video: HTMLVideoElement, onChange: (active: boolean) => void) {
    this.video = video;
    this.onChange = onChange;
    video.addEventListener('enterpictureinpicture', () => this.set(true));
    video.addEventListener('leavepictureinpicture', () => this.set(false));
    video.addEventListener('webkitpresentationmodechanged', () =>
      this.set(this.video.webkitPresentationMode === WEBKIT_MODE),
    );
  }

  get supported(): boolean {
    return this.standard || this.webkit;
  }

  get active(): boolean {
    return this._active;
  }

  /** Enters or leaves picture in picture. A refusal is ignored. */
  async toggle(): Promise<void> {
    try {
      if (this.standard) await this.toggleStandard();
      else if (this.webkit) {
        this.video.webkitSetPresentationMode?.(
          this.active ? 'inline' : WEBKIT_MODE,
        );
      }
    } catch {
      // Refused, for instance before the video has loaded anything.
    }
  }

  private get standard(): boolean {
    return (
      !!document.pictureInPictureEnabled && !!this.video.requestPictureInPicture
    );
  }

  private get webkit(): boolean {
    return !!this.video.webkitSupportsPresentationMode?.(WEBKIT_MODE);
  }

  private async toggleStandard(): Promise<void> {
    if (this.active) await document.exitPictureInPicture();
    else await this.video.requestPictureInPicture();
  }

  private set(active: boolean): void {
    if (active === this._active) return;
    this._active = active;
    this.onChange(active);
  }
}
