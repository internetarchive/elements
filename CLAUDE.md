# elements

A web component library from the Internet Archive, published as
`@internetarchive/elements`. See [README.md](README.md) for installation, usage,
adding a component, styling, and the component inventory.

Node 24+ and pnpm 12+. Use pnpm, never npm or yarn.

```zsh
pnpm install
pnpm run dev        # demo at the vite dev server
pnpm run test       # vitest in real chromium
pnpm run lint       # eslint + prettier --check
pnpm run typecheck  # tsc --noEmit
```

Design-token lengths don't depend on the page's root font size: they're px at
the browser's default 16px, and the ones marked `scale` grow with the user's
font-size setting through `--ia-unit` (`src/themes/unit.ts`). Components don't
use `rem`. The demo and the stories do, sized for archive.org's 10px root
(offshoot's `html { font-size: 10px }`), so the demo and the browser tests set
that root.

Design tokens live in `tokens/tokens.json`, the source of truth for colors, type,
spacing and the rest. `src/themes/tokens.ts` is generated from it and gitignored;
components read tokens as aliases (`var(--ia-color-text-primary--)`) via
`themeStyles`, which includes `tokenStyles`. `tokenStyles` is also published as
`@internetarchive/elements/themes/tokens`. See README "Design tokens".

Every component, new or ported, takes its colors and sizes from the tokens: snap
a value to the nearest token in the role that fits, and keep the component's own
custom properties as hooks in front of the token. A literal that stays needs a
comment saying why (SVG artwork, a third-party iframe, a layout width no scale
covers).

The design system's docs are in `docs/`, and the demo's pages for them (every
`*.html` at the root besides `index.html`, plus `demo/docs/`) are demo-only. See
[docs/README.md](docs/README.md).

CI runs `lint`, `typecheck`, `test` and `quality` as separate jobs. Nothing but `typecheck`
checks types: vitest transpiles without checking and eslint isn't type-aware
here, so run it before pushing rather than finding out from the PR.

## Code quality

The `quality` CI job measures ESLint errors and warnings (including complexity
and function-size limits), explicit `any`, `@ts-ignore`-style directives,
`eslint-disable` comments and duplicated lines. The numbers live in
`quality-baseline.json`. Run it locally with `pnpm run quality`.

- A PR can't make any number worse. That fails the job.
- Leave each PR a bit better: improve at least one number, even by one. The job
  summary says whether the goal was met and lists a few easy wins in the files
  you touched. Missing the goal doesn't block the PR.
- When a number improves, run `pnpm run quality:baseline` and commit the new
  `quality-baseline.json` in the same PR. The job also fails if the baseline is
  looser than the code, so it only ever tightens.

## Backwards compatibility

Try really hard to keep every change backwards compatible. Consumers
(offshoot, collection-browser, petabox, the iaux repos) take this package with a
`^1.x` range and don't get to review what a minor release changes.

- **Within a major version, changes are additive only.** A new field on a type
  the library returns is fine. A new required field on a type consumers build
  (mocks, object literals) and a new required method on an interface consumers
  implement both break their typecheck. Make them optional, or put them on a new
  interface that extends the old one. 1.6.0 added `patchMetadata` and
  `updateMetadataField` to `MetadataServiceInterface` and broke every
  implementer. 1.6.1 moved them to `MetadataWritableServiceInterface`.
- **Don't remove or rename exports, props, attributes, events, CSS custom
  properties or tag names.** Deprecate them instead: add a JSDoc `@deprecated`,
  log a console warning where that makes sense, and keep them working.
- **Check the consumers before a release.** Look for anything the change breaks
  in offshoot, collection-browser, petabox `ia-reviews` and the iaux repos.
  A prerelease installed in the real consumer is the best check (see
  "Migrating a package in").
- **A real breaking change needs a major version and the team's sign-off.**
  Release notes call out any type-level change, even a small one.

## Publishing

Publishing is driven entirely by **GitHub Releases**. Publishing a release fires
[.github/workflows/npm-publish.yml](.github/workflows/npm-publish.yml), which runs
`pnpm test` and then publishes to npm.

Never run `npm publish` by hand. The workflow uses npm trusted publishing over
OIDC and there is no npm token anywhere, so a publish can only come from the
workflow. A manual publish also lands with no provenance attestation, which is
how you tell the two apart after the fact:

```zsh
curl -s https://registry.npmjs.org/@internetarchive%2Felements/<version> \
  | python3 -c "import json,sys; print('provenance:', bool(json.load(sys.stdin)['dist'].get('attestations')))"
```

### The prerelease flag picks the dist-tag

That is the entire mechanism, and it is the part most easily gotten wrong:

| How the release is published | What the workflow runs                 | dist-tag |
| ---------------------------- | -------------------------------------- | -------- |
| Set as a pre-release         | `npm publish --provenance --tag alpha` | `alpha`  |
| Set as the latest release    | `npm publish --provenance`             | `latest` |

`latest` is what every unpinned or caret install resolves to. Publishing a
release without the prerelease flag set puts that code in front of every
consumer, so the flag is not cosmetic.

### The version comes from package.json, not the tag

The workflow bumps nothing. It checks out the released commit and publishes
whatever `package.json` says, so the tag name and the version have to agree.

Always bump with `pnpm version`, which edits `package.json`, commits, and creates
the matching tag in one step. The commit message is the bare version (`0.2.13`)
while the tag carries a `v` prefix (`v0.2.13`) from npm's default
`tag-version-prefix`, so the prefix comes from npm, not from the commit. Never
hand-write a tag.

### Prerelease, from a feature branch

Prereleases exist so a consumer (offshoot, bookreader) can pin real code from an
unmerged branch. Use the ticket key as the preid:

```zsh
pnpm version prerelease --preid=webdev-1234   # 0.2.12 -> 0.2.13-webdev-1234.0
git push && git push --tags
gh release create v0.2.13-webdev-1234.0 \
  --prerelease \
  --title v0.2.13-webdev-1234.0 \
  --notes "Prerelease of <what> for <consumer>. From PR #NN, not yet merged."
```

Re-running the same `pnpm version prerelease --preid=webdev-1234` increments the
counter (`.0` to `.1`), so a second round is the same three commands again.

The consumer pins the exact version, never a range:

```json
"@internetarchive/elements": "0.2.13-webdev-1234.0"
```

### Release, from main only

**A final version only ever comes off `main`.** A feature branch may publish a
prerelease and nothing else. A final is what `latest` points at, so it comes from
merged, reviewed code or not at all.

The version bump is its own PR, titled after the version (`v0.2.12 (#74)`), so
`package.json` already carries the new number by the time it lands on `main`.
Don't run `pnpm version` on `main`: that would bump a second time and push an
unreviewed commit. Once the bump PR has merged, tag its squash commit and cut the
release from that tag:

```zsh
git checkout main && git pull
git tag v0.2.13 && git push origin v0.2.13
gh release create v0.2.13 --latest --generate-notes --title v0.2.13
```

Publishing the release is what triggers `npm-publish.yml`, so nothing gets run
by hand after this.

### Republishing the design-system artifact

After a release that changes `tokens/`, `docs/` or a component, republish the
org's design-system artifact (ask the web team for its link). It's the org
default for Claude's decks and designs, so a stale copy spreads.

`pnpm run design-system` builds its files into `temp/design-system-artifact/`,
with the version and commit in their README and headers.
[scripts/design-system-artifact/README.md](scripts/design-system-artifact/README.md)
covers publishing them, stamping the artifact's `lastChange` note, and adding a
component.

- **Every component gets a preview.** A component left out is a gap that
  designs fill by guessing. When one needs a service a preview can't reach
  (Braintree, the lending API, item files, a `<modal-manager>`), preview it over
  mocks instead of dropping it. Start from the repo's own test helpers and story
  data (`braintree/test-helpers/`, the `*-story.ts` demo data), put the mocks in
  the build's `mocks.ts` (they land on `IADesignSystem.demo`), and say in the
  component's README what is mocked and what a real page supplies.
- **Previews make no network requests.** Draw images as SVG data URLs and answer
  fetches locally. Nothing from archive.org or a payment SDK loads in an artifact.
- **Show each component on the surface it's drawn for.** The player parts and the
  image viewer are drawn for `--ia-color-surface-theater`, and look broken on white.
- **Check every preview in a browser before publishing:** no runtime errors, no
  requests off the page. The build's `test/index.html` loads them all and lists
  each one's errors.

### Gotchas

- **A failing test blocks the publish.** `pnpm test` runs first. If the GitHub
  release exists but npm never gained the version, read the workflow run before
  cutting anything new.
- **Tag explicitly, then push the tag, before `gh release create`.** `gh` will
  create a missing tag itself, but at whatever `main` is on the server at that
  moment. Tagging locally pins the release to the commit you actually checked
  out, and `--generate-notes` resolves the tag server-side so it has to be pushed
  first.
- **A version can never be republished.** npm rejects a duplicate, so a botched
  publish needs a new version number rather than a retry.
- **`canary` and `rc` dist-tags are stale.** They point at old prereleases from
  manual publishes. The workflow only ever writes `alpha` and `latest`. Don't add
  more dist-tags.
- **Every final release must be tagged.** The tag is the only durable pointer from
  an npm version back to its source commit. `0.2.12` is the cautionary case: it
  sits on npm with no tag, no GitHub release, and no provenance, because it was
  published by hand. There is no way to attach any of those to it after the fact.

## Migrating a package in

Port from the version consumers actually install, never from whatever a local
clone of the source repo happens to be on. Those clones are reference copies
nobody pulls, so a stale one is the default. Ask the registry instead:

```zsh
npm view @internetarchive/<pkg> version                        # what `latest` is
npm view @internetarchive/collection-browser dependencies      # what a consumer pins
```

Check the consumers too, not just `latest` — one of them may pin something newer.
Then work from the source for that exact version: either the matching tag in a
freshly fetched clone (`git fetch --tags`), or, if the clone's tags lag the
registry, the published tarball (`npm pack @internetarchive/<pkg>@<version>`),
which needs no clone at all.

Re-derive the element from the upstream source and re-apply the elements-specific
changes on top (tag and class rename, `customElement` from `@src/utils/custom-element`,
shared types into `models.ts`, elements' own `ia-status-indicator` in place of a
standalone one, and its styles on the design tokens). Hand-patching an older copy forward loses things quietly. Where
upstream has already fixed a bug you also hit, take upstream's fix: that's what the
consumers are tested against.

**Record the source version in the ticket**, e.g. "ported from
`histogram-date-range@1.4.2`". A reviewer can check a number that's written down
and can't check one that isn't.

Then prove it before calling the migration done: publish a prerelease, install it
in the real consumer, and typecheck there. That is what catches a missing export.

WEBDEV-9121 is the cautionary case. It ported `histogram-date-range` 1.3.1 from a
stale checkout while collection-browser depended on `^1.4.2`, dropping five upstream
commits including two props the consumer uses. It also re-fixed a bug upstream had
already fixed, and added a workaround upstream had already made unnecessary. None of
it surfaced until the alpha was installed in collection-browser.

## Worktrees

Feature work happens in a worktree, never on `main` in the primary checkout:

```zsh
git worktree add .claude/worktrees/WEBDEV-1234-short-description \
  -b WEBDEV-1234-short-description origin/main
```

`.claude/worktrees/` is gitignored. Bring a branch up to date by merging `main`
in, not rebasing: this repo squash-merges, so the merge commit collapses anyway.
