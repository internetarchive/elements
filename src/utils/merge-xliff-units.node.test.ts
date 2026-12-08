import { describe, expect, test } from 'vitest';

import { mergeCatalog } from '../../scripts/merge-xliff-units.mjs';

const weblate = (units: string) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<xliff xmlns="urn:oasis:names:tc:xliff:document:1.2" version="1.2">
  <file target-language="es" source-language="en" original="lit-localize-inputs" datatype="plaintext">
    <body>
${units}    </body>
  </file>
</xliff>
`;

const wUnit = (id: string, source: string, target?: string) =>
  `      <trans-unit id="${id}" xml:space="preserve">
        <source>${source}</source>
${target ? `        <target state="translated">${target}</target>\n` : ''}      </trans-unit>
`;

const flat = (units: string) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<xliff version="1.2" xmlns="urn:oasis:names:tc:xliff:document:1.2">
<file target-language="es" source-language="en" original="lit-localize-inputs" datatype="plaintext">
<body>
${units}</body>
</file>
</xliff>
`;

const fUnit = (id: string, source: string, target?: string) =>
  `<trans-unit id="${id}">
  <source>${source}</source>
${target ? `<target>${target}</target>\n` : ''}</trans-unit>
`;

describe('mergeCatalog', () => {
  test('returns the base byte for byte when no unit changed', () => {
    const base = weblate(wUnit('a', 'One', 'Uno') + wUnit('b', 'Two', 'Dos'));
    const next = flat(fUnit('a', 'One', 'Uno') + fUnit('b', 'Two', 'Dos'));
    expect(mergeCatalog(base, next)).toBe(base);
  });

  test('appends a new unit in the base formatting', () => {
    const base = weblate(wUnit('a', 'One', 'Uno'));
    const next = flat(fUnit('a', 'One', 'Uno') + fUnit('c', 'Three'));
    expect(mergeCatalog(base, next)).toBe(
      weblate(wUnit('a', 'One', 'Uno') + wUnit('c', 'Three')),
    );
  });

  test('drops a unit the code no longer has', () => {
    const base = weblate(wUnit('a', 'One', 'Uno') + wUnit('b', 'Two', 'Dos'));
    const next = flat(fUnit('b', 'Two', 'Dos'));
    expect(mergeCatalog(base, next)).toBe(weblate(wUnit('b', 'Two', 'Dos')));
  });

  test('updates a changed source and keeps the translator target', () => {
    const base = weblate(wUnit('a', 'One', 'Uno'));
    const next = flat(fUnit('a', 'One!', 'Uno'));
    expect(mergeCatalog(base, next)).toBe(weblate(wUnit('a', 'One!', 'Uno')));
  });

  test('ignores whitespace-only source differences', () => {
    const base = weblate(wUnit('a', 'One two', 'Uno'));
    const next = flat(fUnit('a', 'One\n  two', 'Uno'));
    expect(mergeCatalog(base, next)).toBe(base);
  });

  test('keeps multi-line targets untouched', () => {
    const target = '\n  <x id="0" equiv-text="${a}"/> Puntos';
    const base = weblate(wUnit('a', 'X', target));
    const next = flat(fUnit('a', 'X', target));
    expect(mergeCatalog(base, next)).toBe(base);
  });

  test('uses the extract as-is when the base has no units', () => {
    const next = flat(fUnit('a', 'One'));
    expect(mergeCatalog('', next)).toBe(next);
  });
});
