import type {
  FieldParserInterface,
  FieldParserRawValue,
} from '../field-parser-interface';

export class DateParser implements FieldParserInterface<Date> {
  // use a shared static instance for performance instead of
  // instantiating a new instance for every use
  static shared = new DateParser();

  /** @inheritdoc */
  parseValue(rawValue: FieldParserRawValue): Date | undefined {
    // try different date parsing. Compact all-digit timestamps are matched
    // first with a strict regex so their result is deterministic; `Date.parse`
    // behavior on non-ISO strings is implementation-defined across engines.
    return (
      this.parseCompactDate(rawValue) ||
      this.parseJSDate(rawValue) ||
      this.parseBracketDate(rawValue)
    );
  }

  // handles compact all-digit timestamps like `20101106` (YYYYMMDD) and
  // `20101106063500` (YYYYMMDDHHMMSS), used by fields such as `scandate`. The
  // digits are interpreted as local time, matching how the YYYY-MM-DD form is
  // normalized above.
  private parseCompactDate(rawValue: FieldParserRawValue): Date | undefined {
    if (typeof rawValue !== 'string') return undefined;
    const match = rawValue
      .trim()
      .match(/^(\d{4})(\d{2})(\d{2})(?:(\d{2})(\d{2})(\d{2}))?$/);
    if (!match) return undefined;
    const [, year, month, day, hour = '00', minute = '00', second = '00'] =
      match;
    // a `T`-form with no time zone is parsed as local time
    const date = new Date(
      `${year}-${month}-${day}T${hour}:${minute}:${second}`,
    );
    return Number.isNaN(date.getTime()) ? undefined : date;
  }

  // handles "[yyyy]" format
  private parseBracketDate(rawValue: FieldParserRawValue): Date | undefined {
    if (typeof rawValue !== 'string') return undefined;
    const yearMatch = rawValue.match(/\[([0-9]{4})\]/);
    if (!yearMatch || yearMatch.length < 2) {
      return undefined;
    }
    return this.parseJSDate(yearMatch[1]);
  }

  private parseJSDate(rawValue: FieldParserRawValue): Date | undefined {
    if (typeof rawValue !== 'string') return undefined;
    let parsedValue = rawValue;

    // fix for Safari not supporting `yyyy-mm-dd HH:MM:SS` format, insert a `T` into the space
    if (
      parsedValue.match(
        /^[0-9]{4}-[0-9]{2}-[0-9]{2}\s{1}[0-9]{2}:[0-9]{2}:[0-9]{2}$/,
      )
    ) {
      parsedValue = parsedValue.replace(' ', 'T');
    }

    const parsed = Date.parse(parsedValue);
    if (Number.isNaN(parsed)) {
      return undefined;
    }
    let date = new Date(parsedValue);
    // The `Date(string)` constructor parses some strings as UTC and some in the local timezone.
    // This attempts to detect cases that get parsed as UTC but should be parsed as local.
    // Note that this does _not_ include cases with an explicit time zone specified, which
    // should generally be parsed as-is and not converted to local time.
    const isUTCTimeZoneInferred =
      parsedValue.match(/^[0-9]{4}$/) || // just the year, ie `2020`
      parsedValue.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/); // YYYY-MM-DD format
    if (isUTCTimeZoneInferred) {
      date = new Date(date.getTime() + date.getTimezoneOffset() * 1000 * 60);
    }
    return date;
  }
}
