import type { ReactiveController, ReactiveControllerHost } from 'lit';

import {
  type ImageViewerView,
  parseViews,
  type TileRange,
  type TileRangeChangedDetail,
} from './gallery';
import {
  readViewSettings,
  type ViewSettings,
  writeViewSettings,
} from './view-settings';

/** What the views controller needs from the viewer. */
export type ImageViewerViewsHost = ReactiveControllerHost &
  EventTarget & {
    readonly imageCount: number;
    views?: ImageViewerView[];
    view?: ImageViewerView;
    titleToggle: boolean;
    showTitles: boolean;
    noStoredSettings: boolean;
  };

/**
 * Which view the viewer is in, which it offers, and the tile sizes picked for
 * them. Nothing is read from or written to storage unless views are offered.
 */
export class ImageViewerViews implements ReactiveController {
  private host: ImageViewerViewsHost;

  /** Read once, the first time there's a choice to apply them to. */
  private settings: ViewSettings = {};

  private read = false;

  private viewRestored = false;

  private titlesRestored = false;

  /** Where picking from the grid, or Escape, goes back to. */
  private lastBesidesGrid?: ImageViewerView;

  /** The view the single image was opened from, to close back to. */
  private cameFrom?: ImageViewerView;

  /** The view last seen, to tell when the host changes it. */
  private seen?: ImageViewerView;

  /** The host's own `view`, from before `written` went over it. */
  private asked?: ImageViewerView;

  /** The last view this controller set on the host. */
  private written?: ImageViewerView;

  /** What the size slider can do in the view on screen. */
  range?: TileRange;

  constructor(host: ImageViewerViewsHost) {
    this.host = host;
    host.addController(this);
  }

  /** The views on offer, which takes at least two images. */
  get offered(): ImageViewerView[] {
    if (this.host.imageCount < 2) return [];
    const named = parseViews(this.host.views);
    const views = named.length ? named : parseViews(this.askedView);
    // A grid needs somewhere to open its pick.
    return views.join() === 'grid' ? ['single', 'grid'] : views;
  }

  /** Whether there are thumbnails to move to and from. */
  get fluid(): boolean {
    return this.offered.some(view => view !== 'single');
  }

  /** The view a close button goes back to, when there's one to show. */
  get closeTo(): ImageViewerView | undefined {
    const { active, cameFrom } = this;
    if (active === 'grid' || cameFrom === active) return undefined;
    return cameFrom && this.offered.includes(cameFrom) ? cameFrom : undefined;
  }

  /** Whether the person gets to turn titles on and off. */
  get titlesOffered(): boolean {
    return this.host.titleToggle && this.host.imageCount > 1;
  }

  get active(): ImageViewerView {
    const { offered } = this;
    if (!offered.length) return 'single';
    const { view } = this.host;
    if (view && offered.includes(view)) return view;
    return parseViews(this.host.views)[0] ?? offered[0];
  }

  /** The view the host asked for, whatever has been picked since. */
  private get askedView(): ImageViewerView | undefined {
    return this.host.view === this.written ? this.asked : this.host.view;
  }

  private show(view: ImageViewerView): void {
    this.asked = this.askedView;
    this.written = view;
    this.host.view = view;
  }

  /** The tile size picked for the view on screen, if one has been. */
  get tileSize(): number | undefined {
    return this.active === 'grid'
      ? this.settings.gridTileSize
      : this.settings.filmstripTileSize;
  }

  /** The view to leave the grid for, if there is another one. */
  get besidesGrid(): ImageViewerView | undefined {
    const others: ImageViewerView[] = this.offered.filter(
      view => view !== 'grid',
    );
    const last = this.lastBesidesGrid;
    return last && others.includes(last) ? last : others[0];
  }

  hostUpdate(): void {
    this.restore();
    const { active } = this;
    // Opened from nowhere, if it's the host that changed the view.
    if (active !== this.seen) this.cameFrom = undefined;
    this.seen = active;
    if (active !== 'grid') this.lastBesidesGrid = active;
  }

  /**
   * Takes up each remembered choice the first time it's offered. The views and
   * the titles toggle can be offered at different times.
   */
  private restore(): void {
    const { offered, titlesOffered, host } = this;
    if (host.noStoredSettings || !(offered.length || titlesOffered)) return;
    if (!this.read) {
      this.read = true;
      this.settings = readViewSettings();
    }
    const { view, titles } = this.settings;
    if (!this.titlesRestored && titlesOffered) {
      this.titlesRestored = true;
      if (titles !== undefined) host.showTitles = titles;
    }
    if (!this.viewRestored && offered.length) {
      this.viewRestored = true;
      if (view && offered.includes(view)) this.show(view);
    }
  }

  private remember(change: ViewSettings): void {
    this.settings = { ...this.settings, ...change };
    if (this.host.noStoredSettings) return;
    writeViewSettings(this.settings);
  }

  /** The person picked a view. */
  select(view: ImageViewerView): void {
    const from = this.active;
    if (view === from) return;
    this.noteCameFrom(from, view);
    this.seen = view;
    this.range = undefined;
    this.show(view);
    this.remember({ view });
    this.host.dispatchEvent(
      new CustomEvent('viewChanged', { detail: { view } }),
    );
  }

  /**
   * Leaving the grid, or the filmstrip for the single image, is opening it from
   * there. Going to the grid, or back to where it was opened from, closes it.
   */
  private noteCameFrom(from: ImageViewerView, to: ImageViewerView): void {
    if (to === 'grid' || to === this.cameFrom) this.cameFrom = undefined;
    else if (from === 'grid') this.cameFrom = from;
    else if (to === 'single') this.cameFrom = from;
    else if (this.cameFrom !== 'grid') this.cameFrom = undefined;
  }

  /** The person turned titles on or off. */
  toggleTitles(): void {
    const showTitles = !this.host.showTitles;
    this.host.showTitles = showTitles;
    this.remember({ titles: showTitles });
    this.host.dispatchEvent(
      new CustomEvent('titlesChanged', { detail: { showTitles } }),
    );
  }

  /** The person picked a tile size. */
  setTileSize(size: number): void {
    this.remember(
      this.active === 'grid'
        ? { gridTileSize: size }
        : { filmstripTileSize: size },
    );
    this.host.requestUpdate();
  }

  onTileRange = (e: CustomEvent<TileRangeChangedDetail>): void => {
    this.range = e.detail;
    this.host.requestUpdate();
  };
}
