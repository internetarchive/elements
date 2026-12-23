import{i as m,A as f,b as d,a as b,r as p,c as x}from"./index-C5T5xFa7.js";import"./service-template-BJSSupD-.js";import{L as w}from"./lazy-loader-service-BOZ4O5_t.js";import{l as k}from"./recaptcha-library-C94gwtC4.js";import"./site-CkQY8qCy.js";/* empty css             */import"./syntax-highlighter-B_OQkJ3P.js";import"./theme-styles-D1mwolZo.js";import"./index-D8TntI4h.js";const v=`import { LazyLoaderService } from '../lazy-loader-service/lazy-loader-service';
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
    const cacheKey = params ? \`\${key}|\${JSON.stringify(params)}\` : key;
    const cached = this.recaptchaCache[cacheKey];
    if (cached) return cached;

    const grecaptchaLibrary = await this.getRecaptchaLibrary();
    const recaptcha = new RecaptchaWidget(
      {
        siteKey: key,
        grecaptchaLibrary,
        containerId: params
          ? \`recaptchaManager-\${key}-\${Object.keys(this.recaptchaCache).length}\`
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
   * \`RecaptchaLoadError\` if it can't be loaded.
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

  /** don't use directly, use \`getRecaptchaLibrary()\` */
  private grecaptchaLibraryCache?: ReCaptchaV2.ReCaptcha;
}
`,E=`/**
 * This encompasses a widget for a given site key.
 */
export interface RecaptchaWidgetInterface {
  /** execute the recaptcha request and returns a token */
  execute(): Promise<string>;
}

/**
 * The combines parameters from the Recaptcha config and adds the zIndex, which
 * allows us to control the z-index of the recaptcha widget.
 */
export type RecaptchaWidgetConfig = Pick<
  ReCaptchaV2.Parameters,
  'tabindex' | 'theme' | 'type' | 'size' | 'badge'
> & {
  zIndex?: number;
};

/**
 * This encompasses a widget for a given site key.
 */
export class RecaptchaWidget implements RecaptchaWidgetInterface {
  private executionSuccessBlock?: (token: string) => void;

  private executionExpiredBlock?: () => void;

  private executionErrorBlock?: () => void;

  private grecaptchaLibrary: ReCaptchaV2.ReCaptcha;

  private siteKey: string;

  private widgetId: number | null = null;

  private isExecuting = false;

  constructor(
    config: {
      siteKey: string;
      grecaptchaLibrary: ReCaptchaV2.ReCaptcha;
      /** The id of the container the widget renders into. Defaults to one per site key. */
      containerId?: string;
    },
    widgetConfig?: RecaptchaWidgetConfig,
  ) {
    this.siteKey = config.siteKey;
    this.grecaptchaLibrary = config.grecaptchaLibrary;

    const container = this.createContainer(
      config.containerId ?? \`recaptchaManager-\${this.siteKey}\`,
      widgetConfig?.zIndex,
    );
    this.setup(container, widgetConfig);
  }

  /** @inheritdoc */
  async execute(): Promise<string> {
    const { widgetId } = this;

    if (widgetId === null) {
      throw new Error('Recaptcha is not setup');
    }

    if (this.isExecuting) {
      // there is no way to know when users have dismissed a previous recaptcha
      // so if we're still in the middle of execution when we call execute again,
      // just reset it and execute it again
      this.finishExecution();
    }

    this.isExecuting = true;

    return new Promise((resolve, reject) => {
      this.executionSuccessBlock = (token: string): void => {
        this.finishExecution();
        resolve(token);
      };

      this.executionExpiredBlock = (): void => {
        this.finishExecution();
        reject(new Error('expired'));
      };

      this.executionErrorBlock = (): void => {
        this.finishExecution();
        reject(new Error('error'));
      };

      this.grecaptchaLibrary.execute(widgetId);
    });
  }

  private finishExecution() {
    this.isExecuting = false;
    const { widgetId } = this;
    if (widgetId === null) return;
    this.grecaptchaLibrary.reset(widgetId);
  }

  private setup(
    container: HTMLElement,
    widgetConfig?: ReCaptchaV2.Parameters,
  ): void {
    this.widgetId = this.grecaptchaLibrary.render(container, {
      callback: this.responseHandler.bind(this),
      'expired-callback': this.expiredHandler.bind(this),
      'error-callback': this.errorHandler.bind(this),
      sitekey: this.siteKey,
      tabindex: widgetConfig?.tabindex,
      theme: widgetConfig?.theme,
      type: widgetConfig?.type,
      size: widgetConfig?.size ?? 'invisible',
      badge: widgetConfig?.badge,
    });
  }

  private createContainer(elementId: string, zIndex?: number): HTMLElement {
    let element: HTMLElement | null = document.getElementById(elementId);
    if (!element) {
      element = document.createElement('div');
      element.id = elementId;
      element.style.position = 'fixed';
      element.style.top = '50%';
      element.style.left = '50%';
      element.style.zIndex = zIndex ? \`\${zIndex}\` : '10';
      document.body.appendChild(element);
    }
    return element;
  }

  private responseHandler(response: string): void {
    if (this.executionSuccessBlock) {
      this.executionSuccessBlock(response);
      this.executionSuccessBlock = undefined;
    }
  }

  private expiredHandler(): void {
    if (this.executionExpiredBlock) {
      this.executionExpiredBlock();
      this.executionExpiredBlock = undefined;
    }
  }

  private errorHandler(): void {
    if (this.executionErrorBlock) {
      this.executionErrorBlock();
      this.executionErrorBlock = undefined;
    }
  }
}
`;class L{constructor(e,t){this.widgetId=null,this.isExecuting=!1,this.siteKey=e.siteKey,this.grecaptchaLibrary=e.grecaptchaLibrary;const a=this.createContainer(e.containerId??`recaptchaManager-${this.siteKey}`,t?.zIndex);this.setup(a,t)}async execute(){const{widgetId:e}=this;if(e===null)throw new Error("Recaptcha is not setup");return this.isExecuting&&this.finishExecution(),this.isExecuting=!0,new Promise((t,a)=>{this.executionSuccessBlock=n=>{this.finishExecution(),t(n)},this.executionExpiredBlock=()=>{this.finishExecution(),a(new Error("expired"))},this.executionErrorBlock=()=>{this.finishExecution(),a(new Error("error"))},this.grecaptchaLibrary.execute(e)})}finishExecution(){this.isExecuting=!1;const{widgetId:e}=this;e!==null&&this.grecaptchaLibrary.reset(e)}setup(e,t){this.widgetId=this.grecaptchaLibrary.render(e,{callback:this.responseHandler.bind(this),"expired-callback":this.expiredHandler.bind(this),"error-callback":this.errorHandler.bind(this),sitekey:this.siteKey,tabindex:t?.tabindex,theme:t?.theme,type:t?.type,size:t?.size??"invisible",badge:t?.badge})}createContainer(e,t){let a=document.getElementById(e);return a||(a=document.createElement("div"),a.id=e,a.style.position="fixed",a.style.top="50%",a.style.left="50%",a.style.zIndex=t?`${t}`:"10",document.body.appendChild(a)),a}responseHandler(e){this.executionSuccessBlock&&(this.executionSuccessBlock(e),this.executionSuccessBlock=void 0)}expiredHandler(){this.executionExpiredBlock&&(this.executionExpiredBlock(),this.executionExpiredBlock=void 0)}errorHandler(){this.executionErrorBlock&&(this.executionErrorBlock(),this.executionErrorBlock=void 0)}}const h=class h{constructor(e){this.recaptchaCache={},this.timeout=h.DEFAULT_TIMEOUT,this.defaultSiteKey=e?.defaultSiteKey,this.lazyLoader=e?.lazyLoader??new w,this.grecaptchaLibraryCache=e?.grecaptchaLibrary,this.timeout=e?.timeout??h.DEFAULT_TIMEOUT}setTimeoutDelay(e){this.timeout=e}async getRecaptchaWidget(e){const t=e?.siteKey??this.defaultSiteKey;if(!t)throw new Error("The reCaptcha widget requires a site key");const a=e?.recaptchaParams,n=a?`${t}|${JSON.stringify(a)}`:t,r=this.recaptchaCache[n];if(r)return r;const c=await this.getRecaptchaLibrary(),s=new L({siteKey:t,grecaptchaLibrary:c,containerId:a?`recaptchaManager-${t}-${Object.keys(this.recaptchaCache).length}`:void 0},a);return this.recaptchaCache[n]=s,s}async getRecaptchaLibrary(){return this.grecaptchaLibraryCache?this.grecaptchaLibraryCache:(this.grecaptchaLibraryCache=await k({lazyLoader:this.lazyLoader,timeout:this.timeout}),this.grecaptchaLibraryCache)}};h.DEFAULT_TIMEOUT=1e4;let u=h;class C{constructor(e){this.response="foo",this.renderCalled=!1,this.executeCalled=!1,this.resetCallCount=0,this.getResponseCalled=!1,this.mode=e.mode,this.addDelay=e.addDelay??!1}render(e,t,a){return this.callback=t?.callback?.bind(this),this["error-callback"]=t?.["error-callback"]?.bind(this),this["expired-callback"]=t?.["expired-callback"]?.bind(this),this.renderCalled=!0,1}reset(e){this.resetCallCount+=1}getResponse(e){return this.getResponseCalled=!0,"foo"}execute(){return this.executeCalled=!0,this.addDelay?setTimeout(this.callCallback.bind(this),100):this.callCallback(),Promise.resolve()}ready(e){}callCallback(){switch(this.mode){case"success":this.callback&&this.callback("foo");break;case"error":this["error-callback"]&&this["error-callback"]();break;case"expired":this["expired-callback"]&&this["expired-callback"]();break}}}var R=Object.defineProperty,I=Object.getOwnPropertyDescriptor,l=(i,e,t,a)=>{for(var n=a>1?void 0:a?I(e,t):e,r=i.length-1,c;r>=0;r--)(c=i[r])&&(n=(a?c(e,t,n):c(n))||n);return a&&n&&R(e,t,n),n};const g="demo-site-key",z=`import { RecaptchaManager } from '@internetarchive/elements/services/recaptcha-manager/recaptcha-manager';

const recaptcha = new RecaptchaManager({ defaultSiteKey: 'YOUR_SITE_KEY' });
const widget = await recaptcha.getRecaptchaWidget();
const token = await widget.execute();`,S=i=>i.replace(/^import[\s\S]*?from '[^']+';\n/gm,"").trim(),K=[v,E].map(S).join(`

`);let o=class extends m{constructor(){super(...arguments),this.mode="success",this.siteKey="",this.running=!1}render(){return d`
      <service-template
        serviceName="recaptcha-manager"
        .usage=${z}
        .apiSource=${K}
      >
        <form slot="console" @submit=${this.run}>
          <label>
            reCAPTCHA answers with
            <select @change=${this.pickMode}>
              ${["success","expired","error"].map(i=>d`<option value=${i} ?selected=${i===this.mode}>
                    ${i}
                  </option>`)}
            </select>
          </label>
          <label>
            Site key
            <input
              type="text"
              placeholder=${g}
              autocomplete="off"
              spellcheck="false"
              .value=${this.siteKey}
              @input=${i=>this.siteKey=i.target.value}
            />
          </label>
          <button type="submit" ?disabled=${this.running}>Execute</button>
          <div class="result" aria-live="polite" ?hidden=${!this.result}>
            ${this.result?d`<code class="call">${this.result.call}</code>
                  <code class="output">${this.result.output}</code>
                  <ul class="details">
                    ${this.result.details.map(i=>d`<li>${i}</li>`)}
                  </ul>`:f}
          </div>
        </form>
        <div slot="usage-notes">
          <p>
            A real reCAPTCHA needs a site key registered for the page's domain,
            so this page hands the manager a stand-in for Google's
            <code>grecaptcha</code> library and picks how it answers. Without
            one, the manager loads the library from
            <code>www.recaptcha.net</code> itself. Nothing is loaded here.
          </p>
        </div>
      </service-template>
    `}pickMode(i){this.mode=i.target.value,this.result=void 0}async run(i){i.preventDefault();const e=this.siteKey.trim()||g,t=new C({mode:this.mode}),a=new u({defaultSiteKey:e,grecaptchaLibrary:t}),n=`getRecaptchaWidget({ siteKey: ${JSON.stringify(e)} }).execute()`;this.running=!0;try{const r=await a.getRecaptchaWidget(),c=await a.getRecaptchaWidget();let s;try{s=`token: ${JSON.stringify(await r.execute())}`}catch(y){s=`rejected: ${y.message}`}this.result={call:n,output:s,details:[`Same widget on a second request: ${r===c}`,`grecaptcha reset calls: ${t.resetCallCount}`]}}finally{document.getElementById(`recaptchaManager-${e}`)?.remove(),this.running=!1}}static get styles(){return b`
      form {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 0.8rem;
      }

      label {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 1.28rem;
      }

      input[type='text'] {
        min-width: 0;
        width: 19.2rem;
        max-width: 100%;
      }

      .result[hidden] {
        display: none;
      }

      .result {
        box-sizing: border-box;
        flex-basis: 100%;
        min-width: 0;
        max-width: 100%;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 0.8rem;
        background: #fff;
        border: 1px solid #ccc;
        font-size: 1.36rem;
      }

      .call,
      .output {
        overflow-wrap: anywhere;
      }

      .output {
        font-weight: 600;
      }

      .details {
        margin: 0;
        padding-left: 1.92rem;
      }
    `}};l([p()],o.prototype,"mode",2);l([p()],o.prototype,"siteKey",2);l([p()],o.prototype,"running",2);l([p()],o.prototype,"result",2);o=l([x("recaptcha-manager-story")],o);export{o as RecaptchaManagerStory};
