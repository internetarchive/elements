import {
  css,
  html,
  LitElement,
  nothing,
  type CSSResultGroup,
  type TemplateResult,
} from 'lit';
import { property } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';

import themeStyles from '@src/themes/theme-styles';
import manifest from '../../custom-elements.json';

type Described = { name: string; description?: string };

type ManifestMember = Described & {
  kind: string;
  privacy?: string;
  static?: boolean;
  type?: { text: string };
  default?: string;
  attribute?: string;
  readonly?: boolean;
};

type ManifestEvent = Described & { type?: { text: string } };

type ManifestDeclaration = {
  tagName?: string;
  members?: ManifestMember[];
  events?: ManifestEvent[];
  slots?: Described[];
  cssProperties?: (Described & { default?: string })[];
  cssParts?: Described[];
};

/**
 * Looks up an element's entry in the Custom Elements Manifest.
 */
export function manifestEntryForTag(
  tagName: string,
): ManifestDeclaration | undefined {
  for (const module of manifest.modules as {
    declarations?: ManifestDeclaration[];
  }[]) {
    const match = module.declarations?.find((d) => d.tagName === tagName);
    if (match) return match;
  }
  return undefined;
}

/**
 * The public, settable properties of an element, with their attribute names.
 */
export function publicProperties(
  entry: ManifestDeclaration | undefined,
): ManifestMember[] {
  return (entry?.members ?? []).filter(
    (member) =>
      member.kind === 'field' &&
      !member.static &&
      member.privacy !== 'private' &&
      member.privacy !== 'protected' &&
      !member.name.startsWith('_'),
  );
}

/**
 * Renders the API tables (properties, events, slots, CSS custom properties
 * and CSS parts) for an element from the Custom Elements Manifest.
 */
@customElement('story-api-reference')
export class StoryApiReference extends LitElement {
  @property({ type: String }) elementTag = '';

  render() {
    const entry = manifestEntryForTag(this.elementTag);
    if (!entry) {
      return html`<p class="empty">No API data for this element.</p>`;
    }

    const properties = publicProperties(entry);
    const hasAny =
      properties.length ||
      entry.events?.length ||
      entry.slots?.length ||
      entry.cssProperties?.length ||
      entry.cssParts?.length;
    if (!hasAny) return html`<p class="empty">No documented API.</p>`;

    return html`
      ${this.table(
        'Properties',
        ['Property', 'Attribute', 'Type', 'Default', 'Description'],
        properties.map((p) => [
          this.code(p.name),
          p.attribute ? this.code(p.attribute) : nothing,
          p.type?.text ? this.code(this.oneLine(p.type.text)) : nothing,
          p.default ? this.code(this.oneLine(p.default)) : nothing,
          p.description ?? '',
        ]),
      )}
      ${this.table(
        'Events',
        ['Event', 'Type', 'Description'],
        (entry.events ?? []).map((e) => [
          this.code(e.name),
          e.type?.text ? this.code(this.oneLine(e.type.text)) : nothing,
          e.description ?? '',
        ]),
      )}
      ${this.table(
        'Slots',
        ['Slot', 'Description'],
        (entry.slots ?? []).map((s) => [
          s.name ? this.code(s.name) : html`<em>default</em>`,
          s.description ?? '',
        ]),
      )}
      ${this.table(
        'CSS custom properties',
        ['Name', 'Description'],
        (entry.cssProperties ?? []).map((c) => [
          this.code(c.name),
          c.description ?? '',
        ]),
      )}
      ${this.table(
        'CSS parts',
        ['Part', 'Description'],
        (entry.cssParts ?? []).map((c) => [
          this.code(c.name),
          c.description ?? '',
        ]),
      )}
    `;
  }

  private oneLine(text: string): string {
    return text
      .replace(/\s+/g, ' ')
      .replace(/^\|\s*/, '')
      .trim();
  }

  private code(text: string): TemplateResult {
    return html`<code>${text}</code>`;
  }

  private table(
    title: string,
    headings: string[],
    rows: unknown[][],
  ): TemplateResult | typeof nothing {
    if (!rows.length) return nothing;
    return html`
      <h4>${title}</h4>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              ${headings.map((h) => html`<th>${h}</th>`)}
            </tr>
          </thead>
          <tbody>
            ${rows.map(
              (row) =>
                html`<tr>
                  ${row.map((cell) => html`<td>${cell}</td>`)}
                </tr>`,
            )}
          </tbody>
        </table>
      </div>
    `;
  }

  static get styles(): CSSResultGroup {
    return [
      themeStyles,
      css`
        :host {
          display: block;
          background-color: var(--primary-background-color);
          padding: 0.5em;
        }

        h4 {
          font-size: 0.75rem;
          margin: 0.75em 0 0.25em;
        }

        .scroll {
          overflow-x: auto;
        }

        table {
          border-collapse: collapse;
          font-size: 0.78rem;
          width: 100%;
        }

        th,
        td {
          text-align: left;
          vertical-align: top;
          padding: 3px 8px 3px 0;
          border-bottom: 1px solid rgba(128, 128, 128, 0.3);
        }

        code {
          font-size: 0.75rem;
          white-space: pre-wrap;
        }

        .empty {
          font-size: 0.78rem;
          font-style: italic;
          margin: 4px 0;
        }
      `,
    ];
  }
}

/**
 * Parses a manifest `default` string ('x', true, 3) into a value, if it is a
 * plain literal.
 */
export function parseDefault(
  text: string | undefined,
): string | boolean | number | undefined {
  if (text === undefined) return undefined;
  const trimmed = text.trim();
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  const quoted = trimmed.match(/^(['"`])(.*)\1$/s);
  return quoted ? quoted[2] : undefined;
}

/**
 * The values a property can take when its type is `boolean` or a union of
 * string literals.
 */
export function parseOptions(
  typeText: string | undefined,
): string[] | boolean[] | undefined {
  if (!typeText) return undefined;
  const text = typeText.replace(/\s+/g, ' ').trim();
  if (text === 'boolean') return [true, false];
  const parts = text
    .replace(/^\|\s*/, '')
    .split('|')
    .map((part) => part.trim());
  const literals = parts.map((part) => part.match(/^(['"])(.*)\1$/)?.[2]);
  return literals.every((literal) => literal !== undefined)
    ? (literals as string[])
    : undefined;
}
