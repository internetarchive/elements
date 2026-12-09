import type { RetryConfiguring } from './fetch-retry/configuration/retry-configuring';

/**
 * Query params to merge into a request URL.
 *
 * The record form is the common case: values are stringified and URL-encoded,
 * and `undefined`/`null` entries are dropped so optional params can be passed
 * straight through without a conditional at the call site. Pass a
 * `URLSearchParams` when a key needs to repeat.
 */
export type QueryParams =
  | URLSearchParams
  | Record<string, string | number | boolean | null | undefined>;

/**
 * Base fetch options for FetchHandler
 */
export type FetchOptions = {
  requestInit?: RequestInit;
  retryConfig?: RetryConfiguring;
  /**
   * Set to opt this request into an automatic `X-CSRF-Token` header (when
   * the FetchHandler was constructed with a `getCsrfToken` source). Off by
   * default — only opt in once the target endpoint's CORS policy is known
   * to allow-list that header.
   */
  includeCsrfToken?: boolean;
  /**
   * Abort each attempt that takes longer than this many milliseconds. A
   * timed-out attempt fails with a `TimeoutError` and is retried only if the
   * retry configuration retries network errors. Unset by default, so a request
   * waits as long as the browser lets it. The FetchHandler's `requestTimeout`
   * constructor option supplies a default for requests that don't set one.
   */
  timeout?: number;
  /**
   * Whether a `GET` for the same URL that is already in flight is shared
   * instead of started again. Each caller gets its own copy of the response.
   * Falls back to the FetchHandler's `shareInFlightGets` constructor option,
   * which is off by default. Requests with their own `AbortSignal` or
   * `retryConfig`, and `Request` objects, are never shared. Two requests share
   * only if their URL, credentials, headers and `timeout` match.
   */
  shareInFlight?: boolean;
};

/**
 * A convenience type for FetchHandler methods with common API fetch options.
 */
export type ApiFetchOptions = {
  includeCredentials?: boolean;
  method?: string;
  body?: BodyInit;
  headers?: HeadersInit;
  retryConfig?: RetryConfiguring;
  /**
   * Query params merged into the request URL, overriding any of the same name
   * already present on it.
   */
  queryParams?: QueryParams;
  /**
   * Set to opt this request into an automatic `X-CSRF-Token` header (when
   * the FetchHandler was constructed with a `getCsrfToken` source). Off by
   * default — only opt in once the target endpoint's CORS policy is known
   * to allow-list that header.
   */
  includeCsrfToken?: boolean;
  /**
   * Abort each attempt that takes longer than this many milliseconds. A
   * timed-out attempt fails with a `TimeoutError` and is retried only if the
   * retry configuration retries network errors. Unset by default, so a request
   * waits as long as the browser lets it. The FetchHandler's `requestTimeout`
   * constructor option supplies a default for requests that don't set one.
   */
  timeout?: number;
  /**
   * Whether a `GET` for the same URL that is already in flight is shared
   * instead of started again. Each caller gets its own copy of the response.
   * Falls back to the FetchHandler's `shareInFlightGets` constructor option,
   * which is off by default. Requests with their own `AbortSignal` or
   * `retryConfig`, and `Request` objects, are never shared. Two requests share
   * only if their URL, credentials, headers and `timeout` match.
   */
  shareInFlight?: boolean;
};
