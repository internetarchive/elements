import { afterEach, describe, expect, it, vi } from 'vitest';
import { MockGrecaptcha } from './mock-grecaptcha.test-helper';
import { MockLazyLoaderService } from './mock-lazy-loader.test-helper';
import {
  loadRecaptchaLibrary,
  RECAPTCHA_SCRIPT_URL,
  RecaptchaLoadError,
} from './recaptcha-library';

type CallbackWindow = { grecaptchaLoadedCallback?: () => void };

describe('loadRecaptchaLibrary', () => {
  afterEach(() => {
    vi.useRealTimers();
    delete (window as unknown as { grecaptcha?: unknown }).grecaptcha;
    delete (window as unknown as CallbackWindow).grecaptchaLoadedCallback;
  });

  it('loads from www.recaptcha.net and resolves once the script calls back', async () => {
    const grecaptcha = new MockGrecaptcha({ mode: 'success' });
    const lazyLoader = new MockLazyLoaderService(() => {
      window.grecaptcha = grecaptcha as unknown as typeof window.grecaptcha;
      (window as unknown as CallbackWindow).grecaptchaLoadedCallback?.();
    });

    const library = await loadRecaptchaLibrary({ lazyLoader, timeout: 100 });

    expect(library).to.equal(grecaptcha);
    expect(lazyLoader.loadScriptSrc).to.equal(RECAPTCHA_SCRIPT_URL);
    expect(RECAPTCHA_SCRIPT_URL).to.include('https://www.recaptcha.net/');
  });

  it('rejects with a RecaptchaLoadError when the script fails to load', async () => {
    const lazyLoader = new MockLazyLoaderService();
    lazyLoader.loadScript = (): Promise<void> =>
      Promise.reject(new Error('blocked'));

    const error = await loadRecaptchaLibrary({
      lazyLoader,
      timeout: 10000,
    }).catch(e => e);

    expect(error).to.be.instanceOf(RecaptchaLoadError);
    expect(error.message).to.equal('grecaptcha script failed to load');
  });

  it('rejects with a RecaptchaLoadError when the library never calls back', async () => {
    vi.useFakeTimers();
    const result = loadRecaptchaLibrary({
      lazyLoader: new MockLazyLoaderService(),
      timeout: 500,
    });
    const assertion = expect(result).rejects.toThrow(RecaptchaLoadError);

    await vi.advanceTimersByTimeAsync(500);

    await assertion;
  });

  it('shares one load between concurrent callers', async () => {
    const lazyLoader = new MockLazyLoaderService(() => {
      window.grecaptcha = new MockGrecaptcha({
        mode: 'success',
      }) as unknown as typeof window.grecaptcha;
      (window as unknown as CallbackWindow).grecaptchaLoadedCallback?.();
    });
    const loadScript = vi.spyOn(lazyLoader, 'loadScript');

    const [a, b] = await Promise.all([
      loadRecaptchaLibrary({ lazyLoader }),
      loadRecaptchaLibrary({ lazyLoader }),
    ]);

    expect(a).to.equal(b);
    expect(loadScript).toHaveBeenCalledTimes(1);
  });

  it('tries again after a failed load', async () => {
    const failing = new MockLazyLoaderService();
    failing.loadScript = (): Promise<void> => Promise.reject(new Error('x'));
    await loadRecaptchaLibrary({ lazyLoader: failing }).catch(() => {});

    const lazyLoader = new MockLazyLoaderService(() => {
      window.grecaptcha = new MockGrecaptcha({
        mode: 'success',
      }) as unknown as typeof window.grecaptcha;
      (window as unknown as CallbackWindow).grecaptchaLoadedCallback?.();
    });

    await expect(loadRecaptchaLibrary({ lazyLoader })).resolves.toBeTruthy();
  });

  it('resolves straight away when the library is already loaded', async () => {
    const grecaptcha = new MockGrecaptcha({ mode: 'success' });
    window.grecaptcha = grecaptcha as unknown as typeof window.grecaptcha;
    const lazyLoader = new MockLazyLoaderService();

    const library = await loadRecaptchaLibrary({ lazyLoader, timeout: 100 });

    expect(library).to.equal(grecaptcha);
    expect(lazyLoader.loadScriptSrc).to.be.undefined;
  });
});
