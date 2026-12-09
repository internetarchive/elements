import { StringParser } from '../../../../field-parsers/field-parsers';
import type { MetadataRawValue } from '../metadata-field';
import { MetadataField } from '../metadata-field';

export class StringField extends MetadataField<string, StringParser> {
  constructor(rawValue: MetadataRawValue) {
    super(StringParser.shared, rawValue);
  }
}
