import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';

/*
 * Runs scripts/build-tokens.mts on a copy of tokens/tokens.json with one token
 * added, and checks that each of the script's checks fails the build.
 */

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const script = join(repoRoot, 'scripts', 'build-tokens.mts');
const realTokens = readFileSync(
  join(repoRoot, 'tokens', 'tokens.json'),
  'utf8',
);

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0))
    rmSync(dir, { recursive: true, force: true });
});

/** Builds the real tokens, after `edit` changes a parsed copy of them. */
function build(
  edit: (tokens: Record<string, Record<string, unknown>>) => void = () => {},
) {
  const dir = mkdtempSync(join(tmpdir(), 'build-tokens-'));
  dirs.push(dir);
  const tokens = JSON.parse(realTokens);
  edit(tokens);
  const source = join(dir, 'tokens.json');
  writeFileSync(source, JSON.stringify(tokens));
  const out = join(dir, 'out');
  const run = spawnSync(process.execPath, [script, source, out], {
    encoding: 'utf8',
  });
  return { status: run.status, stderr: run.stderr, out };
}

describe('build-tokens', () => {
  it('builds the real tokens, scaling px in a scale group', () => {
    const { status, stderr, out } = build();
    expect(stderr).toBe('');
    expect(status).toBe(0);
    const module = readFileSync(join(out, 'tokens.ts'), 'utf8');
    expect(module).toContain('--ia-space-2--: calc(10 * var(--ia-unit, 1px));');
    expect(readFileSync(join(out, 'tokens.css'), 'utf8')).not.toBe('');
  });

  it("reads a semantic token's public name, then its legacy hook", () => {
    const module = readFileSync(join(build().out, 'tokens.ts'), 'utf8');
    expect(module).toContain(
      '--ia-color-text-link--: var(--ia-color-text-link, var(--ia-theme-link-color, var(--ia-color-palette-blue-600--)));',
    );
    expect(module).toContain(
      '--ia-color-border-focus--: var(--ia-color-border-focus, var(--ia-color-palette-blue-600--));',
    );
  });

  it('gives a primitive no public name', () => {
    const module = readFileSync(join(build().out, 'tokens.ts'), 'utf8');
    expect(module).toContain('--ia-color-palette-blue-600--: #3a4fd6;');
    expect(module).not.toMatch(/var\(--ia-color-palette(-[a-z0-9]+)+[,)]/);
    expect(module).toContain('--ia-radius-default--: 4px;');
  });

  it("lets a subgroup or token opt out of its group's primitive tier", () => {
    const module = readFileSync(join(build().out, 'tokens.ts'), 'utf8');
    expect(module).toContain(
      '--ia-space-page-block--: var(--ia-space-page-block, var(--ia-space-16--));',
    );
    expect(module).toContain(
      '--ia-motion-easing-state--: var(--ia-motion-easing-state, var(--ia-motion-easing-standard--));',
    );
  });

  it('fails on a legacy hook that is not an --ia-theme-* name', () => {
    const { status, stderr } = build(t => {
      t.color['hooked'] = {
        $value: '#000000',
        $extensions: { ia: { legacy: '--link-color' } },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      'color.hooked: legacy "--link-color" is not an --ia-theme-* name',
    );
  });

  it('fails on a legacy hook shared by two tokens', () => {
    const { status, stderr } = build(t => {
      t.color['hooked'] = {
        $value: '#000000',
        $extensions: { ia: { legacy: '--ia-theme-link-color' } },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      '--ia-theme-link-color is the legacy hook of more than one token',
    );
  });

  it('fails on a legacy hook on a primitive', () => {
    const { status, stderr } = build(t => {
      (t.color.palette as Record<string, unknown>)['hooked'] = {
        $value: '#000000',
        $extensions: { ia: { legacy: '--ia-theme-hooked' } },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      "color.palette.hooked is a primitive, so it can't take a legacy hook",
    );
  });

  it('fails on an unknown tier', () => {
    const { status, stderr } = build(t => {
      t.color['odd'] = {
        $value: '#000000',
        $extensions: { ia: { tier: 'base' } },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain('color.odd: tier is "primitive" or "semantic"');
  });

  it('fails on tokens that reference each other', () => {
    const { status, stderr } = build(t => {
      t.color['loop-a'] = { $value: '{color.loop-b}' };
      t.color['loop-b'] = { $value: '{color.loop-c}' };
      t.color['loop-c'] = { $value: '{color.loop-a}' };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      'color.loop-a -> color.loop-b -> color.loop-c -> color.loop-a is a cycle of references',
    );
  });

  it('fails on a token that references itself', () => {
    const { status, stderr } = build(t => {
      t.color['loop'] = { $value: '{color.loop}' };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      'color.loop -> color.loop is a cycle of references',
    );
  });

  it('fails on a reference that names its own token another way', () => {
    const { status, stderr } = build(t => {
      t.color['loop'] = { one: { $value: '{color.loop-one}' } };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      'color.loop.one -> color.loop.one is a cycle of references',
    );
  });

  it('fails on a scale flag on a single token', () => {
    const { status, stderr } = build(t => {
      t.color['sized'] = {
        $value: '#000000',
        $extensions: { ia: { scale: false } },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      'color.sized is a token; the scale flag goes on its group',
    );
  });

  it('fails on a misspelled extension key', () => {
    const { status, stderr } = build(t => {
      t.color['hooked'] = {
        $value: '#000000',
        $extensions: { ia: { legacey: '--ia-theme-hooked' } },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      'color.hooked: "legacey" is not an $extensions.ia key',
    );
  });

  it('fails on a scale flag that is not a boolean', () => {
    const { status, stderr } = build(t => {
      t.color['sized'] = {
        $extensions: { ia: { scale: 'false' } },
        one: { $value: '4px' },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain('color.sized: scale is true or false');
  });

  it('fails on an unknown tier on a group', () => {
    const { status, stderr } = build(t => {
      t.color['odd'] = {
        $extensions: { ia: { tier: 'primative' } },
        one: { $value: '#000000' },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain('color.odd: tier is "primitive" or "semantic"');
  });

  it('fails on a legacy hook on a group', () => {
    const { status, stderr } = build(t => {
      t.color['odd'] = {
        $extensions: { ia: { legacy: '--ia-theme-odd' } },
        one: { $value: '#000000' },
      };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      "color.odd is a group, so it can't take a legacy hook",
    );
  });

  it('fails on a px length that is not a single value in a scale group', () => {
    const { status, stderr } = build(t => {
      t.space['inset-x'] = { $value: '0 30px' };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      "space.inset-x is not a single px length, so it can't scale",
    );
  });

  it('keeps a compound px value in a fixed group', () => {
    const { status, out } = build(t => {
      t.radius['top'] = { $value: '4px 4px 0 0' };
    });
    expect(status).toBe(0);
    expect(readFileSync(join(out, 'tokens.ts'), 'utf8')).toContain(
      '--ia-radius-top--: 4px 4px 0 0;',
    );
  });

  it('fails on a length outside any group with a scale flag', () => {
    const { status, stderr } = build(t => {
      t.loose = { gap: { $value: '12px' } };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain(
      'loose.gap is a length outside any group with a scale flag',
    );
  });

  it('fails on a rem length', () => {
    const { status, stderr } = build(t => {
      t.space['big'] = { $value: '2rem' };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain('space.big is in rem or em; lengths are px');
  });

  it('fails on a key that is not kebab-case', () => {
    const { status, stderr } = build(t => {
      t.space['bigGap'] = { $value: '40px' };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain('"bigGap" is not a kebab-case key');
  });

  it('fails on a value that could break out of the css template', () => {
    const { status, stderr } = build(t => {
      t.color['bad'] = { $value: 'red`' };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain('color.bad contains a backtick');
  });

  it('fails on an unknown reference', () => {
    const { status, stderr } = build(t => {
      t.color['alias'] = { $value: '{color.nope}' };
    });
    expect(status).not.toBe(0);
    expect(stderr).toContain('unknown reference {color.nope}');
  });
});
