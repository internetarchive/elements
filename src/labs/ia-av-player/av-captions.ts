import type { AvCaption, AvTrack } from './models';
import { parseTimedText, type TimedCue } from './timed-text';

/** Loads a caption file's text, rejecting unless the server answers OK */
export async function fetchTimedText(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response.text();
}

export interface AvCaptionsOptions {
  video: HTMLVideoElement;
  /** The track whose captions apply, if any */
  track: () => AvTrack | undefined;
  load: (url: string) => Promise<string>;
  /** The text to show now, empty for none */
  onText: (text: string) => void;
  /** The captions that are on have changed */
  onChange: (caption: AvCaption | null) => void;
  /** A file couldn't be used, and captions are off */
  onFail: () => void;
}

const listKey = (captions: readonly AvCaption[]): string =>
  JSON.stringify(captions.map(c => [c.url, c.label, c.lang]));

/** The same language and label, else the same language, else -1 */
function matching(captions: readonly AvCaption[], wanted: AvCaption): number {
  const exact = captions.findIndex(
    c => c.lang === wanted.lang && c.label === wanted.label,
  );
  return exact >= 0 ? exact : captions.findIndex(c => c.lang === wanted.lang);
}

/** The browser reads a cue's text as markup when it draws it itself */
const escapeCue = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

/** Safari's own report of where the video is being shown */
type WebKitVideo = HTMLVideoElement & { webkitPresentationMode?: string };

/**
 * The captions of a video. It holds the listener's choice, loads a file once
 * it's turned on, and puts its cues in one text track on the video. That track
 * stays hidden, so the player draws the text. The browser draws it where only
 * the video is shown: iPhone fullscreen and picture in picture.
 */
export class AvCaptions {
  private readonly options: AvCaptionsOptions;

  private captions: readonly AvCaption[] = [];

  private key = '';

  private trackId?: string;

  /** The captions that are on */
  private shown: AvCaption | null = null;

  /** What the listener asked for: `null` is off, unset is no choice yet */
  private wanted?: AvCaption | null;

  /** The last captions that were on, for turning them back on */
  private last?: AvCaption;

  private textTrack?: TextTrack;

  /** Whether only the video is in fullscreen */
  private videoFullscreen = false;

  private pictureInPicture = false;

  /** Counts loads, so a late answer is ignored */
  private request = 0;

  private readonly files = new Map<string, Promise<TimedCue[]>>();

  /** Each cue's text as it's shown */
  private readonly texts = new WeakMap<TextTrackCue, string>();

  constructor(options: AvCaptionsOptions) {
    this.options = options;
    const { video } = options;
    for (const type of ['seeked', 'emptied']) {
      video.addEventListener(type, () => this.refresh());
    }
    this.followNativeDisplays(video);
  }

  /** Follows the places where only the video is shown, which can overlap */
  private followNativeDisplays(video: WebKitVideo): void {
    const fullscreen = (active: boolean) => {
      this.videoFullscreen = active;
      this.updateMode();
    };
    const pictureInPicture = (active: boolean) => {
      this.pictureInPicture = active;
      this.updateMode();
    };
    const listeners: Record<string, () => void> = {
      webkitbeginfullscreen: () => fullscreen(true),
      webkitendfullscreen: () => fullscreen(false),
      enterpictureinpicture: () => pictureInPicture(true),
      leavepictureinpicture: () => pictureInPicture(false),
      webkitpresentationmodechanged: () =>
        pictureInPicture(video.webkitPresentationMode === 'picture-in-picture'),
    };
    for (const [type, listener] of Object.entries(listeners)) {
      video.addEventListener(type, listener);
    }
  }

  /** The index of the captions that are on in the track's list, else -1 */
  get index(): number {
    return this.shown ? this.captions.indexOf(this.shown) : -1;
  }

  /** Follows the current track. Cheap enough to call on every change. */
  sync(): void {
    const track = this.options.track();
    const captions = track?.captions ?? [];
    const sameList = captions === this.captions;
    if (track?.id === this.trackId && sameList) return;

    const key = listKey(captions);
    const unchanged = track?.id === this.trackId && key === this.key;
    const at = this.index;
    this.trackId = track?.id;
    this.captions = captions;
    this.key = key;
    if (unchanged) {
      // The same list again, in new objects.
      if (at >= 0) this.shown = captions[at];
      return;
    }
    this.apply(captions[this.carried()] ?? null);
  }

  /** Turns on the captions at `index`, or turns them off with -1 */
  select(index: number): void {
    this.sync();
    const caption = this.captions[index];
    if (!caption && index !== -1) return;
    this.wanted = caption ?? null;
    this.apply(caption ?? null);
  }

  /** Turns captions off, or back on with the last one used, else the first */
  toggle(): void {
    this.sync();
    if (this.shown) {
      this.select(-1);
      return;
    }
    const last = this.last ? matching(this.captions, this.last) : -1;
    this.select(Math.max(last, 0));
  }

  private carried(): number {
    if (this.wanted === null) return -1;
    if (this.wanted) return matching(this.captions, this.wanted);
    return this.captions.findIndex(c => c.default);
  }

  private apply(caption: AvCaption | null): void {
    const previous = this.shown;
    this.shown = caption;
    if (caption) this.last = caption;
    if (previous?.url === caption?.url) return;

    this.request += 1;
    this.clear();
    this.options.onChange(caption);
    if (caption) void this.fill(caption);
  }

  private async fill(caption: AvCaption): Promise<void> {
    const { request } = this;
    let cues: TimedCue[] = [];
    try {
      cues = await this.read(caption.url);
    } catch {
      // Reported below, as an empty file is.
    }
    if (request !== this.request) return;
    if (!cues.length) {
      this.files.delete(caption.url);
      this.shown = null;
      this.options.onChange(null);
      this.options.onFail();
      return;
    }
    this.addCues(cues);
  }

  /** Loads and parses each file once */
  private read(url: string): Promise<TimedCue[]> {
    let file = this.files.get(url);
    if (!file) {
      file = this.options.load(url).then(parseTimedText);
      this.files.set(url, file);
      file.catch(() => this.files.delete(url));
    }
    return file;
  }

  private addCues(cues: TimedCue[]): void {
    const track = this.ensureTrack();
    for (const { start, end, text } of cues) {
      const cue = new VTTCue(start, end, escapeCue(text));
      this.texts.set(cue, text);
      track.addCue(cue);
    }
  }

  private ensureTrack(): TextTrack {
    if (!this.textTrack) {
      this.textTrack = this.options.video.addTextTrack('subtitles');
      this.textTrack.addEventListener('cuechange', () => this.refresh());
      this.updateMode();
    }
    return this.textTrack;
  }

  private updateMode(): void {
    if (!this.textTrack) return;
    const native = this.videoFullscreen || this.pictureInPicture;
    this.textTrack.mode = native ? 'showing' : 'hidden';
  }

  private clear(): void {
    const cues = this.textTrack?.cues;
    while (cues?.length) this.textTrack!.removeCue(cues[0]);
    this.options.onText('');
  }

  private refresh(): void {
    const active = Array.from(this.textTrack?.activeCues ?? []);
    this.options.onText(
      active.map(cue => this.texts.get(cue) ?? '').join('\n'),
    );
  }
}
