import {
  css,
  html,
  LitElement,
  nothing,
  type CSSResultGroup,
  type ReactiveController,
  type ReactiveControllerHost,
  type TemplateResult,
} from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import { formatDuration } from '@src/utils/format-duration';

import { CLOCK } from './av-controls-base';
import { PREVIEW_STAGE_MARGIN, VIDEO_SEEK_THUMB_WIDTH } from './constants';

/** Where the pointer is along the seek row */
export interface AVSeekPointer {
  /** Pixels from the stage's left edge */
  x: number;
  stageWidth: number;
  /** How far along the track a click here would land, from 0 to 1 */
  fraction: number;
}

/**
 * Where a range input puts its value for a pointer: its thumb stays inside, so
 * the ends are inset by half the thumb.
 */
export function seekPointer(
  clientX: number,
  row: DOMRect,
  stage: DOMRect,
  thumbWidth = VIDEO_SEEK_THUMB_WIDTH,
): AVSeekPointer {
  const along =
    (clientX - row.left - thumbWidth / 2) / (row.width - thumbWidth);
  return {
    x: clientX - stage.left,
    stageWidth: stage.width,
    fraction: Math.min(Math.max(along, 0), 1),
  };
}

/**
 * Follows a mouse over the seek row, and any pointer dragging from it, so the
 * controls can preview that time. Bind its handlers to the row.
 */
export class AVSeekHover implements ReactiveController {
  pointer: AVSeekPointer | null = null;

  private dragging?: AbortController;

  private readonly host: ReactiveControllerHost & HTMLElement;

  /** Whether hovering shows a preview, as well as dragging */
  private readonly hovers: () => boolean;

  constructor(
    host: ReactiveControllerHost & HTMLElement,
    hovers: () => boolean,
  ) {
    this.host = host;
    this.hovers = hovers;
    host.addController(this);
  }

  readonly move = (e: PointerEvent): void => {
    if (this.dragging || e.pointerType !== 'mouse' || !this.hovers()) return;
    this.follow(e, e.currentTarget as HTMLElement);
  };

  readonly leave = (): void => {
    if (!this.dragging) this.set(null);
  };

  readonly down = (e: PointerEvent): void => {
    if (e.button !== 0) return;
    const row = e.currentTarget as HTMLElement;
    this.release();
    this.dragging = new AbortController();
    const { signal } = this.dragging;
    // The drag can leave the row, so it's followed on the window.
    window.addEventListener('pointermove', m => this.follow(m, row), {
      signal,
    });
    for (const type of ['pointerup', 'pointercancel'] as const) {
      window.addEventListener(type, up => this.drop(up, row), { signal });
    }
    this.follow(e, row);
  };

  /** Forgets the pointer and any drag, for a row that's going away */
  reset(): void {
    this.release();
    this.pointer = null;
  }

  hostDisconnected(): void {
    this.reset();
  }

  private drop(e: PointerEvent, row: HTMLElement): void {
    this.release();
    const stays =
      e.pointerType === 'mouse' &&
      this.hovers() &&
      e.composedPath().includes(row);
    if (!stays) this.set(null);
  }

  private release(): void {
    this.dragging?.abort();
    this.dragging = undefined;
  }

  private follow(e: PointerEvent, row: HTMLElement): void {
    this.set(
      seekPointer(
        e.clientX,
        row.getBoundingClientRect(),
        this.host.getBoundingClientRect(),
      ),
    );
  }

  private set(pointer: AVSeekPointer | null): void {
    if (!pointer && !this.pointer) return;
    this.pointer = pointer;
    this.host.requestUpdate();
  }
}

/**
 * The thumbnail and time shown over the seek row of a video. It centers itself
 * on the pointer and stays inside the stage, with its caret on the pointer.
 */
@customElement('ia-av-player-preview')
export class IAAVPlayerPreview extends LitElement {
  @property({ type: Number }) seconds = 0;

  /** The thumbnail for that time. Without one, only the time shows. */
  @property({ type: String }) url?: string;

  /** The pointer, in pixels from the stage's left edge */
  @property({ type: Number }) pointerX = 0;

  @property({ type: Number }) stageWidth = 0;

  @property({ type: Boolean, reflect: true }) compact = false;

  @state() private failedUrl?: string;

  render(): TemplateResult {
    const { url } = this;
    return html`${url && url !== this.failedUrl
        ? html`<img src=${url} alt="" @error=${() => (this.failedUrl = url)} />`
        : nothing}
      <div class="label">${formatDuration(this.seconds, CLOCK)}</div>
      <div class="caret"></div>`;
  }

  updated(): void {
    const width = this.offsetWidth;
    const left = Math.max(
      Math.min(
        this.pointerX - width / 2,
        this.stageWidth - PREVIEW_STAGE_MARGIN - width,
      ),
      PREVIEW_STAGE_MARGIN,
    );
    // Set through CSSOM, which a page's `style-src-attr` policy allows.
    this.style.setProperty('left', `${left}px`);
    this.style.setProperty('--caret-x--', `${this.pointerX - left}px`);
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        position: absolute;
        display: flex;
        flex-direction: column;
        width: max-content;
        pointer-events: none;
      }

      img {
        display: block;
        width: 240px;
        height: 180px;
        object-fit: contain;
        background: #000;
      }

      :host([compact]) img {
        width: 120px;
        height: 90px;
      }

      .label {
        height: 24px;
        padding: 0 8px;
        background: #fff;
        color: #000;
        font-size: 10px;
        line-height: 24px;
        text-align: center;
      }

      .caret {
        position: absolute;
        top: 100%;
        left: var(--caret-x--, 50%);
        border: 5px solid transparent;
        border-top-color: #fff;
        border-bottom: 0;
        transform: translateX(-50%);
      }
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'ia-av-player-preview': IAAVPlayerPreview;
  }
}
