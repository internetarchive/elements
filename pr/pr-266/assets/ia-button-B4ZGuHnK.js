import{i as p,n as i,b as d,A as b,D as h,a as f,c as g}from"./index-v0WN_AN4.js";import{t as y}from"./theme-styles-BKJ3W7vJ.js";import"./ia-status-indicator-Dy166GMp.js";import"./localized-decorator-CYBQJgg3.js";import"./mediatype-web-DHO9XlrA.js";var v=Object.defineProperty,m=Object.getOwnPropertyDescriptor,o=(t,r,n,s)=>{for(var e=s>1?void 0:s?m(r,n):r,c=t.length-1,u;c>=0;c--)(u=t[c])&&(e=(s?u(r,n,e):u(e))||e);return s&&e&&v(r,n,e),e};const x=[["role","role"],["ariaChecked","aria-checked"],["ariaDisabled","aria-disabled"],["ariaHasPopup","aria-haspopup"],["ariaExpanded","aria-expanded"],["ariaBusy","aria-busy"],["ariaCurrent","aria-current"]],k=["ariaChecked","ariaDisabled","ariaExpanded","ariaBusy","ariaCurrent"];function l(t,r){return t===!0?"true":t===!1?r?"false":null:t==null||t===""?null:String(t)}let a=class extends p{constructor(){super(),this.mode="primary",this.loading=!1,this.disabled=!1,this.loadingText="",this.type="button",this.openLinksNewTab=!1,this.role=null,this.ariaHasPopup=null,this._ariaChecked=null,this._ariaDisabled=null,this._ariaExpanded=null,this._ariaBusy=null,this._ariaCurrent=null,this._ariaBusyOff=!1,this.description="",this.upgradeAriaProperties()}set ariaChecked(t){const r=this._ariaChecked;this._ariaChecked=l(t,!0),this.requestUpdate("ariaChecked",r)}get ariaChecked(){return this._ariaChecked}set ariaDisabled(t){const r=this._ariaDisabled;this._ariaDisabled=l(t,!1),this.requestUpdate("ariaDisabled",r)}get ariaDisabled(){return this._ariaDisabled}set ariaExpanded(t){const r=this._ariaExpanded;this._ariaExpanded=l(t,!0),this.requestUpdate("ariaExpanded",r)}get ariaExpanded(){return this._ariaExpanded}set ariaBusy(t){const r=this._ariaBusy,n=this._ariaBusyOff;this._ariaBusy=l(t,!1),this._ariaBusyOff=t===!1,this.requestUpdate("ariaBusy",r),n!==this._ariaBusyOff&&this.requestUpdate()}get ariaBusy(){return this._ariaBusy}set ariaCurrent(t){const r=this._ariaCurrent;this._ariaCurrent=l(t,!1),this.requestUpdate("ariaCurrent",r)}get ariaCurrent(){return this._ariaCurrent}render(){const t=this.href?d`<a
          href=${this.href}
          target=${this.openLinksNewTab?"_blank":"_self"}
          >${this.buttonTemplate}</a
        >`:this.buttonTemplate;return d`${t}${this.descriptionTemplate}<slot
        name="hidden-button"
      ></slot>`}willUpdate(t){t.has("type")&&this.setButtonTypeEmulation()}updated(t){super.updated(t);const r=this.shadowRoot?.querySelector("button");if(r)for(const[n,s]of x){let e=l(this[n],!0);n==="ariaBusy"&&e===null&&this.loading&&!this._ariaBusyOff&&(e="true"),e===null?r.removeAttribute(s):r.setAttribute(s,e)}}upgradeAriaProperties(){for(const t of k){if(!Object.prototype.hasOwnProperty.call(this,t))continue;const r=Reflect.get(this,t);Reflect.deleteProperty(this,t),this[t]=r}}get buttonTemplate(){return d`<button
      part="button"
      class=${this.mode}
      ?disabled=${this.disabled||this.loading}
      aria-describedby=${this.description?"description":b}
    >
      ${this.buttonTextTemplate}
    </button>`}get descriptionTemplate(){return this.description?d`<span id="description" hidden>${this.description}</span>`:b}get buttonTextTemplate(){return this.loading?this.loadingStateTemplate:d`<slot></slot>`}get loadingStateTemplate(){return d`
      <span class="loading-indicator" alt="Loading indicator">
        <ia-status-indicator mode="loading"></ia-status-indicator> ${this.loadingText}
      </span>
    `}setButtonTypeEmulation(){const t=this.querySelector("input.hidden-button");if(t){t.type=this.type;return}this.addHiddenButton(),this.addEventListener("click",this.handleComponentClick)}handleComponentClick(t){if(this.type==="button"||t instanceof CustomEvent&&t.detail.formActionsInProgress)return;this.querySelector("input.hidden-button").click()}addHiddenButton(){this.type!=="button"&&h(d`<input
        type=${this.type}
        class="hidden-button"
        style="display:none"
        slot="hidden-button"
        @click=${t=>this.handleFormActions(t)}
      />`,this)}handleFormActions(t){t.stopPropagation(),t.isTrusted&&this.dispatchEvent(new CustomEvent("click",{detail:{formActionsInProgress:!0}}))}static get styles(){return[y,f`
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
      `]}};a.shadowRootOptions={...p.shadowRootOptions,delegatesFocus:!0};o([i({type:String})],a.prototype,"mode",2);o([i({type:Boolean})],a.prototype,"loading",2);o([i({type:Boolean})],a.prototype,"disabled",2);o([i({type:String})],a.prototype,"loadingText",2);o([i({type:String,reflect:!0})],a.prototype,"type",2);o([i({type:String})],a.prototype,"href",2);o([i({type:Boolean})],a.prototype,"openLinksNewTab",2);o([i({attribute:!1})],a.prototype,"role",2);o([i({attribute:!1})],a.prototype,"ariaHasPopup",2);o([i({type:String})],a.prototype,"description",2);a=o([g("ia-button")],a);export{a as IAButton};
