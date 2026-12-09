import{i as g,A as x,b as u,a as b,r as d,c as w}from"./index-9ox4vOpT.js";import"./service-template-D23P57sA.js";import{s as E,g as S,d as C,c as y}from"./index-Sn_A8dYz.js";import"./site-z_GWpbHG.js";/* empty css             */import"./syntax-highlighter-B5djtFy4.js";import"./theme-styles-BznIUyV3.js";const k=`// Ported from @internetarchive/local-cache 1.0.0. The database and store names are unchanged.
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  createStore,
  del as idbDel,
  get as idbGet,
  set as idbSet,
  type UseStore,
} from 'idb-keyval';
import { addSeconds } from './add-seconds';
import type { Seconds } from './models';

export interface LocalCacheInterface {
  /**
   * Set a cache with a ttl, in seconds. A ttl of \`Infinity\` never expires.
   *
   * @param {{ key: string; value: any; ttl?: Seconds }} options
   * @returns {Promise<void>}
   * @memberof LocalCacheInterface
   */
  set(options: { key: string; value: any; ttl?: Seconds }): Promise<void>;

  /**
   * Get a cached value or undefined if not set or expired
   *
   * @param {string} key
   * @returns {Promise<any>}
   * @memberof LocalCacheInterface
   */
  get(key: string): Promise<any>;

  /**
   * Delete a cached value
   *
   * @param {string} key
   * @returns {Promise<void>}
   * @memberof LocalCacheInterface
   */
  delete(key: string): Promise<void>;

  /**
   * Clear all expired keys
   */
  cleanExpired(): Promise<void>;

  /**
   * Stop the periodic cleaning
   */
  dispose(): void;
}

interface LocalCacheEntry {
  value: any;
  expires?: Date;
}

/** The IndexedDB database and object store that hold every namespace's entries */
export const LOCAL_CACHE_DB_NAME = 'LocalCache';
export const LOCAL_CACHE_STORE_NAME = 'entries';

/** idb-keyval's default store, where entries from before 1.0 live */
const LEGACY_DB_NAME = 'keyval-store';
const LEGACY_STORE_NAME = 'keyval';

/** Which keys an operation covers: one exact key, or every key with a prefix */
type KeyScope = { exact: string } | { prefix: string };

export class LocalCache implements LocalCacheInterface {
  private defaultTTL: Seconds;

  private namespace: string;

  private store?: UseStore;

  private cleaningIntervalId?: ReturnType<typeof setInterval>;

  private legacySweepDone = false;

  constructor(options?: {
    namespace?: string;
    defaultTTL?: Seconds;
    cleaningInterval?: Seconds;
    disableCleaning?: boolean;
    immediateClean?: boolean;
  }) {
    this.namespace = options?.namespace ?? 'LocalCache';
    this.defaultTTL = options?.defaultTTL ?? 15 * 60; // 15 minutes

    if (options?.immediateClean ?? true) this.cleanExpired();

    if (!options?.disableCleaning) {
      const cleaningInterval = options?.cleaningInterval ?? 60; // 1 minute
      this.cleaningIntervalId = setInterval(() => {
        this.cleanExpired();
      }, cleaningInterval * 1000);
    }
  }

  /** @inheritdoc */
  async set(options: {
    key: string;
    value: any;
    ttl?: Seconds;
  }): Promise<void> {
    const cacheEntry: LocalCacheEntry = {
      value: options.value,
    };
    const ttl = options.ttl ?? this.defaultTTL;
    if (Number.isFinite(ttl)) cacheEntry.expires = addSeconds(new Date(), ttl);

    const namespacedKey = this.getNamespacedKey(options.key);
    try {
      await idbSet(namespacedKey, cacheEntry, this.getStore());
    } catch {} // indexeddb may not be available (Firefox throws an error in Private mode)
  }

  /** @inheritdoc */
  async get(key: string): Promise<any> {
    const namespacedKey = this.getNamespacedKey(key);
    let result;
    try {
      result = await idbGet(namespacedKey, this.getStore());
    } catch {} // indexeddb may not be available (Firefox throws an error in Private mode)
    if (result === undefined) return;

    if (isExpired(result, new Date())) {
      // re-checked inside the delete transaction so a newer value set in the meantime survives
      await this.deleteExpired({ exact: namespacedKey });
      return;
    }

    return result.value;
  }

  /** @inheritdoc */
  async delete(key: string): Promise<void> {
    const namespacedKey = this.getNamespacedKey(key);
    try {
      await idbDel(namespacedKey, this.getStore());
      // istanbul ignore next
    } catch {} // indexeddb may not be available (Firefox throws an error in Private mode)
  }

  /** @inheritdoc */
  async cleanExpired(): Promise<void> {
    await this.deleteExpired({ prefix: this.getNamespacedKey('') });
    if (!this.legacySweepDone) {
      this.legacySweepDone = true;
      await this.sweepLegacyStore();
    }
  }

  /** @inheritdoc */
  dispose(): void {
    clearInterval(this.cleaningIntervalId);
    this.cleaningIntervalId = undefined;
  }

  /**
   * Delete the expired entries in \`scope\`. The expiry check and the delete
   * share one readwrite transaction, so a concurrent \`set\` of the same key
   * can't be deleted by mistake.
   */
  private async deleteExpired(scope: KeyScope): Promise<void> {
    try {
      await deleteExpiredEntries(this.getStore(), scope);
      // istanbul ignore next
    } catch {} // indexeddb may not be available (Firefox throws an error in Private mode)
  }

  /**
   * Remove this namespace's expired entries from idb-keyval's default store,
   * where versions before 1.0 kept them. Unexpired ones are left for any
   * pre-1.0 cache still using them, and get swept once they expire.
   */
  private async sweepLegacyStore(): Promise<void> {
    try {
      // avoid creating the legacy database just to find it empty
      if (indexedDB.databases) {
        const databases = await indexedDB.databases();
        if (!databases.some(db => db.name === LEGACY_DB_NAME)) return;
      }
      await deleteExpiredEntries(
        createStore(LEGACY_DB_NAME, LEGACY_STORE_NAME),
        { prefix: this.getNamespacedKey('') },
      );
      // istanbul ignore next
    } catch {} // indexeddb may not be available (Firefox throws an error in Private mode)
  }

  /**
   * The store is opened on first use so that an IndexedDB failure surfaces
   * inside the caller's try/catch.
   */
  private getStore(): UseStore {
    if (!this.store) {
      this.store = createStore(LOCAL_CACHE_DB_NAME, LOCAL_CACHE_STORE_NAME);
    }
    return this.store;
  }

  private getNamespacedKey(key: string): string {
    return \`\${this.namespace}-\${key}\`;
  }
}

/**
 * An entry is expired if its expiration has passed or is malformed.
 * Entries without an expiration never expire.
 */
function isExpired(entry: unknown, now: Date): boolean {
  if (!entry || typeof entry !== 'object') return true;
  const { expires } = entry as LocalCacheEntry;
  if (expires === undefined) return false;
  return !(expires instanceof Date) || expires < now;
}

/**
 * Delete every expired entry in \`scope\` in a single readwrite transaction.
 * Resolves once the transaction commits.
 */
function deleteExpiredEntries(store: UseStore, scope: KeyScope): Promise<void> {
  const now = new Date();
  return store(
    'readwrite',
    objectStore =>
      new Promise<void>((resolve, reject) => {
        const { transaction } = objectStore;
        transaction.oncomplete = () => resolve();
        transaction.onabort = transaction.onerror = () =>
          reject(transaction.error);

        const request =
          'exact' in scope
            ? objectStore.openCursor(IDBKeyRange.only(scope.exact))
            : objectStore.openCursor(IDBKeyRange.lowerBound(scope.prefix));
        request.onsuccess = () => {
          const cursor = request.result;
          if (!cursor) return;
          // keys are sorted, so the first one outside the prefix ends the walk
          if ('prefix' in scope) {
            const { key } = cursor;
            if (typeof key !== 'string' || !key.startsWith(scope.prefix))
              return;
          }
          if (isExpired(cursor.value, now)) cursor.delete();
          cursor.continue();
        };
      }),
  );
}
`;function L(t,e){return t.setMilliseconds(t.getMilliseconds()+e*1e3),t}const D="LocalCache",I="entries",m="keyval-store",_="keyval";class A{constructor(e){if(this.legacySweepDone=!1,this.namespace=e?.namespace??"LocalCache",this.defaultTTL=e?.defaultTTL??900,(e?.immediateClean??!0)&&this.cleanExpired(),!e?.disableCleaning){const n=e?.cleaningInterval??60;this.cleaningIntervalId=setInterval(()=>{this.cleanExpired()},n*1e3)}}async set(e){const n={value:e.value},a=e.ttl??this.defaultTTL;Number.isFinite(a)&&(n.expires=L(new Date,a));const i=this.getNamespacedKey(e.key);try{await E(i,n,this.getStore())}catch{}}async get(e){const n=this.getNamespacedKey(e);let a;try{a=await S(n,this.getStore())}catch{}if(a!==void 0){if(v(a,new Date)){await this.deleteExpired({exact:n});return}return a.value}}async delete(e){const n=this.getNamespacedKey(e);try{await C(n,this.getStore())}catch{}}async cleanExpired(){await this.deleteExpired({prefix:this.getNamespacedKey("")}),this.legacySweepDone||(this.legacySweepDone=!0,await this.sweepLegacyStore())}dispose(){clearInterval(this.cleaningIntervalId),this.cleaningIntervalId=void 0}async deleteExpired(e){try{await f(this.getStore(),e)}catch{}}async sweepLegacyStore(){try{if(indexedDB.databases&&!(await indexedDB.databases()).some(n=>n.name===m))return;await f(y(m,_),{prefix:this.getNamespacedKey("")})}catch{}}getStore(){return this.store||(this.store=y(D,I)),this.store}getNamespacedKey(e){return`${this.namespace}-${e}`}}function v(t,e){if(!t||typeof t!="object")return!0;const{expires:n}=t;return n===void 0?!1:!(n instanceof Date)||n<e}function f(t,e){const n=new Date;return t("readwrite",a=>new Promise((i,o)=>{const{transaction:s}=a;s.oncomplete=()=>i(),s.onabort=s.onerror=()=>o(s.error);const p="exact"in e?a.openCursor(IDBKeyRange.only(e.exact)):a.openCursor(IDBKeyRange.lowerBound(e.prefix));p.onsuccess=()=>{const c=p.result;if(c){if("prefix"in e){const{key:h}=c;if(typeof h!="string"||!h.startsWith(e.prefix))return}v(c.value,n)&&c.delete(),c.continue()}}}))}var T=Object.defineProperty,K=Object.getOwnPropertyDescriptor,l=(t,e,n,a)=>{for(var i=a>1?void 0:a?K(e,n):e,o=t.length-1,s;o>=0;o--)(s=t[o])&&(i=(a?s(e,n,i):s(i))||i);return a&&i&&T(e,n,i),i};const N=`import { LocalCache } from '@internetarchive/elements/services/local-cache/local-cache';

const cache = new LocalCache({ namespace: 'my-feature', defaultTTL: 60 });

await cache.set({ key: 'greeting', value: 'hello' }); // expires in 60 seconds
await cache.get('greeting'); // 'hello', or undefined once expired
await cache.delete('greeting');
cache.dispose(); // stops the periodic cleaning`,P=k.replace(/^import[\s\S]*?from '[^']+';\n/gm,"").trim();let r=class extends g{constructor(){super(...arguments),this.key="greeting",this.value="hello",this.ttl=5,this.cache=new A({namespace:"local-cache-story",disableCleaning:!0})}disconnectedCallback(){super.disconnectedCallback(),this.cache.dispose()}render(){return u`
      <service-template
        serviceName="local-cache"
        .usage=${N}
        .apiSource=${P}
      >
        <form slot="console" @submit=${this.set}>
          <label>
            Key
            <input
              .value=${this.key}
              @input=${t=>this.key=t.target.value}
            />
          </label>
          <label>
            Value
            <input
              .value=${this.value}
              @input=${t=>this.value=t.target.value}
            />
          </label>
          <label>
            TTL (seconds)
            <input
              type="number"
              min="1"
              .value=${String(this.ttl)}
              @input=${t=>this.ttl=Number(t.target.value)}
            />
          </label>
          <button type="submit">Set</button>
          <button type="button" @click=${this.get}>Get</button>
          <button type="button" @click=${this.delete}>Delete</button>
          <div class="result" aria-live="polite" ?hidden=${!this.result}>
            ${this.result?u`<code class="call">${this.result.call}</code>
                  <div class="output">${this.result.output}</div>`:x}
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
    `}async set(t){t.preventDefault(),await this.cache.set({key:this.key,value:this.value,ttl:this.ttl||void 0}),this.result={call:`set({ key: '${this.key}', value: '${this.value}', ttl: ${this.ttl} })`,output:"stored"}}async get(){const t=await this.cache.get(this.key);this.result={call:`get('${this.key}')`,output:t===void 0?"undefined":JSON.stringify(t)}}async delete(){await this.cache.delete(this.key),this.result={call:`delete('${this.key}')`,output:"deleted"}}static get styles(){return b`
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
    `}};l([d()],r.prototype,"key",2);l([d()],r.prototype,"value",2);l([d()],r.prototype,"ttl",2);l([d()],r.prototype,"result",2);r=l([w("local-cache-story")],r);export{r as LocalCacheStory};
