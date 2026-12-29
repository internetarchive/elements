import { html, nothing, type TemplateResult } from 'lit';
import { html as staticHtml, literal } from 'lit/static-html.js';
import { repeat } from 'lit/directives/repeat.js';
import { styleMap } from 'lit/directives/style-map.js';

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

function renderTile<T extends TileEntry>(
  entry: T,
  level: 'h3' | 'h4',
): TemplateResult {
  const example = TILE_EXAMPLES[entry.tag];
  const tag = level === 'h3' ? literal`h3` : literal`h4`;
  return html`
    <li class="ia-tile" data-tag=${entry.tag}>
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
    </li>
  `;
}

/**
 * The home page's tiles, under a heading per section and per group. Without
 * group names (the A–Z order) the tile names sit one heading level higher.
 * Each group is as many columns wide as it has tiles, so short groups sit
 * side by side.
 */
export function renderTiles<T extends TileEntry>(
  tiers: readonly NavTier<T>[],
): TemplateResult {
  return html`${tiers.map(
    tier => html`
      <section class="ia-tier">
        <h2>${tier.heading}</h2>
        ${tier.groups.map(
          group => html`
            <div
              class="ia-group"
              style=${styleMap({ '--count': String(group.entries.length) })}
            >
              ${group.name ? html`<h3>${group.name}</h3>` : nothing}
              <ul
                class="ia-tiles ${group.entries.every(e => e.service)
                  ? 'ia-tiles-code'
                  : ''}"
              >
                ${repeat(
                  group.entries,
                  e => e.tag,
                  e => renderTile(e, group.name ? 'h4' : 'h3'),
                )}
              </ul>
            </div>
          `,
        )}
      </section>
    `,
  )}`;
}
