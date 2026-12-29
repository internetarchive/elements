import{n as l,e as c,c as I,i as $,m as s,b as d,A as ie,t as H,a as x,y as ke,s as pe,r as E}from"./index-Bzbl-KLa.js";import"./modal-manager-nwWUtz-w.js";import{C as Oe,p as Fe,D as f,c as Ie,a as R,f as be,b as _e,l as Be,d as we,E as ue,e as ne,g as $e}from"./ia-donation-edit-donation-BEGlFurL.js";import{l as k}from"./localized-decorator-c2u1RJqR.js";import{_ as Y}from"./tslib.es6-CTYbIaVE.js";import{c as J}from"./index-D8TntI4h.js";import{l as He}from"./recaptcha-library-C94gwtC4.js";import{ModalConfig as ee}from"./modal-config-DyO6rHpm.js";import{o as he}from"./if-defined-CrqG4BTM.js";import{a as Pe,i as q}from"./ia-status-indicator-Cgw6cHom.js";import{_ as Ve,a as Re,b as Ne,c as Ue,d as Le,e as qe,f as je}from"./venmo-juc940cj.js";import{DonationSectionBadgeMode as Ye}from"./ia-donation-section-DXlNe9pp.js";import"./story-template-BECTU1Wx.js";import"./site-CvOA4jER.js";import"./ia-modal-manager-template-uSQA4hG-.js";import"./mediatype-web-BkzAMXa8.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-C3TTSkvC.js";import"./query-all-_BYUkVs4.js";const K={Development:"dev",Production:"prod"};class re{constructor(e){this.email=e?.email,this.firstName=e?.firstName,this.lastName=e?.lastName}}class se{constructor(e){this.streetAddress=e?.streetAddress,this.extendedAddress=e?.extendedAddress,this.locality=e?.locality,this.region=e?.region,this.postalCode=e?.postalCode,this.countryCodeAlpha2=e?.countryCodeAlpha2}}class Ke{constructor(e){this.customer=e.customer,this.billing=e.billing}}class Ge{constructor(e){this.id=e.id}}class Ze{constructor(e){this.paymentProvider=e.paymentProvider,this.paymentMethodNonce=e.paymentMethodNonce,this.amount=e.amount,this.donationType=e.donationType,this.transaction_id=e.transaction_id,this.customer_id=e.customer_id,this.customer=new re(e.customer),this.billing=new se(e.billing),e.subscription&&(this.subscription=new Ge(e.subscription))}}class Je{constructor(e){this.code=e.code,this.message=e.message}}class We{constructor(e){this.message=e.message;const{errors:t=[]}=e;this.errors=t.map(a=>new Je(a))}}class Ee{constructor(e){this.success=e.success,this.success?this.value=new Ze(e.value):this.value=new We(e.value)}}var Xe=Object.defineProperty,Qe=Object.getOwnPropertyDescriptor,le=(o,e,t,a)=>{for(var n=a>1?void 0:a?Qe(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&Xe(e,t,n),n};const _={YesButton:"YesButton",PayPalUpsellSlot:"PayPalUpsellSlot"};let G=class extends ${constructor(){super(...arguments),this.yesButtonMode=_.YesButton,this.amount=5,this.currencyValidator=new Oe}render(){return d`
      <h3>${s("Thank you for donating!")}</h3>
      <button @click=${this.noThanksSelected} class="cta-button" id="no-button">
        ${s("Continue")}
      </button>
      <p class="or_separator"><span>${s("or")}</span></p>
      <h3>${s("Join our Monthly Giving Circle")}</h3>
      <p class="appeal">
        ${s("Monthly support helps us reliably plan for the future.")}
      </p>
      <div class="monthly-amount">
        <h1>${s("Enter your monthly amount")}</h1>
        <div class="amount-input">
          <span class="dollar-symbol">$</span>
          <input
            id="amount-input"
            type="text"
            tabindex="0"
            aria-label=${s("Monthly amount in dollars")}
            value=${this.amount}
            @input=${this.amountChanged}
            @keydown=${this.currencyValidator.keydown}
          />
        </div>
        <div class="error ${this.error?"":"hidden"}">${this.error}</div>
      </div>

      ${this.yesButton}
    `}get yesButton(){switch(this.yesButtonMode){case _.YesButton:return d`
          <button
            class="cta-button"
            tabindex="0"
            id="yes-button"
            @click=${this.yesSelected}
            .disabled=${this.error!==void 0}
          >
            ${s("YES, I'll donate monthly")}
          </button>
        `;case _.PayPalUpsellSlot:return d`
          <div class="paypal-upsell-slot-container">
            <div
              class="paypal-upsell-slot-blocker ${this.error?"":"hidden"}"
            ></div>
            <button class="cta-button" id="paypal-cover-button">
              ${s("YES, I'll donate monthly")}
            </button>
            <slot class="paypal-upsell-slot"></slot>
          </div>
        `;default:return ie}}amountChanged(o){const t=o.target.value;t.length!==0&&this.handleCustomAmountInput(t)}handleCustomAmountInput(o){const e=Fe(o);isNaN(e)?this.error=d`${s("Please enter a valid amount.")}`:this.processAmount(e)}processAmount(o){if(o>=1e4){this.error=s(d`
        To make a donation of $10,000 or more, please contact our philanthropy
        department at
        <a href="mailto:donations@archive.org">donations@archive.org</a>
      `);return}if(o<1){this.amountInput&&this.amountInput.value.length>0&&(this.error=d`${s("The minimum donation amount is $1.")}`);return}this.error=void 0,this.amount=o;const e=new CustomEvent("amountChanged",{detail:{amount:this.amount}});this.dispatchEvent(e)}yesSelected(){const o=new CustomEvent("yesSelected",{detail:{amount:this.amount}});this.dispatchEvent(o)}noThanksSelected(){this.dispatchEvent(new Event("noThanksSelected"))}static get styles(){return[H,x`
        :host {
          --donation-upsell-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-upsell-cta-color--: var(
            --ia-donation-upsell-cta-button-color,
            var(--ia-color-action-primary-fill--)
          );
          --donation-upsell-cta-disabled-color--: var(
            --ia-donation-upsell-cta-button-disabled-color,
            var(--ia-color-action-disabled-fill--)
          );
          /* Shifts the amount field left a little so the dollar sign and field read as centred */
          --donation-upsell-amount-input-offset--: var(
            --ia-donation-upsell-amount-input-offset,
            calc(var(--donation-upsell-base-font-size--) * -1)
          );
          --donation-upsell-error-color--: var(--color-danger);
        }

        .monthly-amount {
          background-color: var(--ia-color-surface-raised--);
          padding: var(--padding-sm) var(--ia-space-1--);
          border-radius: var(--ia-radius-default--);
          text-align: center;
          margin-bottom: var(--padding-sm);
          margin-top: 0;
        }

        .monthly-amount h1 {
          font-size: calc(var(--donation-upsell-base-font-size--) * 1.8);
          font-weight: bold;
          text-align: center;
          line-height: var(--ia-font-line-height-tight--);
          margin: 0;
          padding: var(--padding-sm) 0 0 0;
        }

        .hidden {
          display: none;
        }

        h3 {
          text-align: center;
          font-size: calc(var(--donation-upsell-base-font-size--) * 1.8);
          margin: 0 var(--donation-upsell-base-font-size--) var(--padding-sm)
            var(--donation-upsell-base-font-size--);
        }

        .appeal {
          text-align: center;
          font-size: calc(var(--donation-upsell-base-font-size--) * 1.6);
          margin: var(--padding-sm) var(--donation-upsell-base-font-size--);
        }

        .amount-input {
          transform: translate(var(--donation-upsell-amount-input-offset--), 0);
        }

        .amount-input .dollar-symbol {
          font-size: calc(var(--donation-upsell-base-font-size--) * 1.8);
          font-weight: bold;
        }

        .amount-input input {
          width: 100px;
          text-align: center;
          border: none;
          border-bottom: var(--ia-border-control--);
          font-weight: bold;
          font-size: calc(var(--donation-upsell-base-font-size--) * 3.4);
        }

        .cta-button {
          font-size: calc(var(--donation-upsell-base-font-size--) * 2);
          display: block;
          width: 100%;
          margin-top: var(--padding-sm);
          padding: var(--donation-upsell-base-font-size--)
            calc(var(--donation-upsell-base-font-size--) * 2);
          background-color: var(--donation-upsell-cta-color--);
          color: var(--ia-color-action-primary-text--);
          border-radius: var(--ia-radius-default--);
          border: 0;
          font-weight: bold;
          line-height: normal;
          outline: none;
          cursor: pointer;
        }

        .cta-button:disabled {
          background-color: var(--donation-upsell-cta-disabled-color--);
          cursor: not-allowed;
        }

        .paypal-upsell-slot {
          text-align: center;
        }

        .paypal-upsell-slot-blocker {
          position: absolute;
          width: 100%;
          height: calc(var(--donation-upsell-base-font-size--) * 4.5);
          bottom: 0;
          z-index: 250;
          cursor: not-allowed;
          background-color: rgba(255, 255, 255, 0.5);
        }

        .paypal-upsell-slot-blocker.hidden {
          display: none;
        }

        #paypal-cover-button {
          position: absolute;
          width: 100%;
          bottom: 0;
        }

        .paypal-upsell-slot-container {
          position: relative;
        }

        .error {
          font-size: calc(var(--donation-upsell-base-font-size--) * 1.4);
          margin: var(--padding-sm) 0;
          color: var(--donation-upsell-error-color--);
        }

        .or_separator {
          position: relative;
          margin: 0 calc(var(--donation-upsell-base-font-size--) * 2);
          font-size: calc(var(--donation-upsell-base-font-size--) * 2.6);
          font-weight: bold;
          text-transform: uppercase;
          text-align: center;
        }

        .or_separator:before {
          position: absolute;
          top: calc(50% - 1px);
          right: 0;
          left: 0;
          height: 2px;
          content: '';
          background: var(--mid-gray);
        }

        .or_separator span {
          display: inline-block;
          position: relative;
          padding: 0 var(--donation-upsell-base-font-size--);
          background: var(--ia-color-surface-page--);
        }
      `]}};le([l({type:String})],G.prototype,"yesButtonMode",2);le([l({type:Number})],G.prototype,"amount",2);le([l({type:Object})],G.prototype,"error",2);le([c("#amount-input")],G.prototype,"amountInput",2);G=le([I("ia-donation-upsell-modal-content"),k()],G);let et=()=>({events:{},emit(o,...e){(this.events[o]||[]).forEach(t=>t(...e))},on(o,e){return(this.events[o]=this.events[o]||[]).push(e),()=>this.events[o]=(this.events[o]||[]).filter(t=>t!==e)}});function tt(o){return new Promise(e=>setTimeout(e,o))}var T;(function(o){o.retryNumber="retryNumber",o.owner="owner",o.dynamicImportLoaded="dynamicImportLoaded",o.hasBeenRetried="hasBeenRetried"})(T||(T={}));const Me="lazyLoaderService";class ot{constructor(e){var t,a,n;this.emitter=et(),this.container=(t=e?.container)!==null&&t!==void 0?t:document.head,this.retryCount=(a=e?.retryCount)!==null&&a!==void 0?a:2,this.retryInterval=(n=e?.retryInterval)!==null&&n!==void 0?n:1}on(e,t){return this.emitter.on(e,t)}loadBundle(e){return Y(this,void 0,void 0,function*(){let t,a;return e.module&&(t=this.loadScript({src:e.module,bundleType:"module"})),e.nomodule&&(a=this.loadScript({src:e.nomodule,bundleType:"nomodule"})),Promise.race([t,a])})}loadScript(e){return Y(this,void 0,void 0,function*(){return this.doLoad(e)})}doLoad(e){var t;return Y(this,void 0,void 0,function*(){const a=(t=e.retryNumber)!==null&&t!==void 0?t:0,n=`script[src='${e.src}'][async][${T.owner}='${Me}'][${T.retryNumber}='${a}']`;let i=this.container.querySelector(n);return i||(i=this.getScriptTag(Object.assign(Object.assign({},e),{retryNumber:a})),this.container.appendChild(i)),new Promise((r,h)=>{if(i.getAttribute(T.dynamicImportLoaded)){r();return}const m=e.scriptBeingRetried,P=i.onload||m?.onload;i.onload=y=>{P?.(y),i.setAttribute(T.dynamicImportLoaded,"true"),r()};const b=i.onerror||m?.onerror;i.onerror=y=>Y(this,void 0,void 0,function*(){const D=i.getAttribute(T.hasBeenRetried);if(a<this.retryCount&&!D){i.setAttribute(T.hasBeenRetried,"true"),yield tt(this.retryInterval*1e3);const ce=a+1;this.emitter.emit("scriptLoadRetried",e.src,ce),this.doLoad(Object.assign(Object.assign({},e),{retryNumber:ce,scriptBeingRetried:i}))}else D||this.emitter.emit("scriptLoadFailed",e.src,y),b?.(y),h(y)})})})}getScriptTag(e){var t;const a=e.src.replace("'",'"'),n=document.createElement("script"),i=e.retryNumber;n.setAttribute(T.owner,Me),n.setAttribute("src",a),n.setAttribute(T.retryNumber,i.toString()),n.async=!0;const r=(t=e.attributes)!==null&&t!==void 0?t:{};switch(Object.keys(r).forEach(h=>{n.setAttribute(h,r[h])}),e.bundleType){case"module":n.setAttribute("type",e.bundleType);break;case"nomodule":n.setAttribute(e.bundleType,"");break}return n}}class g{constructor(e){this.generator=e.generator}get(){return Y(this,void 0,void 0,function*(){return this.cachedResponse?this.cachedResponse:this.previousPromise?(this.previousPromise=this.previousPromise.then(e=>e),this.previousPromise):(this.previousPromise=this.generateSingletonAndCache(),this.previousPromise)})}generateSingletonAndCache(){return Y(this,void 0,void 0,function*(){const e=yield this.generator();return this.cachedResponse=e,e})}}class De{constructor(e){this.logged_in_user=e?.logged_in_user,this.referrer=e?.referrer,this.fee_amount_covered=e?.fee_amount_covered,this.origin=e?.origin}}class at{constructor(e){this.customFields=new De,this.paymentProvider=e.paymentProvider,this.paymentMethodNonce=e.paymentMethodNonce,this.recaptchaToken=e.recaptchaToken,this.customerId=e.customerId,this.deviceData=e.deviceData,this.upsellOnetimeTransactionId=e.upsellOnetimeTransactionId,this.bin=e.bin,this.binName=e.binName,this.amount=e.amount,this.donationType=e.donationType,this.customer=e.customer,this.billing=e.billing,e.customFields&&(this.customFields=e.customFields)}}const C={CreditCard:"Credit Card",PayPal:"PayPal",GooglePay:"Google Pay",Venmo:"Venmo",ApplePay:"Apple Pay"};class nt{constructor(e){this.session=e.session,this.donationInfo=e.donationInfo,this.applePayInstance=e.applePayInstance,this.braintreeManager=e.braintreeManager}async onvalidatemerchant(e){return new Promise((t,a)=>{this.applePayInstance.performValidation({validationURL:e.validationURL,displayName:"Internet Archive"},(n,i)=>{n?(this.delegate?.paymentFailed(n),this.session.abort(),a(`Merchant validation error: ${n}`)):(this.session.completeMerchantValidation(i),t())})})}async oncancel(){this.delegate?.paymentCancelled()}async onpaymentauthorized(e){let t;try{t=await this.applePayInstance.tokenize({token:e.payment.token})}catch(b){this.delegate?.paymentFailed(b),this.session.completePayment(ApplePaySession.STATUS_FAILURE);return}const a=e.payment,n=a.billingContact,i=a.shippingContact,[r,h]=n?.addressLines??[],m=new se({streetAddress:r,extendedAddress:h,locality:n?.locality,region:n?.administrativeArea,postalCode:n?.postalCode,countryCodeAlpha2:n?.countryCode}),P=new re({email:i?.emailAddress,firstName:i?.givenName,lastName:i?.familyName});try{const b=await this.braintreeManager.submitDonation({nonce:t.nonce,paymentProvider:C.ApplePay,donationInfo:this.donationInfo,billingInfo:m,customerInfo:P});b.success?(this.delegate?.paymentComplete(b),this.session.completePayment(ApplePaySession.STATUS_SUCCESS)):(this.delegate?.paymentFailed("Failure submitting data"),this.session.completePayment(ApplePaySession.STATUS_FAILURE))}catch(b){this.delegate?.paymentFailed(b),this.session.completePayment(ApplePaySession.STATUS_FAILURE)}}}class it{constructor(e){this.braintreeManager=e.braintreeManager,this.applePayClient=e.applePayClient,this.applePaySessionManager=e.applePaySessionManager,this.instance=e.instancePromisedSingleton??new g({generator:async()=>{if(!this.applePaySessionManager.canMakePayments())return;const t=await this.braintreeManager.instance.get();return this.applePayClient.create({client:t})}})}async isAvailable(){try{return!!await this.instance.get()}catch{return!1}}async createPaymentRequest(e,t){const a=await this.instance.get();if(!a)throw new Error("Apple Pay is not available in this browser");const n=t.donationType===f.OneTime?"Internet Archive":"Internet Archive Monthly",i=a.createPaymentRequest({total:{label:n,amount:`${t.total}`},requiredBillingContactFields:["postalAddress"],requiredShippingContactFields:["name","email"]}),r=this.applePaySessionManager.createNewPaymentSession(i),h=new nt({donationInfo:t,session:r,applePayInstance:a,braintreeManager:this.braintreeManager});return r.onvalidatemerchant=h.onvalidatemerchant.bind(h),r.onpaymentauthorized=h.onpaymentauthorized.bind(h),r.oncancel=h.oncancel.bind(h),r.begin(),h}}const ae=class ae{canMakePayments(){return"ApplePaySession"in window&&ApplePaySession.supportsVersion(ae.VERSION)&&ApplePaySession.canMakePayments()}createNewPaymentSession(e){return new ApplePaySession(ae.VERSION,e)}};ae.VERSION=3;let ge=ae;class rt extends Error{constructor(e){super(e),this.name="DonationFormError"}}const st=new Promise(()=>{});class lt{constructor(e){this.instance=new g({generator:async()=>{const t=await this.braintreeManager.instance.get();return this.createHostedFields(t)}}),this.emitter=J(),this.braintreeManager=e.braintreeManager,this.hostedFieldClient=e.hostedFieldClient,this.hostedFieldConfig=e.hostedFieldConfig,this.maxRetryCount=e.maxRetryCount??2,this.loadTimeout=(e.loadTimeout??6)*1e3}on(e,t){return this.emitter.on(e,t)}async createHostedFields(e,t=0){this.hostedFieldConfig.hostedFieldContainer.resetHostedFields();let a;try{const n=new Promise((r,h)=>{a=window.setTimeout(()=>{h(new rt("Timeout loading Hosted Fields"))},this.loadTimeout)}),i=Promise.resolve().then(()=>this.hostedFieldClient.create({client:e,styles:this.hostedFieldConfig.hostedFieldStyle,fields:this.hostedFieldConfig.hostedFieldFieldOptions})).catch(r=>{if(r instanceof Error&&r.message.includes("Hosted Fields timed out"))return st;throw r});return i.catch(()=>{}),await Promise.race([n,i])}catch(n){if(t>=this.maxRetryCount)throw this.emitter.emit("hostedFieldsFailed",n),n;const i=t+1;return this.emitter.emit("hostedFieldsRetry",i),this.createHostedFields(e,i)}finally{window.clearTimeout(a)}}async tokenizeHostedFields(){return(await this.instance.get())?.tokenize()}async focusField(e){await(await this.instance.get())?.focus(e)}markFieldErrors(e){this.hostedFieldConfig.hostedFieldContainer.markFieldErrors(e)}removeFieldErrors(e){this.hostedFieldConfig.hostedFieldContainer.removeFieldErrors(e)}showErrorMessage(e){this.hostedFieldConfig.hostedFieldContainer.showErrorMessage(e)}hideErrorMessage(){this.hostedFieldConfig.hostedFieldContainer.hideErrorMessage()}}class dt{async isBrowserSupported(){return(await this.paymentsClient.isReadyToPay({apiVersion:2,apiVersionMinor:0,allowedPaymentMethods:[{type:"CARD",parameters:{allowedAuthMethods:["PAN_ONLY"],allowedCardNetworks:["AMEX","DISCOVER","INTERAC","JCB","MASTERCARD","VISA"]}}],existingPaymentMethodRequired:!1})).result}constructor(e){this.braintreeManager=e.braintreeManager,this.googlePayMerchantId=e.googlePayMerchantId,this.googlePayBraintreeClient=e.googlePayBraintreeClient,this.paymentsClient=e.googlePaymentsClient,this.instance=new g({generator:async()=>{const t=await this.braintreeManager.instance.get();return this.googlePayBraintreeClient.create({client:t,googlePayVersion:2,googleMerchantId:this.googlePayMerchantId})}})}}class ct{constructor(e){this.donationInfo=e.donationInfo,this.paypalInstance=e.paypalInstance}async payment(){const t=this.donationInfo.donationType===f.OneTime?"checkout":"vault",a={flow:t,intent:"capture",enableShippingAddress:!0};return t==="checkout"?(a.amount=this.donationInfo.total,a.currency="USD"):a.billingAgreementDescription=`Subscribe to donate ${Ie(this.donationInfo.total,{symbol:"$"}).format()} monthly`,this.delegate?.payPalPaymentStarted(this,a),this.paypalInstance.createPayment(a)}async onAuthorize(e){const t=await this.paypalInstance.tokenizePayment(e);return this.delegate?.payPalPaymentAuthorized(this,t),t}async onConfirm(e){const t=await this.paypalInstance.tokenizePayment(e);return this.delegate?.payPalPaymentConfirmed(this,t),t}onCancel(e){this.delegate?.payPalPaymentCancelled(this,e)}onError(e){console.error("PayPal error",e),this.delegate?.payPalPaymentError(this,e)}}class ht{constructor(e){this.braintreeManager=e.braintreeManager,this.paypalClient=e.paypalClient,this.paypalButtonGenerator=e.paypalButton,this.hostingEnvironment=e.hostingEnvironment,this.instance=new g({generator:async()=>{const t=await this.braintreeManager.instance.get();return this.paypalClient.create({client:t})}})}async renderPayPalButton(e){const t=this.hostingEnvironment===K.Development?"sandbox":"production",a=await this.instance.get();if(!a)return;const n=new ct({donationInfo:e.donationInfo,paypalInstance:a}),i=window.paypal?.FUNDING?.VENMO;return this.paypalButtonGenerator.render({env:t,style:e.style,payment:n.payment.bind(n),onAuthorize:n.onAuthorize.bind(n),onCancel:n.onCancel.bind(n),onError:n.onError.bind(n),funding:i?{disallowed:[i]}:void 0},e.selector),n}}class pt{constructor(e){this.braintreeManager=e.braintreeManager,this.venmoClient=e.venmoClient,this.venmoProfileId=e.venmoProfileId,this.instance=e.instancePromisedSingleton??new g({generator:async()=>{const t=await this.braintreeManager.instance.get();return this.venmoClient.create({client:t,profileId:this.venmoProfileId})}})}async isBrowserSupported(){return this.isMobileFirefox()?!1:(await this.instance.get())?.isBrowserSupported()??!1}async startPayment(){return(await this.instance.get()).tokenize()}isMobileFirefox(){const e=navigator.userAgent.indexOf("FxiOS")!==-1,t=navigator.userAgent.indexOf("Firefox")!==-1,a=navigator.userAgent.indexOf("Mobile")!==-1;return(t||e)&&a}}class ut{constructor(e){this.creditCardHandler=new g({generator:async()=>{const t=await this.paymentClients.hostedFields.get(),a=new lt({braintreeManager:this.braintreeManager,hostedFieldClient:t,hostedFieldConfig:this.hostedFieldConfig});return a.on("hostedFieldsRetry",n=>{this.emitter.emit("hostedFieldsRetry",n)}),a.on("hostedFieldsFailed",n=>{this.emitter.emit("hostedFieldsFailed",n)}),a}}),this.applePayHandler=new g({generator:async()=>{const t=await this.paymentClients.applePay.get();return new it({braintreeManager:this.braintreeManager,applePayClient:t,applePaySessionManager:new ge})}}),this.venmoHandler=new g({generator:async()=>{const t=await this.paymentClients.venmo.get();if(this.venmoProfileId)return new pt({braintreeManager:this.braintreeManager,venmoClient:t,venmoProfileId:this.venmoProfileId})}}),this.paypalHandler=new g({generator:async()=>{const[t,a]=await Promise.all([this.paymentClients.payPal.get(),this.paymentClients.paypalLibrary.get()]);return new ht({braintreeManager:this.braintreeManager,paypalClient:t,paypalButton:a.Button,hostingEnvironment:this.hostingEnvironment})}}),this.googlePayHandler=new g({generator:async()=>{const[t,a]=await Promise.all([this.paymentClients.googlePayBraintreeClient.get(),this.paymentClients.googlePaymentsClient.get()]);return new dt({braintreeManager:this.braintreeManager,googlePayMerchantId:this.googlePayMerchantId,googlePayBraintreeClient:t,googlePaymentsClient:a})}}),this.hostingEnvironment=K.Development,this.emitter=J(),this.braintreeManager=e.braintreeManager,this.venmoProfileId=e.venmoProfileId,this.googlePayMerchantId=e.googlePayMerchantId,this.paymentClients=e.paymentClients,this.hostingEnvironment=e.hostingEnvironment,this.hostedFieldConfig=e.hostedFieldConfig}on(e,t){return this.emitter.on(e,t)}}class mt{constructor(e){this.emitter=J(),this.instance=new g({generator:async()=>(await this.paymentClients.braintreeClient.get()).create({authorization:this.authorizationToken})}),this.deviceDataCollectionStarted=!1,this.authorizationToken=e.authorizationToken,this.endpointManager=e.endpointManager,this.paymentClients=e.paymentClients,this.referrer=e.referrer,this.loggedInUser=e.loggedInUser,this.origin=e.origin,this.paymentProviders=new ut({braintreeManager:this,paymentClients:this.paymentClients,venmoProfileId:e.venmoProfileId,googlePayMerchantId:e.googlePayMerchantId,hostingEnvironment:e.hostingEnvironment,hostedFieldConfig:e.hostedFieldConfig}),this.paymentProviders.on("hostedFieldsRetry",t=>{this.emitter.emit("paymentProvidersHostedFieldsRetry",t)}),this.paymentProviders.on("hostedFieldsFailed",t=>{this.emitter.emit("paymentProvidersHostedFieldsFailed",t)})}on(e,t){return this.emitter.on(e,t)}async startup(){return this.collectDeviceData()}async submitDonation(e){const{amount:t,coverFees:a}=e.donationInfo,n=R.calculateTotal(t,a),i=a?R.calculateFeeAmount(t):0,r=new De({fee_amount_covered:i,logged_in_user:this.loggedInUser,referrer:this.referrer,origin:this.origin}),h=new at({deviceData:this.deviceData,paymentProvider:e.paymentProvider,paymentMethodNonce:e.nonce,amount:n,donationType:e.donationInfo.donationType,customer:e.customerInfo,billing:e.billingInfo,customFields:r,upsellOnetimeTransactionId:e.upsellOnetimeTransactionId,customerId:e.customerId,recaptchaToken:e.recaptchaToken,bin:e.bin,binName:e.binName}),m=await this.endpointManager.submitData(h);return new Ee(m)}async submitUpsellDonation(e){const t=e.oneTimeDonationResponse,a=new R({amount:e.amount,donationType:f.Upsell,coverFees:!1});return this.submitDonation({nonce:t.paymentMethodNonce,paymentProvider:t.paymentProvider,customerId:t.customer_id,donationInfo:a,customerInfo:t.customer,billingInfo:t.billing,upsellOnetimeTransactionId:t.transaction_id})}donationSuccessful(e){this.endpointManager.donationSuccessful(e)}async collectDeviceData(){if(this.deviceDataCollectionStarted)return;this.deviceDataCollectionStarted=!0;const e=await this.instance.get();if(!e)return;const a=await(await this.paymentClients.dataCollector.get()).create({client:e,kount:!1,paypal:!0});this.deviceData=a.deviceData}setReferrer(e){this.referrer=e}setLoggedInUser(e){this.loggedInUser=e}setOrigin(e){this.origin=e}}const yt=1e4;class gt{constructor(e,t){this.braintreeClient=new g({generator:async()=>(await this.loadBraintreeScript("client"),window.braintree.client)}),this.dataCollector=new g({generator:async()=>(await this.loadBraintreeScript("data-collector"),window.braintree.dataCollector)}),this.hostedFields=new g({generator:async()=>(await this.loadBraintreeScript("hosted-fields"),window.braintree.hostedFields)}),this.venmo=new g({generator:async()=>(await this.loadBraintreeScript("venmo"),window.braintree.venmo)}),this.payPal=new g({generator:async()=>(await this.loadBraintreeScript("paypal-checkout"),window.braintree.paypalCheckout)}),this.applePay=new g({generator:async()=>(await this.loadBraintreeScript("apple-pay"),window.braintree.applePay)}),this.googlePayBraintreeClient=new g({generator:async()=>(await this.loadBraintreeScript("google-payment"),window.braintree.googlePayment)}),this.googlePaymentsClient=new g({generator:async()=>(await this.lazyLoader.loadScript({src:"https://pay.google.com/gp/p/js/pay.js"}),new google.payments.api.PaymentsClient({environment:this.environment===K.Development?"TEST":"PRODUCTION"}))}),this.recaptchaLibrary=new g({generator:()=>He({lazyLoader:this.lazyLoader,timeout:yt})}),this.paypalLibrary=new g({generator:async()=>(await this.lazyLoader.loadScript({src:"https://www.paypalobjects.com/api/checkout.js",attributes:{"data-version-4":"","log-level":"warn"}}),window.paypal)}),this.braintreeVersion="3.62.2",this.environment=K.Development,this.lazyLoader=e,this.environment=t}async loadBraintreeScript(e){const t=this.environment===K.Production?"min.js":"js",a=`https://js.braintreegateway.com/web/${this.braintreeVersion}/js/${e}.${t}`;await this.lazyLoader.loadScript({src:a})}}class ft{constructor(e){this.hostedFieldFieldOptions=e.hostedFieldFieldOptions,this.hostedFieldStyle=e.hostedFieldStyle,this.hostedFieldContainer=e.hostedFieldContainer}}var vt=Object.defineProperty,bt=Object.getOwnPropertyDescriptor,W=(o,e,t,a)=>{for(var n=a>1?void 0:a?bt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&vt(e,t,n),n};let N=class extends ${constructor(){super(...arguments),this.amount=5,this.currencyType="USD",this.donationType=f.OneTime,this.confirmDonation=()=>{},this.cancelDonation=()=>{}}get formattedAmount(){return this.currencyType==="USD"?be(this.amount):Ie(this.amount,{symbol:this.currencySymbol}).format()}get confirmationText(){return s(d`
      <p>
        You are about to make a <b>${this.donationType}</b> donation of
        <b>${this.formattedAmount} ${this.currencyType}</b> to the Internet
        Archive.
      </p>
    `)}get confirmUpsellText(){return s(d`
      <p>
        You are about to begin making <b>monthly</b> donations of
        <b>${this.formattedAmount} ${this.currencyType}</b> to the Internet
        Archive. (Your first recurring contribution will be next month.)
      </p>
    `)}get confirmCTA(){return this.donationType===f.Upsell?s("Start monthly donation"):s("Complete donation")}render(){return d`
      ${this.donationType===f.Upsell?this.confirmUpsellText:this.confirmationText}

      <div class="cta-group">
        <button id="confirm" @click=${()=>this.confirmDonation()}>
          ${this.confirmCTA}
        </button>
        <button id="cancel" @click=${()=>this.cancelDonation()}>
          ${s("Cancel")}
        </button>
      </div>
    `}static get styles(){return[H,x`
        :host {
          --donation-confirm-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-confirm-cta-color--: var(
            --ia-donation-upsell-cta-button-color,
            var(--ia-color-action-primary-fill--)
          );
          --donation-confirm-cta-disabled-color--: var(
            --ia-donation-upsell-cta-button-disabled-color,
            var(--ia-color-action-disabled-fill--)
          );

          display: block;
        }

        button {
          outline: none;
          cursor: pointer;
        }

        button#confirm {
          font-size: calc(var(--donation-confirm-base-font-size--) * 2);
          display: block;
          width: 100%;
          margin-top: var(--padding-sm);
          padding: var(--donation-confirm-base-font-size--)
            calc(var(--donation-confirm-base-font-size--) * 2);
          background-color: var(--donation-confirm-cta-color--);
          color: var(--ia-color-action-primary-text--);
          border-radius: var(--ia-radius-default--);
          border: 0;
          font-weight: bold;
          line-height: normal;
        }

        button#cancel {
          margin-top: var(--donation-confirm-base-font-size--);
          border: 0;
          text-decoration: underline;
          background-color: transparent;
        }

        button:disabled {
          background-color: var(--donation-confirm-cta-disabled-color--);
          cursor: not-allowed;
        }
      `]}get currencySymbol(){switch(this.currencyType){case"AUD":return"AU$";case"BRL":return"R$";case"CAD":return"CA$";case"CHF":return"Fr";case"CNY":return"¥";case"CZK":return"Kč";case"DKK":return"Kr";case"EUR":return"€";case"GBP":return"£";case"HKD":return"HK$";case"HUF":return"Ft";case"ILS":return"₪";case"JPY":return"¥";case"MXN":return"MX$";case"MYR":return"RM";case"NOK":return"kr";case"PLN":return"zł";case"RUB":return"₽";case"SEK":return"kr";case"SGD":return"S$";case"THB":return"฿";case"TWD":return"NT$";default:return"$"}}};W([l({type:Number})],N.prototype,"amount",2);W([l({type:String})],N.prototype,"currencyType",2);W([l({type:String})],N.prototype,"donationType",2);W([l({attribute:!1})],N.prototype,"confirmDonation",2);W([l({attribute:!1})],N.prototype,"cancelDonation",2);N=W([I("ia-donation-confirm-modal"),k()],N);var wt=Object.getOwnPropertyDescriptor,Pt=(o,e,t,a)=>{for(var n=a>1?void 0:a?wt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=r(n)||n);return n};let Ce=class extends ${render(){return d`
      <div class="container">
        <a
          href="https://help.archive.org/help/why-is-there-a-problem-processing-my-donation/"
          rel="noopener"
          target="_blank"
        >
          ${s("Questions?")}
        </a>
      </div>
    `}static get styles(){return[H,x`
        :host {
          --donation-error-modal-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-error-modal-link-top-margin--: var(
            --ia-donation-error-modal-link-top-margin,
            var(--donation-error-modal-base-font-size--)
          );
          --donation-error-modal-link-color--: var(
            --ia-donation-error-modal-link-color,
            var(--mid-gray)
          );
          --donation-error-modal-link-font-size--: var(
            --ia-donation-error-modal-link-font-size,
            calc(var(--donation-error-modal-base-font-size--) * 1.4)
          );
        }

        .container {
          margin-top: var(--donation-error-modal-link-top-margin--);
          text-align: center;
        }

        a,
        a:link,
        a:visited {
          color: var(--donation-error-modal-link-color--);
          font-size: var(--donation-error-modal-link-font-size--);
        }
      `]}};Ce=Pt([I("ia-donation-error-modal-content"),k()],Ce);const te={Blue:"var(--ia-color-status-info, #194880)",Green:"var(--ia-color-status-success, #20705a)",Red:"var(--ia-color-status-danger, #b8161c)"};class me{constructor(e){this.modalManager=e.modalManager,this.braintreeManager=e.braintreeManager,this.analytics=e.analytics}closeModal(){this.modalManager.closeModal()}showProcessingModal(){const e=new ee({headerColor:te.Blue,showProcessingIndicator:!0,closeOnBackdropClick:!1,showCloseButton:!1,processingImageMode:"processing",title:d`${s("Processing...")}`});this.modalManager.showModal({config:e})}showThankYouModal(e){const t=new ee({showProcessingIndicator:!0,processingImageMode:"complete",headerColor:te.Green,title:d`${s("Thank You!")}`});this.modalManager.showModal({config:t});let n=`Donated-${e.successResponse.paymentProvider.replace(/\s+/g,"")}`;e.upsellSuccessResponse&&(n+="-upsell");const i=e.successResponse.donationType;this.analytics.logDonationFlowEvent(n,i),this.braintreeManager.donationSuccessful(e)}showErrorModal(e){const t=new ee({headerColor:te.Red,title:d`${s("Processing error")}`,headline:d`${s("There's been a problem completing your donation.")}`,message:d`${e.message}`});this.modalManager.showModal({config:t,userClosedModalCallback:e.userClosedModalCallback,customModalContent:d`
        <ia-donation-error-modal-content></ia-donation-error-modal-content>
      `})}showConfirmationStepModal(e){const t=e.donationType===f.Upsell?s("Confirm monthly donation"):s("Complete donation"),a=new ee({closeOnBackdropClick:!1,headerColor:te.Green,title:d`${t}`,message:d`
        <ia-donation-confirm-modal
          .amount=${e.amount}
          .currencyType=${e.currencyType}
          .donationType=${e.donationType}
          .confirmDonation=${e.confirmDonationCB}
          .cancelDonation=${e.cancelDonationCB}
        ></ia-donation-confirm-modal>
      `});return this.modalManager.showModal({config:a,userClosedModalCallback:e.cancelDonationCB})}showUpsellModal(e){const t=new ee({headerColor:te.Green,title:d`${s("Donation received")}`,processingImageMode:"complete",showProcessingIndicator:!0}),a=me.getDefaultUpsellAmount(e.oneTimeAmount);e.amountChanged?.(a);const n=d`
      <ia-donation-upsell-modal-content
        .amount=${a}
        .yesButtonMode=${e.ctaMode??_.YesButton}
        @yesSelected=${i=>e.yesSelected?.(i.detail.amount)}
        @noThanksSelected=${e.noSelected}
        @amountChanged=${i=>e.amountChanged?.(i.detail.amount)}
      >
        <slot name="paypal-upsell-button"></slot>
      </ia-donation-upsell-modal-content>
    `;return this.modalManager.showModal({config:t,customModalContent:n,userClosedModalCallback:e.userClosedModalCallback})}async startDonationSubmissionFlow(e){this.showProcessingModal();try{const t=await this.braintreeManager.submitDonation(e);if(t.success)this.handleSuccessfulDonationResponse(e.donationInfo,t.value);else{const a=t.value;this.showErrorModal({message:a.message})}return t}catch(t){this.showErrorModal({message:`${t}`}),console.error("error getting a response",t);return}}async upsellModalYesSelected(e,t){this.showProcessingModal();try{const a=await this.braintreeManager.submitUpsellDonation({oneTimeDonationResponse:e,amount:t});if(a.success)this.showThankYouModal({successResponse:e,upsellSuccessResponse:a.value});else{const n=a.value;this.showErrorModal({message:n.message})}return a}catch(a){this.showErrorModal({message:`${a}`}),console.error("error getting a response",a);return}}static getDefaultUpsellAmount(e){return e<=10?8:e<=25?10:e<=100?25:50}handleSuccessfulDonationResponse(e,t){switch(e.donationType){case f.OneTime:this.showUpsellModal({oneTimeAmount:t.amount,yesSelected:a=>{this.upsellModalYesSelected(t,a)},noSelected:()=>{this.showThankYouModal({successResponse:t})},userClosedModalCallback:()=>{this.showThankYouModal({successResponse:t})}});break;case f.Monthly:this.showThankYouModal({successResponse:t});break}}}class Mt{constructor(e){this.braintreeManager=e.braintreeManager,this.donationFlowModalManager=e.donationFlowModalManager}async paymentInitiated(e,t){this.donationFlowModalManager.showProcessingModal();const a=await this.braintreeManager.paymentProviders.applePayHandler.get();this.applePayDataSource=await a.createPaymentRequest(t,e),this.applePayDataSource&&(this.applePayDataSource.delegate=this)}async modalYesSelected(e,t){this.donationFlowModalManager.showProcessingModal();try{const a=await this.braintreeManager.submitUpsellDonation({oneTimeDonationResponse:e,amount:t});if(a.success)this.donationFlowModalManager.showThankYouModal({successResponse:e,upsellSuccessResponse:a.value});else{const n=a.value;this.donationFlowModalManager.showErrorModal({message:n.message})}}catch(a){this.donationFlowModalManager.showErrorModal({message:`${a}`}),console.error("error getting a response",a)}}paymentComplete(e){if(e.success){const t=e.value;this.applePayDataSource?.donationInfo.donationType===f.OneTime?this.donationFlowModalManager.showUpsellModal({oneTimeAmount:t.amount,yesSelected:this.modalYesSelected.bind(this,t),noSelected:()=>this.donationFlowModalManager.showThankYouModal({successResponse:t}),userClosedModalCallback:()=>this.donationFlowModalManager.showThankYouModal({successResponse:t})}):this.donationFlowModalManager.showThankYouModal({successResponse:t})}else{const t=e.value;this.donationFlowModalManager.showErrorModal({message:t.message})}}paymentFailed(){this.donationFlowModalManager.showErrorModal({message:s("Payment failed")})}paymentCancelled(){this.donationFlowModalManager.closeModal()}}const O={Number:"number",CVV:"cvv",ExpirationDate:"expirationDate"};class Ct{fieldFor(e){switch(e){case O.Number:return this.number;case O.CVV:return this.cvv;case O.ExpirationDate:return this.expirationDate}}markFieldErrors(e){e.forEach(t=>{const a=this.fieldFor(t);a.parentElement.error=!0})}removeFieldErrors(e){e.forEach(t=>{const a=this.fieldFor(t);a.parentElement.error=!1})}showErrorMessage(e){const t=e??"Some payment information below is missing or incorrect.";this.errorContainer.textContent=t,this.errorContainer.style.display="block"}hideErrorMessage(){this.errorContainer.style.display="none"}resetHostedFields(){[this.number,this.cvv,this.expirationDate].forEach(t=>{for(;t.firstChild;)t.firstChild.remove()})}constructor(e){this.number=e.number,this.cvv=e.cvv,this.expirationDate=e.expirationDate,this.errorContainer=e.errorContainer}}class St{constructor(e){this.started=!1,this.braintreeManager=e.braintreeManager,this.donationFlowModalManager=e.donationFlowModalManager,this.recaptchaManager=e.recaptchaManager,this.emitter=J()}on(e,t){return this.emitter.on(e,t)}async startup(){if(this.started)return;this.started=!0;const e=await this.braintreeManager.paymentProviders.creditCardHandler.get(),t=await e.instance.get();t?.on("focus",a=>{const{emittedBy:n,fields:i}=a,{container:r}=i[n];r.parentElement.error=!1,e.hideErrorMessage()}),t?.on("blur",a=>{const{emittedBy:n,fields:i}=a,{container:r,isEmpty:h,isValid:m}=i[n];!h&&!m&&(r.parentElement.error=!0)}),t?.on("validityChange",a=>{const{fields:n}=a,i=n.cvv.isValid&&n.expirationDate.isValid&&n.number.isValid;this.emitter.emit("validityChanged",i)})}async tokenizeFields(){const e=await this.braintreeManager.paymentProviders.creditCardHandler.get();try{return await e.tokenizeHostedFields()}catch(t){this.handleHostedFieldTokenizationError(t);return}}async paymentInitiated(e,t,a){let n;try{n=await this.recaptchaManager.execute()}catch{this.donationFlowModalManager.showErrorModal({message:s("Recaptcha failure")});return}this.donationFlowModalManager.startDonationSubmissionFlow({nonce:e.nonce,paymentProvider:C.CreditCard,recaptchaToken:n,bin:e.details.bin,donationInfo:t,customerInfo:a.customer,billingInfo:a.billing})}async handleHostedFieldTokenizationError(e){const t=await this.braintreeManager.paymentProviders.creditCardHandler.get();switch(t.showErrorMessage(),e.code){case"HOSTED_FIELDS_FIELDS_EMPTY":t.markFieldErrors([O.Number,O.CVV,O.ExpirationDate]);break;case"HOSTED_FIELDS_FIELDS_INVALID":Object.keys(e.details.invalidFields).forEach(a=>{t.markFieldErrors([a])});break;case"HOSTED_FIELDS_TOKENIZATION_CVV_VERIFICATION_FAILED":t.markFieldErrors([O.CVV]);break}}}class Ft{constructor(e){this.emitter=J(),this.braintreeManager=e.braintreeManager,this.donationFlowModalManager=e.donationFlowModalManager}on(e,t){return this.emitter.on(e,t)}async paymentInitiated(e){const t=await this.braintreeManager.paymentProviders.googlePayHandler.get(),a=await t.instance.get(),n=a.createPaymentDataRequest({emailRequired:!0,transactionInfo:{currencyCode:"USD",totalPriceStatus:"FINAL",totalPrice:`${e.total}`}}),i=n.allowedPaymentMethods[0];i.parameters.billingAddressRequired=!0,i.parameters.billingAddressParameters={format:"FULL",phoneNumberRequired:!1};try{const r=await t.paymentsClient.loadPaymentData(n),h=await a.parseResponse(r),m=r.paymentMethodData.info?.billingAddress,P=m?.name?.trim();let b=P,y="";const D=P?.lastIndexOf(" ")??-1;P&&D>0&&(b=P.substring(0,D),y=P.substring(D+1));const ce=new re({email:r.email,firstName:b,lastName:y}),xe=new se({streetAddress:m?.address1,extendedAddress:m?.address2,locality:m?.locality,region:m?.administrativeArea,postalCode:m?.postalCode,countryCodeAlpha2:m?.countryCode});this.donationFlowModalManager.startDonationSubmissionFlow({nonce:h.nonce,paymentProvider:C.GooglePay,bin:h.details.bin,binName:h.binData.issuingBank,donationInfo:e,customerInfo:ce,billingInfo:xe})}catch{this.emitter.emit("paymentCancelled"),this.donationFlowModalManager.closeModal()}}}class It{constructor(e){this.upsellButtonDataSource=e.upsellButtonDataSource,this.oneTimePayload=e.oneTimePayload,this.oneTimeSuccessResponse=e.oneTimeSuccessResponse}}class $t{constructor(e){this.emitter=J(),this.braintreeManager=e.braintreeManager,this.donationFlowModalManager=e.donationFlowModalManager}updateDonationInfo(e){this.buttonDataSource&&(this.buttonDataSource.donationInfo=e)}updateUpsellDonationInfo(e){this.upsellButtonDataSourceContainer&&(this.upsellButtonDataSourceContainer.upsellButtonDataSource.donationInfo=e)}on(e,t){return this.emitter.on(e,t)}async payPalPaymentStarted(e,t){this.emitter.emit("payPalPaymentStarted",e,t)}async payPalPaymentAuthorized(e,t){const{donationType:a,total:n}=e.donationInfo;this.donationFlowModalManager.showConfirmationStepModal({donationType:a,amount:n,currencyType:"USD",confirmDonationCB:()=>{this.payPalPaymentConfirmed(e,t)},cancelDonationCB:()=>{this.donationFlowModalManager.closeModal(),this.payPalPaymentCancelled(e,{})}})}async payPalPaymentConfirmed(e,t){this.emitter.emit("payPalPaymentConfirmed",e,{}),this.donationFlowModalManager.showProcessingModal();const a=e.donationInfo.donationType,n=t.details,i=new re({email:n?.email,firstName:n?.firstName,lastName:n?.lastName}),r=n?.shippingAddress,h=new se({streetAddress:r?.line1,extendedAddress:r?.line2,locality:r?.city,region:r?.state,postalCode:r?.postalCode,countryCodeAlpha2:r?.countryCode}),m=this.upsellButtonDataSourceContainer?.oneTimeSuccessResponse.transaction_id;let P;try{P=await this.braintreeManager.submitDonation({nonce:t.nonce,paymentProvider:C.PayPal,donationInfo:e.donationInfo,customerInfo:i,billingInfo:h,upsellOnetimeTransactionId:m})}catch(y){this.donationFlowModalManager.showErrorModal({message:`${y}`}),console.error("error getting a response",y);return}if(!P.success){const y=P.value;this.donationFlowModalManager.showErrorModal({message:y.message});return}const b=P.value;switch(a){case f.OneTime:this.showUpsellModal(t,b);break;case f.Monthly:this.donationFlowModalManager.showThankYouModal({successResponse:b});break;case f.Upsell:this.upsellButtonDataSourceContainer?this.donationFlowModalManager.showThankYouModal({successResponse:this.upsellButtonDataSourceContainer.oneTimeSuccessResponse,upsellSuccessResponse:b}):this.donationFlowModalManager.showErrorModal({message:s("Error setting up monthly donation")});break}}async payPalPaymentCancelled(e,t){this.emitter.emit("payPalPaymentCancelled",e,t)}async payPalPaymentError(e,t){this.emitter.emit("payPalPaymentError",e,t),console.error("PayPalFlowHandler payment error:",e,e.donationInfo,t)}async renderPayPalButton(e){const t=await this.braintreeManager.paymentProviders.paypalHandler.get();this.buttonDataSource=await t.renderPayPalButton({selector:"#paypal-button",style:{color:"blue",label:"paypal",shape:"rect",size:"medium",tagline:!1},donationInfo:e}),this.buttonDataSource&&(this.buttonDataSource.delegate=this)}async showUpsellModal(e,t){this.donationFlowModalManager.showUpsellModal({oneTimeAmount:t.amount,amountChanged:this.upsellAmountChanged.bind(this),noSelected:()=>{this.donationFlowModalManager.showThankYouModal({successResponse:t})},ctaMode:_.PayPalUpsellSlot,userClosedModalCallback:()=>{this.donationFlowModalManager.showThankYouModal({successResponse:t})}});const a=me.getDefaultUpsellAmount(t.amount),n=new R({amount:a,donationType:f.Upsell,coverFees:!1});this.upsellButtonDataSourceContainer||this.renderUpsellPayPalButton({donationInfo:n,oneTimePayload:e,oneTimeSuccessResponse:t})}upsellAmountChanged(e){this.upsellButtonDataSourceContainer&&(this.upsellButtonDataSourceContainer.upsellButtonDataSource.donationInfo.amount=e)}async renderUpsellPayPalButton(e){const a=await(await this.braintreeManager.paymentProviders.paypalHandler.get()).renderPayPalButton({selector:"#paypal-upsell-button",style:{color:"blue",label:"paypal",shape:"rect",size:"responsive",tagline:!1},donationInfo:e.donationInfo});a?(a.delegate=this,this.upsellButtonDataSourceContainer=new It({upsellButtonDataSource:a,oneTimePayload:e.oneTimePayload,oneTimeSuccessResponse:e.oneTimeSuccessResponse})):console.error("error rendering paypal upsell button")}}class Se{constructor(e){this.contactInfo=e.contactInfo,this.donationInfo=e.donationInfo}}class Et{constructor(e){this.persistenceKey="venmoRestorationStateInfo",this.storageSystem=e?.storageSystem??this.getAvailableStorageSystem(()=>localStorage)??this.getAvailableStorageSystem(()=>sessionStorage)}clearState(){this.storageSystem?.removeItem(this.persistenceKey)}persistState(e,t){const a=new Se({contactInfo:e,donationInfo:t}),n=JSON.stringify(a);this.storageSystem?.setItem(this.persistenceKey,n)}async getRestorationState(){const e=this.storageSystem?.getItem(this.persistenceKey);if(!e){console.error("restoreState: No stored data");return}const t=JSON.parse(e);if(!t){console.error("restoreState: Data could not be deserialized");return}return new Se(t)}getAvailableStorageSystem(e){try{const t=e();return t.setItem("foo","bar"),t.removeItem("foo"),t}catch{return}}}class Dt{constructor(e){this.braintreeManager=e.braintreeManager,this.donationFlowModalManager=e.donationFlowModalManager,this.restorationStateHandler=e.restorationStateHandler??new Et}async startup(){if((await(await this.braintreeManager.paymentProviders.venmoHandler.get())?.instance.get())?.hasTokenizationResult()){const a=await this.restorationStateHandler.getRestorationState();a?this.paymentInitiated(a.contactInfo,a.donationInfo):(console.error("no restoration info"),this.donationFlowModalManager.showErrorModal({message:s("Error restoring donation session")}))}}async paymentInitiated(e,t){this.restorationStateHandler.persistState(e,t);try{const n=await(await this.braintreeManager.paymentProviders.venmoHandler.get())?.startPayment();if(!n){this.restorationStateHandler.clearState(),this.donationFlowModalManager.showErrorModal({message:s("Error setting up the donation")});return}this.handleTokenizationResult(n,e,t)}catch(a){this.restorationStateHandler.clearState(),this.handleTokenizationError(a),this.donationFlowModalManager.showErrorModal({message:s("There was a problem loading your donation information. Please try again.")})}}async handleTokenizationResult(e,t,a){this.restorationStateHandler.clearState(),this.donationFlowModalManager.startDonationSubmissionFlow({nonce:e.nonce,paymentProvider:C.Venmo,donationInfo:a,customerInfo:t.customer,billingInfo:t.billing})}handleTokenizationError(e){switch(e.code){case"VENMO_APP_CANCELED":case"VENMO_CANCELED":break;default:console.error("Venmo tokenization error",e)}}}class Tt{async startup(){this.venmoHandler?.startup(),this.creditCardHandler?.startup()}async showUpsellModal(e){return this.donationFlowModalManager.showUpsellModal(e)}showConfirmationStepModal(e){return this.donationFlowModalManager.showConfirmationStepModal(e)}get creditCardHandler(){return this.creditCardHandlerCache??=new St({braintreeManager:this.braintreeManager,donationFlowModalManager:this.donationFlowModalManager,recaptchaManager:this.recaptchaManager}),this.creditCardHandlerCache}get paypalHandler(){return this.paypalHandlerCache??=new $t({braintreeManager:this.braintreeManager,donationFlowModalManager:this.donationFlowModalManager}),this.paypalHandlerCache}get applePayHandler(){return this.applePayHandlerCache??=new Mt({braintreeManager:this.braintreeManager,donationFlowModalManager:this.donationFlowModalManager}),this.applePayHandlerCache}get venmoHandler(){return this.venmoHandlerCache??=new Dt({braintreeManager:this.braintreeManager,donationFlowModalManager:this.donationFlowModalManager}),this.venmoHandlerCache}get googlePayHandler(){return this.googlePayHandlerCache??=new Ft({braintreeManager:this.braintreeManager,donationFlowModalManager:this.donationFlowModalManager}),this.googlePayHandlerCache}constructor(e){this.braintreeManager=e.braintreeManager,this.recaptchaManager=e.recaptchaManager,this.donationFlowModalManager=new me({braintreeManager:this.braintreeManager,modalManager:e.modalManager,analytics:e.analytics})}}class At{constructor(e){this.isExecuting=!1,this.grecaptchaLibrary=e.grecaptchaLibrary,this.siteKey=e.siteKey}execute(){return this.isExecuting&&this.finishExecution(),this.isExecuting=!0,new Promise((e,t)=>{this.executionSuccessBlock=a=>{this.finishExecution(),e(a)},this.executionExpiredBlock=()=>{this.finishExecution(),t("expired")},this.executionErrorBlock=()=>{this.finishExecution(),t("error")},this.grecaptchaLibrary.execute()})}finishExecution(){this.isExecuting=!1,this.grecaptchaLibrary.reset()}setup(e,t,a,n){this.grecaptchaLibrary.render(e,{callback:this.responseHandler.bind(this),"expired-callback":this.expiredHandler.bind(this),"error-callback":this.errorHandler.bind(this),sitekey:this.siteKey,tabindex:t,theme:a,type:n,size:"invisible"})}responseHandler(e){this.executionSuccessBlock&&(this.executionSuccessBlock(e),this.executionSuccessBlock=void 0)}expiredHandler(){this.executionExpiredBlock&&(this.executionExpiredBlock(),this.executionExpiredBlock=void 0)}errorHandler(){this.executionErrorBlock&&(this.executionErrorBlock(),this.executionErrorBlock=void 0)}}class zt{execute(){return Promise.reject("unavailable")}setup(){}}var xt=Object.defineProperty,kt=Object.getOwnPropertyDescriptor,X=(o,e,t,a)=>{for(var n=a>1?void 0:a?kt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&xt(e,t,n),n};const A={LeaveSpace:"leave-space",CompressSpace:"compress-space"};let U=class extends ${constructor(){super(...arguments),this.error=!1,this.required=!1,this.iconSpaceOption=A.LeaveSpace,this.requiredIndicatorSpaceOption=A.LeaveSpace}render(){return d`
      <div
        class="input-wrapper ${this.errorClass} ${this.iconSpaceOptionClass}"
      >
        <div class="icon-container">${this.icon}</div>
        <div class="required-indicator ${this.requiredIndicatorSpaceOption}">
          ${this.required?d`*`:ie}
        </div>

        <slot></slot>
      </div>
    `}get errorClass(){return this.error?"error":""}get iconSpaceOptionClass(){return this.iconSpaceOption===A.CompressSpace?"compress-space":""}static get styles(){return[H,Pe,x`
        :host {
          --donation-badged-input-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-badged-input-border--: var(
            --ia-donation-form-input-border,
            var(--ia-border-control--)
          );
          --donation-badged-input-error-color--: var(
            --ia-donation-badged-input-error-color,
            var(--color-danger)
          );
          --donation-badged-input-icon-size--: var(
            --ia-donation-badged-input-icon-size,
            calc(var(--donation-badged-input-base-font-size--) * 2)
          );
          --donation-badged-input-icon-color--: var(
            --ia-donation-badged-input-icon-color,
            var(--ia-color-text-primary--)
          );
          --donation-badged-input-icon-spacer-width--: var(
            --ia-donation-badged-input-icon-spacer-width,
            calc(var(--donation-badged-input-base-font-size--) * 3)
          );
          --donation-badged-input-no-icon-spacer-width--: var(
            --ia-donation-badged-input-no-icon-spacer-width,
            var(--donation-badged-input-base-font-size--)
          );
          --donation-badged-input-height--: var(
            --ia-donation-badged-input-height,
            calc(var(--donation-badged-input-base-font-size--) * 3)
          );
          --donation-badged-input-required-color--: var(
            --ia-donation-badged-input-required-color,
            var(--color-danger)
          );
          --donation-badged-input-required-margin--: var(
            --ia-donation-badged-input-required-margin,
            0 2.5px 0 0
          );
          --donation-badged-input-required-font-size--: var(
            --ia-donation-badged-input-required-font-size,
            calc(var(--donation-badged-input-base-font-size--) * 2)
          );
        }

        .input-wrapper {
          border: var(--donation-badged-input-border--);
          height: var(--donation-badged-input-height--);
          display: flex;
          align-items: center;
        }

        .input-wrapper.error {
          box-shadow: inset 0 0 0 var(--ia-size-border-width--)
            var(--donation-badged-input-error-color--);
          border-color: var(--donation-badged-input-error-color--);
        }

        .input-wrapper.compress-space .icon-container {
          width: var(--donation-badged-input-no-icon-spacer-width--);
        }

        .icon-container {
          width: var(--donation-badged-input-icon-spacer-width--);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* The glyph takes its colour from here */
        .icon-container .ia-icon {
          width: var(--donation-badged-input-icon-size--);
          height: var(--donation-badged-input-icon-size--);
          color: var(--donation-badged-input-icon-color--);
        }

        .required-indicator {
          color: var(--donation-badged-input-required-color--);
          font-size: var(--donation-badged-input-required-font-size--);
          margin: var(--donation-badged-input-required-margin--);
        }

        .required-indicator.leave-space {
          width: 0.5em;
        }
      `]}};X([l({type:Boolean})],U.prototype,"error",2);X([l({type:Object})],U.prototype,"icon",2);X([l({type:Boolean})],U.prototype,"required",2);X([l({type:String})],U.prototype,"iconSpaceOption",2);X([l({type:String})],U.prototype,"requiredIndicatorSpaceOption",2);U=X([I("ia-donation-badged-input")],U);var Ot=Object.defineProperty,_t=Object.getOwnPropertyDescriptor,w=(o,e,t,a)=>{for(var n=a>1?void 0:a?_t(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&Ot(e,t,n),n};let v=class extends ${constructor(){super(...arguments),this.selectedCountry="US",this.donorEmail="",this.minTwoCharPattern=".*\\S{2,}.*",this.streetAddressPattern=".*?\\S.{2,}\\S.*?",this.usZipCodePattern="^\\d{5}(-?\\d{4})?$"}updated(o){o.has("donorEmail")&&(this.emailField.value=this.donorEmail??"")}reportValidity(){return this.validateFormFields(),this.validateForm()}validateFormFields(){[{badgedInput:this.emailBadgedInput,inputField:this.emailField},{badgedInput:this.firstNameBadgedInput,inputField:this.firstNameField},{badgedInput:this.lastNameBadgedInput,inputField:this.lastNameField},{badgedInput:this.streetAddressBadgedInput,inputField:this.streetAddressField},{badgedInput:this.localityBadgedInput,inputField:this.localityField},{badgedInput:this.regionBadgedInput,inputField:this.regionField},{badgedInput:this.postalBadgedInput,inputField:this.postalCodeField}].forEach(({badgedInput:e,inputField:t})=>{e.error=!t.checkValidity()})}validateForm(){const o=this.form.reportValidity();return this.errorMessage.textContent=o?"":s("Please enter any missing or invalid contact information below"),o}focus(){this.emailField.focus()}get minTwoCharValidationMessage(){return s("Enter at least two characters")}get streetAddressValidationMessage(){return s("Enter at least four characters")}get usZipCodeValidationMessage(){return s("Enter a valid 5 or 9 digit zip/postal code")}render(){return d`
      <div id="donation-contact-form-error-message"></div>
      <form>
        <div class="row">
          ${this.generateInput({id:"donation-contact-form-email",label:s("Email"),required:!0,fieldType:"email",name:"email",autocomplete:"email",minlength:5,maxlength:255})}
        </div>

        <div class="row">
          ${this.generateInput({id:"donation-contact-form-first-name",label:s("First name"),name:"fname",required:!0,validationPattern:this.minTwoCharPattern,validationMessage:this.minTwoCharValidationMessage,maxlength:255,autocomplete:"given-name"})}
          ${this.generateInput({id:"donation-contact-form-last-name",label:s("Last name"),name:"lname",autocomplete:"family-name",required:!0,validationPattern:this.minTwoCharPattern,validationMessage:this.minTwoCharValidationMessage,maxlength:255})}
        </div>

        <div class="row">
          ${this.generateInput({id:"donation-contact-form-street-address",label:s("Address"),required:!0,autocomplete:"address-line1",name:"street-address",validationPattern:this.streetAddressPattern,validationMessage:this.streetAddressValidationMessage})}
        </div>
        <div class="row">
          ${this.generateInput({id:"donation-contact-form-locality",label:s("City"),autocomplete:"address-level2",required:!0,name:"locality",validationPattern:this.minTwoCharPattern,validationMessage:this.minTwoCharValidationMessage})}
        </div>
        <div class="row">${this.countrySelectorTemplate}</div>
        <div class="row region-postal-row">
          ${this.generateInput({id:"donation-contact-form-region",label:s("State / Province"),autocomplete:"address-level1",required:this.regionAndPostalCodeRequired,name:"region",validationPattern:this.regionAndPostalCodeRequired?this.minTwoCharPattern:void 0,validationMessage:this.regionAndPostalCodeRequired?this.minTwoCharValidationMessage:void 0})}
          ${this.generateInput({id:"donation-contact-form-postal-code",label:s("Zip / Postal Code"),autocomplete:"postal-code",required:this.regionAndPostalCodeRequired,name:"postal",validationPattern:this.regionAndPostalCodeRequired?this.usZipCodePattern:void 0,validationMessage:this.regionAndPostalCodeRequired?this.usZipCodeValidationMessage:void 0})}
        </div>
      </form>
      ${this.getStyles}
    `}get regionAndPostalCodeRequired(){return this.selectedCountry==="US"}get countrySelectorTemplate(){return d`
      <div class="field">
        <label
          for="donation-contact-form-countryCodeAlpha2"
          class="field-label"
        >
          ${s("Country")}<span class="required-asterisk"> *</span>
        </label>
        <ia-donation-badged-input
          .iconSpaceOption=${A.CompressSpace}
        >
          <select
            id="donation-contact-form-countryCodeAlpha2"
            name="country"
            autocomplete="country"
            @change=${o=>{const e=o.target.value;_e[e]&&(this.selectedCountry=e)}}
          >
            ${ke(Be(),([o])=>o,([o,e])=>d`
                <option value=${o} ?selected=${o===this.selectedCountry}>
                  ${e}
                </option>
              `)}
          </select>
        </ia-donation-badged-input>
      </div>
    `}createRenderRoot(){return this}inputChanged(o){this.errorMessage.textContent="";const e=o.target,t=this.querySelector(`ia-donation-badged-input.${e.id}`);t&&(t.error=!1)}generateInput(o){const e=o.required??!0,t=o.fieldType??"text";return d`
      <div class="field ${o.id}">
        <label for=${o.id} class="field-label">
          ${o.label}${e?d`<span class="required-asterisk"> *</span>`:ie}
        </label>
        <ia-donation-badged-input
          class=${o.id}
          .iconSpaceOption=${A.CompressSpace}
          .requiredIndicatorSpaceOption=${A.CompressSpace}
        >
          <input
            type=${t}
            id=${o.id}
            class="donation-contact-form-input"
            name=${o.name}
            maxlength=${he(o.maxlength)}
            minlength=${he(o.minlength)}
            autocomplete=${o.autocomplete??"on"}
            pattern=${he(o.validationPattern)}
            title=${he(o.validationMessage)}
            @input=${this.inputChanged}
            ?required=${e}
          />
        </ia-donation-badged-input>
      </div>
    `}get donorContactInfo(){return new Ke({billing:this.billingInfo,customer:this.contactInfo})}get billingInfo(){return new se({streetAddress:this.streetAddressField.value,locality:this.localityField.value,region:this.regionField.value,postalCode:this.postalCodeField.value,countryCodeAlpha2:this.countryCodeAlpha2Field.value})}get contactInfo(){return new re({email:this.emailField.value,firstName:this.firstNameField.value,lastName:this.lastNameField.value})}get getStyles(){const o=x`var(--ia-donation-badged-input-no-icon-spacer-width, calc(var(--donation-contact-base-font-size--) * 3))`;return d`
      <style>
        ia-donation-contact-form {
          --donation-contact-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-contact-row-gap--: var(
            --ia-donation-field-row-gap,
            calc(var(--donation-contact-base-font-size--) * 0.5)
          );
          --donation-contact-field-font-family--: var(
            --ia-font-family-base,
            var(
              --ia-theme-base-font-family,
              'Helvetica Neue',
              Helvetica,
              Arial,
              sans-serif
            )
          );
          --donation-contact-field-font-size--: var(
            --ia-donation-contact-field-font-size,
            calc(var(--donation-contact-base-font-size--) * 1.4)
          );
          --donation-contact-field-font-color--: var(
            --ia-donation-form-input-font-color,
            var(--ia-color-text-primary, #2c2c2c)
          );
          --donation-contact-label-font-family--: var(
            --ia-donation-field-label-font-family,
            var(--donation-contact-field-font-family--)
          );
          --donation-contact-label-font-size--: var(
            --ia-donation-field-label-font-size,
            calc(var(--donation-contact-base-font-size--) * 1.4)
          );
          --donation-contact-label-color--: var(
            --ia-donation-field-label-color,
            var(--ia-color-text-primary, #2c2c2c)
          );
          --donation-contact-label-margin-bottom--: var(
            --ia-donation-field-label-margin-bottom,
            calc(var(--donation-contact-base-font-size--) * 0.5)
          );
          --donation-contact-required-color--: var(
            --ia-donation-badged-input-required-color,
            var(--ia-color-text-danger, var(--ia-theme-color-danger, #b8161c))
          );
          --donation-contact-error-color--: var(
            --ia-color-text-danger,
            var(--ia-theme-color-danger, #b8161c)
          );
          --donation-contact-no-icon-field-width--: calc(
            100% - ${o}
          );
        }

        /*
          A grid, so a label that wraps to two lines in one column doesn't push
          that column's input out of line with its siblings. All labels share
          row line 1 and all inputs share row line 2, each sized to the tallest
          content on its line.
        */
        ia-donation-contact-form .row {
          display: grid;
          grid-auto-flow: column;
          grid-auto-columns: 1fr;
          grid-template-rows: auto auto;
          column-gap: var(--donation-contact-row-gap--);
        }

        /*
          State / Province gives up room to Zip / Postal Code so the
          "Zip / Postal Code *" label stays on one line.
        */
        ia-donation-contact-form .row.region-postal-row {
          grid-template-columns:
            calc(60% - var(--donation-contact-base-font-size--) * 3)
            calc(40% + var(--donation-contact-base-font-size--) * 3);
        }

        ia-donation-contact-form .row + .row {
          margin-top: var(--donation-contact-row-gap--);
        }

        ia-donation-contact-form .field {
          display: contents;
        }

        ia-donation-contact-form .field-label {
          display: block;
          font-family: var(--donation-contact-label-font-family--);
          font-size: var(--donation-contact-label-font-size--);
          font-weight: bold;
          color: var(--donation-contact-label-color--);
          margin-bottom: var(--donation-contact-label-margin-bottom--);
        }

        ia-donation-contact-form .required-asterisk {
          color: var(--donation-contact-required-color--);
        }

        ia-donation-contact-form
          ia-donation-badged-input.donation-contact-form-region,
        ia-donation-contact-form
          ia-donation-badged-input.donation-contact-form-postal-code {
          width: 100%;
        }

        ia-donation-contact-form #donation-contact-form-error-message {
          color: var(--donation-contact-error-color--);
          font-size: calc(var(--donation-contact-base-font-size--) * 1.4);
          margin-bottom: calc(var(--donation-contact-base-font-size--) * 0.6);
        }

        ia-donation-contact-form .donation-contact-form-input {
          width: var(--donation-contact-no-icon-field-width--);
          border: 0;
          outline: 0;
          background: transparent;
          font-weight: bold;
          color: var(--donation-contact-field-font-color--);
          font-size: var(--donation-contact-field-font-size--);
          padding: 0;
          font-family: var(--donation-contact-field-font-family--);
        }

        ia-donation-contact-form #donation-contact-form-countryCodeAlpha2 {
          width: var(--donation-contact-no-icon-field-width--);
          height: 100%;
          box-sizing: border-box;
          font-weight: bold;
          font-size: var(--donation-contact-field-font-size--);
          color: var(--donation-contact-field-font-color--);
          font-family: var(--donation-contact-field-font-family--);
          border: 0;
          background: var(--ia-color-surface-raised, #ffffff);
        }
      </style>
    `}};w([c("ia-donation-badged-input.donation-contact-form-email")],v.prototype,"emailBadgedInput",2);w([c("#donation-contact-form-email")],v.prototype,"emailField",2);w([c("ia-donation-badged-input.donation-contact-form-first-name")],v.prototype,"firstNameBadgedInput",2);w([c("#donation-contact-form-first-name")],v.prototype,"firstNameField",2);w([c("ia-donation-badged-input.donation-contact-form-last-name")],v.prototype,"lastNameBadgedInput",2);w([c("#donation-contact-form-last-name")],v.prototype,"lastNameField",2);w([c("ia-donation-badged-input.donation-contact-form-postal-code")],v.prototype,"postalBadgedInput",2);w([c("#donation-contact-form-postal-code")],v.prototype,"postalCodeField",2);w([c("ia-donation-badged-input.donation-contact-form-street-address")],v.prototype,"streetAddressBadgedInput",2);w([c("#donation-contact-form-street-address")],v.prototype,"streetAddressField",2);w([c("ia-donation-badged-input.donation-contact-form-locality")],v.prototype,"localityBadgedInput",2);w([c("#donation-contact-form-locality")],v.prototype,"localityField",2);w([c("ia-donation-badged-input.donation-contact-form-region")],v.prototype,"regionBadgedInput",2);w([c("#donation-contact-form-region")],v.prototype,"regionField",2);w([c("#donation-contact-form-countryCodeAlpha2")],v.prototype,"countryCodeAlpha2Field",2);w([c("#donation-contact-form-error-message")],v.prototype,"errorMessage",2);w([c("form")],v.prototype,"form",2);w([l({type:String})],v.prototype,"selectedCountry",2);w([l({type:String})],v.prototype,"donorEmail",2);v=w([I("ia-donation-contact-form"),k()],v);const Bt=q(Ve),Ht=q(Re),Vt=q(Ne),Rt=q(Ue),Nt=q(Le),Ut=q(qe),Te=q(je);var Lt=Object.defineProperty,qt=Object.getOwnPropertyDescriptor,de=(o,e,t,a)=>{for(var n=a>1?void 0:a?qt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&Lt(e,t,n),n};let Z=class extends ${get hostedFieldContainer(){return new Ct({number:this.numberField,cvv:this.cvvField,expirationDate:this.expirationField,errorContainer:this.errorMessageField})}render(){return d`
      <div id="braintree-error-message"></div>
      <div class="braintree-row">
        <div class="field">
          <span class="field-label"
            >${s("Card Number")}<span class="required-asterisk">
              *</span
            ></span
          >
          <ia-donation-badged-input
            .icon=${Ut}
            .requiredIndicatorSpaceOption=${A.CompressSpace}
            class="creditcard"
          >
            <div class="braintree-input" id="braintree-creditcard"></div>
          </ia-donation-badged-input>
        </div>
      </div>
      <div class="braintree-row expiration-cvv-row">
        <div class="field">
          <span class="field-label"
            >${s("Expiration (MM / YY)")}<span class="required-asterisk">
              *</span
            ></span
          >
          <ia-donation-badged-input
            .icon=${Nt}
            .requiredIndicatorSpaceOption=${A.CompressSpace}
            class="expiration"
          >
            <div class="braintree-input" id="braintree-expiration"></div>
          </ia-donation-badged-input>
        </div>
        <div class="field">
          <span class="field-label"
            >${s("CVC")}<span class="required-asterisk"> *</span></span
          >
          <ia-donation-badged-input
            .icon=${Te}
            .requiredIndicatorSpaceOption=${A.CompressSpace}
            class="cvv"
          >
            <div class="braintree-input" id="braintree-cvv"></div>
          </ia-donation-badged-input>
        </div>
      </div>
      ${this.getStyles}
    `}createRenderRoot(){return this}get getStyles(){return d`
      <style>
        ia-donation-credit-card-fields {
          --donation-card-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-card-label-font-family--: var(
            --ia-donation-field-label-font-family,
            var(
              --ia-font-family-base,
              var(
                --ia-theme-base-font-family,
                'Helvetica Neue',
                Helvetica,
                Arial,
                sans-serif
              )
            )
          );
          --donation-card-label-font-size--: var(
            --ia-donation-field-label-font-size,
            calc(var(--donation-card-base-font-size--) * 1.4)
          );
          --donation-card-label-color--: var(
            --ia-donation-field-label-color,
            var(--ia-color-text-primary, #2c2c2c)
          );
          --donation-card-label-margin-bottom--: var(
            --ia-donation-field-label-margin-bottom,
            calc(var(--donation-card-base-font-size--) * 0.5)
          );
          --donation-card-row-gap--: var(
            --ia-donation-field-row-gap,
            calc(var(--donation-card-base-font-size--) * 0.5)
          );
          --donation-card-required-color--: var(
            --ia-donation-badged-input-required-color,
            var(--ia-color-text-danger, var(--ia-theme-color-danger, #b8161c))
          );
          --donation-card-error-color--: var(
            --ia-color-text-danger,
            var(--ia-theme-color-danger, #b8161c)
          );
        }

        ia-donation-credit-card-fields .field-label {
          display: block;
          font-family: var(--donation-card-label-font-family--);
          font-size: var(--donation-card-label-font-size--);
          font-weight: bold;
          color: var(--donation-card-label-color--);
          margin-bottom: var(--donation-card-label-margin-bottom--);
        }

        ia-donation-credit-card-fields .required-asterisk {
          color: var(--donation-card-required-color--);
        }

        /*
          A grid, so a label that wraps to two lines in one column doesn't push
          that column's input out of line with its sibling. Both labels share
          row line 1 and both inputs share row line 2.
        */
        ia-donation-credit-card-fields .braintree-row {
          display: grid;
          grid-auto-flow: column;
          grid-auto-columns: 1fr;
          grid-template-rows: auto auto;
          column-gap: var(--donation-card-row-gap--);
        }

        /*
          The expiration column is wider than the CVC column so its
          "Expiration (MM / YY)" label stays on one line. CVC's label has
          room to spare.
        */
        ia-donation-credit-card-fields .braintree-row.expiration-cvv-row {
          grid-template-columns:
            calc(50% + var(--donation-card-base-font-size--) * 2.5)
            calc(50% - var(--donation-card-base-font-size--) * 2.5);
        }

        ia-donation-credit-card-fields .braintree-row + .braintree-row {
          margin-top: var(--donation-card-row-gap--);
        }

        ia-donation-credit-card-fields .field {
          display: contents;
        }

        ia-donation-credit-card-fields ia-donation-badged-input {
          width: 100%;
        }

        ia-donation-credit-card-fields .braintree-input {
          width: 100%;
          height: 100%;
        }

        ia-donation-credit-card-fields #braintree-error-message {
          color: var(--donation-card-error-color--);
          font-size: calc(var(--donation-card-base-font-size--) * 1.4);
          margin-bottom: calc(var(--donation-card-base-font-size--) * 0.6);
        }
      </style>
    `}};de([c("#braintree-creditcard")],Z.prototype,"numberField",2);de([c("#braintree-expiration")],Z.prototype,"expirationField",2);de([c("#braintree-cvv")],Z.prototype,"cvvField",2);de([c("#braintree-error-message")],Z.prototype,"errorMessageField",2);Z=de([I("ia-donation-credit-card-fields"),k()],Z);var jt=Object.defineProperty,Yt=Object.getOwnPropertyDescriptor,Ae=(o,e,t,a)=>{for(var n=a>1?void 0:a?Yt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&jt(e,t,n),n};let fe=class extends ${render(){return d`
      <h1>${this.displayTitle}</h1>
      <button @click=${this.editClicked}>${s("Edit this amount")}</button>
    `}get displayTitle(){if(!this.donationInfo)return"";const o=this.donationInfo.amount,e=o===Math.round(o)?0:2,t=be(o,e);return this.donationInfo.donationType===f.Monthly?s(pe`${t} Monthly Donation`):s(pe`${t} Donation`)}editClicked(){this.dispatchEvent(new Event("editClicked"))}static get styles(){return[H,x`
        :host {
          display: flex;
          justify-content: center;
          align-content: center;
        }

        button {
          border: 0;
          background: none;
          color: var(--link-color);
          cursor: pointer;
        }
      `]}};Ae([l({type:Object})],fe.prototype,"donationInfo",2);fe=Ae([I("ia-donation-summary"),k()],fe);var Kt=Object.defineProperty,Gt=Object.getOwnPropertyDescriptor,Q=(o,e,t,a)=>{for(var n=a>1?void 0:a?Gt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&Kt(e,t,n),n};const oe={Summary:"summary",Edit:"edit"};let L=class extends ${constructor(){super(...arguments),this.mode=oe.Edit,this.amountOptions=we,this.amountSelectionLayout=ue.MultiLine,this.frequencySelectionMode=ne.Button}render(){switch(this.mode){case oe.Summary:return this.donationSummaryTemplate;case oe.Edit:return this.editDonationTemplate}}get editDonationTemplate(){return d`
      <ia-donation-edit-donation
        .donationInfo=${this.donationInfo}
        .amountOptions=${this.amountOptions}
        .amountSelectionLayout=${this.amountSelectionLayout}
        .frequencySelectionMode=${this.frequencySelectionMode}
        @donationInfoChanged=${this.donationInfoChanged}
        @showSummaryClicked=${this.showSummaryClicked}
        @editDonationError=${this.editDonationError}
      >
      </ia-donation-edit-donation>
    `}get donationSummaryTemplate(){return d`
      <ia-donation-summary
        .donationInfo=${this.donationInfo}
        @editClicked=${this.summaryEditClicked}
      >
      </ia-donation-summary>
    `}donationInfoChanged(o){this.donationInfo=o.detail.donationInfo,this.dispatchEvent(new CustomEvent("donationInfoChanged",{detail:{donationInfo:this.donationInfo}}))}editDonationError(o){this.dispatchEvent(new CustomEvent("editDonationError",{detail:o.detail}))}summaryEditClicked(){this.mode=oe.Edit}showSummaryClicked(){this.mode=oe.Summary}};Q([l({type:Object})],L.prototype,"donationInfo",2);Q([l({type:String})],L.prototype,"mode",2);Q([l({type:Array})],L.prototype,"amountOptions",2);Q([l({type:String})],L.prototype,"amountSelectionLayout",2);Q([l({type:String})],L.prototype,"frequencySelectionMode",2);L=Q([I("ia-donation-header")],L);var Zt=Object.defineProperty,Jt=Object.getOwnPropertyDescriptor,V=(o,e,t,a)=>{for(var n=a>1?void 0:a?Jt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&Zt(e,t,n),n};const Wt=15e3,F={Loading:"loading",Available:"available",Unavailable:"unavailable"};let z=class extends ${constructor(){super(...arguments),this.donationInfoValid=!0,this.applePayMode=F.Loading,this.googlePayMode=F.Loading,this.venmoMode=F.Loading,this.payPalMode=F.Loading}render(){const o=this.paymentModeSelected?"payment-selected":"";return d`
      <div
        class="payment-container ${this.donationInfoValid?"donation-info-valid":"donation-info-invalid"} ${o}"
      >
        <div class="payment-provider-container">
          <button
            class="applepay provider-button ${this.applePayMode} ${this.paymentModeSelected==="apple"?"selected":""}"
            aria-label=${s("Pay with Apple Pay")}
            @click=${e=>{this.paymentModeSelected="apple",this.applePaySelected(e)}}
          >
            <div class="payment-image">${Bt}</div>
          </button>

          <button
            class="googlepay provider-button ${this.googlePayMode} ${this.paymentModeSelected==="google"?"selected":""}"
            aria-label=${s("Pay with Google Pay")}
            @click=${()=>{this.paymentModeSelected="google",this.googlePaySelected()}}
          >
            <div class="payment-image">${Ht}</div>
          </button>

          <button
            class="venmo provider-button ${this.venmoMode} ${this.paymentModeSelected==="venmo"?"selected":""}"
            aria-label=${s("Pay with Venmo")}
            @click=${()=>{this.paymentModeSelected="venmo",this.venmoSelected()}}
          >
            <div class="payment-image">${Rt}</div>
          </button>

          <div
            class="paypal-container provider-button ${this.payPalMode} ${this.paymentModeSelected==="paypal"?"selected":""}"
          >
            <div class="payment-image">
              <button
                class="paypal-local-button"
                aria-label=${s("Pay with PayPal")}
                tabindex=${this.donationInfoValid?"-1":"0"}
                aria-hidden=${this.donationInfoValid?"true":"false"}
                @click=${()=>{this.paymentModeSelected="paypal",this.localPaypalButtonClicked()}}
              >
                ${Vt}
              </button>
              <slot name="paypal-button"></slot>
            </div>
          </div>
        </div>

        <div class="credit-card-container">
          <button
            @click=${()=>{this.paymentModeSelected="cc",this.creditCardSelected()}}
            class="button-style credit-card-button ${this.paymentModeSelected==="cc"?"selected":""}"
          >
            <div class="cc-title">${s("Credit Card")}</div>
            <div class="cc-background"></div>
          </button>
        </div>
      </div>

      ${this.paymentModeSelected?d`
            <button
              id="change-payment-method"
              @click=${()=>{this.paymentModeSelected=void 0,this.dispatchEvent(new Event("resetPaymentMethod")),this.setButtonVisibility()}}
            >
              ${s("Change payment method")}
            </button>

            <slot name="credit-card-fields"></slot>
          `:ie}
    `}firstUpdated(){this.dispatchEvent(new Event("firstUpdated"))}updated(o){o.has("paymentProviders")&&this.setButtonVisibility()}disconnectedCallback(){clearTimeout(this.stalledButtonsTimeout),super.disconnectedCallback()}showPaypalButton(){this.payPalMode=F.Available}hidePaypalButton(){this.payPalMode=F.Unavailable}hideStalledButtons(){const o=e=>e===F.Loading?F.Unavailable:e;this.applePayMode=o(this.applePayMode),this.googlePayMode=o(this.googlePayMode),this.venmoMode=o(this.venmoMode),this.payPalMode=o(this.payPalMode)}async setButtonVisibility(){const o=this.paymentProviders;if(!o)return;clearTimeout(this.stalledButtonsTimeout),this.stalledButtonsTimeout=setTimeout(()=>this.hideStalledButtons(),Wt);const e=t=>t?F.Available:F.Unavailable;o.venmoHandler.get().then(async t=>t?t.isBrowserSupported():!1).then(t=>{this.venmoMode=e(t)}).catch(t=>{console.error("venmo unavailable",t),this.venmoMode=F.Unavailable}),o.applePayHandler.get().then(t=>t.isAvailable()).then(t=>{this.applePayMode=e(t)}).catch(t=>{console.error("apple pay unavailable",t),this.applePayMode=F.Unavailable}),o.googlePayHandler.get().then(t=>t.isBrowserSupported()).then(t=>{this.googlePayMode=e(t)}).catch(t=>{console.error("google pay unavailable",t),this.googlePayMode=F.Unavailable})}googlePaySelected(){this.dispatchEvent(new Event("googlePaySelected"))}applePaySelected(o){this.dispatchEvent(new CustomEvent("applePaySelected",{detail:{originalEvent:o}}))}venmoSelected(){this.dispatchEvent(new Event("venmoSelected"))}creditCardSelected(){this.dispatchEvent(new Event("creditCardSelected"))}localPaypalButtonClicked(){this.dispatchEvent(new Event("paypalBlockerSelected"))}static get styles(){return[H,Pe,x`
        :host {
          --donation-selector-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-selector-button-width--: var(
            --ia-donation-payment-button-width,
            calc(var(--donation-selector-base-font-size--) * 5)
          );
          --donation-selector-button-height--: var(
            --ia-donation-payment-button-height,
            calc(var(--donation-selector-base-font-size--) * 3.2)
          );
          --donation-selector-cc-font-size--: var(
            --ia-donation-credit-card-font-size,
            calc(var(--donation-selector-base-font-size--) * 1.8)
          );
          --donation-selector-cc-font-color--: var(
            --ia-donation-credit-card-button-font-color,
            var(--mid-gray)
          );
          --donation-selector-cc-color--: var(
            --ia-donation-credit-card-button-color,
            var(--ia-color-action-secondary-fill--)
          );
        }

        button {
          color: inherit;
          font-family: inherit;
        }

        .payment-container {
          width: 100%;
        }

        .payment-provider-container {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          grid-gap: var(--donation-selector-base-font-size--);
          margin-bottom: var(--donation-selector-base-font-size--);
          max-width: calc(var(--donation-selector-base-font-size--) * 23);
        }

        .provider-button {
          border: 0;
          padding: 0;
          background: none;
          cursor: pointer;
          width: var(--donation-selector-button-width--);
          height: var(--donation-selector-button-height--);
        }

        .provider-button.unavailable {
          display: none;
        }

        .provider-button.loading {
          border: var(--ia-size-border-width--) solid
            var(--ia-color-border-subtle--);
          border-radius: var(--ia-radius-sm--);
          /* Accounts for the border that goes away once the provider loads, so the layout doesn't shift */
          margin-bottom: -2px;
        }

        .provider-button.loading .payment-image {
          display: none;
        }

        .payment-image,
        .payment-image .ia-icon {
          width: 100%;
          height: 100%;
        }

        .paypal-local-button {
          position: absolute;
          border: 0;
          padding: 0;
          background: none;
          cursor: pointer;
          width: var(--donation-selector-button-width--);
          height: var(--donation-selector-button-height--);
        }

        .donation-info-valid .paypal-local-button {
          z-index: 0;
        }

        .donation-info-invalid .paypal-local-button {
          z-index: 250;
        }

        .credit-card-button {
          color: var(--donation-selector-cc-font-color--);
          background-color: var(--donation-selector-cc-color--);
          border: var(--ia-size-border-width--) solid var(--mid-gray);
          border-radius: var(--ia-radius-default--);
          cursor: pointer;
          margin: 0;
          padding: calc(var(--donation-selector-base-font-size--) * 0.7)
            var(--donation-selector-base-font-size--);
          width: 100%;
        }

        .credit-card-button .cc-background {
          height: calc(var(--donation-selector-base-font-size--) * 2.4);
          width: 100%;
          background-repeat: no-repeat;
          background-image: url(https://archive.org/images/cc_logos.png);
          background-position: 50% 50%;
          background-size: contain;
        }

        .credit-card-button .cc-title {
          font-size: var(--donation-selector-cc-font-size--);
          font-weight: 700;
          margin-bottom: var(--padding-sm);
        }

        button#change-payment-method {
          margin-top: var(--ia-space-2--);
          margin-bottom: var(--ia-space-2--);
          background: var(--ia-color-action-secondary-fill--);
          border: var(--ia-size-border-width--) solid;
          border-radius: var(--ia-radius-sm--);
          padding: var(--ia-space-1--);
          cursor: pointer;
        }

        .payment-selected .provider-button:not(.selected),
        .payment-selected .credit-card-button:not(.selected) {
          display: none;
        }
      `]}};V([l({type:Boolean})],z.prototype,"donationInfoValid",2);V([l({type:Object})],z.prototype,"paymentProviders",2);V([E()],z.prototype,"applePayMode",2);V([E()],z.prototype,"googlePayMode",2);V([E()],z.prototype,"venmoMode",2);V([E()],z.prototype,"payPalMode",2);V([E()],z.prototype,"paymentModeSelected",2);z=V([I("ia-donation-payment-selector"),k()],z);var Xt=Object.defineProperty,Qt=Object.getOwnPropertyDescriptor,ze=(o,e,t,a)=>{for(var n=a>1?void 0:a?Qt(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&Xt(e,t,n),n};let ve=class extends ${render(){return d`
      <div class="top-line"></div>
      <div class="total-line">${this.totalLine}</div>
    `}get totalLine(){if(!this.donationInfo)return"";const o=be(this.donationInfo.total);return this.donationInfo.donationType===f.Monthly?s(pe`Total: ${o}/month`):s(pe`Total: ${o}`)}static get styles(){return[H,x`
        :host {
          --donation-total-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --donation-total-line-color--: var(
            --ia-donation-total-amount-line-color,
            var(--mid-gray)
          );
          --donation-total-line-thickness--: var(
            --ia-donation-total-amount-line-thickness,
            2px
          );
          --donation-total-vertical-spacing--: var(
            --ia-donation-total-amount-vertical-spacing,
            var(--padding-sm)
          );
          --donation-total-font-size--: var(
            --ia-donation-total-amount-font-size,
            calc(var(--donation-total-base-font-size--) * 2.6)
          );
        }

        .top-line {
          width: 100%;
          height: var(--donation-total-line-thickness--);
          background-color: var(--donation-total-line-color--);
        }

        .total-line {
          font-size: var(--donation-total-font-size--);
          font-weight: bold;
          text-align: center;
          margin-top: var(--donation-total-vertical-spacing--);
        }
      `]}};ze([l({type:Object})],ve.prototype,"donationInfo",2);ve=ze([I("ia-donation-total-amount"),k()],ve);var eo=Object.defineProperty,to=Object.getOwnPropertyDescriptor,S=(o,e,t,a)=>{for(var n=a>1?void 0:a?to(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&eo(e,t,n),n};let M=class extends ${constructor(){super(...arguments),this.donationInfo=$e,this.amountOptions=we,this.amountSelectionLayout=ue.MultiLine,this.frequencySelectionMode=ne.Button,this.recaptchaUnavailable=!1,this.creditCardVisible=!1,this.contactFormVisible=!1,this.donationInfoValid=!0,this.paypalButtonNeedsRender=!0,this.flowHandlersConfigured=!1}render(){return d`
      <ia-donation-header
        .amountOptions=${this.amountOptions}
        .amountSelectionLayout=${this.amountSelectionLayout}
        .frequencySelectionMode=${this.frequencySelectionMode}
        @donationInfoChanged=${this.donationInfoChanged}
        @editDonationError=${this.editDonationError}
      >
      </ia-donation-header>

      <ia-donation-section
        .badgeMode=${Ye.HideBadgeLeaveSpacing}
        id="total-amount-section"
      >
        <ia-donation-total-amount .donationInfo=${this.donationInfo}>
        </ia-donation-total-amount>
      </ia-donation-section>

      <ia-donation-section
        .sectionBadge=${`${this.paymentSelectorNumberingStart}`}
        headline=${s("Choose a payment method")}
      >
        <ia-donation-payment-selector
          .paymentProviders=${this.braintreeManager?.paymentProviders}
          @firstUpdated=${this.paymentSelectorFirstUpdated}
          @creditCardSelected=${this.creditCardSelected}
          @venmoSelected=${this.venmoSelected}
          @applePaySelected=${this.applePaySelected}
          @googlePaySelected=${this.googlePaySelected}
          @paypalBlockerSelected=${this.paypalBlockerSelected}
          @resetPaymentMethod=${()=>{this.selectedPaymentProvider=void 0,this.contactFormVisible=!1}}
        >
          <slot name="paypal-button" slot="paypal-button"></slot>
          <div
            class="credit-card-fields ${this.creditCardVisible?"":"hidden"}"
            slot="credit-card-fields"
          >
            <slot name="braintree-hosted-fields"></slot>
          </div>
        </ia-donation-payment-selector>
      </ia-donation-section>

      <div
        class="contact-form-section ${this.contactFormVisible?"":"hidden"}"
      >
        ${this.contactFormSectionTemplate}
      </div>
    `}async showConfirmationModalDev(o){this.paymentFlowHandlers?.showConfirmationStepModal(o)}async showUpsellModalDev(o){if(this.paymentFlowHandlers?.showUpsellModal(o),o.ctaMode===_.PayPalUpsellSlot){const e=await this.braintreeManager?.paymentProviders.paypalHandler.get(),t=new R({amount:o.oneTimeAmount,donationType:f.OneTime,coverFees:!1});e?.renderPayPalButton({selector:"#paypal-upsell-button",style:{color:"blue",label:"paypal",shape:"rect",size:"responsive",tagline:!1},donationInfo:t})}}get contactFormSectionTemplate(){const o=this.selectedPaymentProvider===C.Venmo?s("Help us stay in touch"):s("Enter contact information");return d`
      <ia-donation-section
        .sectionBadge=${`${this.paymentSelectorNumberingStart+1}`}
        headline=${o}
        id="contactFormSection"
      >
        <slot name="contact-form"></slot>
      </ia-donation-section>

      <ia-donation-section
        .sectionBadge=${`${this.paymentSelectorNumberingStart+2}`}
      >
        <slot name="recaptcha"></slot>
        ${this.recaptchaUnavailable?d`<p id="recaptcha-error" role="alert" tabindex="-1">
              ${s("We couldn't load Google reCAPTCHA, which we use to check card donations. Please allow recaptcha.net and gstatic.com, then reload the page. You can also donate with another payment method.")}
            </p>`:ie}
        <button id="donate-button" @click=${this.donateClicked}>
          ${s("Donate")}
        </button>

        <div class="secure-process-note">
          ${Te} ${s("Your payment will be securely processed")}
        </div>
      </ia-donation-section>
    `}get paymentSelectorNumberingStart(){return this.frequencySelectionMode===ne.Button?3:2}editDonationError(){this.donationInfoValid=!1}paymentSelectorFirstUpdated(){this.paymentFlowHandlers?.paypalHandler&&this.renderPayPalButtonIfNeeded()}applePaySelected(o){if(this.selectedPaymentProvider=C.ApplePay,this.contactFormVisible=!1,this.creditCardVisible=!1,!this.donationInfoValid){this.showInvalidDonationInfoAlert();return}const e=o.detail.originalEvent;this.donationInfo&&this.paymentFlowHandlers?.applePayHandler?.paymentInitiated(this.donationInfo,e),this.emitPaymentFlowStartedEvent()}googlePaySelected(){if(this.selectedPaymentProvider=C.GooglePay,this.contactFormVisible=!1,this.creditCardVisible=!1,!this.donationInfoValid){this.showInvalidDonationInfoAlert();return}this.donationInfo&&this.paymentFlowHandlers?.googlePayHandler?.paymentInitiated(this.donationInfo),this.emitPaymentFlowStartedEvent()}async creditCardSelected(){if(!this.donationInfoValid){this.showInvalidDonationInfoAlert();return}this.selectedPaymentProvider=C.CreditCard,this.contactFormVisible=!0,this.creditCardVisible=!0,this.focusCreditCardNumberField()}async venmoSelected(){if(!this.donationInfoValid){this.showInvalidDonationInfoAlert();return}this.selectedPaymentProvider=C.Venmo,this.contactFormVisible=!0,this.creditCardVisible=!1,this.focusContactForm()}paypalBlockerSelected(){this.contactFormVisible=!1,this.creditCardVisible=!1,this.showInvalidDonationInfoAlert()}async focusContactForm(){await this.updateComplete,this.contactFormSection&&this.contactForm?.focus()}async focusCreditCardNumberField(){await this.updateComplete,(await this.braintreeManager?.paymentProviders.creditCardHandler.get())?.focusField(O.Number)}async donateClicked(){if(!this.contactForm){alert(s("Please enter contact info."));return}if(!this.donationInfoValid||!this.donationInfo){this.showInvalidDonationInfoAlert();return}if(this.recaptchaUnavailable&&this.selectedPaymentProvider===C.CreditCard){this.recaptchaError?.focus();return}const o=this.contactForm.donorContactInfo;switch(this.selectedPaymentProvider){case C.CreditCard:this.handleCreditCardDonationFlow(o,this.donationInfo);break;case C.Venmo:this.handleVenmoDonationFlow(o,this.donationInfo);break}}async handleCreditCardDonationFlow(o,e){const t=this.paymentFlowHandlers?.creditCardHandler;(await this.braintreeManager?.paymentProviders.creditCardHandler.get())?.hideErrorMessage();const n=this.contactForm?.reportValidity(),i=await t?.tokenizeFields();!n||i===void 0||(this.emitPaymentFlowStartedEvent(),t?.paymentInitiated(i,e,o))}async handleVenmoDonationFlow(o,e){this.contactForm?.reportValidity()&&this.paymentFlowHandlers?.venmoHandler?.paymentInitiated(o,e)}emitPaymentFlowEvent(o,e={}){this.selectedPaymentProvider&&this.dispatchEvent(new CustomEvent(o,{detail:{paymentProvider:this.selectedPaymentProvider,...e}}))}emitPaymentFlowStartedEvent(){this.emitPaymentFlowEvent("paymentFlowStarted")}emitPaymentFlowConfirmedEvent(){this.emitPaymentFlowEvent("paymentFlowConfirmed")}emitPaymentFlowCancelledEvent(){this.emitPaymentFlowEvent("paymentFlowCancelled")}emitPaymentFlowErrorEvent(o){this.emitPaymentFlowEvent("paymentFlowError",{error:o})}showInvalidDonationInfoAlert(){alert(s("Please enter a valid donation amount."))}async renderPayPalButtonIfNeeded(){if(this.paypalButtonNeedsRender){this.paypalButtonNeedsRender=!1;try{this.donationInfo&&await this.paymentFlowHandlers?.paypalHandler?.renderPayPalButton(this.donationInfo)}catch(o){console.error("paypal unavailable",o),this.paymentSelector.hidePaypalButton();return}this.paymentSelector.showPaypalButton()}}updated(o){o.has("donationInfo")&&this.donationInfo&&(this.paymentFlowHandlers?.paypalHandler?.updateDonationInfo(this.donationInfo),this.donationFormHeader.donationInfo=this.donationInfo),(o.has("paymentFlowHandlers")||o.has("donationInfo"))&&this.donationInfo&&this.paymentFlowHandlers&&this.setupFlowHandlers(),o.has("donationInfoValid")&&(this.paymentSelector.donationInfoValid=this.donationInfoValid),o.has("selectedPaymentProvider")&&this.dispatchEvent(new CustomEvent("paymentProviderSelected",{detail:{paymentProvider:this.selectedPaymentProvider,previousPaymentProvider:o.get("selectedPaymentProvider")}}))}setupFlowHandlers(){this.flowHandlersConfigured||(this.flowHandlersConfigured=!0,this.bindFlowListenerEvents(),this.renderPayPalButtonIfNeeded(),this.donationInfo&&this.paymentFlowHandlers?.paypalHandler?.updateDonationInfo(this.donationInfo))}bindFlowListenerEvents(){const o=this.paymentFlowHandlers?.paypalHandler;o?.on("payPalPaymentStarted",()=>{this.selectedPaymentProvider=C.PayPal,this.emitPaymentFlowStartedEvent()}),o?.on("payPalPaymentConfirmed",()=>{this.selectedPaymentProvider=C.PayPal,this.emitPaymentFlowConfirmedEvent()}),o?.on("payPalPaymentCancelled",()=>{this.selectedPaymentProvider=C.PayPal,this.emitPaymentFlowCancelledEvent()}),o?.on("payPalPaymentError",(e,t)=>{this.selectedPaymentProvider=C.PayPal,this.emitPaymentFlowErrorEvent(t)}),this.paymentFlowHandlers?.googlePayHandler?.on("paymentCancelled",()=>{this.selectedPaymentProvider=C.GooglePay,this.emitPaymentFlowCancelledEvent()})}donationInfoChanged(o){const e=o.detail.donationInfo;this.donationInfo=new R({amount:e.amount,donationType:e.donationType,coverFees:e.coverFees}),this.donationInfoValid=!0,this.dispatchEvent(new CustomEvent("donationInfoChanged",{detail:{donationInfo:e}}))}static get styles(){return[H,Pe,x`
        :host {
          /*
           * The donation form was built for a 10px root font size. Sizing off
           * this base keeps it self-contained, so it looks the same whatever
           * the page's root size is. Every part of the form reads it, and the
           * two parts with their own base variable get it passed through.
           */
          --donation-form-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          --ia-donation-section-base-font-size: var(
            --donation-form-base-font-size--
          );
          --ia-donation-edit-base-font-size: var(
            --donation-form-base-font-size--
          );

          --donation-form-donate-button-font-size--: var(
            --ia-donation-form-donate-button-font-size,
            calc(var(--donation-form-base-font-size--) * 2.6)
          );
          --donation-form-donate-button-height--: var(
            --ia-donation-form-donate-button-height,
            calc(var(--donation-form-base-font-size--) * 4)
          );
          --donation-form-donate-button-color--: var(
            --ia-donation-form-donate-button-color,
            var(--ia-color-action-donate-fill--)
          );
          --donation-form-donate-button-text-color--: var(
            --ia-donation-form-donate-button-text-color,
            var(--ia-color-action-donate-text--)
          );
          /* A step darker than the fill, as ia-button's donate mode hovers. A
             color rather than a filter, so a host's hover color shows as set. */
          --donation-form-donate-button-hover-color--: var(
            --ia-donation-form-donate-button-hover-color,
            color-mix(in srgb, var(--ia-color-action-donate-fill--) 88%, black)
          );
          --donation-form-total-top-margin--: var(
            --ia-donation-form-total-amount-top-margin,
            calc(var(--donation-form-base-font-size--) * 1.5)
          );
          --donation-form-total-bottom-margin--: var(
            --ia-donation-form-total-amount-bottom-margin,
            calc(var(--donation-form-base-font-size--) * 1.2)
          );
        }

        h1 {
          margin: 0;
          padding: 0;
        }

        .hidden {
          display: none;
        }

        #recaptcha-error {
          margin: 0 0 0.75em;
          padding: 0.6em 0.8em;
          border: var(--ia-size-border-width--) solid var(--color-danger);
          border-radius: var(--ia-radius-default--);
          color: var(--color-danger);
          font-size: 0.875em;
          line-height: 1.4;
        }

        .secure-process-note {
          margin-top: 0.5em;
          font-size: 0.75em;
          text-align: center;
        }

        .secure-process-note .ia-icon {
          width: calc(var(--donation-form-base-font-size--) * 1.2);
          height: calc(var(--donation-form-base-font-size--) * 1.5);
          vertical-align: bottom;
        }

        #donate-button {
          width: 100%;
          appearance: none;
          font-size: var(--donation-form-donate-button-font-size--);
          font-weight: bold;
          text-align: center;
          color: var(--donation-form-donate-button-text-color--);
          cursor: pointer;
          border: none;
          border-radius: var(--ia-radius-default--);
          background-color: var(--donation-form-donate-button-color--);
          padding-top: var(--padding-sm);
          padding-bottom: var(--padding-sm);
          height: var(--donation-form-donate-button-height--);
        }

        #donate-button:hover {
          background-color: var(--donation-form-donate-button-hover-color--);
        }

        #total-amount-section {
          display: block;
          margin-top: var(--donation-form-total-top-margin--);
          margin-bottom: var(--donation-form-total-bottom-margin--);
        }
      `]}};S([l({type:Object})],M.prototype,"braintreeManager",2);S([l({type:Object})],M.prototype,"paymentFlowHandlers",2);S([l({type:Object})],M.prototype,"donationRequest",2);S([l({type:Object})],M.prototype,"donationInfo",2);S([l({type:Object})],M.prototype,"contactForm",2);S([l({type:Array})],M.prototype,"amountOptions",2);S([l({type:String})],M.prototype,"amountSelectionLayout",2);S([l({type:String})],M.prototype,"frequencySelectionMode",2);S([l({type:Boolean})],M.prototype,"recaptchaUnavailable",2);S([E()],M.prototype,"creditCardVisible",2);S([E()],M.prototype,"contactFormVisible",2);S([E()],M.prototype,"donationInfoValid",2);S([E()],M.prototype,"selectedPaymentProvider",2);S([c("#contactFormSection")],M.prototype,"contactFormSection",2);S([c("#recaptcha-error")],M.prototype,"recaptchaError",2);S([c("ia-donation-header")],M.prototype,"donationFormHeader",2);S([c("ia-donation-payment-selector")],M.prototype,"paymentSelector",2);M=S([I("ia-donation-form"),k()],M);var oo=Object.defineProperty,ao=Object.getOwnPropertyDescriptor,u=(o,e,t,a)=>{for(var n=a>1?void 0:a?ao(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&oo(e,t,n),n};let p=class extends ${constructor(){super(...arguments),this.analyticsCategory="DonationForm",this.amountOptions=we,this.donationInfo=$e,this.amountSelectionLayout=ue.MultiLine,this.frequencySelectionMode=ne.Button,this.donorEmail="",this.recaptchaUnavailable=!1,this.lazyLoaderService=new ot,this.recaptchaManagerSetup=!1}updated(o){o.has("referrer")&&this.referrer&&(this.braintreeManager?.setReferrer(this.referrer),this.logDonationFlowEvent("referrer",this.referrer)),o.has("loggedInUser")&&this.loggedInUser&&this.braintreeManager?.setLoggedInUser(this.loggedInUser),o.has("origin")&&this.origin&&(this.braintreeManager?.setOrigin(this.origin),this.logDonationFlowEvent("origin",this.origin)),(o.has("paymentClients")||o.has("braintreeAuthToken")||o.has("endpointManager")||o.has("environment"))&&(this.setupBraintreeManager(),this.setupRecaptchaManager()),o.has("recaptchaSiteKey")&&this.setupRecaptchaManager(),(o.has("braintreeManager")||o.has("recaptchaManager")||o.has("modalManager")||o.has("recaptchaElement"))&&this.setupPaymentFlowHandlers(),(o.has("environment")||o.has("lazyLoaderService"))&&this.environment&&(this.paymentClients===void 0||this.paymentClients===this.defaultPaymentClients)&&(this.defaultPaymentClients=new gt(this.lazyLoaderService,this.environment),this.paymentClients=this.defaultPaymentClients)}async showConfirmationStepDev(o){this.donationForm.showConfirmationModalDev(o)}async showUpsellModalDev(o){this.donationForm.showUpsellModalDev(o)}setupBraintreeManager(){this.braintreeManager===void 0&&this.braintreeAuthToken&&this.endpointManager&&this.paymentClients&&this.environment&&(this.braintreeManager=new mt({paymentClients:this.paymentClients,endpointManager:this.endpointManager,authorizationToken:this.braintreeAuthToken,venmoProfileId:this.venmoProfileId,googlePayMerchantId:this.googlePayMerchantId,hostedFieldConfig:this.hostedFieldConfig,hostingEnvironment:this.environment,referrer:this.referrer,loggedInUser:this.loggedInUser,origin:this.origin}),this.braintreeManager.on("paymentProvidersHostedFieldsRetry",o=>{this.dispatchEvent(new CustomEvent("paymentProvidersHostedFieldsRetry",{detail:{retryNumber:o}}))}),this.braintreeManager.on("paymentProvidersHostedFieldsFailed",o=>{this.dispatchEvent(new CustomEvent("paymentProvidersHostedFieldsFailed",{detail:{error:o}}))}))}async setupRecaptchaManager(){if(!(!this.recaptchaSiteKey||!this.paymentClients||this.recaptchaManagerSetup)){this.recaptchaManagerSetup=!0;try{const o=await this.paymentClients.recaptchaLibrary.get();this.recaptchaManager=new At({grecaptchaLibrary:o,siteKey:this.recaptchaSiteKey})}catch(o){console.error("recaptcha unavailable",o),this.recaptchaUnavailable=!0,this.recaptchaManager=new zt}}}firstUpdated(){this.configureFromQueryParams(),this.trackViewedEvent()}configureFromQueryParams(){const o=new URLSearchParams(window.location.search);let e=this.amountOptions;const t=o.get("dollarAmounts");t&&(e=t.slice(1,-1).split(",").map(D=>parseFloat(D)).filter(D=>!isNaN(D)));let a=this.donationInfo.coverFees;const n=o.get("coverFees");n&&(a=n==="true");let i=this.donationInfo.donationType;o.get("contrib_type")==="monthly"&&(i=f.Monthly);let h=this.donationInfo.amount;const m=o.get("amt");if(m){const y=Fe(m.replace(/usd|\$/gi,"").trim());y>0&&(h=y)}const P=o.get("amountLayout");if(P){const y=P;Object.values(ue).includes(y)&&(this.amountSelectionLayout=y)}const b=o.get("frequencyMode");if(b){const y=b;Object.values(ne).includes(y)&&(this.frequencySelectionMode=y)}this.amountOptions=e,this.donationInfo=new R({donationType:i,amount:h,coverFees:a})}setupPaymentFlowHandlers(){this.paymentFlowHandlers||!this.braintreeManager||!this.recaptchaManager||!this.modalManager||!this.recaptchaElement||(this.paymentFlowHandlers=new Tt({braintreeManager:this.braintreeManager,modalManager:this.modalManager,recaptchaManager:this.recaptchaManager,analytics:{logEvent:this.logEvent.bind(this),logDonationFlowEvent:this.logDonationFlowEvent.bind(this)}}),this.donationForm.braintreeManager=this.braintreeManager,this.donationForm.paymentFlowHandlers=this.paymentFlowHandlers,this.braintreeManager.startup(),this.paymentFlowHandlers.startup(),this.recaptchaManager.setup(this.recaptchaElement,1,"light","image"))}get hostedFieldConfig(){const o={input:{"font-size":"16px","font-family":'"Helvetica Neue", Helvetica, Arial, sans-serif',"font-weight":"700",color:"#333"},":focus":{color:"#333"},".valid":{color:"#333"},".invalid":{color:"#333"}},e={number:{selector:"#braintree-creditcard"},cvv:{selector:"#braintree-cvv"},expirationDate:{selector:"#braintree-expiration"}},t=this.creditCardFieldsElement.hostedFieldContainer;return new ft({hostedFieldStyle:o,hostedFieldFieldOptions:e,hostedFieldContainer:t})}render(){return d`
      <div class="ia-donation-form-controller-container">
        <ia-donation-form
          .braintreeManager=${this.braintreeManager}
          .contactForm=${this.contactForm}
          .amountOptions=${this.amountOptions}
          .donationInfo=${this.donationInfo}
          .amountSelectionLayout=${this.amountSelectionLayout}
          .frequencySelectionMode=${this.frequencySelectionMode}
          .recaptchaUnavailable=${this.recaptchaUnavailable}
          @donationInfoChanged=${this.donationInfoChanged}
          @paymentProviderSelected=${this.paymentProviderSelected}
          @paymentFlowStarted=${this.paymentFlowStarted}
          @paymentFlowConfirmed=${this.paymentFlowConfirmed}
          @paymentFlowCancelled=${this.paymentFlowCancelled}
          @paymentFlowError=${this.paymentFlowError}
        >
          <!--
            Braintree's hosted fields, the PayPal button and recaptcha can't
            live in a shadow root, so they render here in the light DOM and
            are slotted into the form. See
            https://github.com/braintree/braintree-web-drop-in/issues/614
            and https://github.com/paypal/paypal-checkout-components/issues/353
          -->
          <div slot="braintree-hosted-fields">
            <ia-donation-credit-card-fields></ia-donation-credit-card-fields>
          </div>

          <!-- Autofill doesn't reach into shadow DOM, so the contact form is light DOM too -->
          <div slot="contact-form">
            <ia-donation-contact-form
              .donorEmail=${this.donorEmail}
            ></ia-donation-contact-form>
          </div>

          <div slot="paypal-button">
            <div id="paypal-button"></div>
          </div>

          <slot name="recaptcha" slot="recaptcha"></slot>
        </ia-donation-form>
      </div>

      ${this.getStyles}
    `}createRenderRoot(){return this}donationInfoChanged(o){this.logEvent("DonationInfoChanged"),this.donationInfo=o.detail.donationInfo}trackViewedEvent(){this.logEvent("Viewed")}paymentProviderSelected(o){const e=o.detail.paymentProvider,t=o.detail.previousPaymentProvider,a=this.removeSpaces(e??"unset");let n=`ProviderFirstSelected-${a}`,i;t!==void 0&&(n=`ProviderChangedTo-${a}`,i=`ProviderChangedFrom-${this.removeSpaces(t)}`),this.logEvent(n,i)}paymentFlowConfirmed(o){this.logEvent("PaymentFlowConfirmed",this.removeSpaces(o.detail.paymentProvider))}paymentFlowStarted(o){this.logEvent("PaymentFlowStarted",this.removeSpaces(o.detail.paymentProvider))}paymentFlowCancelled(o){this.logEvent("PaymentFlowCancelled",this.removeSpaces(o.detail.paymentProvider))}paymentFlowError(o){const e=this.removeSpaces(o.detail.paymentProvider);this.logEvent("PaymentFlowError",`${e}-${o.detail.error}`)}removeSpaces(o){return o.replace(/\s+/g,"")}logEvent(o,e){const t={action:o,label:e,category:this.analyticsCategory};this.analyticsHandler?.sendEvent(t)}logDonationFlowEvent(o,e){const t={action:o,label:e,category:"DonationFlow"};this.analyticsHandler?.sendEventNoSampling(t)}get getStyles(){return d`
      <style>
        .ia-donation-form-controller-container {
          --donation-form-controller-base-font-size--: var(
            --ia-donation-form-base-font-size,
            10px
          );
          color: var(
            --ia-donation-form-text-color,
            var(--ia-color-text-primary, #2c2c2c)
          );
          background-color: var(
            --ia-donation-form-background-color,
            transparent
          );

          --ia-donation-section-background-color: var(
            --ia-donation-form-background-color,
            transparent
          );
          --ia-donation-edit-background-color: var(
            --ia-donation-form-background-color,
            transparent
          );

          --ia-donation-section-badge-background-color: var(
            --ia-donation-form-badge-background-color,
            var(--ia-color-surface-chrome-secondary, #333333)
          );
          --ia-donation-edit-badge-background-color: var(
            --ia-donation-form-badge-background-color,
            var(--ia-color-surface-chrome-secondary, #333333)
          );

          --ia-donation-section-badge-font-color: var(
            --ia-donation-form-badge-text-color,
            var(--ia-color-text-inverse, #ffffff)
          );
          --ia-donation-edit-badge-font-color: var(
            --ia-donation-form-badge-text-color,
            var(--ia-color-text-inverse, #ffffff)
          );

          --ia-donation-edit-button-font-color: var(
            --ia-donation-form-payment-option-text-color
          );
          --ia-donation-edit-button-color: var(
            --ia-donation-form-payment-option-background-color
          );
          --ia-donation-edit-button-selected-color: var(
            --ia-donation-form-selected-option-background-color
          );
          --ia-donation-edit-button-selected-font-color: var(
            --ia-donation-form-selected-option-text-color
          );
        }

        .ia-donation-form-controller-container ia-donation-form:focus {
          outline: none;
        }

        /* The real PayPal button, kept but nearly invisible under the local one */
        .ia-donation-form-controller-container #paypal-button {
          opacity: 0.001;
          width: calc(var(--donation-form-controller-base-font-size--) * 5);
          height: calc(var(--donation-form-controller-base-font-size--) * 3);
          overflow: hidden;
        }

        .ia-donation-form-controller-container
          div[slot='braintree-hosted-fields'] {
          background-color: var(--ia-color-surface-raised, #ffffff);
        }
      </style>
    `}};u([l({type:String})],p.prototype,"environment",2);u([l({type:String})],p.prototype,"braintreeAuthToken",2);u([l({type:String})],p.prototype,"recaptchaSiteKey",2);u([l({type:String})],p.prototype,"venmoProfileId",2);u([l({type:String})],p.prototype,"googlePayMerchantId",2);u([l({type:String})],p.prototype,"analyticsCategory",2);u([l({type:Array})],p.prototype,"amountOptions",2);u([l({type:Object})],p.prototype,"donationInfo",2);u([l({type:String})],p.prototype,"amountSelectionLayout",2);u([l({type:String})],p.prototype,"frequencySelectionMode",2);u([l({type:String})],p.prototype,"referrer",2);u([l({type:String})],p.prototype,"loggedInUser",2);u([l({type:String})],p.prototype,"origin",2);u([l({type:String})],p.prototype,"donorEmail",2);u([l({type:Object})],p.prototype,"endpointManager",2);u([l({type:Object})],p.prototype,"analyticsHandler",2);u([l({type:Object})],p.prototype,"modalManager",2);u([E()],p.prototype,"recaptchaUnavailable",2);u([l({type:Object})],p.prototype,"recaptchaElement",2);u([l({type:Object})],p.prototype,"braintreeManager",2);u([l({type:Object})],p.prototype,"recaptchaManager",2);u([l({type:Object})],p.prototype,"paymentFlowHandlers",2);u([l({type:Object})],p.prototype,"paymentClients",2);u([l({type:Object})],p.prototype,"lazyLoaderService",2);u([c("ia-donation-form")],p.prototype,"donationForm",2);u([c("ia-donation-credit-card-fields")],p.prototype,"creditCardFieldsElement",2);u([c("ia-donation-contact-form")],p.prototype,"contactForm",2);p=u([I("ia-donation-form-controller")],p);var no=Object.defineProperty,io=Object.getOwnPropertyDescriptor,j=(o,e,t,a)=>{for(var n=a>1?void 0:a?io(e,t):e,i=o.length-1,r;i>=0;i--)(r=o[i])&&(n=(a?r(e,t,n):r(n))||n);return a&&n&&no(e,t,n),n};const ye={braintreeAuthToken:"sandbox_x634jsj7_7zybks4ybp63pbmd",recaptchaSiteKey:"6LeTUvYUAAAAAPTvW98MaXyS8c6vxk4-9n8DI1ve",venmoProfileId:"1953896702662410263"};class ro{constructor(e){this.onSuccess=e}async submitData(e){const t=await fetch("https://ia-petabox.archive.org/services/donations/braintree-charge.php?debug=true",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)});return new Ee(await t.json())}donationSuccessful(e){const{successResponse:t,upsellSuccessResponse:a}=e;let n=`${t.paymentProvider} ${t.donationType} $${t.amount}, transaction ${t.transaction_id}`;a&&(n+=` + monthly upsell $${a.amount}`),this.onSuccess(n)}}class so{constructor(e){this.onEvent=e}sendPing(e){this.onEvent(`ping ${JSON.stringify(e)}`)}sendEvent(e){this.onEvent(`${e.category} / ${e.action} / ${e.label??""}`)}sendEventNoSampling(e){this.onEvent(`${e.category} / ${e.action} / ${e.label??""} (unsampled)`)}}const lo=[{label:"Base font size",cssVariable:"--ia-donation-form-base-font-size",defaultValue:10,inputType:"range",min:8,max:16,step:1,unit:"px"},{section:"Color",label:"Text",cssVariable:"--ia-donation-form-text-color",defaultValue:"#2c2c2c",inputType:"color"},{section:"Color",label:"Step badge",cssVariable:"--ia-donation-form-badge-background-color",defaultValue:"#333333",inputType:"color"},{section:"Color",label:"Selected option",cssVariable:"--ia-donation-form-selected-option-background-color",defaultValue:"#f9bf3b",inputType:"color"},{section:"Color",label:"Donate button",cssVariable:"--ia-donation-form-donate-button-color",defaultValue:"#20705a",inputType:"color"},{section:"Font",label:"Label font size",cssVariable:"--ia-donation-field-label-font-size",defaultValue:14,inputType:"range",min:10,max:24,step:1,unit:"px"},{section:"Font",label:"Label color",cssVariable:"--ia-donation-field-label-color",defaultValue:"#2c2c2c",inputType:"color"},{section:"Font",label:"Field font size",cssVariable:"--ia-donation-contact-field-font-size",defaultValue:14,inputType:"range",min:10,max:24,step:1,unit:"px"},{section:"Font",label:"Field color",cssVariable:"--ia-donation-form-input-font-color",defaultValue:"#2c2c2c",inputType:"color"},{section:"Color",label:"Background",cssVariable:"--ia-donation-form-background-color",defaultValue:"transparent",inputType:"text",presets:[{label:"Mint",value:"#d1faed",note:"donate page"}],presetsInline:!0}],co=[{label:"Frequency choice",propertyName:"frequencySelectionMode",defaultValue:"button",inputType:"radio",radioOptions:["button","checkbox"]},{label:"Amount layout",propertyName:"amountSelectionLayout",defaultValue:"multi-line",inputType:"radio",radioOptions:["multi-line","single-line"]},{label:"Donor email",propertyName:"donorEmail",defaultValue:""},{label:"Referrer",propertyName:"referrer",defaultValue:"elements-demo"}];let B=class extends ${constructor(){super(...arguments),this.sandboxConnected=!1,this.lastAnalyticsEvent="",this.lastSuccess="",this.endpointManager=new ro(o=>{this.lastSuccess=o}),this.analyticsHandler=new so(o=>{this.lastAnalyticsEvent=o})}createRenderRoot(){return this}firstUpdated(){this.controller.modalManager=this.modalManager,this.controller.recaptchaElement=this.recaptchaElement,this.controller.analyticsHandler=this.analyticsHandler}render(){const o=this.sandboxConnected;return d`
      <style>
        ia-donation-form-controller-story ia-donation-form-controller {
          display: block;
          max-width: 34rem;
        }

        ia-donation-form-controller-story #recaptcha {
          position: absolute;
          z-index: 10;
        }

        /* The modal manager covers the page whenever it is in the DOM, so
           only show it while a modal is open */
        ia-donation-form-controller-story modal-manager {
          display: none;
          --modalBottomMargin: 10px;
          --modalWidth: 320px;
        }

        ia-donation-form-controller-story modal-manager[mode='open'] {
          display: block;
        }

        ia-donation-form-controller-story .dev-tools h4 {
          margin: 0 0 0.25rem;
        }

        ia-donation-form-controller-story .dev-tools .row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        ia-donation-form-controller-story .dev-tools dl {
          margin: 0;
          display: grid;
          grid-template-columns: max-content 1fr;
          gap: 0.25rem 1rem;
        }

        ia-donation-form-controller-story .dev-tools dt {
          font-family: monospace;
        }

        ia-donation-form-controller-story .dev-tools dd {
          margin: 0;
          word-break: break-word;
        }

        ia-donation-form-controller-story .note {
          margin: 0.75rem 0 0;
          font-size: 0.85em;
          opacity: 0.8;
        }
      </style>

      <story-template
        elementTag="ia-donation-form-controller"
        elementClassName="IADonationFormController"
        importPath="ia-donation-form/ia-donation-form-controller"
        .defaultUsageProps=${'environment="dev"\n  braintreeAuthToken="${braintreeToken}"\n  recaptchaSiteKey="${recaptchaSiteKey}"\n  .endpointManager=${endpointManager}\n  .modalManager=${modalManager}\n  .recaptchaElement=${recaptchaElement}'}
        .styleInputData=${{settings:lo,revertable:!0}}
        .propInputData=${{settings:co}}
      >
        <ia-donation-form-controller
          slot="demo"
          referrer="elements-demo"
          .environment=${o?K.Development:void 0}
          .braintreeAuthToken=${o?ye.braintreeAuthToken:void 0}
          .recaptchaSiteKey=${o?ye.recaptchaSiteKey:void 0}
          .venmoProfileId=${o?ye.venmoProfileId:void 0}
          .endpointManager=${this.endpointManager}
        ></ia-donation-form-controller>

        <div slot="settings" class="dev-tools">
          <h4>Braintree sandbox</h4>
          ${o?d`
                <p class="note">
                  Connected. Nothing is charged. Test card
                  <code>4111 1111 1111 1111</code>, any future expiry, any CVV.
                </p>
                <h4>Modals</h4>
                <div class="row">
                  <button type="button" @click=${this.showUpsell}>
                    Upsell
                  </button>
                  <button type="button" @click=${this.showPayPalUpsell}>
                    PayPal upsell
                  </button>
                  <button
                    type="button"
                    @click=${()=>this.showConfirmation(f.OneTime)}
                  >
                    Confirm one-time
                  </button>
                  <button
                    type="button"
                    @click=${()=>this.showConfirmation(f.Upsell)}
                  >
                    Confirm upsell
                  </button>
                </div>
              `:d`
                <div class="row">
                  <button
                    type="button"
                    id="connect-sandbox"
                    @click=${()=>{this.sandboxConnected=!0}}
                  >
                    Connect to the sandbox
                  </button>
                </div>
                <p class="note">
                  Loads the Braintree, PayPal, Google Pay and reCAPTCHA scripts
                  and turns on the payment buttons.
                </p>
              `}
          <h4>Events</h4>
          <dl>
            <dt>analytics</dt>
            <dd>${this.lastAnalyticsEvent||d`<i>none yet</i>`}</dd>
            <dt>donationSuccessful</dt>
            <dd>${this.lastSuccess||d`<i>none yet</i>`}</dd>
          </dl>
        </div>
      </story-template>

      <div id="recaptcha"></div>

      <modal-manager>
        <!-- The PayPal button can't live in a shadow root, so it's slotted from here -->
        <div slot="paypal-upsell-button">
          <div id="paypal-upsell-button"></div>
        </div>
      </modal-manager>
    `}showUpsell(){this.controller.showUpsellModalDev({oneTimeAmount:this.controller.donationInfo.amount,ctaMode:_.YesButton,yesSelected:o=>{this.lastSuccess=`upsell yes: $${o}`,this.modalManager.closeModal()},noSelected:()=>this.modalManager.closeModal()})}showPayPalUpsell(){this.controller.showUpsellModalDev({oneTimeAmount:this.controller.donationInfo.amount,ctaMode:_.PayPalUpsellSlot,noSelected:()=>this.modalManager.closeModal()})}showConfirmation(o){this.controller.showConfirmationStepDev({donationType:o,amount:o===f.Upsell?8:33,currencyType:"USD",cancelDonationCB:()=>{this.lastSuccess="confirmation cancelled",this.modalManager.closeModal()},confirmDonationCB:()=>{this.lastSuccess="confirmation confirmed",this.modalManager.closeModal()}})}};j([E()],B.prototype,"sandboxConnected",2);j([E()],B.prototype,"lastAnalyticsEvent",2);j([E()],B.prototype,"lastSuccess",2);j([c("ia-donation-form-controller")],B.prototype,"controller",2);j([c("modal-manager")],B.prototype,"modalManager",2);j([c("#recaptcha")],B.prototype,"recaptchaElement",2);B=j([I("ia-donation-form-controller-story")],B);export{B as IADonationFormControllerStory};
