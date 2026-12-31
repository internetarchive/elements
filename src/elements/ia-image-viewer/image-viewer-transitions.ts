import type { ReactiveController, ReactiveControllerHost } from 'lit';

import { prefersReducedMotion } from '@src/utils/prefers-reduced-motion';
import { type Box, readTiming, type Timing, transformBetween } from './fluid';
import type { IAImageViewerSlide } from './ia-imgview-slide';
import type { IAImageViewerThumbnails } from './ia-imgview-thumbnails';
import type { IAImageViewerViewControls } from './ia-imgview-view-controls';
import type { ImageViewerImage } from './models';

/** What the transitions controller needs from the viewer. */
export type ImageViewerTransitionsHost = ReactiveControllerHost &
  HTMLElement & {
    readonly images: ImageViewerImage[];
    readonly currentIndex: number;
    readonly galleryOpen: boolean;
  };

/** What was on screen before a change. */
type Snapshot = {
  /** Where the picture being followed was, and its shape. */
  picture?: Box;
  ratio?: number;
  tiles: Map<number, DOMRect>;
};

/**
 * Moves things from where they were to where a change puts them: the picture
 * between its thumbnail and the single view, and the thumbnails between one
 * layout and another. A change made mid-move starts from where things are.
 *
 * Only `transform` and `opacity` are animated. With reduced motion nothing
 * moves, and what's new fades in.
 */
export class ImageViewerTransitions implements ReactiveController {
  private host: ImageViewerTransitionsHost;

  /** The picture in the air. */
  private flyer?: HTMLImageElement;

  /** Counts changes, so that one overtaken by another is left alone. */
  private generation = 0;

  constructor(host: ImageViewerTransitionsHost) {
    this.host = host;
    host.addController(this);
  }

  hostDisconnected(): void {
    this.cancel();
  }

  private find<T extends Element>(selector: string): T | null {
    return this.host.shadowRoot?.querySelector<T>(selector) ?? null;
  }

  private get thumbnails(): IAImageViewerThumbnails | null {
    return this.find<IAImageViewerThumbnails>('ia-imgview-thumbnails');
  }

  private get slide(): IAImageViewerSlide | null {
    return this.find<IAImageViewerSlide>('.slide-track ia-imgview-slide');
  }

  /**
   * Makes `change`, then animates what it moved. The picture followed is the
   * current image's, or the one picked from the tile at `picked`. The change is
   * made before this returns, and the returned promise settles once the new
   * layout is in place, without waiting for the movement to end. It's false if
   * another change overtook this one.
   */
  async run(change: () => void, picked?: number): Promise<boolean> {
    const before = this.capture(picked);
    this.cancel();
    change();
    const generation = this.generation;
    await this.host.updateComplete;
    await this.thumbnails?.ready();
    await this.settleControls();
    await this.slide?.updateComplete;
    if (generation !== this.generation) return false;
    this.animate(before);
    return true;
  }

  /**
   * The size slider shows up once the thumbnails have said what sizes there
   * are, and on a narrow screen takes room from them when it does.
   */
  private async settleControls(): Promise<void> {
    if (!this.thumbnails) return;
    await this.host.updateComplete;
    await this.find<IAImageViewerViewControls>('ia-imgview-view-controls')
      ?.updateComplete;
    await this.thumbnails?.ready();
  }

  /** Moves from what was on screen to what's there now. */
  private animate(before: Snapshot): void {
    const stage = this.find<HTMLElement>('.viewer');
    if (!stage) return;
    const timing = readTiming(this.host);
    if (prefersReducedMotion()) return this.fadeIn(timing);
    this.thumbnails?.moveFrom(before.tiles, timing);
    if (!this.fly(stage, before, timing)) this.fadeIn(timing);
  }

  /** Puts the picture where it's headed, without finishing the flight. */
  cancel(): void {
    this.generation++;
    this.flyer?.remove();
    this.flyer = undefined;
    this.find('.viewer')?.removeAttribute('data-flying');
    const thumbnails = this.thumbnails;
    if (thumbnails) thumbnails.flyingIndex = undefined;
  }

  private capture(picked?: number): Snapshot {
    const tiles = this.thumbnails?.tileRects() ?? new Map();
    const index = picked ?? this.host.currentIndex;
    const flying = picked === undefined ? this.flyer : undefined;
    if (flying) {
      const box = flying.getBoundingClientRect();
      return { picture: box, ratio: box.width / box.height, tiles };
    }

    const fromTile = picked !== undefined || this.host.galleryOpen;
    const ratio = fromTile
      ? this.thumbnails?.ratioOf(index)
      : this.slide?.pictureRatio;
    const picture = fromTile
      ? this.thumbnails?.pictureRect(index, ratio)
      : this.slide?.pictureRect(ratio);
    return { picture, ratio, tiles };
  }

  private fadeIn({ fade }: Timing): void {
    const target = this.host.galleryOpen
      ? this.thumbnails
      : this.find<HTMLElement>('.image-area');
    target?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: fade });
  }

  /** Flies the current image's thumbnail to its new spot, if both are known. */
  private fly(
    stage: HTMLElement,
    { picture, ratio }: Snapshot,
    timing: Timing,
  ): boolean {
    const { currentIndex, galleryOpen, images } = this.host;
    const src = images[currentIndex]?.thumbnail;
    const layer = this.find<HTMLElement>('.flight');
    if (!src || !picture || !ratio || !layer) return false;
    const to = galleryOpen
      ? this.thumbnails?.pictureRect(currentIndex, ratio)
      : this.slide?.pictureRect(ratio);
    if (!to) return false;

    const origin = layer.getBoundingClientRect();
    const flyer = document.createElement('img');
    flyer.alt = '';
    flyer.src = src;
    Object.assign(flyer.style, {
      left: `${to.left - origin.left}px`,
      top: `${to.top - origin.top}px`,
      width: `${to.width}px`,
      height: `${to.height}px`,
    });
    layer.append(flyer);
    this.flyer = flyer;

    // Hides the picture's destination, so it isn't on screen twice.
    if (!galleryOpen) stage.setAttribute('data-flying', '');
    const thumbnails = this.thumbnails;
    if (thumbnails && galleryOpen) thumbnails.flyingIndex = currentIndex;
    if (galleryOpen) {
      thumbnails?.animate([{ opacity: 0 }, { opacity: 1 }], timing.duration);
    }

    this.land(flyer, transformBetween(picture, to), timing);
    return true;
  }

  private async land(
    flyer: HTMLImageElement,
    from: string,
    { duration, easing, fade }: Timing,
  ): Promise<void> {
    const flight = flyer.animate([{ transform: from }, { transform: 'none' }], {
      duration,
      easing,
      fill: 'both',
    });
    await flight.finished;
    if (this.flyer !== flyer) return;
    this.find('.viewer')?.removeAttribute('data-flying');
    const thumbnails = this.thumbnails;
    if (thumbnails) thumbnails.flyingIndex = undefined;
    // The sharp picture is underneath, and shows through as this fades.
    await flyer.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: fade,
      fill: 'forwards',
    }).finished;
    if (this.flyer !== flyer) return;
    flyer.remove();
    this.flyer = undefined;
  }
}
