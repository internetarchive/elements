import { describe, expect, test, vi } from 'vitest';

import {
  githubApi,
  syncSourceStrings,
  type ApiInterface,
} from '../../scripts/source-sync.mjs';

function fakeApi(
  files: Record<string, { content: string; sha: string }>,
  writeResults: boolean[] = [],
) {
  const api = {
    read: vi.fn(async (path: string) => files[path]),
    write: vi.fn(async () => writeResults.shift() ?? true),
  } satisfies ApiInterface;
  return api;
}

const base = {
  locales: ['es'],
  repoPath: (l: string) => `elements/${l}.xlf`,
  readLocal: () => 'LOCAL',
  message: 'msg',
};

describe('syncSourceStrings', () => {
  test('extracts on top of the repo copy, not the checkout copy', async () => {
    const api = fakeApi({ 'elements/es.xlf': { content: 'REPO', sha: 's1' } });
    const extract = vi.fn(() => ({ es: 'REPO+new' }));
    await syncSourceStrings({ ...base, api, extract });
    expect(extract).toHaveBeenCalledExactlyOnceWith({ es: 'REPO' });
  });

  test('pushes a changed file with the sha it read', async () => {
    const api = fakeApi({ 'elements/es.xlf': { content: 'REPO', sha: 's1' } });
    const results = await syncSourceStrings({
      ...base,
      api,
      extract: () => ({ es: 'REPO+new' }),
    });
    expect(results).toEqual([{ locale: 'es', outcome: 'pushed' }]);
    expect(api.write).toHaveBeenCalledExactlyOnceWith(
      'elements/es.xlf',
      'REPO+new',
      's1',
      'msg',
    );
  });

  test('skips an unchanged file', async () => {
    const api = fakeApi({ 'elements/es.xlf': { content: 'SAME', sha: 's1' } });
    const results = await syncSourceStrings({
      ...base,
      api,
      extract: () => ({ es: 'SAME' }),
    });
    expect(results).toEqual([{ locale: 'es', outcome: 'unchanged' }]);
    expect(api.write).not.toHaveBeenCalled();
  });

  test('creates a locale the repo does not have, from the checkout copy', async () => {
    const api = fakeApi({});
    const extract = vi.fn(() => ({ es: 'LOCAL+new' }));
    const results = await syncSourceStrings({ ...base, api, extract });
    expect(extract).toHaveBeenCalledExactlyOnceWith({ es: 'LOCAL' });
    expect(api.write).toHaveBeenCalledExactlyOnceWith(
      'elements/es.xlf',
      'LOCAL+new',
      undefined,
      'msg',
    );
    expect(results[0].outcome).toBe('pushed');
  });

  test('a dry run reports without writing', async () => {
    const api = fakeApi({ 'elements/es.xlf': { content: 'REPO', sha: 's1' } });
    const results = await syncSourceStrings({
      ...base,
      api,
      extract: () => ({ es: 'REPO+new' }),
      dryRun: true,
    });
    expect(results[0].outcome).toBe('would-push');
    expect(api.write).not.toHaveBeenCalled();
  });

  test('retries from a fresh read when the write loses a race', async () => {
    const api = fakeApi({ 'elements/es.xlf': { content: 'REPO', sha: 's1' } }, [
      false,
      true,
    ]);
    const extract = vi.fn(() => ({ es: 'REPO+new' }));
    const results = await syncSourceStrings({ ...base, api, extract });
    expect(api.read).toHaveBeenCalledTimes(2);
    expect(extract).toHaveBeenCalledTimes(2);
    expect(results[0].outcome).toBe('pushed');
  });

  test('gives up as a conflict after the attempts run out', async () => {
    const api = fakeApi({ 'elements/es.xlf': { content: 'REPO', sha: 's1' } }, [
      false,
      false,
    ]);
    const results = await syncSourceStrings({
      ...base,
      api,
      attempts: 2,
      extract: () => ({ es: 'REPO+new' }),
    });
    expect(results[0].outcome).toBe('conflict');
  });
});

describe('githubApi', () => {
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status });

  test('reads the blob for the sha the contents call returns', async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValueOnce(json({ sha: 'abc' }))
      .mockResolvedValueOnce(
        json({ content: Buffer.from('héllo').toString('base64') }),
      );
    const state = await githubApi('o/r', 'tok', fetchFn).read(
      'elements/es.xlf',
    );
    expect(state).toEqual({ sha: 'abc', content: 'héllo' });
    expect(fetchFn.mock.calls[0][0]).toBe(
      'https://api.github.com/repos/o/r/contents/elements/es.xlf?ref=main',
    );
    expect(fetchFn.mock.calls[1][0]).toBe(
      'https://api.github.com/repos/o/r/git/blobs/abc',
    );
  });

  test('read resolves undefined on 404', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({}, 404));
    expect(await githubApi('o/r', 'tok', fetchFn).read('x')).toBeUndefined();
  });

  test('read never sends the token', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({}, 404));
    await githubApi('o/r', 'tok', fetchFn).read('x');
    expect(fetchFn.mock.calls[0][1].headers.Authorization).toBeUndefined();
  });

  test('write sends the sha, branch and base64 content', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({}));
    const ok = await githubApi('o/r', 'tok', fetchFn).write(
      'a/b.xlf',
      'hi',
      's',
      'm',
    );
    expect(ok).toBe(true);
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe('https://api.github.com/repos/o/r/contents/a/b.xlf');
    expect(init.method).toBe('PUT');
    expect(init.headers.Authorization).toBe('Bearer tok');
    expect(JSON.parse(init.body)).toEqual({
      message: 'm',
      branch: 'main',
      content: Buffer.from('hi').toString('base64'),
      sha: 's',
    });
  });

  test('write resolves false on a stale sha (409)', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({}, 409));
    expect(
      await githubApi('o/r', 'tok', fetchFn).write('p', 'c', 's', 'm'),
    ).toBe(false);
  });

  test('write resolves false on 422 when it had no sha to send', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({}, 422));
    expect(
      await githubApi('o/r', 'tok', fetchFn).write('p', 'c', undefined, 'm'),
    ).toBe(false);
  });

  test('write throws on 422 when it did send a sha', async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValue(json({ message: 'bad payload' }, 422));
    await expect(
      githubApi('o/r', 'tok', fetchFn).write('p', 'c', 's', 'm'),
    ).rejects.toThrow('bad payload');
  });

  test('read rejects a catalog over the size limit', async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValueOnce(json({ sha: 'abc' }))
      .mockResolvedValueOnce(json({ content: '', size: 6 * 1024 * 1024 }));
    await expect(githubApi('o/r', 'tok', fetchFn).read('p')).rejects.toThrow(
      'over the limit',
    );
  });

  test('write throws on other errors', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({}, 403));
    await expect(
      githubApi('o/r', 'tok', fetchFn).write('p', 'c', 's', 'm'),
    ).rejects.toThrow('HTTP 403');
  });
});
