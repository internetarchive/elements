/**
 * Applies the unit-level differences between two XLIFF catalogs to a base catalog.
 *
 * The base is Weblate's copy of a locale file, in Weblate's own formatting. The extracted catalog
 * is what lit-localize wrote on top of it, in lit-localize's flat formatting. Only the units that
 * differ are touched in the base: new units are appended, units whose source changed get the new
 * <source>, and units the code no longer has are removed. Every other unit keeps its bytes, so a
 * sync that changes nothing reproduces the base exactly and Weblate sees no diff to merge.
 */

type Unit = { block: string; source: string };

const UNIT_RE =
  /[ \t]*<trans-unit id="([^"]+)"[^>]*>[\s\S]*?<\/trans-unit>\n?/g;
const SOURCE_RE = /<source>([\s\S]*?)<\/source>/;

function readUnits(xml: string): Map<string, Unit> {
  const units = new Map<string, Unit>();
  for (const match of xml.matchAll(UNIT_RE)) {
    const source = SOURCE_RE.exec(match[0])?.[1] ?? '';
    units.set(match[1], { block: match[0], source });
  }
  return units;
}

/** Compares sources ignoring how the two writers indent or wrap them. */
function normalize(source: string): string {
  return source.replace(/\s+/g, ' ').trim();
}

const NEW_UNIT_INDENT = '      ';

export function mergeCatalog(base: string, extracted: string): string {
  const baseUnits = readUnits(base);
  const nextUnits = readUnits(extracted);
  if (baseUnits.size === 0) return extracted;

  const indent = /^([ \t]*)<trans-unit/m.exec(base)?.[1] ?? NEW_UNIT_INDENT;

  let merged = base.replace(UNIT_RE, (block, id: string) => {
    const next = nextUnits.get(id);
    if (!next) return '';
    const current = baseUnits.get(id) as Unit;
    if (normalize(current.source) === normalize(next.source)) return block;
    return block.replace(SOURCE_RE, () => `<source>${next.source}</source>`);
  });

  const added = [...nextUnits]
    .filter(([id]) => !baseUnits.has(id))
    .map(
      ([id, { source }]) =>
        `${indent}<trans-unit id="${id}" xml:space="preserve">\n` +
        `${indent}  <source>${source}</source>\n` +
        `${indent}</trans-unit>\n`,
    )
    .join('');

  if (added) {
    merged = merged.replace(/([ \t]*<\/body>)/, (close) => `${added}${close}`);
  }
  return merged;
}
