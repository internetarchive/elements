/**
 * Pulls translations from archiveorg-i18n into the build.
 *
 *   node scripts/pull-translations.mts [REF] [--strict] [--manifest FILE] [--skip-build]
 *
 * REF is a branch, tag or commit SHA (default `main`). It is resolved to one
 * SHA, and each `elements/<locale>.xlf` there is installed over
 * `xliff/<locale>.xlf` only if it passes the gate in
 * `i18n-validate.mts`. A locale that fails keeps its committed file. When
 * anything was installed, `pnpm run strings:build` regenerates
 * `src/locales`. If that fails, the committed files go back and it runs
 * again.
 *
 * Failing closed: a fetch failure leaves the committed files alone and exits 0
 * (exit 1 with --strict). The manifest records the ref, the SHA and what
 * happened to each locale.
 *
 * `I18N_REPO` overrides the repository URL, for a local clone in tests.
 */
import { execFileSync } from 'node:child_process';
import {
  lstatSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Node needs the .mts extension here, which tsc only accepts with allowImportingTsExtensions.
// @ts-expect-error TS5097
import { dropUnits, validateCatalog } from './i18n-validate.mts';

const DEFAULT_REPO = 'https://github.com/internetarchive/archiveorg-i18n';
const PROJECT_DIR = 'elements';
const REF_RE = /^[A-Za-z0-9][A-Za-z0-9._/-]*$/;
const LOCALE_RE = /^[A-Za-z0-9_-]+$/;

export type LocaleOutcome = {
  outcome: 'installed' | 'kept committed';
  reason?: string;
  /** Ids of units left out of an installed file. */
  dropped?: string[];
};

export type Manifest = {
  repository: string;
  ref: string;
  sha: string | null;
  status: 'pulled' | 'fetch failed';
  error?: string;
  locales: Record<string, LocaleOutcome>;
};

export type Options = {
  ref: string;
  strict: boolean;
  manifestPath: string;
  skipBuild: boolean;
  repo: string;
  xliffDir: string;
  locales: string[];
  build: () => void;
};

function git(cwd: string, args: string[]): string {
  return execFileSync('git', ['-C', cwd, ...args], {
    encoding: 'utf8',
    timeout: 120_000,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  }).trim();
}

function message(e: unknown): string {
  return e instanceof Error ? e.message.split('\n')[0] : String(e);
}

/** Runs the pull. Returns the manifest, which it has also written to disk. */
export function pullTranslations(options: Options): Manifest {
  const { ref, repo, xliffDir, locales } = options;
  const manifest: Manifest = {
    repository: repo,
    ref,
    sha: null,
    status: 'fetch failed',
    locales: {},
  };
  const keep = (locale: string, reason: string): void => {
    manifest.locales[locale] = { outcome: 'kept committed', reason };
  };
  const write = (): Manifest => {
    writeFileSync(
      options.manifestPath,
      `${JSON.stringify(manifest, null, 2)}\n`,
    );
    return manifest;
  };

  if (!REF_RE.test(ref)) {
    manifest.error = `invalid ref "${ref}"`;
    locales.forEach((l) => keep(l, 'ref rejected'));
    return write();
  }

  const tmp = mkdtempSync(join(tmpdir(), 'archiveorg-i18n-'));
  try {
    git(tmp, ['init', '-q']);
    git(tmp, ['fetch', '-q', '--depth=1', repo, ref]);
    git(tmp, ['checkout', '-q', 'FETCH_HEAD']);
    manifest.sha = git(tmp, ['rev-parse', 'HEAD']);
    manifest.status = 'pulled';
  } catch (e) {
    manifest.error = message(e);
    locales.forEach((l) => keep(l, 'fetch failed'));
    rmSync(tmp, { recursive: true, force: true });
    return write();
  }

  const backups = new Map<string, string>();
  const restore = (reason: string): void => {
    for (const [locale, committed] of backups) {
      try {
        writeFileSync(join(xliffDir, `${locale}.xlf`), committed);
      } catch {
        // The committed file is untouched if the write never happened.
      }
      keep(locale, reason);
    }
    backups.clear();
  };
  let current = '';
  try {
    for (const locale of locales) {
      current = locale;
      const committedPath = join(xliffDir, `${locale}.xlf`);
      let pulled: string;
      try {
        const pulledPath = join(tmp, PROJECT_DIR, `${locale}.xlf`);
        if (!lstatSync(pulledPath).isFile()) throw new Error('not a file');
        pulled = readFileSync(pulledPath, 'utf8');
      } catch {
        keep(locale, `no ${PROJECT_DIR}/${locale}.xlf in the repo`);
        continue;
      }
      const committed = readFileSync(committedPath, 'utf8');
      const result = validateCatalog(pulled, committed, locale, locales);
      if (!result.ok) {
        keep(locale, result.reason);
        continue;
      }
      let install = pulled;
      const dropped = result.dropped?.map((d) => d.id) ?? [];
      if (dropped.length > 0) {
        install = dropUnits(pulled, dropped);
        const again = validateCatalog(install, committed, locale, locales);
        if (!again.ok || again.dropped) {
          keep(locale, 'units with no source could not be removed');
          continue;
        }
        for (const d of result.dropped ?? []) {
          console.warn(`warning: ${locale} unit ${d.id} dropped (${d.reason})`);
        }
      }
      backups.set(locale, committed);
      writeFileSync(committedPath, install);
      manifest.locales[locale] =
        dropped.length > 0
          ? { outcome: 'installed', dropped }
          : { outcome: 'installed' };
    }
  } catch (e) {
    restore(`pull failed: ${message(e)}`);
    keep(current, `pull failed: ${message(e)}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }

  if (backups.size > 0 && !options.skipBuild) {
    try {
      options.build();
    } catch {
      restore('strings:build failed with the pulled file');
      options.build();
    }
  }
  return write();
}

function main(): void {
  const args = process.argv.slice(2);
  const flag = (name: string): boolean => args.includes(name);
  const valueOf = (name: string): string | undefined => {
    const i = args.indexOf(name);
    return i === -1 ? undefined : args[i + 1];
  };
  const ref =
    args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--manifest') ??
    'main';

  const config = JSON.parse(readFileSync('lit-localize.json', 'utf8')) as {
    targetLocales: string[];
    interchange?: { xliffDir?: string };
  };
  const locales = config.targetLocales.filter((l) => LOCALE_RE.test(l));
  const xliffDir = (config.interchange?.xliffDir ?? './xliff').replace(
    /\/$/,
    '',
  );

  const manifest = pullTranslations({
    ref,
    strict: flag('--strict'),
    manifestPath: valueOf('--manifest') ?? 'i18n-manifest.json',
    skipBuild: flag('--skip-build'),
    repo: process.env.I18N_REPO ?? DEFAULT_REPO,
    xliffDir,
    locales,
    build: () => {
      execFileSync('pnpm', ['run', 'strings:build'], { stdio: 'inherit' });
    },
  });

  console.log(
    `archiveorg-i18n: ${manifest.ref} -> ${manifest.sha ?? 'not fetched'}`,
  );
  if (manifest.error)
    console.warn(
      `warning: ${manifest.error}. Using the committed translations.`,
    );
  let kept = 0;
  for (const [locale, { outcome, reason }] of Object.entries(
    manifest.locales,
  )) {
    console.log(`  ${locale}: ${outcome}${reason ? ` (${reason})` : ''}`);
    if (outcome === 'kept committed') kept++;
  }
  if (flag('--strict') && (kept > 0 || manifest.status !== 'pulled'))
    process.exit(1);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
