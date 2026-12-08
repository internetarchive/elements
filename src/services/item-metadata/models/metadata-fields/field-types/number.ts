import { NumberParser } from '../../../../field-parsers/field-parsers';
import type { MetadataRawValue } from '../metadata-field';
import { MetadataField } from '../metadata-field';

export class NumberField extends MetadataField<number, NumberParser> {
  constructor(rawValue: MetadataRawValue) {
    super(NumberParser.shared, rawValue);
  }
}
