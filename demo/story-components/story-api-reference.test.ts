import { fixture } from '@open-wc/testing-helpers';
import { describe, expect, test } from 'vitest';
import { html } from 'lit';

import {
  manifestEntryForTag,
  parseDefault,
  parseOptions,
  publicProperties,
  type StoryApiReference,
} from './story-api-reference';
import './story-api-reference';

const headings = (el: StoryApiReference) =>
  [...el.shadowRoot!.querySelectorAll('h4')].map((h) => h.textContent);

describe('StoryApiReference', () => {
  test('renders the manifest tables for an element', async () => {
    const el = await fixture<StoryApiReference>(
      html`<story-api-reference elementTag="ia-button"></story-api-reference>`,
    );
    expect(headings(el)).to.include.members(['Properties', 'Events']);
    const cells = [...el.shadowRoot!.querySelectorAll('td code')].map(
      (c) => c.textContent,
    );
    expect(cells).to.include('mode');
    expect(cells).to.not.include('shadowRootOptions');
    expect(cells.some((c) => c?.startsWith('|'))).to.equal(false);
  });

  test('says so when the element has no manifest entry', async () => {
    const el = await fixture<StoryApiReference>(
      html`<story-api-reference
        elementTag="not-an-element"
      ></story-api-reference>`,
    );
    expect(el.shadowRoot!.textContent).to.include('No API data');
  });

  test('leaves out private and static members', () => {
    const names = publicProperties(manifestEntryForTag('ia-button')).map(
      (p) => p.name,
    );
    expect(names).to.include('mode');
    expect(names).to.not.include('ariaCheckedAttr');
    expect(names).to.not.include('shadowRootOptions');
  });

  test('parses defaults and options', () => {
    expect(parseDefault("'primary'")).to.equal('primary');
    expect(parseDefault('false')).to.equal(false);
    expect(parseDefault('3')).to.equal(3);
    expect(parseDefault('someCall()')).to.equal(undefined);
    expect(parseOptions('boolean')).to.deep.equal([true, false]);
    expect(parseOptions("| 'a'\n  | 'b'")).to.deep.equal(['a', 'b']);
    expect(parseOptions('string')).to.equal(undefined);
  });
});
