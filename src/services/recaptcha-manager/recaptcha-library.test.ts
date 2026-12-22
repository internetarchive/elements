import { afterEach, describe, expect, it, vi } from 'vitest';
import { MockGrecaptcha } from './mock-grecaptcha.test-helper';
import { MockLazyLoaderService } from './mock-lazy-loader.test-helper';
import {
  loadRecaptchaLibrary,
  RECAPTCHA_SCRIPT_URL,
  RecaptchaLoadError,
} from './recaptcha-library';

describe('loadRecaptchaLibrary', () => {
  afterEach(() => {
    vi.useRealTimers();
    delete (window as unknown as { grecaptcha?: unknown }).grecaptcha;
    delete window.grecaptchaLoadedCallback;
    document.querySelectorAll('script[data-test-recaptcha]').forEach(el => {
      el.remove();
    });
  });

  /** Adds a script tag the way the recaptcha library does, without fetching it. */
  function addLibraryScript(src: string): HTMLScriptElement {
    const script = document.createElement('script');
    script.dataset.testRecaptcha = '';
    script.type = 'text/plain';
    script.src = src;
    document.head.appendChild(script);
    return script;
  }

  it('loads from www.recaptcha.net and resolves once the script calls back', async () => {
    const grecaptcha = new MockGrecaptcha({ mode: 'success' });
    const lazyLoader = new MockLazyLoaderService(() => {
      window.grecaptcha = grecaptcha as unknown as typeof window.grecaptcha;
      window.grecaptchaLoadedCallback?.();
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
      window.grecaptchaLoadedCallback?.();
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
      window.grecaptchaLoadedCallback?.();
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

  it('rejects quickly when a script the library adds from gstatic.com fails', async () => {
    let added: HTMLScriptElement | undefined;
    const lazyLoader = new MockLazyLoaderService(() => {
      added = addLibraryScript(
        'https://www.gstatic.com/recaptcha/releases/x/recaptcha__en.js',
      );
    });

    const result = loadRecaptchaLibrary({ lazyLoader, timeout: 600000 });
    await new Promise(resolve => {
      setTimeout(resolve, 0);
    });
    added?.dispatchEvent(new Event('error'));
    const error = await result.catch(e => e);

    expect(error).to.be.instanceOf(RecaptchaLoadError);
    expect(error.message).to.equal('grecaptcha script failed to load');
  });

  it('ignores a failing script that is not part of recaptcha', async () => {
    vi.useFakeTimers();
    let added: HTMLScriptElement | undefined;
    const lazyLoader = new MockLazyLoaderService(() => {
      added = addLibraryScript('https://www.gstatic.com/firebasejs/x.js');
    });

    const result = loadRecaptchaLibrary({ lazyLoader, timeout: 500 });
    const assertion = expect(result).rejects.toThrow(
      'grecaptcha failed to execute callback',
    );
    await vi.advanceTimersByTimeAsync(10);
    added?.dispatchEvent(new Event('error'));
    await vi.advanceTimersByTimeAsync(500);

    await assertion;
  });
});
