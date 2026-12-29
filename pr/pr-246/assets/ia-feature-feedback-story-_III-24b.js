import{i as y,n as l,e as k,m as b,b as d,A as f,a as s,c as x,v as M,r as S}from"./index-46oXfoaB.js";import{SharedResizeObserver as te}from"./index-mSBr4AqN.js";import{t as q,a as U}from"./ia-feature-feedback-Bce8TaIO.js";import{o as oe}from"./query-assigned-elements-Chq3-McF.js";import{o as re}from"./style-map-1FiW3-ez.js";import{l as _}from"./localized-decorator-3ctUHVQl.js";import"./story-template-d35ssS7J.js";import{MockFeatureFeedbackService as N}from"./mock-feature-feedback-service-CAJePzw6.js";import{MockRecaptchaManager as se}from"./mock-recaptcha-manager-OP6TuoNI.js";import"./site-CvOA4jER.js";import"./when-CI7b_ccM.js";import"./if-defined-0ap714PZ.js";import"./syntax-highlighter-eI1bYlbt.js";import"./query-all-Bl78Waww.js";function A(e){return"disabled"in e&&typeof e.disabled=="boolean"}function ie(e){return"numbered"in e&&typeof e.numbered=="boolean"}function ae(e){return"validate"in e&&typeof e.validate=="function"}function ne(e){return"response"in e&&typeof e.response=="object"&&e.response!==null&&"name"in e.response&&typeof e.response.name=="string"}class pe extends Error{}async function R(e,t,r="Operation timed out"){const i=new Promise((o,a)=>setTimeout(a,t,new pe(r)));return Promise.race([e,i])}var le=Object.defineProperty,ue=Object.getOwnPropertyDescriptor,g=(e,t,r,i)=>{for(var o=i>1?void 0:i?ue(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(i?n(t,r,o):n(o))||o);return i&&o&&le(t,r,o),o};let m=class extends y{constructor(){super(),this.prompt="",this.value="",this.required=!1,this.disabled=!1,this.skipNumber=!1,this.visible=!0,this.internals=this.attachInternals()}static get DEFAULT_PLACEHOLDER_REQUIRED(){return b("Comments")}static get DEFAULT_PLACEHOLDER_OPTIONAL(){return b("Comments (optional)")}render(){return d`
      <div id="container">
        ${this.promptTextTemplate}${this.commentBoxTemplate}
      </div>
    `}willUpdate(e){e.has("required")&&(this.internals.ariaRequired=this.required.toString()),e.has("disabled")&&(this.internals.ariaDisabled=this.disabled.toString())}validate(){return!this.required||!!this.commentBox.value?this.internals.setValidity({}):this.internals.setValidity({valueMissing:!0},b("A comment is required.")),this.internals.reportValidity()}get numbered(){return!this.skipNumber}get response(){return{name:this.prompt,comment:this.value}}get promptTextTemplate(){if(!this.prompt)return f;const e=this.numbered?d`<slot name="question-number"></slot>`:f;return d`<div id="prompt-text">${e}${this.prompt}</div>`}get commentBoxTemplate(){const e=this.required?m.DEFAULT_PLACEHOLDER_REQUIRED:m.DEFAULT_PLACEHOLDER_OPTIONAL,t=this.placeholder??e;return d`
      <textarea
        id="comments"
        tabindex="0"
        placeholder=${t}
        aria-labelledby="prompt-text"
        aria-required=${this.required}
        .value=${this.value}
        ?disabled=${this.disabled}
        @change=${this.commentChanged}
      ></textarea>
    `}commentChanged(){this.disabled||(this.value=this.commentBox.value,this.value&&this.internals.setValidity({}),this.emitResponseChangedEvent())}emitResponseChangedEvent(){this.dispatchEvent(new CustomEvent("responseChanged",{detail:this.response}))}static get styles(){const e=s`var(--commentHeight, 50px)`,t=s`var(--commentResize, none)`,r=s`var(--surveyQuestionMargin, 0 0 15px 0)`,i=s`var(--featureFeedbackPromptFontWeight, bold)`,o=s`var(--featureFeedbackPromptFontSize, 1.4rem)`;return s`
      #container {
        margin: ${r};
      }

      #prompt-text {
        text-align: left;
        margin-bottom: 5px;
        flex-grow: 1;
        font-size: ${o};
        font-weight: ${i};
      }

      #comments {
        width: 100%;
        height: ${e};
        background-color: #ffffff;
        border: 1px #2c2c2c solid;
        border-radius: 4px;
        padding: 7px;
        -webkit-box-sizing: border-box;
        -moz-box-sizing: border-box;
        box-sizing: border-box;
        font-family: inherit;
        resize: ${t};
      }

      #comments::placeholder {
        color: #767676;
      }

      :host(:invalid) #comments {
        box-shadow: 0 0 4px red;
      }
    `}};m.formAssociated=!0;m.shadowRootOptions={...y.shadowRootOptions,delegatesFocus:!0};g([l({type:String})],m.prototype,"prompt",2);g([l({type:String})],m.prototype,"value",2);g([l({type:Boolean,reflect:!0})],m.prototype,"required",2);g([l({type:Boolean,reflect:!0})],m.prototype,"disabled",2);g([l({type:Boolean,reflect:!0})],m.prototype,"skipNumber",2);g([l({type:String})],m.prototype,"placeholder",2);g([k("#comments")],m.prototype,"commentBox",2);m=g([x("ia-feature-feedback-survey-comment"),_()],m);var de=Object.defineProperty,ce=Object.getOwnPropertyDescriptor,v=(e,t,r,i)=>{for(var o=i>1?void 0:i?ce(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(i?n(t,r,o):n(o))||o);return i&&o&&de(t,r,o),o};let c=class extends y{constructor(){super(),this.prompt="",this.vote=void 0,this.required=!1,this.disabled=!1,this.skipNumber=!1,this.showComments=!1,this.visible=!0,this.internals=this.attachInternals()}static get UPVOTE_SR_LABEL(){return b("Vote up")}static get DOWNVOTE_SR_LABEL(){return b("Vote down")}render(){return d`
      <div id="container">
        <div
          id="prompt-row"
          role="radiogroup"
          aria-labelledby="prompt-text"
          aria-required=${this.required}
          aria-disabled=${this.disabled}
        >
          ${this.promptTextTemplate}${this.voteButtonsTemplate}
        </div>
        ${this.commentFieldTemplate}
      </div>
    `}willUpdate(e){e.has("required")&&(this.internals.ariaRequired=this.required.toString()),e.has("disabled")&&(this.internals.ariaDisabled=this.disabled.toString())}validate(){return!this.required||this.vote?this.internals.setValidity({}):this.internals.setValidity({valueMissing:!0},"A vote is required."),this.internals.checkValidity()}get numbered(){return!this.skipNumber}get response(){return{...this.commentBox?.response,name:this.prompt,rating:this.vote}}get promptTextTemplate(){if(!this.prompt)return f;const e=this.numbered?d`<slot name="question-number"></slot>`:f;return d`<div id="prompt-text">${e}${this.prompt}</div>`}get voteButtonsTemplate(){const e=this.vote==="up",t=this.vote==="down",i={"vote-button":!0,noselection:this.vote===void 0},o=M({...i,selected:e,unselected:t}),a=M({...i,selected:t,unselected:e});return d`
      <label
        id="upvote"
        class=${o}
        ?disabled=${this.disabled}
      >
        <input
          type="radio"
          name="vote"
          value="up"
          ?checked=${e}
          ?disabled=${this.disabled}
          @click=${this.upvoteButtonSelected}
          @keydown=${this.upvoteKeyPressed}
        />
        ${q}
        <span class="sr-only"
          >${c.UPVOTE_SR_LABEL}</span
        >
      </label>

      <label
        id="downvote"
        class=${a}
        ?disabled=${this.disabled}
      >
        <input
          type="radio"
          name="vote"
          value="down"
          ?checked=${t}
          ?disabled=${this.disabled}
          @click=${this.downvoteButtonSelected}
          @keydown=${this.downvoteKeyPressed}
        />
        ${U}
        <span class="sr-only"
          >${c.DOWNVOTE_SR_LABEL}</span
        >
      </label>
    `}get commentFieldTemplate(){return this.showComments?d`
      <ia-feature-feedback-survey-comment
        id="comments"
        skipNumber
        .value=${this.comment??""}
        .placeholder=${this.commentPlaceholder}
        ?disabled=${this.disabled}
        @responseChanged=${this.commentChanged}
      ></ia-feature-feedback-survey-comment>
    `:f}upvoteKeyPressed(e){(e.key==="Enter"||e.key===" ")&&this.upvoteButtonSelected()}downvoteKeyPressed(e){(e.key==="Enter"||e.key===" ")&&this.downvoteButtonSelected()}upvoteButtonSelected(){this.handleVoteButtonSelection("up")}downvoteButtonSelected(){this.handleVoteButtonSelection("down")}handleVoteButtonSelection(e){this.disabled||(this.vote=e,this.internals.setValidity({}),this.emitResponseChangedEvent())}commentChanged(e){e.stopPropagation(),!this.disabled&&(this.comment=this.commentBox?.value,this.emitResponseChangedEvent())}emitResponseChangedEvent(){this.dispatchEvent(new CustomEvent("responseChanged",{detail:this.response}))}static get styles(){const e=s`var(--surveyQuestionMargin, 0 0 15px 0)`,t=s`var(--featureFeedbackDarkGrayColor, #767676)`,r=s`var(--defaultColorSvgFilter, invert(52%) sepia(0%) saturate(1%) hue-rotate(331deg) brightness(87%) contrast(89%))`,i=s`var(--defaultColor, ${t})`,o=s`var(--defaultColorSvgFilter, ${r})`,a=s`var(--upvoteColor, #23765D)`,n=s`var(--upvoteColorSvgFilter, invert(34%) sepia(72%) saturate(357%) hue-rotate(111deg) brightness(97%) contrast(95%))`,h=s`var(--downvoteColor, #720D11)`,w=s`var(--downvoteColorSvgFilter, invert(5%) sepia(81%) saturate(5874%) hue-rotate(352deg) brightness(105%) contrast(95%))`,$=s`var(--unselectedColor, #CCCCCC)`,C=s`var(--unselectedColorSvgFilter, invert(100%) sepia(0%) saturate(107%) hue-rotate(138deg) brightness(89%) contrast(77%))`,T=s`var(--featureFeedbackPromptFontWeight, bold)`,F=s`var(--featureFeedbackPromptFontSize, 1.4rem)`;return s`
      #container {
        margin: ${e};
      }

      #prompt-row {
        display: flex;
        align-items: center;
        margin-bottom: 5px;
      }

      #prompt-text {
        text-align: left;
        flex-grow: 1;
        font-size: ${F};
        font-weight: ${T};
      }

      .vote-button {
        background-color: #ffffff;
        border: 1px solid #767676;
        border-radius: 2px;
        margin-left: 10px;
        padding: 0;
        width: 25px;
        height: 25px;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: none;
        cursor: pointer;
      }

      .vote-button:focus-within {
        outline: 2px solid black;
        outline-offset: 1px;
      }

      .vote-button svg {
        width: 15px;
        height: 15px;
      }

      .vote-button input {
        margin: 0;
        padding: 0;
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
      }

      .vote-button.noselection {
        border-color: ${i};
      }

      .vote-button.noselection svg {
        filter: ${o};
      }

      .vote-button.unselected {
        border-color: ${$};
      }

      .vote-button.unselected svg {
        filter: ${C};
      }

      #upvote.selected {
        border-color: ${a};
      }

      #upvote.selected svg {
        filter: ${n};
      }

      #downvote.selected {
        border-color: ${h};
      }

      #downvote.selected svg {
        filter: ${w};
      }

      .vote-button.error {
        box-shadow: 0 0 4px red;
      }

      .vote-button.noselection[disabled],
      .vote-button.unselected[disabled] {
        border-color: ${$};
        cursor: not-allowed;
      }

      .vote-button.noselection[disabled] svg,
      .vote-button.unselected[disabled] svg {
        filter: ${C};
      }

      :host(:invalid) #upvote,
      :host(:invalid) #downvote {
        box-shadow: 0 0 4px red;
      }

      #comments {
        --surveyQuestionMargin: 0;
      }

      .sr-only {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        margin: -1px !important;
        padding: 0 !important;
        border: 0 !important;
        overflow: hidden !important;
        white-space: nowrap !important;
        clip: rect(1px, 1px, 1px, 1px) !important;
        -webkit-clip-path: inset(50%) !important;
        clip-path: inset(50%) !important;
        user-select: none !important;
      }
    `}};c.formAssociated=!0;c.shadowRootOptions={...y.shadowRootOptions,delegatesFocus:!0};v([l({type:String})],c.prototype,"prompt",2);v([l({type:String})],c.prototype,"vote",2);v([l({type:String})],c.prototype,"comment",2);v([l({type:String})],c.prototype,"commentPlaceholder",2);v([l({type:Boolean,reflect:!0})],c.prototype,"required",2);v([l({type:Boolean,reflect:!0})],c.prototype,"disabled",2);v([l({type:Boolean,reflect:!0})],c.prototype,"skipNumber",2);v([l({type:Boolean,reflect:!0})],c.prototype,"showComments",2);v([k("#comments")],c.prototype,"commentBox",2);c=v([x("ia-feature-feedback-survey-vote"),_()],c);var he=Object.defineProperty,be=Object.getOwnPropertyDescriptor,D=(e,t,r,i)=>{for(var o=i>1?void 0:i?be(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(i?n(t,r,o):n(o))||o);return i&&o&&he(t,r,o),o};let B=class extends y{constructor(){super(...arguments),this.name="",this.visible=!1,this.disabled=!1}createRenderRoot(){return this}render(){return f}validate(){return!0}get numbered(){return!1}get response(){return{name:this.name,comment:this.value}}};D([l({type:String,reflect:!0})],B.prototype,"name",2);D([l({type:String,reflect:!0})],B.prototype,"value",2);B=D([x("ia-feature-feedback-survey-extra")],B);var me=Object.defineProperty,ve=Object.getOwnPropertyDescriptor,u=(e,t,r,i)=>{for(var o=i>1?void 0:i?ve(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(i?n(t,r,o):n(o))||o);return i&&o&&me(t,r,o),o};let p=class extends y{constructor(){super(...arguments),this.showButtonThumbs=!1,this.showQuestionNumbers=!1,this.disabled=!1,this.submitTimeout=8e3,this.isOpen=!1,this.submissionState="idle",this.popupTopX=0,this.popupTopY=0,this.resizingElement=document.body,this.handleScroll=()=>{this.isOpen&&this.positionPopup()},this.handleEscape=e=>{e.key==="Escape"&&this.cancel(e)}}static get SUBMIT_BUTTON_NORMAL_TEXT(){return b("Submit feedback")}static get SUBMIT_BUTTON_PROCESSING_TEXT(){return b("Submitting...")}static get ERROR_MESSAGE_MISSING_REQUIRED_INPUT(){return b("Please respond to the indicated questions.")}static get ERROR_MESSAGE_SUBMIT_REQUEST_FAILED(){return b("There was an error submitting your feedback.")}render(){return d`<div id="container">${this.feedbackButtonTemplate}</div>`}willUpdate(e){if(e.has("submissionState")&&(this.isProcessing||this.isSubmitted?this.disableSlottedChildren():this.restoreSlottedChildrenDisabledStates()),e.has("resizeObserver")){const t=e.get("resizeObserver");this.disconnectResizeObserver(t)}}updated(e){(e.has("showQuestionNumbers")||e.has("assignedElements"))&&this.applyQuestionNumbers();const t=e.get("submissionState");t&&(this.submissionState==="error"||t==="error")&&this.positionPopup(),e.has("isOpen")&&this.isOpen&&this.focusFirstFormElement()}disconnectedCallback(){super.disconnectedCallback(),this.removeEscapeListener(),this.stopScrollObserver(),this.disconnectResizeObserver(this.resizeObserver)}disableSlottedChildren(){this.assignedElements.filter(A).forEach(e=>{e.dataset.originallyDisabled=e.disabled?"true":"false",e.disabled=!0})}restoreSlottedChildrenDisabledStates(){this.assignedElements.filter(A).forEach(e=>{const{originallyDisabled:t}=e.dataset;if(t===void 0)return;const r=t==="true";delete e.dataset.originallyDisabled,e.disabled=r})}handleResize(){this.isOpen&&this.positionPopup()}setupEscapeListener(){document.addEventListener("keyup",this.handleEscape)}removeEscapeListener(){document.removeEventListener("keyup",this.handleEscape)}setupScrollObserver(){document.addEventListener("scroll",this.handleScroll)}stopScrollObserver(){document.removeEventListener("scroll",this.handleScroll)}setupResizeObserver(){this.resizeObserver&&this.resizeObserver.addObserver({handler:this,target:this.resizingElement})}disconnectResizeObserver(e){(e??this.resizeObserver)?.removeObserver({handler:this,target:this.resizingElement})}getRecaptchaWidget(){if(this.recaptchaWidgetPromise)return this.recaptchaWidgetPromise;if(this.recaptchaManager)return this.recaptchaWidgetPromise=this.recaptchaManager.getRecaptchaWidget(),this.recaptchaWidgetPromise}resetSubmissionState(){this.setSubmissionState("idle"),this.error=void 0}setSubmissionState(e){this.submissionState!==e&&(this.submissionState=e,this.emitSubmissionStateChanged())}emitSubmissionStateChanged(){this.dispatchEvent(new CustomEvent("submissionStateChanged",{detail:this.submissionState}))}get isProcessing(){return this.submissionState==="processing"}get isSubmitted(){return this.submissionState==="submitted"}showPopup(){this.isSubmitted||(this.setupResizeObserver(),this.setupScrollObserver(),this.setupEscapeListener(),this.positionPopup(),this.isOpen=!0,this.getRecaptchaWidget())}closePopup(){this.disconnectResizeObserver(),this.stopScrollObserver(),this.removeEscapeListener(),this.isOpen=!1}positionPopup(){const e=this.container.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,o=r/2,a=i/2,n=5,h=5;e.left<o?this.popupTopX=e.right-20:this.popupTopX=e.left+20-t.width,this.popupTopX+t.width>r&&(this.popupTopX=r-t.width-n),e.top<a?this.popupTopY=e.bottom-10:this.popupTopY=e.top+10-t.height,this.popupTopY+t.height>i&&(this.popupTopY=i-t.height-h),this.popupTopX=Math.max(n,this.popupTopX),this.popupTopY=Math.max(h,this.popupTopY)}get feedbackButtonThumbsTemplate(){return this.showButtonThumbs?d`
      <span class="beta-button-icon">${q}</span>
      <span class="beta-button-icon">${U}</span>
    `:f}get feedbackButtonCheckTemplate(){return d`<span class="beta-button-icon success">&check;</span>`}get feedbackButtonTemplate(){return d`
      <button
        id="beta-button"
        tabindex="0"
        aria-haspopup="dialog"
        ?disabled=${this.disabled}
        @click=${this.showPopup}
      >
        <span id="button-text">${this.buttonText??b("Feedback")}</span>
        ${this.isSubmitted?this.feedbackButtonCheckTemplate:this.feedbackButtonThumbsTemplate}
      </button>
      ${this.popupTemplate}
    `}get errorTemplate(){const{error:e}=this;if(!e)return f;const t=e.kind==="missingInput"?p.ERROR_MESSAGE_MISSING_REQUIRED_INPUT:p.ERROR_MESSAGE_SUBMIT_REQUEST_FAILED,r=e.kind==="submitFailed"&&e.detail!==void 0?d`<br />${b("Error: ")}${e.detail}`:f;return d`<div id="error">${t}${r}</div>`}get popupTemplate(){const e=this.isProcessing||this.isSubmitted,t=this.isProcessing?p.SUBMIT_BUTTON_PROCESSING_TEXT:p.SUBMIT_BUTTON_NORMAL_TEXT,r=this.errorTemplate,i=re({left:`${this.popupTopX}px`,top:`${this.popupTopY}px`}),o=a=>a.stopPropagation();return d`
      <div
        id="popup-background"
        class=${this.isOpen?"open":"closed"}
        @click=${this.backgroundClicked}
        @keydown=${this.backgroundClicked}
      >
        <div
          class="focus-trap"
          tabindex="0"
          @focus=${this.focusSubmitButton}
        ></div>
        <div
          id="popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="survey-heading"
          style=${i}
        >
          <h2 id="survey-heading" class="sr-only">${b("Feedback Survey")}</h2>
          <form
            id="form"
            ?disabled=${e}
            @click=${o}
            @keydown=${o}
            @submit=${this.submit}
          >
            <slot id="questions-slot"></slot>
            ${r}
            <div id="actions">
              <button
                type="button"
                id="cancel-button"
                class="cta-button ia-button dark"
                tabindex="0"
                ?disabled=${e}
                @click=${this.cancel}
              >
                ${b("Cancel")}
              </button>
              <button
                type="submit"
                id="submit-button"
                class="cta-button ia-button primary"
                tabindex="0"
                ?disabled=${e}
              >
                ${t}
              </button>
            </div>
          </form>
        </div>
        <div
          class="focus-trap"
          tabindex="0"
          @focus=${this.focusFirstFormElement}
        ></div>
      </div>
    `}focusFirstFormElement(){const e=this.getRootNode();for(const t of this.assignedElements)if(t.focus(),e.activeElement===t)return;this.focusCancelButton()}focusCancelButton(){this.cancelButton.focus()}focusSubmitButton(){this.submitButton.focus()}applyQuestionNumbers(){if(!this.showQuestionNumbers){this.assignedElements.forEach(t=>{t.querySelector("[slot=question-number]")?.remove()});return}let e=1;this.assignedElements.filter(t=>ie(t)&&t.numbered).forEach(t=>{let r=t.querySelector("[slot=question-number]");r||(r=document.createElement("span"),r.setAttribute("slot","question-number")),r.textContent=`${e}. `,t.append(r),e+=1})}backgroundClicked(e){e.target instanceof Node&&(this.popup?.contains(e.target)||this.cancel(e))}cancel(e){e.preventDefault(),this.closePopup(),this.isSubmitted||this.resetSubmissionState()}validate(){return this.assignedElements.filter(ae).map(e=>e.validate()).every(e=>e)}async submit(e){if(e?.preventDefault(),!this.validate()){this.error={kind:"missingInput"},this.setSubmissionState("error");return}const{surveyIdentifier:t,submitTimeout:r,featureFeedbackService:i}=this;if(this.error=void 0,!t)throw new Error("surveyIdentifier is required");if(!i)throw new Error("featureFeedbackService is required");const o=this.getRecaptchaWidget();let a;try{a=await R(o,r)}catch(h){throw new Error(`recaptchaWidget load failed: ${h}`)}if(!a)throw new Error("recaptchaWidget is required");const n=this.isOpen;this.setSubmissionState("processing");try{const h=await R(a.execute(),r);(await R(i.submitSurvey({surveyIdentifier:t,responses:this.assignedElements.filter(ne).map($=>$.response),recaptchaToken:h}),r)).success?(this.setSubmissionState("submitted"),n&&this.closePopup()):(this.error={kind:"submitFailed"},this.setSubmissionState("error"))}catch(h){this.error={kind:"submitFailed",detail:h instanceof Error?h.message:String(h)},this.setSubmissionState("error")}}static get styles(){const e=s`var(--featureFeedbackBlueColor, #194880)`,t=s`var(--defaultColorSvgFilter, invert(52%) sepia(0%) saturate(1%) hue-rotate(331deg) brightness(87%) contrast(89%))`,r=s`var(--featureFeedbackBackdropZindex, 5)`,i=s`var(--featureFeedbackModalZindex, 6)`,o=s`var(--featureFeedbackPopupMaxWidth, 300px)`,a=s`var(--featureFeedbackPopupVerticalPadding, 10px)`,n=s`var(--featureFeedbackPopupHorizontalPadding, 10px)`,h=s`
      ${a} ${n}
    `,w=s`var(--featureFeedbackPopupBorderColor, ${e})`,$=s`var(--featureFeedbackBetaButtonBorderColor, ${e})`,C=s`var(--featureFeedbackBetaButtonTextColor, ${e})`,T=s`var(--featureFeedbackBetaButtonBackground, none)`,F=s`var(--featureFeedbackBetaButtonSvgFilter, ${t})`,W=s`var(--featureFeedbackPopupBlockerColor, rgba(255, 255, 255, 0.3))`,j=s`var(--featureFeedbackPopupBackgroundColor, #FBFBFD)`,G=s`var(--upvoteColorSvgFilter, invert(34%) sepia(72%) saturate(357%) hue-rotate(111deg) brightness(97%) contrast(95%))`,I=s`var(--white, #fff)`,Q=s`var(--primaryDisableCTAFill, #767676)`,X=s`var(--secondaryCTABorder, #999)`,Y=s`var(--primaryCTAFill, #194880)`,O=s`var(--primaryCTAFillRGB, 25, 72, 128)`,H=s`var(--primaryCTABorder, #c5d1df)`,K=s`var(--secondaryCTAFill, #333)`,P=s`var(--secondaryCTAFillRGB, 51, 51, 51)`,Z=s`var(--primaryCTABorder, #979797)`,J=s`
      .ia-button {
        min-height: 3rem;
        cursor: pointer;
        color: ${I};
        line-height: normal;
        border-radius: 0.4rem;
        font-size: 1.4rem;
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        border: 1px solid transparent;
        white-space: nowrap;
        appearance: auto;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        transition: all 0.1s ease 0s;
        vertical-align: middle;
        padding: 0 3rem;
        outline-color: ${I};
        outline-offset: -4px;
        user-select: none;
        text-decoration: none;
        width: fit-content;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        -o-user-select: none;
      }
      .ia-button:focus-visible {
        outline-style: double;
      }
      .ia-button:disabled {
        cursor: not-allowed;
        background-color: ${Q};
        border: 1px solid ${X};
      }

      .ia-button.primary:disabled,
      .ia-button.dark:disabled {
        opacity: 0.5;
      }

      .ia-button.primary {
        background-color: ${Y};
        border-color: ${H};
      }
      .ia-button.primary:hover {
        background-color: rgba(${O}, 0.9);
      }
      .ia-button.primary:focus-visible {
        background-color: rgba(${O}, 0.8);
      }
      .ia-button.primary:active {
        background-color: rgba(${O}, 0.7);
      }

      .ia-button.dark {
        background-color: ${K};
        border-color: ${Z};
      }
      .ia-button.dark:hover {
        background-color: rgba(${P}, 0.9);
      }
      .ia-button.dark:focus-visible {
        background-color: rgba(${P}, 0.8);
      }
      .ia-button.dark:active {
        background-color: rgba(${P}, 0.7);
      }
    `,ee=s`
      #container {
        display: inline-block;
      }

      #beta-button {
        font-size: 12px;
        font-weight: bold;
        font-style: italic;
        color: ${C};
        border: 1px solid ${$};
        border-radius: 4px;
        padding: 1px 5px;
        background: ${T};
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
        cursor: pointer;
      }

      .beta-button-icon {
        line-height: 100%;
      }

      .beta-button-icon svg {
        height: 10px;
        width: 10px;
        filter: ${F};
      }

      .beta-button-icon.success {
        filter: ${G};
      }

      #error {
        margin-bottom: 10px;
        color: red;
        font-size: 14px;
        text-align: center;
        font-weight: bold;
      }

      #popup-background {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: ${r};
        background-color: ${W};
        overflow: hidden;
      }

      #popup-background.closed {
        visibility: hidden;
        top: -100%;
        left: -100%;
      }

      #popup {
        position: absolute;
        max-width: ${o};
        max-height: calc(100vh - 2 * ${a} - 10px);
        padding: ${h};
        border: 1px ${w} solid;
        border-radius: 5px;
        background-color: ${j};
        box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
        z-index: ${i};
        margin-left: 10px;
        margin-right: 10px;
        overflow-y: auto;
        scrollbar-width: thin;
      }

      button,
      input,
      a,
      textarea {
        font-family: inherit;
      }

      #form > div:last-child {
        margin-bottom: 0;
      }

      #actions {
        display: flex;
        justify-content: center;
        align-items: center;
        column-gap: 10px;
      }

      .cta-button {
        color: white;
        font-size: 14px;
        border-radius: 4px;
        height: 30px;
        margin: 0;
      }

      .sr-only,
      .focus-trap {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        margin: -1px !important;
        padding: 0 !important;
        border: 0 !important;
        overflow: hidden !important;
        white-space: nowrap !important;
        clip: rect(1px, 1px, 1px, 1px) !important;
        -webkit-clip-path: inset(50%) !important;
        clip-path: inset(50%) !important;
        user-select: none !important;
      }
    `;return[J,ee]}};u([l({type:String})],p.prototype,"surveyIdentifier",2);u([l({type:String})],p.prototype,"buttonText",2);u([l({type:Boolean})],p.prototype,"showButtonThumbs",2);u([l({type:Boolean})],p.prototype,"showQuestionNumbers",2);u([l({type:Boolean})],p.prototype,"disabled",2);u([l({type:Number})],p.prototype,"submitTimeout",2);u([l({type:Object})],p.prototype,"featureFeedbackService",2);u([l({type:Object})],p.prototype,"recaptchaManager",2);u([l({type:Object})],p.prototype,"resizeObserver",2);u([S()],p.prototype,"isOpen",2);u([S()],p.prototype,"submissionState",2);u([S()],p.prototype,"popupTopX",2);u([S()],p.prototype,"popupTopY",2);u([S()],p.prototype,"error",2);u([k("#container")],p.prototype,"container",2);u([k("#popup")],p.prototype,"popup",2);u([k("#cancel-button")],p.prototype,"cancelButton",2);u([k("#submit-button")],p.prototype,"submitButton",2);u([oe()],p.prototype,"assignedElements",2);p=u([x("ia-feature-feedback-survey"),_()],p);var fe=Object.defineProperty,ge=Object.getOwnPropertyDescriptor,z=(e,t,r,i)=>{for(var o=i>1?void 0:i?ge(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(i?n(t,r,o):n(o))||o);return i&&o&&fe(t,r,o),o};const L="demo-feature",ye="demo-survey",V=800,Se=[{label:"Accent color",cssVariable:"--featureFeedbackBlueColor",defaultValue:"#194880",inputType:"color"},{label:"Popup background",cssVariable:"--featureFeedbackPopupBackgroundColor",defaultValue:"#FBFBFD",inputType:"color"},{label:"Upvote color",cssVariable:"--upvoteColor",defaultValue:"#23765D",inputType:"color"},{label:"Downvote color",cssVariable:"--downvoteColor",defaultValue:"#720D11",inputType:"color"}],$e=[{label:"Display mode",propertyName:"displayMode",defaultValue:"button",inputType:"radio",radioOptions:["button","vote-prompt"]},{label:"Button text",propertyName:"buttonText",defaultValue:"Beta"},{label:"Prompt",propertyName:"prompt",defaultValue:"Do you find this feature useful?"},{label:"Disabled",propertyName:"disabled",defaultValue:!1,inputType:"radio",radioOptions:[!1,!0]}];let E=class extends y{constructor(){super(...arguments),this.failSubmissions=!1,this.submissionLog=[],this.recaptchaManager=new se,this.resizeObserver=new te,this.succeedingService=this.loggedService(new N({delay:V})),this.failingService=this.loggedService(new N({delay:V,returnValue:{success:!1}}))}get service(){return this.failSubmissions?this.failingService:this.succeedingService}record(e){this.submissionLog=[e,...this.submissionLog].slice(0,5)}loggedService(e){return{submitFeedback:async t=>{const r=await e.submitFeedback(t);return this.record(`Feedback: ${t.vote} on ${t.featureIdentifier}`+(t.comments?`, "${t.comments}"`:"")+(r.success?"":" (failed)")),r},submitSurvey:async t=>{const r=await e.submitSurvey(t);return this.record(`Survey ${t.surveyIdentifier}: ${t.responses.length} responses`+(r.success?"":" (failed)")),r}}}render(){return d`
      <story-template
        elementTag="ia-feature-feedback"
        elementClassName="IAFeatureFeedback"
        .styleInputData=${{settings:Se}}
        .propInputData=${{settings:$e}}
      >
        <ia-feature-feedback
          slot="demo"
          .featureIdentifier=${L}
          .featureFeedbackService=${this.service}
          .recaptchaManager=${this.recaptchaManager}
          .resizeObserver=${this.resizeObserver}
        ></ia-feature-feedback>

        <ia-feature-feedback
          slot="demo"
          displayMode="vote-prompt"
          .featureIdentifier=${L}
          .featureFeedbackService=${this.service}
          .recaptchaManager=${this.recaptchaManager}
          .resizeObserver=${this.resizeObserver}
        ></ia-feature-feedback>

        <ia-feature-feedback-survey
          slot="demo"
          showButtonThumbs
          showQuestionNumbers
          .surveyIdentifier=${ye}
          .featureFeedbackService=${this.service}
          .recaptchaManager=${this.recaptchaManager}
          .resizeObserver=${this.resizeObserver}
        >
          <ia-feature-feedback-survey-vote
            prompt="How do you feel about foo?"
            required
          ></ia-feature-feedback-survey-vote>
          <ia-feature-feedback-survey-extra
            name="foo"
            value="bar"
          ></ia-feature-feedback-survey-extra>
          <ia-feature-feedback-survey-vote
            prompt="How do you feel about bar?"
            showComments
            commentPlaceholder="You may enter an optional comment as well..."
          ></ia-feature-feedback-survey-vote>
          <ia-feature-feedback-survey-comment
            prompt="What does foobar mean to you?"
            placeholder="You must answer this question."
            required
          ></ia-feature-feedback-survey-comment>
        </ia-feature-feedback-survey>

        <div slot="demo" class="submissions">
          <label>
            <input
              type="checkbox"
              .checked=${this.failSubmissions}
              @change=${e=>{this.failSubmissions=e.target.checked}}
            />
            Fail submissions
          </label>
          <p class="log-title">Submissions</p>
          <ul class="log">
            ${this.submissionLog.length?this.submissionLog.map(e=>d`<li>${e}</li>`):d`<li>None yet.</li>`}
          </ul>
        </div>

        <div slot="usage-notes">
          <p>
            Nothing here talks to a server. The demo uses a mock Recaptcha
            manager and a mock feedback service that answers after a short
            delay, and each submission is added to the log.
          </p>
          <p>
            <code>displayMode</code> picks between a single button that opens a
            popup and an inline prompt with vote buttons. In
            <code>vote-prompt</code> mode a click on a vote submits right away.
          </p>
          <p>
            <code>ia-feature-feedback-survey</code> takes
            <code>ia-feature-feedback-survey-vote</code>,
            <code>ia-feature-feedback-survey-comment</code> and
            <code>ia-feature-feedback-survey-extra</code> as children. Extras
            send a fixed name and value with the responses and render nothing.
          </p>
          <p>
            Pass a <code>featureFeedbackService</code>, a
            <code>recaptchaManager</code> and a shared
            <code>resizeObserver</code> to each widget. Submissions fail without
            the first two.
          </p>
        </div>
      </story-template>
    `}static get styles(){return s`
      .submissions {
        margin-top: 1rem;
        font-size: 1.4rem;
      }

      .log-title {
        margin: 0.8rem 0 0.2rem;
        font-weight: bold;
      }

      .log {
        margin: 0;
        padding-left: 2rem;
        font-family: monospace;
        font-size: 1.2rem;
      }
    `}};z([S()],E.prototype,"failSubmissions",2);z([S()],E.prototype,"submissionLog",2);E=z([x("ia-feature-feedback-story")],E);export{E as IAFeatureFeedbackStory};
