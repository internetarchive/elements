import { describe, expect, it } from 'vitest';
import { DefaultRetryConfiguration } from './default-retry-configuration';

describe('DefaultRetryConfiguration', () => {
  it('should not retry on null response', async () => {
    const config = new DefaultRetryConfiguration();
    expect(config.shouldRetry(null, 1)).to.be.false;
  });

  it('should not retry after max retries exceeded', async () => {
    const config = new DefaultRetryConfiguration({ maxRetries: 2 });
    const mockResponse = new Response(null, { status: 500 });
    expect(config.shouldRetry(mockResponse, 3)).to.be.false;
  });

  it('should retry transient status codes', async () => {
    const transientStatuses = [408, 429, 500, 502, 503, 504];
    const config = new DefaultRetryConfiguration({
      transientStatusCodes: new Set(transientStatuses),
    });
    for (const status of transientStatuses) {
      const mockResponse = new Response(null, { status });
      expect(config.shouldRetry(mockResponse, 1)).to.be.true;
    }
  });

  it('should not retry non-transient status codes', async () => {
    const config = new DefaultRetryConfiguration();
    const mockResponse = new Response(null, { status: 404 });
    expect(config.shouldRetry(mockResponse, 1)).to.be.false;
  });

  it('uses Retry-After header if present', async () => {
    const config = new DefaultRetryConfiguration();
    const headers = new Headers();
    headers.append('Retry-After', '3');
    const mockResponse = new Response(null, { status: 503, headers });
    expect(config.retryDelay(0, mockResponse)).to.equal(3000);
  });

  it('has exponential backoff delay', async () => {
    const config = new DefaultRetryConfiguration();
    expect(config.retryDelay(0)).to.equal(500);
    expect(config.retryDelay(1)).to.equal(1000);
    expect(config.retryDelay(2)).to.equal(2000);
  });

  it('caps retry delay at 10 seconds', async () => {
    const config = new DefaultRetryConfiguration();
    expect(config.retryDelay(10)).to.equal(10000);
    expect(config.retryDelay(20)).to.equal(10000);
  });

  describe('retryNetworkErrors', () => {
    it('is off by default', () => {
      const config = new DefaultRetryConfiguration();
      expect(config.shouldRetry(null, 0, new TypeError('Failed to fetch'))).to
        .be.false;
    });

    it('retries a TypeError and a TimeoutError when on', () => {
      const config = new DefaultRetryConfiguration({
        retryNetworkErrors: true,
      });
      expect(config.shouldRetry(null, 0, new TypeError('Failed to fetch'))).to
        .be.true;
      expect(
        config.shouldRetry(
          null,
          0,
          new DOMException('timed out', 'TimeoutError'),
        ),
      ).to.be.true;
    });

    it('does not retry an AbortError or any other error', () => {
      const config = new DefaultRetryConfiguration({
        retryNetworkErrors: true,
      });
      expect(
        config.shouldRetry(null, 0, new DOMException('aborted', 'AbortError')),
      ).to.be.false;
      expect(config.shouldRetry(null, 0, new Error('boom'))).to.be.false;
    });

    it('stops after maxRetries', () => {
      const config = new DefaultRetryConfiguration({
        maxRetries: 1,
        retryNetworkErrors: true,
      });
      expect(config.shouldRetry(null, 2, new TypeError('x'))).to.be.false;
    });

    it('uses the same backoff as a 5xx', () => {
      const config = new DefaultRetryConfiguration({
        retryNetworkErrors: true,
      });
      expect(config.retryDelay(1)).to.equal(1000);
    });
  });

  describe('jitter', () => {
    it('leaves the delay alone by default', () => {
      expect(new DefaultRetryConfiguration().retryDelay(1)).to.equal(1000);
    });

    it('shortens the delay by up to the jitter fraction', () => {
      const low = new DefaultRetryConfiguration({
        jitter: 0.5,
        random: () => 0,
      });
      const high = new DefaultRetryConfiguration({
        jitter: 0.5,
        random: () => 0.999,
      });
      expect(low.retryDelay(1)).to.equal(1000);
      expect(high.retryDelay(1)).to.be.within(500, 501);
    });

    it('does not jitter a Retry-After delay', () => {
      const config = new DefaultRetryConfiguration({
        jitter: 1,
        random: () => 0.9,
      });
      const headers = new Headers({ 'Retry-After': '3' });
      const response = new Response(null, { status: 503, headers });
      expect(config.retryDelay(0, response)).to.equal(3000);
    });
  });
});
