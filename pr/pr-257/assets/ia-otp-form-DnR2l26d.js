import{i as u,A as m,m as p,b as o,t as h,a as v,n as r,e as f,c as g}from"./index-Bzbl-KLa.js";import{l as w}from"./localized-decorator-c2u1RJqR.js";import"./ia-status-indicator-Cgw6cHom.js";import"./ia-otp-input-S9W2Rj9D.js";import"./ia-button-ClTwNtT6.js";import"./site-CvOA4jER.js";import"./mediatype-web-BkzAMXa8.js";import"./query-all-_BYUkVs4.js";import"./if-defined-CrqG4BTM.js";var y=Object.defineProperty,C=Object.getOwnPropertyDescriptor,i=(s,n,l,a)=>{for(var t=a>1?void 0:a?C(n,l):n,d=s.length-1,c;d>=0;d--)(c=s[d])&&(t=(a?c(n,l,t):c(t))||t);return a&&t&&y(n,l,t),t};const S={NewCodeRequested:"newCodeRequested"};let e=class extends u{constructor(){super(...arguments),this.validationStatus="ready",this.newCodeSending=!1,this.numPasscodeChars=6,this.numericOnly=!0}render(){return o`
      <div class="input-section">
        <ia-otp-input
          .numChars=${this.numPasscodeChars}
          .numericOnly=${this.numericOnly}
          ?disabled=${this.validationStatus==="loading"||this.validationStatus==="success"}
        ></ia-otp-input>
        <ia-status-indicator
          part="status-indicator"
          .mode=${this.validationStatus}
        ></ia-status-indicator>
      </div>
      ${this.validationStatus==="error"?o`<p class="error-msg">
            ${p("The code entered is invalid or expired")}
          </p>`:m}
      ${this.resendCodeButtonTemplate}
    `}willUpdate(s){s.has("validationStatus")&&this.OTPInput&&this.validationStatus==="error"&&(this.OTPInput.prefillValue=""),s.has("newCodeSending")&&this.newCodeSending&&this.OTPInput&&(this.OTPInput.prefillValue="")}get resendCodeButtonTemplate(){return this.newCodeSending?o`<span part="new-code-message" class="new-code-msg"
          >${p("Emailing...")}</span
        >`:o`
          <ia-button
            mode="link"
            class="new-code-btn"
            part="new-code-button"
            .disabled=${this.validationStatus==="loading"||this.validationStatus==="success"}
            @click=${this.handleNewCodeRequested}
          >
            ${p("Email me another code")}
          </ia-button>
        `}async handleNewCodeRequested(){this.dispatchEvent(new CustomEvent(S.NewCodeRequested,{bubbles:!0,composed:!0})),this.OTPInput.prefillValue=""}static get styles(){return[h,v`
        :host {
          --font-size-standard--: var(--font-size-standard);
          --font-size-lg--: var(--font-size-lg);
          --color-success--: var(--color-success);
          --color-danger--: var(--color-danger);
          --link-color--: var(--link-color);

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        /* No wider than the form, so the boxes shrink on a narrow screen. */
        .input-section {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: var(--ia-space-1--);
          max-width: 100%;
        }

        ia-otp-input {
          min-width: 0;
        }

        /* Only the boxes give up width in a narrow form. */
        ia-status-indicator {
          --icon-width: calc(var(--font-size-lg--) * 1.33);
          flex-shrink: 0;
        }

        .error-msg {
          margin-top: var(--ia-space-2--);
          font-size: var(--font-size-standard--);
          color: var(--color-danger--);
          margin-bottom: calc(-1 * var(--ia-space-2--));
        }

        .new-code-msg {
          margin-top: var(--ia-space-2--);
          font-size: var(--font-size-standard--);
          color: var(--link-color--);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
      `]}};i([r({type:String})],e.prototype,"validationStatus",2);i([r({type:Boolean})],e.prototype,"newCodeSending",2);i([r({type:Number})],e.prototype,"numPasscodeChars",2);i([r({type:Boolean})],e.prototype,"numericOnly",2);i([f("ia-otp-input")],e.prototype,"OTPInput",2);e=i([g("ia-otp-form"),w()],e);export{e as IAOTPForm};
