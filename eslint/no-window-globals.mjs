import { windowMembers } from './window-members.mjs';

const WINDOW_NAMES = new Set(['window', 'globalThis', 'self']);

const MEMBER_MESSAGE =
  "Don't use '{{name}}' off {{object}}. Pass it in as a property or an argument, or import it. Only standard browser APIs belong on {{object}}.";

/**
 * Flags code that reaches into `window` (or `globalThis` / `self`) for
 * dependencies or shared state:
 *
 * - reading or writing a property that isn't a standard Window member
 * - casting `window` to anything but `Window` or `typeof globalThis`
 * - adding to the `Window` interface or declaring a `var` in `declare global`
 *
 * Standard members (`matchMedia`, `location`, `addEventListener`, ...) are
 * allowed. The list is generated from TypeScript's DOM lib.
 */
export const noWindowGlobals = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Disallow reaching into window for dependencies or shared state. Pass them in or import them.',
    },
    schema: [],
    messages: {
      member: MEMBER_MESSAGE,
      dynamic:
        "Don't look up a computed key on {{object}}. Pass the dependency in or import it.",
      cast: "Don't cast {{object}} to a made-up type to reach a global. Pass the dependency in or import it.",
      augment:
        "Don't add to the global scope. Pass the dependency in or import it. A third-party script that only exposes a global belongs in one adapter module with an eslint-disable comment saying why.",
    },
  },

  create(context) {
    const sourceCode = context.sourceCode;

    // `self` and `window` are sometimes local variable names, so only a
    // reference that resolves to no declaration is the global.
    const isGlobalWindow = node => {
      if (node?.type !== 'Identifier' || !WINDOW_NAMES.has(node.name)) {
        return false;
      }
      let scope = sourceCode.getScope(node);
      while (scope) {
        const variable = scope.set.get(node.name);
        if (variable) {
          return variable.defs.length === 0;
        }
        scope = scope.upper;
      }
      return true;
    };

    const isInDeclareGlobal = node => {
      const block = node.parent;
      const module = block?.parent;
      return (
        block?.type === 'TSModuleBlock' &&
        module?.type === 'TSModuleDeclaration' &&
        module.kind === 'global'
      );
    };

    const keyName = (key, computed) => {
      if (!computed && key.type === 'Identifier') return key.name;
      if (key.type === 'Literal' && typeof key.value === 'string') {
        return key.value;
      }
      if (
        key.type === 'TemplateLiteral' &&
        key.expressions.length === 0 &&
        key.quasis.length === 1
      ) {
        return key.quasis[0].value.cooked;
      }
      return null;
    };

    const check = (reportNode, objectNode, key, computed) => {
      const name = keyName(key, computed);
      if (name === null) {
        context.report({
          node: reportNode,
          messageId: 'dynamic',
          data: { object: objectNode.name },
        });
      } else if (!windowMembers.has(name)) {
        context.report({
          node: reportNode,
          messageId: 'member',
          data: { name, object: objectNode.name },
        });
      }
    };

    // A cast to `Window` or `typeof globalThis` keeps the real types. Any
    // other target (any, unknown, a hand-written shape) is how code reaches
    // for an ad-hoc global.
    const isRealWindowType = type =>
      type?.type === 'TSTypeQuery' ||
      (type?.type === 'TSTypeReference' &&
        type.typeName?.type === 'Identifier' &&
        type.typeName.name === 'Window');

    const checkCast = node => {
      if (
        isGlobalWindow(node.expression) &&
        !isRealWindowType(node.typeAnnotation)
      ) {
        context.report({
          node,
          messageId: 'cast',
          data: { object: node.expression.name },
        });
      }
    };

    return {
      MemberExpression(node) {
        if (isGlobalWindow(node.object)) {
          check(node, node.object, node.property, node.computed);
        }
      },

      // const { Foo } = window;
      VariableDeclarator(node) {
        if (node.id.type !== 'ObjectPattern' || !isGlobalWindow(node.init)) {
          return;
        }
        for (const property of node.id.properties) {
          if (property.type === 'Property') {
            check(property, node.init, property.key, property.computed);
          }
        }
      },

      TSAsExpression: checkCast,
      TSTypeAssertion: checkCast,

      // declare global { interface Window { ... } } and declare global { var X }
      TSInterfaceDeclaration(node) {
        if (node.id.name === 'Window' && isInDeclareGlobal(node)) {
          context.report({ node, messageId: 'augment' });
        }
      },

      VariableDeclaration(node) {
        if (isInDeclareGlobal(node)) {
          context.report({ node, messageId: 'augment' });
        }
      },
    };
  },
};
