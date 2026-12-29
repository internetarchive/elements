import{w,r as d,i as X,b as l,m as a,A as f,a as t,l as _,n as p,e as m,c as j}from"./index-Cv9MPoxc.js";import{l as I}from"./localized-decorator-DfB8vvty.js";const h=w`
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="m51.5960452 0c5.420012 0 6.7920618 2.72313378 8.1300179 9.28391016 2.9793915 19.21608984-2.9793915 28.94849474 0 31.58229234 1.2215505 1.079857 1.8678662.7924226 3.2997314.0773518l.2153069-.1075882c2.1016905-1.0490161 5.8499713-2.8359661 14.9013153-2.8359661l2.3393989.00075c14.0694555.01425 14.2569231.29925 18.0062757 5.99925 0 3.2648986.9924719 9.5-3.9698878 9.5 4.9623597 0 7.9397755 15.5 0 15.5 7.9397755 0 6.9473035 15.5-.9924719 15.5 7.9397754 0 5.9548316 12 2.9774158 13-1.1342536.5714286-1.9876793 1.0011812-2.627102 1.3222794l-.3279542.1645673c-1.5889262.796641-1.5747062.7780161-1.4530457.6832252l.0244872-.0190992c.0041709-.0032756.0083532-.0065808.0124967-.0098908l.0239934-.0197196c.1060465-.0904428.1029348-.1457697-1.111471.3786377h-55.0821921c-3.3082398-3.0266004-4.9623597-5.0266004-4.9623597-6v-33.4737525c5.5882429-8.3508317 10.6469206-21.2754909 15.1760333-38.7739777v-17.92948326c0-2.54852436 1.8066707-3.82278654 5.4200119-3.82278654zm-27.5960452 56c2.209139 0 4 1.790861 4 4v36c0 2.209139-1.790861 4-4 4h-20c-2.209139 0-4-1.790861-4-4v-36c0-2.209139 1.790861-4 4-4z" fill-rule="evenodd"/></svg>`,b=w`
<svg viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg">
  <path d="m51.5960452 0c5.420012 0 6.7920618 2.72313378 8.1300179 9.28391016 2.9793915 19.21608984-2.9793915 28.94849474 0 31.58229234 1.2215505 1.079857 1.8678662.7924226 3.2997314.0773518l.2153069-.1075882c2.1016905-1.0490161 5.8499713-2.8359661 14.9013153-2.8359661l2.3393989.00075c14.0694555.01425 14.2569231.29925 18.0062757 5.99925 0 3.2648986.9924719 9.5-3.9698878 9.5 4.9623597 0 7.9397755 15.5 0 15.5 7.9397755 0 6.9473035 15.5-.9924719 15.5 7.9397754 0 5.9548316 12 2.9774158 13-1.1342536.5714286-1.9876793 1.0011812-2.627102 1.3222794l-.3279542.1645673c-1.5889262.796641-1.5747062.7780161-1.4530457.6832252l.0244872-.0190992c.0041709-.0032756.0083532-.0065808.0124967-.0098908l.0239934-.0197196c.1060465-.0904428.1029348-.1457697-1.111471.3786377h-55.0821921c-3.3082398-3.0266004-4.9623597-5.0266004-4.9623597-6v-33.4737525c5.5882429-8.3508317 10.6469206-21.2754909 15.1760333-38.7739777v-17.92948326c0-2.54852436 1.8066707-3.82278654 5.4200119-3.82278654zm-27.5960452 56c2.209139 0 4 1.790861 4 4v36c0 2.209139-1.790861 4-4 4h-20c-2.209139 0-4-1.790861-4-4v-36c0-2.209139 1.790861-4 4-4z" fill-rule="evenodd" transform="matrix(-1 0 0 -1 100 100)"/>
</svg>
`;var N=Object.defineProperty,K=Object.getOwnPropertyDescriptor,r=(e,i,s,c)=>{for(var n=c>1?void 0:c?K(i,s):i,u=e.length-1,v;u>=0;u--)(v=e[u])&&(n=(c?v(i,s,n):v(n))||n);return c&&n&&N(i,s,n),n};let o=class extends X{constructor(){super(...arguments),this.displayMode="button",this.isOpen=!1,this.processing=!1,this.popupTopX=0,this.popupTopY=0,this.voteSubmitted=!1,this.voteNeedsChoosing=!1,this.resizingElement=document.body}render(){return l`
      <div id="container">
        ${this.displayMode==="vote-prompt"?this.votePromptDisplay:this.singleButtonDisplay}
      </div>
    `}firstUpdated(){this.boundEscapeListener=this.handleEscape.bind(this),this.boundScrollListener=this.handleScroll.bind(this)}updated(e){if(e.has("vote")&&this.vote&&(this.error=void 0,this.voteNeedsChoosing=!1),e.has("resizeObserver")){const i=e.get("resizeObserver");this.disconnectResizeObserver(i)}}handleResize(){this.isOpen&&this.positionPopup()}handleScroll(){this.isOpen&&this.positionPopup()}disconnectedCallback(){super.disconnectedCallback(),this.removeEscapeListener(),this.stopScrollObserver(),this.disconnectResizeObserver(this.resizeObserver)}disconnectResizeObserver(e){(e??this.resizeObserver)?.removeObserver({handler:this,target:this.resizingElement})}setupResizeObserver(){this.resizeObserver&&this.resizeObserver.addObserver({handler:this,target:this.resizingElement})}async setupRecaptcha(){this.recaptchaManager&&(this.recaptchaWidget=await this.recaptchaManager.getRecaptchaWidget())}resetState(){this.vote=void 0,this.voteSubmitted=!1,this.error=void 0,this.voteNeedsChoosing=!1,this.comments.value=""}async showPopup(){this.voteSubmitted&&this.displayMode==="button"||(this.setupResizeObserver(),this.setupScrollObserver(),this.setupEscapeListener(),this.positionPopup(),this.isOpen=!0,await this.setupRecaptcha())}closePopup(){this.disconnectResizeObserver(),this.stopScrollObserver(),this.removeEscapeListener(),this.isOpen=!1}positionPopup(){const e=this.container.getBoundingClientRect(),i=this.popup.getBoundingClientRect(),s=window.innerWidth,c=window.innerHeight,n=s/2,u=c/2;e.left<n?this.popupTopX=e.right-20:this.popupTopX=e.left+20-i.width,this.popupTopX=Math.max(0,this.popupTopX),this.popupTopX+i.width>s&&(this.popupTopX=s-i.width),e.top<u?this.popupTopY=e.bottom-10:this.popupTopY=e.top+10-i.height}handleEscape(e){e.key==="Escape"&&this.cancel(e)}setupEscapeListener(){document.addEventListener("keyup",this.boundEscapeListener)}removeEscapeListener(){document.removeEventListener("keyup",this.boundEscapeListener)}setupScrollObserver(){document.addEventListener("scroll",this.boundScrollListener)}stopScrollObserver(){document.removeEventListener("scroll",this.boundScrollListener)}get singleButtonDisplay(){return l`
      <button
        id="beta-button"
        @click=${this.showPopup}
        tabindex="0"
        ?disabled=${this.disabled}
      >
        <span id="button-text">${this.buttonText??a("Beta")}</span>
        <span
          class="beta-button-thumb upvote-button ${this.voteSubmitted?this.upvoteButtonClass:""}"
          >${h}</span
        >
        <span
          class="beta-button-thumb downvote-button ${this.voteSubmitted?this.downvoteButtonClass:""}"
          id="beta-button-thumb-down"
          >${b}</span
        >
      </button>
      ${this.popupTemplate}
    `}get votePromptDisplay(){return l`
      <form
        @submit=${this.submit}
        ?disabled=${this.processing||this.voteSubmitted}
      >
        <div class="prompt">
          <span class="prompt-text">${this.promptText}</span>
          <label
            tabindex="0"
            role="button"
            aria-pressed=${this.upvoteSelected}
            @keyup=${this.upvoteKeypressed}
            class="vote-button upvote-button ${this.upvoteButtonClass}"
          >
            <input
              type="radio"
              name="vote"
              value="up"
              @click=${this.upvoteButtonSelected}
              ?checked=${this.upvoteSelected}
            />
            ${h}
          </label>

          <label
            tabindex="0"
            role="button"
            aria-pressed=${this.downvoteSelected}
            @keyup=${this.downvoteKeypressed}
            class="vote-button downvote-button ${this.downvoteButtonClass}"
          >
            <input
              type="radio"
              name="vote"
              value="down"
              @click=${this.downvoteButtonSelected}
              ?checked=${this.downvoteSelected}
            />
            ${b}
          </label>
          <button id="comment-button" type="button" @click=${this.showPopup}>
            ${a("Leave a comment")}
          </button>
        </div>
      </form>
      ${this.popupTemplate}
    `}get popupTemplate(){return l`
      <div
        id="popup-background"
        class=${this.isOpen?"open":"closed"}
        @click=${this.backgroundClicked}
        @keyup=${this.backgroundClicked}
      >
        <div
          id="popup"
          style="left: ${this.popupTopX}px; top: ${this.popupTopY}px"
        >
          <form
            @submit=${this.submit}
            id="form"
            ?disabled=${this.processing||this.voteSubmitted}
          >
            <div class="prompt">
              <div class="prompt-text">${this.promptText}</div>
              <label
                tabindex="0"
                role="button"
                aria-pressed=${this.upvoteSelected}
                @click=${this.upvoteButtonSelected}
                @keyup=${this.upvoteKeypressed}
                class="vote-button upvote-button ${this.upvoteButtonClass} ${this.chooseVoteErrorClass}"
              >
                <input
                  type="radio"
                  name="vote"
                  value="up"
                  @click=${this.upvoteButtonSelected}
                  ?checked=${this.upvoteSelected}
                />
                ${h}
              </label>

              <label
                tabindex="0"
                role="button"
                aria-pressed=${this.downvoteSelected}
                @click=${this.downvoteButtonSelected}
                @keyup=${this.downvoteKeypressed}
                class="vote-button downvote-button ${this.downvoteButtonClass} ${this.chooseVoteErrorClass}"
              >
                <input
                  type="radio"
                  name="vote"
                  value="down"
                  @click=${this.downvoteButtonSelected}
                  ?checked=${this.downvoteSelected}
                />
                ${b}
              </label>
            </div>
            <div>
              <textarea
                placeholder=${a("Comments (optional)")}
                id="comments"
                tabindex="0"
                ?disabled=${this.processing}
              ></textarea>
            </div>
            ${this.errorTemplate}
            <div id="actions">
              <button
                @click=${this.cancel}
                id="cancel-button"
                class="cta-button"
                tabindex="0"
                ?disabled=${this.processing}
              >
                ${a("Cancel")}
              </button>
              <input
                type="submit"
                id="submit-button"
                class="cta-button"
                .value=${this.processing?a("Submitting..."):a("Submit feedback")}
                tabindex="0"
                ?disabled=${this.processing}
              />
            </div>
          </form>
        </div>
      </div>
    `}get errorTemplate(){const{error:e}=this;if(!e)return f;const i=e.kind==="noVote"?a("Please select a vote."):a("There was an error submitting your feedback."),s=e.kind==="submitFailed"&&e.detail!==void 0?l`<br />${a("Error: ")}${e.detail}`:f;return l`<div id="error">${i}${s}</div>`}get promptText(){return this.prompt??a("Do you find this feature useful?")}get upvoteSelected(){return this.vote==="up"}get downvoteSelected(){return this.vote==="down"}upvoteKeypressed(e){(e.key==="Enter"||e.key===" ")&&this.upvoteButtonSelected()}downvoteKeypressed(e){(e.key==="Enter"||e.key===" ")&&this.downvoteButtonSelected()}upvoteButtonSelected(){this.processing||this.voteSubmitted||(this.vote=this.vote==="up"?void 0:"up",this.handleButtonSelection())}downvoteButtonSelected(){this.processing||this.voteSubmitted||(this.vote=this.vote==="down"?void 0:"down",this.handleButtonSelection())}async handleButtonSelection(){this.isOpen||(await this.setupRecaptcha(),this.submit())}get chooseVoteErrorClass(){return this.voteNeedsChoosing?"error":""}get upvoteButtonClass(){switch(this.vote){case"up":return"selected";case"down":return"unselected";default:return"noselection"}}get downvoteButtonClass(){switch(this.vote){case"up":return"unselected";case"down":return"selected";default:return"noselection"}}backgroundClicked(e){e.target instanceof Node&&(this.popup?.contains(e.target)||this.cancel(e))}cancel(e){e.preventDefault(),this.closePopup(),this.voteSubmitted||this.resetState()}async submit(e){if(e?.preventDefault(),!this.vote){this.voteNeedsChoosing=!0,this.error={kind:"noVote"};return}if(!this.featureIdentifier)throw new Error("featureIdentifier is required");if(!this.featureFeedbackService)throw new Error("featureFeedbackService is required");if(!this.recaptchaWidget)throw new Error("recaptchaWidget is required");const i=this.isOpen;this.processing=!0;try{const s=await this.recaptchaWidget.execute();(await this.featureFeedbackService.submitFeedback({featureIdentifier:this.featureIdentifier,vote:this.vote,comments:this.comments.value,recaptchaToken:s})).success?(this.voteSubmitted=!0,i&&this.closePopup()):this.error={kind:"submitFailed"}}catch(s){this.error={kind:"submitFailed",detail:s instanceof Error?s.message:String(s)}}this.processing=!1}static get styles(){const e=t`var(--featureFeedbackBlueColor, var(--ia-color-action-primary-fill--))`,i=t`var(--featureFeedbackDarkGrayColor, var(--ia-color-border-strong--))`,s=t`var(--defaultColorSvgFilter, invert(43%) sepia(5%) saturate(0%) hue-rotate(352deg) brightness(89%) contrast(88%))`,c=t`var(--featureFeedbackBackdropZindex, 5)`,n=t`var(--featureFeedbackModalZindex, 6)`,u=t`var(--featureFeedbackPopupBorderColor, ${e})`,v=t`var(--featureFeedbackSubmitButtonColor, ${e})`,y=t`var(--featureFeedbackBetaButtonBorderColor, ${e})`,$=t`var(--featureFeedbackBetaButtonTextColor, ${e})`,k=t`var(--featureFeedbackBetaButtonBackground, none)`,S=t`var(--featureFeedbackBetaButtonSvgFilter, ${s})`,x=t`var(--featureFeedbackCancelButtonColor, var(--ia-color-palette-gray-700--))`,C=t`var(--featureFeedbackPopupBlockerColor, var(--ia-color-surface-scrim--))`,B=t`var(--featureFeedbackPopupBackgroundColor, var(--ia-color-surface-sunken--))`,z=t`var(--featureFeedbackPromptFontWeight, bold)`,F=t`var(--featureFeedbackPromptFontSize, var(--ia-font-size-md--))`,O=t`var(--featureFeedbackCommentButtonFontWeight, normal)`,T=t`var(--featureFeedbackCommentButtonFontSize, var(--ia-font-size-md--))`,E=t`var(--defaultColor, ${i});`,P=t`var(--defaultColorSvgFilter, ${s});`,R=t`var(--upvoteColor, var(--ia-color-status-success--));`,L=t`var(--upvoteColorSvgFilter, invert(32%) sepia(61%) saturate(448%) hue-rotate(113deg) brightness(99%) contrast(91%));`,W=t`var(--downvoteColor, var(--ia-color-status-danger--));`,D=t`var(--downvoteColorSvgFilter, invert(10%) sepia(66%) saturate(7048%) hue-rotate(353deg) brightness(95%) contrast(90%));`,M=t`var(--unselectedColor, var(--ia-color-border-default--));`,g=t`var(--unselectedColorSvgFilter, invert(100%) sepia(0%) saturate(107%) hue-rotate(138deg) brightness(89%) contrast(77%));`;return[_,t`
        #container {
          display: inline-block;
        }

        #beta-button {
          font-size: var(--ia-font-size-sm--);
          font-weight: bold;
          font-style: italic;
          color: ${$};
          background: ${k};
          border: var(--ia-size-border-width--) solid ${y};
          border-radius: var(--ia-radius-default--);
          padding: 1px var(--ia-space-1--);
        }

        .beta-button-thumb svg {
          height: var(--ia-size-icon-xs--);
          width: var(--ia-size-icon-xs--);
          filter: ${S};
        }

        .beta-button-thumb.unselected svg {
          filter: ${g};
        }

        #error {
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
          z-index: ${c};
          background-color: ${C};
          overflow: hidden;
        }

        #popup-background.closed {
          visibility: hidden;
          top: -100%;
          left: -100%;
        }

        #popup {
          position: absolute;
          padding: var(--ia-space-2--);
          background-color: ${B};
          border: var(--ia-size-border-width--) ${u} solid;
          border-radius: var(--ia-radius-default--);
          box-shadow: var(--ia-shadow-overlay--);
          z-index: ${n};
          max-width: 300px;
          margin-left: var(--ia-space-2--);
          margin-right: var(--ia-space-2--);
        }

        button,
        input,
        a,
        textarea {
          font-family: inherit;
        }

        button,
        input[type='submit'] {
          background: none;
          cursor: pointer;
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          border: none;
        }

        button:disabled,
        input[type='submit']:disabled {
          cursor: default;
          opacity: 0.5;
        }

        #form > div {
          margin-bottom: var(--ia-space-2--);
        }

        #form > div:last-child {
          margin-bottom: 0;
        }

        .prompt {
          display: flex;
          align-items: center;
          font-size: ${F};
          font-weight: ${z};
        }

        .prompt > label {
          flex: none;
          cursor: pointer;
        }

        .prompt-text {
          text-align: left;
        }

        #comments {
          width: 100%;
          height: var(--ia-size-control-xl--);
          background-color: var(--ia-color-surface-raised--);
          border: var(--ia-size-border-width--) var(--ia-color-border-strong--)
            solid;
          border-radius: var(--ia-radius-default--);
          padding: var(--ia-space-1--);
          -webkit-box-sizing: border-box;
          -moz-box-sizing: border-box;
          box-sizing: border-box;
          resize: none;
        }

        #comments::placeholder {
          color: var(--ia-color-text-secondary--);
        }

        #actions {
          display: flex;
          justify-content: center;
        }

        .cta-button {
          color: var(--ia-color-action-primary-text--);
          font-size: var(--ia-font-size-md--);
          border-radius: var(--ia-radius-default--);
          height: var(--ia-size-control-sm--);
          margin: 0;
        }

        #cancel-button {
          background-color: ${x};
        }

        #submit-button {
          background-color: ${v};
          margin-left: var(--ia-space-2--);
        }

        .vote-button {
          background-color: var(--ia-color-action-secondary-fill--);
          border: var(--ia-size-border-width--) solid
            var(--ia-color-action-secondary-border--);
          border-radius: var(--ia-radius-sm--);
          padding: 0;
          width: var(--ia-size-control-sm--);
          height: var(--ia-size-control-sm--);
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-left: var(--ia-space-2--);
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
          border-color: ${E};
        }

        .vote-button.noselection svg {
          filter: ${P};
        }

        .vote-button.unselected {
          border-color: ${M};
        }

        .vote-button.unselected svg {
          filter: ${g};
        }

        .upvote-button.selected {
          border-color: ${R};
        }

        .upvote-button.selected svg {
          filter: ${L};
        }

        .downvote-button.selected {
          border-color: ${W};
        }

        .downvote-button.selected svg {
          filter: ${D};
        }

        .vote-button.error {
          box-shadow: 0 0 4px var(--ia-color-status-danger--);
        }

        form[disabled] .vote-button.unselected {
          cursor: not-allowed;
        }

        #comment-button {
          color: var(--ia-color-text-link--);
          font-weight: ${O};
          font-size: ${T};
        }
        #comment-button:not([disabled]):hover,
        #comment-button:not([disabled]):active {
          text-decoration: underline;
        }
      `]}};r([p({type:String})],o.prototype,"featureIdentifier",2);r([p({type:String})],o.prototype,"prompt",2);r([p({type:String})],o.prototype,"buttonText",2);r([p({type:String})],o.prototype,"displayMode",2);r([p({type:Object})],o.prototype,"recaptchaManager",2);r([p({type:Object})],o.prototype,"resizeObserver",2);r([p({type:Boolean})],o.prototype,"disabled",2);r([p({type:Object})],o.prototype,"featureFeedbackService",2);r([d()],o.prototype,"isOpen",2);r([d()],o.prototype,"processing",2);r([d()],o.prototype,"popupTopX",2);r([d()],o.prototype,"popupTopY",2);r([d()],o.prototype,"vote",2);r([d()],o.prototype,"voteSubmitted",2);r([d()],o.prototype,"error",2);r([d()],o.prototype,"voteNeedsChoosing",2);r([d()],o.prototype,"recaptchaWidget",2);r([m("#container")],o.prototype,"container",2);r([m("#popup")],o.prototype,"popup",2);r([m("#comments")],o.prototype,"comments",2);o=r([j("ia-feature-feedback"),I()],o);const Z=Object.freeze(Object.defineProperty({__proto__:null,get IAFeatureFeedback(){return o}},Symbol.toStringTag,{value:"Module"}));export{b as a,Z as i,h as t};
