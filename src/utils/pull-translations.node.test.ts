import { execFileSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { pullTranslations } from '../../scripts/pull-translations.mjs';

function catalog(target: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<xliff version="1.2" xmlns="urn:oasis:names:tc:xliff:document:1.2">
<file target-language="es" source-language="en" original="lit-localize-inputs" datatype="plaintext">
<body>
<trans-unit id="a"><source>View</source><target>${target}</target></trans-unit>
</body>
</file>
</xliff>`;
}

describe('pullTranslations', () => {
  let dir: string;
  let remote: string;
  let xliffDir: string;
  let manifestPath: string;

  const git = (cwd: string, ...args: string[]): string =>
    execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8' }).trim();

  function publish(content: string): string {
    mkdirSync(join(remote, 'elements'), { recursive: true });
    writeFileSync(join(remote, 'elements', 'es.xlf'), content);
    git(remote, 'add', '.');
    git(
      remote,
      '-c',
      'user.name=t',
      '-c',
      'user.email=t@example.com',
      'commit',
      '-q',
      '-m',
      'x',
    );
    return git(remote, 'rev-parse', 'HEAD');
  }

  function run(ref = 'main', build = vi.fn()) {
    const manifest = pullTranslations({
      ref,
      strict: false,
      manifestPath,
      skipBuild: false,
      repo: remote,
      xliffDir,
      locales: ['es'],
      build,
    });
    return { manifest, build };
  }

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'pull-test-'));
    remote = join(dir, 'remote');
    xliffDir = join(dir, 'xliff');
    manifestPath = join(dir, 'manifest.json');
    mkdirSync(remote);
    mkdirSync(xliffDir);
    git(remote, 'init', '-q', '-b', 'main');
    writeFileSync(join(xliffDir, 'es.xlf'), catalog('Committed'));
  });

  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  const installed = (): string =>
    readFileSync(join(xliffDir, 'es.xlf'), 'utf8');

  test('installs a passing locale, builds, and records the SHA', () => {
    const sha = publish(catalog('Vista'));
    const { manifest, build } = run();

    expect(installed()).toContain('Vista');
    expect(build).toHaveBeenCalledOnce();
    expect(manifest.sha).toBe(sha);
    expect(manifest.locales.es).toEqual({ outcome: 'installed' });
    expect(JSON.parse(readFileSync(manifestPath, 'utf8'))).toEqual(manifest);
  });

  test('pins to a SHA', () => {
    const first = publish(catalog('Uno'));
    publish(catalog('Dos'));
    const { manifest } = run(first);

    expect(manifest.sha).toBe(first);
    expect(installed()).toContain('Uno');
  });

  test('keeps the committed file when the target carries extra markup', () => {
    publish(catalog('Vista&lt;script&gt;alert(1)&lt;/script&gt;'));
    const { manifest, build } = run();

    expect(installed()).toContain('Committed');
    expect(build).not.toHaveBeenCalled();
    expect(manifest.locales.es.outcome).toBe('kept committed');
  });

  test('installs the rest of a locale and drops a no-source unit with a placeholder', () => {
    const evil = '<x id="0" equiv-text="&lt;img src=x onerror=alert(1)&gt;"/>';
    const bad = `<trans-unit id="zzz"><source>Hi</source><target>Hola ${evil}</target></trans-unit>`;
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    publish(catalog('Vista').replace('</body>', `${bad}\n</body>`));
    const { manifest, build } = run();

    const out = installed();
    expect(out).toContain('Vista');
    expect(out).not.toContain('zzz');
    expect(out).not.toContain('onerror');
    expect(build).toHaveBeenCalledOnce();
    expect(manifest.locales.es).toEqual({
      outcome: 'installed',
      dropped: ['zzz'],
    });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('unit zzz'));
    warn.mockRestore();
  });

  test('keeps the committed file when the XML is broken', () => {
    publish('<xliff version="1.2"><file>');
    expect(run().manifest.locales.es.outcome).toBe('kept committed');
    expect(installed()).toContain('Committed');
  });

  test('restores the committed file when strings:build fails', () => {
    publish(catalog('Vista'));
    const build = vi
      .fn()
      .mockImplementationOnce(() => {
        throw new Error('boom');
      })
      .mockImplementation(() => undefined);
    const { manifest } = run('main', build);

    expect(installed()).toContain('Committed');
    expect(build).toHaveBeenCalledTimes(2);
    expect(manifest.locales.es.outcome).toBe('kept committed');
  });

  test('keeps going and writes the manifest when the committed file is unreadable', () => {
    publish(catalog('Vista'));
    rmSync(join(xliffDir, 'es.xlf'));
    const { manifest } = run();

    expect(manifest.locales.es.outcome).toBe('kept committed');
    expect(readFileSync(manifestPath, 'utf8')).toContain('kept committed');
  });

  test('fails closed when the fetch fails', () => {
    rmSync(remote, { recursive: true, force: true });
    const { manifest, build } = run();

    expect(manifest.status).toBe('fetch failed');
    expect(manifest.sha).toBeNull();
    expect(installed()).toContain('Committed');
    expect(build).not.toHaveBeenCalled();
  });

  test('rejects a ref that looks like an option', () => {
    publish(catalog('Vista'));
    const { manifest } = run('--upload-pack=touch /tmp/pwned');

    expect(manifest.error).toContain('invalid ref');
    expect(installed()).toContain('Committed');
  });

  test('keeps the committed file when the repo has no file for the locale', () => {
    publish(catalog('Vista'));
    rmSync(join(remote, 'elements'), { recursive: true });
    git(remote, 'add', '-A');
    git(
      remote,
      '-c',
      'user.name=t',
      '-c',
      'user.email=t@example.com',
      'commit',
      '-q',
      '-m',
      'rm',
    );
    expect(run().manifest.locales.es.outcome).toBe('kept committed');
  });
});
