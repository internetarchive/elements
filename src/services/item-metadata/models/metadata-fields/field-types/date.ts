import { DateParser } from '../../../../field-parsers/field-parsers';
import type { MetadataRawValue } from '../metadata-field';
import { MetadataField } from '../metadata-field';

export class DateField extends MetadataField<Date, DateParser> {
  constructor(rawValue: MetadataRawValue) {
    super(DateParser.shared, rawValue);
  }
}
