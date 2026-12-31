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
    if (view === this.active) return;
    this.range = undefined;
    this.show(view);
    this.remember({ view });
    this.host.dispatchEvent(
      new CustomEvent('viewChanged', { detail: { view } }),
    );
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
