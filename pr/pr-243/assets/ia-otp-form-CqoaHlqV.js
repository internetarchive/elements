import{i as u,A as m,m as p,b as a,t as h,a as f,n as r,e as v,c as g}from"./index-DpfjwzTc.js";import{l as y}from"./localized-decorator-CeaCt6Ao.js";import"./ia-status-indicator-B15lBL_f.js";import"./ia-otp-input-slZGzpwn.js";import"./ia-button-DtdvRcRs.js";import"./tokens-BOiRzzK8.js";import"./mediatype-web-DFQOPzqZ.js";import"./query-all-DwgkhRlc.js";var w=Object.defineProperty,C=Object.getOwnPropertyDescriptor,i=(s,n,l,o)=>{for(var t=o>1?void 0:o?C(n,l):n,d=s.length-1,c;d>=0;d--)(c=s[d])&&(t=(o?c(n,l,t):c(t))||t);return o&&t&&w(n,l,t),t};const S={NewCodeRequested:"newCodeRequested"};let e=class extends u{constructor(){super(...arguments),this.validationStatus="ready",this.newCodeSending=!1,this.numPasscodeChars=6,this.numericOnly=!0}render(){return a`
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
      ${this.validationStatus==="error"?a`<p class="error-msg">
            ${p("The code entered is invalid or expired")}
          </p>`:m}
      ${this.resendCodeButtonTemplate}
    `}willUpdate(s){s.has("validationStatus")&&this.OTPInput&&this.validationStatus==="error"&&(this.OTPInput.prefillValue=""),s.has("newCodeSending")&&this.newCodeSending&&this.OTPInput&&(this.OTPInput.prefillValue="")}get resendCodeButtonTemplate(){return this.newCodeSending?a`<span part="new-code-message" class="new-code-msg"
          >${p("Emailing...")}</span
        >`:a`
          <ia-button
            mode="link"
            class="new-code-btn"
            part="new-code-button"
            .disabled=${this.validationStatus==="loading"||this.validationStatus==="success"}
            @click=${this.handleNewCodeRequested}
          >
            ${p("Email me another code")}
          </ia-button>
        `}async handleNewCodeRequested(){this.dispatchEvent(new CustomEvent(S.NewCodeRequested,{bubbles:!0,composed:!0})),this.OTPInput.prefillValue=""}static get styles(){return[h,f`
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

        .input-section {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }

        ia-status-indicator {
          --icon-width: calc(var(--font-size-lg--) * 1.33);
        }

        .error-msg {
          margin-top: 10px;
          font-size: var(--font-size-standard--);
          color: var(--color-danger--);
          margin-bottom: -10px;
        }

        .new-code-msg {
          margin-top: 10px;
          font-size: var(--font-size-standard--);
          color: var(--link-color--);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
      `]}};i([r({type:String})],e.prototype,"validationStatus",2);i([r({type:Boolean})],e.prototype,"newCodeSending",2);i([r({type:Number})],e.prototype,"numPasscodeChars",2);i([r({type:Boolean})],e.prototype,"numericOnly",2);i([v("ia-otp-input")],e.prototype,"OTPInput",2);e=i([g("ia-otp-form"),y()],e);export{e as IAOTPForm};
