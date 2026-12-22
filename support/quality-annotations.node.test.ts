import { describe, expect, test } from 'vitest';

import {
  addedLinesByFile,
  annotation,
  annotationsFor,
} from './quality-annotations.mjs';

const diff = [
  'diff --git a/src/a.ts b/src/a.ts',
  '--- a/src/a.ts',
  '+++ b/src/a.ts',
  '@@ -1,3 +1,4 @@',
  ' keep',
  '+added',
  ' keep',
  '-removed',
  '+replaced',
  'diff --git a/src/gone.ts b/src/gone.ts',
  '--- a/src/gone.ts',
  '+++ /dev/null',
  '@@ -1 +0,0 @@',
  '-x',
].join('\n');

describe('addedLinesByFile', () => {
  test('lists added lines per file and skips deleted files', () => {
    const added = addedLinesByFile(diff);
    expect([...(added.get('src/a.ts') ?? [])]).toEqual([2, 4]);
    expect(added.has('src/gone.ts')).toBe(false);
  });
});

describe('addedLinesByFile edge cases', () => {
  test('an added line that looks like a file header stays content', () => {
    const tricky = [
      'diff --git a/src/b.ts b/src/b.ts',
      '--- a/src/b.ts',
      '+++ b/src/b.ts',
      '@@ -1 +1,2 @@',
      ' keep',
      '+++ not a header',
    ].join('\n');
    const added = addedLinesByFile(tricky);
    expect([...added.keys()]).toEqual(['src/b.ts']);
    expect([...(added.get('src/b.ts') ?? [])]).toEqual([2]);
  });

  test('drops the tab git adds after paths with spaces', () => {
    const spaced = [
      'diff --git a/src/a b.ts b/src/a b.ts',
      '+++ b/src/a b.ts\t',
      '@@ -0,0 +1 @@',
      '+x',
    ].join('\n');
    expect(addedLinesByFile(spaced).has('src/a b.ts')).toBe(true);
  });
});

describe('annotation', () => {
  test('escapes characters that are workflow command syntax', () => {
    expect(
      annotation({
        file: 'a,b.ts',
        line: 3,
        title: 'T: x',
        message: '100%\nnext',
      }),
    ).toBe('::warning file=a%2Cb.ts,line=3,title=T%3A x::100%25%0Anext');
  });
});

describe('annotationsFor', () => {
  const added = addedLinesByFile(diff);
  const finding = (line: number) => ({
    file: 'src/a.ts',
    line,
    rule: 'complexity',
    message: 'Too complex',
  });

  test('only covers added lines', () => {
    const { lines, omitted } = annotationsFor(
      [finding(4), finding(1), finding(2)],
      added,
    );
    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain('line=2');
    expect(omitted).toBe(0);
  });

  test('caps the count and says how many were left out', () => {
    const { lines, omitted } = annotationsFor(
      [finding(2), finding(4)],
      added,
      1,
    );
    expect(lines).toHaveLength(1);
    expect(omitted).toBe(1);
  });
});
