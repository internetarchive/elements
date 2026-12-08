/**
 * Pushes elements' source strings to archiveorg-i18n (main pipeline only).
 *
 *   I18N_REPO_TOKEN=... node scripts/sync-source-strings.mts
 *
 * Set I18N_SYNC_DRY_RUN=1 to report what would be pushed. A dry run needs no token, since the
 * repo is public.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

import { mergeCatalog } from './merge-xliff-units.mts';
import { githubApi, syncSourceStrings } from './source-sync.mts';

type Config = {
  targetLocales: string[];
  interchange?: { xliffDir?: string };
};

const REPO = 'internetarchive/archiveorg-i18n';
const dryRun = process.env.I18N_SYNC_DRY_RUN === '1';
// A dry run only reads the public repo, so it never touches the token.
const token = dryRun ? undefined : process.env.I18N_REPO_TOKEN;
if (!dryRun && !token) {
  console.error('I18N_REPO_TOKEN is not set.');
  process.exit(1);
}

const config = JSON.parse(readFileSync('lit-localize.json', 'utf8')) as Config;
const dir = (config.interchange?.xliffDir ?? './xliff').replace(/\/$/, '');
const file = (locale: string) => `${dir}/${locale}.xlf`;
const sha = (process.env.GITHUB_SHA ?? 'local')
  .slice(0, 8)
  .replace(/[^\w]/g, '');

const results = await syncSourceStrings({
  locales: config.targetLocales,
  repoPath: (locale) => `elements/${locale}.xlf`,
  api: githubApi(REPO, token),
  readLocal: (locale) => readFileSync(file(locale), 'utf8'),
  extract(bases) {
    // The extract rewrites the checkout's catalogs, so they go back as they were afterwards.
    const committed = Object.fromEntries(
      config.targetLocales.map((l) => [l, readFileSync(file(l), 'utf8')]),
    );
    try {
      for (const [locale, content] of Object.entries(bases)) {
        writeFileSync(file(locale), content);
      }
      // The extract and everything it loads run without the token in their environment.
      const env = { ...process.env };
      delete env.I18N_REPO_TOKEN;
      execFileSync('pnpm', ['run', 'strings:extract'], {
        stdio: 'inherit',
        env,
      });
      // lit-localize rewrites the whole file in its own formatting, so only its unit-level
      // changes are applied to the repo's copy, which stays in Weblate's formatting.
      return Object.fromEntries(
        config.targetLocales.map((l) => [
          l,
          mergeCatalog(bases[l], readFileSync(file(l), 'utf8')),
        ]),
      );
    } finally {
      for (const [l, content] of Object.entries(committed)) {
        writeFileSync(file(l), content);
      }
    }
  },
  message: `elements: sync source strings (${sha})`,
  dryRun,
});

for (const { locale, outcome } of results) console.log(`${locale}: ${outcome}`);
if (results.some((r) => r.outcome === 'conflict')) {
  console.error('Could not push after retries.');
  process.exit(1);
}
