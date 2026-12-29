# 📚 _elements_ 🏛️

## Demo

<https://internetarchive.github.io/elements>

Alongside the elements, the demo shows the design system they implement: its
principles, foundations and tokens, a reference spec for every component, icons
and stress tests. The docs behind it are in [docs/](docs/README.md).

## Design system

elements implements archive.org's design system: the tokens (colors, type, spacing, sizes, motion), the foundations they come from, a spec for each component, and page-level patterns. Components target **WCAG 2.2 level AA**; [accessibility.md](docs/foundations/accessibility.md) has the rules.

The tokens are published for other packages too; see [Using the tokens outside elements](#using-the-tokens-outside-elements).

| Part | Where |
| --- | --- |
| See it rendered | The demo's [Principles](https://internetarchive.github.io/elements/principles.html) page, and the Icons, Foundations, Specs and Playground tabs beside it |
| Foundations, component specs, patterns | [docs/](docs/README.md), which also lists which components follow the system so far |
| Token values | [tokens/tokens.json](tokens/tokens.json) |

**Using components on a page.** They follow the tokens with no setup. To change one, set its public name, such as `--ia-color-text-link`, on `:root` or any ancestor. The 1.x `--ia-theme-*` color and font hooks still work, after the token's own name, so a page that sets both gets the token; the `--ia-theme-*` size hooks still win over their tokens. Add the `ia-inverse` class for a dark surface, and set `--ia-unit` to scale sizes. [Design tokens](#design-tokens) has the details. A page can't yet read the tokens in its own CSS: they're private to each component.

**Building a component.** Read the tokens as [Design tokens](#design-tokens) describes, preferring the semantic roles (`text`, `surface`, `border`, `action`, `status`) over the palette. A value the tokens don't have becomes a new token in `tokens/tokens.json`: a length goes in a group with a scale flag, and a color the component pairs with another gets that pairing in `src/themes/tokens.node.test.ts`. Write or update the component's spec in [docs/components/](docs/components/).

**Changing the system.** Change `tokens/tokens.json` and the spec in one PR, and say why in the PR; [docs/README.md](docs/README.md#changing-the-system) has the two checks it needs.

## Installation

```zsh
npm i -S @internetarchive/elements
```

## Usage

```typescript
import "@internetarchive/elements/ia-button/ia-button";

...

<ia-button @click=() => alert('Clicked!')>Click Me</ia-button>
```

Services (code with no UI, like a metadata fetcher or a parser) import the same way, from `services/`:

```typescript
import { FoobarService } from '@internetarchive/elements/services/foobar-service/foobar-service';
```

Sizes from the design tokens don't depend on the page's root font size, so a component looks the same on archive.org's 10px root and on a page with the browser's default 16px. Text, spacing, control heights, icons and containers grow with the user's browser font-size setting; borders, focus rings, corners, the 44px touch minimum, shadows and breakpoints stay fixed. elements does this by setting `--ia-unit` on `<html>` when it loads: `1px` at the browser's default 16px, `1.25px` at 20px. A page can set `--ia-unit` itself, on `:root` or on one element, to scale components on its own.

Components don't use `rem`. The demo and the stories do, sized for archive.org's 10px root font size, which the demo page sets.

## Build Dependencies

We use SVGs in this repo, which not all build systems support out of the box. Here's how to support SVGs:

### Webpack

Add this to your Webpack config:

```json
module: {
  rules: [
    {
      test: /\.svg/,
      type: 'asset/resource',
    },
  ],
},
```

### @web/test-runner

Install rollup image plugins:

```shell
npm i -D @rollup/plugin-image @web/dev-server-rollup
```

Update config:

```js
import rollupImage from '@rollup/plugin-image';
import { rollupAdapter } from '@web/dev-server-rollup';

export default {
  mimeTypes: {
    '**/*.scss': 'js',
    '**/*.css': 'js',
    '**/*.svg': 'js',
    '**/*.json': 'js',
  },
  plugins: [rollupAdapter(rollupImage())],
};
```

### Jest

Create `SVGMock` file, ie `tests/jest/mocks/svg.js`

```js
/**
 * Mock for SVG imports in Jest tests.
 */
export class SVGMock {}
```

Add to Jest config:

```json
"jest": {
  "moduleNameMapper": {
    "\\.svg$": "<rootDir>/tests/jest/mocks/svg.js",
  },
}
```

## Development

Requires Node 24+ and pnpm 12+. `engine-strict=true` in `.npmrc` makes an older
Node fail the install instead of warning, but nothing hard-blocks `npm install`:
npm ignores `engines.pnpm`, and there's deliberately no preinstall guard since it
would run for consumers too. Use pnpm. `packageManager` and the committed
`pnpm-lock.yaml` are what point you at it.

```zsh
pnpm install
pnpm run dev
```

### Code quality

CI's `quality` job holds a few numbers (lint warnings, `any`, `@ts-ignore`,
`eslint-disable`, duplication) at or below `quality-baseline.json`. A PR can't
make one worse, and each PR should improve at least one. When a number improves,
run `pnpm run quality:baseline` and commit the new baseline. `pnpm run quality`
checks it locally.

`max-lines-per-function` (120) skips blank lines, comments and the inside of a
`css` template, so a long `static get styles()` doesn't count. A long `html`
template still does. The rule is `eslint/max-lines-per-function-skip-css.mjs`.

## Versioning and Publishing

### Prerelease Version

1. Create prerelease version on your branch:
   1. `pnpm version prerelease --preid=<some_prefix>`
   2. If you use JIRA, recommend using the ticket number, ie `--preid=webdev-1234`
   3. This will also create a `git` tag
2. Push the tag that was created in the `pnpm version` step
3. Publish prerelease to npm:
   1. Go to the [Element release page](https://github.com/internetarchive/elements/releases)
   2. Tap `Draft a new release` button
   3. Select the tag you created
   4. Tap `Generate release notes`
   5. Select `Set as a pre-release`
   6. Tap `Publish release`

### Release Version

1. Use [Semantic Versioning](https://semver.org) to determine release number
2. On the `main` branch:
   1. Run `pnpm version [major | minor | patch]`
   2. `git push && git push --tags`
3. Publish release to npm:
   1. Go to the [Element release page](https://github.com/internetarchive/elements/releases)
   2. Tap `Draft a new release` button
   3. Select the tag you created
   4. Tap `Generate release notes`
   5. Select `Set as the latest release`
   6. Tap `Publish release`

## Adding a Component

### Structure

Each component has its own directory in `src/elements` (or `src/labs` if it's still in development). Code with no UI goes in `src/services` instead, see [Adding a Service](#adding-a-service). The basic structure looks like this, though components can have additional files and directories if needed. Take a look at other elements to see what they each contain.

```
src
- elements
  - ia-foobar // the name of the element
    - ia-foobar.ts // the main element class
    - ia-foobar.test.ts // the element's tests
    - ia-foobar-story.ts // an element that demos your element
```

Consumers import each element by its own subpath (`@internetarchive/elements/ia-button/ia-button`). There's no package root export, so there's no barrel file to update.

### Naming

Custom elements all share one global registry, and that registry is shared with every other script on the host page. Give each element a name specific enough that nothing else would plausibly want it.

If a component is built from several elements, prefix its parts with the component's own name rather than naming them generically, and keep the file name matching the tag:

```
src
- elements
  - ia-foobar
    - ia-foobar.ts // ia-foobar
    - ia-foobar-list-item.ts // ia-foobar-list-item, not ia-list-item
```

Declare each element in `HTMLElementTagNameMap` so `querySelector` is typed and a mistyped tag in a template is caught at build time:

```ts
declare global {
  interface HTMLElementTagNameMap {
    'ia-foobar-list-item': IAFoobarListItem;
  }
}
```

### Story

To demo your component, we have a component catalog that you can add your demo to. Create a component in your component directory. Name it `COMPONENT-NAME-story.ts`, ie `ia-button-story.ts`.

We have a story template you can use for consistency. [More info on `story-template`](#story-template). The easiest way to use this is to copy an existing story and modify it for your needs.

Your story will be discovered by `/demo/app-root.ts` and added to the catalog, with a tile on the home page.

The tile shows the element's tag until you give it an example: a short entry in `demo/tiles/tile-examples.ts` with one line about the element and a small preview of it. Previews must not reach the network, so use generated or bundled data.

#### Story Template<a id="story-template"></a>

The story template is a component you can use in your story to demo your component. This lets us present them in a consistent way.

It has a few main configurations:

_Properties_

- `elementTag` (_string_) your component's name, ie `ia-button`
- `labs` (_boolean_) if your component is in `labs` to update links
- `importPath` (_string_) the element's path under `@internetarchive/elements/`, for an element that lives inside another component's directory, ie `ia-donation-form/form-elements/ia-donation-section`. Defaults to `<tag>/<tag>`
- `styleInputSettings` (_StyleInputSettings array_) the style options to display, in the appropriate format
- `propInputSettings` (_PropInputSettings array_) the prop options to display, in the appropriate format

**Note:** If the type of prop input you want to use isn't yet available in the `propInputSettings` options,
you can instead slot in custom property settings by using `slot="settings"`, adding a button to apply the
properties, and passing in a `customExampleUsage` (see `ia-snow-story.ts` for a sample implementation).

_Slots_

- `demo` put your component demo in here

Here's an example:

```typescript
import '@demo/story-template';

// Style options to display
const styleInputSettings: StyleInputSettings[] = [
  {
    label: 'Button BG color',
    cssVariable: '--button-background-color',
    defaultValue: 'blue',  // Should match the actual fallback value for the variable
    inputType: 'color',
  },
];

// Prop options to display
const propInputSettings: PropInputSettings[] = [
  {
    label: 'Mode',
    inputType: 'radio',
    propertyName: 'mode', // Should match the name of the property from its @property() declaration
    radioOptions: ['primary', 'secondary', 'danger'],
    defaultValue: 'primary', // Should match the actual default value from the @property() declaration, if any
  },
]
...
render() {
  return html`
    <story-template
      elementTag="ia-button"
      elementClassName="IAButton"
      .styleInputData=${{settings: this.styleInputSettings}}
      .propInputData=${{settings: this.propInputSettings}}
    >
      <div slot="demo">
        <ia-button @click=${() => alert('Button clicked!')}>
          Click Me
        </ia-button>
      </div>
    </story-template>
  `;
}
```

### Styling

For styling, our components use a series of rational CSS variable fallbacks to ensure:

1. All components render out of the box with reasonable defaults for colors, sizing, etc.
2. Customizable styles can be adjusted by the consumer by setting a CSS variable at the component or global level
3. The available variables are easy to find in the component file and visible in the story

#### Design tokens

The design system's values (colors, type, spacing, radius, sizing, motion and more) are design tokens, defined in [tokens/tokens.json](tokens/tokens.json). It's the source of truth: edit it whenever a design value changes. `pnpm run tokens` generates `src/themes/tokens.ts` and the docs' `tokens.css` from it; `dev`, `build`, `test` and `typecheck` run it first. Never edit the generated files.

`tokenStyles` (`@src/themes/tokens`) declares every token as an alias on `:host`, named after the token with a trailing `--`. `themeStyles` includes `tokenStyles` and adds the older `--ia-theme-*` defaults, so a component that reads only tokens takes `tokenStyles`, and one that also reads a `--ia-theme-*` default takes `themeStyles`. Put either one in the component's `styles` array. `themeStyles` is an array, `[tokenStyles, ...]`, so it can't go inside a `css` template, and pasting `tokenStyles` into one with `${}` copies the whole token sheet into that component's stylesheet. Read the alias, never the token itself:
```
color: var(--ia-color-text-primary--);
padding: var(--ia-space-2--);
```
A page overrides a semantic token by setting its public name, e.g. `--ia-color-text-link`, on `:root` or any ancestor. Primitives have no public name: the groups marked `$extensions.ia.tier: "primitive"` (the palette and the numeric scales for space, type, radius, motion and local z-index) build as plain values, so setting `--ia-color-palette-navy-700` or `--ia-space-2` on a page changes nothing. Override the semantic role instead, and use the semantic roles (`text`, `surface`, `border`, `action`, `status`, ...) in components, not the palette. A subgroup or token can opt back out with `"tier": "semantic"`.

The 1.x `--ia-theme-*` color and font hooks still work. A token that replaces one names it in `$extensions.ia.legacy`, and its alias reads the token's public name first, then the hook, then the default:
```
--ia-color-text-link--: var(--ia-color-text-link, var(--ia-theme-link-color, var(--ia-color-palette-blue-600--)));
```
New overrides use the `--ia-*` names. The `--ia-theme-*` hooks for sizes (button height, icon width and the rest) stay in `themeStyles`.

For a dark surface, add the `ia-inverse` class, either inside the shadow root or on the element itself. It re-points these aliases to values that clear contrast on dark backgrounds: the primary, secondary and link text; the default and strong borders, and the control, card, divider and table borders built on them; the focus ring and band; the page and raised surfaces; the hover overlay; and the soft selected tier. Every other alias keeps its value, including the danger, disabled and status colors, which are chosen for light surfaces. It reaches only that element's own shadow root: a nested elements component sets its aliases afresh, so it needs the class too. Inside a shadow root it flips only what reads the `--ia-*--` aliases directly; on the element itself (`:host(.ia-inverse)`), the `--ia-theme-*` defaults built on them flip as well.

Length tokens are px at the browser's default font size. Each group of lengths in `tokens/tokens.json` sets `$extensions.ia.scale`: `true` builds as `calc(N * var(--ia-unit, 1px))`, `false` as plain px, and a length outside either fails the build. A length in a scaling group has to be a single px value. `src/themes/build-tokens.node.test.ts` covers each of these checks, and the tier and legacy rules. `src/themes/tokens.node.test.ts` checks every color pairing the system recommends against its WCAG contrast minimum, so a token change that breaks one fails the tests.

##### Using the tokens outside elements

`tokenStyles` is published, so a Lit component in another package can use the same tokens:
```
import { tokenStyles } from '@internetarchive/elements/themes/tokens';
...
static styles = [tokenStyles, css`...`];
```

- **Read** the semantic aliases and the scale aliases (space, font size, weight and line height, radius, motion). Their names are stable. Their values can be retuned in a minor release.
- **Don't read** the palette (`--ia-color-palette-*--`), legacy color (`--ia-color-legacy-*--`) or local z-index (`--ia-z-index-local-*--`) aliases. They're internal and can be renamed or removed.
- **Override** semantic tokens only, by their public names.
- Importing the module sets `--ia-unit` for the page: it adds a hidden probe element to `<html>`, a ResizeObserver on it and one adopted stylesheet.

#### Setting up styles

1. In the component's CSS, include the elements-wide `themeStyles` defaults

```
import themeStyles from '@src/themes/theme-styles';
...
static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
```

2. Check the theme styles and the [design tokens](#design-tokens) to see if an existing variable exists you can use as a default, i.e. for an error message color you could use `--color-danger` if no variable exists but the style you want seems fairly reusable, see [Creating a new theme style](#creating-a-new-theme-style) below. If the variable is _not_ reusable, see [Non-reusable styles](#non-reusable-styles) below.
3. In the component, create a private CSS variable in the top-level `:host` section to make your chosen variable obvious to consumers, and then use this private variable wherever you need the value

```
css`
  :host {
      --color-danger--: var(--color-danger);
   }

   .error-msg {
      color: var(--color-danger--);
```

4. In the component's story, add the variable you chose in its full `ia-theme-` form, with its default fallback value, to the story `styleInputData`

```
const styleInputSettings: StyleInputSettings[] = [
  {
    label: 'Error color',
    cssVariable: '--ia-theme-color-danger',
    defaultValue: '#b8161c',
    inputType: 'color',
  },
```

#### Creating a new theme style

While working on a component, you may realize that a customizable style you need doesn't already have an associated variable in `theme-styles.ts`. If this happens, you can follow the following steps to add one:

1. Select a rational default value for the style from the [design tokens](#design-tokens), snapped to the nearest token in the role that fits (a literal that stays needs a comment saying why), and add it to the defaults section at the top of the file:

```
--default-font-size-xs: var(--ia-font-size-xs--); /* 11px */
```

2. Name the variable and add it to the adjustable styles list with the following structure:

```
--font-size-xs: var(--ia-theme-font-size-xs, var(--default-font-size-xs));
```

3. Use the variable as needed in your component and its story, following the steps in the [Setting up styles](#setting-up-styles) section

#### Non-reusable styles

If you have a variable that you want to make customizable but you're sure is only applicable for this component and wouldn't be of use elsewhere, you can add it as a private variable to `:host`, setting an explicit fallback within the component and prefixing it with the component to avoid variable overlap.

```
--my-component-max-height--: var(--my-component-max-height, 250px);
```

#### Other styles

For any styles that you won't be exposing to consumers via the story, you can proceed as usual, but we recommend adding a named `part` to areas of the component, such as nested elements, you imagine someone may want to further style directly.

```
<div class="indicator">
  <ia-status-indicator
    part="status-indicator"
    .mode=${this.validationStatus}
  ></ia-status-indicator>
</div>
```

### Localization

Wrap user-facing text in `msg()` from `@lit/localize`, inside `render()` or a getter it calls. The first argument has to be a literal: a string, `` str`...${x}` `` when it has an expression, or `` html`...` `` when it has markup.

- Decorate any element that renders a `msg()` with `@localized()`, so it re-renders when the app switches language. That includes one rendering a getter that calls `msg()`, like `TranscriptEntryConfig.displayText`.
- Don't resolve `msg()` ahead of render. At module scope or in a static field it's fixed at import, and as a property default it's fixed when the element is created. For a text property with a default, leave the property unset and fall back when rendering: `aria-label=${this.label ?? msg('Search')}`.

This package never calls `configureLocalization`. `@lit/localize` can only be configured once per page, so the app owns that call and loads one bundle holding its own messages and ours. We publish our translations for the app to merge in:

```zsh
pnpm run strings:extract   # add new msg() strings to xliff/<locale>.xlf
# translate the empty <target>s in xliff/<locale>.xlf
pnpm run strings:build     # write src/locales/<locale>.ts
```

Commit all three: the XLIFF, the generated module and the source change.

#### What gets published

`@internetarchive/elements/locales/<locale>.js` exports `templates`, the same shape `lit-localize build` writes in runtime mode: an object keyed by message id (a hash of the English source) whose values are what `loadLocale` returns. It only holds messages that have a translation. A message with no translation is left out instead of falling back to English, so merging it can never override another package's or the app's translation of the same text.

To merge it, an app spreads it under its own templates, app last so the app wins a conflict:

```ts
import { templates as elements } from '@internetarchive/elements/locales/es.js';
import { templates as app } from './app-es';

export const templates = { ...elements, ...app };
```

The XLIFF in `xliff/` is where translations are edited. It isn't published.

#### Drafting and reviewing translations

`pnpm run i18n:status` lists each locale's missing translations and the drafts still waiting on a native speaker. CI runs it on every PR and only warns.

To fill the gaps:

```zsh
pnpm run i18n:draft --locale es --export pending.es.json   # extract, then write {id: text} for the missing strings
pnpm run i18n:draft --locale es --from translations.es.json # write translations of the same shape
```

`{0}` tokens are placeholders and have to stay in the translation. A unit that loses one is skipped and reported. Written translations are drafts, saved as `<target state="needs-review-translation">`.

A native speaker reviews each draft, fixes the `<target>` if needed, and sets `state="final"` (or deletes the attribute). Don't ship a language to everyone before its drafts have been reviewed.

#### Weblate

Translators work in Weblate (translate.archive.org, project `archiveorg`), not in this repo. The files live in [archiveorg-i18n](https://github.com/internetarchive/archiveorg-i18n) under `elements/<locale>.xlf`.

- **Source strings go out on merge to `main`.** The `i18n-source-sync` workflow runs `pnpm run i18n:sync`, which adds new strings to archiveorg-i18n, updates changed ones and removes deleted ones. It leaves existing translations and Weblate's formatting alone. Run it with `I18N_SYNC_DRY_RUN=1` to see what it would push. It needs the `I18N_REPO_TOKEN` secret.
- **Translations come back before a release.** Run the `i18n-pull` workflow, or `pnpm run i18n:pull` locally, and review the PR. The pull checks every file first (valid XLIFF, same placeholders as the source, no markup) and keeps the committed file for any locale that fails. It then runs `strings:build`. `pnpm run i18n:pull -- <branch-or-sha> --strict` pulls a specific ref and fails if any locale was skipped.

To add a language, add its code to `targetLocales` in `lit-localize.json`, run `pnpm run strings:extract` to create `xliff/<locale>.xlf`, draft it as above, then run `pnpm run strings:build`.

## Icons

SVG sources live in `icons/<kebab-name>.svg`. To add one, drop the file in that folder and run `pnpm run icons` (`build`, `dev`, `typecheck` and `test` run it for you). The root `<svg>` needs a `viewBox`. The build fails on a name that isn't kebab-case, a duplicate, or a missing `viewBox`. It writes `src/icons/` (gitignored), one `.ts` and one `.svg` per icon.

```ts
import { html } from 'lit';
import search from '@internetarchive/elements/icons/search';

html`<button>${search} Search</button>`;
```

Outside lit, use the raw file at `@internetarchive/elements/icons/search.svg`.

To see every icon, run `pnpm run dev` and open the Icons entry (`ia-icon-gallery`) in the demo. It lists each icon with its import line, and is built from `icons/`, so a new icon appears with no extra work.

The offshoot assets were ported from offshoot commit `a6199f5db22d3908d856033da8bfa8777867d86c`.

`ia-topnav` and `ia-wayback-search-form` render the `topnav-*` icons.

The collection-browser icons were ported from `@internetarchive/collection-browser@4.8.0`.

The BookReader icons were ported from `@internetarchive/bookreader@5.0.0-87`.

- **Decorative by default.** The root `<svg>` has `aria-hidden="true"` and `focusable="false"`. If an icon is the only content of a control, label the control (`aria-label`), or wrap the icon in an element with `role="img"` and an `aria-label`.
- **Color and size.** Icons are filled with `currentColor` and sized `1em` by `width`/`height` on the root, so they follow the surrounding text. Set `font-size` or override `width`/`height` in CSS to resize.
- **Lint.** `pnpm run lint` (and CI) runs `scripts/lint-icons.mts` over the sources, or run it alone with `pnpm run icons:lint`. Each icon needs a `viewBox` and no `width`/`height` on the root, only `currentColor`, `none` or `url(#...)` for `fill`, `stroke` and `stop-color` (attribute, inline `style` or `<style>`), no `id` attributes (they'd collide when icons share a page), and no `<script>`, `on*` handlers, `<foreignObject>` or external `href`. A logo that needs its own colors goes in `icons/.multicolor`, one icon name per line (`#` for comments). Listed icons are exempt from the color and `id` rules only. A listed icon still gets `currentColor` painted by the build's root `fill`, so give each of its shapes an explicit `fill`.
- **Used by.** `ia-item-navigator`, `ia-status-indicator`, `ia-combo-box`, `ia-dropdown-search-bar` and `ia-scrubber-bar` draw their icons from this folder. Recolor one with `color`, since the glyph paints with `currentColor`.
- **iaux-icons.** The `@internetarchive/icon-*` set (the `ia-icons` package) lives here too, ported from version 1.4.1. `bookmark` is split into `bookmark`, `bookmark-hollow`, `bookmark-plus` and `bookmark-minus`, one per state of the old element. Icons that keep their own colours (payment brands, `calendar`, `credit-card`, `info`) are listed in `icons/.multicolor`.
- **No barrel.** There's deliberately no `icons/index`. Every icon is its own module, so a page that imports one loads one.
- **`sideEffects`.** `package.json` lists the trees that do work at import time (`dist/src/elements/**`, `dist/src/labs/**`, `dist/src/locales/**`). Elements register themselves when imported, so a package-wide `"sideEffects": false` would let a bundler drop `import '@internetarchive/elements/ia-button/ia-button'`. Everything else, including `dist/src/icons/**`, is safe to tree-shake. `src/utils/icons-bundle.node.test.ts` bundles the built package to check both.

## Adding a Service

A service is code that renders nothing: an API client, a parser, a cache. It lives in `src/services`, one directory per service, and is published next to the elements.

```
src
- services
  - foobar-service // the name of the service
    - foobar-service.ts // the entry point consumers import
    - foobar-service.test.ts // the service's tests
    - foobar-service-story.ts // the demo page for it
```

Consumers import it by its own subpath, same as an element: `@internetarchive/elements/services/foobar-service/foobar-service`. The `./services/*` export maps to `dist/src/services/*.js`.

- **Tests** run with the rest, in vitest browser mode (real Chromium). Anything that needs the network gets a fake backend or fetch so the test runs offline.
- **No tag name.** There's no custom element to register, so nothing goes in `HTMLElementTagNameMap` and the services are named after what they are, not `ia-`.
- **Demo.** A service has no UI, so its story is a small console: inputs, a Run button, and the result. It follows the same `-story.ts` naming so `demo/app-root.ts` finds it.
- **Migrating one in.** Port it from the latest version on npm, not a local clone, and say which version in the ticket.

## Download URLs

File names in an item can contain `#`, `?`, `%`, spaces, non-Latin characters and subfolders, so a `/download/` URL has to be encoded one path segment at a time. `downloadUrl(identifier, fileName, baseHost = 'https://archive.org')` does that:

```ts
import { downloadUrl } from '@internetarchive/elements/utils/download-url/download-url';

downloadUrl('my-item', 'slides #2/page 1?.jpg');
// https://archive.org/download/my-item/slides%20%232/page%201%3F.jpg
```

The package also ships an ESLint rule that flags a string or template literal containing `/download/`. To use it in another repo:

```js
import elements from '@internetarchive/elements/eslint-plugin';

export default [
  {
    plugins: { elements },
    rules: {
      'elements/no-hand-built-download-url': 'error',
      'elements/no-window-globals': 'error',
    },
  },
];
```

`no-window-globals` flags code that reaches into `window` (or `globalThis` / `self`) for dependencies or shared state: reading or writing a property that isn't a standard browser API, casting `window` to anything but `Window` or `typeof globalThis`, and adding to the `Window` interface or declaring a `var` in a `declare global` block. Pass the dependency in as a property or argument, or import it. A third-party script that only exposes a global goes in one adapter module with an `eslint-disable` comment saying why. The allowed names are generated from TypeScript's DOM lib (`node scripts/generate-window-members.mjs`).

## Component Inventory

To kickstart our library, we are going to take inventory of what already exists
and can be ported, repurposed, or deprecated in favor of the single, common solution
we are building here.

Below is a list of Lit web components that developers across the Internet Archive
have built thus far for their respective teams.

### Button

- **ads-button** - 3 varieties, a few CSS params, and borderless styles. [@jeffwklein][jeffwklein]
  [(link)](https://github.com/internetarchive/ads-common/blob/d1dbdd0b137b54b871f1ed41a54e4256af2abaee/packages/ads-button/src/ads-button.ts)
- **ia-button** - Many CSS-based style variations, plus loading and disabled state support, including optional custom loading message. Point: [@rebecca-shoptaw][rebecca-shoptaw]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/ia-button.ts)

### Table

- **ads-table** - Sortable columns, arrow key navigation, and
  multiselect support. [@jeffwklein][jeffwklein]
  [(link)](https://github.com/internetarchive/ads-common/blob/d1dbdd0b137b54b871f1ed41a54e4256af2abaee/packages/ads-table/src/ads-table.ts)

### Modal

- **modal-element (vault)** - Latest modal for ADS, globally in use on Vault site. (ignore ads-modal) [@jeffwklein][jeffwklein]
  [(link)](https://git.archive.org/dps/vault-site/-/blob/fe99de1d53c62f426b1d6b70cc100321d651a9aa/frontend/src/modals/generic-modal.ts#L58)
- **iaux-modal-manager** - Finicky but powerful modal manager with a number of config options. Point: likely [@latonv][latonv]. [(link)](https://github.com/internetarchive/iaux-modal-manager)

### Tree

- **ads-tree (vault)** - Basic tree component, CSS animation arrow rotation on folder expansion,
  powers Vault file explorer, has material-UI icon dependency. [@jeffwklein][jeffwklein]
  [(link)](https://git.archive.org/dps/vault-site/-/blob/fe99de1d53c62f426b1d6b70cc100321d651a9aa/frontend/src/web-components/ads-tree.ts)

### Card

- **ads-card (vault)** - Very basic card component, in use in Vault a couple places. [@jeffwklein][jeffwklein]
  [(link)](https://git.archive.org/dps/vault-site/-/blob/fe99de1d53c62f426b1d6b70cc100321d651a9aa/frontend/src/web-components/ads-card.ts)
- **ia-image-card** - Simple component to display an image as a card, with an optional overlay color, hover-title, and on-click link. Used by various custom collections such as [Democracy's Library](https://archive.org/details/democracys-library). Point: [@rebecca-shoptaw][rebecca-shoptaw]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/ia-image-card.ts)

### Toggle Switch

- **ads-toggle-switch (vault)** - Nice toggle switch with CSS animation moving toggle back and forth. [@jeffwklein][jeffwklein]
  [(link)](https://git.archive.org/dps/vault-site/-/blob/fe99de1d53c62f426b1d6b70cc100321d651a9aa/frontend/src/web-components/ads-toggle-switch.ts)
- **toggle-switch (UX team)** - Toggle switch with screen-reader support and a lot of CSS customization options. Point: [@latonv][latonv] & [@nsharma123][nsharma123]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/toggle-switch.ts)
- **ia-password-toggle** - Intended for password inputs but definitely extensible, renders an eye open/closed icon that switches the type of any input passed in from `text` to `password` and back. Point: [@rebecca-shoptaw][rebecca-shoptaw]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/ia-password-toggle.ts)

### Icons

- Vault ([@jeffwklein][jeffwklein]) uses [material-web](https://github.com/material-components/material-web)'s `md-icon` font-based icon system. This project is
  unfor tunately in maintenance mode, but it nevertheless works well for Lit 3.
- **ia-icon** - Icon designed to remove need for CSS-filtering, inherits current color by default and can inherit custom color via `color: ` or CSS variable. Point: [@rebecca-shoptaw][rebecca-shoptaw]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/ia-icon.ts)
- **iaux-icons** - Icon monorepo that also exports an `ia-icon`. Hopefully the `ia-icon` above can be folded into this one either by adding both to the library or using a library-hosted component within the icons repo. Point: [@iisa][iisa] & [@jbuckner][jbuckner]? [(link)](https://github.com/internetarchive/iaux-icons)
- **ia-icons** - Another icon repo, this one with separate widgets for individual icons, i.e. `ia-icon-video`. Hopefully all three icon implementations here can be somehow standardized/combined in the new world. Point: [@traceypooh][traceypooh]. [(link)](https://github.com/internetarchive/ia-icons)

### Library (non-rendering)

- **ads-library** - Includes: Helpful `fetch()` abstraction, data formatters, event abstractions,
  a place for common code dependencies within the broader component library. [@jeffwklein][jeffwklein]
  [(link)](https://github.com/internetarchive/ads-common/tree/d1dbdd0b137b54b871f1ed41a54e4256af2abaee/packages/ads-library/src)

### Carousel

- **basic-carousel (UX team)** - Transforms any slotted content into a fully functioning carousel, including nav button showing/hiding, pagination-style-snapping, and custom arrow BG colors. Point: [@rebecca-shoptaw][rebecca-shoptaw]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/basic-carousel.ts)

### Divider

- **ia-text-divider** - Lightweight component to handle styling/rendering for the big ---OR--- divider used on i.e. the account settings page, can use custom text instead of `OR` if desired. Point: [@rebecca-shoptaw][rebecca-shoptaw]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/ia-text-divider.ts?ref_type=heads)

### Banner

- **alert-banner (UX team)** - Straightforward banner component with 3 urgency levels and an optional close button. Point: [@jbuckner][jbuckner]. [(link)](https://git.archive.org/www/offshoot/-/commits/main/src/widgets/alert-banner.ts)

### Input

- **ia-otp-input (UX team)** - Complex little component to handle rendering a 6-box OTP input. Autofocuses first input, hops between inputs, supports pasting, autocomplete, a custom number of boxes and a custom allowed-characters regex (defaults to numeric-only). Used i.e. in the `Email me a code` modal on the [account settings](https://archive.org/account/settings) page. Point: [@rebecca-shoptaw][rebecca-shoptaw]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/otp/ia-otp-input.ts)
- **ia-clearable-text-input** - Text input with a clear button and substantial a11y support. Point: [@latonv][latonv]. [(link)](https://github.com/internetarchive/iaux-clearable-text-input/blob/main/src/ia-clearable-text-input.ts)

### Menu

- **ia-dropdown** - Supports various customized dropdown menu use cases. Point: [@latonv][latonv]. [(link)](https://github.com/internetarchive/iaux-dropdown)

### Infinite Scroller

- **infinite-scroller (UX team)** - Supports virtualized buffered scrolling of large lists. Point: [@latonv][latonv]. [(link)](https://github.com/internetarchive/iaux-infinite-scroller)

### Histogram

- **collection-histogram (UX team)** - Histogram component, only used on collection pages at the moment, but the component is fairly general already. Point: [@latonv][latonv]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/scenes/collection-page/components/histograms/collection-histogram.ts)
- **histogram-date-range (UX team)** - Date range component for histogram, which we might explore consolidating with the above. Point: [@latonv][latonv]. [(link)](https://github.com/internetarchive/iaux-histogram-date-range)

### Activity Indicator

- **ia-activity-indicator** - SVG-based circular activity indicator with two mode options, used in `ia-button` and throughout site. Point: [@jbuckner][jbuckner]. [(link)](https://github.com/internetarchive/iaux/blob/master/packages/ia-activity-indicator/src/ia-activity-indicator.ts)
- **circular-activity-indicator (UX team)** - Variation on the IA activity indicator with CSS variable customization. Point: [@jbuckner][jbuckner]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/activity-indicators/circular-activity-indicator.ts)
- **horizontal-activity-indicator (UX team)** - Horizontal page-wide activity indicator, relies on the `sharedResizeObserver` which we'd need to convert and generalize as well. Point: [@jbuckner][jbuckner]. [(link)](https://git.archive.org/www/offshoot/-/blob/main/src/widgets/activity-indicators/horizontal-activity-indicator.ts)

### Responsiveness Helpers

- **SharedResizeObserver** - Could be made into a more declarative component similar to [what Shoelace has done](https://shoelace.style/components/resize-observer). I.e., the component itself manages attaching/detaching the shared observer instance from its slotted children as part of its lifecycle, so that we don't have to repeat that logic all over our other components. Used by horizontal activity indicator and carousel. Point: [@latonv][latonv]. [(link)](https://github.com/internetarchive/iaux-shared-resize-observer)

### Accessibility Helpers

- **ia-sronly** - Importable CSS class to quickly style screen-reader-only text. Point: [@nsharma123][nsharma123]. [(link)](https://github.com/internetarchive/iaux/blob/master/packages/ia-styles/src/ia-sronly.ts)

<!-- URLs for GitHub @s, in alphabetical order -->

[iisa]: https://github.com/iisa
[jbuckner]: https://github.com/jbuckner
[jeffwklein]: https://github.com/jeffwklein
[latonv]: https://github.com/latonv
[nsharma123]: https://github.com/nsharma123s
[rebecca-shoptaw]: https://github.com/rebecca-shoptaw
[traceypooh]: https://github.com/traceypooh
