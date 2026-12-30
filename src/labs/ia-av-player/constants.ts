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
/**
 * A wide playlist fills each column with this many tracks, and shows this many
 * columns per page.
 */
export const ROWS_PER_COLUMN = 8;
export const COLUMNS_PER_PAGE = 2;
/** Past this many pages, the dots become a "3 / 63" count. */
export const MAX_PAGE_DOTS = 12;

/** What an external row with no length shows for it. */
export const UNKNOWN_LENGTH = '-:--';

/** How long a context menu item reads "Link copied". */
export const COPIED_MESSAGE_MS = 1200;

/** How long the video controls stay up while playing with no input. */
export const DEFAULT_CONTROLS_HIDE_DELAY_MS = 2000;
/** A video stage narrower than this, in px, gets the compact controls. */
export const COMPACT_VIDEO_BELOW = 480;
/** The stage's shape, width over height, until the video's own is known. */
export const DEFAULT_VIDEO_RATIO = 4 / 3;
/** From this length, in seconds, the compact controls leave out the total. */
export const COMPACT_ELAPSED_ONLY_FROM = 3600;
/**
 * A full video bar on a stage narrower than this, in px, has narrower buttons,
 * so that all of them fit.
 */
export const NARROW_BAR_BELOW = 540;
/**
 * With the end screen's button, the bar's buttons are narrower below this
 * stage width, in px. Below `NARROW_BAR_BELOW` it leaves out the total too.
 */
export const END_SCREEN_NARROW_BAR_BELOW = 590;

/**
 * With the cast button, a full video bar has narrower buttons below the first
 * of these stage widths, in px, leaves out the total below the second, and
 * narrows again below the third. A compact one leaves out the total below the
 * last.
 */
export const CAST_NARROW_BAR_BELOW = 640;
export const CAST_ELAPSED_ONLY_BELOW = 560;
export const CAST_NARROWEST_BAR_BELOW = 540;
export const CAST_COMPACT_ELAPSED_BELOW = 400;

/**
 * An element's seek that lands this close, in seconds, to the last one asked of
 * it is that one.
 */
export const SAME_SEEK_WITHIN = 0.25;

/** The width of the video seek slider's thumb, in px. */
export const VIDEO_SEEK_THUMB_WIDTH = 13;
/** How close the seek preview gets to the stage's edges, in px. */
export const PREVIEW_STAGE_MARGIN = 12;
/**
 * A player at least this wide, in px, shows each transcript line on its own. A
 * narrower one runs them together.
 */
export const TRANSCRIPT_LINE_EACH_FROM = 490;
/** A time this long, in seconds, is written with hours. */
export const SECONDS_PER_HOUR = 3600;
/**
 * Taken off a transcript line's end, in seconds, so a seek to the next line
 * doesn't light both.
 */
export const TRANSCRIPT_LINE_END_TRIM = 0.001;
/** A thumbnail takes over this many seconds before the time in its name. */
export const THUMBNAIL_LEAD_SECONDS = 5;

/**
 * The longest track, in seconds, that an HLS stream is used for. Safari
 * downloads a track from its start to reach a place in it.
 */
export const DEFAULT_HLS_MAX_TRACK_SECONDS = 360;
/** How far a track's own length may be from the playlist's, in seconds */
export const HLS_LENGTH_TOLERANCE_SECONDS = 2;
/** A seek in the stream stops this short of the track's end, in seconds */
export const HLS_END_MARGIN_SECONDS = 0.1;
/** Further than this outside its track, in seconds, the stream has been moved */
export const HLS_STRAY_SECONDS = 1;
/** This close to a track's end, in seconds, a timer watches for it */
export const HLS_WATCH_END_SECONDS = 1;

/**
 * How long after a track starts playing the next one starts loading, in ms. A
 * quick skip downloads nothing.
 */
export const AV_STANDBY_PRELOAD_DELAY_MS = 3000;
