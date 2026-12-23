import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { MockInstance } from 'vitest';
import { FetchRetrier } from './fetch-retrier';
import { MockAnalyticsHandler } from '../test-helpers/mock-analytics-handler.test-helper';
import { DefaultRetryConfiguration } from './configuration/default-retry-configuration';
import { MockRetryConfig } from '../test-helpers/mock-retry-config.test-helper';

describe('FetchRetrier', () => {
  let fetchStub: MockInstance<typeof fetch>;
  let analytics: MockAnalyticsHandler;

  beforeEach(() => {
    analytics = new MockAnalyticsHandler();
    fetchStub = vi.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    fetchStub.mockRestore();
  });

  it('returns response on first success', async () => {
    fetchStub.mockResolvedValue(new Response('ok', { status: 200 }));
    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
      retryConfig: new MockRetryConfig(),
    });

    const res = await retrier.fetchRetry('https://foo.org/data');

    expect(res.status).to.equal(200);
    expect(fetchStub.mock.calls.length).to.equal(1);
    expect(analytics.events.length).to.equal(0);
  });

  it('does not retry on 4xx and logs event', async () => {
    fetchStub.mockResolvedValue(new Response('forbidden', { status: 403 }));
    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
    });

    const res = await retrier.fetchRetry('https://foo.org/403');

    expect(res.status).to.equal(403);
    expect(fetchStub.mock.calls.length).to.equal(1);
    expect(analytics.events[0].action).to.equal('status403Response');
  });

  it('does not retry on 404 and logs event', async () => {
    fetchStub.mockResolvedValue(new Response('not found', { status: 404 }));
    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
    });

    const res = await retrier.fetchRetry('https://foo.org/404');

    expect(res.status).to.equal(404);
    expect(fetchStub.mock.calls.length).to.equal(1);
    expect(analytics.events[0].action).to.equal('status404Response');
  });

  it('retries on 4xx if shouldRetry is true in ApiRequestInit', async () => {
    fetchStub.mockResolvedValueOnce(
      new Response('bad request', { status: 400 }),
    );
    fetchStub.mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
    });

    const res = await retrier.fetchRetry('https://foo.org/should-retry', {
      retryConfig: new MockRetryConfig(),
    });

    expect(res.status).to.equal(200);
    expect(fetchStub.mock.calls.length).to.equal(2);
    expect(analytics.events.some(e => e.action === 'retryingFetch')).to.be.true;
  });

  it('retries on 500 and logs retry/failure events', async () => {
    fetchStub.mockResolvedValueOnce(new Response('fail', { status: 500 }));
    fetchStub.mockResolvedValueOnce(
      new Response('fail again', { status: 500 }),
    );
    fetchStub.mockResolvedValueOnce(
      new Response('still fail', { status: 500 }),
    );

    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
      retryConfig: new MockRetryConfig(),
    });

    const res = await retrier.fetchRetry('https://foo.org/fail');

    expect(res.status).to.equal(500);
    expect(fetchStub.mock.calls.length).to.equal(3);
    expect(analytics.events.some(e => e.action === 'retryingFetch')).to.be.true;
    expect(analytics.events.some(e => e.action === 'fetchFailed')).to.be.true;
  });

  it('retries on fetch error and eventually succeeds', async () => {
    fetchStub.mockRejectedValueOnce(new Error('Network error'));
    fetchStub.mockResolvedValueOnce(new Response('ok', { status: 200 }));

    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
      retryConfig: new MockRetryConfig(),
    });

    const res = await retrier.fetchRetry('https://foo.org/retry');

    expect(res.status).to.equal(200);
    expect(fetchStub.mock.calls.length).to.equal(2);
    expect(analytics.events.some(e => e.action === 'retryingFetch')).to.be.true;
  });

  it('throws and logs when retries are exhausted due to network error', async () => {
    fetchStub.mockRejectedValue(new Error('Boom'));

    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
      retryConfig: new MockRetryConfig(),
    });

    try {
      await retrier.fetchRetry('https://foo.org/networkfail');
      throw new Error('Should have thrown');
    } catch (err: unknown) {
      expect((err as Error).message).to.equal('Boom');
    }

    expect(fetchStub.mock.calls.length).to.equal(3);
    expect(analytics.events.some(e => e.action === 'fetchFailed')).to.be.true;
  });

  it('detects content blocker error and does not retry', async () => {
    const blockerError = new TypeError('Content Blocker denied request');
    fetchStub.mockRejectedValue(blockerError);

    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
    });

    try {
      await retrier.fetchRetry('https://foo.org/blocked');
      throw new Error('Should have thrown');
    } catch (err: unknown) {
      expect(err).to.equal(blockerError);
    }

    expect(fetchStub.mock.calls.length).to.equal(1);
    expect(
      analytics.events.some(
        e => e.action === 'contentBlockerDetectedNotRetrying',
      ),
    ).to.be.true;
  });

  it('sleeps for each retry attempt', async () => {
    const retryConfig = new MockRetryConfig();
    const retryDelaySpy = vi.spyOn(retryConfig, 'retryDelay');
    fetchStub.mockResolvedValue(new Response(null, { status: 500 }));

    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
      retryConfig: retryConfig,
    });

    const res = await retrier.fetchRetry('https://foo.org/retry-fail');

    expect(res.status).to.equal(500);
    expect(fetchStub.mock.calls.length).to.equal(3);
    expect(retryDelaySpy.mock.calls.length).to.equal(2);
  });

  it('does not retry 5xx when NoRetryConfiguration is used', async () => {
    fetchStub.mockResolvedValue(new Response('server error', { status: 500 }));
    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
      retryConfig: new (class {
        shouldRetry() {
          return false;
        }
        retryDelay() {
          return 0;
        }
      })(),
    });

    const res = await retrier.fetchRetry('https://foo.org/no-retry-500');
    expect(res.status).to.equal(500);
    expect(fetchStub.mock.calls.length).to.equal(1);
    expect(analytics.events.some(e => e.action === 'fetchFailed')).to.be.true;
  });

  it('does not retry on error when configuration disables retries', async () => {
    fetchStub.mockRejectedValue(new Error('Immediate failure'));
    const retrier = new FetchRetrier({
      analyticsHandler: analytics,
      retryConfig: new (class {
        shouldRetry() {
          return false;
        }
        retryDelay() {
          return 0;
        }
      })(),
    });

    try {
      await retrier.fetchRetry('https://foo.org/no-retry-error');
      throw new Error('Should have thrown');
    } catch (err: unknown) {
      expect((err as Error).message).to.equal('Immediate failure');
    }

    expect(fetchStub.mock.calls.length).to.equal(1);
    expect(analytics.events.some(e => e.action === 'fetchFailed')).to.be.true;
  });

  describe('timeout', () => {
    it('passes the init through untouched without a timeout', async () => {
      fetchStub.mockResolvedValue(new Response('ok'));
      const requestInit = { method: 'GET' };
      await new FetchRetrier().fetchRetry('https://foo.org/a', { requestInit });
      expect(fetchStub.mock.calls[0][1]).to.equal(requestInit);
    });

    it('aborts an attempt that hangs and rejects with a TimeoutError', async () => {
      fetchStub.mockImplementation(
        (_url, init) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () =>
              reject(init.signal?.reason),
            );
          }),
      );
      const retrier = new FetchRetrier({ analyticsHandler: analytics });
      let error: unknown;
      try {
        await retrier.fetchRetry('https://foo.org/hang', { timeout: 20 });
      } catch (e) {
        error = e;
      }
      expect((error as Error).name).to.equal('TimeoutError');
      expect(fetchStub.mock.calls.length).to.equal(1);
    });

    it('gives each retry a fresh timeout', async () => {
      const signals: (AbortSignal | null | undefined)[] = [];
      fetchStub.mockImplementation(async (_url, init) => {
        signals.push(init?.signal);
        throw new TypeError('Failed to fetch');
      });
      const retrier = new FetchRetrier({
        retryConfig: new DefaultRetryConfiguration({
          maxRetries: 1,
          retryNetworkErrors: true,
        }),
      });
      vi.useFakeTimers();
      const result = retrier
        .fetchRetry('https://foo.org/a', { timeout: 1000 })
        .catch(e => e);
      await vi.runAllTimersAsync();
      await result;
      vi.useRealTimers();
      expect(signals.length).to.be.greaterThan(1);
      expect(new Set(signals).size).to.equal(signals.length);
    });

    it('still honors a signal the caller passed', async () => {
      const controller = new AbortController();
      fetchStub.mockImplementation(
        (_url, init) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () =>
              reject(init.signal?.reason),
            );
          }),
      );
      const retrier = new FetchRetrier({
        retryConfig: new DefaultRetryConfiguration({
          retryNetworkErrors: true,
        }),
      });
      const result = retrier
        .fetchRetry('https://foo.org/a', {
          timeout: 60000,
          requestInit: { signal: controller.signal },
        })
        .catch(e => e);
      controller.abort();
      const error = await result;
      expect((error as Error).name).to.equal('AbortError');
      expect(fetchStub.mock.calls.length).to.equal(1);
    });
  });

  describe('retrying network errors', () => {
    it('hands the error to the retry configuration', async () => {
      const error = new TypeError('Failed to fetch');
      fetchStub.mockRejectedValue(error);
      const shouldRetry = vi.fn().mockReturnValue(false);
      const retrier = new FetchRetrier({
        retryConfig: { shouldRetry, retryDelay: () => 0 },
      });
      await retrier.fetchRetry('https://foo.org/a').catch(() => {});
      expect(shouldRetry).toHaveBeenCalledWith(null, 0, error);
    });

    it('retries a TypeError with the default config once opted in', async () => {
      fetchStub.mockRejectedValueOnce(new TypeError('Failed to fetch'));
      fetchStub.mockResolvedValueOnce(new Response('ok'));
      const retrier = new FetchRetrier({
        retryConfig: new DefaultRetryConfiguration({
          retryNetworkErrors: true,
        }),
      });
      vi.useFakeTimers();
      const result = retrier.fetchRetry('https://foo.org/a');
      await vi.runAllTimersAsync();
      const res = await result;
      vi.useRealTimers();
      expect(res.status).to.equal(200);
      expect(fetchStub.mock.calls.length).to.equal(2);
    });

    it('does not retry a TypeError with the default config', async () => {
      fetchStub.mockRejectedValue(new TypeError('Failed to fetch'));
      await new FetchRetrier().fetchRetry('https://foo.org/a').catch(() => {});
      expect(fetchStub.mock.calls.length).to.equal(1);
    });

    it('does not retry once the caller has aborted', async () => {
      const controller = new AbortController();
      controller.abort();
      fetchStub.mockRejectedValue(new TypeError('x'));
      const retrier = new FetchRetrier({ retryConfig: new MockRetryConfig() });
      await retrier
        .fetchRetry('https://foo.org/a', {
          requestInit: { signal: controller.signal },
        })
        .catch(() => {});
      expect(fetchStub.mock.calls.length).to.equal(1);
    });
  });
});
