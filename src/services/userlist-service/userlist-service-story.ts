import { css, html, LitElement, nothing, type CSSResultGroup } from 'lit';
import { state } from 'lit/decorators.js';
import { customElement } from '@src/utils/custom-element';
import interfaceSource from './userlist-service-interface.ts?raw';
import modelsSource from './models.ts?raw';
import errorSource from './userlist-error.ts?raw';

import '@demo/service-template';
import { UserListService } from './userlist-service';
import type { UserListOptions } from './models';
import { FetchHandler } from '../fetch-handler/fetch-handler';
import type { ApiFetchOptions } from '../fetch-handler/fetch-options';
import { SearchService } from '../search-service/search-service';
import { ItemHit } from '../search-service/models/hit-types/item-hit';
import type { SearchServiceInterface } from '../search-service/search-service-interface';
import type { UserServiceInterface } from '../user-service/user-service';
import {
  SampleListsBackend,
  SIGNED_IN_USER,
} from './mocks/sample-lists-backend';

type Field =
  | 'userId'
  | 'listId'
  | 'itemId'
  | 'memberId'
  | 'memberIds'
  | 'listName'
  | 'description'
  | 'isPrivate'
  | 'privacy';

/** Each method the console can run, and the inputs it takes. */
const METHODS = {
  fetchListsForUser: ['userId'],
  fetchList: ['userId', 'listId'],
  fetchOwnListsContainingItem: ['itemId'],
  fetchListMembers: ['userId', 'listId'],
  fetchListMemberSearchResults: ['userId', 'listId'],
  createList: ['listName', 'description', 'isPrivate'],
  updateList: ['listId', 'listName', 'description', 'privacy'],
  deleteList: ['listId'],
  addMemberToList: ['listId', 'itemId'],
  removeMemberFromList: ['listId', 'memberId'],
  removeBulkMembersFromList: ['listId', 'memberIds'],
} as const satisfies Record<string, readonly Field[]>;

type Method = keyof typeof METHODS;

type TextField = Exclude<Field, 'isPrivate' | 'privacy'>;

/** An update's privacy choice, where '' leaves the list's privacy as it is. */
type Privacy = '' | 'private' | 'public';

const TEXT_FIELDS: Record<TextField, { label: string; placeholder: string }> = {
  userId: { label: 'User id', placeholder: '@brewster' },
  listId: { label: 'List id', placeholder: '1' },
  itemId: { label: 'Item identifier', placeholder: 'goody' },
  memberId: { label: 'Member id', placeholder: '1' },
  memberIds: { label: 'Member ids (comma separated)', placeholder: '1, 2' },
  listName: { label: 'List name', placeholder: 'My new list' },
  description: { label: 'Description', placeholder: 'Things I like' },
};

const USAGE = `import { UserListService } from '@internetarchive/elements/services/userlist-service/userlist-service';
import { FetchHandler } from '@internetarchive/elements/services/fetch-handler/fetch-handler';
import { SearchService } from '@internetarchive/elements/services/search-service/search-service';
import { UserService } from '@internetarchive/elements/services/user-service/user-service';

const service = new UserListService({
  fetchHandler: new FetchHandler(),
  searchService: SearchService.default,
  userService: new UserService(),
});

const { success: list, error } = await service.createList({
  list_name: 'My list',
  description: 'Things I like',
  is_private: false,
});
if (error) console.log(error.reason); // e.g. UserListErrorReason.NETWORK
else console.log(list.id);`;

/** Strips the import statements, which are noise in the API listing. */
const withoutImports = (source: string) =>
  source.replace(/^import[\s\S]*?from '[^']+';\n/gm, '').trim();

/** What a consumer calls, without the implementation behind it. */
const SERVICE_CLASS = `export declare class UserListService implements UserListServiceInterface {
  constructor(options: {
    fetchHandler: { fetchApiResponse<T>(url: string, options?: ApiFetchOptions): Promise<T> };
    searchService: SearchServiceInterface;
    userService: UserServiceInterface;
    baseUrl?: string; // defaults to https://archive.org
  });
}`;

const API_SOURCE = [interfaceSource, SERVICE_CLASS, modelsSource, errorSource]
  .map(withoutImports)
  .join('\n\n');

/**
 * Answers the member search the way the search service does: an `ItemHit` per
 * identifier, built from a hit shaped like the search API's.
 */
const sampleSearchService = {
  async search(params: { query: string }) {
    const identifiers = params.query
      .replace(/^identifier:\(|\)$/g, '')
      .split(' OR ');
    return {
      success: {
        response: {
          results: identifiers.map(
            (identifier) =>
              new ItemHit({
                hit_type: 'item',
                fields: {
                  identifier,
                  title: `Sample title for ${identifier}`,
                  mediatype: 'texts',
                },
              }),
          ),
        },
      },
    };
  },
} as unknown as SearchServiceInterface;

const sampleUserService = {
  async getLoggedInUser() {
    return { success: { itemname: SIGNED_IN_USER } };
  },
} as unknown as UserServiceInterface;

type Source = 'sample' | 'live';

/**
 * Real data comes through the `/__archive__` proxy in `vite.config.ts`, which
 * only the dev server has. The GitHub Pages build is static, so it only offers
 * the sample data.
 */
const LIVE_AVAILABLE = import.meta.env.DEV;

/**
 * The proxy drops cookies, so the live source is signed out: it offers the
 * reads that work on public lists, and nothing that needs `me` or writes.
 */
const LIVE_METHODS: readonly Method[] = [
  'fetchListsForUser',
  'fetchList',
  'fetchListMembers',
  'fetchListMemberSearchResults',
];

/** Notes the request the service makes, then sends it through the proxy. */
class LiveFetchHandler {
  last?: string;

  private readonly fetchHandler = new FetchHandler();

  async fetchApiResponse<T>(url: string, options?: ApiFetchOptions) {
    this.last = `${options?.method ?? 'GET'} ${url}`;
    return this.fetchHandler.fetchApiResponse<T>(url, options);
  }
}

const signedOutUserService = {
  async getLoggedInUser() {
    return { error: new Error('Not signed in through the dev proxy') };
  },
} as unknown as UserServiceInterface;

@customElement('userlist-service-story')
export class UserListServiceStory extends LitElement {
  @state() private source: Source = 'sample';

  @state() private method: Method = 'fetchListsForUser';

  @state() private values: Record<TextField, string> = {
    userId: '',
    listId: '',
    itemId: '',
    memberId: '',
    memberIds: '',
    listName: '',
    description: '',
  };

  @state() private isPrivate = false;

  @state() private privacy: Privacy = '';

  @state() private running = false;

  @state() private result?: { call: string; request?: string; output: string };

  private backend = new SampleListsBackend();

  private service = new UserListService({
    fetchHandler: this.backend,
    searchService: sampleSearchService,
    userService: sampleUserService,
  });

  private liveFetchHandler = new LiveFetchHandler();

  private liveService = new UserListService({
    fetchHandler: this.liveFetchHandler,
    searchService: SearchService.default,
    userService: signedOutUserService,
    baseUrl: `${window.location.origin}/__archive__`,
  });

  render() {
    const fields: readonly Field[] = METHODS[this.method];
    const methods =
      this.source === 'live' ? LIVE_METHODS : Object.keys(METHODS);
    return html`
      <service-template
        serviceName="userlist-service"
        .usage=${USAGE}
        .apiSource=${API_SOURCE}
      >
        <form slot="console" @submit=${this.run}>
          ${LIVE_AVAILABLE
            ? html`<label>
                Answer from
                <select name="source" @change=${this.pickSource}>
                  <option value="sample" ?selected=${this.source === 'sample'}>
                    Sample data
                  </option>
                  <option value="live" ?selected=${this.source === 'live'}>
                    archive.org via dev proxy (public, read only)
                  </option>
                </select>
              </label>`
            : nothing}
          <label>
            Method
            <select name="method" @change=${this.pickMethod}>
              ${methods.map(
                (method) =>
                  html`<option
                    value=${method}
                    ?selected=${this.method === method}
                  >
                    ${method}
                  </option>`,
              )}
            </select>
          </label>
          ${fields.map((field) => {
            if (field === 'isPrivate') {
              return html`<label class="check">
                <input
                  type="checkbox"
                  name="isPrivate"
                  .checked=${this.isPrivate}
                  @change=${(e: Event) =>
                    (this.isPrivate = (e.target as HTMLInputElement).checked)}
                />
                Private
              </label>`;
            }
            if (field === 'privacy') {
              return html`<label>
                Privacy
                <select
                  name="privacy"
                  @change=${(e: Event) =>
                    (this.privacy = (e.target as HTMLSelectElement)
                      .value as Privacy)}
                >
                  <option value="" ?selected=${this.privacy === ''}>
                    Leave as it is
                  </option>
                  <option
                    value="private"
                    ?selected=${this.privacy === 'private'}
                  >
                    Private
                  </option>
                  <option value="public" ?selected=${this.privacy === 'public'}>
                    Public
                  </option>
                </select>
              </label>`;
            }
            return this.textField(field);
          })}
          <button type="submit" ?disabled=${this.running}>Run</button>
          ${this.source === 'sample'
            ? html`<button type="button" @click=${this.reset}>
                Reset sample data
              </button>`
            : nothing}
          <div class="result" aria-live="polite" ?hidden=${!this.result}>
            ${this.result
              ? html`<code class="call">${this.result.call}</code>
                  ${this.result.request
                    ? html`<pre class="request">${this.result.request}</pre>`
                    : nothing}
                  <pre class="output">${this.result.output}</pre>`
              : nothing}
          </div>
        </form>
        <div slot="usage-notes">
          <p>
            Reads and edits a user's lists through
            <code>/services/users/…/lists</code>. The sample data is held in the
            page, signed in as <code>${SIGNED_IN_USER}</code>, so changes show
            up in later reads and nothing is sent anywhere.
          </p>
          <p>
            archive.org only answers these endpoints for pages on archive.org,
            so the browser blocks a direct call from here (CORS). Run
            <code>pnpm run dev</code> to get real data: the dev server fetches
            <code>/__archive__/…</code> from archive.org on the page's behalf.
            It drops cookies, so it's signed out and offers only the reads of
            public lists.
          </p>
        </div>
      </service-template>
    `;
  }

  private textField(field: TextField) {
    const { label } = TEXT_FIELDS[field];
    // An update leaves out what's left empty, so a sample value would mislead.
    const placeholder =
      this.method === 'updateList' &&
      (field === 'listName' || field === 'description')
        ? 'Leave empty to keep'
        : TEXT_FIELDS[field].placeholder;
    return html`<label>
      ${label}
      <input
        type="text"
        name=${field}
        placeholder=${placeholder}
        autocomplete="off"
        spellcheck="false"
        .value=${this.values[field]}
        @input=${(e: Event) =>
          (this.values = {
            ...this.values,
            [field]: (e.target as HTMLInputElement).value,
          })}
      />
    </label>`;
  }

  private pickSource(e: Event) {
    this.source = (e.target as HTMLSelectElement).value as Source;
    if (this.source === 'live' && !LIVE_METHODS.includes(this.method)) {
      this.method = 'fetchListsForUser';
    }
    this.result = undefined;
  }

  private pickMethod(e: Event) {
    this.method = (e.target as HTMLSelectElement).value as Method;
    this.result = undefined;
  }

  private reset() {
    this.backend = new SampleListsBackend();
    this.service = new UserListService({
      fetchHandler: this.backend,
      searchService: sampleSearchService,
      userService: sampleUserService,
    });
    this.result = undefined;
  }

  /** The typed value of a field, or its placeholder when left empty. */
  private value(field: TextField) {
    return this.values[field].trim() || TEXT_FIELDS[field].placeholder;
  }

  private async run(e: Event) {
    e.preventDefault();
    const userId = this.value('userId');
    const listId = this.value('listId');
    const options = {
      list_name: this.value('listName'),
      description: this.values.description.trim(),
      is_private: this.isPrivate,
    };
    // An update sends only what was filled in, so the rest of the list stays.
    const listName = this.values.listName.trim();
    const description = this.values.description.trim();
    const updates: Partial<UserListOptions> = {
      ...(listName && { list_name: listName }),
      ...(description && { description }),
      ...(this.privacy && { is_private: this.privacy === 'private' }),
    };
    const memberIds = this.value('memberIds')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean);

    const live = this.source === 'live';
    const s = live ? this.liveService : this.service;
    const recorder = live ? this.liveFetchHandler : this.backend;
    const calls: Record<
      Method,
      [
        unknown[],
        () => Promise<{
          success?: unknown;
          error?: Error & { reason?: string };
        }>,
      ]
    > = {
      fetchListsForUser: [[userId], () => s.fetchListsForUser(userId)],
      fetchList: [[userId, listId], () => s.fetchList(userId, listId)],
      fetchOwnListsContainingItem: [
        [this.value('itemId')],
        () => s.fetchOwnListsContainingItem(this.value('itemId')),
      ],
      fetchListMembers: [
        [userId, listId],
        () => s.fetchListMembers(userId, listId),
      ],
      fetchListMemberSearchResults: [
        [userId, listId],
        () => s.fetchListMemberSearchResults(userId, listId),
      ],
      createList: [[options], () => s.createList(options)],
      updateList: [[listId, updates], () => s.updateList(listId, updates)],
      deleteList: [[listId], () => s.deleteList(listId)],
      addMemberToList: [
        [listId, { identifier: this.value('itemId') }],
        () => s.addMemberToList(listId, { identifier: this.value('itemId') }),
      ],
      removeMemberFromList: [
        [listId, this.value('memberId')],
        () => s.removeMemberFromList(listId, this.value('memberId')),
      ],
      removeBulkMembersFromList: [
        [listId, memberIds],
        () => s.removeBulkMembersFromList(listId, memberIds),
      ],
    };
    const [args, invoke] = calls[this.method];
    const call = `${this.method}(${args.map((a) => JSON.stringify(a)).join(', ')})`;

    recorder.last = undefined;
    this.result = undefined;
    this.running = true;
    let output: string;
    try {
      const { success, error } = await invoke();
      output = error
        ? `error: ${error.reason ?? error.name}${error.message ? ` (${error.message})` : ''}`
        : JSON.stringify(success, null, 2);
    } catch (err) {
      output = `threw: ${(err as Error).message || (err as Error).name}`;
    } finally {
      this.running = false;
    }
    this.result = { call, request: recorder.last, output };
  }

  static get styles(): CSSResultGroup {
    return css`
      form {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 0.8rem;
      }

      label {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 1.28rem;
      }

      label.check {
        flex-direction: row;
        align-items: center;
        gap: 4px;
      }

      input[type='text'] {
        min-width: 0;
        width: 19.2rem;
        max-width: 100%;
      }

      .result[hidden] {
        display: none;
      }

      .result {
        box-sizing: border-box;
        flex-basis: 100%;
        min-width: 0;
        max-width: 100%;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 0.8rem;
        background: #fff;
        border: 1px solid #ccc;
        font-size: 1.36rem;
      }

      .request {
        margin: 0;
        white-space: pre-wrap;
        word-break: break-all;
      }

      .output {
        margin: 0;
        font-weight: 600;
        overflow-x: auto;
      }
    `;
  }
}
