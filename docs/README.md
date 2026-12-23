# Design system docs

The archive.org design system, moved here from the style guide repo so that the
components and the system they implement live together.

| Path | What it is |
| --- | --- |
| [foundations/](foundations/) | Principles, color, type, spacing, radius, elevation, motion, layout, iconography, accessibility, content voice |
| [components/](components/) | One spec per component: anatomy, sizes, states, behavior, and how the element (where there is one) differs |
| [patterns/](patterns/) | Page-level patterns: page shells, forms, the item and profile pages, empty and loading states |
| [DECISIONS.md](DECISIONS.md) | Background: how the system was derived from the live site, each value it changed and why. A closed record |

The tokens themselves are in [tokens/tokens.json](../tokens/tokens.json); see the
README's [Design tokens](../README.md#design-tokens) section.

## Reading the CSS in these docs

The CSS in these docs names a token plainly: `var(--ia-space-6)`. That is how the
reference stylesheet, `demo/docs/assets/ia.css`, reads it, on a page that loads the
demo's generated `tokens.css`, which sets every token on `:root`. Elsewhere:

- **In a component,** read the alias from `tokenStyles`: `var(--ia-space-6--)`. The
  palette and the scales have no plain name there.
- **On a page of your own,** the only plain names that exist are the ones the page
  sets. The package ships no page stylesheet, so give each `var()` a fallback.

## In the demo

The demo renders the system next to the elements, as tabs:

- **Principles** reads [foundations/principles.md](foundations/principles.md).
- **Foundations** shows every token, read live from the generated stylesheet.
- **Components** is the elements themselves.
- **Specs** is the reference look for each component spec, drawn with
  `demo/docs/assets/ia.css`. It shrinks as elements land: once an element matches
  its spec, the section and its `ia.css` rules go.
- **Screens** composes whole archive.org pages from the reference CSS.
- **Icons** is the guidance for the shipped `icons/` set.
- **Playground** puts the reference CSS under the conditions it fails in: long
  content, RTL, density, dark chrome, coarse pointers.

`ia.css` and the pages under `demo/docs/` are demo-only and do not ship in the
package.

## Which components follow it

Where each element stands. "On tokens" means its colors and sizes come from the tokens; a few px values (hairlines, offsets) stay literal on purpose.

| | Elements |
| --- | --- |
| On tokens | `ia-button`, `ia-otp-form`, `ia-otp-input`, `ia-donation-thermometer` · `ia-radio-player`, `ia-waveform-progress`, `ia-scrubber-bar`, `ia-transcript-view`, `ia-playback-controls`, `ia-expandable-search-bar` · `ia-topnav` · `ia-dropdown`, `ia-dropdown-search-bar`, `ia-combo-box`, `ia-clearable-text-input`, `ia-wayback-search-form` · `ia-donation-form`, `ia-feature-feedback`, `ia-reviews`, `ia-histogram-date-range`, `ia-image-viewer`, `ia-item-navigator`, `ia-infinite-scroller` · `ia-userlist-settings`, `ia-status-indicator` |
| Partly | `ia-book-actions`, `modal-manager`: their own styles are on tokens, but the modal header colors they pass to `modal-manager`, `ModalConfig`'s default header and body colors, and the inline styles on book-actions' light-DOM modal buttons are still literal |
| Nothing to convert | `ia-icon`, `ia-sr-only-text`, `ia-audio-element`: they inherit their colors or have no styles of their own |

The donation form's light-DOM styles read the tokens by their public names, with the token's value as the fallback, since the private aliases exist only inside a shadow root. Its hosted payment fields keep literal colors: the payment provider styles them inside an iframe, which CSS custom properties can't reach.

## Changing the system

Change `tokens/tokens.json` and the spec it touches in one PR, and say why in the PR. A new color pairing goes in `src/themes/tokens.node.test.ts` so its contrast is checked, and a new length goes in a group with a scale flag or `pnpm run tokens` fails.

## Left in the style guide repo

The style guide repo also had tooling these docs mention in places: the decisions
review page and `make-decisions.mjs` that generated `DECISIONS.md`, the icon and
brand lifting scripts (`make-icons.mjs`, `make-brand.mjs`, `live-icons.json`), the
Claude Design sync and its React wrappers, and the static `design-system/` export.
None of it moved. `DECISIONS.md` is a closed record, `demo/docs/assets/icons.js` is
edited by hand, and the contrast check is `src/themes/tokens.node.test.ts`.
