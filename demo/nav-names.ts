/**
 * Names the demo shows people in place of raw tag names. Most come straight
 * from the tag; this is only for the ones the rule gets wrong, like acronyms
 * or a tag that repeats its own prefix.
 */
const NAME_OVERRIDES: Record<string, string> = {
  'ia-donation-edit-donation': 'Edit donation',
  'ia-otp-form': 'OTP form',
  'ia-otp-input': 'OTP input',
  'ia-pdf-theater': 'PDF theater',
  'ia-sr-only-text': 'Screen-reader-only text',
  'ia-topnav': 'Top nav',
  'ia-userlist-settings': 'User list settings',
  'recaptcha-manager': 'reCAPTCHA manager',
  'userlist-service': 'User list service',
};

/**
 * A readable name for a tag: `ia-donation-thermometer` becomes
 * "Donation thermometer". The `ia-` prefix is dropped since every element
 * has it, so it tells the entries apart no better than leaving it off.
 */
export function displayName(tag: string): string {
  const override = NAME_OVERRIDES[tag];
  if (override) return override;
  const name = tag.replace(/^ia-/, '').replaceAll('-', ' ');
  return name.charAt(0).toUpperCase() + name.slice(1);
}
