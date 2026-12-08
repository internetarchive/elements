import { fixture } from '@open-wc/testing-helpers';
import { describe, expect, test, vi } from 'vitest';
import { html } from 'lit';

import type { LocalCacheStory } from './local-cache-story';
import './local-cache-story';

describe('local-cache-story', () => {
  test('sets, gets and deletes an entry', async () => {
    const el = await fixture<LocalCacheStory>(
      html`<local-cache-story></local-cache-story>`,
    );
    const root = el.shadowRoot!;
    const output = () => root.querySelector('.output')?.textContent;
    const button = (label: string) =>
      [...root.querySelectorAll('button')].find(
        (b) => b.textContent?.trim() === label,
      ) as HTMLButtonElement;

    button('Set').click();
    await vi.waitFor(() => expect(output()).toBe('stored'));

    button('Get').click();
    await vi.waitFor(() => expect(output()).toBe('"hello"'));

    button('Delete').click();
    await vi.waitFor(() => expect(output()).toBe('deleted'));

    button('Get').click();
    await vi.waitFor(() => expect(output()).toBe('undefined'));
  });
});
