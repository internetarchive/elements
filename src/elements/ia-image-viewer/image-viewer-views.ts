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
    noStoredSettings: boolean;
  };

/**
 * Which view the viewer is in, which it offers, and the tile sizes picked for
 * them. Nothing is read from or written to storage unless views are offered.
 */
export class ImageViewerViews implements ReactiveController {
  private host: ImageViewerViewsHost;

  private settings: ViewSettings = {};

  private restored = false;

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

  /** Takes up the remembered settings, the first time there are views. */
  private restore(): void {
    const { offered } = this;
    if (this.restored || this.host.noStoredSettings || !offered.length) return;
    this.restored = true;
    this.settings = readViewSettings();
    const { view } = this.settings;
    if (view && offered.includes(view)) this.show(view);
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
