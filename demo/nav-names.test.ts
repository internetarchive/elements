import { describe, expect, test } from 'vitest';

import { displayName } from './nav-names';

describe('displayName', () => {
  test('drops the ia- prefix and reads the rest as words', () => {
    expect(displayName('ia-donation-thermometer')).to.equal(
      'Donation thermometer',
    );
    expect(displayName('ia-button')).to.equal('Button');
  });

  test('reads a tag without the ia- prefix the same way', () => {
    expect(displayName('modal-manager')).to.equal('Modal manager');
    expect(displayName('fetch-handler')).to.equal('Fetch handler');
  });

  test('only drops ia- from the start of the tag', () => {
    expect(displayName('media-ia-thing')).to.equal('Media ia thing');
  });

  test('uses the written name where the rule would read badly', () => {
    expect(displayName('ia-otp-input')).to.equal('OTP input');
    expect(displayName('ia-sr-only-text')).to.equal('Screen-reader-only text');
    expect(displayName('ia-donation-edit-donation')).to.equal('Edit donation');
    expect(displayName('recaptcha-manager')).to.equal('reCAPTCHA manager');
  });

  test('falls back to the tag when nothing is left to name', () => {
    expect(displayName('ia-')).to.equal('ia-');
  });
});
