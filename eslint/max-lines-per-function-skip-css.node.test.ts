import { Linter } from 'eslint';
import { describe, expect, it } from 'vitest';
import { maxLinesPerFunctionSkipCss } from './max-lines-per-function-skip-css.mjs';

const linter = new Linter();
const lint = (code: string, max = 5) =>
  linter.verify(code, [
    {
      languageOptions: { ecmaVersion: 2022, sourceType: 'module' },
      plugins: {
        local: { rules: { 'max-lines': maxLinesPerFunctionSkipCss } },
      },
      rules: { 'local/max-lines': ['warn', { max }] },
    },
  ]);

const lines = (n: number, text: string) =>
  Array.from({ length: n }, () => text).join('\n');

describe('max-lines-per-function-skip-css', () => {
  it('lets a styles getter that is only a long css block through', () => {
    const code = `class A {
  static get styles() {
    return css\`
${lines(30, '      a { color: red; }')}
    \`;
  }
}`;
    expect(lint(code)).toEqual([]);
  });

  it('lets a css block inside an array through', () => {
    const code = `class A {
  static get styles() {
    return [
      base,
      css\`
${lines(30, '        a { color: red; }')}
      \`,
    ];
  }
}`;
    expect(lint(code, 10)).toEqual([]);
  });

  it('still flags a long function with no css', () => {
    const code = `function f() {\n${lines(10, '  doIt();')}\n}`;
    const messages = lint(code);
    expect(messages).toHaveLength(1);
    expect(messages[0].message).toContain("Function 'f'");
  });

  it('still flags a long html template', () => {
    const code = `class A {
  render() {
    return html\`
${lines(30, '      <p>hi</p>')}
    \`;
  }
}`;
    expect(lint(code)).toHaveLength(1);
  });

  it('counts the code around a css block', () => {
    const code = `function f() {
${lines(6, '  doIt();')}
  return css\`
${lines(30, '    a { color: red; }')}
  \`;
}`;
    expect(lint(code)).toHaveLength(1);
  });

  it('skips blank and comment-only lines like the core rule', () => {
    const code = `function f() {
${lines(3, '  doIt();\n\n  // note')}
}`;
    expect(lint(code, 5)).toEqual([]);
  });

  it('skips the css block of a nested function in the outer function too', () => {
    const code = `function outer() {
  const inner = () => css\`
${lines(30, '    a { color: red; }')}
  \`;
  return inner;
}`;
    expect(lint(code, 8)).toEqual([]);
  });

  it('counts a comment that shares a line with code, and skips the rest of it', () => {
    const code = `function f() {
  doIt(); /* start
  middle
  middle
  end */
  doIt();
}`;
    // the function's braces, the first doIt() line and the last doIt()
    expect(lint(code, 4)).toEqual([]);
    expect(lint(code, 3)).toHaveLength(1);
  });

  it('leaves IIFEs alone, like the core rule', () => {
    const code = `(function () {\n${lines(10, '  doIt();')}\n})();`;
    expect(lint(code)).toEqual([]);
  });
});
