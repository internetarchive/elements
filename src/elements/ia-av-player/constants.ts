/** Defaults for the player's configurable properties. */
export const DEFAULT_VOLUME = 0.9;
/** The volume set when unmuting a player whose volume is 0. */
export const DEFAULT_UNMUTE_VOLUME = 0.5;
export const DEFAULT_BACK_SECONDS = 10;
/** How far the Left and Right keys move. */
export const DEFAULT_SEEK_STEP = 5;
/** How far the Up and Down keys move the volume. */
export const DEFAULT_VOLUME_STEP = 0.1;
export const DEFAULT_PLAYBACK_RATES: readonly number[] = [
  0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 3,
];

/** How long after the last scrub movement to seek, if no release arrives. */
export const SCRUB_SETTLE_MS = 200;

/** Player widths, in px, that the layout changes at. */
export const HIDE_TOTAL_BELOW = 545;
export const HIDE_TIME_BELOW = 490;
export const TWO_COLUMN_FROM = 725;
/** The most tracks a wide playlist shows in a single column. */
export const SINGLE_COLUMN_MAX_TRACKS = 8;
