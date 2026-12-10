import{i as b,n as o,b as l,A as u,D as p,a as h,c as y}from"./index-Nv1MTNig.js";import{t as v}from"./theme-styles-DBndi5GM.js";import"./ia-status-indicator-C-Po-LnE.js";import"./site-CUYmjBxL.js";/* empty css             */import"./localized-decorator-DVv7kyWN.js";import"./mediatype-web-ChT4zE8e.js";var m=Object.defineProperty,g=Object.getOwnPropertyDescriptor,r=(a,e,d,s)=>{for(var i=s>1?void 0:s?g(e,d):e,n=a.length-1,c;n>=0;n--)(c=a[n])&&(i=(s?c(e,d,i):c(i))||i);return s&&i&&m(e,d,i),i};const f=[["role","role"],["ariaChecked","aria-checked"],["ariaDisabled","aria-disabled"],["ariaHasPopup","aria-haspopup"],["ariaExpanded","aria-expanded"],["ariaBusy","aria-busy"],["ariaCurrent","aria-current"]];let t=class extends b{constructor(){super(...arguments),this.mode="primary",this.loading=!1,this.disabled=!1,this.loadingText="",this.type="button",this.openLinksNewTab=!1,this.role=null,this.ariaChecked=null,this.ariaDisabled=null,this.ariaHasPopup=null,this.ariaExpanded=null,this.ariaBusy=null,this.ariaCurrent=null,this.ariaCheckedAttr=!1,this.ariaDisabledAttr=!1,this.ariaExpandedAttr=!1,this.ariaBusyAttr=!1,this.ariaCurrentAttr=!1,this.description=""}render(){const a=this.href?l`<a
          href=${this.href}
          target=${this.openLinksNewTab?"_blank":"_self"}
          >${this.buttonTemplate}</a
        >`:this.buttonTemplate;return l`${a}${this.descriptionTemplate}<slot
        name="hidden-button"
      ></slot>`}willUpdate(a){a.has("type")&&this.setButtonTypeEmulation()}updated(a){super.updated(a);const e=this.shadowRoot?.querySelector("button");if(!e)return;const d={ariaChecked:this.ariaCheckedAttr,ariaDisabled:this.ariaDisabledAttr,ariaExpanded:this.ariaExpandedAttr,ariaBusy:this.ariaBusyAttr,ariaCurrent:this.ariaCurrentAttr};for(const[s,i]of f){const n=this[s];n!=null&&n!==""?e.setAttribute(i,String(n)):d[s]?e.setAttribute(i,"true"):e.removeAttribute(i)}}get buttonTemplate(){return l`<button
      part="button"
      class=${this.mode}
      ?disabled=${this.disabled||this.loading}
      aria-describedby=${this.description?"description":u}
    >
      ${this.buttonTextTemplate}
    </button>`}get descriptionTemplate(){return this.description?l`<span id="description" hidden>${this.description}</span>`:u}get buttonTextTemplate(){return this.loading?this.loadingStateTemplate:l`<slot></slot>`}get loadingStateTemplate(){return l`
      <span class="loading-indicator" alt="Loading indicator">
        <ia-status-indicator mode="loading"></ia-status-indicator> ${this.loadingText}
      </span>
    `}setButtonTypeEmulation(){const a=this.querySelector("input.hidden-button");if(a){a.type=this.type;return}this.addHiddenButton(),this.addEventListener("click",this.handleComponentClick)}handleComponentClick(a){if(this.type==="button"||a instanceof CustomEvent&&a.detail.formActionsInProgress)return;this.querySelector("input.hidden-button").click()}addHiddenButton(){this.type!=="button"&&p(l`<input
        type=${this.type}
        class="hidden-button"
        style="display:none"
        slot="hidden-button"
        @click=${a=>this.handleFormActions(a)}
      />`,this)}handleFormActions(a){a.stopPropagation(),a.isTrusted&&this.dispatchEvent(new CustomEvent("click",{detail:{formActionsInProgress:!0}}))}static get styles(){return[v,h`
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
          gap: 0.8rem;
          align-items: center;
        }

        ia-status-indicator {
          --ia-theme-primary-text-color: currentColor;
        }
      `]}};t.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};r([o({type:String})],t.prototype,"mode",2);r([o({type:Boolean})],t.prototype,"loading",2);r([o({type:Boolean})],t.prototype,"disabled",2);r([o({type:String})],t.prototype,"loadingText",2);r([o({type:String,reflect:!0})],t.prototype,"type",2);r([o({type:String})],t.prototype,"href",2);r([o({type:Boolean})],t.prototype,"openLinksNewTab",2);r([o({attribute:!1})],t.prototype,"role",2);r([o({attribute:!1})],t.prototype,"ariaChecked",2);r([o({attribute:!1})],t.prototype,"ariaDisabled",2);r([o({attribute:!1})],t.prototype,"ariaHasPopup",2);r([o({attribute:!1})],t.prototype,"ariaExpanded",2);r([o({attribute:!1})],t.prototype,"ariaBusy",2);r([o({attribute:!1})],t.prototype,"ariaCurrent",2);r([o({type:Boolean,attribute:"ariachecked"})],t.prototype,"ariaCheckedAttr",2);r([o({type:Boolean,attribute:"ariadisabled"})],t.prototype,"ariaDisabledAttr",2);r([o({type:Boolean,attribute:"ariaexpanded"})],t.prototype,"ariaExpandedAttr",2);r([o({type:Boolean,attribute:"ariabusy"})],t.prototype,"ariaBusyAttr",2);r([o({type:Boolean,attribute:"ariacurrent"})],t.prototype,"ariaCurrentAttr",2);r([o({type:String})],t.prototype,"description",2);t=r([y("ia-button")],t);export{t as IAButton};
