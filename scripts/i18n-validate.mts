/**
 * The safety gate for translations pulled from archiveorg-i18n.
 *
 * A pulled `<locale>.xlf` is only installed when every translated unit is
 * plain text plus the same placeholders and markup its English source has.
 * Pure functions, no network or filesystem, so the gate can be tested alone.
 */
import { DOMParser, XMLSerializer } from '@xmldom/xmldom';

/** Largest catalog we will parse. The committed es.xlf is well under 1MB. */
export const MAX_BYTES = 2 * 1024 * 1024;

/** xmldom slows down sharply on one tag with thousands of attributes. */
const MAX_ATTRIBUTES_PER_TAG = 30;

export type Unit = {
  id: string;
  /** Source as text, `<x/>` placeholders as NUL-delimited tokens. */
  source: string;
  /** Same encoding, or undefined when the unit has no target yet. */
  target?: string;
};

export type ParseResult =
  | { ok: true; targetLanguage: string; units: Unit[] }
  | { ok: false; error: string };

export type ValidationResult =
  | { ok: true; dropped?: { id: string; reason: string }[] }
  | { ok: false; reason: string; dropUnit?: true };

const ELEMENT = 1;
const TEXT = 3;
const CDATA = 4;

type XmlNode = {
  nodeType: number;
  nodeName: string;
  nodeValue: string | null;
  childNodes: ArrayLike<XmlNode>;
  attributes?: ArrayLike<{ name: string; value: string }>;
  getAttribute?: (name: string) => string;
};

function children(node: XmlNode): XmlNode[] {
  return Array.from(node.childNodes);
}

/**
 * Flattens a `<source>` or `<target>` to a string. Text stays text and an
 * `<x/>` becomes a token naming its id and equiv-text. Anything else throws,
 * which is how a `<script>`, `<a>` or any other element in a target is caught.
 */
function flatten(node: XmlNode): string {
  let out = '';
  for (const child of children(node)) {
    if (child.nodeType === TEXT || child.nodeType === CDATA) {
      out += child.nodeValue ?? '';
    } else if (child.nodeType === ELEMENT && child.nodeName === 'x') {
      if (children(child).length > 0) {
        throw new Error('an <x> placeholder has content');
      }
      const id = child.getAttribute?.('id') ?? '';
      const equiv = child.getAttribute?.('equiv-text') ?? '';
      out += `\u0000x:${id.replace(/[:\u0000]/g, '_')}:${equiv.replace(/\u0000/g, '')}\u0000`;
    } else if (child.nodeType === ELEMENT) {
      throw new Error(`unexpected <${child.nodeName}> element`);
    } else {
      throw new Error(`unexpected node type ${child.nodeType}`);
    }
  }
  return out;
}

function elementChildren(node: XmlNode, name: string): XmlNode[] {
  return children(node).filter(
    (c) => c.nodeType === ELEMENT && c.nodeName === name,
  );
}

/** Parses an XLIFF 1.2 catalog. Never throws. */
export function parseXliff(xml: string): ParseResult {
  if (Buffer.byteLength(xml) > MAX_BYTES) {
    return { ok: false, error: 'file is too large' };
  }
  // The catalog needs no DTD or entities beyond the five predefined ones, and
  // refusing both closes off entity-expansion tricks.
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) {
    return {
      ok: false,
      error: 'DOCTYPE and ENTITY declarations are not allowed',
    };
  }

  // lit-localize reads every <trans-unit> and <target> at any depth, but this
  // gate reads only the direct ones, so these wrappers are refused outright.
  if (/<(group|alt-trans)[\s>/]/i.test(xml)) {
    return { ok: false, error: '<group> and <alt-trans> are not allowed' };
  }
  for (const tag of xml.match(/<[A-Za-z][^<>]*>/g) ?? []) {
    if (tag.split('=').length - 1 > MAX_ATTRIBUTES_PER_TAG) {
      return { ok: false, error: 'a tag has too many attributes' };
    }
  }

  const problems: string[] = [];
  const parser = new DOMParser({
    onError: (_level: string, m: string) => problems.push(m),
  });

  try {
    const doc = parser.parseFromString(xml, 'text/xml') as unknown as {
      documentElement: XmlNode | null;
      getElementsByTagName: (name: string) => { length: number };
    };
    if (problems.length > 0) {
      return { ok: false, error: `XML does not parse: ${problems[0].trim()}` };
    }
    const root = doc.documentElement;
    if (!root || root.nodeName !== 'xliff') {
      return { ok: false, error: 'root element is not <xliff>' };
    }
    if (root.getAttribute?.('version') !== '1.2') {
      return { ok: false, error: 'not XLIFF version 1.2' };
    }
    const files = elementChildren(root, 'file');
    if (files.length !== 1) {
      return { ok: false, error: 'expected exactly one <file>' };
    }
    const file = files[0];
    const targetLanguage = file.getAttribute?.('target-language') ?? '';
    const bodies = elementChildren(file, 'body');
    if (bodies.length !== 1) {
      return { ok: false, error: 'expected exactly one <body>' };
    }

    const units: Unit[] = [];
    const seen = new Set<string>();
    for (const unit of elementChildren(bodies[0], 'trans-unit')) {
      const id = unit.getAttribute?.('id') ?? '';
      if (id === '' || seen.has(id)) {
        return {
          ok: false,
          error: `missing or duplicate trans-unit id "${id}"`,
        };
      }
      seen.add(id);
      const sources = elementChildren(unit, 'source');
      const targets = elementChildren(unit, 'target');
      if (sources.length !== 1 || targets.length > 1) {
        return {
          ok: false,
          error: `unit ${id} needs one <source> and at most one <target>`,
        };
      }
      units.push({
        id,
        source: flatten(sources[0]),
        target: targets.length === 1 ? flatten(targets[0]) : undefined,
      });
    }
    // lit-localize finds units and targets at any depth. Every one of them
    // has to be one this gate looked at.
    const all = (name: string): number => doc.getElementsByTagName(name).length;
    const targetCount = units.filter((u) => u.target !== undefined).length;
    if (all('trans-unit') !== units.length || all('target') !== targetCount) {
      return {
        ok: false,
        error: 'trans-unit or target in an unexpected place',
      };
    }
    return { ok: true, targetLanguage, units };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

const PLACEHOLDER_RE = /\u0000x:[^\u0000]*\u0000/g;

function placeholders(text: string): { id: string; equiv: string }[] {
  return (text.match(PLACEHOLDER_RE) ?? []).map((token) => {
    const body = token.slice(3, -1);
    const colon = body.indexOf(':');
    return { id: body.slice(0, colon), equiv: body.slice(colon + 1) };
  });
}

const TAG_RE = /<\/?[A-Za-z][^<>]*>/g;

function sorted(items: string[] | null): string {
  return JSON.stringify([...(items ?? [])].sort());
}

/**
 * Whether a target keeps exactly the placeholders and literal markup of its
 * source. The runtime builds `html` messages from the translated text, so a
 * tag or attribute that is not in the source must not get through.
 */
export function targetMatchesSource(
  source: string,
  target: string,
): ValidationResult {
  const sourceHolders = placeholders(source);
  const targetHolders = placeholders(target);
  if (
    sorted(sourceHolders.map((p) => p.id)) !==
    sorted(targetHolders.map((p) => p.id))
  ) {
    return { ok: false, reason: 'placeholders differ from the source' };
  }
  // lit-localize fills each `${}` slot by id, so an id carrying another
  // placeholder's equiv-text would move a value into the wrong slot. The
  // equiv-text of each placeholder has to equal the source's byte for byte,
  // since it holds code text and, for markup, is written into the generated
  // html template. Markup that differs fails the locale. Any other difference
  // (changed code inside `${…}`, or a hint) is only that
  // unit's problem: `dropUnit` tells the caller to leave the unit out so it
  // falls back to the source string.
  const equivOf = new Map(sourceHolders.map((p) => [p.id, p.equiv]));
  const sourceEquivs = new Set(sourceHolders.map((p) => p.equiv));
  const markup = /[<>`'"\\]/;
  // What is inside `${…}` is code text, so the skeleton around it is what
  // shows whether markup changed.
  const skeleton = (equiv: string): string =>
    equiv.replace(/\$\{[^}]*\}/g, '${}');
  let changed = false;
  for (const holder of targetHolders) {
    const expected = equivOf.get(holder.id) ?? '';
    if (holder.equiv === expected) continue;
    if (sourceEquivs.has(holder.equiv)) {
      return { ok: false, reason: 'placeholders are swapped' };
    }
    if (
      skeleton(expected) !== skeleton(holder.equiv) &&
      (markup.test(expected) || markup.test(holder.equiv))
    ) {
      return {
        ok: false,
        reason: 'placeholder markup differs from the source',
      };
    }
    changed = true;
  }
  const sourceText = source.replace(PLACEHOLDER_RE, '');
  const targetText = target.replace(PLACEHOLDER_RE, '');
  if (sorted(sourceText.match(TAG_RE)) !== sorted(targetText.match(TAG_RE))) {
    return { ok: false, reason: 'markup differs from the source' };
  }
  const stray = (s: string): number =>
    s.replace(TAG_RE, '').split('<').length - 1;
  if (stray(sourceText) !== stray(targetText)) {
    return { ok: false, reason: 'stray "<" in the translation' };
  }
  if (changed) {
    return {
      ok: false,
      reason: 'placeholder code differs from the source',
      dropUnit: true,
    };
  }
  return { ok: true };
}

/**
 * Checks a pulled catalog against the committed one for the same locale.
 *
 * The committed catalog is the reference for sources, since it matches this
 * build's code. A unit the committed catalog does not have may still be one
 * the build uses, and there is no source to compare it to, so it has to be
 * plain text with no placeholders at all. A unit that is not, or whose
 * placeholders carry different code than the source, is listed in
 * `dropped` and the rest of the catalog still passes, so the caller can strip
 * those units with `dropUnits`. A unit with no target, or an empty one, is
 * untranslated and fine.
 */
export function validateCatalog(
  pulledXml: string,
  committedXml: string,
  locale: string,
  allowedLocales: string[],
): ValidationResult {
  if (!allowedLocales.includes(locale)) {
    return {
      ok: false,
      reason: `${locale} is not in lit-localize.json targetLocales`,
    };
  }
  const pulled = parseXliff(pulledXml);
  if (!pulled.ok) return { ok: false, reason: pulled.error };
  if (pulled.targetLanguage !== locale) {
    return {
      ok: false,
      reason: `target-language is "${pulled.targetLanguage}", expected "${locale}"`,
    };
  }
  const committed = parseXliff(committedXml);
  if (!committed.ok) {
    return {
      ok: false,
      reason: `committed catalog does not parse: ${committed.error}`,
    };
  }

  const sources = new Map(committed.units.map((u) => [u.id, u.source]));
  const dropped: { id: string; reason: string }[] = [];
  for (const unit of pulled.units) {
    const source = sources.get(unit.id);
    if (unit.target === undefined || unit.target.trim() === '') continue;
    if (source === undefined) {
      // The build may know this id even though the committed catalog does
      // not yet. With no source to compare against, a placeholder's equiv-text
      // can't be checked, so the target must be plain text only.
      if (unit.target.includes('\u0000')) {
        dropped.push({ id: unit.id, reason: 'placeholder, no source' });
      } else if (unit.target.includes('<')) {
        dropped.push({ id: unit.id, reason: 'markup, no source' });
      }
      continue;
    }
    const result = targetMatchesSource(source, unit.target);
    if (!result.ok && result.dropUnit) {
      dropped.push({ id: unit.id, reason: result.reason });
      continue;
    }
    if (!result.ok)
      return { ok: false, reason: `unit ${unit.id}: ${result.reason}` };
  }
  return dropped.length > 0 ? { ok: true, dropped } : { ok: true };
}

/**
 * Removes the `<trans-unit>` elements with the given ids from a catalog that
 * already parsed. A dropped unit falls back to the build's own text.
 */
export function dropUnits(xml: string, ids: string[]): string {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  const drop = new Set(ids);
  const units = Array.from(doc.getElementsByTagName('trans-unit'));
  for (const unit of units) {
    if (drop.has(unit.getAttribute('id') ?? '')) {
      unit.parentNode?.removeChild(unit);
    }
  }
  return new XMLSerializer().serializeToString(doc);
}
