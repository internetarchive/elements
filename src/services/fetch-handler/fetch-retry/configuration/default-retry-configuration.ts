import type { RetryConfiguring } from './retry-configuring';
import type { Milliseconds } from './milliseconds';

/**
 * A retry configuration that retries twice for transient errors
 * with exponential retry delay as well as `Retry-After` header support.
 */
export class DefaultRetryConfiguration implements RetryConfiguring {
  static readonly shared: Readonly<RetryConfiguring> =
    new DefaultRetryConfiguration();

  private readonly maxRetries: Readonly<number> = 2;

  private readonly retryNetworkErrors: Readonly<boolean> = false;

  private readonly jitter: Readonly<number> = 0;

  private readonly random: () => number = Math.random;

  constructor(options?: {
    maxRetries?: number;
    transientStatusCodes?: Set<number>;
    /**
     * Also retry a request that never got a response: a network failure
     * (`TypeError` from `fetch`) or a timeout (`TimeoutError`). A request the
     * caller aborted is never retried. Off by default.
     */
    retryNetworkErrors?: boolean;
    /**
     * Randomly shorten each backoff delay by up to this fraction (0 to 1), so
     * callers that failed together don't all retry together. 0.5 turns a 1000ms
     * delay into 500ms to 1000ms. A `Retry-After` delay is left as the server
     * sent it. Off (0) by default.
     */
    jitter?: number;
    /** Source of randomness for `jitter`, from 0 up to but not including 1. */
    random?: () => number;
  }) {
    if (options?.retryNetworkErrors !== undefined) {
      this.retryNetworkErrors = options.retryNetworkErrors;
    }
    if (options?.jitter !== undefined) {
      this.jitter = Math.min(Math.max(options.jitter, 0), 1);
    }
    if (options?.random !== undefined) this.random = options.random;
    if (options?.maxRetries !== undefined) {
      this.maxRetries = options.maxRetries;
    }
    if (options?.transientStatusCodes !== undefined) {
      this.transientStatusCodes = options.transientStatusCodes;
    }
  }

  readonly transientStatusCodes: ReadonlySet<number> = new Set([
    408, // Request Timeout
    429, // Too Many Requests
    500, // Internal Server Error
    502, // Bad Gateway
    503, // Service Unavailable
    504, // Gateway Timeout
    522, // Cloudflare Origin Server Connection Timed Out
  ]);

  shouldRetry(
    response: Response | null,
    retryNumber: number,
    error?: unknown,
  ): boolean {
    if (retryNumber > this.maxRetries) return false;
    if (response === null) {
      return this.retryNetworkErrors && isRetryableNetworkError(error);
    }
    const isTransient = this.transientStatusCodes.has(response.status);
    return isTransient;
  }

  retryDelay(
    retryNumber: number,
    response?: Response | null,
  ): Milliseconds | null {
    // If we have a Retry-After header, use that
    const retryAfter = response?.headers.get('Retry-After');
    if (retryAfter) {
      const retryAfterSeconds = parseInt(retryAfter, 10);
      if (!isNaN(retryAfterSeconds)) {
        return retryAfterSeconds * 1000;
      }
    }

    // Exponential backoff up to 10 seconds
    const delay = Math.min(500 * 2 ** retryNumber, 10000);
    return this.jitter ? delay * (1 - this.jitter * this.random()) : delay;
  }
}

/**
 * A failure to get any response: `fetch` rejects with a `TypeError`, or a
 * timeout aborts the attempt. A caller's own abort (`AbortError`) isn't one.
 * With no error to look at, the failure counts as a network error.
 */
const isRetryableNetworkError = (error: unknown): boolean => {
  if (error === undefined) return true;
  if (error instanceof TypeError) return true;
  return error instanceof Error && error.name === 'TimeoutError';
};
