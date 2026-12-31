import{i as p,A as m,m as u,b as a,t as h,c as f,n as r,e as v,d as g}from"./index-Drxmr9rQ.js";import{l as y}from"./localized-decorator-b2gIRFN2.js";import"./ia-status-indicator-aRvdVCQu.js";import"./ia-otp-input-28vzfHjf.js";import"./ia-button-CYCAHPVi.js";import"./mediatype-web-CBbLy1Fp.js";import"./query-all-DsDHnQQu.js";var w=Object.defineProperty,C=Object.getOwnPropertyDescriptor,s=(i,n,l,o)=>{for(var t=o>1?void 0:o?C(n,l):n,d=i.length-1,c;d>=0;d--)(c=i[d])&&(t=(o?c(n,l,t):c(t))||t);return o&&t&&w(n,l,t),t};const S={NewCodeRequested:"newCodeRequested"};let e=class extends p{constructor(){super(...arguments),this.validationStatus="ready",this.newCodeSending=!1,this.numPasscodeChars=6,this.numericOnly=!0}render(){return a`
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
            ${u("The code entered is invalid or expired")}
          </p>`:m}
      ${this.resendCodeButtonTemplate}
    `}willUpdate(i){i.has("validationStatus")&&this.OTPInput&&this.validationStatus==="error"&&(this.OTPInput.prefillValue=""),i.has("newCodeSending")&&this.newCodeSending&&this.OTPInput&&(this.OTPInput.prefillValue="")}get resendCodeButtonTemplate(){return this.newCodeSending?a`<span part="new-code-message" class="new-code-msg"
          >${u("Emailing...")}</span
        >`:a`
          <ia-button
            mode="link"
            class="new-code-btn"
            part="new-code-button"
            .disabled=${this.validationStatus==="loading"||this.validationStatus==="success"}
            @click=${this.handleNewCodeRequested}
          >
            ${u("Email me another code")}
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
      `]}};s([r({type:String})],e.prototype,"validationStatus",2);s([r({type:Boolean})],e.prototype,"newCodeSending",2);s([r({type:Number})],e.prototype,"numPasscodeChars",2);s([r({type:Boolean})],e.prototype,"numericOnly",2);s([v("ia-otp-input")],e.prototype,"OTPInput",2);e=s([g("ia-otp-form"),y()],e);export{e as IAOTPForm};
