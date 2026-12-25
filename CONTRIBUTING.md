# Contributing to elements

Anyone can contribute to `@internetarchive/elements` by opening a pull request.
You don't need to be on a particular team.

This guide says where things go and what a pull request needs. The details live
in [README.md](README.md) and [CLAUDE.md](CLAUDE.md), and this page links to them
rather than repeating them, so it stays current.

If you're a coding agent, read [CLAUDE.md](CLAUDE.md) too. It has the full rules
this page summarizes.

## Where your contribution goes

| You have…                                        | Do this                                                                                                                                    |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| A bug, or something missing                      | [Open an issue](https://github.com/internetarchive/elements/issues/new).                                                                   |
| An idea you're not sure about yet                | [Start a discussion](https://github.com/internetarchive/elements/discussions).                                                             |
| A new component                                  | Build it in `src/labs/`. See [New components start in labs](#new-components-start-in-labs).                                                |
| Code with no UI (an API client, a parser)        | Add it to `src/services/`. See the README's [Adding a Service](README.md#adding-a-service).                                                |
| An icon                                          | Add an SVG to `icons/`. A logo that keeps its own colors is also listed in `icons/.multicolor`. See the README's [Icons](README.md#icons). |
| A color, size or font value components can share | Add it to `src/themes/theme-styles.ts`. See the README's [Creating a new theme style](README.md#creating-a-new-theme-style).               |
| An existing `@internetarchive` package           | Port it in. See CLAUDE.md's [Migrating a package in](CLAUDE.md#migrating-a-package-in).                                                    |

## New components start in labs

`src/labs/` is where components live while they're in development. Follow the
README's [Adding a Component](README.md#adding-a-component) for the directory
layout, naming, story, styling and localization. The demo lists anything in
`src/labs/` under "Labs 🧪". Set `labs` on the story's `story-template` so its
usage example shows the `@internetarchive/elements/labs/...` import path.

Consumers can install a labs component from
`@internetarchive/elements/labs/<tag>/<tag>`. Labs is experimental, so the
backwards-compatibility rules below don't cover it: a labs component can change
or move in any release.

A maintainer decides when a component is stable enough to graduate to
`src/elements/`. To graduate it:

1. Move its directory from `src/labs/` to `src/elements/`. The demo then lists
   it under "Production-Ready".
2. Remove `labs` from its story, so its usage example drops the `/labs` segment
   from the import path.

From then on, the backwards-compatibility rules apply to it.

## Before you open a pull request

Setup is in the README's [Development](README.md#development) section. In short:

- **Use pnpm**, never npm or yarn. Node 24+ and pnpm 12+.
- **Run the checks.** CI runs these on every pull request, but nothing runs
  them for you before you push:

  ```zsh
  pnpm run lint
  pnpm run typecheck
  pnpm run test
  pnpm run quality
  ```

- **Don't make the quality numbers worse.** The `quality` job fails if any number
  in `quality-baseline.json` gets worse. Try to improve at least one. See
  CLAUDE.md's [Code quality](CLAUDE.md#code-quality).
- **Stay backwards compatible.** Within `1.x`, changes are additive only. Don't
  remove or rename exports, props, attributes, events, CSS custom properties or
  tag names. Deprecate them instead. See CLAUDE.md's
  [Backwards compatibility](CLAUDE.md#backwards-compatibility).
- **Write tests** that describe what a person or consumer can do with what you
  added. They run in a real browser (vitest with Chromium) and sit next to the
  code (`ia-foobar.test.ts`).
- **Accessible is the floor.** Use the element that means what it does
  (`<button>` to act, `<a href>` to go somewhere, labels, landmarks) before
  adding ARIA. Every control works with the keyboard, shows focus, and has an
  accessible name. `axe-core` is already a dev dependency if you want an
  automated check.
- **Never run `npm publish`.** Releases go out only through the GitHub Release
  workflow, which maintainers run. See CLAUDE.md's [Publishing](CLAUDE.md#publishing).

## Who to ask

Brenton Cheng (website manager) and the UX team. Internet Archive staff can ask
in Slack, in `#main-site-ui`. Anyone else, open an issue or a discussion.

## License

By contributing, you agree that your contribution is licensed under the
[GNU Affero General Public License v3.0](LICENSE) (AGPL-3.0), the same license
as the rest of the project.
