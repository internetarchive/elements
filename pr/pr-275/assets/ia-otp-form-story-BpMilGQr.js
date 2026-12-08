import{n as c,e as f,c as m,i as h,A as y,m as p,b as d,a as g}from"./index-Ci7zaxd2.js";import{l as v}from"./localized-decorator-Db2PBxLE.js";import{t as b}from"./theme-styles-W8rrfIlE.js";import"./ia-status-indicator-C_9VzH01.js";import"./ia-otp-input-BmgcWoMG.js";import"./ia-button-0vGgqtxz.js";import"./story-template-CiuODPWE.js";import"./mediatype-web-DdRfFA4i.js";import"./syntax-highlighter-D6ToTcQO.js";var w=Object.defineProperty,S=Object.getOwnPropertyDescriptor,r=(t,o,l,s)=>{for(var e=s>1?void 0:s?S(o,l):o,a=t.length-1,n;a>=0;a--)(n=t[a])&&(e=(s?n(o,l,e):n(e))||e);return s&&e&&w(o,l,e),e};const T={NewCodeRequested:"newCodeRequested"};let i=class extends h{constructor(){super(...arguments),this.validationStatus="ready",this.newCodeSending=!1,this.numPasscodeChars=6,this.numericOnly=!0}render(){return d`
      <div class="input-section">
        <ia-otp-input
          .numChars=${this.numPasscodeChars}
          ?numericOnly=${this.numericOnly}
          ?disabled=${this.validationStatus==="loading"||this.validationStatus==="success"}
        ></ia-otp-input>
        <ia-status-indicator
          part="status-indicator"
          .mode=${this.validationStatus}
        ></ia-status-indicator>
      </div>
      ${this.validationStatus==="error"?d`<p class="error-msg">
            ${p("The code entered is invalid or expired")}
          </p>`:y}
      ${this.resendCodeButtonTemplate}
    `}willUpdate(t){t.has("validationStatus")&&this.OTPInput&&this.validationStatus==="error"&&(this.OTPInput.prefillValue=""),t.has("newCodeSending")&&this.newCodeSending&&this.OTPInput&&(this.OTPInput.prefillValue="")}get resendCodeButtonTemplate(){return this.newCodeSending?d`<span part="new-code-message" class="new-code-msg"
          >${p("Emailing...")}</span
        >`:d`
          <ia-button
            mode="link"
            class="new-code-btn"
            part="new-code-button"
            .disabled=${this.validationStatus==="loading"||this.validationStatus==="success"}
            @click=${this.handleNewCodeRequested}
          >
            ${p("Email me another code")}
          </ia-button>
        `}async handleNewCodeRequested(){this.dispatchEvent(new CustomEvent(T.NewCodeRequested,{bubbles:!0,composed:!0})),this.OTPInput.prefillValue=""}static get styles(){return[b,g`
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
      `]}};r([c({type:String})],i.prototype,"validationStatus",2);r([c({type:Boolean})],i.prototype,"newCodeSending",2);r([c({type:Number})],i.prototype,"numPasscodeChars",2);r([c({type:Boolean})],i.prototype,"numericOnly",2);r([f("ia-otp-input")],i.prototype,"OTPInput",2);i=r([m("ia-otp-form"),v()],i);var C=Object.getOwnPropertyDescriptor,O=(t,o,l,s)=>{for(var e=s>1?void 0:s?C(o,l):o,a=t.length-1,n;a>=0;a--)(n=t[a])&&(e=n(e)||e);return e};const P=[{label:"Text color",cssVariable:"--ia-theme-primary-text-color",defaultValue:"#2c2c2c",inputType:"color"},{label:"Input font size",cssVariable:"--ia-theme-font-size-lg",defaultValue:"2.25rem",inputType:"text"},{label:"Link and error font size",cssVariable:"--ia-theme-font-size-standard",defaultValue:"0.875rem",inputType:"text"},{label:"Link font color",cssVariable:"--ia-theme-link-color",defaultValue:"#4b64ff",inputType:"color"},{label:"Error message/indicator color",cssVariable:"--ia-theme-color-danger",defaultValue:"#e51c23",inputType:"color"},{label:"Success indicator color",cssVariable:"--ia-theme-color-success",defaultValue:"#31a481",inputType:"color"}],$=[{label:"Validation Status",propertyName:"validationStatus",inputType:"radio",radioOptions:["ready","loading","success","error"]},{label:"New code sending in progress",propertyName:"newCodeSending",inputType:"radio"},{label:"Numeric only",propertyName:"numericOnly",inputType:"radio"},{label:"Number of passcode characters",propertyName:"numPasscodeChars",inputType:"number"}];let u=class extends h{render(){return d`
      <story-template
        elementTag="ia-otp-form"
        elementClassName="IAOTPForm"
        .defaultUsageProps=${"@codeSubmitted=${(e: CustomEvent) => {setTimeout(() => alert('Code submitted: ' + e.detail), 250);}} \n  @newCodeRequested=${() => alert('New code requested')}"}
        .styleInputData=${{settings:P}}
        .propInputData=${{settings:$}}
      >
        <ia-otp-form
          slot="demo"
          @codeSubmitted=${t=>{setTimeout(()=>alert("Code submitted: "+t.detail),250)}}
          @newCodeRequested=${()=>alert("New code requested")}
        ></ia-otp-form>
        <div slot="usage-notes">
          For a typical One Time Passcode (OTP) use case, the component can be
          used like so:
          <ul>
            <li>
              The parent component sends the user a code, then displays the
              <code>ia-otp-form</code> component for code entry
            </li>
            <li>
              Once the user finishes entering a code, the component emits a
              <code>codeSubmitted</code> event with the code stored in the event
              <code>detail</code>
            </li>
            <li>
              The parent component sends that code to be verified and sets the
              <code>validationStatus</code> to <code>loading</code>
            </li>
            <li>
              Depending on the result, the parent then sets the
              <code>validationStatus</code> to <code>success</code> or
              <code>error</code> to display a success or error state
            </li>
            <li>
              If the user requests a new code from within the component, it will
              emit a <code>newCodeRequested</code> event and clear the inputs,
              and the parent can set the <code>newCodeSending</code> property to
              <code>true</code> while the code is being sent, then back to
              <code>false</code> when it is ready for entry
            </li>
          </ul>
        </div>
      </story-template>
    `}};u=O([m("ia-otp-form-story")],u);export{u as IAOTPFormStory};
