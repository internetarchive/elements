import { LazyLoaderService } from '../lazy-loader-service/lazy-loader-service';
import type { LazyLoaderServiceInterface } from '../lazy-loader-service/lazy-loader-service-interface';
import type {
  RecaptchaWidgetConfig,
  RecaptchaWidgetInterface,
} from './recaptcha-widget';
import { loadRecaptchaLibrary } from './recaptcha-library';
import { RecaptchaWidget } from './recaptcha-widget';

export interface RecaptchaManagerInterface {
  /**
   * Changes the manager's timeout delay to the given number of milliseconds.
   */
  setTimeoutDelay(delay: number): void;

  /**
   * Load a recaptcha widget for a given site key or the default site key.
   */
  getRecaptchaWidget(options?: {
    siteKey?: string;
    recaptchaParams?: ReCaptchaV2.Parameters &
      Pick<RecaptchaWidgetConfig, 'zIndex'>;
  }): Promise<RecaptchaWidgetInterface>;
}

export class RecaptchaManager implements RecaptchaManagerInterface {
  private static readonly DEFAULT_TIMEOUT = 10000;

  private lazyLoader: LazyLoaderServiceInterface;

  private defaultSiteKey?: string;

  private recaptchaCache: Record<string, RecaptchaWidget> = {};

  /**
   * How long in milliseconds to wait for the recaptcha library to load before timing out.
   */
  private timeout = RecaptchaManager.DEFAULT_TIMEOUT;

  constructor(options?: {
    defaultSiteKey?: string;
    lazyLoader?: LazyLoaderServiceInterface;
    grecaptchaLibrary?: ReCaptchaV2.ReCaptcha; // allows dependency injection or will be lazy loaded
    timeout?: number;
  }) {
    this.defaultSiteKey = options?.defaultSiteKey;
    this.lazyLoader = options?.lazyLoader ?? new LazyLoaderService();
    this.grecaptchaLibraryCache = options?.grecaptchaLibrary;
    this.timeout = options?.timeout ?? RecaptchaManager.DEFAULT_TIMEOUT;
  }

  /** @inheritdoc */
  setTimeoutDelay(delay: number): void {
    this.timeout = delay;
  }

  /** @inheritdoc */
  async getRecaptchaWidget(options?: {
    siteKey?: string;
    recaptchaParams?: ReCaptchaV2.Parameters &
      Pick<RecaptchaWidgetConfig, 'zIndex'>;
  }): Promise<RecaptchaWidgetInterface> {
    const key = options?.siteKey ?? this.defaultSiteKey;
    if (!key) {
      throw new Error('The reCaptcha widget requires a site key');
    }

    // Widgets with different params are different widgets, so each gets its
    // own cache entry and its own container.
    const params = options?.recaptchaParams;
    const cacheKey = params ? `${key}|${JSON.stringify(params)}` : key;
    const cached = this.recaptchaCache[cacheKey];
    if (cached) return cached;

    const grecaptchaLibrary = await this.getRecaptchaLibrary();
    const recaptcha = new RecaptchaWidget(
      {
        siteKey: key,
        grecaptchaLibrary,
        containerId: params
          ? `recaptchaManager-${key}-${Object.keys(this.recaptchaCache).length}`
          : undefined,
      },
      params,
    );

    this.recaptchaCache[cacheKey] = recaptcha;
    return recaptcha;
  }

  /**
   * Load the Recaptcha library from Google's www.recaptcha.net mirror, which
   * is reachable in regions where www.google.com is blocked. Rejects with a
   * `RecaptchaLoadError` if it can't be loaded.
   */
  private async getRecaptchaLibrary(): Promise<ReCaptchaV2.ReCaptcha> {
    if (this.grecaptchaLibraryCache) {
      return this.grecaptchaLibraryCache;
    }
    this.grecaptchaLibraryCache = await loadRecaptchaLibrary({
      lazyLoader: this.lazyLoader,
      timeout: this.timeout,
    });
    return this.grecaptchaLibraryCache;
  }

  /** don't use directly, use `getRecaptchaLibrary()` */
  private grecaptchaLibraryCache?: ReCaptchaV2.ReCaptcha;
}
