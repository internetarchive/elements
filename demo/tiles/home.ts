import { html, nothing, type TemplateResult } from 'lit';
import { html as staticHtml, literal } from 'lit/static-html.js';
import { repeat } from 'lit/directives/repeat.js';

import type { NavTier } from '../nav-groups';
import { TILE_EXAMPLES } from './tile-examples';
import './tile-preview';

export interface TileEntry {
  tag: string;
  name: string;
  /** The hash fragment that opens it, without the `#`. */
  id: string;
  labs: boolean;
  service: boolean;
}

/** A tile, with the group's name over it when it's the group's first. */
function renderTile<T extends TileEntry>(
  entry: T,
  group: string | undefined,
  first: boolean,
): TemplateResult {
  const example = TILE_EXAMPLES[entry.tag];
  const tag = group ? literal`h4` : literal`h3`;
  return html`
    <li class="ia-tile" data-tag=${entry.tag}>
      ${group
        ? first
          ? html`<h3 class="ia-group-name">${group}</h3>`
          : html`<div class="ia-group-name" aria-hidden="true"></div>`
        : nothing}
      <div class="ia-card">
        <demo-tile-preview
          .tag=${entry.tag}
          .example=${example}
        ></demo-tile-preview>
        <div class="ia-tile-text">
          ${staticHtml`<${tag} class="ia-tile-name">
            <a href="#${entry.id}">${entry.name}</a>
          </${tag}>`}
          <code class="ia-tile-tag">&lt;${entry.tag}&gt;</code>
          ${example
            ? html`<p class="ia-tile-blurb">${example.blurb}</p>`
            : nothing}
        </div>
      </div>
    </li>
  `;
}

/**
 * The home page's tiles, in one grid per section. Groups run on from each
 * other, so a row is never left part empty between them, and each is named
 * over its first tile. Without group names (the A–Z order) the tile names sit
 * one heading level higher.
 */
export function renderTiles<T extends TileEntry>(
  tiers: readonly NavTier<T>[],
): TemplateResult {
  return html`${tiers.map(tier => {
    const tiles = tier.groups.flatMap(group =>
      group.entries.map((entry, i) => ({
        entry,
        group: group.name,
        first: i === 0,
      })),
    );
    return html`
      <section class="ia-tier">
        <h2>${tier.heading}</h2>
        <ul
          class="ia-tiles ${tiles.every(t => t.entry.service)
            ? 'ia-tiles-code'
            : ''}"
        >
          ${repeat(
            tiles,
            t => t.entry.tag,
            t => renderTile(t.entry, t.group, t.first),
          )}
        </ul>
      </section>
    `;
  })}`;
}
