/**
 * How the demo's nav orders its entries: in their groups, or as one A–Z list
 * per section. The nav, the all-elements page and the phone arrows all follow
 * it, so the scroll spy and stepping stay in step with what the nav shows.
 */
export type NavSort = 'category' | 'alpha';

export const DEFAULT_NAV_SORT: NavSort = 'category';

/** Where the choice is remembered. Only a non-default choice is stored. */
export const NAV_SORT_KEY = 'ia-elements-demo-nav-sort';

/** The remembered sort, or the default when there's none or storage is blocked. */
export function readNavSort(): NavSort {
  try {
    return window.localStorage.getItem(NAV_SORT_KEY) === 'alpha'
      ? 'alpha'
      : DEFAULT_NAV_SORT;
  } catch {
    // Storage can be blocked, and the demo works without it.
    return DEFAULT_NAV_SORT;
  }
}

/** Remembers the sort, or forgets it when it's the default. */
export function writeNavSort(sort: NavSort) {
  try {
    if (sort === DEFAULT_NAV_SORT) {
      window.localStorage.removeItem(NAV_SORT_KEY);
    } else {
      window.localStorage.setItem(NAV_SORT_KEY, sort);
    }
  } catch {
    // Not remembering is fine.
  }
}
