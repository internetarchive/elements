import{i as l,b as d,c}from"./index-DNduiF-n.js";import"./ia-otp-form-BUHiUbO1.js";import"./story-template-BXxR5GZ0.js";import"./site-CvOA4jER.js";import"./localized-decorator-CM96TQ1O.js";import"./ia-status-indicator-5NFExYji.js";import"./mediatype-web-DDOswMJI.js";import"./ia-otp-input-ClaG8S7q.js";import"./query-all-b2NCiuCp.js";import"./ia-button-DdXEkr1X.js";import"./if-defined-A8sZEij6.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-Cxw1OGQp.js";var p=Object.getOwnPropertyDescriptor,u=(e,a,n,r)=>{for(var t=r>1?void 0:r?p(a,n):a,o=e.length-1,s;o>=0;o--)(s=e[o])&&(t=s(t)||t);return t};const m=[{label:"Text color",cssVariable:"--ia-color-text-primary",defaultValue:"#2c2c2c",inputType:"color"},{label:"Input font size",cssVariable:"--ia-theme-font-size-lg",defaultValue:"3.6rem",inputType:"text"},{label:"Link and error font size",cssVariable:"--ia-theme-font-size-standard",defaultValue:"1.4rem",inputType:"text"},{label:"Link font color",cssVariable:"--ia-color-text-link",defaultValue:"#3a4fd6",inputType:"color"},{label:"Error message/indicator color",cssVariable:"--ia-color-status-danger",defaultValue:"#b8161c",inputType:"color"},{label:"Success indicator color",cssVariable:"--ia-color-status-success",defaultValue:"#20705a",inputType:"color"}],f=[{label:"Validation Status",propertyName:"validationStatus",defaultValue:"ready",inputType:"radio",radioOptions:["ready","loading","success","error"]},{label:"New code sending in progress",propertyName:"newCodeSending",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Numeric only",propertyName:"numericOnly",defaultValue:!0,inputType:"radio",radioOptions:[!0,!1]},{label:"Number of passcode characters",propertyName:"numPasscodeChars",defaultValue:6,inputType:"number"}];let i=class extends l{render(){return d`
      <story-template
        elementTag="ia-otp-form"
        elementClassName="IAOTPForm"
        .defaultUsageProps=${"@codeSubmitted=${(e: CustomEvent) => {setTimeout(() => alert('Code submitted: ' + e.detail), 250);}} \n  @newCodeRequested=${() => alert('New code requested')}"}
        .styleInputData=${{settings:m}}
        .propInputData=${{settings:f}}
      >
        <ia-otp-form
          slot="demo"
          @codeSubmitted=${e=>{setTimeout(()=>alert("Code submitted: "+e.detail),250)}}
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
    `}};i=u([c("ia-otp-form-story")],i);export{i as IAOTPFormStory};
