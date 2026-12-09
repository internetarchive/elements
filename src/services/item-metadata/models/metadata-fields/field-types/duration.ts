import type { Duration } from '../../../../field-parsers/field-parsers';
import { DurationParser } from '../../../../field-parsers/field-parsers';
import type { MetadataRawValue } from '../metadata-field';
import { MetadataField } from '../metadata-field';

/**
 * The DurationField parses different duration formats
 * and returns a `Duration`, which is a number in seconds
 * with decimals.
 *
 * @export
 * @class DurationField
 * @extends {MetadataField<Duration, DurationParser>}
 */
export class DurationField extends MetadataField<Duration, DurationParser> {
  constructor(rawValue: MetadataRawValue) {
    super(DurationParser.shared, rawValue);
  }
}
