import{i as f,A as g,b as h,a as y,r as d,c as b}from"./index-DjxWqs3y.js";import"./service-template-CjcUr-xF.js";import{S,a as v}from"./search-service-CqW-Yk3t.js";import{S as w}from"./search-type-CZG-0Jk4.js";import"./syntax-highlighter-DBeM63q_.js";import"./theme-styles-UbORQzzq.js";import"./memoize-decorator-Bcs06flF.js";import"./review-B6vp_H0n.js";import"./string-k5nQQhs7.js";import"./byte-Dx-GOKpv.js";import"./shared-service-fetch-handler-CTSY_Ljf.js";import"./fetch-handler-CpXBIJfO.js";const E=`import { SearchResponse } from './responses/search-response';
import type { SearchParams } from './search-params';
import type { SearchServiceError } from './search-service-error';
import type { SearchServiceInterface } from './search-service-interface';
import type { Result } from '../result-type/result-type';
import { SearchType } from './search-type';
import type { SearchBackendOptionsInterface } from './search-backend/search-backend-options';
import type { SearchBackendInterface } from './search-backend/search-backend-interface';
import { FulltextSearchBackend } from './search-backend/fulltext-search-backend';
import { MetadataSearchBackend } from './search-backend/metadata-search-backend';
import { TVSearchBackend } from './search-backend/tv-search-backend';
import { RadioSearchBackend } from './search-backend/radio-search-backend';
import { FederatedSearchBackend } from './search-backend/federated-search-backend';
import { DefaultSearchBackend } from './search-backend/default-search-backend';
import { Memoize } from 'typescript-memoize';

const handlerIds = new WeakMap<object, number>();
let handlerCount = 0;

/** A stable number per handler object, so backends built with different handlers aren't mixed up */
const handlerIdFor = (handler: object): number => {
  let id = handlerIds.get(handler);
  if (id === undefined) {
    id = ++handlerCount;
    handlerIds.set(handler, id);
  }
  return id;
};

/**
 * The Search Service is responsible for taking the raw response provided by
 * the Search Backend and modeling it as a \`SearchResponse\` object.
 */
export class SearchService implements SearchServiceInterface {
  public static default: SearchServiceInterface = new SearchService();

  private backendOptions: SearchBackendOptionsInterface;

  constructor(backendOptions: SearchBackendOptionsInterface = {}) {
    this.backendOptions = backendOptions;
  }

  /** @inheritdoc */
  async search(
    params: SearchParams,
    searchType: SearchType = SearchType.METADATA,
  ): Promise<Result<SearchResponse, SearchServiceError>> {
    const searchBackend = SearchService.getBackendForSearchType(
      searchType,
      this.backendOptions,
    );

    const rawResponse = await searchBackend.performSearch(params);
    if (rawResponse.error) {
      return rawResponse;
    }

    const modeledResponse = new SearchResponse(rawResponse.success);
    return { success: modeledResponse };
  }

  itemDetails(
    identifier: string,
  ): Promise<Result<SearchResponse, SearchServiceError>> {
    const searchParams: SearchParams = {
      pageType: 'item_details',
      pageTarget: identifier,
    };

    return this.search(searchParams, SearchType.DEFAULT);
  }

  /**
   * Retrieve a search backend that can handle the given type of search.
   * @param type The type of search that the backend needs to handle.
   * @param options Options to pass to the search backend.
   */
  @Memoize((type: SearchType, options: SearchBackendOptionsInterface = {}) => {
    // We can memoize backends based on their params, to avoid constructing redundant backends
    const {
      includeCredentials = false,
      verbose = false,
      scope = '',
      baseUrl = '',
      fetchHandler,
    } = options;
    const handlerId = fetchHandler ? handlerIdFor(fetchHandler) : 0;
    return \`\${type};\${includeCredentials};\${verbose};\${scope};\${baseUrl};\${handlerId}\`;
  })
  static getBackendForSearchType(
    type: SearchType,
    options: SearchBackendOptionsInterface = {},
  ): SearchBackendInterface {
    switch (type) {
      case SearchType.METADATA:
        return new MetadataSearchBackend(options);
      case SearchType.FULLTEXT:
        return new FulltextSearchBackend(options);
      case SearchType.RADIO:
        return new RadioSearchBackend(options);
      case SearchType.TV:
        return new TVSearchBackend(options);
      case SearchType.FEDERATED:
        return new FederatedSearchBackend(options);
      default:
        return new DefaultSearchBackend(options);
    }
  }
}
`,T=`import type { Result } from '../result-type/result-type';
import type { SearchResponse } from './responses/search-response';
import type { SearchParams } from './search-params';
import type { SearchServiceError } from './search-service-error';
import type { SearchType } from './search-type';

export interface SearchServiceInterface {
  /**
   * Perform a search for given search params.
   *
   * @param {SearchParams} params Params object specifying the search query,
   * sorting/aggregation options, and other ways to adjust what is returned.
   * @param {SearchType} searchType What type of search to perform (e.g.,
   * metadata or full text)
   * @returns {Promise<Result<SearchResponse, SearchServiceError>>}
   */
  search(
    params: SearchParams,
    searchType?: SearchType,
  ): Promise<Result<SearchResponse, SearchServiceError>>;

  /**
   * Retrieve item details for a specific item.
   *
   * @param {string} identifier The item identifier
   * @returns {Promise<Result<SearchResponse, SearchServiceError>>}
   */
  itemDetails(
    identifier: string,
  ): Promise<Result<SearchResponse, SearchServiceError>>;
}
`,k=`import type { PageElementName } from './responses/page-elements';

export interface AggregateSearchParam {
  field: string;
  size?: number;
}

/**
 * An object specifying which aggregation types should be returned with
 * a search query.
 */
export interface AggregateSearchParams {
  /**
   * An array of objects each specifying both a field name for which
   * aggregations should be returned and the number of "buckets" that
   * should be returned for it.
   *
   * Note: this format may not be supported by all backends. Run some
   * test queries with advanced aggregation objects before relying on this.
   */
  advancedParams?: AggregateSearchParam[];

  /**
   * An array of field names for which aggregations should be returned.
   */
  simpleParams?: string[];

  /**
   * A flag to indicate that aggregations should be omitted entirely
   * from the response (e.g., to retrieve only search results without
   * the added time cost of generating aggregations for them).
   *
   * Setting this to \`true\` in a search call will result in a response
   * with \`undefined\` aggregations.
   */
  omit?: boolean;
}

export type SortDirection = 'asc' | 'desc';

export interface SortParam {
  /**
   * The name of the field to sort on (e.g., 'title').
   */
  field: string;

  /**
   * Which direction to sort in ('asc' or 'desc').
   */
  direction: SortDirection;
}

/**
 * Enumerates the possible contraints that may be imposed on search results
 * by filter params.
 */
export const FilterConstraint = {
  /**
   * Specifies that all results must include _at least one of_ the values constrained
   * with INCLUDE for this field.
   *
   * For instance, \`{ subject: { baseball: INCLUDE, basketball: INCLUDE } }\` specifies
   * that only results containing _either_ \`baseball\` _or_ \`basketball\` as a subject
   * should be returned.
   */
  INCLUDE: 'inc',

  /**
   * Specifies that all results must _not_ include the given value for this field.
   *
   * For instance, \`{ subject: { baseball: EXCLUDE, basketball: EXCLUDE } }\` specifies
   * that only results containing _neither_ \`baseball\` _nor_ \`basketball\` as a subject
   * should be returned.
   */
  EXCLUDE: 'exc',

  /**
   * Imposes a strict lower bound on numeric values for the current field.
   * All returned hits must have a value for this field that is greater than the one
   * specified by this filter.
   *
   * This only makes sense for numeric fields like \`year\`.
   * Note that \`GREATER_THAN\` is not supported by the FTS engine, for which it is
   * coerced to \`GREATER_OR_EQUAL\`.
   */
  GREATER_THAN: 'gt',

  /**
   * Imposes a non-strict lower bound on numeric values for the current field.
   * All returned hits must have a value for this field that is greater than or equal
   * to the one specified by this filter.
   *
   * This only makes sense for numeric fields like \`year\`.
   */
  GREATER_OR_EQUAL: 'gte',

  /**
   * Imposes a strict upper bound on numeric values for the current field.
   * All returned hits must have a value for this field that is less than the one
   * specified by this filter.
   *
   * This only makes sense for numeric fields like \`year\`.
   * Note that \`LESS_THAN\` is not supported by the FTS engine, for which it is
   * coerced to \`LESS_OR_EQUAL\`.
   */
  LESS_THAN: 'lt',

  /**
   * Imposes a non-strict upper bound on numeric values for the current field.
   * All returned hits must have a value for this field that is less than or equal
   * to the one specified by this filter.
   *
   * This only makes sense for numeric fields like \`year\`.
   */
  LESS_OR_EQUAL: 'lte',
} as const;

export type FilterConstraint =
  (typeof FilterConstraint)[keyof typeof FilterConstraint];

/**
 * A filter mapping a field value to the type of constraint(s) that it should impose on results.
 * Multiple constraints for the same value may be provided as an array.
 *
 * Some examples (where the property values are members of \`FilterConstraint\`):
 * - \`{ 'puppies': INCLUDE }\`
 * - \`{ '1950': GREATER_OR_EQUAL, '1970': LESS_OR_EQUAL }\`
 * - \`{ '1950': [ GREATER_OR_EQUAL, EXCLUDE ] }\`
 */
export type FieldFilter = Record<string, FilterConstraint | FilterConstraint[]>;

/**
 * A map of fields (e.g., 'year', 'subject', ...) to the filters that should be
 * applied to them when retrieving search results.
 *
 * These filters may represent selected/hidden facets, value ranges (e.g., date picker),
 * or other types of restrictions on the result set.
 *
 * An example of a valid FilterMap:
 * \`\`\`
 * {
 *   'subject': {
 *     'dogs': INCLUDE,
 *     'puppies': EXCLUDE,
 *   },
 *   'year': {
 *     '1990': GREATER_OR_EQUAL,
 *     '2010': LESS_OR_EQUAL,
 *     '2003': EXCLUDE,
 *     '2004': EXCLUDE,
 *   },
 *   // ...
 * }
 * \`\`\`
 */
export type FilterMap = Record<string, FieldFilter>;

export type PageType =
  | 'search_results'
  | 'collection_details'
  | 'account_details'
  | 'item_details'
  | 'client_document_fetch';

/**
 * SearchParams provides an encapsulation to all of the search parameters
 * available for searching.
 *
 * We use \`SearchParamURLGenerator.generateUrlSearchParams\` to convert the
 * parameters to a PPS-conforming query string -- i.e., it converts the
 * \`fields\` array to \`fields=identifier,collection\` and \`sort\` to
 * \`sort=date:desc,downloads:asc\`
 */
export interface SearchParams {
  /**
   * The query string to search for.
   */
  query?: string;

  /**
   * The page type to generate results for (e.g., 'search_results').
   *
   * Defaults to 'search_results' in the PPS. Meant to allow different
   * backend defaults to be used depending on the needs of certain pages.
   */
  pageType?: PageType;

  /**
   * For details pages, specifies the name of the collection/account
   * that is to be retrieved (e.g., 'prelinger', '@brewster').
   */
  pageTarget?: string;

  /**
   * For account details pages, which segments of page data should be retrieved
   * (e.g., 'uploads', 'reviews', ...)
   */
  pageElements?: PageElementName[];

  /**
   * Array of identifiers to fetch when performing a \`client_document_fetch\`.
   * Ignored for all other page types.
   */
  identifiers?: string[];

  /**
   * One or more parameters specifying how the search results should be
   * sorted. Each parameter should include the field name and sort direction,
   * e.g.: \`{ field: 'title', sort: 'desc' }\`
   */
  sort?: SortParam[];

  /**
   * The number of results to be retrieved per page.
   */
  rows?: number;

  /**
   * The page number to be retrieved (beginning from page 1).
   *
   * Note that the _size_ of each page is determined by the \`rows\` parameter.
   */
  page?: number;

  /**
   * A list of fields that should be retrieved for each search result. In most
   * cases it should be unnecessary to specify the fields parameter as it is
   * defaulted by the PPS depending on the page_type. However, it may be useful
   * in some cases to restrict which fields are returned to a smaller subset of
   * the defaults.
   */
  fields?: string[];

  /**
   * A map from field names to filters that can be used to shape the result set.
   * The keys identify what field to filter on (e.g., \`'year'\`, \`'subject'\`, etc.),
   * and the values identify what filters to apply for that field.
   *
   * The constraints allowed are the members of \`FilterContraint\`:
   * - \`INCLUDE\` (at least one of these values must be present)
   * - \`EXCLUDE\` (none of these values may be present)
   * - \`GREATER_THAN\` (result values must be strictly greater than the one specified)
   * - \`GREATER_OR_EQUAL\` (result values must be greater than or equal to than the one specified)
   * - \`LESS_THAN\` (result values must be strictly less than the one specified)
   * - \`LESS_OR_EQUAL\` (result values must be less than or equal to the one specified)
   *
   * So filters like \`{ creator: { 'Cicero': INCLUDE } }\` will produce
   * search results that all include \`Cicero\` as a creator, while filters like
   * \`{ year: { '2000': GREATER_THAN, '2005': LESS_THAN } }\` will produce search results whose
   * \`year\` field is between 2000 and 2005 (exclusive).
   */
  filters?: FilterMap;

  /**
   * An object specifying which aggregation types should be returned with
   * a search query.
   */
  aggregations?: AggregateSearchParams;

  /**
   * The number of buckets that should be returned for each aggregation type.
   * This defaults to 6 in the PPS (the number of facets displayed for each
   * facet type by default in the sidebar).
   */
  aggregationsSize?: number;

  /**
   * Whether to include debugging info in the returned PPS response.
   */
  debugging?: boolean;

  /**
   * A unique request ID to pass to the service.
   * Will be returned unmodified in the response, for ease of tracking responses,
   * e.g., to quickly determine whether a given response has obsolete data.
   */
  uid?: string;

  /**
   * Whether to include the client URL in the request.
   * This is useful for PPS debugging as it allows the backend folks to compare
   * any PPS response issues with the client URLs that generated them,
   * especially for issues related to parameter parsing & normalization.
   *
   * This defaults to true, as these should be sent on every request unless
   * there is a specific need not to include them for certain request types. Thus:
   *  * \`includeClientUrl: undefined\` causes \`client_url\` param to be included in the request, by default.
   *  * \`includeClientUrl: true\` causes \`client_url\` param to be included, explicitly.
   *  * \`includeClientUrl: false\` causes \`client_url\` param to _not_ be included in the request.
   *
   * Note that when included, the client URL is truncated to at most 400 characters, to prevent
   * overrunning URL length limits in the payload sent to the PPS. Moreover, if the query being
   * sent exceeds 1000 characters in length, then the client_url will be omitted from the request
   * regardless of this setting.
   */
  includeClientUrl?: boolean;
}
`;var R=Object.defineProperty,_=Object.getOwnPropertyDescriptor,o=(e,t,c,a)=>{for(var r=a>1?void 0:a?_(t,c):t,n=e.length-1,l;n>=0;n--)(l=e[n])&&(r=(a?l(t,c,r):l(r))||r);return a&&r&&R(t,c,r),r};const A="nasa",P={request:{client_parameters:{user_query:"sample",page:1,hits_per_page:3}},response:{header:{succeeded:!0,query_time:12},hit_schema:{hit_type:"item",field_properties:{}},body:{hits:{total:1234,returned:3,hits:[{fields:{identifier:"sample-moon-landing",title:"Sample: the moon landing",mediatype:"movies",creator:"A sample creator"}},{fields:{identifier:"sample-apollo-guide",title:"Sample: an Apollo guide",mediatype:"texts"}},{fields:{identifier:"sample-mission-audio",title:"Sample: mission audio",mediatype:"etree"}}]}}}},x=`import { SearchService } from '@internetarchive/elements/services/search-service/search-service';
import { SearchType } from '@internetarchive/elements/services/search-service/search-type';

const { success, error } = await new SearchService().search(
  { query: 'nasa', rows: 5, fields: ['identifier', 'title', 'mediatype'] },
  SearchType.METADATA,
);
success?.response.results.map((hit) => hit.identifier);`,L=e=>e.replace(/^import[\s\S]*?from '[^']+';\n/gm,"").trim(),U=[T,k,E].map(L).join(`

`);let s=class extends f{constructor(){super(...arguments),this.query=A,this.rows=5,this.sample=!1,this.running=!1}render(){return h`
      <service-template
        serviceName="search-service"
        .usage=${x}
        .apiSource=${U}
      >
        <form slot="console" @submit=${this.run}>
          <label class="query">
            Query
            <input
              type="text"
              placeholder="Enter a search term"
              required
              autocomplete="off"
              spellcheck="false"
              .value=${this.query}
              @input=${e=>this.query=e.target.value}
            />
          </label>
          <label>
            Results
            <input
              type="number"
              min="1"
              max="20"
              .value=${String(this.rows)}
              @input=${e=>this.rows=Number(e.target.value)}
            />
          </label>
          <label class="check">
            <input
              type="checkbox"
              .checked=${this.sample}
              @change=${e=>this.sample=e.target.checked}
            />
            Sample data (works offline)
          </label>
          <button type="submit" ?disabled=${this.running}>Search</button>
          <div class="result" aria-live="polite" ?hidden=${!this.result}>
            ${this.result?this.renderResult(this.result):g}
          </div>
        </form>
        <div slot="usage-notes">
          <p>
            Searches archive.org's metadata search and models the response. The
            sample data skips the request and runs a canned response through the
            same <code>SearchResponse</code> model.
          </p>
        </div>
      </service-template>
    `}renderResult(e){return h`<code class="call">${e.call}</code> ${e.error?h`<code class="error">${e.error}</code>`:h`<p class="summary">${e.summary}</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Identifier</th>
                  <th scope="col">Title</th>
                  <th scope="col">Media type</th>
                </tr>
              </thead>
              <tbody>
                ${e.rows.map(t=>h`<tr>
                      <th scope="row">${t.identifier}</th>
                      <td>${t.title}</td>
                      <td>${t.mediatype}</td>
                    </tr>`)}
              </tbody>
            </table>`}`}async run(e){e.preventDefault();const t=this.query.trim(),c=Math.min(Math.max(this.rows||1,1),20),a={query:t,rows:c,fields:["identifier","title","mediatype"]},r=this.sample?"new SearchResponse(sampleResponse)":`search(${JSON.stringify(a)}, SearchType.METADATA)`;this.running=!0;try{let n;if(this.sample)n=new S(P);else{const{success:i,error:p}=await new v().search(a,w.METADATA);if(p||!i)throw new Error(p?`${p.type}: ${p.message}`:"No response");n=i}const{totalResults:l,returnedCount:u,results:m}=n.response;this.result={call:r,summary:`${u} of ${l} results`,rows:m.map(i=>({identifier:i.identifier??"",title:i.title?.value??"",mediatype:i.mediatype?.value??""}))}}catch(n){this.result={call:r,rows:[],error:`${n instanceof Error?n.message:n}${this.sample?"":'. Try "Sample data".'}`}}finally{this.running=!1}}static get styles(){return y`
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

      label.check {
        flex-direction: row;
        align-items: center;
        gap: 4px;
      }

      label.query input {
        min-width: 0;
        width: 14rem;
        max-width: 100%;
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
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 0.5rem;
        background: #fff;
        border: 1px solid #ccc;
        font-size: 0.85rem;
        overflow-x: auto;
      }

      .call,
      .error {
        overflow-wrap: anywhere;
      }

      .error {
        color: #b00020;
      }

      .summary {
        margin: 0;
        font-weight: 600;
      }

      table {
        border-collapse: collapse;
        font-size: 0.8rem;
      }

      th,
      td {
        text-align: left;
        padding: 2px 10px 2px 0;
        vertical-align: top;
        overflow-wrap: anywhere;
      }

      thead th {
        border-bottom: 1px solid #ccc;
      }
    `}};o([d()],s.prototype,"query",2);o([d()],s.prototype,"rows",2);o([d()],s.prototype,"sample",2);o([d()],s.prototype,"running",2);o([d()],s.prototype,"result",2);s=o([b("search-service-story")],s);export{s as SearchServiceStory};
