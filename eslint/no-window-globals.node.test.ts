import tsParser from '@typescript-eslint/parser';
import { Linter } from 'eslint';
import { describe, expect, it } from 'vitest';
import elements from './index.mjs';

const linter = new Linter();
const lint = (code: string) =>
  linter.verify(
    code,
    [
      {
        files: ['**/*.ts'],
        languageOptions: { parser: tsParser },
        plugins: { elements },
        rules: { 'elements/no-window-globals': 'error' },
      },
    ],
    'file.ts',
  );

describe('no-window-globals', () => {
  describe('flags', () => {
    it('reads of an ad-hoc global', () => {
      const messages = lint('const br = window.BookReader;');
      expect(messages).toHaveLength(1);
      expect(messages[0].message).toContain("'BookReader'");
    });

    it('writes of an ad-hoc global', () => {
      expect(lint('window.br = this.br;')).toHaveLength(1);
    });

    it('globalThis and self', () => {
      expect(lint('globalThis.Foo; self.Foo;')).toHaveLength(2);
    });

    it('a string-literal key', () => {
      expect(lint("window['Foo'];")).toHaveLength(1);
    });

    it('a computed key it cannot read', () => {
      expect(lint('window[name];')).toHaveLength(1);
    });

    it('an `as any` cast', () => {
      const messages = lint('const b = (window as any).BookReader;');
      expect(messages).toHaveLength(1);
    });

    it('a cast to unknown, an angle-bracket cast, and a hand-written shape', () => {
      expect(lint('const w = window as unknown;')).toHaveLength(1);
      expect(lint('const w = <any>globalThis;')).toHaveLength(1);
      expect(lint('(window as { Foo?: string }).Foo;')).toHaveLength(1);
      expect(lint('(globalThis as Record<string, X>).Foo;')).toHaveLength(1);
      expect(lint('(window as unknown as X).Foo;')).toHaveLength(1);
    });

    it('a destructured ad-hoc global', () => {
      expect(lint('const { Foo, location } = window;')).toHaveLength(1);
    });

    it('a var in declare global', () => {
      expect(lint('declare global { var Foo: string }')).toHaveLength(1);
    });

    it('a Window augmentation in declare global', () => {
      expect(
        lint('declare global { interface Window { br: unknown } }'),
      ).toHaveLength(1);
    });
  });

  describe('allows', () => {
    it('standard browser APIs', () => {
      expect(
        lint(`
          window.matchMedia('(min-width: 1px)');
          window.addEventListener('resize', () => {});
          window.customElements.get('x');
          window.scrollTo(0, 0);
          window.location.href = '/';
          window.onload = null;
          const w = window.innerWidth;
          globalThis.fetch;
          self.postMessage('x');
          const { location } = window;
        `),
      ).toEqual([]);
    });

    it('passing window around and feature detection', () => {
      expect(
        lint(`
          if ('IntersectionObserver' in window) {}
          if (typeof window !== 'undefined') {}
          use(window);
          window['matchMedia'];
        `),
      ).toEqual([]);
    });

    it('a local variable that shadows window or self', () => {
      expect(
        lint(`
          const self = this;
          self.thing;
          function f(window: { Foo: string }) { return window.Foo; }
        `),
      ).toEqual([]);
    });

    it('other Window-like names and interfaces', () => {
      expect(
        lint(`
          interface Window { x: string }
          declare global { interface Other { x: string } }
          const w = other as any;
          const el = window as Window;
          const g = globalThis as typeof globalThis;
          declare const local: string;
        `),
      ).toEqual([]);
    });
  });
});
