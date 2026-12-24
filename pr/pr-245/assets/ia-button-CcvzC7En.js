import{i as b,n as o,b as l,A as u,D as p,a as v,c as g}from"./index-CU3Q-uw4.js";import{o as m}from"./story-template-DLixM9WO.js";import{t as f}from"./theme-styles-DJld7oOH.js";import"./ia-status-indicator-C_YB04qn.js";import"./site-BKa10x65.js";/* empty css             */import"./syntax-highlighter-yeNd3t3D.js";import"./localized-decorator-DA3z94uq.js";import"./mediatype-web-MXkbclqS.js";var y=Object.defineProperty,w=Object.getOwnPropertyDescriptor,a=(e,r,d,c)=>{for(var i=c>1?void 0:c?w(r,d):r,n=e.length-1,s;n>=0;n--)(s=e[n])&&(i=(c?s(r,d,i):s(i))||i);return c&&i&&y(r,d,i),i};let h=!1;const k=[["role","role"],["ariaChecked","aria-checked"],["ariaDisabled","aria-disabled"],["ariaHasPopup","aria-haspopup"],["ariaExpanded","aria-expanded"],["ariaBusy","aria-busy"],["ariaCurrent","aria-current"]];let t=class extends b{constructor(){super(...arguments),this.mode="primary",this.size="md",this.loading=!1,this.disabled=!1,this.loadingText="",this.type="button",this.openLinksNewTab=!1,this.role=null,this.ariaChecked=null,this.ariaDisabled=null,this.ariaHasPopup=null,this.ariaExpanded=null,this.ariaBusy=null,this.ariaCurrent=null,this.ariaCheckedAttr=!1,this.ariaDisabledAttr=!1,this.ariaExpandedAttr=!1,this.ariaBusyAttr=!1,this.ariaCurrentAttr=!1,this.description="",this.handleInactiveClick=e=>{this.inactive&&(e.preventDefault(),e.stopPropagation())}}render(){return l`${this.href?this.linkTemplate:this.buttonTemplate}${this.descriptionTemplate}<slot name="hidden-button"></slot>`}willUpdate(e){e.has("mode")&&this.mode==="transparent"&&!h&&(h=!0,console.warn('ia-button: mode="transparent" is deprecated; use mode="ghost".')),e.has("type")&&this.setButtonTypeEmulation();const r=this.querySelector("input.hidden-button");r&&(r.disabled=this.inactive)}updated(e){super.updated(e);const r=this.shadowRoot?.querySelector('[part="button"]');if(!r)return;const d={ariaChecked:this.ariaCheckedAttr,ariaDisabled:this.ariaDisabledAttr,ariaExpanded:this.ariaExpandedAttr,ariaBusy:this.ariaBusyAttr,ariaCurrent:this.ariaCurrentAttr},c={ariaDisabled:this.inactive,ariaBusy:this.loading};for(const[i,n]of k){const s=this[i];c[i]?r.setAttribute(n,"true"):s!=null&&s!==""?r.setAttribute(n,String(s)):d[i]?r.setAttribute(n,"true"):r.removeAttribute(n)}this.href&&this.inactive&&!r.hasAttribute("role")&&r.setAttribute("role","link")}get inactive(){return this.disabled||this.loading}get classes(){return["button",this.mode==="transparent"?"ghost":this.mode,`size-${this.size}`,this.disabled?"is-disabled":"",this.loading?"is-loading":""].filter(Boolean).join(" ")}get buttonTemplate(){return l`<button
      part="button"
      class=${this.classes}
      aria-describedby=${this.description?"description":u}
      @click=${this.handleInactiveClick}
    >
      ${this.contentTemplate}
    </button>`}get linkTemplate(){return l`<a
      part="button"
      class=${this.classes}
      href=${this.inactive?u:this.href??""}
      tabindex=${this.inactive?"0":u}
      target=${this.openLinksNewTab?"_blank":"_self"}
      rel=${m(this.openLinksNewTab?"noopener":void 0)}
      aria-describedby=${this.description?"description":u}
      @click=${this.handleInactiveClick}
      >${this.contentTemplate}</a
    >`}get descriptionTemplate(){return this.description?l`<span id="description" hidden>${this.description}</span>`:u}get contentTemplate(){return l`
      <span class="label"><slot></slot></span>
      ${this.loading?this.loadingStateTemplate:u}
    `}get loadingStateTemplate(){return l`
      <span class="loading-indicator">
        <ia-status-indicator mode="loading"></ia-status-indicator>
        ${this.loadingText}
      </span>
    `}setButtonTypeEmulation(){const e=this.querySelector("input.hidden-button");if(e){e.type=this.type;return}this.addHiddenButton(),this.addEventListener("click",this.handleComponentClick)}handleComponentClick(e){if(this.type==="button"||this.inactive||e instanceof CustomEvent&&e.detail.formActionsInProgress)return;this.querySelector("input.hidden-button").click()}addHiddenButton(){this.type!=="button"&&p(l`<input
        type=${this.type}
        class="hidden-button"
        style="display:none"
        slot="hidden-button"
        @click=${e=>this.handleFormActions(e)}
      />`,this)}handleFormActions(e){e.stopPropagation(),e.isTrusted&&this.dispatchEvent(new CustomEvent("click",{detail:{formActionsInProgress:!0}}))}static get styles(){return[f,v`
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

          --donate-cta-text-color--: var(--donate-cta-text-color);
          --donate-cta-fill--: var(--donate-cta-fill);
          --donate-cta-border--: var(--donate-cta-border);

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

          /* Hover snaps; only the press moves. */
          --ia-button-transition--: var(
            --ia-button-transition,
            transform var(--ia-motion-duration-instant--)
              var(--ia-motion-easing-standard--)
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

        .button {
          --_height: var(--button-height--);
          /* A host's own height fits a layout it controls, so it stands on a
             touch screen too; the token heights get the 44px floor. */
          --_touch-min: var(
            --ia-theme-button-height,
            var(--ia-size-target-min--)
          );
          --_padding: var(--button-padding--);
          --_font-size: var(--font-size-standard--);
          --_press: var(--ia-motion-press-scale-default--);
          /* Hover and press lay this over the fill, so the label, icon and
             border keep their colors. A button with its own fill darkens on
             any surface. */
          --_state-color: var(--ia-color-hover-overlay-on-fill--);
          --_state-layer: linear-gradient(
            var(--_state-color),
            var(--_state-color)
          );

          /* The label and the loading indicator share one cell, so the
             button is as wide as the wider of the two. */
          display: inline-grid;
          grid-template-areas: 'stack';
          place-items: center;
          box-sizing: border-box;
          width: var(--button-width--);
          max-width: 100%;
          /* A minimum, not a height: a label longer than its container wraps
             inside the button instead of overflowing it. */
          min-height: var(--_height);
          margin: 0;
          padding: var(--_padding);
          border: var(--button-border-width--) solid transparent;
          border-radius: var(--button-border-radius--);
          background: none;
          color: inherit;

          font-family: var(--base-font-family--);
          font-size: var(--_font-size);
          font-weight: var(--ia-font-weight-regular--);
          line-height: var(--ia-font-line-height-tight--);
          text-align: center;
          text-decoration: none;
          /* break-word, not anywhere: anywhere also shrinks the host's
             min-content width, so a host in a tight flex row would break
             its label letter by letter. */
          overflow-wrap: break-word;
          text-wrap: balance;

          cursor: pointer;
          user-select: none;
          -webkit-user-select: none;
          transition: var(--ia-button-transition--);
        }

        .size-sm {
          --_height: var(--ia-size-control-sm--);
          --_touch-min: var(--ia-size-target-min--);
          --_padding: 0 var(--ia-space-4--);
        }

        .size-lg {
          --_height: var(--ia-size-control-lg--);
          --_touch-min: var(--ia-size-target-min--);
          --_padding: 0 var(--ia-space-6--);
          --_font-size: var(--ia-font-size-lg--);
        }

        /* Every token size is at least 44px tall to a finger. */
        @media (pointer: coarse) {
          .button {
            min-height: max(var(--_height), var(--_touch-min));
          }
        }

        .label,
        .loading-indicator {
          grid-area: stack;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--ia-space-1--);
          /* A link's hover underline doesn't reach into an inline-flex box
             when a host makes the part inline, as ia-reviews' message does. */
          text-decoration: inherit;
        }

        /* Full width, so slotted content with width: 100% fills the button.
           The label's own content stays centered. */
        .label {
          justify-self: stretch;
        }

        .is-loading .label {
          visibility: hidden;
        }

        .button:focus-visible {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus--);
          outline-offset: var(--ia-size-focus-ring-offset--);
        }

        .primary {
          color: var(--primary-cta-text-color--);
          background-color: var(--primary-cta-fill--);
          border-color: var(--primary-cta-border--);
        }

        /* Light, so it never outweighs the primary; the shadow is what
           sets it apart from ghost, which sits flat. */
        .secondary {
          color: var(--secondary-cta-text-color--);
          background-color: var(--secondary-cta-fill--);
          border-color: var(--secondary-cta-border--);
          box-shadow: var(--ia-shadow-raised--);
        }

        .danger {
          color: var(--danger-cta-text-color--);
          background-color: var(--danger-cta-fill--);
          border-color: var(--danger-cta-border--);
        }

        .warning {
          color: var(--warning-cta-text-color--);
          background-color: var(--warning-cta-fill--);
          border-color: var(--warning-cta-border--);
        }

        .donate {
          color: var(--donate-cta-text-color--);
          background-color: var(--donate-cta-fill--);
          border-color: var(--donate-cta-border--);
        }

        /* No boundary: the label or icon identifies it. */
        .ghost {
          border-width: 0;
        }

        .custom {
          color: var(--ia-button-custom-text-color--);
          background-color: var(--ia-button-custom-fill--);
          border-color: var(--ia-button-custom-border--);
        }

        /* :focus, not :focus-visible, so a clicked custom button keeps its
           active colors, as hosts that style it that way expect. */
        .custom:not(.is-disabled, .is-loading):is(
            :hover,
            :focus,
            :active,
            .active
          ) {
          color: var(--ia-button-custom-active-text-color--);
          background-color: var(--ia-button-custom-active-fill--);
          border-color: var(--ia-button-custom-active-border--);
        }

        /* Link mode keeps the default button height, so it lines up with
           the buttons beside it and --ia-theme-button-height still sets it. */
        .link,
        .danger-link {
          --_padding: 0;
          border-width: 0;
        }

        .link {
          color: var(--link-color--);
        }

        .danger-link {
          color: var(--color-danger--);
        }

        :host(.fit-content) .button {
          padding: 0;
          min-height: fit-content;
        }

        /* Ghost has no fill, so its layer follows the surface it sits on. */
        .ghost {
          --_state-color: var(--ia-color-hover-overlay--);
        }

        /* Hover is one layer over the fill, instantly. */
        .primary:hover,
        .secondary:hover,
        .danger:hover,
        .warning:hover,
        .donate:hover,
        .ghost:hover {
          background-image: var(--_state-layer);
        }

        .link:hover,
        .danger-link:hover {
          text-decoration: underline;
        }

        /* Press: the layer twice, and a squeeze sized so the edge travels
           about 1.5px. Links don't move. */
        .button:active {
          background-image: var(--_state-layer), var(--_state-layer);
          transform: scale(var(--_press));
        }

        .link:active,
        .danger-link:active,
        .custom:active {
          background-image: none;
          transform: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .button:active {
            transform: none;
          }
        }

        /* Disabled takes the disabled colors; the label stays legible. The
           disabled mode is the same look on a button that still works. */
        .is-disabled,
        .disabled {
          color: var(--disabled-cta-text-color--);
          background-color: var(--disabled-cta-fill--);
          border-color: var(--disabled-cta-border--);
          box-shadow: none;
        }

        .is-disabled:is(.link, .danger-link, .ghost) {
          color: var(--ia-color-text-disabled--);
          background: none;
        }

        /* Custom mode keeps the host's own colors when disabled, dimmed. */
        .is-disabled.custom {
          color: var(--ia-button-custom-text-color--);
          background-color: var(--ia-button-custom-fill--);
          border-color: var(--ia-button-custom-border--);
          opacity: 0.5;
        }

        /* Last, so no hover or press shows on a button that won't act.
           Keyed on its own state, not aria-disabled, which a consumer can
           also set on a button that still acts. */
        .button:is(.is-disabled, .is-loading) {
          cursor: not-allowed;
          transform: none;
          background-image: none;
          text-decoration: none;
        }

        .button.is-loading {
          cursor: progress;
        }

        ia-status-indicator {
          --ia-color-text-primary: currentColor;
        }
      `]}};t.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};a([o({type:String})],t.prototype,"mode",2);a([o({type:String})],t.prototype,"size",2);a([o({type:Boolean})],t.prototype,"loading",2);a([o({type:Boolean})],t.prototype,"disabled",2);a([o({type:String})],t.prototype,"loadingText",2);a([o({type:String,reflect:!0})],t.prototype,"type",2);a([o({type:String})],t.prototype,"href",2);a([o({type:Boolean})],t.prototype,"openLinksNewTab",2);a([o({attribute:!1})],t.prototype,"role",2);a([o({attribute:!1})],t.prototype,"ariaChecked",2);a([o({attribute:!1})],t.prototype,"ariaDisabled",2);a([o({attribute:!1})],t.prototype,"ariaHasPopup",2);a([o({attribute:!1})],t.prototype,"ariaExpanded",2);a([o({attribute:!1})],t.prototype,"ariaBusy",2);a([o({attribute:!1})],t.prototype,"ariaCurrent",2);a([o({type:Boolean,attribute:"ariachecked"})],t.prototype,"ariaCheckedAttr",2);a([o({type:Boolean,attribute:"ariadisabled"})],t.prototype,"ariaDisabledAttr",2);a([o({type:Boolean,attribute:"ariaexpanded"})],t.prototype,"ariaExpandedAttr",2);a([o({type:Boolean,attribute:"ariabusy"})],t.prototype,"ariaBusyAttr",2);a([o({type:Boolean,attribute:"ariacurrent"})],t.prototype,"ariaCurrentAttr",2);a([o({type:String})],t.prototype,"description",2);t=a([g("ia-button")],t);export{t as IAButton};
