import{i as b,n as r,b as s,t as w,a as c,c as y,e as f,A as m,r as O,u as I}from"./index-DebA8oHe.js";import{c as M,_ as E}from"./collapse-sidebar-CvUiLPBW.js";import{a as z,i as $}from"./ia-status-indicator-B76r6j7l.js";import{o as k}from"./if-defined-Btkoj3o_.js";import{d as T}from"./download-url-CwtO5fl3.js";import"./localized-decorator-CuakET3v.js";import"./mediatype-web-DRzcd563.js";var B=Object.defineProperty,D=Object.getOwnPropertyDescriptor,p=(e,t,i,o)=>{for(var n=o>1?void 0:o?D(t,i):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(n=(o?d(t,i,n):d(n))||n);return o&&n&&B(t,i,n),n};let u=class extends b{constructor(){super(...arguments),this.icon="",this.href="",this.label="",this.menuDetails="",this.buttonId="",this.selected=!1,this.followable=!1}onClick(e){e.preventDefault(),this.dispatchMenuTypeSelectedEvent()}dispatchMenuTypeSelectedEvent(){this.dispatchEvent(new CustomEvent("menuTypeSelected",{bubbles:!0,composed:!0,detail:{id:this.buttonId}}))}get iconClass(){return this.selected?"active":""}get menuItem(){return s`
      <span
        class="icon ${this.iconClass}"
        aria-hidden="true"
        title=${this.label}
        >${this.icon}</span
      >
      <span class="label">${this.label}</span>
      <span class="menu-details">${this.menuDetails}</span>
    `}get linkButton(){return s`
      <a
        href=${this.href}
        class="menu-item"
        aria-label=${this.label}
        aria-expanded=${k(this.followable?void 0:this.selected)}
        @click=${this.followable?void 0:this.onClick}
        >${this.menuItem}</a
      >
    `}get clickButton(){return s`
      <button
        class="menu-item"
        aria-label=${this.label}
        aria-expanded=${this.selected}
        @click=${this.onClick}
      >
        ${this.menuItem}
      </button>
    `}render(){return this.href?this.linkButton:this.clickButton}static get styles(){return[w,z,c`
        :host {
          --item-navigator-text-color--: var(
            --item-navigator-text-color,
            var(--true-white)
          );
          --item-navigator-active-button-bg--: var(
            --item-navigator-active-button-bg,
            var(--mid-gray)
          );
          --item-navigator-menu-button-label-display--: var(
            --item-navigator-menu-button-label-display,
            none
          );
          --item-navigator-icon-inactive-color--: var(
            --item-navigator-icon-inactive-color,
            var(--lighter-gray)
          );
          --item-navigator-icon-active-color--: var(
            --item-navigator-icon-active-color,
            var(--item-navigator-text-color--)
          );
          /* Every glyph is square, so one knob sizes both axes. */
          --item-navigator-icon-size--: var(--item-navigator-icon-size, 2.4em);

          /* 10px base (petabox scale); internal sizing is em against it. */
          --item-navigator-base-font-size--: var(
            --item-navigator-base-font-size,
            10px
          );
          font-size: var(--item-navigator-base-font-size--);
        }

        a {
          display: inline-block;
          text-decoration: none;
        }

        button.menu-item {
          -webkit-appearance: none;
          appearance: none;
          /* Inherit font-size so the em-sized icon/label resolve against the
             component base rather than the UA default button font-size. */
          font: inherit;
        }

        .menu-item {
          display: inline-flex;
          width: 100%;
          padding: 0;
          text-align: left;
          background: transparent;
          align-items: center;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
          border-radius: 6px;
        }

        .menu-item:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        .label {
          display: var(--item-navigator-menu-button-label-display--);
          padding: 0;
          font-size: 1.6em;
          font-weight: 400;
          color: var(--item-navigator-text-color--);
          text-align: left;
          vertical-align: middle;
          margin-left: 1em;
        }

        .menu-details {
          color: var(--item-navigator-text-color--);
          display: inline-block;
          margin-left: 0.5em;
          font-style: italic;
          font-size: 1.5em;
        }

        .menu-item > .icon {
          position: relative;
          display: inline-flex;
          min-width: 4.2em;
          max-width: 4.2em;
          height: 4.2em;
          vertical-align: middle;
          align-items: center;
          justify-content: center;
        }

        .menu-item > .icon > * {
          /* Prevent tooltip containing icon literal description */
          pointer-events: none;
        }

        /* Size the glyph within the icon box to match the shortcut-rail
           icons, rather than letting the svg fill the whole box. */
        .menu-item > .icon .ia-icon {
          width: var(--item-navigator-icon-size--);
          height: var(--item-navigator-icon-size--);
        }

        /* The open entry's icon shares the panel's background and rounds into
           it, so it has to sit above the panel to read as one shape. The rest
           stay below: they have no background of their own, so the panel would
           slide visibly behind them. */
        .menu-item[aria-expanded='true'] .icon {
          z-index: 2;
          background-color: var(--item-navigator-active-button-bg--);
          border-radius: 1em 0 0 1em;
        }

        /* Our glyphs paint with currentColor, so these supply the paint. */
        .icon .ia-icon {
          color: var(--item-navigator-icon-inactive-color--);
        }

        .icon.active .ia-icon {
          color: var(--item-navigator-icon-active-color--);
        }

        /* Host-supplied icons may still be inline svg, so keep theming those
           the original way. */
        .icon .fill-color {
          fill: var(--item-navigator-icon-inactive-color--);
        }

        .icon.active .fill-color {
          fill: var(--item-navigator-icon-active-color--);
        }
      `]}};u.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};p([r({type:Object})],u.prototype,"icon",2);p([r({type:String})],u.prototype,"href",2);p([r({type:String})],u.prototype,"label",2);p([r({type:Object})],u.prototype,"menuDetails",2);p([r({type:String})],u.prototype,"buttonId",2);p([r({type:Boolean})],u.prototype,"selected",2);p([r({type:Boolean})],u.prototype,"followable",2);u=p([y("ia-itemnav-menu-button")],u);var _=Object.defineProperty,A=Object.getOwnPropertyDescriptor,v=(e,t,i,o)=>{for(var n=o>1?void 0:o?A(t,i):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(n=(o?d(t,i,n):d(n))||n);return o&&n&&_(t,i,n),n};const S={closeDrawer:"menuSliderClosed",closePanel:"menuPanelClosed"};let g=class extends b{constructor(){super(...arguments),this.menus=[],this.selectedMenu="",this.selectedMenuAction=m,this.isFirstRender=!0}updated(e){const t=this.selectedMenuDetails?.actionButton||m;t!==this.selectedMenuAction&&(this.selectedMenuAction=t),!this.isFirstRender&&e.has("selectedMenu")&&this.moveFocusForSelection(e.get("selectedMenu")),this.isFirstRender=!1}moveFocusForSelection(e){this.selectedMenu?this.panel?.focus():e&&this.menuButtonFor(e)?.focus()}menuButtonFor(e){return[...this.menuList?.querySelectorAll("ia-itemnav-menu-button")??[]].find(i=>i.buttonId===e)}focusDrawer(){if(this.selectedMenu){this.panel?.focus();return}(this.menuList?.querySelector("ia-itemnav-menu-button")??this.drawerCloseButton)?.focus()}closeMenu(){this.dispatchEvent(new CustomEvent(S.closeDrawer,{detail:this.selectedMenuDetails}))}closePanel(){this.dispatchEvent(new CustomEvent(S.closePanel,{detail:{id:this.selectedMenu}}))}handleKeyDown(e){e.key==="Escape"&&(e.preventDefault(),this.selectedMenu?this.closePanel():this.closeMenu())}get selectedMenuDetails(){return this.menus.find(e=>e.id===this.selectedMenu)}get selectedMenuClass(){return this.selectedMenu?"open":""}get menuItems(){return this.menus.map(e=>s`
        <li>
          <ia-itemnav-menu-button
            .icon=${e.icon}
            .label=${e.label}
            .menuDetails=${e.menuDetails||""}
            .buttonId=${e.id}
            .selected=${e.id===this.selectedMenu}
            .followable=${e.followable||!1}
            .href=${e.href||""}
          ></ia-itemnav-menu-button>
        </li>
      `)}get renderMenuHeader(){const{label:e="",menuDetails:t=""}=this.selectedMenuDetails||{},i=this.selectedMenuAction!==m,o=i?"with-secondary-action":"",n=i?s`<span class="custom-action">${this.selectedMenuAction}</span>`:m,a=e?`Close ${e}`:"Close this panel";return s`
      <header class=${o}>
        <div class="details">
          <h3 id="panel-title">${e}</h3>
          <span class="extra-details">${t}</span>
        </div>
        ${n}
        <button
          class="close"
          aria-label=${a}
          title=${a}
          @click=${this.closePanel}
        >
          ${$(M)}
        </button>
      </header>
    `}get closeButton(){return s`
      <button
        class="close"
        aria-label="Close navigation"
        title="Close navigation"
        @click=${this.closeMenu}
      >
        ${$(M)}
      </button>
    `}render(){const e=!!this.selectedMenu;return s`
      <div class="main" @keydown=${this.handleKeyDown}>
        <div class="menu">
          ${this.closeButton}
          <ul class="menu-list" role="list">
            ${this.menuItems}
          </ul>
          <!-- Closed panels are inert so the tab order and the accessibility
               tree agree with what is on screen; the slide is a consequence
               of the class, not something to wait on. -->
          <div
            class="content ${this.selectedMenuClass}"
            role="region"
            aria-labelledby="panel-title"
            tabindex="-1"
            ?inert=${!e}
          >
            ${this.renderMenuHeader}
            <section>
              <div class="selected-menu">
                ${this.selectedMenuDetails?.component||m}
              </div>
            </section>
          </div>
        </div>
      </div>
    `}static get styles(){const e=c`42px`,t=c`var(--item-navigator-menu-width--)`,i=c`var(--item-navigator-animation-timing--)`;return[w,z,c`
        :host {
          --item-navigator-menu-width--: var(
            --item-navigator-menu-width,
            320px
          );
          --item-navigator-animation-timing--: var(
            --item-navigator-animation-timing,
            200ms
          );
          --item-navigator-text-color--: var(
            --item-navigator-text-color,
            var(--true-white)
          );
          --item-navigator-menu-slider-bg--: var(
            --item-navigator-menu-slider-bg,
            #212121
          );
          --item-navigator-active-button-bg--: var(
            --item-navigator-active-button-bg,
            var(--mid-gray)
          );
          --item-navigator-border-color--: var(
            --item-navigator-border-color,
            #4b4b4b
          );
          /* Every glyph is square, so one knob sizes both axes. */
          --item-navigator-header-icon-size--: var(
            --item-navigator-header-icon-size,
            2em
          );
          --item-navigator-icon-color--: var(
            --item-navigator-icon-color,
            var(--item-navigator-text-color--)
          );

          /* 10px base (petabox scale); internal sizing is em against it. */
          --item-navigator-base-font-size--: var(
            --item-navigator-base-font-size,
            10px
          );
          font-size: var(--item-navigator-base-font-size--);
        }

        .main {
          overflow: hidden;
          width: 100%;
          height: 100%;
        }

        /* The drawer's own slide is owned by the navigator's #menu; this just
           fills it. */
        .menu {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: ${t};
          padding: 0.5em 0.5em 0 0;
          box-sizing: border-box;
          font-size: 1.4em;
          color: var(--item-navigator-text-color--);
          background: var(--item-navigator-menu-slider-bg--);
        }

        button {
          cursor: pointer;
        }

        header {
          margin: 0 0 0.5em 0;
        }

        header * {
          margin: 0;
          display: inline-block;
        }

        header button {
          cursor: pointer;
        }

        header.with-secondary-action .details {
          width: 80%;
        }

        header .details {
          font-weight: bold;
          width: 88%;
        }

        header .custom-action > *,
        button.close {
          padding: 0;
          background-color: transparent;
          border: 0;
        }

        header .custom-action,
        button.close {
          position: absolute;
        }

        button.close {
          /* Reset to the base so the header icon (em) doesn't compound
             against .menu's enlarged font-size. */
          font-size: var(--item-navigator-base-font-size--);
          min-width: 38px;
          min-height: 38px;
          display: flex;
          justify-content: center;
          align-items: center;
          right: 0;
          top: 0;
        }

        button.close .ia-icon {
          width: var(--item-navigator-header-icon-size--);
          height: var(--item-navigator-header-icon-size--);
        }

        /* Our glyphs paint with currentColor, so this supplies the paint. */
        .ia-icon {
          color: var(--item-navigator-icon-color--);
        }

        /* Host-supplied icons may still be inline svg, so keep theming those
           the original way. */
        .ia-icon .fill-color {
          fill: var(--item-navigator-icon-color--);
        }

        .content {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: ${e};
          z-index: 1;
          transform: translateX(calc(${t} * -1));
          transition: var(
            --item-navigator-panel-transition--,
            transform ${i} ease-out
          );
          background: var(--item-navigator-active-button-bg--);
          border-right: 0.2em solid;
          border-color: var(--item-navigator-border-color--);
          padding: 0.5em 0 0 0.5em;
          display: flex;
          flex-direction: column;
        }

        .content.open {
          transform: translateX(0);
        }

        .content:focus {
          outline: none;
        }

        .menu-list {
          padding: 0;
          margin: 0;
          list-style: none;
          background: var(--item-navigator-menu-slider-bg--);
        }

        .menu-list li {
          margin-bottom: 0.2em;
        }

        .content > section {
          overflow: auto;
          overscroll-behavior: contain;
        }
      `]}};v([r({type:Array})],g.prototype,"menus",2);v([r({type:String})],g.prototype,"selectedMenu",2);v([r({type:Object})],g.prototype,"selectedMenuAction",2);v([f(".content")],g.prototype,"panel",2);v([f(".menu-list")],g.prototype,"menuList",2);v([f(".menu > button.close")],g.prototype,"drawerCloseButton",2);g=v([y("ia-itemnav-menu-slider")],g);var P=Object.defineProperty,F=Object.getOwnPropertyDescriptor,C=(e,t,i,o)=>{for(var n=o>1?void 0:o?F(t,i):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(n=(o?d(t,i,n):d(n))||n);return o&&n&&P(t,i,n),n};let x=class extends b{constructor(){super(...arguments),this.identifier=""}emitLoaded(){this.dispatchEvent(new CustomEvent("loadingStateUpdated",{detail:{loaded:!0}}))}updated(e){e.has("identifier")&&this.emitLoaded()}get downloadUrl(){return T(this.identifier??"","","")}render(){return s`
      <section>
        <h2>THERE IS NO PREVIEW AVAILABLE FOR THIS ITEM</h2>
        <p>
          This item does not appear to have any files that can be experienced on
          Archive.org. <br />
          Please download files in this item to interact with them on your
          computer.
        </p>
        <a href=${this.downloadUrl}>Show all files</a>
      </section>
    `}static get styles(){return[w,c`
        :host {
          --item-navigator-text-color--: var(
            --item-navigator-text-color,
            var(--true-white)
          );
          color: var(--item-navigator-text-color--);
          text-align: center;
          /* 10px base (petabox scale); internal sizing is em against it. */
          --item-navigator-base-font-size--: var(
            --item-navigator-base-font-size,
            10px
          );
          font-size: var(--item-navigator-base-font-size--);
        }

        section {
          width: 100%;
          margin: 5%;
          padding: 0 5%;
        }

        p {
          font-size: 1.4em;
        }

        a {
          color: var(--item-navigator-text-color--);
          background-color: var(--navy-blue);
          min-height: 35px;
          cursor: pointer;
          line-height: normal;
          border-radius: 0.4em;
          text-align: center;
          vertical-align: middle;
          font-size: 1.4em;
          font-family: var(--base-font-family);
          display: inline-block;
          padding: 0.85em 1.2em;
          border: 1px solid var(--lightest-gray);
          white-space: nowrap;
          appearance: auto;
          box-sizing: border-box;
          user-select: none;
          text-decoration: none;
        }
      `]}};C([r({type:String})],x.prototype,"identifier",2);x=C([y("ia-itemnav-no-theater-available")],x);var j=Object.defineProperty,R=Object.getOwnPropertyDescriptor,h=(e,t,i,o)=>{for(var n=o>1?void 0:o?R(t,i):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(n=(o?d(t,i,n):d(n))||n);return o&&n&&j(t,i,n),n};let l=class extends b{constructor(){super(...arguments),this.viewAvailable=!0,this.baseHost="archive.org",this.signedIn=!1,this.menuContents=[],this.menuShortcuts=[],this.viewportInFullscreen=null,this.menuOpened=!1,this.loaded=!1,this.drawerEntering=!1}slotChange(e,t){const i=e.target.assignedNodes()?.[0];this.dispatchEvent(new CustomEvent("slotChange",{detail:{slot:i,type:t}})),this.requestUpdate()}render(){const e=this.loaded?"":"hidden";return s`
      <div id="frame" class=${this.menuClass}>
        <slot
          name="header"
          @slotchange=${t=>this.slotChange(t,"header")}
        ></slot>
        <div class="menu-and-reader">
          ${this.shouldRenderMenu?this.renderSideMenu:m}
          <div
            id="reader"
            class=${e}
            aria-busy=${this.loaded?m:"true"}
          >
            ${this.renderViewport}
          </div>
          ${this.loaded?m:this.loadingArea}
        </div>
      </div>
    `}get loadingArea(){return s`
      <div class="loading-area">
        <slot name="loading">
          <ia-status-indicator
            mode="loading"
            loadingTitle="Loading viewer"
            .mediatype=${this.mediatype}
          ></ia-status-indicator>
          <p class="loading-caption" aria-hidden="true">Loading viewer</p>
        </slot>
      </div>
    `}get noTheaterView(){return s`<ia-itemnav-no-theater-available
      .identifier=${this.identifier}
      @loadingStateUpdated=${this.loadingStateUpdated}
    ></ia-itemnav-no-theater-available>`}get renderViewport(){if(!this.viewAvailable)return this.noTheaterView;const e=this.loaded?"opacity: 1;":"opacity: 0;";return s`
      <div slot="main" style=${e}>
        <slot
          name="main"
          @slotchange=${t=>this.slotChange(t,"main")}
        ></slot>
      </div>
    `}loadingStateUpdated(e){const{loaded:t}=e.detail;this.loaded=t??!1}manageViewportFullscreen(e){const t=!!e.detail.isFullScreen;this.viewportInFullscreen=t||null;const i=new CustomEvent("fullscreenToggled",{detail:e.detail});this.dispatchEvent(i)}get shouldRenderMenu(){return!!this.menuContents?.length}toggleMenu(e=void 0){this.drawerEntering=!1,this.menuOpened=e!==void 0?e:!this.menuOpened,this.moveFocusForDrawer()}moveFocusForDrawer(){this.updateComplete.then(()=>{this.menuOpened?this.menuSlider?.focusDrawer():this.toggleMenuButton?.focus()})}closeMenu(){this.openMenu=void 0,this.toggleMenu(!1)}setOpenMenu(e){this.drawerEntering=!1;const{id:t}=e.detail;this.openMenu=t!==this.openMenu?t:void 0}closeSidePanel(){this.drawerEntering=!1,this.openMenu=void 0}setMenuContents(e){const t=[...e.detail];this.menuContents=t}setMenuShortcuts(e){this.menuShortcuts=[...e.detail]}manageSideMenuEvents(e){const{menuId:t,action:i}=e.detail;t&&(i==="open"?this.openShortcut(t):i==="toggle"&&(this.openMenu=t,this.toggleMenu()))}get menuToggleButton(){const e=this.menuOpened?"Close side panel":"Open side panel";return s`
      <button
        class="toggle-menu"
        @click=${()=>this.toggleMenu()}
        title=${e}
        aria-label=${e}
        aria-expanded=${this.menuOpened}
        aria-controls="menu"
      >
        ${$(E)}
      </button>
    `}get selectedMenuId(){return this.openMenu||""}get renderSideMenu(){return s`
      <nav aria-label="Item navigation">
        <div
          class="minimized ${I({hidden:this.menuOpened})}"
          part="minimized-menu"
        >
          ${this.shortcuts} ${this.menuToggleButton}
        </div>
        <!-- Closed drawers are inert, so what is off-screen is also out of
             the tab order and the accessibility tree. -->
        <div
          id="menu"
          role="group"
          aria-label="Item navigation menu"
          ?inert=${!this.menuOpened}
        >
          <ia-itemnav-menu-slider
            .menus=${this.menuContents}
            .selectedMenu=${this.selectedMenuId}
            @menuTypeSelected=${this.setOpenMenu}
            @menuPanelClosed=${this.closeSidePanel}
            @menuSliderClosed=${this.closeMenu}
          ></ia-itemnav-menu-slider>
        </div>
      </nav>
    `}openShortcut(e=""){this.drawerEntering=!this.menuOpened,this.openMenu=e,this.menuOpened=!0,this.moveFocusForDrawer()}get shortcuts(){const e=this.menuShortcuts.map(({icon:t,id:i,label:o})=>i==="fullscreen"?s`${t}`:s`
        <li>
          <button
            class="shortcut ${i}"
            @click=${()=>this.openShortcut(i)}
            title=${o}
            aria-label=${o}
            aria-expanded=${this.menuOpened&&this.openMenu===i}
          >
            ${t}
          </button>
        </li>
      `);return s`<ul class="shortcuts" role="list">
      ${e}
    </ul>`}get menuClass(){const e=this.menuContents?.length||this.menuShortcuts?.length,t=this.menuOpened&&e?"open":"",i=this.viewportInFullscreen?"fullscreen":"",o=this.shouldRenderMenu?"has-menu":"",n=this.drawerEntering?"drawer-entering":"";return`${t} ${i} ${o} ${n}`}static get styles(){const e=c`var(--item-navigator-menu-width--)`,t=c`var(--item-navigator-animation-timing--)`,i=c`transform ${t} ease-out`,o=c`var(--item-navigator-menu-margin--)`,n=c`var(--item-navigator-theater-bg-color--)`,a=c`var(--item-navigator-icon-size--)`;return[w,z,c`
        :host {
          --item-navigator-menu-width--: var(
            --item-navigator-menu-width,
            320px
          );
          --item-navigator-animation-timing--: var(
            --item-navigator-animation-timing,
            200ms
          );
          --item-navigator-menu-margin--: var(
            --item-navigator-menu-margin,
            42px
          );
          /*
           * How far the theater is padded in from the left while the rail
           * floats over it. Defaults to the rail's width so nothing overlaps;
           * set it to 0 for a theater that lays out its own chrome (and keeps
           * its bottom bar full width) and is happy to sit under the rail.
           */
          --item-navigator-theater-inset--: var(
            --item-navigator-theater-inset,
            var(--item-navigator-menu-margin--)
          );
          --item-navigator-theater-bg-color--: var(
            --item-navigator-theater-bg-color,
            #000
          );
          /* Every glyph is square, so one knob sizes both axes. */
          --item-navigator-icon-size--: var(--item-navigator-icon-size, 2.4em);
          --item-navigator-loading-indicator-width--: var(
            --item-navigator-loading-indicator-width,
            5em
          );
          /* Icons follow the adjustable text color by default. */
          --item-navigator-icon-color--: var(
            --item-navigator-icon-color,
            var(--item-navigator-text-color, var(--true-white))
          );

          /*
           * The component's internal sizing is expressed in em against this
           * base (10px matches petabox's base font size, which the upstream
           * demo set on the document root). Anchoring it here makes the
           * navigator self-contained — its scale no longer depends on the
           * consumer's root font-size. Override to rescale everything.
           */
          --item-navigator-base-font-size--: var(
            --item-navigator-base-font-size,
            10px
          );
          font-size: var(--item-navigator-base-font-size--);
        }

        :host,
        #frame,
        .menu-and-reader {
          position: relative;
          overflow: hidden;
          display: block;
        }

        :host,
        #frame {
          min-height: inherit;
          height: inherit;
        }

        slot {
          display: block;
          width: 100%;
        }

        slot * {
          display: block;
          height: inherit;
        }

        #frame {
          background-color: ${n};
          color-scheme: dark;
          display: flex;
          flex-direction: column;
          /*
           * The overlay/shift breakpoint keys off the navigator's own width,
           * not the viewport's, so the frame is the query container. This
           * replaces a host-injected resize observer that set the class from
           * JS: layout drives it now, so there is nothing to inject, register
           * or tear down. The inline-size type contains width only, leaving the
           * flex column's height behaviour alone.
           */
          container-type: inline-size;
          container-name: navframe;
        }

        #frame.fullscreen {
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 9;
          /*
           * Override the inherited height/min-height from the base #frame rule:
           * on a fixed element an explicit height wins over top/bottom, so the
           * inset (0 on all sides) can't fill the viewport unless height is
           * released back to auto.
           */
          height: auto;
          min-height: 0;
        }

        .hidden {
          display: none !important;
        }

        button {
          /* Buttons don't inherit font-size from the UA stylesheet; inherit it
             so em-sized icons resolve against the component's base, not the
             browser's default button font-size. */
          font: inherit;
          cursor: pointer;
          padding: 0;
          border: 0;
        }

        .menu-and-reader {
          position: relative;
          display: flex;
          flex: 1;
        }

        nav button {
          background: none;
        }

        nav .minimized {
          background: rgba(0, 0, 0, 0.7);
          padding-top: 6px;
          position: absolute;
          width: ${o};
          z-index: 2;
          left: 0;
          border-bottom-right-radius: 5%;
        }

        nav .minimized button {
          margin-bottom: 0.2em;
          margin: auto;
          display: inline-flex;
          vertical-align: middle;
          align-items: center;
          justify-content: center;
          width: ${o};
          height: ${o};
        }

        nav .minimized button > * {
          /** Prevent the icon's SVG description from stealing tooltip message */
          pointer-events: none;
        }

        nav .minimized button.toggle-menu > * {
          /* The border only reserves the ring's geometry. The glyph fills the
             border box and the ring itself isn't drawn. */
          border: 2px solid transparent;
          border-radius: ${a};
          width: ${a};
          height: ${a};
          margin: auto;
        }

        /* The glyph fills the ring's border box, so it is as large as the ring
           it sits in rather than the smaller box inside the border, and is
           clipped to the ring's rounded corners. */
        nav .minimized button.toggle-menu > .ia-icon {
          position: relative;
          clip-path: inset(0 round ${a});
        }

        nav .minimized button.toggle-menu > .ia-icon > svg {
          position: absolute;
          inset: -2px;
          width: calc(100% + 4px);
          height: calc(100% + 4px);
        }

        /* The rail is a list for assistive tech; strip the list chrome so it
           still reads as a row of icons. */
        .shortcuts,
        .shortcuts li {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .toggle-menu .ia-icon,
        .shortcuts .ia-icon {
          width: ${a};
          height: ${a};
        }

        /* Our glyphs paint with currentColor, so this supplies the paint. */
        .ia-icon {
          color: var(--item-navigator-icon-color--);
        }

        /* Host-supplied icons may still be inline svg, so keep theming those
           the original way. */
        .ia-icon .fill-color {
          fill: var(--item-navigator-icon-color--);
        }

        /* Fills the space the hidden reader would take, centering its content.
           It moves with the drawer the same way the reader does (see the
           shift and overlay rules below), so it stays centered on the theater. */
        .loading-area {
          flex: 1;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          transition:
            width ${t} ease-out,
            margin-left ${t} ease-out;
        }

        /* The generic slot rules above stretch the slot's children to its
           height. Inside the shadow root those children are only the default
           indicator and caption (light-DOM content slotted in by a consumer
           isn't matched), so this undoes the stretch on the default. */
        .loading-area slot {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1em;
        }

        .loading-area slot * {
          height: auto;
        }

        /* The default ring follows the navigator's icon color knob. */
        .loading-area ia-status-indicator {
          --ia-theme-primary-text-color: var(--item-navigator-icon-color--);
          width: var(--item-navigator-loading-indicator-width--);
        }

        .loading-caption {
          margin: 0;
          font-size: 1.6em;
          color: var(--item-navigator-text-color, var(--true-white));
        }

        #menu {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 3;
          overflow: hidden;
          width: ${e};
          transform: translateX(calc(${e} * -1));
          transition: ${i};
        }

        #reader {
          position: relative;
          z-index: 1;
          transform: translateX(0);
          width: 100%;
          display: flex;
          /*
           * Ease the reader's size/position changes so the slotted theater
           * glides in sync with the sliding drawer (shift mode) and settles
           * smoothly on resize, rather than snapping. Overlay mode opts out
           * below so the full-width theater tracks resizes instantly.
           */
          transition:
            width ${t} ease-out,
            margin-left ${t} ease-out,
            transform ${t} ease-out;
        }

        #reader > * {
          width: 100%;
          display: flex;
          flex: 1;
        }

        /*
         * The minimized rail floats over the frame's left edge while the drawer
         * is closed, so pad the theater content by its width to avoid overlap.
         * This lives on the reader's content (not the reader box) and isn't
         * transitioned, so it snaps away on open — letting the reader box track
         * the drawer's edge exactly during the shift, rather than trailing it.
         */
        .has-menu:not(.open) #reader > *,
        .has-menu:not(.open) .loading-area {
          box-sizing: border-box;
          padding-left: var(--item-navigator-theater-inset--);
        }

        /* Opening straight to a panel is one movement. The panel is nested in
           #menu, so its own slide would compose with the drawer's transform
           and send it twice the distance in the same time — arriving late and
           travelling at double speed. Holding it still lets the drawer carry
           it in. */
        .drawer-entering #menu {
          --item-navigator-panel-transition--: none;
        }

        .open #menu {
          width: ${e};
          transform: translateX(0);
          transition: ${i};
        }

        /* Shift: the drawer pushes the theater aside. */
        .open #reader,
        .open .loading-area {
          width: calc(100% - ${e});
          margin-left: ${e};
        }

        /*
         * Overlay: too narrow to give the drawer its own column, so it covers
         * a full-width theater. The transition is dropped here so the theater
         * tracks resizes instantly instead of easing behind them.
         */
        @container navframe (max-width: 600px) {
          .open #reader,
          .open .loading-area {
            width: 100%;
            margin-left: 0;
            transition: none;
          }
        }
      `]}};h([r({type:String})],l.prototype,"identifier",2);h([r({type:Boolean,reflect:!0})],l.prototype,"viewAvailable",2);h([r({type:String})],l.prototype,"baseHost",2);h([r({type:Boolean})],l.prototype,"signedIn",2);h([r({type:Array})],l.prototype,"menuContents",2);h([r({type:Array})],l.prototype,"menuShortcuts",2);h([r({type:Boolean,reflect:!0,attribute:!0})],l.prototype,"viewportInFullscreen",2);h([r({type:Boolean,reflect:!0})],l.prototype,"menuOpened",2);h([r({type:String,reflect:!0})],l.prototype,"openMenu",2);h([r({type:Boolean,reflect:!0,attribute:!0})],l.prototype,"loaded",2);h([r({type:String})],l.prototype,"mediatype",2);h([O()],l.prototype,"drawerEntering",2);h([f("ia-itemnav-menu-slider")],l.prototype,"menuSlider",2);h([f("button.toggle-menu")],l.prototype,"toggleMenuButton",2);l=h([y("ia-item-navigator")],l);export{l as IAItemNavigator};
