/**
 * `max-lines-per-function` that doesn't count the body of a `css` tagged
 * template. A component's `static get styles()` is usually one long css block,
 * and its length says nothing about how hard the function is to read.
 *
 * Counts lines the way the core rule does with `skipBlankLines` and
 * `skipComments` on (and, like it, leaves IIFEs alone), then drops the lines between a css template's opening
 * and closing backtick. Everything else, `html` templates included, counts.
 *
 * Used by this repo's own config only. It is not part of the shipped plugin.
 */

const FUNCTION_TYPES = [
  'FunctionDeclaration',
  'FunctionExpression',
  'ArrowFunctionExpression',
];

function functionName(node) {
  if (node.id) return node.id.name;
  const parent = node.parent;
  if (parent?.key?.name) return parent.key.name;
  if (parent?.id?.name) return parent.id.name;
  return undefined;
}

export const maxLinesPerFunctionSkipCss = {
  meta: {
    type: 'suggestion',
    schema: [
      {
        type: 'object',
        properties: { max: { type: 'integer', minimum: 0 } },
        additionalProperties: false,
      },
    ],
    messages: {
      exceed:
        '{{name}} has too many lines ({{lineCount}}). Maximum allowed is {{max}}.',
    },
  },
  create(context) {
    const max = context.options[0]?.max ?? 50;
    const { sourceCode } = context;
    const cssTemplates = [];

    // Lines taken up by a comment and nothing else, judged line by line.
    const commentLines = new Set();
    for (const comment of sourceCode.getAllComments()) {
      const { start, end } = comment.loc;
      const before = sourceCode.lines[start.line - 1].slice(0, start.column);
      const after = sourceCode.lines[end.line - 1].slice(end.column);
      for (let line = start.line; line <= end.line; line++) {
        const codeBefore = line === start.line && before.trim() !== '';
        const codeAfter = line === end.line && after.trim() !== '';
        if (!codeBefore && !codeAfter) commentLines.add(line);
      }
    }

    function countLines(node) {
      const skipped = new Set();
      for (const template of cssTemplates) {
        if (
          template.range[0] < node.range[0] ||
          template.range[1] > node.range[1]
        ) {
          continue;
        }
        for (
          let line = template.loc.start.line + 1;
          line < template.loc.end.line;
          line++
        ) {
          skipped.add(line);
        }
      }
      let count = 0;
      for (let line = node.loc.start.line; line <= node.loc.end.line; line++) {
        if (commentLines.has(line) || skipped.has(line)) continue;
        if (sourceCode.lines[line - 1].trim() === '') continue;
        count++;
      }
      return count;
    }

    const functions = [];
    const visitor = {
      TaggedTemplateExpression(node) {
        if (node.tag.type === 'Identifier' && node.tag.name === 'css') {
          cssTemplates.push(node.quasi);
        }
      },
      'Program:exit'() {
        for (const node of functions) {
          const lineCount = countLines(node);
          if (lineCount <= max) continue;
          const name = functionName(node);
          context.report({
            node,
            loc: { start: node.loc.start, end: node.loc.start },
            messageId: 'exceed',
            data: {
              name: name ? `Function '${name}'` : 'Function',
              lineCount,
              max,
            },
          });
        }
      },
    };
    for (const type of FUNCTION_TYPES) {
      visitor[type] = node => {
        const isIife =
          node.type !== 'FunctionDeclaration' &&
          node.parent?.type === 'CallExpression' &&
          node.parent.callee === node;
        if (!isIife) functions.push(node);
      };
    }
    return visitor;
  },
};
