import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

/*
 * `tokenStyles` is published as `@internetarchive/elements/themes/tokens`.
 * These check the package entry, and that the README's list of which aliases
 * a consumer may read still covers every primitive group in tokens.json.
 */

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (path: string) => readFileSync(join(repoRoot, path), 'utf8');
const pkg = JSON.parse(read('package.json'));
const tokens = JSON.parse(read('tokens/tokens.json'));

interface Node {
  $value?: string;
  $extensions?: { ia?: { tier?: string } };
  [key: string]: unknown;
}

/** The paths of the outermost groups marked `tier: "primitive"`. */
function primitiveGroups(node: Node, path: string[] = []): string[] {
  return Object.entries(node).flatMap(([key, child]) => {
    if (key.startsWith('$') || child === null || typeof child !== 'object') {
      return [];
    }
    const group = child as Node;
    if ('$value' in group) return [];
    const here = [...path, key];
    return group.$extensions?.ia?.tier === 'primitive'
      ? [here.join('.')]
      : primitiveGroups(group, here);
  });
}

/** Primitives a consumer may read: the scales. */
const READABLE = [
  'font.line-height',
  'font.size',
  'font.weight',
  'motion.duration',
  'motion.easing',
  'radius',
  'space',
];
/** Primitives that stay internal. */
const INTERNAL = ['color.legacy', 'color.palette', 'z-index.local'];

describe('the published tokens entry', () => {
  it('exports tokenStyles alone from themes', () => {
    const themes = Object.keys(pkg.exports).filter(k =>
      k.startsWith('./themes'),
    );
    expect(themes).toEqual(['./themes/tokens']);
    expect(pkg.exports['./themes/tokens']).toBe('./dist/src/themes/tokens.js');
  });

  it('keeps the unit module it imports through tree-shaking', () => {
    expect(pkg.sideEffects).toContain('./dist/src/themes/unit.js');
  });

  it('sorts every primitive group into readable or internal', () => {
    expect(primitiveGroups(tokens).sort()).toEqual(
      [...READABLE, ...INTERNAL].sort(),
    );
  });

  it('names each internal group in the README', () => {
    const readme = read('README.md');
    for (const group of INTERNAL) {
      expect(readme).toContain(`--ia-${group.replace('.', '-')}-*--`);
    }
  });
});
