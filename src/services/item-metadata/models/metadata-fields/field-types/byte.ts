import type { Byte } from '../../../../field-parsers/field-parsers';
import { ByteParser } from '../../../../field-parsers/field-parsers';
import type { MetadataRawValue } from '../metadata-field';
import { MetadataField } from '../metadata-field';

/**
 * ByteField is a unit-specific number field that
 * returns a value in bytes
 *
 * @export
 * @class ByteField
 * @extends {MetadataField<Byte, ByteParser>}
 */
export class ByteField extends MetadataField<Byte, ByteParser> {
  constructor(rawValue: MetadataRawValue) {
    super(ByteParser.shared, rawValue);
  }
}
