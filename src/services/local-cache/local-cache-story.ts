import { css, html, LitElement, nothing, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import source from './local-cache.ts?raw';

import '@demo/service-template';
import { LocalCache } from './local-cache';

const USAGE = `import { LocalCache } from '@internetarchive/elements/services/local-cache/local-cache';

const cache = new LocalCache({ namespace: 'my-feature', defaultTTL: 60 });

await cache.set({ key: 'greeting', value: 'hello' }); // expires in 60 seconds
await cache.get('greeting'); // 'hello', or undefined once expired
await cache.delete('greeting');
cache.dispose(); // stops the periodic cleaning`;

const API_SOURCE = source
  .replace(/^import[\s\S]*?from '[^']+';\n/gm, '')
  .trim();

@customElement('local-cache-story')
export class LocalCacheStory extends LitElement {
  @state() private key = 'greeting';

  @state() private value = 'hello';

  @state() private ttl = 5;

  @state() private result?: { call: string; output: string };

  private cache = new LocalCache({
    namespace: 'local-cache-story',
    disableCleaning: true,
  });

  disconnectedCallback() {
    super.disconnectedCallback();
    this.cache.dispose();
  }

  render() {
    return html`
      <service-template
        serviceName="local-cache"
        .usage=${USAGE}
        .apiSource=${API_SOURCE}
      >
        <form slot="console" @submit=${this.set}>
          <label>
            Key
            <input
              .value=${this.key}
              @input=${(e: Event) =>
                (this.key = (e.target as HTMLInputElement).value)}
            />
          </label>
          <label>
            Value
            <input
              .value=${this.value}
              @input=${(e: Event) =>
                (this.value = (e.target as HTMLInputElement).value)}
            />
          </label>
          <label>
            TTL (seconds)
            <input
              type="number"
              min="1"
              .value=${String(this.ttl)}
              @input=${(e: Event) =>
                (this.ttl = Number((e.target as HTMLInputElement).value))}
            />
          </label>
          <button type="submit">Set</button>
          <button type="button" @click=${this.get}>Get</button>
          <button type="button" @click=${this.delete}>Delete</button>
          <div class="result" aria-live="polite" ?hidden=${!this.result}>
            ${this.result
              ? html`<code class="call">${this.result.call}</code>
                  <div class="output">${this.result.output}</div>`
              : nothing}
          </div>
        </form>
        <div slot="usage-notes">
          <p>
            Entries live in IndexedDB, so they survive a reload. Set a short
            TTL, wait for it to pass, then Get to see the entry come back as
            <code>undefined</code>.
          </p>
        </div>
      </service-template>
    `;
  }

  private async set(e: Event) {
    e.preventDefault();
    await this.cache.set({
      key: this.key,
      value: this.value,
      ttl: this.ttl || undefined,
    });
    this.result = {
      call: `set({ key: '${this.key}', value: '${this.value}', ttl: ${this.ttl} })`,
      output: 'stored',
    };
  }

  private async get() {
    const value = await this.cache.get(this.key);
    this.result = {
      call: `get('${this.key}')`,
      output: value === undefined ? 'undefined' : JSON.stringify(value),
    };
  }

  private async delete() {
    await this.cache.delete(this.key);
    this.result = { call: `delete('${this.key}')`, output: 'deleted' };
  }

  static get styles(): CSSResultGroup {
    return css`
      form {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 0.5rem;
      }

      label {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 0.8rem;
      }

      input[type='number'] {
        width: 5rem;
      }

      .result[hidden] {
        display: none;
      }

      .result {
        box-sizing: border-box;
        flex-basis: 100%;
        min-width: 0;
        max-width: 100%;
        padding: 0.5rem;
        background: #fff;
        border: 1px solid #ccc;
        font-size: 0.85rem;
        overflow-wrap: anywhere;
      }
    `;
  }
}
