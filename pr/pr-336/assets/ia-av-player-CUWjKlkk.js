import{r as y,n as o,e as k,d as _,i as I,v as w,b as c,m as l,c as v,s as P,A as u,u as x,x as Bt}from"./index-Drxmr9rQ.js";import{l as M}from"./localized-decorator-b2gIRFN2.js";import{i as f,a as F}from"./ia-status-indicator-aRvdVCQu.js";import"./ia-waveform-progress-BefztKxm.js";import{_ as vt,a as Dt,b as yt,c as Ft,d as qt,e as Ut,f as Vt,g as Ht,h as zt,i as Wt,j as Kt,k as jt,l as Gt,m as Yt,n as Xt,o as Qt,p as Jt,q as Zt,r as at,s as te,t as ee,u as ie,v as se}from"./thumbnails-CxH6bLKH.js";import{a as D}from"./ia-transcript-view-DY5VINov.js";import"./ia-scrubber-bar-Dq30_R-k.js";import{r as xt}from"./query-all-DsDHnQQu.js";import{i as re}from"./keyed-Cw4CBfDP.js";import{_ as ae}from"./caret-open-Wcb6Rr1d.js";import{TranscriptConfig as ne,TranscriptEntryConfig as oe}from"./models-C2wRJrND.js";import{d as le}from"./download-url-CwtO5fl3.js";var ce=Object.defineProperty,he=Object.getOwnPropertyDescriptor,L=(e,t,i,s)=>{for(var r=s>1?void 0:s?he(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&ce(t,i,r),r};let C=class extends I{constructor(){super(...arguments),this.sections=[]}get section(){return this.sections.find(e=>e.id===this.active)??this.sections[0]}willUpdate(e){e.has("openSection")&&(this.active=this.openSection)}render(){const{section:e}=this,t=this.sections.length>1;return c`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${w({top:!0,tabbed:t})}>
          ${t?this.tabsTemplate:c`<span class="section">${e?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${l("Close")}
            @click=${this.requestClose}
          >
            ${f(vt)}
          </button>
        </div>
        ${e&&t?c`<div
              role="tabpanel"
              id="panel"
              aria-labelledby="tab-${e.id}"
            >
              ${this.optionsTemplate(e)}
            </div>`:e&&this.optionsTemplate(e)}
      </div>
    `}get tabsTemplate(){const e=this.section?.id;return c`<div
      class="tabs"
      role="tablist"
      aria-label=${l("Playback settings")}
    >
      ${this.sections.map(({id:t,label:i,icon:s})=>c`<button
            type="button"
            role="tab"
            id="tab-${t}"
            aria-label=${i}
            aria-selected=${t===e?"true":"false"}
            aria-controls="panel"
            tabindex=${t===e?"0":"-1"}
            @click=${()=>this.openTab(t)}
          >
            ${f(s)}
          </button>`)}
    </div>`}optionsTemplate(e){const{options:t,selected:i}=e,s=t.some(r=>r.value===i)?i:t[0]?.value;return c`<div class="options" role="menu" aria-label=${e.label}>
      ${t.map(({value:r,label:a})=>c`<button
            type="button"
            role="menuitemradio"
            aria-checked=${r===i?"true":"false"}
            tabindex=${r===s?"0":"-1"}
            @click=${()=>this.select(e.id,r)}
          >
            ${a}
          </button>`)}
    </div>`}firstUpdated(){this.focusCurrent()}focusCurrent(){(this.checked??this.items[0])?.focus({preventScroll:!0})}async openTab(e){this.active=e,await this.updateComplete,this.activeTab?.focus({preventScroll:!0})}select(e,t){this.dispatchEvent(new CustomEvent("optionselect",{detail:{section:e,value:t}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.requestClose();return}const t=e.composedPath()[0];t.getAttribute("role")==="tab"?this.handleTabKey(e):this.handleItemKey(e,t)}handleTabKey(e){const t=this.sections.map(r=>r.id),i=t.indexOf(this.section?.id??""),s={ArrowLeft:(i-1+t.length)%t.length,ArrowRight:(i+1)%t.length,Home:0,End:t.length-1};!e.key.startsWith("Arrow")&&!(e.key in s)||(e.preventDefault(),e.stopPropagation(),e.key==="ArrowDown"?this.focusCurrent():e.key in s&&this.openTab(t[s[e.key]]))}handleItemKey(e,t){const i=[...this.items],s=i.indexOf(t);if(s<0)return;const r={ArrowUp:(s-1+i.length)%i.length,ArrowDown:(s+1)%i.length,Home:0,End:i.length-1};(e.key.startsWith("Arrow")||e.key in r)&&(e.preventDefault(),e.stopPropagation(),i[r[e.key]??s].focus())}static get styles(){return[F,v`
        :host {
          display: block;
          color: var(--av-player-icon-color--, rgba(255, 255, 255, 0.8));
        }

        .menu {
          background: var(--av-player-menu-color--, #262626);
          border-top: 1px solid #aaa;
        }

        .top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 47px;
          padding: 0 10px 0 15px;
          background: rgba(0, 0, 0, 0.4);
        }

        .top.tabbed {
          padding-left: 5px;
        }

        .section {
          align-self: stretch;
          display: flex;
          align-items: center;
          border-bottom: 2px solid var(--av-player-icon-active-color--, #fff);
          color: var(--av-player-icon-active-color--, #fff);
        }

        .tabs {
          align-self: stretch;
          display: flex;
        }

        [role='tab'] {
          position: relative;
          display: grid;
          place-items: center;
          width: 44px;
          padding: 0;
        }

        [role='tab']:hover,
        [aria-selected='true'] {
          color: var(--av-player-icon-active-color--, #fff);
        }

        [aria-selected='true']::after {
          content: '';
          position: absolute;
          left: 10px;
          bottom: 0;
          width: 24px;
          height: 2px;
          background: currentColor;
        }

        .section .ia-icon,
        [role='tab'] .ia-icon {
          width: 22px;
          height: 24px;
        }

        button {
          border: 0;
          background: none;
          color: inherit;
          font-family: inherit;
          cursor: pointer;
        }

        button:focus-visible {
          outline: 2px solid var(--av-player-focus-color--, #5b9dff);
          outline-offset: -2px;
        }

        .close {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
        }

        .close .ia-icon {
          width: 24px;
          height: 24px;
        }

        .options {
          max-height: var(--av-player-menu-options-max-height--, 250px);
          overflow-y: auto;
          padding: 5px 0;
        }

        [role='menuitemradio'] {
          position: relative;
          display: block;
          width: 100%;
          padding: 7px 0 7px 20px;
          font-size: 12px;
          line-height: 21px;
          text-align: left;
        }

        [role='menuitemradio']:hover,
        [aria-checked='true'] {
          color: var(--av-player-icon-active-color--, #fff);
        }

        [aria-checked='true'] {
          font-weight: bold;
        }

        [aria-checked='true']::before {
          content: '';
          position: absolute;
          left: 9px;
          top: 15px;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: currentColor;
        }
      `]}};L([o({attribute:!1})],C.prototype,"sections",2);L([o({type:String})],C.prototype,"openSection",2);L([y()],C.prototype,"active",2);L([k('[aria-checked="true"]')],C.prototype,"checked",2);L([k('[aria-selected="true"]')],C.prototype,"activeTab",2);L([xt('[role="menuitemradio"]')],C.prototype,"items",2);C=L([_("ia-av-player-menu"),M()],C);const ue=[{key:()=>l("Space"),label:()=>l("Play or pause")},{key:()=>"↑",label:()=>l("Increase volume")},{key:()=>"↓",label:()=>l("Decrease volume")},{key:()=>"→",label:()=>l("Seek forward")},{key:()=>"←",label:()=>l("Seek backward")},{key:()=>"M",label:()=>l("Mute or unmute")},{key:()=>"0-9",label:()=>l("Jump to 0% to 90%")},{key:()=>"F",label:()=>l("Full screen"),videoOnly:!0},{key:()=>"C",label:()=>l("Captions on or off"),videoOnly:!0}];function pe(e){return e==="ArrowLeft"||e==="ArrowDown"?-1:e==="ArrowRight"||e==="ArrowUp"?1:0}function de(e,t,i){const s=pe(e);return s?e==="ArrowUp"||e==="ArrowDown"||t==="volume"?{type:"changeVolume",value:s*i.volume}:{type:"seekBy",value:s*i.seek}:null}function wt(e,t,i,s=!1){return s&&(e==="f"||e==="F")?{type:"toggleFullscreen"}:s&&(e==="c"||e==="C")?{type:"toggleCaptions"}:e===" "||e==="Enter"?t==="button"?null:{type:"togglePlay"}:e==="m"||e==="M"?{type:"toggleMute"}:/^[0-9]$/.test(e)?{type:"seekToPercent",value:Number(e)*10}:de(e,t,i)}const J="data-pointer-focus",kt=e=>e.getRootNode().activeElement===e;function Tt(e){const t=e.currentTarget;kt(t)||(t.removeAttribute(J),t.removeEventListener("blur",Tt))}function Z(e){!e||!kt(e)||(e.setAttribute(J,""),e.addEventListener("blur",Tt))}function tt(e){if(!e.detail)return;const t=e.composedPath().find(i=>i instanceof HTMLButtonElement);Z(t)}const V=e=>e instanceof Element&&e.hasAttribute(J);function St(e){e.key===" "&&e.composedPath()[0].addEventListener("keyup",t=>t.preventDefault(),{once:!0})}const $t=.9,me=.5,Q=10,Pt=5,_t=.1,Et=[.25,.5,.75,1,1.25,1.5,1.75,2,3],fe=200,ge=545,be=490,ve=725,K=8,et=2,ye=12,xe="-:--",we=1200,Ct=2e3,ke=480,Y=4/3,Te=3600,Se=540,$e=590,Pe=640,_e=560,Ee=540,Ce=400,At=.25,Ot=13,nt=12,Ae=490,Oe=3600,Ie=.001,Me=5;var Re=Object.defineProperty,g=(e,t,i,s)=>{for(var r=void 0,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=n(t,i,r)||r);return r&&Re(t,i,r),r};function Le(){const e=document.createElement("audio");return e.volume=.5,e.volume===.5}const Ne={status:"idle",wantsToPlay:!1,trackIndex:-1,sourceIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:$t,muted:!1,playbackRate:1};function Be(e){return e instanceof HTMLButtonElement?V(e)?"pill":"button":e instanceof HTMLInputElement&&e.type==="range"?e.classList.contains("volume-range")?"volume":"seek":"pill"}const U={clock:!0};class d extends I{constructor(){super(...arguments),this.state=Ne,this.trackCount=0,this.canGoNext=!1,this.backSeconds=Q,this.seekStep=Pt,this.volumeStep=_t,this.playbackRates=Et,this.speedAvailable=!0,this.castAvailable=!1,this.casting=!1,this.airPlay=!1,this.volumeAdjustable=Le(),this.volumeOpen=!1,this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:t=>this.menuByPointer=t.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:t=>this.handleKeyDown(t),capture:!0},this.outsidePress=t=>{const i=t.composedPath(),s=this.shadowRoot?.querySelector("ia-av-player-menu");s&&i.includes(s)||this.menuButtons.some(r=>i.includes(r))||(this.dismissedBy=t,this.menuOpen=!1)}}send(t){this.dispatchEvent(new CustomEvent("avaction",{detail:t}))}get menuClass(){return""}get settingsIcon(){return Dt}get playGlyph(){const{wantsToPlay:t,status:i}=this.state;return i==="loading"?c`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`:f(t?yt:Ft)}get playTemplate(){const{wantsToPlay:t}=this.state;return c`<button
      type="button"
      class=${w({play:!0,pausable:t})}
      aria-label=${t?l("Pause"):l("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get backTemplate(){const t=this.backSeconds;return c`<button
      type="button"
      class="back"
      aria-label=${l(P`Back ${t} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-t})}
    >
      ${t===Q?f(qt):c`${f(Ut)}<span class="seconds">${t}</span>`}
    </button>`}get volumeTemplate(){const{volume:t,muted:i}=this.state,s=i||t===0,r=i?0:t;return c`<div
      class="volume"
      @pointerenter=${this.handlePointerEnter}
      @pointerleave=${this.closeVolume}
      @focusin=${this.handleVolumeFocus}
      @focusout=${this.handleVolumeBlur}
    >
      <button
        type="button"
        class="mute"
        aria-label=${s?l("Unmute"):l("Mute")}
        @click=${()=>this.send({type:"toggleMute"})}
      >
        ${f(s?Vt:Ht)}
      </button>
      ${this.volumeAdjustable?c`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${l("Volume")}
              aria-valuetext=${l(P`${Math.round(r*100)} percent`)}
              .value=${String(r)}
              @input=${this.handleVolumeInput}
            />
          </div>`:u}
    </div>`}get trackButtonsTemplate(){return c`<button
        type="button"
        class="previous"
        aria-label=${l("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${f(zt)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${l("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${f(Wt)}
      </button>`}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return c`<div class="time">
      <span class="elapsed">${D(this.shownTime,U)}</span>
      <span class="total">/ ${D(this.state.duration,U)}</span>
    </div>`}get scrubberTemplate(){const{duration:t,bufferedEnd:i}=this.state,s=this.shownTime,r=l(P`${D(s,U)} of ${D(t,U)}`);return c`<ia-scrubber-bar
      .min=${0}
      .max=${t||1}
      .step=${.1}
      .value=${s}
      .buffered=${i}
      .valueText=${r}
      @valuechange=${this.handleScrub}
      @userInteractionStarted=${this.handleScrubStart}
      @userInteractionEnded=${this.handleScrubEnd}
    ></ia-scrubber-bar>`}get castTemplate(){if(!this.castAvailable)return u;const t=this.castDevice;return c`<button
      type="button"
      class="cast"
      aria-label=${this.casting&&t?l(P`Stop playing on ${t}`):l("Play on another device")}
      aria-pressed=${this.casting?"true":"false"}
      @click=${()=>this.send({type:"toggleCast"})}
    >
      ${f(this.airPlay?Kt:jt)}
    </button>`}get settingsTemplate(){return this.menuSections.length?c`<button
      type="button"
      class="settings"
      aria-label=${l("Playback settings")}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen?"true":"false"}
      @click=${this.toggleMenu}
    >
      ${f(this.settingsIcon)}
    </button>`:u}get menuButtons(){return this.settingsButton?[this.settingsButton]:[]}get menuSections(){return this.speedAvailable?[{id:"speed",label:l("Playback speed"),icon:Gt,options:this.playbackRates.map(t=>({value:t,label:`${t}x`})),selected:this.state.playbackRate}]:[]}optionAction(t){if(t.section==="speed")return{type:"setRate",value:t.value}}get menuTemplate(){return c`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${t=>{const i=this.optionAction(t.detail);i&&this.send(i),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}dismiss(){this.menuOpen=!1,this.volumeOpen=!1,clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu(this.settingsButton)}openMenu(t,i){this.menuByPointer=!1,this.menuOpener=t,this.menuSection=i,this.menuOpen=!0}closeMenu(){this.menuOpen=!1;const t=this.menuOpener,i=t?.isConnected?t:this.settingsButton;i?.focus(),this.menuByPointer&&Z(i)}handleMenuBlur(t){const i=t.relatedTarget;!i||i===this.keyRoot||this.menuButtons.includes(i)||t.currentTarget.shadowRoot?.contains(i)||(this.menuOpen=!1)}handlePointerEnter(t){t.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(t){const i=t.target;this.volumeAdjustable&&i.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(t){t.currentTarget.contains(t.relatedTarget)||this.closeVolume()}handleVolumeInput(t){const i=Number(t.target.value);this.send({type:"setVolume",value:i})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(t){const{value:i}=t.detail;!this.state.duration||i===this.committedScrub||(this.scrubValue=i,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),fe)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const t=this.scrubValue;t!==null&&(this.committedScrub=t,this.send({type:this.scrubAction,value:t}),this.scrubValue=null)}handleKeyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"&&this.menuOpen){t.preventDefault(),t.stopPropagation(),this.closeMenu();return}const i=this.keyAction(t.key,Be(t.composedPath()[0]));i&&(t.preventDefault(),t.stopPropagation(),V(t.composedPath()[0])&&St(t),this.send(i))}keyAction(t,i){return wt(t,i,{seek:this.seekStep,volume:this.volumeStep})}willUpdate(t){if(t.has("casting")&&(this.menuOpen=!1),t.has("state")){const i=t.get("state");i&&i.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const s=i?.status==="error";i&&s!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(t){t.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus())}watchOutsidePresses(t){document[t?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}}g([o({attribute:!1})],d.prototype,"state");g([o({type:Number})],d.prototype,"trackCount");g([o({type:Boolean})],d.prototype,"canGoNext");g([o({type:Number})],d.prototype,"backSeconds");g([o({type:Number})],d.prototype,"seekStep");g([o({type:Number})],d.prototype,"volumeStep");g([o({attribute:!1})],d.prototype,"playbackRates");g([o({type:Boolean})],d.prototype,"speedAvailable");g([o({type:Boolean})],d.prototype,"castAvailable");g([o({type:Boolean})],d.prototype,"casting");g([o({type:String})],d.prototype,"castDevice");g([o({type:Boolean})],d.prototype,"airPlay");g([o({type:Boolean})],d.prototype,"volumeAdjustable");g([y()],d.prototype,"volumeOpen");g([y()],d.prototype,"menuOpen");g([y()],d.prototype,"menuSection");g([y()],d.prototype,"scrubValue");g([k(".settings")],d.prototype,"settingsButton");g([k(".play")],d.prototype,"playButton");g([k(".retry")],d.prototype,"retryButton");var De=Object.defineProperty,Fe=Object.getOwnPropertyDescriptor,G=(e,t,i,s)=>{for(var r=s>1?void 0:s?Fe(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&De(t,i,r),r};const qe=v`
  :host {
    /* Keeps the pill's margin inside, so the menu's offset counts from it. */
    display: flow-root;
    position: relative;
  }

  .pill {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    height: 60px;
    margin-top: 5px;
    padding-left: 25px;
    border-radius: 30px;
    background: var(--av-player-pill-color--, #000);
    color: var(--av-player-icon-color--, rgba(255, 255, 255, 0.8));
  }

  .pill:focus {
    outline: none;
  }

  .pill:focus-visible,
  button:focus-visible,
  .volume-range:focus-visible {
    outline: 2px solid var(--av-player-focus-color--, #5b9dff);
  }

  .transport {
    display: flex;
    align-items: center;
    flex: none;
  }

  /* Some browsers ring a clicked button once any key is pressed. */
  button[data-pointer-focus]:focus-visible {
    outline: none;
  }

  button {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 35px;
    height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font-family: inherit;
    cursor: pointer;
  }

  button:hover:not([aria-disabled='true']),
  button:focus-visible,
  .pausable {
    color: var(--av-player-icon-active-color--, #fff);
  }

  .cast[aria-pressed='true'] {
    color: var(--av-player-icon-active-color--, #fff);
  }

  button[aria-disabled='true'] {
    opacity: 0.4;
    cursor: default;
  }

  .ia-icon {
    width: 24px;
    height: 24px;
  }

  .play .ia-icon {
    width: 16px;
    height: 16px;
  }

  /* The pause bars fill under half of their viewBox. */
  .play.pausable .ia-icon {
    width: 36px;
    height: 36px;
  }

  .spinner,
  .spinner ia-status-indicator {
    display: block;
    width: 24px;
    height: 24px;
  }

  .spinner ia-status-indicator {
    --indicator-width--: 24px;
    --loading-ring-color--: var(--av-player-icon-active-color--, #fff);
  }

  .back .ia-icon {
    width: 22px;
    height: 20px;
  }

  .seconds {
    position: absolute;
    left: 6px;
    bottom: 9px;
    font-size: 10px;
  }

  .previous .ia-icon,
  .next .ia-icon {
    width: 20px;
    height: 20px;
  }

  .settings {
    width: 25px;
  }

  .settings .ia-icon {
    height: 20px;
  }

  .mute {
    width: 44px;
  }

  .mute .ia-icon {
    width: 22px;
    height: 21px;
  }

  .volume {
    display: flex;
    align-items: center;
  }

  .slider {
    width: 0;
    opacity: 0;
    overflow: hidden;
    display: flex;
    align-items: center;
    height: 44px;
  }

  .volume-open .slider {
    width: 135px;
    box-sizing: border-box;
    padding: 0 23px 0 12px;
    opacity: 1;
    overflow: visible;
  }

  .volume-open .mute::after {
    content: '';
    position: absolute;
    left: 10px;
    bottom: 0;
    width: 24px;
    height: 2px;
    background: var(--av-player-icon-active-color--, #fff);
  }

  .volume-range {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 13px;
    margin: 0;
    background: linear-gradient(currentColor, currentColor) center / 100% 3px
      no-repeat;
    color: var(--av-player-icon-active-color--, #fff);
    cursor: pointer;
  }

  .volume-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 13px;
    height: 13px;
    border: 0;
    border-radius: 50%;
    background: currentColor;
  }

  .volume-range::-moz-range-thumb {
    width: 13px;
    height: 13px;
    border: 0;
    border-radius: 50%;
    background: currentColor;
  }

  .after-volume {
    display: flex;
    align-items: center;
  }

  .volume-open .after-volume {
    width: 0;
    opacity: 0;
    overflow: hidden;
  }

  .time {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-width: 93px;
    margin-left: 5px;
    padding-right: 8px;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 12px;
    white-space: nowrap;
  }

  .elapsed {
    min-width: 42px;
    margin-right: 0;
  }

  .total {
    margin-left: auto;
    padding-right: 2px;
  }

  .error {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 13px;
    white-space: nowrap;
  }

  .retry {
    display: inline-block;
    width: auto;
    height: 30px;
    padding: 0 12px;
    border: 1px solid currentColor;
    border-radius: 15px;
    font-size: 13px;
  }
`,Ue=v`
  .wave {
    position: relative;
    flex: 1;
    min-width: 0;
    height: 60px;
    margin-right: 30px;
  }

  ia-waveform-progress {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    --ia-theme-waveform-side-margin: 0px;
    --ia-theme-waveform-fill-color: var(--av-player-played-color--, #aaa);
  }

  /*
    The scrubber draws its rail 2px above the middle and centres its thumb on
    the track, so the thumb is raised to meet the rail and both move down.
  */
  ia-scrubber-bar {
    position: absolute;
    inset: 0;
    transform: translateY(2px);
    --ia-theme-scrubber-bar-height: 60px;
    --ia-theme-scrubber-track-height: 5px;
    --ia-theme-scrubber-track-border: none;
    --ia-theme-scrubber-thumb-diameter: 9px;
    --ia-theme-scrubber-thumb-top-margin: -5px;
    --ia-theme-scrubber-track-color: var(--av-player-rail-color--, #ccc);
    --ia-theme-scrubber-track-fill-color: var(
      --av-player-progress-color--,
      #000
    );
    --ia-theme-scrubber-buffer-color: var(--av-player-buffered-color--, #999);
    --ia-theme-scrubber-focus-outline: 2px solid
      var(--av-player-focus-color--, #5b9dff);
  }
`,Ve=v`
  ia-av-player-menu {
    position: absolute;
    z-index: 1;
    top: 60px;
    left: calc(59px + var(--cast-shift--, 0px));
    width: 322px;
    /* The caret sits under the settings button's centre. */
    --caret-x--: 162.5px;
  }

  ia-av-player-menu.single {
    left: var(--cast-shift--, 0px);
    --caret-x--: 151.5px;
  }

  /* The cast button moves the settings button over by its width. */
  ia-av-player-menu.with-cast {
    --cast-shift--: 35px;
  }

  ia-av-player-menu::before {
    content: '';
    position: absolute;
    left: calc(var(--caret-x--) - 7px);
    top: -7px;
    width: 12px;
    height: 12px;
    border-top: 1px solid #aaa;
    border-left: 1px solid #aaa;
    background: var(--av-player-menu-color--, #262626);
    transform: rotate(45deg);
  }

  @container (max-width: ${x(ge-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${x(be-.02)}px) {
    .time {
      display: none;
    }

    ia-av-player-menu {
      left: calc(50px + var(--cast-shift--, 0px));
      width: 223px;
      --caret-x--: 171.5px;
    }

    ia-av-player-menu.single {
      left: calc(40px + var(--cast-shift--, 0px));
      --caret-x--: 111.5px;
    }
  }

  /* In the error state the message takes the waveform's room. */
  .pill.failed {
    padding-right: 25px;
  }
`;let H=class extends d{constructor(){super(...arguments),this.scrubAction="scrubTo"}get keyRoot(){return this.pill}get menuClass(){const e=this.trackCount<=1?"single":"";return this.castAvailable?`${e} with-cast`:e}render(){const e=this.state.status==="error";return c`
      <div
        class=${w({pill:!0,failed:e})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${tt}
      >
        ${e?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:u}
    `}get errorTemplate(){return c`<div class="error">
      <span>${l("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${l("Try again")}
      </button>
      ${this.casting?this.castTemplate:u}
    </div>`}get transportTemplate(){const e=this.trackCount>1;return c`<div
      class=${w({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${e?this.trackButtonsTemplate:u} ${this.castTemplate}
        ${this.settingsTemplate}
      </div>
      ${this.timeTemplate}
    </div>`}get waveTemplate(){const{duration:e}=this.state,t=this.shownTime,i=this.waveformUrl;return c`<div class="wave">
      ${i&&i!==this.failedWaveformUrl?c`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${i}
            .percentComplete=${e?t/e*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=i}
          ></ia-waveform-progress>`:u}
      ${this.scrubberTemplate}
    </div>`}static get styles(){return[F,qe,Ue,Ve]}};G([o({type:String})],H.prototype,"waveformUrl",2);G([y()],H.prototype,"failedWaveformUrl",2);G([k(".pill")],H.prototype,"pill",2);H=G([_("ia-av-player-audio-controls"),M()],H);var He=Object.defineProperty,ze=Object.getOwnPropertyDescriptor,N=(e,t,i,s)=>{for(var r=s>1?void 0:s?ze(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&He(t,i,r),r};const ot=229,We=["pill","surface"];function Ke(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement&&e!==document.body?e:null}let A=class extends I{constructor(){super(...arguments),this.urlFor=()=>location.href,this.mediaType="audio",this.pictureInPictureAvailable=!1,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=e=>{e.composedPath().includes(this)||(this.dismissedBy=e,this.close(!1))},this.scrolled=()=>this.close()}handleContextMenu(e){const t=e.composedPath();if(!t.some(n=>n instanceof HTMLElement&&We.some(T=>n.classList.contains(T)))||e.shiftKey&&e.button===2)return;e.preventDefault();const s=t[0],r=!e.clientX&&!e.clientY||s.matches("button:focus-visible"),a=s.getBoundingClientRect();this.openAt(r?a.left:e.clientX,r?a.bottom:e.clientY)}openAt(e,t){this.open||(this.returnTo=Ke()),this.reset(),this.open=!0;const s=(this.parentElement??this.getRootNode().host).getBoundingClientRect(),r=Math.min(e-s.left,s.width-ot);this.style.setProperty("left",`${Math.max(r,0)}px`),this.style.setProperty("top",`${t-s.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>{if(this.mediaType==="video"){const a=s.height-this.offsetHeight,n=Math.min(t-s.top,a);this.style.setProperty("top",`${Math.max(n,0)}px`)}this.focusItem(0)})}close(e=!0){if(!this.open)return;const t=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),e&&t&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const e=this.getRootNode(),t=[...e.querySelectorAll("*")].flatMap(s=>s.shadowRoot??[]);let i=e;for(;i instanceof ShadowRoot;)t.push(i),i=i.host.getRootNode();this.scrollRoots=[...t,document],this.scrollRoots.forEach(s=>s.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(e=>e.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?c`<div
      role="menu"
      aria-label=${l("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${e=>e.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate("shortcuts",l("Keyboard shortcuts"),()=>this.requestShortcuts())}
      ${this.pictureInPictureAvailable?this.itemTemplate("pip",l("Picture in picture"),()=>this.requestPictureInPicture()):u}
    </div>`:u}get copyItemsTemplate(){const e=this.mediaType==="video";return[this.itemTemplate("copy",e?l("Copy video link"):l("Copy audio link"),()=>this.copy("copy",!1)),this.itemTemplate("copyAtTime",e?l("Copy video link at current time"):l("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))]}requestPictureInPicture(){this.dispatchEvent(new CustomEvent("pictureinpicturerequest")),this.close()}itemTemplate(e,t,i){let s=t;return this.result?.item===e&&(s=this.result.copied?l("Link copied"):l("Couldn't copy the link.")),c`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${i}
    >
      ${s}
    </button>`}async copy(e,t){const i=this.urlFor(t),{opening:s}=this;let r=!0;try{await navigator.clipboard.writeText(i)}catch{r=!1}this.dispatchEvent(r?new CustomEvent("linkcopied",{detail:{url:i,atCurrentTime:t}}):new CustomEvent("copyfailed")),s===this.opening&&(this.result={item:e,copied:r},clearTimeout(this.closeTimer),r&&(this.closeTimer=setTimeout(()=>this.close(),we)))}requestShortcuts(){const{returnTo:e}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:e}}))}focusItem(e){const{items:t}=this;t[(e+t.length)%t.length]?.focus({preventScroll:!0})}handleKeyDown(e){if(e.key==="Tab"){this.close();return}const t=[...this.items].indexOf(this.shadowRoot?.activeElement),s={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(t-1),ArrowDown:()=>this.focusItem(t+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[e.key];s&&(e.preventDefault(),e.stopPropagation(),s())}static get styles(){return v`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${x(ot)}px;
        max-width: 100%;
        background: rgba(0, 0, 0, 0.9);
      }

      button {
        display: block;
        box-sizing: border-box;
        width: 100%;
        height: 42px;
        padding: 0 8px 0 23px;
        border: 0;
        background: none;
        color: #fff;
        font-family: inherit;
        font-size: 11px;
        text-align: left;
        cursor: pointer;
      }

      button + button {
        height: 43px;
        border-top: 1px solid rgba(255, 255, 255, 0.3);
      }

      button:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      button:focus-visible {
        outline: 2px solid var(--av-player-focus-color--, #5b9dff);
        outline-offset: -2px;
      }
    `}};N([o({attribute:!1})],A.prototype,"urlFor",2);N([o({type:String,attribute:"media-type"})],A.prototype,"mediaType",2);N([o({type:Boolean})],A.prototype,"pictureInPictureAvailable",2);N([y()],A.prototype,"open",2);N([y()],A.prototype,"result",2);N([xt("button")],A.prototype,"items",2);A=N([_("ia-av-player-context-menu"),M()],A);var je=Object.defineProperty,Ge=Object.getOwnPropertyDescriptor,q=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ge(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&je(t,i,r),r};const Ye={clock:!0},z=K*et,Xe=v`
  :host {
    display: block;
    margin: 10px 25px 0;
    color: var(--av-player-text-color--, #fff);
  }

  .list {
    position: relative;
  }

  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    max-height: 280px;
    overflow-y: auto;
  }

  li {
    display: flex;
  }

  li button {
    display: grid;
    grid-template-columns: 9% 60% 1fr;
    /* The row's text sits in its middle, with every column top aligned. */
    align-content: center;
    align-items: start;
    width: 100%;
    min-height: 40px;
    box-sizing: border-box;
    padding: 0;
    border: 3px solid transparent;
    border-radius: 5px;
    background: none;
    color: inherit;
    font-family: inherit;
    font-size: 13.3px;
    line-height: 15px;
    text-align: left;
    cursor: pointer;
  }

  button[aria-current] {
    border-color: var(--av-player-selected-track-color--, #00a1dd);
  }

  button:focus-visible {
    outline: 2px solid var(--av-player-focus-color--, #5b9dff);
    outline-offset: -2px;
  }

  /* Some browsers ring a clicked row once any key is pressed. */
  button[data-pointer-focus]:focus-visible {
    outline: none;
  }

  .number,
  .length {
    box-sizing: border-box;
    padding-right: 10px;
    text-align: right;
    font-weight: 100;
  }

  .title {
    padding-left: 3px;
    overflow-wrap: anywhere;
  }

  .artist {
    display: block;
    font-weight: 100;
  }
`,Qe=v`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${x(ve)}px) {
    ol {
      display: grid;
      grid-template-columns: 100%;
      align-content: start;
      height: 350px;
      max-height: none;
    }

    li {
      width: 49%;
      margin: 0 0.5%;
    }

    ol.paged {
      grid-template-columns: none;
      grid-template-rows: repeat(${x(K)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${x(100/et)}%;
      overflow: auto hidden;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
    }

    ol.paged::-webkit-scrollbar {
      display: none;
    }

    /* Padding, not margin, so a page's snap point is its column's edge. */
    ol.paged li {
      box-sizing: border-box;
      width: 100%;
      margin: 0;
      padding: 0 1%;
    }

    li.page-start {
      scroll-snap-align: start;
    }

    /* Fills out a short last page, so it can still line up. */
    ol.paged.short-end::after {
      content: '';
      grid-row: 1;
      grid-column: var(--last-column--);
    }

    .paged .title-text,
    .paged .artist {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }

    /* A row with an artist has one line for each. */
    .paged .with-artist .title-text,
    .paged .artist {
      -webkit-line-clamp: 1;
    }

    .arrow {
      position: absolute;
      z-index: 1;
      top: 145px;
      display: grid;
      place-items: center;
      width: 37px;
      height: 27px;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      opacity: 0.6;
      cursor: pointer;
    }

    .arrow[hidden] {
      display: none;
    }

    .arrow:hover,
    .arrow:focus-visible {
      opacity: 1;
    }

    /* Flush with the player's edges, so nothing sticks out of it. */
    .previous {
      left: -25px;
    }

    .next {
      right: -25px;
    }

    .arrow .ia-icon {
      width: 25px;
      height: 25px;
    }

    .pages {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 22px;
      font-size: 13px;
    }

    .dot {
      display: grid;
      place-items: center;
      width: 29px;
      height: 22px;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      cursor: pointer;
    }

    .dot span {
      box-sizing: border-box;
      width: 15px;
      height: 15px;
      border: 1px solid currentColor;
      border-radius: 50%;
    }

    .dot[aria-current] span {
      background: currentColor;
    }
  }
`;let R=class extends I{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.unknownLength="",this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>K}get pages(){return Math.max(1,Math.ceil(this.tracks.length/z))}get columns(){return Math.ceil(this.tracks.length/K)}render(){const e=this.pages>1&&this.columns%et!==0;return c`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:u}
        <ol
          class=${w({paged:this.paged,"short-end":e})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${Bt(this.tracks,t=>t.id,(t,i)=>this.rowTemplate(t,i))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:u}
    `}rowTemplate(e,t){const i=t===this.currentIndex;return c`
      <li class=${w({"page-start":t%z===0})}>
        <button
          type="button"
          class=${w({"with-artist":!!e.artist})}
          aria-current=${i?"true":u}
          @click=${s=>{tt(s),this.select(t)}}
          @focus=${()=>this.showPageOf(t)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${t+1}</span>
          <span class="title" title=${this.paged?e.title:u}>
            <span class="title-text">${e.title}</span>
            ${e.artist?c`<span class="artist">${e.artist}</span>`:u}
          </span>
          <span class="length">
            ${e.duration?D(e.duration,Ye):this.unknownLength}
          </span>
        </button>
      </li>
    `}get arrowsTemplate(){return c`<button
        type="button"
        class="arrow previous"
        aria-label=${l("Previous page of tracks")}
        ?hidden=${this.page===0}
        @click=${()=>this.press(this.headedFor-1,"arrow")}
      >
        ${f(Yt)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${l("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${f(Xt)}
      </button>`}get pagesTemplate(){const{pages:e}=this;return e>ye?c`<div class="pages">${this.page+1} / ${e}</div>`:c`<div class="pages">
      ${Array.from({length:e},(t,i)=>{const s=i+1;return c`<button
          type="button"
          class="dot"
          aria-label=${l(P`Page ${s} of ${e}`)}
          aria-current=${i===this.page?"true":u}
          @click=${()=>this.press(i,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}focusFirstRow(){const e=this.list,t=e?.querySelector("button");!e||!t||(e.scrollTop=0,t.focus({preventScroll:!0}))}select(e){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:e}}))}press(e,t){e===this.headedFor||e<0||e>=this.pages||(this.scrollToPage(e,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:e+1,pages:this.pages,control:t}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(e){this.isSideways&&this.scrollToPage(Math.floor(e/z),"auto")}scrollToPage(e,t){const i=this.list;if(!i)return;const s=e*i.clientWidth;this.target=Math.abs(i.scrollLeft-s)<1?null:e,i.scrollTo({left:s,behavior:t})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const e=this.list;e?.clientWidth&&(this.sideways&&e.clientWidth!==this.width||(this.page=Math.min(Math.round(e.scrollLeft/e.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const e=this.list;e&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(e))}handleResize(){const e=this.list?.clientWidth;if(!e){this.sideways=void 0;return}const t=this.isSideways,i=t!==this.sideways,s=e!==this.width;if(this.sideways=t,this.width=e,i)this.revealCurrent("auto");else if(t&&s)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(e){e.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const t=this.shadowRoot?.activeElement;this.focusedArrow=t?.matches(".arrow")?t:null}handleRowKey(e){if(e.ctrlKey||e.metaKey||e.altKey||e.key!==" "&&e.key!=="Enter"||!V(e.currentTarget??void 0))return;const t=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(t)||(e.preventDefault(),e.stopPropagation(),St(e))}updated(e){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),e.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(e)?this.revealCurrent("auto"):e.has("currentIndex")&&this.revealCurrent(this.motion),e.has("tracks")&&this.syncPage()}hasNewTracks(e){const t=e.get("tracks");return t?.length?t.length!==this.tracks.length||t.some((i,s)=>i.id!==this.tracks[s].id):!1}revealCurrent(e){const t=this.list,i=t?.querySelector("[aria-current]");if(!t||!i)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/z),t.classList.contains("paged")?e:"auto");return}const s=t.getBoundingClientRect(),r=i.getBoundingClientRect();r.top<s.top?t.scrollTop-=s.top-r.top:r.bottom>s.bottom&&(t.scrollTop+=r.bottom-s.bottom)}static get styles(){return[F,Xe,Qe]}};q([o({attribute:!1})],R.prototype,"tracks",2);q([o({type:Number})],R.prototype,"currentIndex",2);q([o({type:String})],R.prototype,"unknownLength",2);q([y()],R.prototype,"page",2);q([k("ol")],R.prototype,"list",2);R=q([_("ia-av-player-playlist"),M()],R);var Je=Object.defineProperty,Ze=Object.getOwnPropertyDescriptor,it=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ze(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&Je(t,i,r),r};let j=class extends I{constructor(){super(...arguments),this.mediaType="audio",this.returnTo=null}open(e=null){this.dialog.open||(this.returnTo=e,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return c`<dialog
      aria-labelledby="title"
      @click=${this.handleClick}
      @close=${()=>this.returnTo?.focus({preventScroll:!0})}
    >
      <div class="content">
        <button
          type="button"
          class="close"
          aria-label=${l("Close")}
          @click=${this.close}
        >
          ${f(vt)}
        </button>
        <h2 id="title">${l("Keyboard shortcuts")}</h2>
        <dl>
          ${ue.filter(({videoOnly:e})=>!e||this.mediaType==="video").map(({key:e,label:t})=>c`<div>
                <dt>${t()}</dt>
                <dd><kbd>${e()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(e){e.target===this.dialog&&this.close()}static get styles(){return[F,v`
        dialog {
          width: 284px;
          max-width: calc(100% - 20px);
          box-sizing: border-box;
          padding: 0;
          border: 0;
          background: #262626;
          color: #fff;
          font-family: Arial, sans-serif;
          font-size: 12px;
        }

        dialog::backdrop {
          background: rgba(0, 0, 0, 0.5);
        }

        .content {
          padding: 10px 25px 20px;
        }

        .close {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          margin: 0 -15px 0 auto;
          padding: 0;
          border: 0;
          background: none;
          color: inherit;
          cursor: pointer;
        }

        .close:focus-visible {
          outline: 2px solid var(--av-player-focus-color--, #5b9dff);
        }

        .close .ia-icon {
          width: 24px;
          height: 24px;
        }

        h2 {
          margin: 5px 0 15px;
          font-size: 12px;
        }

        dl {
          margin: 0;
          padding: 0 10px;
        }

        dl div {
          display: flex;
          justify-content: space-between;
          align-items: center;
          min-height: 36px;
        }

        dd {
          margin: 0;
        }

        kbd {
          display: inline-block;
          box-sizing: border-box;
          min-width: 26px;
          padding: 6px 10px;
          background: #fff;
          color: #262626;
          font-family: inherit;
          text-align: center;
          text-transform: uppercase;
        }
      `]}};it([o({type:String,attribute:"media-type"})],j.prototype,"mediaType",2);it([k("dialog")],j.prototype,"dialog",2);j=it([_("ia-av-player-shortcuts"),M()],j);const lt=String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`,ti=new RegExp(String.raw`^\s*${lt}\s*-->\s*${lt}(?:\s.*)?$`),ei=/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/,ii=/<\/?[a-z\d][^>]*>/gi,It={amp:"&",lt:"<",gt:">",nbsp:" ",lrm:"‎",rlm:"‏"},si=new RegExp(`&(${Object.keys(It).join("|")});`,"g");function ct(e){return e.replace(",",".").split(":").reduce((t,i)=>t*60+Number(i),0)}const ri=e=>e.join(`
`).replace(ii,"").replace(si,(t,i)=>It[i]).trim();function ai(e){const t=e.split(`
`);if(ei.test(t[0]))return null;const i=t.findIndex(T=>T.includes("-->")),s=i<0?null:ti.exec(t[i]);if(!s)return null;const r=ct(s[1]),a=ct(s[2]),n=ri(t.slice(i+1));return a>r&&n?{start:r,end:a,text:n}:null}function Mt(e){return e.replace(/^\ufeff/,"").replace(/\r\n?/g,`
`).split(/\n(?:[ \t]*\n)+/).map(t=>ai(t.replace(/^\n+/,""))).filter(t=>!!t).sort((t,i)=>t.start-i.start)}async function Rt(e){const t=await fetch(e);if(!t.ok)throw new Error(`${t.status} for ${e}`);return t.text()}const ni=e=>JSON.stringify(e.map(t=>[t.url,t.label,t.lang]));function ht(e,t){const i=e.findIndex(s=>s.lang===t.lang&&s.label===t.label);return i>=0?i:e.findIndex(s=>s.lang===t.lang)}const oi=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;");class li{constructor(t){this.captions=[],this.key="",this.shown=null,this.videoFullscreen=!1,this.pictureInPicture=!1,this.request=0,this.files=new Map,this.texts=new WeakMap,this.options=t;const{video:i}=t;for(const s of["seeked","emptied"])i.addEventListener(s,()=>this.refresh());this.followNativeDisplays(i)}followNativeDisplays(t){const i=a=>{this.videoFullscreen=a,this.updateMode()},s=a=>{this.pictureInPicture=a,this.updateMode()},r={webkitbeginfullscreen:()=>i(!0),webkitendfullscreen:()=>i(!1),enterpictureinpicture:()=>s(!0),leavepictureinpicture:()=>s(!1),webkitpresentationmodechanged:()=>s(t.webkitPresentationMode==="picture-in-picture")};for(const[a,n]of Object.entries(r))t.addEventListener(a,n)}get index(){return this.shown?this.captions.indexOf(this.shown):-1}sync(){const t=this.options.track(),i=t?.captions??[],s=i===this.captions;if(t?.id===this.trackId&&s)return;const r=ni(i),a=t?.id===this.trackId&&r===this.key,n=this.index;if(this.trackId=t?.id,this.captions=i,this.key=r,a){n>=0&&(this.shown=i[n]);return}this.apply(i[this.carried()]??null)}select(t){this.sync();const i=this.captions[t];!i&&t!==-1||(this.wanted=i??null,this.apply(i??null))}toggle(){if(this.sync(),this.shown){this.select(-1);return}const t=this.last?ht(this.captions,this.last):-1;this.select(Math.max(t,0))}carried(){return this.wanted===null?-1:this.wanted?ht(this.captions,this.wanted):this.captions.findIndex(t=>t.default)}apply(t){const i=this.shown;this.shown=t,t&&(this.last=t),i?.url!==t?.url&&(this.request+=1,this.clear(),this.options.onChange(t),t&&this.fill(t))}async fill(t){const{request:i}=this;let s=[];try{s=await this.read(t.url)}catch{}if(i===this.request){if(!s.length){this.files.delete(t.url),this.shown=null,this.options.onChange(null),this.options.onFail();return}this.addCues(s)}}read(t){let i=this.files.get(t);return i||(i=this.options.load(t).then(Mt),this.files.set(t,i),i.catch(()=>this.files.delete(t))),i}addCues(t){const i=this.ensureTrack();for(const{start:s,end:r,text:a}of t){const n=new VTTCue(s,r,oi(a));this.texts.set(n,a),i.addCue(n)}}ensureTrack(){return this.textTrack||(this.textTrack=this.options.video.addTextTrack("subtitles"),this.textTrack.addEventListener("cuechange",()=>this.refresh()),this.updateMode()),this.textTrack}updateMode(){if(!this.textTrack)return;const t=this.videoFullscreen||this.pictureInPicture;this.textTrack.mode=t?"showing":"hidden"}clear(){const t=this.textTrack?.cues;for(;t?.length;)this.textTrack.removeCue(t[0]);this.options.onText("")}refresh(){const t=Array.from(this.textTrack?.activeCues??[]);this.options.onText(t.map(i=>this.texts.get(i)??"").join(`
`))}}var ci=Object.defineProperty,hi=Object.getOwnPropertyDescriptor,$=(e,t,i,s)=>{for(var r=s>1?void 0:s?hi(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&ci(t,i,r),r};function ui(e){const t=Mt(e);if(!t.length)throw new Error("No cues in the transcript");return new ne(t.map((i,s)=>new oe(s,i.start,i.end-Ie,i.text,!1)))}let S=class extends I{constructor(){super(...arguments),this.label="",this.open=!1,this.currentTime=0,this.duration=0,this.load=Rt,this.files=new Map,this.refocus=!1}async show(e){let t=this.files.get(e);t||(t=this.load(e).then(ui),this.files.set(e,t),t.catch(()=>this.files.delete(e)));let i=null;try{i=await t}catch{}e!==this.url||!this.open||this.result?.url===e||(this.result={url:e,transcript:i},i||this.dispatchEvent(new CustomEvent("transcripterror")))}willUpdate(e){if(!(!e.has("url")&&!e.has("open"))&&((e.has("url")||!this.result?.transcript)&&(this.result=void 0),e.has("url"))){const t=this.shadowRoot?.activeElement;this.refocus=!!t&&!!this.panel?.contains(t)}}updated(e){this.refocus&&(this.refocus=!1,this.toggle?.focus()),(e.has("url")||e.has("open"))&&this.open&&this.url&&!this.result&&this.show(this.url)}render(){return this.url?c`
      <div class="row">
        <button
          type="button"
          class="toggle"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="panel"
          @click=${()=>this.setOpen(!this.open)}
        >
          ${f(Qt)}
          <span>${this.label}</span>
          <span class=${w({caret:!0,closed:!this.open})}>
            ${f(ae)}
          </span>
        </button>
      </div>
      <div
        class="panel"
        id="panel"
        role="region"
        aria-label=${this.label}
        ?hidden=${!this.open}
        @keydown=${this.handleKeyDown}
      >
        ${this.open?this.bodyTemplate:u}
      </div>
    `:u}get bodyTemplate(){const{result:e}=this;if(!e||e.url!==this.url)return c`<div class="note" aria-hidden="true">
        <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
      </div>`;if(!e.transcript)return c`<div class="note">
        ${l("The transcript couldn't be loaded.")}
      </div>`;const t=Math.max(this.duration,this.currentTime);return re(e.url,c`<ia-transcript-view
        class=${w({hours:t>=Oe})}
        .config=${e.transcript}
        .currentTime=${this.currentTime}
        .keyboardNavigation=${!0}
        @transcriptEntrySelected=${this.handlePick}
      ></ia-transcript-view>`)}setOpen(e){this.open=e,this.dispatchEvent(new CustomEvent("transcripttoggle",{detail:{open:e}}))}handleKeyDown(e){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggle?.focus(),this.setOpen(!1))}handlePick(e){const t=e.currentTarget;this.dispatchEvent(new CustomEvent("transcriptpick",{detail:{seconds:e.detail.entry.start}})),queueMicrotask(()=>t.autoScroll=!0)}static get styles(){return[F,v`
        :host {
          display: block;
        }

        .row {
          display: flex;
          align-items: center;
          height: 38px;
        }

        .toggle {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 32px;
          margin-left: 12px;
          padding: 0 6px;
          border: 0;
          background: none;
          color: var(--av-player-text-color--, #fff);
          font-family: inherit;
          font-size: 16px;
          cursor: pointer;
        }

        .toggle:focus-visible {
          outline: 2px solid var(--av-player-focus-color--, #5b9dff);
        }

        .toggle .ia-icon {
          width: 20px;
          height: 20px;
        }

        .toggle .caret .ia-icon {
          display: block;
          width: 12px;
          height: 6px;
        }

        .caret.closed {
          transform: rotate(180deg);
        }

        .panel {
          /* The player's color, else the page's for any transcript. */
          --av-player-transcript-text-color--: var(
            --ia-theme-av-player-transcript-text-color,
            var(--ia-theme-transcript-normal-text-color, #999)
          );
          box-sizing: border-box;
          width: calc(100% - 24px);
          margin: 0 0 8px 14px;
          padding: 10px;
          border: 1px solid
            var(
              --ia-theme-av-player-transcript-border-color,
              rgba(255, 255, 255, 0.2)
            );
          border-radius: 4px;
          background: var(
            --ia-theme-av-player-transcript-background-color,
            rgba(0, 0, 0, 0.85)
          );
          color: var(--av-player-transcript-text-color--);
          font-size: 16px;
          line-height: 23px;
        }

        ia-transcript-view,
        .note {
          height: var(--ia-theme-av-player-transcript-height, 175px);
        }

        ia-transcript-view {
          display: block;
          --ia-theme-transcript-height: var(
            --ia-theme-av-player-transcript-height,
            175px
          );
          --ia-theme-transcript-normal-text-color: var(
            --av-player-transcript-text-color--
          );
          /* Each width holds its longest time and a gap before the lines. */
          --ia-theme-transcript-time-column-width: 50px;
          --ia-theme-transcript-time-line-height: 23px;
          --ia-theme-transcript-auto-scroll-button-width: 190px;
        }

        @container (min-width: ${x(Ae)}px) {
          ia-transcript-view {
            --ia-theme-transcript-entry-display: block;
          }
        }

        /* Room for times with hours, up to 99:59:59. */
        ia-transcript-view.hours {
          --ia-theme-transcript-time-column-width: 75px;
        }

        .note {
          display: grid;
          place-content: center;
        }

        ia-status-indicator {
          width: 24px;
          height: 24px;
          --indicator-width--: 24px;
          --loading-ring-color--: var(--av-player-icon-active-color--, #fff);
        }
      `]}};$([o({type:String})],S.prototype,"url",2);$([o({type:String})],S.prototype,"label",2);$([o({type:Boolean})],S.prototype,"open",2);$([o({type:Number})],S.prototype,"currentTime",2);$([o({type:Number})],S.prototype,"duration",2);$([o({attribute:!1})],S.prototype,"load",2);$([y()],S.prototype,"result",2);$([k(".toggle")],S.prototype,"toggle",2);$([k(".panel")],S.prototype,"panel",2);S=$([_("ia-av-player-transcript"),M()],S);var pi=Object.defineProperty,di=Object.getOwnPropertyDescriptor,B=(e,t,i,s)=>{for(var r=s>1?void 0:s?di(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&pi(t,i,r),r};function mi(e,t,i,s=Ot){const r=(e-t.left-s/2)/(t.width-s);return{x:e-i.left,stageWidth:i.width,fraction:Math.min(Math.max(r,0),1)}}class fi{constructor(t,i){this.pointer=null,this.move=s=>{this.dragging||s.pointerType!=="mouse"||!this.hovers()||this.follow(s,s.currentTarget)},this.leave=()=>{this.dragging||this.set(null)},this.down=s=>{if(s.button!==0)return;const r=s.currentTarget;this.release(),this.dragging=new AbortController;const{signal:a}=this.dragging;window.addEventListener("pointermove",n=>this.follow(n,r),{signal:a});for(const n of["pointerup","pointercancel"])window.addEventListener(n,T=>this.drop(T,r),{signal:a});this.follow(s,r)},this.host=t,this.hovers=i,t.addController(this)}reset(){this.release(),this.pointer=null}hostDisconnected(){this.reset()}drop(t,i){this.release(),t.pointerType==="mouse"&&this.hovers()&&t.composedPath().includes(i)||this.set(null)}release(){this.dragging?.abort(),this.dragging=void 0}follow(t,i){this.set(mi(t.clientX,i.getBoundingClientRect(),this.host.getBoundingClientRect()))}set(t){!t&&!this.pointer||(this.pointer=t,this.host.requestUpdate())}}let O=class extends I{constructor(){super(...arguments),this.seconds=0,this.pointerX=0,this.stageWidth=0,this.compact=!1}render(){const{url:e}=this;return c`${e&&e!==this.failedUrl?c`<img src=${e} alt="" @error=${()=>this.failedUrl=e} />`:u}
      <div class="label">${D(this.seconds,U)}</div>
      <div class="caret"></div>`}updated(){const e=this.offsetWidth,t=Math.max(Math.min(this.pointerX-e/2,this.stageWidth-nt-e),nt);this.style.setProperty("left",`${t}px`),this.style.setProperty("--caret-x--",`${this.pointerX-t}px`)}static get styles(){return v`
      :host {
        position: absolute;
        display: flex;
        flex-direction: column;
        width: max-content;
        pointer-events: none;
      }

      img {
        display: block;
        width: 240px;
        height: 180px;
        object-fit: contain;
        background: #000;
      }

      :host([compact]) img {
        width: 120px;
        height: 90px;
      }

      .label {
        height: 24px;
        padding: 0 8px;
        background: #fff;
        color: #000;
        font-size: 10px;
        line-height: 24px;
        text-align: center;
      }

      .caret {
        position: absolute;
        top: 100%;
        left: var(--caret-x--, 50%);
        border: 5px solid transparent;
        border-top-color: #fff;
        border-bottom: 0;
        transform: translateX(-50%);
      }
    `}};B([o({type:Number})],O.prototype,"seconds",2);B([o({type:String})],O.prototype,"url",2);B([o({type:Number})],O.prototype,"pointerX",2);B([o({type:Number})],O.prototype,"stageWidth",2);B([o({type:Boolean,reflect:!0})],O.prototype,"compact",2);B([y()],O.prototype,"failedUrl",2);O=B([_("ia-av-player-preview")],O);const gi=/^(\d{6})\.jpg$/;function ls(e,t,i,s=Me){const r=`${e}.thumbs/${i}_`;return t.flatMap(a=>{if(!a.startsWith(r))return[];const n=gi.exec(a.slice(r.length));return n?[{name:a,seconds:Number(n[1])}]:[]}).sort((a,n)=>a.seconds-n.seconds).map(({name:a,seconds:n},T)=>({start:T===0?0:Math.max(n-s,0),url:le(e,a)}))}function bi(e,t){let i;for(const s of e){if(s.start>t)break;i=s}return i}var vi=Object.defineProperty,yi=Object.getOwnPropertyDescriptor,b=(e,t,i,s)=>{for(var r=s>1?void 0:s?yi(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&vi(t,i,r),r};const xi="button, input, .bar, .endscreen",Lt=e=>e.composedPath().some(t=>t instanceof Element&&t.matches(".endscreen")),wi=v`
  button {
    position: relative;
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font-family: inherit;
    cursor: pointer;
  }

  button:hover:not([aria-disabled='true']),
  button:focus-visible {
    color: var(--av-player-icon-active-color--, #fff);
  }

  .cast[aria-pressed='true'] {
    color: var(--av-player-icon-active-color--, #fff);
  }

  button[aria-disabled='true'] {
    opacity: 0.4;
    cursor: default;
  }

  button:focus-visible,
  .volume-range:focus-visible,
  .surface:focus-visible {
    outline: 2px solid var(--av-player-focus-color--, #5b9dff);
    outline-offset: -2px;
  }

  /* Some browsers ring a clicked button once any key is pressed. */
  button[data-pointer-focus]:focus-visible {
    outline: none;
  }

  .ia-icon {
    width: 24px;
    height: 24px;
  }

  .play .ia-icon {
    width: 16px;
    height: 16px;
  }

  /* The pause bars fill under half of their viewBox. */
  .play.pausable .ia-icon {
    width: 36px;
    height: 36px;
  }

  .back .ia-icon {
    width: 22px;
    height: 20px;
  }

  .seconds {
    position: absolute;
    left: 16px;
    bottom: 9px;
    font-size: 10px;
  }

  .previous .ia-icon,
  .next .ia-icon,
  .fullscreen .ia-icon {
    width: 20px;
    height: 20px;
  }

  .end-button .ia-icon {
    width: 18px;
    height: 20px;
  }

  /* The gear has no fill of its own. */
  .settings .ia-icon {
    fill: currentColor;
  }
`,ki=v`
  .bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 61px;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
    transition: opacity 0.2s;
  }

  .seek {
    position: absolute;
    left: 10px;
    right: 14px;
    bottom: 43.5px;
    height: 17px;
    /* A finger dragging along the row scrubs rather than scrolls. */
    touch-action: none;
  }

  /*
    The scrubber draws its rail 2px above the middle and centres its thumb on
    the track, so the thumb is raised to meet the rail and both move down.
  */
  ia-scrubber-bar {
    display: block;
    transform: translateY(2px);
    --ia-theme-scrubber-bar-height: 17px;
    --ia-theme-scrubber-track-height: 5px;
    --ia-theme-scrubber-track-border: none;
    --ia-theme-scrubber-thumb-diameter: ${x(Ot)}px;
    --ia-theme-scrubber-thumb-border: none;
    --ia-theme-scrubber-thumb-top-margin: -6px;
    --ia-theme-scrubber-track-color: var(
      --ia-theme-av-player-rail-color,
      rgba(255, 255, 255, 0.2)
    );
    --ia-theme-scrubber-track-fill-color: var(
      --ia-theme-av-player-progress-color,
      #f2f2f2
    );
    --ia-theme-scrubber-buffer-color: var(
      --ia-theme-av-player-buffered-color,
      rgba(255, 255, 255, 0.4)
    );
    --ia-theme-scrubber-focus-outline: 2px solid
      var(--av-player-focus-color--, #5b9dff);
  }

  .buttons {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 0;
    display: flex;
    align-items: center;
  }

  .time {
    display: flex;
    gap: 4px;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 12px;
    white-space: nowrap;
  }

  .gap {
    flex: 1;
  }
`,Ti=v`
  .volume {
    position: relative;
  }

  /* Reaches down to the button, so the pointer can cross to the rail. */
  .slider {
    position: absolute;
    bottom: 100%;
    left: 0;
    width: 44px;
    height: 120px;
    opacity: 0;
    pointer-events: none;
  }

  .volume-open .slider {
    opacity: 1;
    pointer-events: auto;
  }

  .volume-open .mute::after {
    content: '';
    position: absolute;
    left: calc(50% - 12px);
    bottom: 0;
    width: 24px;
    height: 2px;
    background: var(--av-player-icon-active-color--, #fff);
  }

  /* A level range turned upright, which every browser draws the same. */
  .volume-range {
    -webkit-appearance: none;
    appearance: none;
    position: absolute;
    left: -22px;
    bottom: 63.5px;
    width: 88px;
    height: 13px;
    margin: 0;
    transform: rotate(-90deg);
    background: linear-gradient(currentColor, currentColor) center / 100% 5px
      no-repeat;
    color: var(--av-player-icon-active-color--, #fff);
    cursor: pointer;
  }

  .volume-range::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 13px;
    height: 13px;
    border: 0;
    border-radius: 50%;
    background: currentColor;
  }

  .volume-range::-moz-range-thumb {
    width: 13px;
    height: 13px;
    border: 0;
    border-radius: 50%;
    background: currentColor;
  }
`,Si=v`
  :host {
    display: block;
    /* The menu's height comes from the stage's. */
    container-type: size;
    color: var(--av-player-icon-color--, rgba(255, 255, 255, 0.8));
  }

  .surface {
    position: absolute;
    inset: 0;
    -webkit-tap-highlight-color: transparent;
  }

  .surface:focus:not(:focus-visible) {
    outline: none;
  }

  .hidden .bar,
  .hidden .center.hideable {
    opacity: 0;
    pointer-events: none;
  }

  .hidden.playing {
    cursor: none;
  }

  .center {
    transition: opacity 0.2s;
  }

  .big,
  .spinner-box {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 88px;
    height: 88px;
    transform: translate(-50%, -50%);
  }

  /* A fixed cell, so a glyph box larger than the button stays centred. */
  .big {
    grid-template: 100% / 100%;
    justify-items: center;
  }

  .big .ia-icon,
  .big.play .ia-icon {
    width: 72px;
    height: 72px;
  }

  .big.play.pausable .ia-icon {
    width: 160px;
    height: 160px;
  }

  ia-status-indicator {
    display: block;
    width: 100%;
    height: 100%;
    --indicator-width--: 100%;
    --loading-ring-color--: var(--av-player-icon-active-color--, #fff);
  }

  .error {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 0 12px;
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 13px;
    text-align: center;
  }

  .error .fullscreen {
    position: absolute;
    right: 12px;
    bottom: 0;
  }

  /* The center button is the one Play before the video starts. */
  .idle .bar .play {
    visibility: hidden;
  }

  .retry {
    width: auto;
    height: 30px;
    padding: 0 12px;
    border: 1px solid currentColor;
    border-radius: 15px;
    font-size: 13px;
  }

  ia-av-player-menu {
    position: absolute;
    z-index: 1;
    right: 12px;
    bottom: 57px;
    width: 284px;
    --av-player-menu-options-max-height--: min(242px, calc(100cqh - 115px));
  }
`,$i=v`
  .captions {
    position: absolute;
    left: 5%;
    right: 5%;
    bottom: 69px;
    color: var(--av-player-caption-color--, #fff);
    font-size: clamp(16px, 2.5cqi, 32px);
    line-height: 1.4;
    text-align: center;
    white-space: pre-line;
    pointer-events: none;
  }

  .hidden .captions {
    bottom: 12px;
  }

  .captions span {
    padding: 0 4px;
    background: var(--av-player-caption-background--, #000);
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }

  ia-av-player-preview {
    bottom: 68px;
  }

  .hidden ia-av-player-preview {
    display: none;
  }

  .casting {
    position: absolute;
    left: 12px;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 16px;
    text-align: center;
    text-shadow: 0 0 4px #000;
    pointer-events: none;
  }

  /* Above the loading ring, which takes the center. */
  .casting.busy {
    top: calc(50% - 68px);
  }

  /* Clear of the compact layout's center buttons. */
  .compact .casting {
    top: calc(50% - 40px);
  }

  @container (max-width: ${x(Se-.02)}px) {
    .surface:not(.compact) .buttons button {
      width: 40px;
    }

    .surface.has-end-screen:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${x($e-.02)}px) {
    .surface.has-end-screen:not(.compact) .buttons button {
      width: 40px;
    }
  }

  /*
    With the cast button, the full bar has to give up room sooner. These come
    after the rules above, to win over them.
  */
  @container (max-width: ${x(Pe-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 40px;
    }
  }

  @container (max-width: ${x(_e-.02)}px) {
    .surface.has-cast:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${x(Ee-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 36px;
    }
  }

  @container (max-width: ${x(Ce-.02)}px) {
    .surface.has-cast.compact .total {
      display: none;
    }
  }
`,Pi=v`
  .endscreen {
    position: absolute;
    inset: 0 0 44px 0;
    box-sizing: border-box;
    padding-bottom: 17px;
    overflow: auto;
    background: rgba(0, 0, 0, 0.7);
    color: var(--av-player-icon-active-color--, #fff);
  }
`,_i=v`
  .compact .buttons {
    left: 4px;
    right: 4px;
    bottom: 6px;
  }

  .compact .buttons button {
    width: 32px;
    height: 32px;
  }

  .compact .big,
  .compact .spinner-box {
    width: 44px;
    height: 44px;
  }

  .compact .big .ia-icon,
  .compact .big.play .ia-icon {
    width: 36px;
    height: 36px;
  }

  .compact .big.play.pausable .ia-icon {
    width: 80px;
    height: 80px;
  }

  .center .back {
    position: absolute;
    top: 50%;
    left: calc(50% - 100px);
    transform: translate(-50%, -50%);
  }

  .center .back .ia-icon {
    width: 44px;
    height: 40px;
  }

  .compact ~ ia-av-player-menu {
    inset: 0;
    width: auto;
    overflow: hidden;
    background: var(--av-player-menu-color--, #262626);
    --av-player-menu-options-max-height--: calc(100cqh - 58px);
  }
`;let m=class extends d{constructor(){super(...arguments),this.fullscreenAvailable=!1,this.fullscreen=!1,this.pictureInPictureAvailable=!1,this.pictureInPicture=!1,this.captions=[],this.captionIndex=-1,this.captionText="",this.qualities=[],this.quality=-1,this.thumbnails=[],this.controlsHideDelay=Ct,this.pressDismissed=()=>!1,this.hasEndScreen=!1,this.endScreenShown=!1,this.endScreenOpened=!1,this.endScreenLabel="",this.compact=!1,this.dismissed=!1,this.barFocused=!1,this.scrubAction="seekTo",this.seekHover=new fi(this,()=>!this.compact),this.pointerOnBar=!1,this.press={type:"",onlyCloses:!1,barShown:!0},this.pointerFocused=null,this.resizes=new ResizeObserver(([e])=>{this.compact=e.contentRect.width<ke})}get keyRoot(){return this.shadowRoot?.querySelector(".surface")}get settingsIcon(){return Jt}get playGlyph(){return this.state.status==="loading"&&!this.compact?f(yt):super.playGlyph}get menuButtons(){const e=this.shadowRoot?.querySelector(".cc"),t=super.menuButtons;return e?[...t,e]:t}get menuSections(){const e=super.menuSections;return this.qualities.length>1&&e.unshift(this.qualitySection),this.captions.length&&e.push(this.captionSection),e}get qualitySection(){return{id:"quality",label:l("Quality"),icon:Zt,options:this.qualities.map(({index:e,source:t})=>({value:e,label:t.label??`${t.height}p`})),selected:this.quality}}get captionSection(){return{id:"captions",label:l("Captions"),icon:at,options:[{value:-1,label:l("Off")},...this.captions.map(({label:e},t)=>({value:t,label:e}))],selected:this.captionIndex}}optionAction(e){const{section:t,value:i}=e;return t==="quality"?{type:"setQuality",value:i}:t==="captions"?{type:"setCaption",value:i}:super.optionAction(e)}keyAction(e,t){const i={seek:this.seekStep,volume:this.volumeStep};return wt(e,t,i,!0)}handleKeyDown(e){this.activity();const t=this.endScreenShown&&this.endScreenOpened;if(e.key==="Escape"&&!this.menuOpen&&t){e.preventDefault(),e.stopPropagation(),this.send({type:"toggleEndScreen"}),this.shadowRoot?.querySelector(".end-button")?.focus();return}e.key!=="Escape"&&Lt(e)||super.handleKeyDown(e)}get barHidden(){return this.endScreenShown||this.casting?!1:this.state.status==="idle"?!this.barFocused:this.dismissed}render(){const{status:e}=this.state;return c`
      <div
        class=${w({surface:!0,compact:this.compact,idle:e==="idle"&&!this.endScreenShown&&!this.casting,hidden:this.barHidden,playing:e==="playing","has-end-screen":this.hasEndScreen,"has-cast":this.castAvailable})}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${e==="error"?this.errorTemplate:[this.castingTemplate,this.captionTemplate,this.endScreenTemplate,this.centerTemplate,this.barTemplate,this.previewTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:u}
    `}get errorTemplate(){return c`<div class="error">
      <span>${l("This video can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${l("Try again")}
      </button>
      ${this.casting?this.castTemplate:u}
      ${this.fullscreen?this.fullscreenTemplate:u}
    </div>`}get castingTemplate(){const e=this.castDevice;if(!this.casting||!e||this.endScreenShown)return u;const t=this.state.status==="loading"&&!this.compact;return c`<div class=${w({casting:!0,busy:t})}>
      ${l(P`Playing on ${e}`)}
    </div>`}get endScreenTemplate(){return c`<div
      class="endscreen"
      part="endscreen"
      role="region"
      aria-label=${this.endScreenLabel}
      ?hidden=${!this.endScreenShown}
    >
      <slot name="endscreen"></slot>
    </div>`}get centerTemplate(){const{status:e,wantsToPlay:t}=this.state,i=e==="idle";return this.endScreenShown?u:this.compact?c`<div class=${w({center:!0,hideable:!i})}>
      ${i?u:this.backTemplate} ${this.bigPlayTemplate(t)}
    </div>`:e==="loading"?this.spinnerTemplate:i&&!this.casting?this.bigPlayTemplate(t):u}get spinnerTemplate(){return c`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`}bigPlayTemplate(e){return c`<button
      type="button"
      class=${w({play:!0,big:!0,pausable:e})}
      aria-label=${e?l("Pause"):l("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get barTemplate(){const e=this.state.duration>=Te;return c`<div
      class=${w({bar:!0,long:e})}
      @pointerenter=${()=>this.pointerOnBar=!0}
      @pointerleave=${()=>this.pointerOnBar=!1}
      @focusin=${()=>this.barFocused=!0}
      @focusout=${this.handleBarBlur}
    >
      <div
        class="seek"
        @pointerenter=${this.seekHover.move}
        @pointermove=${this.seekHover.move}
        @pointerleave=${this.seekHover.leave}
        @pointerdown=${this.seekHover.down}
      >
        ${this.scrubberTemplate}
      </div>
      <div class=${w({buttons:!0,"volume-open":this.volumeOpen})}>
        ${this.barStartTemplate}
        <span class="gap"></span>
        ${this.trackCount>1?this.trackButtonsTemplate:u}
        ${this.endButtonTemplate} ${this.castTemplate} ${this.captionsTemplate}
        ${this.settingsTemplate} ${this.pictureInPictureTemplate}
        ${this.fullscreenTemplate}
      </div>
    </div>`}get barStartTemplate(){const{compact:e,endScreenShown:t}=this;return[!e||t?this.playTemplate:u,e?u:this.backTemplate,this.volumeTemplate,!e||!t?this.timeTemplate:u]}get endButtonTemplate(){if(!this.hasEndScreen)return u;const e=this.endScreenShown&&!this.endScreenOpened;return c`<button
      type="button"
      class="end-button"
      aria-label=${this.endScreenLabel}
      aria-pressed=${this.endScreenShown?"true":"false"}
      aria-disabled=${e?"true":"false"}
      @click=${()=>{e||this.send({type:"toggleEndScreen"})}}
    >
      ${f(te)}
    </button>`}get captionsTemplate(){return this.captions.length?c`<button
      type="button"
      class="cc"
      aria-label=${l("Captions")}
      aria-pressed=${this.captionIndex>=0?"true":"false"}
      @click=${this.toggleCaptionMenu}
    >
      ${f(at)}
    </button>`:u}toggleCaptionMenu(e){this.menuOpen&&this.menuSection==="captions"?this.closeMenu():this.openMenu(e.currentTarget,"captions")}get captionTemplate(){return this.captionText?c`<div class="captions"><span>${this.captionText}</span></div>`:u}get previewTemplate(){const{pointer:e}=this.seekHover,{duration:t}=this.state;if(!e||!t)return u;const i=e.fraction*t;return c`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${i}
      .url=${bi(this.thumbnails,i)?.url}
      .pointerX=${e.x}
      .stageWidth=${e.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`}get pictureInPictureTemplate(){return!this.pictureInPictureAvailable||this.compact?u:c`<button
      type="button"
      class="pip"
      aria-label=${l("Picture in picture")}
      aria-pressed=${this.pictureInPicture?"true":"false"}
      @click=${()=>this.send({type:"togglePictureInPicture"})}
    >
      ${f(ee)}
    </button>`}get fullscreenTemplate(){return this.fullscreenAvailable?c`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen?l("Exit full screen"):l("Full screen")}
      @click=${()=>this.send({type:"toggleFullscreen"})}
    >
      ${f(this.fullscreen?ie:se)}
    </button>`:u}handleBarBlur(e){const t=e.currentTarget;this.barFocused=t.contains(e.relatedTarget)}get held(){let e=this.shadowRoot?.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return this.menuOpen||this.scrubbing||this.scrubValue!==null||this.pointerOnBar||!!e&&!e.classList.contains("surface")&&!V(e)&&e.matches(":focus-visible")}activity(){this.dismissed=!1,this.armHide()}armHide(){clearTimeout(this.hideTimer),this.state.status==="playing"&&(this.hideTimer=setTimeout(()=>{this.held?this.armHide():this.dismissed=!0},this.controlsHideDelay))}handlePointerDown(e){this.press={type:e.pointerType,onlyCloses:this.dismissedBy===e||this.pressDismissed(e),barShown:!this.barHidden},e.pointerType!=="touch"&&this.activity()}handlePointerMove(e){e.pointerType==="mouse"&&this.activity()}handleClick(e){const{status:t}=this.state;if(t==="error")return;e.composedPath().some(s=>s instanceof Element&&s.matches(xi))||this.press.onlyCloses?this.activity():this.press.type==="touch"&&t!=="idle"?this.toggleBar(this.press.barShown):this.send({type:"togglePlay"})}toggleBar(e){if(!e){this.activity();return}clearTimeout(this.hideTimer),this.dismissed=!0}willUpdate(e){if(super.willUpdate(e),this.pointerFocused=this.pointerFocusedButton(),(e.has("compact")||e.has("fullscreen")||e.has("endScreenShown")||e.has("casting"))&&(this.focusedBefore=this.shadowRoot?.activeElement),!e.has("state"))return;const t=e.get("state"),{status:i}=this.state;i!==t?.status&&(this.keepPlayFocused(t?.status),i!=="playing"&&(this.dismissed=!1),i==="error"&&(this.pointerOnBar=!1,this.barFocused=!1,this.seekHover.reset()))}keepPlayFocused(e){const t=this.shadowRoot?.activeElement;e==="idle"&&t?.classList.contains("big")&&(this.restoreFocus=!this.compact),this.state.status==="idle"&&t?.matches(".bar .play")&&(this.restoreFocus=!0)}updated(e){super.updated(e);const t=e.get("state");e.has("state")&&t?.status!==this.state.status&&this.armHide(),this.handOnFocus();const i=this.shadowRoot?.activeElement;this.pointerFocused&&i!==this.pointerFocused&&Z(i)}firstUpdated(){this.keyRoot?.addEventListener("click",tt,!0)}pointerFocusedButton(){const e=this.shadowRoot?.activeElement;return e&&V(e)?e:null}handOnFocus(){const e=this.focusedBefore;if(this.focusedBefore=void 0,!e||e.isConnected)return;const t=e.classList.contains("back")?".back":".play";(this.shadowRoot?.querySelector(t)??this.retryButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.resizes.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizes.disconnect(),clearTimeout(this.hideTimer),this.pointerOnBar=!1,this.barFocused=!1}static get styles(){return[F,Si,ki,wi,Ti,$i,Pi,_i,v`
        .compact .long .total {
          display: none;
        }
      `]}};b([o({type:Boolean})],m.prototype,"fullscreenAvailable",2);b([o({type:Boolean})],m.prototype,"fullscreen",2);b([o({type:Boolean})],m.prototype,"pictureInPictureAvailable",2);b([o({type:Boolean})],m.prototype,"pictureInPicture",2);b([o({attribute:!1})],m.prototype,"captions",2);b([o({type:Number})],m.prototype,"captionIndex",2);b([o({type:String})],m.prototype,"captionText",2);b([o({attribute:!1})],m.prototype,"qualities",2);b([o({type:Number})],m.prototype,"quality",2);b([o({attribute:!1})],m.prototype,"thumbnails",2);b([o({type:Number,attribute:"controls-hide-delay"})],m.prototype,"controlsHideDelay",2);b([o({attribute:!1})],m.prototype,"pressDismissed",2);b([o({type:Boolean})],m.prototype,"hasEndScreen",2);b([o({type:Boolean})],m.prototype,"endScreenShown",2);b([o({type:Boolean})],m.prototype,"endScreenOpened",2);b([o({type:String})],m.prototype,"endScreenLabel",2);b([y()],m.prototype,"compact",2);b([y()],m.prototype,"dismissed",2);b([y()],m.prototype,"barFocused",2);m=b([_("ia-av-player-video-controls"),M()],m);function ut(e,t){return e.webkitShowPlaybackTargetPicker?"airplay":e.remote?t?"adapter":"remote":null}function Ei(e,t,i){e.addEventListener("webkitplaybacktargetavailabilitychanged",s=>{const{availability:r}=s;t.available(r==="available")},{signal:i}),e.addEventListener("webkitcurrentplaybacktargetiswirelesschanged",()=>t.active(!!e.webkitCurrentPlaybackTargetIsWireless),{signal:i})}function Ci(e,t,i,s){const{remote:r}=e;r.addEventListener("connect",()=>i.active(!0),{signal:s}),r.addEventListener("disconnect",()=>i.active(!1),{signal:s}),r.watchAvailability(n=>{s.aborted||i.available(n)}).then(n=>{const T=()=>{r.cancelWatchAvailability(n).catch(()=>{})};s.aborted?T():s.addEventListener("abort",T)},()=>{s.aborted||i.available(t)})}function Ai(e,t,i,s){t==="airplay"?Ei(e,i,s):t&&Ci(e,t==="adapter",i,s)}const Oi=/^((audio|video)\/mp4|audio\/(mpeg|mp3))\b/i,Ii={length:0,start:()=>0,end:()=>0};class Mi extends EventTarget{constructor(t,i){super(),this.preload="none",this.defaultPlaybackRate=1,this.url="",this.position=0,this.length=NaN,this.level=1,this.silent=!1,this.rate=1,this.stopped=!0,this.over=!1,this.ready=!1,this.spent=!1,this.queued=!1,this.request=0,this.rolling=!1,this.devicePaused=!0,this.errorSeen=!1,this.closed=!1,this.session=t,this.describe=i,t.onState(s=>this.update(s))}get src(){return this.url}set src(t){this.url=t,this.position=0,this.length=NaN,this.over=!1,this.queueLoad()}get currentTime(){return this.position}set currentTime(t){const i=Math.abs(t-this.position)>At;this.position=t,this.over=!1,i&&this.ready&&!this.spent&&this.command(()=>this.session.seekTo(t)),this.emitSoon("seeked")}get duration(){return this.length}get paused(){return this.stopped}get ended(){return this.over}get readyState(){return this.ready?HTMLMediaElement.HAVE_METADATA:HTMLMediaElement.HAVE_NOTHING}get buffered(){return Ii}get volume(){return this.level}set volume(t){this.level=t,this.command(()=>this.session.setVolume(t)),this.emitSoon("volumechange")}get muted(){return this.silent}set muted(t){this.silent=t,this.command(()=>this.session.setMuted(t)),this.emitSoon("volumechange")}get playbackRate(){return this.rate}set playbackRate(t){this.rate=t,this.ready&&this.command(()=>this.session.setRate?.(t)),this.emitSoon("ratechange")}canPlayType(t){return Oi.test(t)?"probably":""}hasAttribute(t){return t==="src"&&!!this.url}removeAttribute(t){t==="src"&&(this.url="",this.request+=1,this.ready=!1,this.position=0,this.length=NaN,this.over=!1,this.command(()=>this.session.pause()))}load(){}play(){return this.stopped=!1,this.over=!1,this.spent?this.queueLoad():this.ready&&this.command(()=>this.session.play()),Promise.resolve()}pause(){this.stopped=!0,this.rolling=!1,this.ready&&this.command(()=>this.session.pause())}close(){this.closed=!0,this.request+=1}command(t){this.closed||t()}emit(t){this.dispatchEvent(new Event(t))}emitSoon(t){queueMicrotask(()=>this.emit(t))}queueLoad(){this.ready=!1,this.spent=!1,this.rolling=!1,this.request+=1,!this.queued&&(this.queued=!0,queueMicrotask(()=>this.sendLoad()))}sendLoad(){if(this.queued=!1,this.closed||!this.url)return;const{request:t}=this,i=!this.stopped,s=this.describe(this.url);this.devicePaused=!0,this.errorSeen=!1,this.session.load(s,i).then(()=>{t===this.request&&this.loaded(i,s.startTime)},()=>{t===this.request&&this.emit("error")})}loaded(t,i){this.ready=!0,this.position=i,this.command(()=>this.session.setRate?.(this.rate)),t===this.stopped&&this.command(()=>this.stopped?this.session.pause():this.session.play()),this.emit("loadedmetadata")}update(t){this.closed||(this.updateVolume(t),this.ready&&(this.updateDuration(t.duration),t.error?this.fail():t.ended?this.finish():this.spent||(this.updateTime(t.currentTime),this.updatePlaying(t))))}updateVolume({volume:t,muted:i}){t===this.level&&i===this.silent||(this.level=t,this.silent=i,this.emit("volumechange"))}updateDuration(t){!(t>0)||t===this.length||(this.length=t,this.emit("durationchange"))}updateTime(t){t!==this.position&&(this.position=t,this.emit("timeupdate"))}fail(){this.errorSeen||(this.errorSeen=!0,this.emit("error"))}finish(){this.spent||(this.spent=!0,this.over=!0,this.stopped=!0,this.rolling=!1,this.length>0&&(this.position=this.length),this.emit("ended"))}updatePlaying({paused:t,buffering:i}){t!==this.devicePaused&&(this.devicePaused=t,this.stopped=t,t&&(this.rolling=!1),this.emit(t?"pause":"play"),!t&&i&&this.emit("waiting")),!(t||this.stopped||i!==this.rolling)&&(this.rolling=!i,this.emit(i?"waiting":"playing"))}}class Ri{constructor(t){this._kind=null,this.available=!1,this.native=!1,this.connecting=!1,this.generation=0,this.options=t}get kind(){return this._kind}get offered(){return this.available||this.active}get active(){return this.native||!!this.remote}get remoteControlled(){return!!this.remote}get deviceName(){return this.remote?.session.deviceName}get speedAvailable(){return!this.remote||!!this.remote.session.setRate}watch(){this.watcher?.abort();const t=this.options.media(),i=ut(t,!!this.options.adapter());i!==this._kind&&(this.available=!1),this._kind=i,this.watcher=new AbortController,Ai(t,this._kind,{available:s=>{this.available=s,this.options.onUpdate()},active:s=>this.setNative(s)},this.watcher.signal),this.options.onUpdate()}unwatch(){this.watcher?.abort(),this.available=!1,this.setNative(!1)}setNative(t){t!==this.native&&(this.native=t,this.options.onActive(t))}toggle(){if(this.remote){this.stop();return}const t=this.options.media(),i=ut(t,!!this.options.adapter());i==="airplay"?t.webkitShowPlaybackTargetPicker():i==="remote"?t.remote.prompt().catch(()=>{}):i==="adapter"&&this.connect(this.options.adapter())}async connect(t){if(this.connecting)return;this.connecting=!0;const{generation:i}=this;let s=null;try{s=await t.connect()}catch{i===this.generation&&this.options.onFail()}finally{this.connecting=!1}s&&(i!==this.generation?s.end():this.start(s))}start(t){const i=new Mi(t,this.options.describe);this.remote=i,this.watcher?.abort(),t.onEnd(()=>{this.remote===i&&this.stop({endSession:!1})}),this.options.onStart(i),this.options.onActive(!0,t.deviceName)}stop({endSession:t=!0}={}){this.generation+=1;const{remote:i}=this;i&&(this.remote=void 0,i.close(),t&&i.session.end(),this.options.onStop(),this.watch(),this.options.onActive(!1,i.session.deviceName))}cancel(){this.stop(),this.unwatch()}}class Li{constructor(t){this.videoActive=!1,this.lastActive=!1,this.options=t,this.video=t.video,this.video.addEventListener("webkitbeginfullscreen",()=>{this.videoActive=!0,this.sync()}),this.video.addEventListener("webkitendfullscreen",()=>{this.videoActive=!1,this.sync()}),this.video.addEventListener("pause",()=>{this.video.paused&&this.pending?.abort()})}get supported(){return!!(this.options.stage()??document.documentElement).requestFullscreen||!!this.video.webkitEnterFullscreen}get active(){if(this.videoActive)return!0;const t=this.options.stage(),i=t?.getRootNode();return!!t&&i?.fullscreenElement===t}sync(){const{active:t}=this;t!==this.lastActive&&(this.lastActive=t,this.options.onChange(t))}async toggle(){try{this.active?await this.exit():await this.enter()}catch{}}leaveVideo(){this.videoActive&&this.video.webkitExitFullscreen?.()}leave(){this.pending?.abort(),this.active?this.toggle():this.sync()}async exit(){if(this.videoActive){this.video.webkitExitFullscreen?.();return}try{await document.exitFullscreen()}finally{this.sync()}}async enter(){const t=this.options.stage();t?.requestFullscreen?await t.requestFullscreen():this.video.webkitEnterFullscreen&&this.enterVideo()}enterVideo(){if(this.pending?.abort(),this.video.readyState!==HTMLMediaElement.HAVE_NOTHING){this.video.webkitEnterFullscreen?.();return}this.pending=new AbortController,this.video.addEventListener("loadedmetadata",()=>{try{this.video.webkitEnterFullscreen?.()}catch{}},{once:!0,signal:this.pending.signal}),this.options.play()}}const st="video/ogg",Ni=`${st}; codecs="theora"`,pt=e=>e.mimetype.startsWith(st),dt=(e,t)=>Math.min(Math.max(e,0),t),mt=e=>JSON.stringify(e.sources.map(t=>t.url)),ft=(e,t)=>!!t&&e.id===t.id&&mt(e)===mt(t);class Bi{constructor(t,i){this.unmuteVolume=me,this.listeners=new AbortController,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.failedSources=new Set,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this.requestedTime=0,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=t,this.options=i,t.volume=$t,this.lastVolume=this.volumeKey,this.listen()}listen(){const t={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>this.changed(),progress:()=>this.changed(),timeupdate:()=>this.timeChanged(),seeking:()=>this.handleSeeking(),seeked:()=>this.timeChanged(),volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()},{signal:i}=this.listeners;for(const[s,r]of Object.entries(t))this.media.addEventListener(s,r,{signal:i})}setMedia(t,{keepVolume:i=!1}={}){const s=this.media;if(t===s)return;const r=this.currentTime;this.listeners.abort(),s.pause(),this.resetPreload(),this.clearSource(),this.media=t,this.listeners=new AbortController,i||(t.volume=s.volume,t.muted=s.muted),this.lastVolume=this.volumeKey,this.applyRate(),this.listen(),this.rolling=!1,this.failed=!1,this.index>=0&&this.moveSource(r),this.changed()}moveSource(t){this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback()}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:t}=this.media;return this.index<0?0:Number.isFinite(t)&&t>0?t:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:t}=this.media,i=this.currentTime;for(let s=0;s<t.length;s+=1)if(t.start(s)<=i&&i<=t.end(s))return t.end(s);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(t){Number.isFinite(t)&&(this.media.volume=dt(t,1),this.changed())}get muted(){return this.media.muted}set muted(t){this.media.muted=t,this.changed()}get playbackRate(){return this._rate}set playbackRate(t){t>0&&(this._rate=t,this.applyRate(),this.changed())}get initialTrackId(){return this._initialTrackId}set initialTrackId(t){this._initialTrackId=t,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(t){this._startTime=t>0?t:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const t=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(t,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,sourceIndex:this.sourceIndex,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(t){const i=this._tracks,s=this.currentTrack;if(this._tracks=t,!(t.length===i.length&&t.every((a,n)=>ft(a,i[n])))){const a=t.findIndex(n=>n.id===s?.id);s&&a>=0&&ft(s,t[a])?this.index=a:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.options.onMove?.(),this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(t){if(this.index<0||!Number.isFinite(t))return;const i=dt(t,this.duration||Number.MAX_SAFE_INTEGER);this.commands+=1,this.finished=!1,this.startSpent=!0,this.options.onMove?.(),this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=i:(this.pendingSeek=null,this.moveTo(i)),this.options.onSeek?.(),this.timeChanged()}seekBy(t){this.seekTo(this.currentTime+t)}select(t,i=!0){if(this._tracks[t]){if(this.startSpent=!0,this.commands+=1,t===this.index){i&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=i,i||this.media.pause(),this.load(t,"user"),i&&this.startPlayback(),this.changed()}}next(){this.select(this.index+1)}previous(){if(this.index>0){this.select(this.index-1);return}this.seekTo(0),this.play()}playable(t){const s=t.mimetype===st&&this.media instanceof HTMLVideoElement?Ni:t.mimetype;return this.media.canPlayType(s)!==""}firstPlayable(){return(this.currentTrack?.sources??[]).findIndex((i,s)=>!this.failedSources.has(s)&&this.playable(i))}startingSource(){const t=this.preferredHeight,i=t?this.currentTrack?.sources.findIndex(s=>s.height===t&&this.playable(s))??-1:-1;return i>=0?i:this.firstPlayable()}get qualities(){const t=(this.currentTrack?.sources??[]).map((r,a)=>({source:r,index:a})).filter(({source:r,index:a})=>!this.failedSources.has(a)&&this.playable(r)),i=t.every(({source:r})=>pt(r)),s=new Map;for(const r of t){const{height:a}=r.source;!a||s.has(a)||(i||!pt(r.source))&&s.set(a,r)}return[...s.values()].sort((r,a)=>r.source.height-a.source.height)}selectQuality(t){const i=this.currentTrack?.sources[t];return!i||!this.playable(i)||(this.preferredHeight=i.height,t===this.sourceIndex)?!1:(this.commands+=1,this.switchSource(t),!0)}switchSource(t){const i=this.currentTime,s=!this.wantsToPlay&&(this.status!=="idle"||i>0);this.sourceIndex=t,this.failedSources.delete(t),this.failed=!1,this.rolling=!1,s&&(this.restorePreload??=this.media.preload,this.media.preload="metadata"),this.setSource(),this.pendingSeek=i||null,s&&this.media.load(),this.wantsToPlay&&this.startPlayback(),this.changed()}resetPreload(){this.restorePreload!==void 0&&(this.media.preload=this.restorePreload,this.restorePreload=void 0)}load(t,i){this.index=t,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.pendingSeek=i==="initial"&&!this.startSpent&&this._startTime||null,this.resetPreload(),this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0?this.setSource():this.clearSource(),this.options.onMove?.();const s=this._tracks[t];this.options.emit("trackchange",{track:s,index:t,reason:i})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){const t=this.pendingSeek;this.failed=!1,this.rolling=!1,this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0||!this.wantsToPlay)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(t=>{t?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const t=this.currentTrack;t&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:t}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.options.onMove?.(),this.changed())}moveTo(t){this.requestedTime=t,this.media.currentTime=t}handleSeeking(){Math.abs(this.media.currentTime-this.requestedTime)<=At||(this.finished=!1,this.options.onMove?.(),this.changed())}handlePlaying(){this.rolling=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.changed();const t=this.currentTrack;this.announcedStart||!t||(this.announcedStart=!0,this.options.emit("trackstarted",{track:t,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const t=this.currentTrack;if(!t||!this.wantsToPlay)return;const i=this.index,{commands:s}=this;if(this.options.emit("trackended",{track:t,index:i}),s!==this.commands||this.currentTrack?.id!==t.id){this.settleAfterEnd();return}const r=this._tracks[i+1];if(r&&r.autoplay!==!1){this.load(i+1,"auto"),this.startPlayback(),this.changed();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),r||this.options.emit("playlistended",void 0)}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const t=this.currentTime;this.failedSources.add(this.sourceIndex);const i=this.firstPlayable();if(i<0){this.pendingSeek=t||null,this.fail();return}this.sourceIndex=i,this.rolling=!1,this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback(),this.changed()}get pictureMissing(){const t=this.currentTrack?.sources[this.sourceIndex];return this.media instanceof HTMLVideoElement&&this.media.videoWidth===0&&!!t?.mimetype.startsWith("video/")}handleMissingPicture(){this.handleError(),this.failed&&this.clearSource()}handleMetadata(){if(this.pictureMissing){this.handleMissingPicture();return}this.pendingSeek!==null&&(this.moveTo(this.pendingSeek),this.pendingSeek=null),this.resetPreload(),this.changed()}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:t,muted:i}=this.media;this.options.emit("volumechange",{volume:t,muted:i})}handleRateChange(){const{playbackRate:t}=this.media;t===this.lastRate||!(t>0)||(this.lastRate=t,this._rate=t,this.changed(),this.options.emit("ratechange",{playbackRate:t}))}timeChanged(){this.changed();const{currentTime:t,duration:i}=this;this.options.emit("timeupdate",{currentTime:t,duration:i})}changed(){this.options.onChange();const t=this.status;t!==this.lastStatus&&(this.lastStatus=t,this.options.emit("statuschange",{status:t}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(t){this.applyVolume(t,t>(this.muted?0:this.volume))}stepVolume(t){this.applyVolume(this.volume+t,t>0)}applyVolume(t,i){this.volume=Math.round(t*100)/100,i&&(this.muted=!1)}}function Di(e=[]){return e.flatMap(t=>{if(!t.src)return[];try{return[{...t,src:new URL(t.src,document.baseURI).href}]}catch{return[]}})}const gt=e=>e?[{src:e}]:[];function Fi(e,t){const i=[e?.artwork,gt(e?.posterUrl),t.artwork,gt(t.artworkUrl)];return{title:e?.title??"",artist:e?.artist||t.artist||void 0,album:e?.album||t.album||void 0,artwork:i.map(Di).find(s=>s.length)??[]}}function bt({sizes:e=""}){const t=[...e.matchAll(/(\d+)x(\d+)/gi)].map(([,i,s])=>Number(i)*Number(s));return Math.max(0,...t)}function qi(e=[]){return[...e].sort((t,i)=>bt(i)-bt(t))[0]}let W=null;function E(e,t){try{navigator.mediaSession.setActionHandler(e,t)}catch{}}const Ui=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class Vi{constructor(t){this.id=Symbol("av-media-session"),this.handlers=t}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return W===this.id}claim(t){if(!this.available)return;const i=W!==null&&!this.isOwner;W=this.id,i&&this.clearPosition(),this.update(t),navigator.mediaSession.playbackState="playing"}update(t){if(!this.isOwner)return;const{title:i,artist:s,album:r,artwork:a,multiTrack:n}=t;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:i,artist:s??"",album:r??"",artwork:a??[]})),this.setHandlers(n,t.seekSeconds)}setHandlers(t,i){const{play:s,pause:r,seekTo:a,seekBy:n,previous:T,next:Nt}=this.handlers;E("play",()=>s()),E("pause",()=>r()),E("seekto",rt=>{rt.seekTime!==void 0&&a(rt.seekTime)}),E("previoustrack",t?()=>T():null),E("nexttrack",t?()=>Nt():null),E("seekbackward",t?null:()=>n(-i)),E("seekforward",t?null:()=>n(i))}setPlaying(t){this.isOwner&&(navigator.mediaSession.playbackState=t?"playing":"paused")}setPosition(t,i,s){this.isOwner&&[t,i,s].every(Number.isFinite)&&(!(t>0)||!(s>0)||navigator.mediaSession.setPositionState?.({duration:t,position:Math.min(Math.max(i,0),t),playbackRate:s}))}clearPosition(){this.isOwner&&navigator.mediaSession.setPositionState?.()}release(){if(this.isOwner&&(this.clearPosition(),W=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const t of Ui)E(t,null)}}}const X="picture-in-picture";class Hi{constructor(t,i){this._active=!1,this.video=t,this.onChange=i,t.addEventListener("enterpictureinpicture",()=>this.set(!0)),t.addEventListener("leavepictureinpicture",()=>this.set(!1)),t.addEventListener("webkitpresentationmodechanged",()=>this.set(this.video.webkitPresentationMode===X))}get supported(){return this.standard||this.webkit}get active(){return this._active}async toggle(){try{this.standard?await this.toggleStandard():this.webkit&&this.video.webkitSetPresentationMode?.(this.active?"inline":X)}catch{}}get standard(){return!!document.pictureInPictureEnabled&&!!this.video.requestPictureInPicture}get webkit(){return!!this.video.webkitSupportsPresentationMode?.(X)}async toggleStandard(){this.active?await document.exitPictureInPicture():await this.video.requestPictureInPicture()}set(t){t!==this._active&&(this._active=t,this.onChange(t))}}function zi(e,t){const i=new URL(e),s=i.search.slice(1).split("&").filter(r=>r&&r.split("=")[0]!=="start");return t!==void 0&&Number.isFinite(t)&&s.push(`start=${Math.max(0,Math.floor(t))}`),i.search=s.join("&"),i.href}var Wi=Object.defineProperty,Ki=Object.getOwnPropertyDescriptor,p=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ki(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&Wi(t,i,r),r};const ji=[],Gi=[],Yi=["albumTitle","artist","artwork","artworkUrl","backSeconds"];let h=class extends I{constructor(){super(),this.autoplay=!1,this.backSeconds=Q,this.seekStep=Pt,this.volumeStep=_t,this.playbackRates=Et,this.controlsHideDelay=Ct,this.transcriptOpen=!1,this._externalTracks=null,this.refocusRows=!1,this.endScreenFilled=!1,this.endScreenOpened=!1,this.endScreenReported=!1,this.loadTimedText=Rt,this.loadTranscript=e=>this.loadTimedText(e),this.announcement="",this.captionText="",this.autoplayTried=!1,this.audio=Object.assign(document.createElement("audio"),{preload:"none"}),this.video=Object.assign(document.createElement("video"),{preload:"none",playsInline:!0}),this._mediaType="audio",this.fullscreenControl=new Li({video:this.video,stage:()=>this.stage,play:()=>this.play(),onChange:e=>{this.requestUpdate(),this.emit("fullscreenchange",{active:e})}}),this.pipControl=new Hi(this.video,e=>{this.requestUpdate(),this.emit("pictureinpicturechange",{active:e})}),this.captions=new li({video:this.video,track:()=>this.mediaType==="video"?this.currentTrack:void 0,load:e=>this.loadTimedText(e),onText:e=>{this.captionText=e},onChange:e=>{this.requestUpdate(),this.emit("captionchange",{caption:e})},onFail:()=>{this.announcement=l("Captions couldn't be loaded.")}}),this.controller=new Bi(this.audio,{emit:(e,t)=>this.handleControllerEvent(e,t),onChange:()=>{this.captions.sync(),this.syncEndScreen(),this.requestUpdate()},onMove:()=>{this.endScreenOpened=!1},onSeek:()=>this.updatePosition()}),this.casts=new Ri({adapter:()=>this.castAdapter,media:()=>this.localMedia,describe:e=>this.castMedia(e),onStart:e=>{this.pictureInPicture&&this.pipControl.toggle(),this.moveTo(e)},onStop:()=>{this.controller.pause(),this.moveTo(this.localMedia)},onActive:(e,t)=>{this.announceCast(e,t),this.requestUpdate(),this.emit("castchange",{active:e,deviceName:t})},onUpdate:()=>this.requestUpdate(),onFail:()=>{this.announcement=l("Couldn't connect to the device.")}}),this.mediaSession=new Vi({play:()=>this.play(),pause:()=>this.pause(),seekTo:e=>this.seekTo(e),seekBy:e=>this.seekBy(e),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:e=>this.seekBy(e),seekTo:e=>this.seekTo(e),scrubTo:e=>{this.seekTo(e),this.play()},seekToPercent:e=>{this.duration&&this.seekTo(this.duration*e/100)},setVolume:e=>this.controller.adjustVolume(e),changeVolume:e=>this.controller.stepVolume(e),setRate:e=>{this.playbackRate=e},toggleFullscreen:()=>{this.toggleFullscreen()},togglePictureInPicture:()=>{this.togglePictureInPicture()},toggleCaptions:()=>this.captions.toggle(),toggleEndScreen:()=>this.toggleEndScreen(),toggleCast:()=>this.casts.toggle(),setCaption:e=>this.selectCaption(e),setQuality:e=>this.selectQuality(e)};for(const e of[this.audio,this.video])e.setAttribute("x-webkit-airplay","allow");this.attachMedia(this.audio);for(const e of["loadedmetadata","resize","emptied"])this.video.addEventListener(e,()=>this.requestUpdate())}get externalTracks(){return this._externalTracks}set externalTracks(e){const t=this.external;this._externalTracks=e??null,t!==this.external&&(this.external?this.enterExternal():this.syncEndScreen())}get localMedia(){return this.mediaType==="video"?this.video:this.audio}moveTo(e){this.attachMedia(e),this.controller.setMedia(e,{keepVolume:!0})}castMedia(e){const{title:t,artist:i,album:s,artwork:r}=this.trackDescription;return{url:new URL(e,location.href).href,mimetype:this.currentTrack?.sources.find(a=>a.url===e)?.mimetype??"",title:t,artist:i,album:s,imageUrl:qi(r)?.src,startTime:this.currentTime}}announceCast(e,t){e?this.announcement=t?l(P`Connected to ${t}.`):l("Connected to another device."):this.announcement=t?l(P`Stopped playing on ${t}.`):l("Stopped playing on another device.")}get casting(){return this.casts.active}attachMedia(e){this.mediaListeners?.abort(),this.mediaListeners=new AbortController;const{signal:t}=this.mediaListeners;e.addEventListener("play",()=>{this.external&&this.pause()},{signal:t}),e.addEventListener("playing",()=>{this.external||this.mediaSession.claim(this.sessionInfo)},{signal:t});for(const i of["playing","durationchange","seeking","seeked","ratechange"])e.addEventListener(i,()=>this.updatePosition(),{signal:t})}get mediaType(){return this._mediaType}set mediaType(e){const t=e==="video"?"video":"audio";t!==this._mediaType&&(this.leaveScreenModes(),this.casts.cancel(),this._mediaType=t,this.endScreenFilled=!1,this.endScreenOpened=!1,this.attachMedia(this.localMedia),this.controller.setMedia(this.localMedia),this.isConnected&&this.casts.watch())}get fullscreen(){return this.fullscreenControl.active}get pictureInPicture(){return this.pipControl.active}toggleFullscreen(){return this.mediaType!=="video"||this.external?Promise.resolve():this.fullscreenControl.toggle()}togglePictureInPicture(){return this.mediaType!=="video"||this.external||this.casts.remoteControlled?Promise.resolve():this.pipControl.toggle()}leaveScreenModes(){this.fullscreenControl.leave(),this.pictureInPicture&&this.pipControl.toggle()}get external(){return!!this._externalTracks}enterExternal(){this.refocusRows=!!(this.shadowRoot?.activeElement??this.querySelector(":focus")),this.announcement="",this.endScreenOpened=!1,this.transcriptOpen=!1,this.casts.stop(),this.pause(),this.mediaSession.release(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.controls?.dismiss(),this.leaveScreenModes()}async focusRows(){const e=this.playlist;e&&(await e.updateComplete,e.shadowRoot.activeElement||e.focusFirstRow())}get tracks(){return this.controller.tracks}set tracks(e){this.controller.setTracks(e??[]),this.refreshMediaSession()}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(e){this.controller.initialTrackId=e}get startTime(){return this.controller.startTime}set startTime(e){this.controller.startTime=e}get volume(){return this.controller.volume}set volume(e){this.controller.volume=e}get muted(){return this.controller.muted}set muted(e){this.controller.muted=e}get playbackRate(){return this.controller.playbackRate}set playbackRate(e){this.controller.playbackRate=e}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(e){this.controller.unmuteVolume=e}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:e=!1}={}){const t=new URL(this.shareUrl||location.href,location.href);return zi(t.href,e?this.currentTime:void 0)}play(){this.external||(this.announcement="",this.controller.play())}pause(){this.controller.pause()}togglePlay(){this.external||(this.announcement="",this.controller.togglePlay())}seekTo(e){this.controller.seekTo(e)}seekBy(e){this.controller.seekBy(e)}selectTrack(e,{play:t=!0}={}){this.external||(this.announcement="",this.controller.select(this.tracks.findIndex(i=>i.id===e),t))}selectCaption(e){this.announcement="",this.captions.select(e)}selectQuality(e){if(this.announcement="",!this.controller.selectQuality(e))return;const t=this.currentTrack.sources[e];this.emit("qualitychange",{source:t})}next(){this.external||(this.announcement="",this.controller.next())}previous(){this.external||(this.announcement="",this.controller.previous())}render(){const e=this.controller.state,t=this.mediaType==="video",i=t?l("Video player"):l("Audio player"),s=this.externalTracks;return c`
      ${t?u:this.audio}
      <section role="region" aria-label=${this.label??i}>
        <div class="external" ?hidden=${!s}>
          <slot name="external"></slot>
        </div>
        ${t?this.stageTemplate(e):this.audioControlsTemplate(e)}
        ${this.transcriptTemplate(e)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${s??this.tracks}
          .currentIndex=${s?this.externalIndex:e.trackIndex}
          .unknownLength=${s?xe:""}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${t?u:this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `}audioControlsTemplate(e){return c`<ia-av-player-audio-controls
      ?hidden=${this.external}
      exportparts="pill, menu"
      .state=${e}
      .trackCount=${this.tracks.length}
      .canGoNext=${e.trackIndex<this.tracks.length-1}
      .waveformUrl=${this.currentTrack?.waveformUrl}
      .backSeconds=${this.backSeconds}
      .seekStep=${this.seekStep}
      .volumeStep=${this.volumeStep}
      .playbackRates=${this.playbackRates}
      .speedAvailable=${this.casts.speedAvailable}
      .castAvailable=${this.casts.offered}
      .casting=${this.casting}
      .castDevice=${this.casts.deviceName}
      .airPlay=${this.casts.kind==="airplay"}
      @avaction=${this.handleAction}
      @contextmenu=${this.handleContextMenu}
    ></ia-av-player-audio-controls>`}transcriptTemplate(e){return c`<ia-av-player-transcript
      part="transcript"
      ?hidden=${this.external}
      .url=${this.currentTrack?.transcriptUrl}
      .label=${this.transcriptLabel??l("Transcript")}
      .open=${this.transcriptOpen&&!this.external}
      .currentTime=${e.currentTime}
      .duration=${e.duration}
      .load=${this.loadTranscript}
      @transcripttoggle=${this.handleTranscriptToggle}
      @transcriptpick=${this.handleTranscriptPick}
      @transcripterror=${this.handleTranscriptError}
    ></ia-av-player-transcript>`}handleTranscriptToggle(e){this.announcement="",this.transcriptOpen=e.detail.open,this.emit("transcripttoggle",e.detail)}handleTranscriptPick(e){this.announcement="";const t=this.mediaType==="video"?"seekTo":"scrubTo";this.actions[t](e.detail.seconds)}handleTranscriptError(){this.announcement=l("The transcript couldn't be loaded.")}stageTemplate(e){const t=this.casts.remoteControlled;return c`<div
      class="stage"
      part="stage"
      ?hidden=${this.external}
      @fullscreenchange=${this.handleFullscreenChange}
    >
      ${this.video}
      <ia-av-player-video-controls
        exportparts="menu, endscreen"
        .state=${e}
        .trackCount=${this.tracks.length}
        .canGoNext=${e.trackIndex<this.tracks.length-1}
        .backSeconds=${this.backSeconds}
        .seekStep=${this.seekStep}
        .volumeStep=${this.volumeStep}
        .playbackRates=${this.playbackRates}
        .controlsHideDelay=${this.controlsHideDelay}
        .fullscreenAvailable=${this.fullscreenControl.supported}
        .fullscreen=${this.fullscreen}
        .pictureInPictureAvailable=${this.pipControl.supported&&!t}
        .pictureInPicture=${this.pictureInPicture}
        .captions=${(t?void 0:this.currentTrack?.captions)??ji}
        .captionIndex=${this.captions.index}
        .captionText=${t?"":this.captionText}
        .speedAvailable=${this.casts.speedAvailable}
        .castAvailable=${this.casts.offered}
        .casting=${this.casting}
        .castDevice=${this.casts.deviceName}
        .airPlay=${this.casts.kind==="airplay"}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(e.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails??Gi}
        .pressDismissed=${i=>this.contextMenu?.dismissedBy===i}
        .hasEndScreen=${this.endScreenFilled}
        .endScreenShown=${this.endScreenShown}
        .endScreenOpened=${this.endScreenOpened}
        .endScreenLabel=${this.endScreenLabel??l("Related videos")}
        @avaction=${this.handleAction}
        @contextmenu=${this.handleContextMenu}
      >
        <slot
          name="endscreen"
          slot="endscreen"
          @slotchange=${this.handleEndScreenSlot}
        ></slot>
      </ia-av-player-video-controls>
      ${this.popupsTemplate}
    </div>`}get externalIndex(){return(this.externalTracks??[]).findIndex(t=>t.id===this.externalTrackId)}get endScreenShown(){if(this.mediaType!=="video"||!this.endScreenFilled||this.external)return!1;const{status:e,currentTrackIndex:t}=this.controller;if(e==="error")return!1;const i=e==="ended"&&t===this.tracks.length-1;return this.endScreenOpened||i}syncEndScreen(){const e=this.endScreenShown;if(e===this.endScreenReported)return;this.endScreenReported=e;let t="closed";e&&(t=this.endScreenOpened?"button":"ended"),t==="ended"&&this.fullscreenControl.leaveVideo(),this.emit("endscreenchange",{shown:e,reason:t})}toggleEndScreen(){this.endScreenOpened||this.pause(),this.endScreenOpened=!this.endScreenOpened,this.syncEndScreen()}handleEndScreenSlot(e){const t=e.currentTarget;this.endScreenFilled=t.assignedElements({flatten:!0}).length>0,this.endScreenFilled||(this.endScreenOpened=!1),this.syncEndScreen()}qualityIndex(e){const t=this.currentTrack?.sources[e]?.height;return this.controller.qualities.find(({source:s})=>s.height===t)?.index??-1}get popupsTemplate(){return c`<ia-av-player-context-menu
        part="context-menu"
        .mediaType=${this.mediaType}
        .pictureInPictureAvailable=${this.mediaType==="video"&&this.pipControl.supported&&!this.casts.remoteControlled}
        .urlFor=${e=>this.getShareUrl({atCurrentTime:e})}
        @linkcopied=${this.handleLinkCopied}
        @copyfailed=${this.handleCopyFailed}
        @shortcutsrequest=${this.handleShortcutsRequest}
        @pictureinpicturerequest=${()=>this.togglePictureInPicture()}
      ></ia-av-player-context-menu>
      <ia-av-player-shortcuts
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`}updated(e){e.has("castAdapter")&&this.followAdapter(),Yi.some(t=>e.has(t))&&this.mediaSession.update(this.sessionInfo),this.mediaType==="video"&&this.updateStage(),this.refocusRows&&(this.refocusRows=!1,this.focusRows()),this.tryAutoplay()}updateStage(){const e=this.currentTrack?.posterUrl;e?this.video.getAttribute("poster")!==e&&(this.video.poster=e):this.video.removeAttribute("poster"),this.stage?.style.setProperty("--av-player-video-ratio--",String(this.videoRatio))}get videoRatio(){const{videoWidth:e,videoHeight:t}=this.video;if(e&&t)return e/t;const i=this.currentTrack?.sources.find(s=>s.width&&s.height);return i?i.width/i.height:Y}handleFullscreenChange(e){e.stopPropagation(),this.fullscreenControl.sync()}tryAutoplay(){this.external||!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}followAdapter(){this.castAdapter||this.casts.stop(),this.casts.watch()}connectedCallback(){super.connectedCallback(),this.casts.watch()}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.leaveScreenModes(),this.casts.cancel(),this.pause(),this.mediaSession.release()}handleAction(e){if(this.external)return;this.announcement="";const t=e.detail;this.actions[t.type]("value"in t?t.value:0)}handlePlayToggle(e){this.external||(e.preventDefault(),this.togglePlay())}handleTrackSelect(e){this.announcement="";const{index:t}=e.detail,i=this.externalTracks;if(i){this.emit("externaltrackselect",{track:i[t],index:t});return}this.controller.select(t)}handleContextMenu(e){this.announcement="",Lt(e)||this.contextMenu?.handleContextMenu(e)}handlePageChange(e){this.emit("playlistpagechange",e.detail)}handleLinkCopied(e){this.announcement=l("Link copied"),this.emit("linkcopied",e.detail)}handleCopyFailed(){this.announcement=l("Couldn't copy the link.")}handleShortcutsRequest(e){this.shortcuts?.open(e.detail.returnTo)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}get trackDescription(){return Fi(this.currentTrack,{artist:this.artist,album:this.albumTitle,artwork:this.artwork,artworkUrl:this.artworkUrl})}get sessionInfo(){return{...this.trackDescription,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}refreshMediaSession(){this.mediaSession.update(this.sessionInfo),this.mediaSession.clearPosition(),this.updatePosition()}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.casts.speedAvailable?this.playbackRate:1)}handleControllerEvent(e,t){this.announce(e,t),e==="trackchange"&&this.refreshMediaSession(),e==="timeupdate"&&this.paused&&this.updatePosition(),e==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(e,t)}announce(e,t){if(e==="playbackerror"){this.announcement=this.mediaType==="video"?l("This video can't be played."):l("This track can't be played.");return}if(e!=="trackchange")return;const{reason:i,track:s}=t;i==="auto"&&(this.announcement=l(P`Now playing: ${s.title}`))}static get styles(){return v`
      :host {
        --av-player-pill-color--: var(--ia-theme-av-player-pill-color, #000);
        --av-player-icon-color--: var(
          --ia-theme-av-player-icon-color,
          rgba(255, 255, 255, 0.8)
        );
        --av-player-icon-active-color--: var(
          --ia-theme-av-player-icon-active-color,
          #fff
        );
        --av-player-played-color--: var(
          --ia-theme-av-player-played-color,
          #aaa
        );
        --av-player-progress-color--: var(
          --ia-theme-av-player-progress-color,
          #000
        );
        --av-player-buffered-color--: var(
          --ia-theme-av-player-buffered-color,
          #999
        );
        --av-player-rail-color--: var(--ia-theme-av-player-rail-color, #ccc);
        --av-player-text-color--: var(--ia-theme-av-player-text-color, #fff);
        --av-player-selected-track-color--: var(
          --ia-theme-av-player-selected-track-color,
          #00a1dd
        );
        --av-player-menu-color--: var(--ia-theme-av-player-menu-color, #262626);
        --av-player-focus-color--: var(
          --ia-theme-av-player-focus-color,
          #5b9dff
        );
        --av-player-video-max-height--: var(
          --ia-theme-av-player-video-max-height,
          600px
        );
        --av-player-caption-color--: var(
          --ia-theme-av-player-caption-color,
          #fff
        );
        --av-player-caption-background--: var(
          --ia-theme-av-player-caption-background,
          #000
        );

        display: block;
        position: relative;
        container-type: inline-size;
        font-family: Arial, sans-serif;
      }

      [hidden] {
        display: none;
      }

      .external {
        margin-top: 5px;
      }

      .stage {
        position: relative;
        container-type: inline-size;
        width: min(
          100%,
          calc(
            var(--av-player-video-max-height--) *
              var(--av-player-video-ratio--, ${x(Y)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${x(Y)}
        );
        margin: 0 auto;
        background: #000;
      }

      .stage:fullscreen {
        width: 100%;
        height: 100%;
        aspect-ratio: auto;
      }

      video,
      ia-av-player-video-controls {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }

      video {
        object-fit: contain;
      }

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `}};p([o({type:Boolean})],h.prototype,"autoplay",2);p([o({type:String,attribute:"album-title"})],h.prototype,"albumTitle",2);p([o({type:String})],h.prototype,"artist",2);p([o({attribute:!1})],h.prototype,"artwork",2);p([o({type:String,attribute:"artwork-url"})],h.prototype,"artworkUrl",2);p([o({type:String})],h.prototype,"label",2);p([o({type:String,attribute:"share-url"})],h.prototype,"shareUrl",2);p([o({type:Number,attribute:"back-seconds"})],h.prototype,"backSeconds",2);p([o({type:Number,attribute:"seek-step"})],h.prototype,"seekStep",2);p([o({type:Number,attribute:"volume-step"})],h.prototype,"volumeStep",2);p([o({attribute:!1})],h.prototype,"playbackRates",2);p([o({type:Number,attribute:"controls-hide-delay"})],h.prototype,"controlsHideDelay",2);p([o({type:String,attribute:"end-screen-label"})],h.prototype,"endScreenLabel",2);p([o({type:String,attribute:"transcript-label"})],h.prototype,"transcriptLabel",2);p([o({type:Boolean,attribute:"transcript-open"})],h.prototype,"transcriptOpen",2);p([o({attribute:!1})],h.prototype,"externalTracks",1);p([o({type:String,attribute:"external-track-id"})],h.prototype,"externalTrackId",2);p([k("ia-av-player-playlist")],h.prototype,"playlist",2);p([k("ia-av-player-audio-controls, ia-av-player-video-controls")],h.prototype,"controls",2);p([y()],h.prototype,"endScreenFilled",2);p([y()],h.prototype,"endScreenOpened",2);p([o({attribute:!1})],h.prototype,"loadTimedText",2);p([o({attribute:!1})],h.prototype,"castAdapter",2);p([y()],h.prototype,"announcement",2);p([y()],h.prototype,"captionText",2);p([k("ia-av-player-context-menu")],h.prototype,"contextMenu",2);p([k("ia-av-player-shortcuts")],h.prototype,"shortcuts",2);p([k(".stage")],h.prototype,"stage",2);p([o({type:String,attribute:"media-type"})],h.prototype,"mediaType",1);p([o({attribute:!1})],h.prototype,"tracks",1);p([o({type:String,attribute:"initial-track-id"})],h.prototype,"initialTrackId",1);p([o({type:Number,attribute:"start-time"})],h.prototype,"startTime",1);p([o({type:Number})],h.prototype,"volume",1);p([o({type:Boolean})],h.prototype,"muted",1);p([o({type:Number,attribute:"playback-rate"})],h.prototype,"playbackRate",1);p([o({type:Number,attribute:"unmute-volume"})],h.prototype,"unmuteVolume",1);h=p([_("ia-av-player"),M()],h);const cs=Object.freeze(Object.defineProperty({__proto__:null,get IAAvPlayer(){return h}},Symbol.toStringTag,{value:"Module"}));export{cs as i,ls as t};
