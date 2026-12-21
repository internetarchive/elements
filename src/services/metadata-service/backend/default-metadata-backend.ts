/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Result } from '../../result-type/result-type';
import {
  MetadataServiceError,
  MetadataServiceErrorType,
} from '../metadata-service-error';
import type { MetadataBackendInterface } from './metadata-backend-interface';
import type { MetadataPatchOperation } from '../metadata-patch';
import type { FetchHandlerInterface } from '../../fetch-handler/fetch-handler-interface';
import {
  fetchForService,
  getSharedServiceFetchHandler,
} from '../../fetch-handler/shared-service-fetch-handler';

/**
 * The DefaultSearchBackend performs a `window.fetch` request to archive.org
 */
export class DefaultMetadataBackend implements MetadataBackendInterface {
  private baseUrl: string;

  private includeCredentials: boolean;

  private requestScope?: string;

  private fetchHandler: FetchHandlerInterface;

  constructor(options?: {
    baseUrl?: string;
    includeCredentials?: boolean;
    scope?: string;
    /**
     * The fetch handler requests go through. Defaults to a shared one that
     * retries transient failures and shares identical in-flight `GET`s.
     */
    fetchHandler?: FetchHandlerInterface;
  }) {
    this.baseUrl = options?.baseUrl ?? 'archive.org';
    this.fetchHandler = options?.fetchHandler ?? getSharedServiceFetchHandler();

    if (options?.includeCredentials !== undefined) {
      this.includeCredentials = options.includeCredentials;
    } else {
      // include credentials if the request is coming from an archive.org domain
      // since credentialed requests are only allowed from archive.org domains
      // due to CORS restrictions, see
      // https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSNotSupportingCredentials
      this.includeCredentials =
        window.location.href.match(/^https?:\/\/.*archive\.org(:[0-9]+)?/) !==
        null;
    }

    if (options?.scope !== undefined) {
      this.requestScope = options.scope;
    } else {
      const currentUrl = new URL(window.location.href);
      const scope = currentUrl.searchParams.get('scope');
      if (scope) {
        this.requestScope = scope;
      }
    }
  }

  /** @inheritdoc */
  async fetchMetadata(
    identifier: string,
    keypath?: string,
  ): Promise<Result<any, MetadataServiceError>> {
    // `.` and `..` would climb out of /metadata/ once the URL is resolved, so
    // they are refused. Every other part is encoded, so none can add a query
    // string or more path.
    const keyParts = keypath ? keypath.split('/') : [];
    if ([identifier, ...keyParts].some(part => part === '.' || part === '..')) {
      return {
        error: new MetadataServiceError(
          MetadataServiceErrorType.itemNotFound,
          'Invalid identifier or path',
        ),
      };
    }
    const path = keyParts.map(part => `/${encodeURIComponent(part)}`).join('');
    const url = `https://${this.baseUrl}/metadata/${encodeURIComponent(
      identifier,
    )}${path}`;
    return this.fetchUrl(url);
  }

  /**
   * @inheritdoc
   *
   * Makes a single attempt: a write that timed out may still have queued its
   * task, and retrying would queue another.
   */
  async writeMetadata(
    identifier: string,
    target: string,
    patch: MetadataPatchOperation[],
  ): Promise<Result<any, MetadataServiceError>> {
    if (!identifier || identifier === '.' || identifier === '..') {
      return this.getErrorResult(
        MetadataServiceErrorType.itemNotFound,
        'Invalid identifier',
      );
    }
    const url = `https://${this.baseUrl}/metadata/${encodeURIComponent(
      identifier,
    )}`;
    const body = new URLSearchParams({
      '-target': target,
      '-patch': JSON.stringify(patch),
    });

    const result = await this.fetchUrl(url, {
      skipScope: true,
      requestOptions: {
        method: 'POST',
        credentials: this.includeCredentials ? 'include' : 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
        body,
      },
    });

    // MDAPI reports a rejected write as `{ success: false, error }`
    if (result.error?.type === MetadataServiceErrorType.searchEngineError) {
      return this.getErrorResult(
        MetadataServiceErrorType.writeError,
        result.error.message,
        result.error.details,
      );
    }
    if (result.success && result.success.success !== true) {
      return this.getErrorResult(
        MetadataServiceErrorType.writeError,
        'Metadata write was not accepted',
        result.success,
      );
    }
    return result;
  }

  /**
   * Fires a request to the URL (with this backend's options applied) and
   * asynchronously returns a Result object containing either the raw response
   * JSON or a MetadataServiceError.
   */
  protected async fetchUrl(
    url: string,
    options?: {
      requestOptions?: RequestInit;
      /** Leaves the page's `scope` param off the request (used for writes) */
      skipScope?: boolean;
    },
  ): Promise<Result<any, MetadataServiceError>> {
    const finalUrl = new URL(url);
    if (this.requestScope && !options?.skipScope) {
      finalUrl.searchParams.set('scope', this.requestScope);
    }

    let response: Response;
    // first try the fetch and return a networkError if it fails
    try {
      const fetchOptions = options?.requestOptions ?? {
        credentials: this.includeCredentials ? 'include' : 'same-origin',
      };
      response = await this.send(finalUrl.href, fetchOptions);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === 'string'
            ? err
            : 'Unknown error';
      return this.getErrorResult(
        MetadataServiceErrorType.networkError,
        message,
      );
    }

    // then try json decoding and return a decodingError if it fails
    try {
      const json = await response.json();
      // the advanced search endpoint doesn't return an HTTP Error 400
      // and instead returns an HTTP 200 with an `error` key in the payload
      const error = json['error'];
      if (error) {
        const forensics = json['forensics'];
        return this.getErrorResult(
          MetadataServiceErrorType.searchEngineError,
          error,
          forensics,
        );
      } else {
        // success
        return { success: json };
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === 'string'
            ? err
            : 'Unknown error';
      return this.getErrorResult(
        MetadataServiceErrorType.decodingError,
        message,
      );
    }
  }

  /** Sends a request through the fetch handler: a GET is retried and shared, a write is one attempt. */
  private send(url: string, requestInit: RequestInit): Promise<Response> {
    return fetchForService(this.fetchHandler, url, requestInit);
  }

  private getErrorResult(
    errorType: MetadataServiceErrorType,
    message?: string,
    details?: any,
  ): Result<any, MetadataServiceError> {
    const error = new MetadataServiceError(errorType, message, details);
    const result = { error };
    return result;
  }
}
