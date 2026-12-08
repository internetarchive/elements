import { describe, expect, test } from 'vitest';

import {
  dropUnits,
  parseXliff,
  targetMatchesSource,
  validateCatalog,
} from '../../scripts/i18n-validate.mjs';

const X = '<x id="0" equiv-text="${this.count}"/>';

function catalog(units: string, lang = 'es'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<xliff version="1.2" xmlns="urn:oasis:names:tc:xliff:document:1.2">
<file target-language="${lang}" source-language="en" original="lit-localize-inputs" datatype="plaintext">
<body>
${units}
</body>
</file>
</xliff>`;
}

function unit(id: string, source: string, target?: string): string {
  const t = target === undefined ? '' : `<target>${target}</target>`;
  return `<trans-unit id="${id}"><source>${source}</source>${t}</trans-unit>`;
}

const committed = catalog(
  [
    unit('a', 'View'),
    unit('b', `${X} Views`),
    unit('c', 'Read &lt;b&gt;more&lt;/b&gt;'),
  ].join('\n'),
);

function check(units: string, lang = 'es') {
  return validateCatalog(catalog(units, lang), committed, 'es', ['es']);
}

describe('validateCatalog', () => {
  test('lists markup in a unit the committed catalog does not have for dropping', () => {
    const result = check(
      unit('zzz', 'Hi', '&lt;img src=x onerror=alert(1)&gt;'),
    );
    expect(result.ok && result.dropped).toEqual([
      { id: 'zzz', reason: 'markup, no source' },
    ]);
  });

  test('accepts plain text in a unit the committed catalog does not have', () => {
    expect(check(unit('zzz', 'Hi', 'Hola'))).toEqual({ ok: true });
  });

  test('lists a placeholder unit with no source for dropping', () => {
    const result = check(unit('zzz', `Hi ${X}`, `Hola ${X}`));
    expect(result).toEqual({
      ok: true,
      dropped: [{ id: 'zzz', reason: 'placeholder, no source' }],
    });
  });

  test('lists markup hidden in a placeholder of a unit with no source', () => {
    const evil = '<x id="0" equiv-text="&lt;img src=x onerror=alert(1)&gt;"/>';
    const quoted = '<x id="0" equiv-text="&quot; onclick=&quot;alert(1)"/>';
    for (const holder of [evil, quoted]) {
      const result = check(unit('zzz', 'Hi', `Hola ${holder}`));
      expect(result.ok && result.dropped?.map((d) => d.id)).toEqual(['zzz']);
    }
  });

  test('dropUnits removes only the listed units and the rest still pass', () => {
    const xml = catalog(
      [
        unit('a', 'View', 'Vista'),
        unit('zzz', 'Hi', `Hola ${X}`),
        unit('b', `${X} Views`, `${X} Vistas`),
      ].join('\n'),
    );
    const stripped = dropUnits(xml, ['zzz']);
    expect(stripped).not.toContain('zzz');
    expect(stripped).not.toContain('Hola');
    expect(validateCatalog(stripped, committed, 'es', ['es'])).toEqual({
      ok: true,
    });
    const parsed = parseXliff(stripped);
    expect(parsed.ok && parsed.units.map((u) => u.id)).toEqual(['a', 'b']);
  });

  test('accepts translations that keep placeholders and markup', () => {
    const result = check(
      [
        unit('a', 'View', 'Vista'),
        unit('b', `${X} Views`, `${X} Vistas`),
        unit(
          'c',
          'Read &lt;b&gt;more&lt;/b&gt;',
          'Leer &lt;b&gt;más&lt;/b&gt;',
        ),
      ].join('\n'),
    );
    expect(result).toEqual({ ok: true });
  });

  test('treats a missing or empty target as untranslated', () => {
    expect(check([unit('a', 'View'), unit('b', 'x', '  ')].join('\n'))).toEqual(
      {
        ok: true,
      },
    );
  });

  test('ignores units the build does not know', () => {
    expect(check(unit('zzz', 'Gone', 'Adiós'))).toEqual({ ok: true });
  });

  test('rejects an element in a target even for a unit the build does not know', () => {
    expect(check(unit('zzz', 'Gone', '<script>alert(1)</script>')).ok).toBe(
      false,
    );
  });

  test('rejects a target with extra markup', () => {
    const result = check(
      unit('a', 'View', 'Vista<img src="x" onerror="alert(1)"/>'),
    );
    expect(result.ok).toBe(false);
  });

  test('rejects a target with escaped extra markup', () => {
    const result = check(
      unit('a', 'View', 'Vista &lt;script&gt;alert(1)&lt;/script&gt;'),
    );
    expect(result).toEqual({
      ok: false,
      reason: 'unit a: markup differs from the source',
    });
  });

  test('rejects a changed attribute on allowed markup', () => {
    const result = check(
      unit(
        'c',
        'Read &lt;b&gt;more&lt;/b&gt;',
        'Leer &lt;b onclick="x()"&gt;más&lt;/b&gt;',
      ),
    );
    expect(result.ok).toBe(false);
  });

  test('rejects a missing placeholder', () => {
    expect(check(unit('b', `${X} Views`, 'Vistas'))).toEqual({
      ok: false,
      reason: 'unit b: placeholders differ from the source',
    });
  });

  test('rejects a duplicated placeholder', () => {
    expect(check(unit('b', `${X} Views`, `${X} ${X} Vistas`)).ok).toBe(false);
  });

  test('rejects a placeholder with a different id', () => {
    const other = '<x id="1" equiv-text="${this.count}"/>';
    expect(check(unit('b', `${X} Views`, `${other} Vistas`)).ok).toBe(false);
  });

  test('accepts a placeholder with identical equiv-text', () => {
    expect(check(unit('b', `${X} Views`, `${X} Vistas`))).toEqual({
      ok: true,
    });
  });

  test('drops only the unit whose placeholder code changed', () => {
    const changed = '<x id="0" equiv-text="${this.other}"/>';
    expect(
      check(
        [
          unit('b', `${X} Views`, `${changed} Vistas`),
          unit('a', 'View', 'Vista'),
        ].join('\n'),
      ),
    ).toEqual({
      ok: true,
      dropped: [
        { id: 'b', reason: 'placeholder code differs from the source' },
      ],
    });
  });

  test('drops a unit whose placeholder code gains a call', () => {
    const changed = '<x id="0" equiv-text="${alert(1)}"/>';
    const result = check(unit('b', `${X} Views`, `${changed} Vistas`));
    expect(result.ok && result.dropped?.map((d) => d.id)).toEqual(['b']);
  });

  test('rejects a stray "<"', () => {
    expect(check(unit('a', 'View', 'Vista &lt; nada')).ok).toBe(false);
  });

  test('rejects a file that is not well-formed XML', () => {
    const broken = catalog(unit('a', 'View', 'Vista')).replace('</body>', '');
    const result = validateCatalog(broken, committed, 'es', ['es']);
    expect(result.ok).toBe(false);
  });

  test('rejects a DOCTYPE with entities', () => {
    const xml = `<?xml version="1.0"?><!DOCTYPE x [<!ENTITY a "aaaa">]>${catalog(unit('a', 'View', '&a;'))}`;
    expect(validateCatalog(xml, committed, 'es', ['es']).ok).toBe(false);
  });

  test('rejects a locale outside targetLocales', () => {
    expect(validateCatalog(catalog('', 'fr'), committed, 'fr', ['es']).ok).toBe(
      false,
    );
  });

  test('rejects a target-language that does not match the locale', () => {
    expect(check(unit('a', 'View', 'Vista'), 'fr').ok).toBe(false);
  });

  test('rejects a duplicate unit id', () => {
    expect(
      check([unit('a', 'View', 'x'), unit('a', 'View', 'y')].join('\n')).ok,
    ).toBe(false);
  });
});

describe('placeholder swaps and parser guards', () => {
  const a = '<x id="0" equiv-text="&lt;a href=&quot;${url}&quot;&gt;"/>';
  const b = '<x id="1" equiv-text="${name}&lt;/a&gt;"/>';
  const swapCommitted = catalog(unit('s', `Visit ${a}site of ${b} now`));
  const run = (xml: string) =>
    validateCatalog(xml, swapCommitted, 'es', ['es']);

  test('accepts the placeholders in their own slots', () => {
    expect(run(catalog(unit('s', 'x', `Visitar ${a}sitio de ${b}`)))).toEqual({
      ok: true,
    });
  });

  test('rejects placeholders whose ids are swapped', () => {
    const swappedA = a.replace('id="0"', 'id="1"');
    const swappedB = b.replace('id="1"', 'id="0"');
    const result = run(
      catalog(unit('s', 'x', `Visitar ${swappedA}sitio ${swappedB}`)),
    );
    expect(result).toEqual({
      ok: false,
      reason: 'unit s: placeholders are swapped',
    });
  });

  test('rejects changed markup in a placeholder', () => {
    const evil =
      '<x id="0" equiv-text="&lt;a href=&quot;javascript:alert(1)&quot;&gt;"/>';
    const result = run(catalog(unit('s', 'x', `Visitar ${evil}sitio de ${b}`)));
    expect(result).toEqual({
      ok: false,
      reason: 'unit s: placeholder markup differs from the source',
    });
  });

  test('drops, rather than fails, changed code inside a markup placeholder', () => {
    const changed =
      '<x id="0" equiv-text="&lt;a href=&quot;${other}&quot;&gt;"/>';
    const result = run(
      catalog(unit('s', 'x', `Visitar ${changed}sitio de ${b}`)),
    );
    expect(result.ok && result.dropped?.map((d) => d.id)).toEqual(['s']);
  });

  test('fails the locale when a changed-code unit also changes markup', () => {
    const changed =
      '<x id="0" equiv-text="&lt;a href=&quot;${other}&quot;&gt;"/>';
    const evil = '<x id="1" equiv-text="${name}&lt;/a&gt;&lt;img&gt;"/>';
    const result = run(
      catalog(unit('s', 'x', `Visitar ${changed}sitio de ${evil}`)),
    );
    expect(result.ok).toBe(false);
  });

  test('fails the locale when a changed-code unit has a stray "<"', () => {
    const changed = '<x id="0" equiv-text="${this.other}"/>';
    const stray = check(unit('b', `${X} Views`, `${changed} Vistas &lt; x`));
    expect(stray.ok).toBe(false);
  });

  test('rejects a hint that adds quoting to an expression placeholder', () => {
    const hint = '<x id="0" equiv-text="${x}`+alert(1)+`"/>';
    expect(check(unit('b', `${X} Views`, `${hint} Vistas`)).ok).toBe(false);
  });

  test('rejects a unit wrapped in <group>', () => {
    const xml = catalog(`<group>${unit('s', 'x', 'y')}</group>`);
    expect(run(xml).ok).toBe(false);
  });

  test('rejects a <target> nested inside a <note>', () => {
    const xml = catalog(
      `<trans-unit id="s"><source>x</source><note><target>y</target></note></trans-unit>`,
    );
    expect(run(xml).ok).toBe(false);
  });

  test('rejects an <alt-trans> element', () => {
    const xml = catalog(
      `<trans-unit id="s"><source>x</source><alt-trans><target>y</target></alt-trans></trans-unit>`,
    );
    expect(run(xml).ok).toBe(false);
  });

  test('rejects a tag with thousands of attributes before parsing it', () => {
    const attrs = Array.from({ length: 5000 }, (_, i) => `a${i}="1"`).join(' ');
    const xml = catalog(
      `<trans-unit id="s" ${attrs}><source>x</source></trans-unit>`,
    );
    expect(run(xml)).toEqual({
      ok: false,
      reason: expect.stringContaining('too many attributes'),
    });
  });
});

describe('parseXliff', () => {
  test('reads sources and targets', () => {
    const parsed = parseXliff(catalog(unit('a', 'View', 'Vista')));
    expect(parsed).toMatchObject({
      ok: true,
      targetLanguage: 'es',
      units: [{ id: 'a', source: 'View', target: 'Vista' }],
    });
  });

  test('rejects a file over the size limit', () => {
    expect(parseXliff('x'.repeat(3 * 1024 * 1024)).ok).toBe(false);
  });
});

describe('targetMatchesSource', () => {
  test('accepts plain text', () => {
    expect(targetMatchesSource('Hello', 'Hola')).toEqual({ ok: true });
  });
});
