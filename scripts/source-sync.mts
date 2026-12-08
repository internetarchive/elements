/**
 * Sends elements's extracted source strings to archiveorg-i18n.
 *
 * The files in that repo are the translators' copy: Weblate writes the targets there. So the
 * extract runs on top of the repo's current `elements/<locale>.xlf`, which keeps every existing
 * <target>, adds the new source strings without one, and drops strings the code no longer has.
 * A locale is pushed only when the result differs from what the repo already has.
 *
 * No git or token is needed to read the repo (it's public). Writes go through the GitHub
 * contents API with the blob sha of the file we read, so a Weblate commit that lands in between
 * makes the write fail (409/422) and the whole locale is retried from a fresh read.
 */

export type FileState = { content: string; sha: string } | undefined;

/** The largest catalog the job will accept from the repo. */
export const MAX_CATALOG_BYTES = 5 * 1024 * 1024;

export type ApiInterface = {
  /** The file on main, or undefined when it doesn't exist yet. */
  read(path: string): Promise<FileState>;
  /** Commits `content` to main. Resolves false when `sha` is stale. */
  write(
    path: string,
    content: string,
    sha: string | undefined,
    message: string,
  ): Promise<boolean>;
};

export type LocaleResult = {
  locale: string;
  outcome: 'unchanged' | 'pushed' | 'would-push' | 'conflict';
};

export type SyncOptions = {
  locales: string[];
  /** Repo path of a locale's file, e.g. `elements/es.xlf`. */
  repoPath: (locale: string) => string;
  api: ApiInterface;
  /** The file in this checkout, used only when the repo has no copy yet. */
  readLocal: (locale: string) => string;
  /** Replaces the local catalog for each locale, runs the extract, returns the results. */
  extract: (bases: Record<string, string>) => Record<string, string>;
  message: string;
  dryRun?: boolean;
  attempts?: number;
};

/** Runs the sync, retrying from a fresh read when a write loses a race. */
export async function syncSourceStrings(
  options: SyncOptions,
): Promise<LocaleResult[]> {
  const attempts = options.attempts ?? 3;
  let pending = [...options.locales];
  const results = new Map<string, LocaleResult>();

  for (let attempt = 1; attempt <= attempts && pending.length > 0; attempt++) {
    const states = new Map<string, FileState>();
    const bases: Record<string, string> = {};
    for (const locale of pending) {
      const state = await options.api.read(options.repoPath(locale));
      states.set(locale, state);
      bases[locale] = state?.content ?? options.readLocal(locale);
    }

    const extracted = options.extract(bases);
    const retry: string[] = [];
    for (const locale of pending) {
      const next = extracted[locale];
      const state = states.get(locale);
      if (state && next === state.content) {
        results.set(locale, { locale, outcome: 'unchanged' });
      } else if (options.dryRun) {
        results.set(locale, { locale, outcome: 'would-push' });
      } else {
        const ok = await options.api.write(
          options.repoPath(locale),
          next,
          state?.sha,
          options.message,
        );
        if (ok) results.set(locale, { locale, outcome: 'pushed' });
        else retry.push(locale);
      }
    }
    pending = retry;
  }

  for (const locale of pending) {
    results.set(locale, { locale, outcome: 'conflict' });
  }
  return options.locales.map((locale) => results.get(locale) as LocaleResult);
}

/** A GitHub contents/blobs API client for one repo's main branch. */
export function githubApi(
  repo: string,
  token: string | undefined,
  fetchFn: typeof fetch = fetch,
): ApiInterface {
  const base = `https://api.github.com/repos/${repo}`;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'elements-ci',
  };
  const writeHeaders = {
    ...headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    'Content-Type': 'application/json',
  };
  const encode = (path: string) =>
    path.split('/').map(encodeURIComponent).join('/');

  return {
    async read(path) {
      const meta = await fetchFn(`${base}/contents/${encode(path)}?ref=main`, {
        headers,
        redirect: 'error',
      });
      if (meta.status === 404) return undefined;
      if (!meta.ok) throw new Error(`read ${path}: HTTP ${meta.status}`);
      const { sha } = (await meta.json()) as { sha: string };
      const blob = await fetchFn(`${base}/git/blobs/${sha}`, {
        headers,
        redirect: 'error',
      });
      if (!blob.ok) throw new Error(`read blob ${sha}: HTTP ${blob.status}`);
      const { content, size } = (await blob.json()) as {
        content: string;
        size: number;
      };
      if (size > MAX_CATALOG_BYTES) {
        throw new Error(`read ${path}: ${size} bytes is over the limit`);
      }
      return { sha, content: Buffer.from(content, 'base64').toString('utf8') };
    },

    async write(path, content, sha, message) {
      const res = await fetchFn(`${base}/contents/${encode(path)}`, {
        method: 'PUT',
        headers: writeHeaders,
        redirect: 'error',
        body: JSON.stringify({
          message,
          branch: 'main',
          content: Buffer.from(content, 'utf8').toString('base64'),
          ...(sha ? { sha } : {}),
        }),
      });
      // 409 is a stale sha. 422 with no sha means the file appeared since we read it.
      if (res.status === 409 || (res.status === 422 && !sha)) return false;
      if (!res.ok) {
        const body = (await res.text()).slice(0, 300);
        throw new Error(`write ${path}: HTTP ${res.status} ${body}`);
      }
      return true;
    },
  };
}
