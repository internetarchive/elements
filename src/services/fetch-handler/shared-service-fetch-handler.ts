import { FetchHandler } from './fetch-handler';
import type { FetchHandlerInterface } from './fetch-handler-interface';
import { FetchRetryConfig } from './fetch-retry/configuration/configurations';

let shared: FetchHandlerInterface | undefined;

/**
 * The fetch handler the search and metadata backends use unless they're given
 * one. It shares identical in-flight `GET`s, so two callers asking for the same
 * URL at the same time cost one network request.
 *
 * It is created with a `searchParams` that holds no params (an empty string
 * would fall back to the page's query string) so it never adds `reCache=1` to a
 * request URL. The search backend turns a page's `reCache` param into the PPS
 * `caching` flag itself.
 */
export const getSharedServiceFetchHandler = (): FetchHandlerInterface => {
  shared ??= new FetchHandler({ searchParams: '?', shareInFlightGets: true });
  return shared;
};

/**
 * Send a service request through the handler. A `GET` gets the handler's
 * retries and in-flight sharing. Anything else is a single attempt, since a
 * retried write or `POST` may be applied twice.
 */
export const fetchForService = (
  handler: FetchHandlerInterface,
  url: string,
  requestInit: RequestInit,
): Promise<Response> => {
  const isGet = (requestInit.method ?? 'GET').toUpperCase() === 'GET';
  return handler.fetch(url, {
    requestInit,
    ...(!isGet && { retryConfig: FetchRetryConfig.noRetry }),
  });
};
