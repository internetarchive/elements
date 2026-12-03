import{i as p,n as a,b as l,A as b,D as h,a as v,c as g}from"./index-DuNWL4xg.js";import{t as y}from"./theme-styles-BNr8afkV.js";import"./ia-status-indicator-xW0Yd_8d.js";import"./localized-decorator-DbEXlYlF.js";import"./mediatype-web-ndFone-w.js";var m=Object.defineProperty,f=Object.getOwnPropertyDescriptor,o=(t,e,i,s)=>{for(var n=s>1?void 0:s?f(e,i):e,c=t.length-1,d;c>=0;c--)(d=t[c])&&(n=(s?d(e,i,n):d(n))||n);return s&&n&&m(e,i,n),n};const x=[["role","role"],["ariaChecked","aria-checked"],["ariaDisabled","aria-disabled"],["ariaHasPopup","aria-haspopup"],["ariaExpanded","aria-expanded"],["ariaBusy","aria-busy"],["ariaCurrent","aria-current"]],u={ariachecked:"ariaChecked",ariadisabled:"ariaDisabled",ariahaspopup:"ariaHasPopup",ariaexpanded:"ariaExpanded",ariabusy:"ariaBusy",ariacurrent:"ariaCurrent"},k=new Set(["checkbox","switch","radio","menuitemcheckbox","menuitemradio"]);let r=class extends p{constructor(){super(...arguments),this.mode="primary",this.loading=!1,this.disabled=!1,this.loadingText="",this.type="button",this.openLinksNewTab=!1,this.role=null,this.ariaChecked=null,this.ariaDisabled=null,this.ariaHasPopup=null,this.ariaExpanded=null,this.ariaBusy=null,this.ariaCurrent=null,this.disclosure=!1,this.description=""}static get observedAttributes(){return[...super.observedAttributes,...Object.keys(u)]}attributeChangedCallback(t,e,i){if(super.attributeChangedCallback(t,e,i),!Object.prototype.hasOwnProperty.call(u,t))return;const s=u[t];this[s]=i===""?"true":i}render(){const t=this.href?l`<a
          href=${this.href}
          target=${this.openLinksNewTab?"_blank":"_self"}
          >${this.buttonTemplate}</a
        >`:this.buttonTemplate;return l`${t}${this.descriptionTemplate}<slot
        name="hidden-button"
      ></slot>`}willUpdate(t){t.has("type")&&this.setButtonTypeEmulation()}updated(t){super.updated(t);const e=this.shadowRoot?.querySelector("button");if(e)for(const[i,s]of x){const n=this.innerAriaValue(i);n===null?e.removeAttribute(s):e.setAttribute(s,n)}}innerAriaValue(t){const e=this[t];if(e!=null&&e!=="")return String(e);switch(t){case"ariaBusy":return this.loading?"true":null;case"ariaExpanded":return this.isDisclosure?"false":null;case"ariaChecked":return this.isCheckable?"false":null;default:return null}}get isDisclosure(){return this.disclosure||!!this.ariaHasPopup&&this.ariaHasPopup!=="false"}get isCheckable(){return!!this.role&&k.has(this.role)}get buttonTemplate(){return l`<button
      part="button"
      class=${this.mode}
      ?disabled=${this.disabled||this.loading}
      aria-describedby=${this.description?"description":b}
    >
      ${this.buttonTextTemplate}
    </button>`}get descriptionTemplate(){return this.description?l`<span id="description" hidden>${this.description}</span>`:b}get buttonTextTemplate(){return this.loading?this.loadingStateTemplate:l`<slot></slot>`}get loadingStateTemplate(){return l`
      <span class="loading-indicator" alt="Loading indicator">
        <ia-status-indicator mode="loading"></ia-status-indicator> ${this.loadingText}
      </span>
    `}setButtonTypeEmulation(){const t=this.querySelector("input.hidden-button");if(t){t.type=this.type;return}this.addHiddenButton(),this.addEventListener("click",this.handleComponentClick)}handleComponentClick(t){if(this.type==="button"||t instanceof CustomEvent&&t.detail.formActionsInProgress)return;this.querySelector("input.hidden-button").click()}addHiddenButton(){this.type!=="button"&&h(l`<input
        type=${this.type}
        class="hidden-button"
        style="display:none"
        slot="hidden-button"
        @click=${t=>this.handleFormActions(t)}
      />`,this)}handleFormActions(t){t.stopPropagation(),t.isTrusted&&this.dispatchEvent(new CustomEvent("click",{detail:{formActionsInProgress:!0}}))}static get styles(){return[y,v`
        :host {
          --primary-cta-text-color--: var(--primary-cta-text-color);
          --primary-cta-fill--: var(--primary-cta-fill);
          --primary-cta-border--: var(--primary-cta-border);

          --secondary-cta-text-color--: var(--secondary-cta-text-color);
          --secondary-cta-fill--: var(--secondary-cta-fill);
          --secondary-cta-border--: var(--secondary-cta-border);

          --danger-cta-text-color--: var(--danger-cta-text-color);
          --danger-cta-fill--: var(--danger-cta-fill);
          --danger-cta-border--: var(--danger-cta-border);

          --warning-cta-text-color--: var(--warning-cta-text-color);
          --warning-cta-fill--: var(--warning-cta-fill);
          --warning-cta-border--: var(--warning-cta-border);

          --disabled-cta-text-color--: var(--disabled-cta-text-color);
          --disabled-cta-fill--: var(--disabled-cta-fill);
          --disabled-cta-border--: var(--disabled-cta-border);

          --link-color--: var(--link-color);
          --color-danger--: var(--color-danger);

          --button-padding--: var(--button-padding);
          --button-width--: var(--button-width);
          --button-height--: var(--button-height);
          --button-border-width--: var(--button-border-width);
          --button-border-radius--: var(--button-border-radius);
          --base-font-family--: var(--base-font-family);
          --font-size-standard--: var(--font-size-standard);

          --ia-button-transition--: var(
            --ia-button-transition,
            all 0.1s ease 0s
          );

          --ia-button-custom-text-color--: var(
            --ia-button-custom-text-color,
            var(--primary-cta-text-color--)
          );
          --ia-button-custom-fill--: var(
            --ia-button-custom-fill,
            var(--primary-cta-fill--)
          );
          --ia-button-custom-border--: var(
            --ia-button-custom-border,
            var(--primary-cta-border--)
          );
          --ia-button-custom-active-text-color--: var(
            --ia-button-custom-active-text-color,
            var(--ia-button-custom-text-color--)
          );
          --ia-button-custom-active-fill--: var(
            --ia-button-custom-active-fill,
            var(--ia-button-custom-fill--)
          );
          --ia-button-custom-active-border--: var(
            --ia-button-custom-active-border,
            var(--ia-button-custom-border--)
          );

          display: inline-block; /* keeps host sized to button */
        }

        button {
          font-family: var(--base-font-family--);
          font-size: var(--font-size-standard--);
          height: var(--button-height--);
          min-height: var(--button-height--);
          width: var(--button-width--);
          padding: var(--button-padding--);
          border-width: var(--button-border-width--);
          border-radius: var(--button-border-radius--);
          transition: var(--ia-button-transition--);

          outline-color: currentColor;
          cursor: pointer;
          line-height: normal;
          border-style: solid;
          white-space: nowrap;
          appearance: auto;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          vertical-align: middle;
          outline-offset: -4px;
          user-select: none;
          text-decoration: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          -o-user-select: none;
        }

        a {
          text-decoration: none;
        }

        button:disabled,
        button.disabled {
          cursor: not-allowed;
          color: var(--disabled-cta-text-color--);
          background-color: var(--disabled-cta-fill--);
          border: 1px solid var(--disabled-cta-border--);
          opacity: 0.5;
        }

        button:enabled:hover {
          opacity: 0.9;
        }

        button:focus-visible {
          opacity: 0.8;
          outline-style: double;
        }

        button:active {
          opacity: 0.7;
        }

        button.primary {
          color: var(--primary-cta-text-color--);
          background-color: var(--primary-cta-fill--);
          border-color: var(--primary-cta-border--);
        }

        button.secondary {
          color: var(--secondary-cta-text-color--);
          background-color: var(--secondary-cta-fill--);
          border-color: var(--secondary-cta-border--);
        }

        button.danger {
          color: var(--danger-cta-text-color--);
          background-color: var(--danger-cta-fill--);
          border-color: var(--danger-cta-border--);
        }

        button.warning {
          color: var(--warning-cta-text-color--);
          background-color: var(--warning-cta-fill--);
          border-color: var(--warning-cta-border--);
        }

        button.transparent {
          color: inherit;
          border-width: 0;
          background-color: transparent;
          border-color: transparent;
        }

        button.custom {
          color: var(--ia-button-custom-text-color--);
          background-color: var(--ia-button-custom-fill--);
          border-color: var(--ia-button-custom-border--);
        }

        button.custom:enabled:is(:hover, :focus, :active, .active) {
          color: var(--ia-button-custom-active-text-color--);
          background-color: var(--ia-button-custom-active-fill--);
          border-color: var(--ia-button-custom-active-border--);
        }

        :host(.fit-content) button {
          padding: 0;
          height: fit-content;
        }

        button.link:enabled:hover,
        button.danger-link:enabled:hover {
          text-decoration: underline;
        }

        button.link,
        button.danger-link {
          margin: 0;
          border: 0;
          appearance: none;
          background: none;
          text-decoration: none;
          cursor: pointer;
          padding: 0;
        }

        button.link {
          color: var(--link-color--);
        }

        button.danger-link {
          color: var(--color-danger--);
        }

        .loading-indicator {
          display: flex;
          flex-direction: row;
          gap: 0.5rem;
          align-items: center;
        }

        ia-status-indicator {
          --ia-theme-primary-text-color: currentColor;
        }
      `]}};r.shadowRootOptions={...p.shadowRootOptions,delegatesFocus:!0};o([a({type:String})],r.prototype,"mode",2);o([a({type:Boolean})],r.prototype,"loading",2);o([a({type:Boolean})],r.prototype,"disabled",2);o([a({type:String})],r.prototype,"loadingText",2);o([a({type:String,reflect:!0})],r.prototype,"type",2);o([a({type:String})],r.prototype,"href",2);o([a({type:Boolean})],r.prototype,"openLinksNewTab",2);o([a({attribute:!1})],r.prototype,"role",2);o([a({attribute:!1})],r.prototype,"ariaChecked",2);o([a({attribute:!1})],r.prototype,"ariaDisabled",2);o([a({attribute:!1})],r.prototype,"ariaHasPopup",2);o([a({attribute:!1})],r.prototype,"ariaExpanded",2);o([a({attribute:!1})],r.prototype,"ariaBusy",2);o([a({attribute:!1})],r.prototype,"ariaCurrent",2);o([a({type:Boolean})],r.prototype,"disclosure",2);o([a({type:String})],r.prototype,"description",2);r=o([g("ia-button")],r);export{r as IAButton};
