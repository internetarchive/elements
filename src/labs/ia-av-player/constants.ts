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
/** A narrower audio player shows the sleep timer's time with no icon by it. */
export const SLEEP_ICON_FROM = 360;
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
/**
 * Controls at least this wide, in px, have shuffle and repeat buttons. Narrower
 * ones offer them in the settings menu.
 */
export const AUDIO_ORDER_BUTTONS_FROM = 600;
export const VIDEO_ORDER_BUTTONS_FROM = 720;

/** A thumbnail takes over this many seconds before the time in its name. */
export const THUMBNAIL_LEAD_SECONDS = 5;

/** The times the sleep timer offers, in minutes. */
export const DEFAULT_SLEEP_TIMER_MINUTES: readonly number[] = [
  5, 10, 15, 30, 45, 60,
];
/** What a `setSleepTimer` action says instead of a number of minutes. */
export const SLEEP_OFF = 0;
export const SLEEP_END_OF_TRACK = -1;

/** What a choice in the menu's loop section asks for. */
export const LOOP_MARK_START = 0;
export const LOOP_MARK_END = 1;
export const LOOP_CLEAR = 2;
/** The keys that mark a loop's points and clear it. */
export const LOOP_START_KEY = 'a';
export const LOOP_END_KEY = 'b';
export const LOOP_CLEAR_KEY = 'x';
/**
 * With a loop's end this close, in seconds of listening, a timer is set for it.
 * Longer than the gap between a media element's `timeupdate` events.
 */
export const LOOP_TIMER_LOOKAHEAD_SECONDS = 0.5;
/** The shortest wait, in ms, before looking for a loop's end again. */
export const LOOP_TIMER_MIN_MS = 10;
/** The width of the audio seek slider's thumb and of its border, in px. */
export const AUDIO_SEEK_THUMB_WIDTH = 9;
export const AUDIO_SEEK_THUMB_BORDER = 1;
/**
 * The margin a browser gives a range input, in px, which shifts the scrubber's
 * slider along from its box.
 */
export const SEEK_INPUT_MARGIN = 2;

/** How many items have a place to pick up kept. */
export const DEFAULT_RESUME_MAX_ITEMS = 50;
/** How many tracks of one item have a place kept. */
export const DEFAULT_RESUME_MAX_TRACKS = 100;
/** Days a place is kept after it was last saved. */
export const DEFAULT_RESUME_EXPIRE_DAYS = 30;
/** A place this close to either end of a track, in seconds, isn't kept. */
export const DEFAULT_RESUME_NEAR_START_SECONDS = 15;
export const DEFAULT_RESUME_NEAR_END_SECONDS = 15;
/** The least time between saves of a place while playing. */
export const DEFAULT_RESUME_SAVE_SECONDS = 5;
export const DEFAULT_RESUME_STORAGE_KEY = 'ia-av-player-resume';
/** What a choice in the menu's section for places asks for. */
export const RESUME_TURN_OFF = 0;
export const RESUME_TURN_ON = 1;
export const RESUME_CLEAR = 2;
