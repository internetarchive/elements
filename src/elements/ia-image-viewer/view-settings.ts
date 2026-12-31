import { type ImageViewerView, parseViews } from './gallery';

/** Where the viewer remembers its view and tile sizes. */
export const VIEW_SETTINGS_KEY = 'ia-image-viewer-settings';

/** Plain preferences, with nothing about what was being looked at. */
export type ViewSettings = {
  view?: ImageViewerView;
  gridTileSize?: number;
  filmstripTileSize?: number;
  titles?: boolean;
};

const size = (value: unknown): number | undefined =>
  typeof value === 'number' && value > 0 && Number.isFinite(value)
    ? value
    : undefined;

/** The remembered settings, or none when storage is blocked or unreadable. */
export function readViewSettings(): ViewSettings {
  try {
    const stored = JSON.parse(
      window.localStorage.getItem(VIEW_SETTINGS_KEY) ?? '{}',
    ) as Record<string, unknown>;
    return {
      view: parseViews(String(stored['view']))[0],
      gridTileSize: size(stored['gridTileSize']),
      filmstripTileSize: size(stored['filmstripTileSize']),
      titles:
        typeof stored['titles'] === 'boolean' ? stored['titles'] : undefined,
    };
  } catch {
    return {};
  }
}

export function writeViewSettings(settings: ViewSettings): void {
  try {
    window.localStorage.setItem(VIEW_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Not remembering is fine.
  }
}
