import{i as y,n as d,e as w,m as b,b as c,A as f,a as i,l as _,c as k,v as N,r as S}from"./index-Cv9MPoxc.js";import{SharedResizeObserver as oe}from"./index-mSBr4AqN.js";import{t as U,a as W}from"./ia-feature-feedback-zoIs6SY6.js";import{o as re}from"./query-assigned-elements-CoCk52Az.js";import{o as ie}from"./style-map-C7v6ci1M.js";import{l as z}from"./localized-decorator-DfB8vvty.js";import"./story-template-Czf6Ca7z.js";import{MockFeatureFeedbackService as A}from"./mock-feature-feedback-service-CAJePzw6.js";import{MockRecaptchaManager as se}from"./mock-recaptcha-manager-OP6TuoNI.js";import"./site-CvOA4jER.js";import"./when-CI7b_ccM.js";import"./if-defined-Bm90UudM.js";import"./syntax-highlighter-CnlunGtS.js";import"./query-all-_iz04gkS.js";function L(e){return"disabled"in e&&typeof e.disabled=="boolean"}function ae(e){return"numbered"in e&&typeof e.numbered=="boolean"}function ne(e){return"validate"in e&&typeof e.validate=="function"}function le(e){return"response"in e&&typeof e.response=="object"&&e.response!==null&&"name"in e.response&&typeof e.response.name=="string"}class de extends Error{}async function R(e,t,r="Operation timed out"){const s=new Promise((o,a)=>setTimeout(a,t,new de(r)));return Promise.race([e,s])}var ue=Object.defineProperty,ce=Object.getOwnPropertyDescriptor,g=(e,t,r,s)=>{for(var o=s>1?void 0:s?ce(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(s?n(t,r,o):n(o))||o);return s&&o&&ue(t,r,o),o};let m=class extends y{constructor(){super(),this.prompt="",this.value="",this.required=!1,this.disabled=!1,this.skipNumber=!1,this.visible=!0,this.internals=this.attachInternals()}static get DEFAULT_PLACEHOLDER_REQUIRED(){return b("Comments")}static get DEFAULT_PLACEHOLDER_OPTIONAL(){return b("Comments (optional)")}render(){return c`
      <div id="container">
        ${this.promptTextTemplate}${this.commentBoxTemplate}
      </div>
    `}willUpdate(e){e.has("required")&&(this.internals.ariaRequired=this.required.toString()),e.has("disabled")&&(this.internals.ariaDisabled=this.disabled.toString())}validate(){return!this.required||!!this.commentBox.value?this.internals.setValidity({}):this.internals.setValidity({valueMissing:!0},b("A comment is required.")),this.internals.reportValidity()}get numbered(){return!this.skipNumber}get response(){return{name:this.prompt,comment:this.value}}get promptTextTemplate(){if(!this.prompt)return f;const e=this.numbered?c`<slot name="question-number"></slot>`:f;return c`<div id="prompt-text">${e}${this.prompt}</div>`}get commentBoxTemplate(){const e=this.required?m.DEFAULT_PLACEHOLDER_REQUIRED:m.DEFAULT_PLACEHOLDER_OPTIONAL,t=this.placeholder??e;return c`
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
    `}commentChanged(){this.disabled||(this.value=this.commentBox.value,this.value&&this.internals.setValidity({}),this.emitResponseChangedEvent())}emitResponseChangedEvent(){this.dispatchEvent(new CustomEvent("responseChanged",{detail:this.response}))}static get styles(){const e=i`var(--commentHeight, var(--ia-size-control-xl--))`,t=i`var(--commentResize, none)`,r=i`var(--surveyQuestionMargin, 0 0 var(--ia-space-3--) 0)`,s=i`var(--featureFeedbackPromptFontWeight, bold)`,o=i`var(--featureFeedbackPromptFontSize, var(--ia-font-size-md--))`;return[_,i`
        #container {
          margin: ${r};
        }

        #prompt-text {
          text-align: left;
          margin-bottom: var(--ia-space-1--);
          flex-grow: 1;
          font-size: ${o};
          font-weight: ${s};
        }

        #comments {
          width: 100%;
          height: ${e};
          background-color: var(--ia-color-surface-raised--);
          border: var(--ia-size-border-width--) var(--ia-color-border-strong--)
            solid;
          border-radius: var(--ia-radius-default--);
          padding: var(--ia-space-1--);
          -webkit-box-sizing: border-box;
          -moz-box-sizing: border-box;
          box-sizing: border-box;
          font-family: inherit;
          resize: ${t};
        }

        #comments::placeholder {
          color: var(--ia-color-text-secondary--);
        }

        :host(:invalid) #comments {
          box-shadow: 0 0 4px var(--ia-color-status-danger--);
        }
      `]}};m.formAssociated=!0;m.shadowRootOptions={...y.shadowRootOptions,delegatesFocus:!0};g([d({type:String})],m.prototype,"prompt",2);g([d({type:String})],m.prototype,"value",2);g([d({type:Boolean,reflect:!0})],m.prototype,"required",2);g([d({type:Boolean,reflect:!0})],m.prototype,"disabled",2);g([d({type:Boolean,reflect:!0})],m.prototype,"skipNumber",2);g([d({type:String})],m.prototype,"placeholder",2);g([w("#comments")],m.prototype,"commentBox",2);m=g([k("ia-feature-feedback-survey-comment"),z()],m);var pe=Object.defineProperty,he=Object.getOwnPropertyDescriptor,v=(e,t,r,s)=>{for(var o=s>1?void 0:s?he(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(s?n(t,r,o):n(o))||o);return s&&o&&pe(t,r,o),o};let p=class extends y{constructor(){super(),this.prompt="",this.vote=void 0,this.required=!1,this.disabled=!1,this.skipNumber=!1,this.showComments=!1,this.visible=!0,this.internals=this.attachInternals()}static get UPVOTE_SR_LABEL(){return b("Vote up")}static get DOWNVOTE_SR_LABEL(){return b("Vote down")}render(){return c`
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
    `}willUpdate(e){e.has("required")&&(this.internals.ariaRequired=this.required.toString()),e.has("disabled")&&(this.internals.ariaDisabled=this.disabled.toString())}validate(){return!this.required||this.vote?this.internals.setValidity({}):this.internals.setValidity({valueMissing:!0},"A vote is required."),this.internals.checkValidity()}get numbered(){return!this.skipNumber}get response(){return{...this.commentBox?.response,name:this.prompt,rating:this.vote}}get promptTextTemplate(){if(!this.prompt)return f;const e=this.numbered?c`<slot name="question-number"></slot>`:f;return c`<div id="prompt-text">${e}${this.prompt}</div>`}get voteButtonsTemplate(){const e=this.vote==="up",t=this.vote==="down",s={"vote-button":!0,noselection:this.vote===void 0},o=N({...s,selected:e,unselected:t}),a=N({...s,selected:t,unselected:e});return c`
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
        ${U}
        <span class="sr-only"
          >${p.UPVOTE_SR_LABEL}</span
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
        ${W}
        <span class="sr-only"
          >${p.DOWNVOTE_SR_LABEL}</span
        >
      </label>
    `}get commentFieldTemplate(){return this.showComments?c`
      <ia-feature-feedback-survey-comment
        id="comments"
        skipNumber
        .value=${this.comment??""}
        .placeholder=${this.commentPlaceholder}
        ?disabled=${this.disabled}
        @responseChanged=${this.commentChanged}
      ></ia-feature-feedback-survey-comment>
    `:f}upvoteKeyPressed(e){(e.key==="Enter"||e.key===" ")&&this.upvoteButtonSelected()}downvoteKeyPressed(e){(e.key==="Enter"||e.key===" ")&&this.downvoteButtonSelected()}upvoteButtonSelected(){this.handleVoteButtonSelection("up")}downvoteButtonSelected(){this.handleVoteButtonSelection("down")}handleVoteButtonSelection(e){this.disabled||(this.vote=e,this.internals.setValidity({}),this.emitResponseChangedEvent())}commentChanged(e){e.stopPropagation(),!this.disabled&&(this.comment=this.commentBox?.value,this.emitResponseChangedEvent())}emitResponseChangedEvent(){this.dispatchEvent(new CustomEvent("responseChanged",{detail:this.response}))}static get styles(){const e=i`var(--surveyQuestionMargin, 0 0 var(--ia-space-3--) 0)`,t=i`var(--featureFeedbackDarkGrayColor, var(--ia-color-border-strong--))`,r=i`var(--defaultColorSvgFilter, invert(43%) sepia(5%) saturate(0%) hue-rotate(352deg) brightness(89%) contrast(88%))`,s=i`var(--defaultColor, ${t})`,o=i`var(--defaultColorSvgFilter, ${r})`,a=i`var(--upvoteColor, var(--ia-color-status-success--))`,n=i`var(--upvoteColorSvgFilter, invert(32%) sepia(61%) saturate(448%) hue-rotate(113deg) brightness(99%) contrast(91%))`,h=i`var(--downvoteColor, var(--ia-color-status-danger--))`,E=i`var(--downvoteColorSvgFilter, invert(10%) sepia(66%) saturate(7048%) hue-rotate(353deg) brightness(95%) contrast(90%))`,$=i`var(--unselectedColor, var(--ia-color-border-default--))`,B=i`var(--unselectedColorSvgFilter, invert(100%) sepia(0%) saturate(107%) hue-rotate(138deg) brightness(89%) contrast(77%))`,C=i`var(--featureFeedbackPromptFontWeight, bold)`,F=i`var(--featureFeedbackPromptFontSize, var(--ia-font-size-md--))`;return[_,i`
        #container {
          margin: ${e};
        }

        #prompt-row {
          display: flex;
          align-items: center;
          margin-bottom: var(--ia-space-1--);
        }

        #prompt-text {
          text-align: left;
          flex-grow: 1;
          font-size: ${F};
          font-weight: ${C};
        }

        .vote-button {
          background-color: var(--ia-color-action-secondary-fill--);
          border: var(--ia-size-border-width--) solid
            var(--ia-color-action-secondary-border--);
          border-radius: var(--ia-radius-sm--);
          margin-left: var(--ia-space-2--);
          padding: 0;
          width: var(--ia-size-control-sm--);
          height: var(--ia-size-control-sm--);
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          align-items: center;
          flex: none;
          cursor: pointer;
        }

        .vote-button:focus-within {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus--);
          outline-offset: var(--ia-size-focus-ring-offset--);
        }

        .vote-button svg {
          width: var(--ia-size-icon-sm--);
          height: var(--ia-size-icon-sm--);
        }

        .vote-button input {
          margin: 0;
          padding: 0;
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }

        .vote-button.noselection {
          border-color: ${s};
        }

        .vote-button.noselection svg {
          filter: ${o};
        }

        .vote-button.unselected {
          border-color: ${$};
        }

        .vote-button.unselected svg {
          filter: ${B};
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
          filter: ${E};
        }

        .vote-button.error {
          box-shadow: 0 0 4px var(--ia-color-status-danger--);
        }

        .vote-button.noselection[disabled],
        .vote-button.unselected[disabled] {
          border-color: ${$};
          cursor: not-allowed;
        }

        .vote-button.noselection[disabled] svg,
        .vote-button.unselected[disabled] svg {
          filter: ${B};
        }

        :host(:invalid) #upvote,
        :host(:invalid) #downvote {
          box-shadow: 0 0 4px var(--ia-color-status-danger--);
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
      `]}};p.formAssociated=!0;p.shadowRootOptions={...y.shadowRootOptions,delegatesFocus:!0};v([d({type:String})],p.prototype,"prompt",2);v([d({type:String})],p.prototype,"vote",2);v([d({type:String})],p.prototype,"comment",2);v([d({type:String})],p.prototype,"commentPlaceholder",2);v([d({type:Boolean,reflect:!0})],p.prototype,"required",2);v([d({type:Boolean,reflect:!0})],p.prototype,"disabled",2);v([d({type:Boolean,reflect:!0})],p.prototype,"skipNumber",2);v([d({type:Boolean,reflect:!0})],p.prototype,"showComments",2);v([w("#comments")],p.prototype,"commentBox",2);p=v([k("ia-feature-feedback-survey-vote"),z()],p);var be=Object.defineProperty,me=Object.getOwnPropertyDescriptor,I=(e,t,r,s)=>{for(var o=s>1?void 0:s?me(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(s?n(t,r,o):n(o))||o);return s&&o&&be(t,r,o),o};let x=class extends y{constructor(){super(...arguments),this.name="",this.visible=!1,this.disabled=!1}createRenderRoot(){return this}render(){return f}validate(){return!0}get numbered(){return!1}get response(){return{name:this.name,comment:this.value}}};I([d({type:String,reflect:!0})],x.prototype,"name",2);I([d({type:String,reflect:!0})],x.prototype,"value",2);x=I([k("ia-feature-feedback-survey-extra")],x);var ve=Object.defineProperty,fe=Object.getOwnPropertyDescriptor,u=(e,t,r,s)=>{for(var o=s>1?void 0:s?fe(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(s?n(t,r,o):n(o))||o);return s&&o&&ve(t,r,o),o};let l=class extends y{constructor(){super(...arguments),this.showButtonThumbs=!1,this.showQuestionNumbers=!1,this.disabled=!1,this.submitTimeout=8e3,this.isOpen=!1,this.submissionState="idle",this.popupTopX=0,this.popupTopY=0,this.resizingElement=document.body,this.handleScroll=()=>{this.isOpen&&this.positionPopup()},this.handleEscape=e=>{e.key==="Escape"&&this.cancel(e)}}static get SUBMIT_BUTTON_NORMAL_TEXT(){return b("Submit feedback")}static get SUBMIT_BUTTON_PROCESSING_TEXT(){return b("Submitting...")}static get ERROR_MESSAGE_MISSING_REQUIRED_INPUT(){return b("Please respond to the indicated questions.")}static get ERROR_MESSAGE_SUBMIT_REQUEST_FAILED(){return b("There was an error submitting your feedback.")}render(){return c`<div id="container">${this.feedbackButtonTemplate}</div>`}willUpdate(e){if(e.has("submissionState")&&(this.isProcessing||this.isSubmitted?this.disableSlottedChildren():this.restoreSlottedChildrenDisabledStates()),e.has("resizeObserver")){const t=e.get("resizeObserver");this.disconnectResizeObserver(t)}}updated(e){(e.has("showQuestionNumbers")||e.has("assignedElements"))&&this.applyQuestionNumbers();const t=e.get("submissionState");t&&(this.submissionState==="error"||t==="error")&&this.positionPopup(),e.has("isOpen")&&this.isOpen&&this.focusFirstFormElement()}disconnectedCallback(){super.disconnectedCallback(),this.removeEscapeListener(),this.stopScrollObserver(),this.disconnectResizeObserver(this.resizeObserver)}disableSlottedChildren(){this.assignedElements.filter(L).forEach(e=>{e.dataset.originallyDisabled=e.disabled?"true":"false",e.disabled=!0})}restoreSlottedChildrenDisabledStates(){this.assignedElements.filter(L).forEach(e=>{const{originallyDisabled:t}=e.dataset;if(t===void 0)return;const r=t==="true";delete e.dataset.originallyDisabled,e.disabled=r})}handleResize(){this.isOpen&&this.positionPopup()}setupEscapeListener(){document.addEventListener("keyup",this.handleEscape)}removeEscapeListener(){document.removeEventListener("keyup",this.handleEscape)}setupScrollObserver(){document.addEventListener("scroll",this.handleScroll)}stopScrollObserver(){document.removeEventListener("scroll",this.handleScroll)}setupResizeObserver(){this.resizeObserver&&this.resizeObserver.addObserver({handler:this,target:this.resizingElement})}disconnectResizeObserver(e){(e??this.resizeObserver)?.removeObserver({handler:this,target:this.resizingElement})}getRecaptchaWidget(){if(this.recaptchaWidgetPromise)return this.recaptchaWidgetPromise;if(this.recaptchaManager)return this.recaptchaWidgetPromise=this.recaptchaManager.getRecaptchaWidget(),this.recaptchaWidgetPromise}resetSubmissionState(){this.setSubmissionState("idle"),this.error=void 0}setSubmissionState(e){this.submissionState!==e&&(this.submissionState=e,this.emitSubmissionStateChanged())}emitSubmissionStateChanged(){this.dispatchEvent(new CustomEvent("submissionStateChanged",{detail:this.submissionState}))}get isProcessing(){return this.submissionState==="processing"}get isSubmitted(){return this.submissionState==="submitted"}showPopup(){this.isSubmitted||(this.setupResizeObserver(),this.setupScrollObserver(),this.setupEscapeListener(),this.positionPopup(),this.isOpen=!0,this.getRecaptchaWidget())}closePopup(){this.disconnectResizeObserver(),this.stopScrollObserver(),this.removeEscapeListener(),this.isOpen=!1}positionPopup(){const e=this.container.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),r=window.innerWidth,s=window.innerHeight,o=r/2,a=s/2,n=5,h=5;e.left<o?this.popupTopX=e.right-20:this.popupTopX=e.left+20-t.width,this.popupTopX+t.width>r&&(this.popupTopX=r-t.width-n),e.top<a?this.popupTopY=e.bottom-10:this.popupTopY=e.top+10-t.height,this.popupTopY+t.height>s&&(this.popupTopY=s-t.height-h),this.popupTopX=Math.max(n,this.popupTopX),this.popupTopY=Math.max(h,this.popupTopY)}get feedbackButtonThumbsTemplate(){return this.showButtonThumbs?c`
      <span class="beta-button-icon">${U}</span>
      <span class="beta-button-icon">${W}</span>
    `:f}get feedbackButtonCheckTemplate(){return c`<span class="beta-button-icon success">&check;</span>`}get feedbackButtonTemplate(){return c`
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
    `}get errorTemplate(){const{error:e}=this;if(!e)return f;const t=e.kind==="missingInput"?l.ERROR_MESSAGE_MISSING_REQUIRED_INPUT:l.ERROR_MESSAGE_SUBMIT_REQUEST_FAILED,r=e.kind==="submitFailed"&&e.detail!==void 0?c`<br />${b("Error: ")}${e.detail}`:f;return c`<div id="error">${t}${r}</div>`}get popupTemplate(){const e=this.isProcessing||this.isSubmitted,t=this.isProcessing?l.SUBMIT_BUTTON_PROCESSING_TEXT:l.SUBMIT_BUTTON_NORMAL_TEXT,r=this.errorTemplate,s=ie({left:`${this.popupTopX}px`,top:`${this.popupTopY}px`}),o=a=>a.stopPropagation();return c`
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
          style=${s}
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
    `}focusFirstFormElement(){const e=this.getRootNode();for(const t of this.assignedElements)if(t.focus(),e.activeElement===t)return;this.focusCancelButton()}focusCancelButton(){this.cancelButton.focus()}focusSubmitButton(){this.submitButton.focus()}applyQuestionNumbers(){if(!this.showQuestionNumbers){this.assignedElements.forEach(t=>{t.querySelector("[slot=question-number]")?.remove()});return}let e=1;this.assignedElements.filter(t=>ae(t)&&t.numbered).forEach(t=>{let r=t.querySelector("[slot=question-number]");r||(r=document.createElement("span"),r.setAttribute("slot","question-number")),r.textContent=`${e}. `,t.append(r),e+=1})}backgroundClicked(e){e.target instanceof Node&&(this.popup?.contains(e.target)||this.cancel(e))}cancel(e){e.preventDefault(),this.closePopup(),this.isSubmitted||this.resetSubmissionState()}validate(){return this.assignedElements.filter(ne).map(e=>e.validate()).every(e=>e)}async submit(e){if(e?.preventDefault(),!this.validate()){this.error={kind:"missingInput"},this.setSubmissionState("error");return}const{surveyIdentifier:t,submitTimeout:r,featureFeedbackService:s}=this;if(this.error=void 0,!t)throw new Error("surveyIdentifier is required");if(!s)throw new Error("featureFeedbackService is required");const o=this.getRecaptchaWidget();let a;try{a=await R(o,r)}catch(h){throw new Error(`recaptchaWidget load failed: ${h}`)}if(!a)throw new Error("recaptchaWidget is required");const n=this.isOpen;this.setSubmissionState("processing");try{const h=await R(a.execute(),r);(await R(s.submitSurvey({surveyIdentifier:t,responses:this.assignedElements.filter(le).map($=>$.response),recaptchaToken:h}),r)).success?(this.setSubmissionState("submitted"),n&&this.closePopup()):(this.error={kind:"submitFailed"},this.setSubmissionState("error"))}catch(h){this.error={kind:"submitFailed",detail:h instanceof Error?h.message:String(h)},this.setSubmissionState("error")}}static get styles(){const e=i`var(--featureFeedbackBlueColor, var(--ia-color-action-primary-fill--))`,t=i`var(--defaultColorSvgFilter, invert(43%) sepia(5%) saturate(0%) hue-rotate(352deg) brightness(89%) contrast(88%))`,r=i`var(--featureFeedbackBackdropZindex, 5)`,s=i`var(--featureFeedbackModalZindex, 6)`,o=i`var(--featureFeedbackPopupMaxWidth, 300px)`,a=i`var(--featureFeedbackPopupVerticalPadding, var(--ia-space-2--))`,n=i`var(--featureFeedbackPopupHorizontalPadding, var(--ia-space-2--))`,h=i`
      ${a} ${n}
    `,E=i`var(--featureFeedbackPopupBorderColor, ${e})`,$=i`var(--featureFeedbackBetaButtonBorderColor, ${e})`,B=i`var(--featureFeedbackBetaButtonTextColor, ${e})`,C=i`var(--featureFeedbackBetaButtonBackground, none)`,F=i`var(--featureFeedbackBetaButtonSvgFilter, ${t})`,j=i`var(--featureFeedbackPopupBlockerColor, var(--ia-color-surface-scrim--))`,G=i`var(--featureFeedbackPopupBackgroundColor, var(--ia-color-surface-page--))`,Q=i`var(--upvoteColorSvgFilter, invert(32%) sepia(61%) saturate(448%) hue-rotate(113deg) brightness(99%) contrast(91%))`,M=i`var(--white, var(--ia-color-action-primary-text--))`,X=i`var(--primaryDisableCTAFill, var(--ia-color-action-disabled-fill--))`,Y=i`var(--secondaryCTABorder, var(--ia-color-action-disabled-border--))`,H=i`var(--primaryCTAFill, var(--ia-color-action-primary-fill--))`,O=i`var(--primaryCTAFillRGB, 25, 72, 128)`,K=i`var(--primaryCTABorder, var(--ia-color-action-primary-border--))`,Z=i`var(--secondaryCTAFill, var(--ia-color-palette-gray-800--))`,P=i`var(--secondaryCTAFillRGB, 51, 51, 51)`,J=i`var(--primaryCTABorder, var(--ia-color-action-secondary-border--))`,ee=i`
      .ia-button {
        min-height: var(--ia-size-control-sm--);
        cursor: pointer;
        color: ${M};
        line-height: normal;
        border-radius: var(--ia-radius-default--);
        font-size: var(--ia-font-size-md--);
        font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
        border: var(--ia-size-border-width--) solid transparent;
        white-space: nowrap;
        appearance: auto;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        transition: all 0.1s ease 0s;
        vertical-align: middle;
        padding: 0 var(--ia-space-6--);
        outline-color: ${M};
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
        background-color: ${X};
        border: var(--ia-size-border-width--) solid ${Y};
      }

      .ia-button.primary:disabled,
      .ia-button.dark:disabled {
        opacity: 0.5;
      }

      .ia-button.primary {
        background-color: ${H};
        border-color: ${K};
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
        background-color: ${Z};
        border-color: ${J};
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
    `,te=i`
      #container {
        display: inline-block;
      }

      #beta-button {
        font-size: var(--ia-font-size-sm--);
        font-weight: bold;
        font-style: italic;
        color: ${B};
        border: var(--ia-size-border-width--) solid ${$};
        border-radius: var(--ia-radius-default--);
        padding: 1px var(--ia-space-1--);
        background: ${C};
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
        cursor: pointer;
      }

      .beta-button-icon {
        line-height: 1;
      }

      .beta-button-icon svg {
        height: var(--ia-size-icon-xs--);
        width: var(--ia-size-icon-xs--);
        filter: ${F};
      }

      .beta-button-icon.success {
        filter: ${Q};
      }

      #error {
        margin-bottom: var(--ia-space-2--);
        color: var(--ia-color-text-danger--);
        font-size: var(--ia-font-size-md--);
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
        background-color: ${j};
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
        max-height: calc(
          100vh - 2 * ${a} - var(--ia-space-2--)
        );
        padding: ${h};
        border: var(--ia-size-border-width--) ${E} solid;
        border-radius: var(--ia-radius-default--);
        background-color: ${G};
        box-shadow: var(--ia-shadow-overlay--);
        z-index: ${s};
        margin-left: var(--ia-space-2--);
        margin-right: var(--ia-space-2--);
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
        column-gap: var(--ia-space-2--);
      }

      .cta-button {
        color: var(--ia-color-action-primary-text--);
        font-size: var(--ia-font-size-md--);
        border-radius: var(--ia-radius-default--);
        height: var(--ia-size-control-sm--);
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
    `;return[_,ee,te]}};u([d({type:String})],l.prototype,"surveyIdentifier",2);u([d({type:String})],l.prototype,"buttonText",2);u([d({type:Boolean})],l.prototype,"showButtonThumbs",2);u([d({type:Boolean})],l.prototype,"showQuestionNumbers",2);u([d({type:Boolean})],l.prototype,"disabled",2);u([d({type:Number})],l.prototype,"submitTimeout",2);u([d({type:Object})],l.prototype,"featureFeedbackService",2);u([d({type:Object})],l.prototype,"recaptchaManager",2);u([d({type:Object})],l.prototype,"resizeObserver",2);u([S()],l.prototype,"isOpen",2);u([S()],l.prototype,"submissionState",2);u([S()],l.prototype,"popupTopX",2);u([S()],l.prototype,"popupTopY",2);u([S()],l.prototype,"error",2);u([w("#container")],l.prototype,"container",2);u([w("#popup")],l.prototype,"popup",2);u([w("#cancel-button")],l.prototype,"cancelButton",2);u([w("#submit-button")],l.prototype,"submitButton",2);u([re()],l.prototype,"assignedElements",2);l=u([k("ia-feature-feedback-survey"),z()],l);var ge=Object.defineProperty,ye=Object.getOwnPropertyDescriptor,D=(e,t,r,s)=>{for(var o=s>1?void 0:s?ye(t,r):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(o=(s?n(t,r,o):n(o))||o);return s&&o&&ge(t,r,o),o};const V="demo-feature",Se="demo-survey",q=800,$e=[{label:"Accent color",cssVariable:"--featureFeedbackBlueColor",defaultValue:"#194880",inputType:"color"},{label:"Popup background",cssVariable:"--featureFeedbackPopupBackgroundColor",defaultValue:"#FBFBFD",inputType:"color"},{label:"Upvote color",cssVariable:"--upvoteColor",defaultValue:"#20705a",inputType:"color"},{label:"Downvote color",cssVariable:"--downvoteColor",defaultValue:"#b8161c",inputType:"color"}],we=[{label:"Display mode",propertyName:"displayMode",defaultValue:"button",inputType:"radio",radioOptions:["button","vote-prompt"]},{label:"Button text",propertyName:"buttonText",defaultValue:"Beta"},{label:"Prompt",propertyName:"prompt",defaultValue:"Do you find this feature useful?"},{label:"Disabled",propertyName:"disabled",defaultValue:!1,inputType:"radio",radioOptions:[!1,!0]}];let T=class extends y{constructor(){super(...arguments),this.failSubmissions=!1,this.submissionLog=[],this.recaptchaManager=new se,this.resizeObserver=new oe,this.succeedingService=this.loggedService(new A({delay:q})),this.failingService=this.loggedService(new A({delay:q,returnValue:{success:!1}}))}get service(){return this.failSubmissions?this.failingService:this.succeedingService}record(e){this.submissionLog=[e,...this.submissionLog].slice(0,5)}loggedService(e){return{submitFeedback:async t=>{const r=await e.submitFeedback(t);return this.record(`Feedback: ${t.vote} on ${t.featureIdentifier}`+(t.comments?`, "${t.comments}"`:"")+(r.success?"":" (failed)")),r},submitSurvey:async t=>{const r=await e.submitSurvey(t);return this.record(`Survey ${t.surveyIdentifier}: ${t.responses.length} responses`+(r.success?"":" (failed)")),r}}}render(){return c`
      <story-template
        elementTag="ia-feature-feedback"
        elementClassName="IAFeatureFeedback"
        .styleInputData=${{settings:$e}}
        .propInputData=${{settings:we}}
      >
        <ia-feature-feedback
          slot="demo"
          .featureIdentifier=${V}
          .featureFeedbackService=${this.service}
          .recaptchaManager=${this.recaptchaManager}
          .resizeObserver=${this.resizeObserver}
        ></ia-feature-feedback>

        <ia-feature-feedback
          slot="demo"
          displayMode="vote-prompt"
          .featureIdentifier=${V}
          .featureFeedbackService=${this.service}
          .recaptchaManager=${this.recaptchaManager}
          .resizeObserver=${this.resizeObserver}
        ></ia-feature-feedback>

        <ia-feature-feedback-survey
          slot="demo"
          showButtonThumbs
          showQuestionNumbers
          .surveyIdentifier=${Se}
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
            ${this.submissionLog.length?this.submissionLog.map(e=>c`<li>${e}</li>`):c`<li>None yet.</li>`}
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
    `}static get styles(){return i`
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
    `}};D([S()],T.prototype,"failSubmissions",2);D([S()],T.prototype,"submissionLog",2);T=D([k("ia-feature-feedback-story")],T);export{T as IAFeatureFeedbackStory};
