import type { LazyLoaderServiceInterface } from '../lazy-loader-service/lazy-loader-service-interface';

/**
 * Google's www.recaptcha.net mirror, which is reachable in regions where
 * www.google.com is blocked.
 */
export const RECAPTCHA_SCRIPT_URL =
  'https://www.recaptcha.net/recaptcha/api.js?onload=grecaptchaLoadedCallback&render=explicit';

/** How long to wait for the recaptcha library before giving up on it. */
export const RECAPTCHA_DEFAULT_LOAD_TIMEOUT_MS = 10000;

/** Hosts that serve the recaptcha library's own scripts. */
const RECAPTCHA_SCRIPT_HOSTS = [
  'www.gstatic.com',
  'www.gstatic.cn',
  'www.recaptcha.net',
  'www.google.com',
];

/**
 * Whether a script URL is one of the recaptcha library's own scripts. The path
 * is checked as well as the host so unrelated gstatic scripts don't count.
 */
function isRecaptchaScriptUrl(src: string): boolean {
  try {
    const url = new URL(src, window.location.href);
    return (
      RECAPTCHA_SCRIPT_HOSTS.includes(url.hostname) &&
      url.pathname.includes('/recaptcha/')
    );
  } catch {
    return false;
  }
}

/**
 * Thrown when the recaptcha library can't be loaded: a script failed to load
 * (blocked, offline) or the library never called back within the timeout.
 */
export class RecaptchaLoadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RecaptchaLoadError';
  }
}

/** The load in progress, shared so concurrent callers don't fight over the callback. */
let loadInFlight: Promise<ReCaptchaV2.ReCaptcha> | undefined;

/**
 * Loads the recaptcha library and resolves once it is ready to use.
 *
 * Every caller on the page shares one load, and callers after it has finished
 * get the library straight away. Rejects with a
 * `RecaptchaLoadError` if the script, or a script it adds to the page, fails
 * to load, or if the library doesn't call back within `timeout` milliseconds. A failed load isn't remembered, so
 * calling this again tries again.
 */
export function loadRecaptchaLibrary(options: {
  lazyLoader: LazyLoaderServiceInterface;
  timeout?: number;
}): Promise<ReCaptchaV2.ReCaptcha> {
  // Once the library has loaded, the script won't run its callback again.
  if (typeof window.grecaptcha?.render === 'function') {
    return Promise.resolve(window.grecaptcha);
  }
  if (loadInFlight) return loadInFlight;

  const timeoutMs = options.timeout ?? RECAPTCHA_DEFAULT_LOAD_TIMEOUT_MS;

  const promise = new Promise<ReCaptchaV2.ReCaptcha>((resolve, reject) => {
    let settled = false;

    const fail = (message: string): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      observer.disconnect();
      reject(new RecaptchaLoadError(message));
    };

    // The library isn't usable the moment its script has loaded, so, as Google
    // recommends, a callback is hung on `window` before the load starts. It
    // stays defined after a timeout so a script that arrives late finds it.
    window.grecaptchaLoadedCallback = (): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      observer.disconnect();
      resolve(window.grecaptcha);
    };

    // The script loaded below adds the library's main script from gstatic.com
    // itself, so that script's load failure is only seen by watching the page.
    // Scripts from the lazy loader are skipped: it retries and reports its own.
    const observer = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach(node => {
          if (
            node instanceof HTMLScriptElement &&
            !node.hasAttribute('owner') &&
            isRecaptchaScriptUrl(node.src)
          ) {
            node.addEventListener(
              'error',
              () => fail('grecaptcha script failed to load'),
              { once: true },
            );
          }
        });
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });

    const timer = setTimeout(
      () => fail('grecaptcha failed to execute callback'),
      timeoutMs,
    );

    options.lazyLoader
      .loadScript({ src: RECAPTCHA_SCRIPT_URL })
      .catch(() => fail('grecaptcha script failed to load'));
  });

  loadInFlight = promise;
  const clear = (): void => {
    if (loadInFlight === promise) loadInFlight = undefined;
  };
  promise.then(clear, clear);
  return promise;
}

declare global {
  interface Window {
    /** Called by the recaptcha script once it's ready, see `loadRecaptchaLibrary`. */
    grecaptchaLoadedCallback?: () => void;
  }
}
