/**
 * Which group each element and service sits in on the demo's nav, by what it
 * is rather than which part of the site it was built for. A group's order
 * here is its order in the nav; the entries inside it are sorted by tag.
 *
 * A new element needs adding here. Until it is, it still shows, at the end
 * under "Other", and the demo's tests fail to say so.
 */
export const ELEMENT_GROUPS: Readonly<Record<string, readonly string[]>> = {
  Actions: ['ia-button', 'ia-book-actions'],
  Inputs: [
    'ia-clearable-text-input',
    'ia-combo-box',
    'ia-dropdown',
    'ia-dropdown-search-bar',
    'ia-expandable-search-bar',
    'ia-histogram-date-range',
    'ia-otp-input',
  ],
  Forms: [
    'ia-donation-edit-donation',
    'ia-donation-form-controller',
    'ia-donation-section',
    'ia-otp-form',
    'ia-userlist-settings',
    'ia-wayback-search-form',
  ],
  Navigation: ['ia-item-navigator', 'ia-item-title-bar', 'ia-topnav'],
  Media: [
    'ia-audio-element',
    'ia-image-viewer',
    'ia-pdf-theater',
    'ia-playback-controls',
    'ia-radio-player',
    'ia-scrubber-bar',
    'ia-transcript-view',
    'ia-waveform-progress',
  ],
  'Feedback & status': [
    'ia-donation-thermometer',
    'ia-feature-feedback',
    'ia-status-indicator',
  ],
  'Layout & content': ['ia-infinite-scroller', 'ia-reviews', 'modal-manager'],
  Utilities: ['ia-icon', 'ia-icon-gallery', 'ia-sr-only-text'],
};

export const SERVICE_GROUPS: Readonly<Record<string, readonly string[]>> = {
  Data: [
    'field-parsers',
    'item-metadata',
    'metadata-service',
    'result-type',
    'search-service',
    'user-service',
    'userlist-service',
  ],
  Utilities: [
    'analytics-manager',
    'fetch-handler',
    'lazy-loader-service',
    'local-cache',
    'promised-singleton',
    'recaptcha-manager',
  ],
};

/** Where anything missing from the group lists ends up. */
export const OTHER_GROUP = 'Other';

export interface NavGroup<T> {
  /** The group's heading, or undefined for a list that isn't split up. */
  name?: string;
  entries: T[];
}

/** One of the nav's top-level sections, split into groups of entries. */
export interface NavTier<T> {
  /** Its heading in the nav, the picker and the home grid. */
  heading: string;
  groups: NavGroup<T>[];
}

/**
 * Splits entries into the groups given, in the groups' order, each sorted by
 * tag, which is what each nav entry leads with. Entries no group lists go last
 * under "Other", and a group with no entries is left out. With no groups,
 * everything is one unnamed group.
 */
export function groupEntries<T extends { tag: string }>(
  entries: readonly T[],
  groups?: Readonly<Record<string, readonly string[]>>,
): NavGroup<T>[] {
  const byTag = (a: T, b: T) => a.tag.localeCompare(b.tag);
  if (!groups) return [{ entries: [...entries].sort(byTag) }];

  const listed = new Set(Object.values(groups).flat());
  const result: NavGroup<T>[] = Object.entries(groups).map(([name, tags]) => ({
    name,
    entries: entries.filter(e => tags.includes(e.tag)).sort(byTag),
  }));
  result.push({
    name: OTHER_GROUP,
    entries: entries.filter(e => !listed.has(e.tag)).sort(byTag),
  });
  return result.filter(group => group.entries.length > 0);
}
