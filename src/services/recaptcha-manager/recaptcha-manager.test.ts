import { afterEach, describe, expect, it } from 'vitest';
import { MockGrecaptcha } from './mock-grecaptcha.test-helper';
import { RecaptchaLoadError } from './recaptcha-library';
import { RecaptchaManager } from './recaptcha-manager';
import { MockLazyLoaderService } from './mock-lazy-loader.test-helper';

const mockLazyLoader = new MockLazyLoaderService();

describe('ReCaptcha Management', () => {
  afterEach(() => {
    delete (window as unknown as { grecaptcha?: unknown }).grecaptcha;
    document
      .querySelectorAll('[id^="recaptchaManager-"]')
      .forEach(el => el.remove());
  });

  describe('widget options', () => {
    const make = (): RecaptchaManager =>
      new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: new MockGrecaptcha({ mode: 'success' }),
        defaultSiteKey: '123',
      });

    it('applies the zIndex option to the container', async () => {
      await make().getRecaptchaWidget({ recaptchaParams: { zIndex: 99 } });
      const container = document.getElementById(
        'recaptchaManager-123-0',
      ) as HTMLElement;
      expect(container.style.zIndex).to.equal('99');
    });

    it('defaults the container zIndex to 10', async () => {
      await make().getRecaptchaWidget();
      expect(
        document.getElementById('recaptchaManager-123')?.style.zIndex,
      ).to.equal('10');
    });

    it('makes a separate widget for different params on the same site key', async () => {
      const manager = make();
      const plain = await manager.getRecaptchaWidget();
      const badge = await manager.getRecaptchaWidget({
        recaptchaParams: { badge: 'inline' },
      });
      const badgeAgain = await manager.getRecaptchaWidget({
        recaptchaParams: { badge: 'inline' },
      });
      expect(badge).to.not.equal(plain);
      expect(badgeAgain).to.equal(badge);
    });

    it('rejects with a RecaptchaLoadError when the script fails to load', async () => {
      const lazyLoader = new MockLazyLoaderService();
      lazyLoader.loadScript = (): Promise<void> =>
        Promise.reject(new Error('blocked'));
      const manager = new RecaptchaManager({
        lazyLoader,
        defaultSiteKey: '123',
      });
      const error = await manager.getRecaptchaWidget().catch(e => e);
      expect(error).to.be.instanceOf(RecaptchaLoadError);
    });
  });

  describe('ReCaptcha Manager', () => {
    it('can return recaptchas', async () => {
      const mockGrecaptcha = new MockGrecaptcha({
        mode: 'success',
      });
      mockGrecaptcha.response = 'foo';
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: mockGrecaptcha,
        defaultSiteKey: '123',
      });
      const recaptcha = await recaptchaManager.getRecaptchaWidget();
      const result = await recaptcha.execute();
      expect(result).to.equal('foo');
    });

    it('throws an error if no site key found', async () => {
      const mockGrecaptcha = new MockGrecaptcha({
        mode: 'success',
      });
      mockGrecaptcha.response = 'foo';
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: mockGrecaptcha,
      });
      try {
        await recaptchaManager.getRecaptchaWidget();
        expect.fail('should not get here');
      } catch (e) {
        expect((e as Error).message).to.equal(
          'The reCaptcha widget requires a site key',
        );
      }
    });

    it('returns a cached version if one already exists for a given site key', async () => {
      const mockGrecaptcha = new MockGrecaptcha({
        mode: 'success',
      });
      mockGrecaptcha.response = 'foo';
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: mockGrecaptcha,
        defaultSiteKey: '123',
      });
      const recaptcha1 = await recaptchaManager.getRecaptchaWidget();
      const recaptcha2 = await recaptchaManager.getRecaptchaWidget();
      expect(recaptcha1).to.equal(recaptcha2);
    });

    it('loads the recaptcha library if needed', async () => {
      // Mock lazy loader that mimics the grecaptcha script calling the callback on load
      const mockLazyLoaderWithCallback = new MockLazyLoaderService(() => {
        window.grecaptcha = new MockGrecaptcha({
          mode: 'success',
        }) as unknown as typeof window.grecaptcha;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).grecaptchaLoadedCallback();
      });

      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoaderWithCallback,
        defaultSiteKey: '123',
        timeout: 100,
      });

      await recaptchaManager.getRecaptchaWidget();
      const loadUrl = mockLazyLoaderWithCallback.loadScriptSrc;
      expect(
        loadUrl?.includes(
          'https://www.recaptcha.net/recaptcha/api.js?onload=grecaptchaLoadedCallback',
        ),
      ).to.be.true;
    });

    it('rejects after specified timeout if grecaptcha fails to execute callback', async () => {
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        defaultSiteKey: '123',
        timeout: 100,
      });

      try {
        await recaptchaManager.getRecaptchaWidget();
        expect.fail('recaptcha load did not time out as expected');
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect((err as Error).message).to.equal(
          'grecaptcha failed to execute callback',
        );
      }
    });

    it('can set the timeout delay', async () => {
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        defaultSiteKey: '123',
      });

      recaptchaManager.setTimeoutDelay(1);

      try {
        await recaptchaManager.getRecaptchaWidget();
        expect.fail('recaptcha load did not time out as expected');
      } catch (err) {
        expect(err).to.be.instanceOf(Error);
        expect((err as Error).message).to.equal(
          'grecaptcha failed to execute callback',
        );
      }
    });
  });

  describe('ReCaptcha Widget', () => {
    it('can error properly like a Promise', async () => {
      const mockGrecaptcha = new MockGrecaptcha({
        mode: 'error',
      });
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: mockGrecaptcha,
        defaultSiteKey: '123',
      });
      const recaptcha = await recaptchaManager.getRecaptchaWidget();

      try {
        await recaptcha.execute();
        expect.fail('should not get here');
      } catch (error) {
        expect((error as Error).message).to.equal('error');
      }
    });

    it('can expire properly like a Promise', async () => {
      const mockGrecaptcha = new MockGrecaptcha({
        mode: 'expired',
      });
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: mockGrecaptcha,
        defaultSiteKey: '123',
      });
      const recaptcha = await recaptchaManager.getRecaptchaWidget();

      try {
        await recaptcha.execute();
        expect.fail('should not get here');
      } catch (error) {
        expect((error as Error).message).to.equal('expired');
      }
    });

    it('resets the captcha after execution', async () => {
      const mockGrecaptcha = new MockGrecaptcha({
        mode: 'success',
        addDelay: true,
      });
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: mockGrecaptcha,
        defaultSiteKey: '123',
      });
      const recaptcha = await recaptchaManager.getRecaptchaWidget();

      expect(mockGrecaptcha.resetCallCount).to.equal(0);
      await recaptcha.execute();
      expect(mockGrecaptcha.resetCallCount).to.equal(1);
      await recaptcha.execute();
      expect(mockGrecaptcha.resetCallCount).to.equal(2);
    });

    // there's no way to know if the user has dismissed the captcha so if another execution
    // comes through while the captcha is still active, it will be reset
    it('resets the captcha if another execution gets called', async () => {
      const mockGrecaptcha = new MockGrecaptcha({
        mode: 'success',
        addDelay: true,
      });
      const recaptchaManager = new RecaptchaManager({
        lazyLoader: mockLazyLoader,
        grecaptchaLibrary: mockGrecaptcha,
        defaultSiteKey: '123',
      });
      const recaptcha = await recaptchaManager.getRecaptchaWidget();

      expect(mockGrecaptcha.resetCallCount).to.equal(0);
      recaptcha.execute();
      expect(mockGrecaptcha.resetCallCount).to.equal(0);
      await recaptcha.execute();
      expect(mockGrecaptcha.resetCallCount).to.equal(2);
    });
  });
});
