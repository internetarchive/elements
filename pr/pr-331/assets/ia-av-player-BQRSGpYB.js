import{r as y,n as l,e as w,d as C,i as E,v as x,b as c,m as n,c as m,s as L,A as u,u as k,x as Ct}from"./index-CxyD4T7k.js";import{l as I}from"./localized-decorator-G5JGe6K-.js";import{i as g,a as U}from"./ia-status-indicator-BNh9a8rU.js";import"./ia-waveform-progress-DwmJiH9g.js";import{_ as dt,a as Et,b as mt,c as It,d as At,e as Ot,f as Mt,g as Rt,h as Bt,i as Ft,j as Lt,k as Dt,l as Nt,m as Ut,n as Vt,o as st,p as qt,q as zt,r as Ht}from"./quality-B60FSydi.js";import{f as R}from"./format-duration-ad6iqQX0.js";import"./ia-scrubber-bar-CwyZbDns.js";import{r as ft}from"./query-all-BJd1x3fX.js";import{d as jt}from"./download-url-CwtO5fl3.js";var Kt=Object.defineProperty,Wt=Object.getOwnPropertyDescriptor,A=(e,t,i,s)=>{for(var r=s>1?void 0:s?Wt(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&Kt(t,i,r),r};let P=class extends E{constructor(){super(...arguments),this.sections=[]}get section(){return this.sections.find(e=>e.id===this.active)??this.sections[0]}willUpdate(e){e.has("openSection")&&(this.active=this.openSection)}render(){const{section:e}=this,t=this.sections.length>1;return c`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${x({top:!0,tabbed:t})}>
          ${t?this.tabsTemplate:c`<span class="section">${e?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${n("Close")}
            @click=${this.requestClose}
          >
            ${g(dt)}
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
      aria-label=${n("Playback settings")}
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
            ${g(s)}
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
    </div>`}firstUpdated(){this.focusCurrent()}focusCurrent(){(this.checked??this.items[0])?.focus({preventScroll:!0})}async openTab(e){this.active=e,await this.updateComplete,this.activeTab?.focus({preventScroll:!0})}select(e,t){this.dispatchEvent(new CustomEvent("optionselect",{detail:{section:e,value:t}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.requestClose();return}const t=e.composedPath()[0];t.getAttribute("role")==="tab"?this.handleTabKey(e):this.handleItemKey(e,t)}handleTabKey(e){const t=this.sections.map(r=>r.id),i=t.indexOf(this.section?.id??""),s={ArrowLeft:(i-1+t.length)%t.length,ArrowRight:(i+1)%t.length,Home:0,End:t.length-1};!e.key.startsWith("Arrow")&&!(e.key in s)||(e.preventDefault(),e.stopPropagation(),e.key==="ArrowDown"?this.focusCurrent():e.key in s&&this.openTab(t[s[e.key]]))}handleItemKey(e,t){const i=[...this.items],s=i.indexOf(t);if(s<0)return;const r={ArrowUp:(s-1+i.length)%i.length,ArrowDown:(s+1)%i.length,Home:0,End:i.length-1};(e.key.startsWith("Arrow")||e.key in r)&&(e.preventDefault(),e.stopPropagation(),i[r[e.key]??s].focus())}static get styles(){return[U,m`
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
      `]}};A([l({attribute:!1})],P.prototype,"sections",2);A([l({type:String})],P.prototype,"openSection",2);A([y()],P.prototype,"active",2);A([w('[aria-checked="true"]')],P.prototype,"checked",2);A([w('[aria-selected="true"]')],P.prototype,"activeTab",2);A([ft('[role="menuitemradio"]')],P.prototype,"items",2);P=A([C("ia-av-player-menu"),I()],P);const Gt=[{key:()=>n("Space"),label:()=>n("Play or pause")},{key:()=>"↑",label:()=>n("Increase volume")},{key:()=>"↓",label:()=>n("Decrease volume")},{key:()=>"→",label:()=>n("Seek forward")},{key:()=>"←",label:()=>n("Seek backward")},{key:()=>"M",label:()=>n("Mute or unmute")},{key:()=>"0-9",label:()=>n("Jump to 0% to 90%")},{key:()=>"F",label:()=>n("Full screen"),videoOnly:!0},{key:()=>"C",label:()=>n("Captions on or off"),videoOnly:!0}];function Xt(e){return e==="ArrowLeft"||e==="ArrowDown"?-1:e==="ArrowRight"||e==="ArrowUp"?1:0}function Yt(e,t,i){const s=Xt(e);return s?e==="ArrowUp"||e==="ArrowDown"||t==="volume"?{type:"changeVolume",value:s*i.volume}:{type:"seekBy",value:s*i.seek}:null}function gt(e,t,i,s=!1){return s&&(e==="f"||e==="F")?{type:"toggleFullscreen"}:s&&(e==="c"||e==="C")?{type:"toggleCaptions"}:e===" "||e==="Enter"?t==="button"?null:{type:"togglePlay"}:e==="m"||e==="M"?{type:"toggleMute"}:/^[0-9]$/.test(e)?{type:"seekToPercent",value:Number(e)*10}:Yt(e,t,i)}const Y="data-pointer-focus",bt=e=>e.getRootNode().activeElement===e;function yt(e){const t=e.currentTarget;bt(t)||(t.removeAttribute(Y),t.removeEventListener("blur",yt))}function Q(e){!e||!bt(e)||(e.setAttribute(Y,""),e.addEventListener("blur",yt))}function J(e){if(!e.detail)return;const t=e.composedPath().find(i=>i instanceof HTMLButtonElement);Q(t)}const D=e=>e instanceof Element&&e.hasAttribute(Y);function vt(e){e.key===" "&&e.composedPath()[0].addEventListener("keyup",t=>t.preventDefault(),{once:!0})}const xt=.9,Qt=.5,X=10,wt=5,kt=.1,Tt=[.25,.5,.75,1,1.25,1.5,1.75,2,3],Jt=200,Zt=545,te=490,ee=725,z=8,Z=2,ie=12,se=1200,$t=2e3,re=480,K=4/3,ae=3600,oe=540,Pt=13,rt=12,ne=5;var le=Object.defineProperty,v=(e,t,i,s)=>{for(var r=void 0,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=o(t,i,r)||r);return r&&le(t,i,r),r};function ce(){const e=document.createElement("audio");return e.volume=.5,e.volume===.5}const he={status:"idle",wantsToPlay:!1,trackIndex:-1,sourceIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:xt,muted:!1,playbackRate:1};function ue(e){return e instanceof HTMLButtonElement?D(e)?"pill":"button":e instanceof HTMLInputElement&&e.type==="range"?e.classList.contains("volume-range")?"volume":"seek":"pill"}const F={clock:!0};class f extends E{constructor(){super(...arguments),this.state=he,this.trackCount=0,this.canGoNext=!1,this.backSeconds=X,this.seekStep=wt,this.volumeStep=kt,this.playbackRates=Tt,this.volumeAdjustable=ce(),this.volumeOpen=!1,this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:t=>this.menuByPointer=t.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:t=>this.handleKeyDown(t),capture:!0},this.outsidePress=t=>{const i=t.composedPath(),s=this.shadowRoot?.querySelector("ia-av-player-menu");s&&i.includes(s)||this.menuButtons.some(r=>i.includes(r))||(this.dismissedBy=t,this.menuOpen=!1)}}send(t){this.dispatchEvent(new CustomEvent("avaction",{detail:t}))}get menuClass(){return""}get settingsIcon(){return Et}get playGlyph(){const{wantsToPlay:t,status:i}=this.state;return i==="loading"?c`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`:g(t?mt:It)}get playTemplate(){const{wantsToPlay:t}=this.state;return c`<button
      type="button"
      class=${x({play:!0,pausable:t})}
      aria-label=${t?n("Pause"):n("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get backTemplate(){const t=this.backSeconds;return c`<button
      type="button"
      class="back"
      aria-label=${n(L`Back ${t} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-t})}
    >
      ${t===X?g(At):c`${g(Ot)}<span class="seconds">${t}</span>`}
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
        aria-label=${s?n("Unmute"):n("Mute")}
        @click=${()=>this.send({type:"toggleMute"})}
      >
        ${g(s?Mt:Rt)}
      </button>
      ${this.volumeAdjustable?c`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${n("Volume")}
              aria-valuetext=${n(L`${Math.round(r*100)} percent`)}
              .value=${String(r)}
              @input=${this.handleVolumeInput}
            />
          </div>`:u}
    </div>`}get trackButtonsTemplate(){return c`<button
        type="button"
        class="previous"
        aria-label=${n("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${g(Bt)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${n("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${g(Ft)}
      </button>`}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return c`<div class="time">
      <span class="elapsed">${R(this.shownTime,F)}</span>
      <span class="total">/ ${R(this.state.duration,F)}</span>
    </div>`}get scrubberTemplate(){const{duration:t,bufferedEnd:i}=this.state,s=this.shownTime,r=n(L`${R(s,F)} of ${R(t,F)}`);return c`<ia-scrubber-bar
      .min=${0}
      .max=${t||1}
      .step=${.1}
      .value=${s}
      .buffered=${i}
      .valueText=${r}
      @valuechange=${this.handleScrub}
      @userInteractionStarted=${this.handleScrubStart}
      @userInteractionEnded=${this.handleScrubEnd}
    ></ia-scrubber-bar>`}get settingsTemplate(){return c`<button
      type="button"
      class="settings"
      aria-label=${n("Playback settings")}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen?"true":"false"}
      @click=${this.toggleMenu}
    >
      ${g(this.settingsIcon)}
    </button>`}get menuButtons(){return this.settingsButton?[this.settingsButton]:[]}get menuSections(){return[{id:"speed",label:n("Playback speed"),icon:Lt,options:this.playbackRates.map(t=>({value:t,label:`${t}x`})),selected:this.state.playbackRate}]}optionAction(t){if(t.section==="speed")return{type:"setRate",value:t.value}}get menuTemplate(){return c`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${t=>{const i=this.optionAction(t.detail);i&&this.send(i),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu(this.settingsButton)}openMenu(t,i){this.menuByPointer=!1,this.menuOpener=t,this.menuSection=i,this.menuOpen=!0}closeMenu(){this.menuOpen=!1;const t=this.menuOpener,i=t?.isConnected?t:this.settingsButton;i?.focus(),this.menuByPointer&&Q(i)}handleMenuBlur(t){const i=t.relatedTarget;!i||i===this.keyRoot||this.menuButtons.includes(i)||t.currentTarget.shadowRoot?.contains(i)||(this.menuOpen=!1)}handlePointerEnter(t){t.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(t){const i=t.target;this.volumeAdjustable&&i.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(t){t.currentTarget.contains(t.relatedTarget)||this.closeVolume()}handleVolumeInput(t){const i=Number(t.target.value);this.send({type:"setVolume",value:i})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(t){const{value:i}=t.detail;!this.state.duration||i===this.committedScrub||(this.scrubValue=i,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),Jt)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const t=this.scrubValue;t!==null&&(this.committedScrub=t,this.send({type:this.scrubAction,value:t}),this.scrubValue=null)}handleKeyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"&&this.menuOpen){t.preventDefault(),t.stopPropagation(),this.closeMenu();return}const i=this.keyAction(t.key,ue(t.composedPath()[0]));i&&(t.preventDefault(),t.stopPropagation(),D(t.composedPath()[0])&&vt(t),this.send(i))}keyAction(t,i){return gt(t,i,{seek:this.seekStep,volume:this.volumeStep})}willUpdate(t){if(t.has("state")){const i=t.get("state");i&&i.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const s=i?.status==="error";i&&s!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(t){t.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus())}watchOutsidePresses(t){document[t?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}}v([l({attribute:!1})],f.prototype,"state");v([l({type:Number})],f.prototype,"trackCount");v([l({type:Boolean})],f.prototype,"canGoNext");v([l({type:Number})],f.prototype,"backSeconds");v([l({type:Number})],f.prototype,"seekStep");v([l({type:Number})],f.prototype,"volumeStep");v([l({attribute:!1})],f.prototype,"playbackRates");v([l({type:Boolean})],f.prototype,"volumeAdjustable");v([y()],f.prototype,"volumeOpen");v([y()],f.prototype,"menuOpen");v([y()],f.prototype,"menuSection");v([y()],f.prototype,"scrubValue");v([w(".settings")],f.prototype,"settingsButton");v([w(".play")],f.prototype,"playButton");v([w(".retry")],f.prototype,"retryButton");var pe=Object.defineProperty,de=Object.getOwnPropertyDescriptor,j=(e,t,i,s)=>{for(var r=s>1?void 0:s?de(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&pe(t,i,r),r};const me=m`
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
`,fe=m`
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
`,ge=m`
  ia-av-player-menu {
    position: absolute;
    z-index: 1;
    top: 60px;
    left: 59px;
    width: 322px;
    /* The caret sits under the settings button's centre. */
    --caret-x--: 162.5px;
  }

  ia-av-player-menu.single {
    left: 0;
    --caret-x--: 151.5px;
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

  @container (max-width: ${k(Zt-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${k(te-.02)}px) {
    .time {
      display: none;
    }

    ia-av-player-menu {
      left: 50px;
      width: 223px;
      --caret-x--: 171.5px;
    }

    ia-av-player-menu.single {
      left: 40px;
      --caret-x--: 111.5px;
    }
  }

  /* In the error state the message takes the waveform's room. */
  .pill.failed {
    padding-right: 25px;
  }
`;let N=class extends f{constructor(){super(...arguments),this.scrubAction="scrubTo"}get keyRoot(){return this.pill}get menuClass(){return this.trackCount<=1?"single":""}render(){const e=this.state.status==="error";return c`
      <div
        class=${x({pill:!0,failed:e})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${J}
      >
        ${e?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:u}
    `}get errorTemplate(){return c`<div class="error">
      <span>${n("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${n("Try again")}
      </button>
    </div>`}get transportTemplate(){const e=this.trackCount>1;return c`<div
      class=${x({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${e?this.trackButtonsTemplate:u} ${this.settingsTemplate}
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
    </div>`}static get styles(){return[U,me,fe,ge]}};j([l({type:String})],N.prototype,"waveformUrl",2);j([y()],N.prototype,"failedWaveformUrl",2);j([w(".pill")],N.prototype,"pill",2);N=j([C("ia-av-player-audio-controls"),I()],N);var be=Object.defineProperty,ye=Object.getOwnPropertyDescriptor,O=(e,t,i,s)=>{for(var r=s>1?void 0:s?ye(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&be(t,i,r),r};const at=229,ve=["pill","surface"];function xe(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement&&e!==document.body?e:null}let S=class extends E{constructor(){super(...arguments),this.urlFor=()=>location.href,this.mediaType="audio",this.pictureInPictureAvailable=!1,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=e=>{e.composedPath().includes(this)||(this.dismissedBy=e,this.close(!1))},this.scrolled=()=>this.close()}handleContextMenu(e){const t=e.composedPath();if(!t.some(o=>o instanceof HTMLElement&&ve.some(T=>o.classList.contains(T)))||e.shiftKey&&e.button===2)return;e.preventDefault();const s=t[0],r=!e.clientX&&!e.clientY||s.matches("button:focus-visible"),a=s.getBoundingClientRect();this.openAt(r?a.left:e.clientX,r?a.bottom:e.clientY)}openAt(e,t){this.open||(this.returnTo=xe()),this.reset(),this.open=!0;const s=(this.parentElement??this.getRootNode().host).getBoundingClientRect(),r=Math.min(e-s.left,s.width-at);this.style.setProperty("left",`${Math.max(r,0)}px`),this.style.setProperty("top",`${t-s.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>{if(this.mediaType==="video"){const a=s.height-this.offsetHeight,o=Math.min(t-s.top,a);this.style.setProperty("top",`${Math.max(o,0)}px`)}this.focusItem(0)})}close(e=!0){if(!this.open)return;const t=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),e&&t&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const e=this.getRootNode(),t=[...e.querySelectorAll("*")].flatMap(s=>s.shadowRoot??[]);let i=e;for(;i instanceof ShadowRoot;)t.push(i),i=i.host.getRootNode();this.scrollRoots=[...t,document],this.scrollRoots.forEach(s=>s.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(e=>e.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?c`<div
      role="menu"
      aria-label=${n("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${e=>e.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate("shortcuts",n("Keyboard shortcuts"),()=>this.requestShortcuts())}
      ${this.pictureInPictureAvailable?this.itemTemplate("pip",n("Picture in picture"),()=>this.requestPictureInPicture()):u}
    </div>`:u}get copyItemsTemplate(){const e=this.mediaType==="video";return[this.itemTemplate("copy",e?n("Copy video link"):n("Copy audio link"),()=>this.copy("copy",!1)),this.itemTemplate("copyAtTime",e?n("Copy video link at current time"):n("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))]}requestPictureInPicture(){this.dispatchEvent(new CustomEvent("pictureinpicturerequest")),this.close()}itemTemplate(e,t,i){let s=t;return this.result?.item===e&&(s=this.result.copied?n("Link copied"):n("Couldn't copy the link.")),c`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${i}
    >
      ${s}
    </button>`}async copy(e,t){const i=this.urlFor(t),{opening:s}=this;let r=!0;try{await navigator.clipboard.writeText(i)}catch{r=!1}this.dispatchEvent(r?new CustomEvent("linkcopied",{detail:{url:i,atCurrentTime:t}}):new CustomEvent("copyfailed")),s===this.opening&&(this.result={item:e,copied:r},clearTimeout(this.closeTimer),r&&(this.closeTimer=setTimeout(()=>this.close(),se)))}requestShortcuts(){const{returnTo:e}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:e}}))}focusItem(e){const{items:t}=this;t[(e+t.length)%t.length]?.focus({preventScroll:!0})}handleKeyDown(e){if(e.key==="Tab"){this.close();return}const t=[...this.items].indexOf(this.shadowRoot?.activeElement),s={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(t-1),ArrowDown:()=>this.focusItem(t+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[e.key];s&&(e.preventDefault(),e.stopPropagation(),s())}static get styles(){return m`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${k(at)}px;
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
    `}};O([l({attribute:!1})],S.prototype,"urlFor",2);O([l({type:String,attribute:"media-type"})],S.prototype,"mediaType",2);O([l({type:Boolean})],S.prototype,"pictureInPictureAvailable",2);O([y()],S.prototype,"open",2);O([y()],S.prototype,"result",2);O([ft("button")],S.prototype,"items",2);S=O([C("ia-av-player-context-menu"),I()],S);var we=Object.defineProperty,ke=Object.getOwnPropertyDescriptor,V=(e,t,i,s)=>{for(var r=s>1?void 0:s?ke(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&we(t,i,r),r};const Te={clock:!0},q=z*Z,$e=m`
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
`,Pe=m`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${k(ee)}px) {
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
      grid-template-rows: repeat(${k(z)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${k(100/Z)}%;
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
`;let B=class extends E{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>z}get pages(){return Math.max(1,Math.ceil(this.tracks.length/q))}get columns(){return Math.ceil(this.tracks.length/z)}render(){const e=this.pages>1&&this.columns%Z!==0;return c`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:u}
        <ol
          class=${x({paged:this.paged,"short-end":e})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${Ct(this.tracks,t=>t.id,(t,i)=>this.rowTemplate(t,i))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:u}
    `}rowTemplate(e,t){const i=t===this.currentIndex;return c`
      <li class=${x({"page-start":t%q===0})}>
        <button
          type="button"
          class=${x({"with-artist":!!e.artist})}
          aria-current=${i?"true":u}
          @click=${s=>{J(s),this.select(t)}}
          @focus=${()=>this.showPageOf(t)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${t+1}</span>
          <span class="title" title=${this.paged?e.title:u}>
            <span class="title-text">${e.title}</span>
            ${e.artist?c`<span class="artist">${e.artist}</span>`:u}
          </span>
          <span class="length">
            ${e.duration?R(e.duration,Te):""}
          </span>
        </button>
      </li>
    `}get arrowsTemplate(){return c`<button
        type="button"
        class="arrow previous"
        aria-label=${n("Previous page of tracks")}
        ?hidden=${this.page===0}
        @click=${()=>this.press(this.headedFor-1,"arrow")}
      >
        ${g(Dt)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${n("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${g(Nt)}
      </button>`}get pagesTemplate(){const{pages:e}=this;return e>ie?c`<div class="pages">${this.page+1} / ${e}</div>`:c`<div class="pages">
      ${Array.from({length:e},(t,i)=>{const s=i+1;return c`<button
          type="button"
          class="dot"
          aria-label=${n(L`Page ${s} of ${e}`)}
          aria-current=${i===this.page?"true":u}
          @click=${()=>this.press(i,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}select(e){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:e}}))}press(e,t){e===this.headedFor||e<0||e>=this.pages||(this.scrollToPage(e,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:e+1,pages:this.pages,control:t}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(e){this.isSideways&&this.scrollToPage(Math.floor(e/q),"auto")}scrollToPage(e,t){const i=this.list;if(!i)return;const s=e*i.clientWidth;this.target=Math.abs(i.scrollLeft-s)<1?null:e,i.scrollTo({left:s,behavior:t})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const e=this.list;e?.clientWidth&&(this.sideways&&e.clientWidth!==this.width||(this.page=Math.min(Math.round(e.scrollLeft/e.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const e=this.list;e&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(e))}handleResize(){const e=this.list?.clientWidth;if(!e){this.sideways=void 0;return}const t=this.isSideways,i=t!==this.sideways,s=e!==this.width;if(this.sideways=t,this.width=e,i)this.revealCurrent("auto");else if(t&&s)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(e){e.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const t=this.shadowRoot?.activeElement;this.focusedArrow=t?.matches(".arrow")?t:null}handleRowKey(e){if(e.ctrlKey||e.metaKey||e.altKey||e.key!==" "&&e.key!=="Enter"||!D(e.currentTarget??void 0))return;const t=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(t)||(e.preventDefault(),e.stopPropagation(),vt(e))}updated(e){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),e.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(e)?this.revealCurrent("auto"):e.has("currentIndex")&&this.revealCurrent(this.motion),e.has("tracks")&&this.syncPage()}hasNewTracks(e){const t=e.get("tracks");return t?.length?t.length!==this.tracks.length||t.some((i,s)=>i.id!==this.tracks[s].id):!1}revealCurrent(e){const t=this.list,i=t?.querySelector("[aria-current]");if(!t||!i)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/q),t.classList.contains("paged")?e:"auto");return}const s=t.getBoundingClientRect(),r=i.getBoundingClientRect();r.top<s.top?t.scrollTop-=s.top-r.top:r.bottom>s.bottom&&(t.scrollTop+=r.bottom-s.bottom)}static get styles(){return[U,$e,Pe]}};V([l({attribute:!1})],B.prototype,"tracks",2);V([l({type:Number})],B.prototype,"currentIndex",2);V([y()],B.prototype,"page",2);V([w("ol")],B.prototype,"list",2);B=V([C("ia-av-player-playlist"),I()],B);var Se=Object.defineProperty,_e=Object.getOwnPropertyDescriptor,tt=(e,t,i,s)=>{for(var r=s>1?void 0:s?_e(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&Se(t,i,r),r};let H=class extends E{constructor(){super(...arguments),this.mediaType="audio",this.returnTo=null}open(e=null){this.dialog.open||(this.returnTo=e,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return c`<dialog
      aria-labelledby="title"
      @click=${this.handleClick}
      @close=${()=>this.returnTo?.focus({preventScroll:!0})}
    >
      <div class="content">
        <button
          type="button"
          class="close"
          aria-label=${n("Close")}
          @click=${this.close}
        >
          ${g(dt)}
        </button>
        <h2 id="title">${n("Keyboard shortcuts")}</h2>
        <dl>
          ${Gt.filter(({videoOnly:e})=>!e||this.mediaType==="video").map(({key:e,label:t})=>c`<div>
                <dt>${t()}</dt>
                <dd><kbd>${e()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(e){e.target===this.dialog&&this.close()}static get styles(){return[U,m`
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
      `]}};tt([l({type:String,attribute:"media-type"})],H.prototype,"mediaType",2);tt([w("dialog")],H.prototype,"dialog",2);H=tt([C("ia-av-player-shortcuts"),I()],H);var Ce=Object.defineProperty,Ee=Object.getOwnPropertyDescriptor,M=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ee(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&Ce(t,i,r),r};function Ie(e,t,i,s=Pt){const r=(e-t.left-s/2)/(t.width-s);return{x:e-i.left,stageWidth:i.width,fraction:Math.min(Math.max(r,0),1)}}class Ae{constructor(t,i){this.pointer=null,this.move=s=>{this.dragging||s.pointerType!=="mouse"||!this.hovers()||this.follow(s,s.currentTarget)},this.leave=()=>{this.dragging||this.set(null)},this.down=s=>{if(s.button!==0)return;const r=s.currentTarget;this.release(),this.dragging=new AbortController;const{signal:a}=this.dragging;window.addEventListener("pointermove",o=>this.follow(o,r),{signal:a});for(const o of["pointerup","pointercancel"])window.addEventListener(o,T=>this.drop(T,r),{signal:a});this.follow(s,r)},this.host=t,this.hovers=i,t.addController(this)}reset(){this.release(),this.pointer=null}hostDisconnected(){this.reset()}drop(t,i){this.release(),t.pointerType==="mouse"&&this.hovers()&&t.composedPath().includes(i)||this.set(null)}release(){this.dragging?.abort(),this.dragging=void 0}follow(t,i){this.set(Ie(t.clientX,i.getBoundingClientRect(),this.host.getBoundingClientRect()))}set(t){!t&&!this.pointer||(this.pointer=t,this.host.requestUpdate())}}let _=class extends E{constructor(){super(...arguments),this.seconds=0,this.pointerX=0,this.stageWidth=0,this.compact=!1}render(){const{url:e}=this;return c`${e&&e!==this.failedUrl?c`<img src=${e} alt="" @error=${()=>this.failedUrl=e} />`:u}
      <div class="label">${R(this.seconds,F)}</div>
      <div class="caret"></div>`}updated(){const e=this.offsetWidth,t=Math.max(Math.min(this.pointerX-e/2,this.stageWidth-rt-e),rt);this.style.setProperty("left",`${t}px`),this.style.setProperty("--caret-x--",`${this.pointerX-t}px`)}static get styles(){return m`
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
    `}};M([l({type:Number})],_.prototype,"seconds",2);M([l({type:String})],_.prototype,"url",2);M([l({type:Number})],_.prototype,"pointerX",2);M([l({type:Number})],_.prototype,"stageWidth",2);M([l({type:Boolean,reflect:!0})],_.prototype,"compact",2);M([y()],_.prototype,"failedUrl",2);_=M([C("ia-av-player-preview")],_);const Oe=/^(\d{6})\.jpg$/;function xi(e,t,i,s=ne){const r=`${e}.thumbs/${i}_`;return t.flatMap(a=>{if(!a.startsWith(r))return[];const o=Oe.exec(a.slice(r.length));return o?[{name:a,seconds:Number(o[1])}]:[]}).sort((a,o)=>a.seconds-o.seconds).map(({name:a,seconds:o},T)=>({start:T===0?0:Math.max(o-s,0),url:jt(e,a)}))}function Me(e,t){let i;for(const s of e){if(s.start>t)break;i=s}return i}var Re=Object.defineProperty,Be=Object.getOwnPropertyDescriptor,b=(e,t,i,s)=>{for(var r=s>1?void 0:s?Be(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&Re(t,i,r),r};const Fe="button, input, .bar",Le=m`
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

  /* The gear has no fill of its own. */
  .settings .ia-icon {
    fill: currentColor;
  }
`,De=m`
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
    --ia-theme-scrubber-thumb-diameter: ${k(Pt)}px;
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
`,Ne=m`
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
`,Ue=m`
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
`,Ve=m`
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

  @container (max-width: ${k(oe-.02)}px) {
    .surface:not(.compact) .buttons button {
      width: 40px;
    }
  }
`,qe=m`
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
`;let d=class extends f{constructor(){super(...arguments),this.fullscreenAvailable=!1,this.fullscreen=!1,this.pictureInPictureAvailable=!1,this.pictureInPicture=!1,this.captions=[],this.captionIndex=-1,this.captionText="",this.qualities=[],this.quality=-1,this.thumbnails=[],this.controlsHideDelay=$t,this.pressDismissed=()=>!1,this.compact=!1,this.dismissed=!1,this.barFocused=!1,this.scrubAction="seekTo",this.seekHover=new Ae(this,()=>!this.compact),this.pointerOnBar=!1,this.press={type:"",onlyCloses:!1,barShown:!0},this.pointerFocused=null,this.resizes=new ResizeObserver(([e])=>{this.compact=e.contentRect.width<re})}get keyRoot(){return this.shadowRoot?.querySelector(".surface")}get settingsIcon(){return Ut}get playGlyph(){return this.state.status==="loading"&&!this.compact?g(mt):super.playGlyph}get menuButtons(){const e=this.shadowRoot?.querySelector(".cc"),t=super.menuButtons;return e?[...t,e]:t}get menuSections(){const e=super.menuSections;return this.qualities.length>1&&e.unshift(this.qualitySection),this.captions.length&&e.push(this.captionSection),e}get qualitySection(){return{id:"quality",label:n("Quality"),icon:Vt,options:this.qualities.map(({index:e,source:t})=>({value:e,label:t.label??`${t.height}p`})),selected:this.quality}}get captionSection(){return{id:"captions",label:n("Captions"),icon:st,options:[{value:-1,label:n("Off")},...this.captions.map(({label:e},t)=>({value:t,label:e}))],selected:this.captionIndex}}optionAction(e){const{section:t,value:i}=e;return t==="quality"?{type:"setQuality",value:i}:t==="captions"?{type:"setCaption",value:i}:super.optionAction(e)}keyAction(e,t){const i={seek:this.seekStep,volume:this.volumeStep};return gt(e,t,i,!0)}handleKeyDown(e){this.activity(),super.handleKeyDown(e)}get barHidden(){return this.state.status==="idle"?!this.barFocused:this.dismissed}render(){const{status:e}=this.state;return c`
      <div
        class=${x({surface:!0,compact:this.compact,idle:e==="idle",hidden:this.barHidden,playing:e==="playing"})}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${e==="error"?this.errorTemplate:[this.captionTemplate,this.centerTemplate,this.barTemplate,this.previewTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:u}
    `}get errorTemplate(){return c`<div class="error">
      <span>${n("This video can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${n("Try again")}
      </button>
      ${this.fullscreen?this.fullscreenTemplate:u}
    </div>`}get centerTemplate(){const{status:e,wantsToPlay:t}=this.state,i=e==="idle";return this.compact?c`<div class=${x({center:!0,hideable:!i})}>
      ${i?u:this.backTemplate} ${this.bigPlayTemplate(t)}
    </div>`:e==="loading"?this.spinnerTemplate:i?this.bigPlayTemplate(t):u}get spinnerTemplate(){return c`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`}bigPlayTemplate(e){return c`<button
      type="button"
      class=${x({play:!0,big:!0,pausable:e})}
      aria-label=${e?n("Pause"):n("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get barTemplate(){const e=this.state.duration>=ae;return c`<div
      class=${x({bar:!0,long:e})}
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
      <div class=${x({buttons:!0,"volume-open":this.volumeOpen})}>
        ${this.compact?u:[this.playTemplate,this.backTemplate]}
        ${this.volumeTemplate} ${this.timeTemplate}
        <span class="gap"></span>
        ${this.trackCount>1?this.trackButtonsTemplate:u}
        ${this.captionsTemplate} ${this.settingsTemplate}
        ${this.pictureInPictureTemplate} ${this.fullscreenTemplate}
      </div>
    </div>`}get captionsTemplate(){return this.captions.length?c`<button
      type="button"
      class="cc"
      aria-label=${n("Captions")}
      aria-pressed=${this.captionIndex>=0?"true":"false"}
      @click=${this.toggleCaptionMenu}
    >
      ${g(st)}
    </button>`:u}toggleCaptionMenu(e){this.menuOpen&&this.menuSection==="captions"?this.closeMenu():this.openMenu(e.currentTarget,"captions")}get captionTemplate(){return this.captionText?c`<div class="captions"><span>${this.captionText}</span></div>`:u}get previewTemplate(){const{pointer:e}=this.seekHover,{duration:t}=this.state;if(!e||!t)return u;const i=e.fraction*t;return c`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${i}
      .url=${Me(this.thumbnails,i)?.url}
      .pointerX=${e.x}
      .stageWidth=${e.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`}get pictureInPictureTemplate(){return!this.pictureInPictureAvailable||this.compact?u:c`<button
      type="button"
      class="pip"
      aria-label=${n("Picture in picture")}
      aria-pressed=${this.pictureInPicture?"true":"false"}
      @click=${()=>this.send({type:"togglePictureInPicture"})}
    >
      ${g(qt)}
    </button>`}get fullscreenTemplate(){return this.fullscreenAvailable?c`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen?n("Exit full screen"):n("Full screen")}
      @click=${()=>this.send({type:"toggleFullscreen"})}
    >
      ${g(this.fullscreen?zt:Ht)}
    </button>`:u}handleBarBlur(e){const t=e.currentTarget;this.barFocused=t.contains(e.relatedTarget)}get held(){let e=this.shadowRoot?.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return this.menuOpen||this.scrubbing||this.scrubValue!==null||this.pointerOnBar||!!e&&!e.classList.contains("surface")&&!D(e)&&e.matches(":focus-visible")}activity(){this.dismissed=!1,this.armHide()}armHide(){clearTimeout(this.hideTimer),this.state.status==="playing"&&(this.hideTimer=setTimeout(()=>{this.held?this.armHide():this.dismissed=!0},this.controlsHideDelay))}handlePointerDown(e){this.press={type:e.pointerType,onlyCloses:this.dismissedBy===e||this.pressDismissed(e),barShown:!this.barHidden},e.pointerType!=="touch"&&this.activity()}handlePointerMove(e){e.pointerType==="mouse"&&this.activity()}handleClick(e){const{status:t}=this.state;if(t==="error")return;e.composedPath().some(s=>s instanceof Element&&s.matches(Fe))||this.press.onlyCloses?this.activity():this.press.type==="touch"&&t!=="idle"?this.toggleBar(this.press.barShown):this.send({type:"togglePlay"})}toggleBar(e){if(!e){this.activity();return}clearTimeout(this.hideTimer),this.dismissed=!0}willUpdate(e){if(super.willUpdate(e),this.pointerFocused=this.pointerFocusedButton(),(e.has("compact")||e.has("fullscreen"))&&(this.focusedBefore=this.shadowRoot?.activeElement),!e.has("state"))return;const t=e.get("state"),{status:i}=this.state;i!==t?.status&&(this.keepPlayFocused(t?.status),i!=="playing"&&(this.dismissed=!1),i==="error"&&(this.pointerOnBar=!1,this.barFocused=!1,this.seekHover.reset()))}keepPlayFocused(e){const t=this.shadowRoot?.activeElement;e==="idle"&&t?.classList.contains("big")&&(this.restoreFocus=!this.compact),this.state.status==="idle"&&t?.matches(".bar .play")&&(this.restoreFocus=!0)}updated(e){super.updated(e);const t=e.get("state");e.has("state")&&t?.status!==this.state.status&&this.armHide(),this.handOnFocus();const i=this.shadowRoot?.activeElement;this.pointerFocused&&i!==this.pointerFocused&&Q(i)}firstUpdated(){this.keyRoot?.addEventListener("click",J,!0)}pointerFocusedButton(){const e=this.shadowRoot?.activeElement;return e&&D(e)?e:null}handOnFocus(){const e=this.focusedBefore;if(this.focusedBefore=void 0,!e||e.isConnected)return;const t=e.classList.contains("back")?".back":".play";(this.shadowRoot?.querySelector(t)??this.retryButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.resizes.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizes.disconnect(),clearTimeout(this.hideTimer),this.pointerOnBar=!1,this.barFocused=!1}static get styles(){return[U,Ue,De,Le,Ne,Ve,qe,m`
        .compact .long .total {
          display: none;
        }
      `]}};b([l({type:Boolean})],d.prototype,"fullscreenAvailable",2);b([l({type:Boolean})],d.prototype,"fullscreen",2);b([l({type:Boolean})],d.prototype,"pictureInPictureAvailable",2);b([l({type:Boolean})],d.prototype,"pictureInPicture",2);b([l({attribute:!1})],d.prototype,"captions",2);b([l({type:Number})],d.prototype,"captionIndex",2);b([l({type:String})],d.prototype,"captionText",2);b([l({attribute:!1})],d.prototype,"qualities",2);b([l({type:Number})],d.prototype,"quality",2);b([l({attribute:!1})],d.prototype,"thumbnails",2);b([l({type:Number,attribute:"controls-hide-delay"})],d.prototype,"controlsHideDelay",2);b([l({attribute:!1})],d.prototype,"pressDismissed",2);b([y()],d.prototype,"compact",2);b([y()],d.prototype,"dismissed",2);b([y()],d.prototype,"barFocused",2);d=b([C("ia-av-player-video-controls"),I()],d);const ot=String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`,ze=new RegExp(String.raw`^\s*${ot}\s*-->\s*${ot}(?:\s.*)?$`),He=/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/,je=/<\/?[a-z\d][^>]*>/gi,St={amp:"&",lt:"<",gt:">",nbsp:" ",lrm:"‎",rlm:"‏"},Ke=new RegExp(`&(${Object.keys(St).join("|")});`,"g");function nt(e){return e.replace(",",".").split(":").reduce((t,i)=>t*60+Number(i),0)}const We=e=>e.join(`
`).replace(je,"").replace(Ke,(t,i)=>St[i]).trim();function Ge(e){const t=e.split(`
`);if(He.test(t[0]))return null;const i=t.findIndex(T=>T.includes("-->")),s=i<0?null:ze.exec(t[i]);if(!s)return null;const r=nt(s[1]),a=nt(s[2]),o=We(t.slice(i+1));return a>r&&o?{start:r,end:a,text:o}:null}function Xe(e){return e.replace(/^\ufeff/,"").replace(/\r\n?/g,`
`).split(/\n(?:[ \t]*\n)+/).map(t=>Ge(t.replace(/^\n+/,""))).filter(t=>!!t).sort((t,i)=>t.start-i.start)}async function Ye(e){const t=await fetch(e);if(!t.ok)throw new Error(`${t.status} for ${e}`);return t.text()}const Qe=e=>JSON.stringify(e.map(t=>[t.url,t.label,t.lang]));function lt(e,t){const i=e.findIndex(s=>s.lang===t.lang&&s.label===t.label);return i>=0?i:e.findIndex(s=>s.lang===t.lang)}const Je=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;");class Ze{constructor(t){this.captions=[],this.key="",this.shown=null,this.videoFullscreen=!1,this.pictureInPicture=!1,this.request=0,this.files=new Map,this.texts=new WeakMap,this.options=t;const{video:i}=t;for(const s of["seeked","emptied"])i.addEventListener(s,()=>this.refresh());this.followNativeDisplays(i)}followNativeDisplays(t){const i=a=>{this.videoFullscreen=a,this.updateMode()},s=a=>{this.pictureInPicture=a,this.updateMode()},r={webkitbeginfullscreen:()=>i(!0),webkitendfullscreen:()=>i(!1),enterpictureinpicture:()=>s(!0),leavepictureinpicture:()=>s(!1),webkitpresentationmodechanged:()=>s(t.webkitPresentationMode==="picture-in-picture")};for(const[a,o]of Object.entries(r))t.addEventListener(a,o)}get index(){return this.shown?this.captions.indexOf(this.shown):-1}sync(){const t=this.options.track(),i=t?.captions??[],s=i===this.captions;if(t?.id===this.trackId&&s)return;const r=Qe(i),a=t?.id===this.trackId&&r===this.key,o=this.index;if(this.trackId=t?.id,this.captions=i,this.key=r,a){o>=0&&(this.shown=i[o]);return}this.apply(i[this.carried()]??null)}select(t){this.sync();const i=this.captions[t];!i&&t!==-1||(this.wanted=i??null,this.apply(i??null))}toggle(){if(this.sync(),this.shown){this.select(-1);return}const t=this.last?lt(this.captions,this.last):-1;this.select(Math.max(t,0))}carried(){return this.wanted===null?-1:this.wanted?lt(this.captions,this.wanted):this.captions.findIndex(t=>t.default)}apply(t){const i=this.shown;this.shown=t,t&&(this.last=t),i?.url!==t?.url&&(this.request+=1,this.clear(),this.options.onChange(t),t&&this.fill(t))}async fill(t){const{request:i}=this;let s=[];try{s=await this.read(t.url)}catch{}if(i===this.request){if(!s.length){this.files.delete(t.url),this.shown=null,this.options.onChange(null),this.options.onFail();return}this.addCues(s)}}read(t){let i=this.files.get(t);return i||(i=this.options.load(t).then(Xe),this.files.set(t,i),i.catch(()=>this.files.delete(t))),i}addCues(t){const i=this.ensureTrack();for(const{start:s,end:r,text:a}of t){const o=new VTTCue(s,r,Je(a));this.texts.set(o,a),i.addCue(o)}}ensureTrack(){return this.textTrack||(this.textTrack=this.options.video.addTextTrack("subtitles"),this.textTrack.addEventListener("cuechange",()=>this.refresh()),this.updateMode()),this.textTrack}updateMode(){if(!this.textTrack)return;const t=this.videoFullscreen||this.pictureInPicture;this.textTrack.mode=t?"showing":"hidden"}clear(){const t=this.textTrack?.cues;for(;t?.length;)this.textTrack.removeCue(t[0]);this.options.onText("")}refresh(){const t=Array.from(this.textTrack?.activeCues??[]);this.options.onText(t.map(i=>this.texts.get(i)??"").join(`
`))}}class ti{constructor(t){this.videoActive=!1,this.lastActive=!1,this.options=t,this.video=t.video,this.video.addEventListener("webkitbeginfullscreen",()=>{this.videoActive=!0,this.sync()}),this.video.addEventListener("webkitendfullscreen",()=>{this.videoActive=!1,this.sync()}),this.video.addEventListener("pause",()=>{this.video.paused&&this.pending?.abort()})}get supported(){return!!(this.options.stage()??document.documentElement).requestFullscreen||!!this.video.webkitEnterFullscreen}get active(){if(this.videoActive)return!0;const t=this.options.stage(),i=t?.getRootNode();return!!t&&i?.fullscreenElement===t}sync(){const{active:t}=this;t!==this.lastActive&&(this.lastActive=t,this.options.onChange(t))}async toggle(){try{this.active?await this.exit():await this.enter()}catch{}}leave(){this.pending?.abort(),this.active?this.toggle():this.sync()}async exit(){if(this.videoActive){this.video.webkitExitFullscreen?.();return}try{await document.exitFullscreen()}finally{this.sync()}}async enter(){const t=this.options.stage();t?.requestFullscreen?await t.requestFullscreen():this.video.webkitEnterFullscreen&&this.enterVideo()}enterVideo(){if(this.pending?.abort(),this.video.readyState!==HTMLMediaElement.HAVE_NOTHING){this.video.webkitEnterFullscreen?.();return}this.pending=new AbortController,this.video.addEventListener("loadedmetadata",()=>{try{this.video.webkitEnterFullscreen?.()}catch{}},{once:!0,signal:this.pending.signal}),this.options.play()}}const et="video/ogg",ei=`${et}; codecs="theora"`,ct=e=>e.mimetype.startsWith(et),ht=(e,t)=>Math.min(Math.max(e,0),t),ut=e=>JSON.stringify(e.sources.map(t=>t.url)),pt=(e,t)=>!!t&&e.id===t.id&&ut(e)===ut(t);class ii{constructor(t,i){this.unmuteVolume=Qt,this.listeners=new AbortController,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.failedSources=new Set,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=t,this.options=i,t.volume=xt,this.lastVolume=this.volumeKey,this.listen()}listen(){const t={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>this.changed(),progress:()=>this.changed(),timeupdate:()=>this.timeChanged(),seeked:()=>this.timeChanged(),volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()},{signal:i}=this.listeners;for(const[s,r]of Object.entries(t))this.media.addEventListener(s,r,{signal:i})}setMedia(t){const i=this.media;if(t===i)return;const s=this.currentTime;this.listeners.abort(),i.pause(),this.resetPreload(),this.clearSource(),this.media=t,this.listeners=new AbortController,t.volume=i.volume,t.muted=i.muted,this.applyRate(),this.listen(),this.rolling=!1,this.index>=0&&!this.failed&&this.moveSource(s),this.changed()}moveSource(t){this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback()}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:t}=this.media;return this.index<0?0:Number.isFinite(t)&&t>0?t:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:t}=this.media,i=this.currentTime;for(let s=0;s<t.length;s+=1)if(t.start(s)<=i&&i<=t.end(s))return t.end(s);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(t){Number.isFinite(t)&&(this.media.volume=ht(t,1),this.changed())}get muted(){return this.media.muted}set muted(t){this.media.muted=t,this.changed()}get playbackRate(){return this._rate}set playbackRate(t){t>0&&(this._rate=t,this.applyRate(),this.changed())}get initialTrackId(){return this._initialTrackId}set initialTrackId(t){this._initialTrackId=t,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(t){this._startTime=t>0?t:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const t=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(t,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,sourceIndex:this.sourceIndex,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(t){const i=this._tracks,s=this.currentTrack;if(this._tracks=t,!(t.length===i.length&&t.every((a,o)=>pt(a,i[o])))){const a=t.findIndex(o=>o.id===s?.id);s&&a>=0&&pt(s,t[a])?this.index=a:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(t){if(this.index<0||!Number.isFinite(t))return;const i=ht(t,this.duration||Number.MAX_SAFE_INTEGER);this.commands+=1,this.finished=!1,this.startSpent=!0,this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=i:(this.pendingSeek=null,this.media.currentTime=i),this.timeChanged()}seekBy(t){this.seekTo(this.currentTime+t)}select(t,i=!0){if(this._tracks[t]){if(this.startSpent=!0,this.commands+=1,t===this.index){i&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=i,i||this.media.pause(),this.load(t,"user"),i&&this.startPlayback(),this.changed()}}next(){this.select(this.index+1)}previous(){if(this.index>0){this.select(this.index-1);return}this.seekTo(0),this.play()}playable(t){const s=t.mimetype===et&&this.media instanceof HTMLVideoElement?ei:t.mimetype;return this.media.canPlayType(s)!==""}firstPlayable(){return(this.currentTrack?.sources??[]).findIndex((i,s)=>!this.failedSources.has(s)&&this.playable(i))}startingSource(){const t=this.preferredHeight,i=t?this.currentTrack?.sources.findIndex(s=>s.height===t&&this.playable(s))??-1:-1;return i>=0?i:this.firstPlayable()}get qualities(){const t=(this.currentTrack?.sources??[]).map((r,a)=>({source:r,index:a})).filter(({source:r,index:a})=>!this.failedSources.has(a)&&this.playable(r)),i=t.every(({source:r})=>ct(r)),s=new Map;for(const r of t){const{height:a}=r.source;!a||s.has(a)||(i||!ct(r.source))&&s.set(a,r)}return[...s.values()].sort((r,a)=>r.source.height-a.source.height)}selectQuality(t){const i=this.currentTrack?.sources[t];return!i||!this.playable(i)||(this.preferredHeight=i.height,t===this.sourceIndex)?!1:(this.commands+=1,this.switchSource(t),!0)}switchSource(t){const i=this.currentTime,s=!this.wantsToPlay&&(this.status!=="idle"||i>0);this.sourceIndex=t,this.failedSources.delete(t),this.failed=!1,this.rolling=!1,s&&(this.restorePreload??=this.media.preload,this.media.preload="metadata"),this.setSource(),this.pendingSeek=i||null,s&&this.media.load(),this.wantsToPlay&&this.startPlayback(),this.changed()}resetPreload(){this.restorePreload!==void 0&&(this.media.preload=this.restorePreload,this.restorePreload=void 0)}load(t,i){this.index=t,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.pendingSeek=i==="initial"&&!this.startSpent&&this._startTime||null,this.resetPreload(),this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0?this.setSource():this.clearSource();const s=this._tracks[t];this.options.emit("trackchange",{track:s,index:t,reason:i})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){const t=this.pendingSeek;this.failed=!1,this.rolling=!1,this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(t=>{t?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const t=this.currentTrack;t&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:t}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.changed())}handlePlaying(){this.rolling=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.changed();const t=this.currentTrack;this.announcedStart||!t||(this.announcedStart=!0,this.options.emit("trackstarted",{track:t,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const t=this.currentTrack;if(!t||!this.wantsToPlay)return;const i=this.index,{commands:s}=this;if(this.options.emit("trackended",{track:t,index:i}),s!==this.commands||this.currentTrack?.id!==t.id){this.settleAfterEnd();return}const r=this._tracks[i+1];if(r&&r.autoplay!==!1){this.load(i+1,"auto"),this.startPlayback(),this.changed();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),r||this.options.emit("playlistended",void 0)}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const t=this.currentTime;this.failedSources.add(this.sourceIndex);const i=this.firstPlayable();if(i<0){this.pendingSeek=t||null,this.fail();return}this.sourceIndex=i,this.rolling=!1,this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback(),this.changed()}get pictureMissing(){const t=this.currentTrack?.sources[this.sourceIndex];return this.media instanceof HTMLVideoElement&&this.media.videoWidth===0&&!!t?.mimetype.startsWith("video/")}handleMissingPicture(){this.handleError(),this.failed&&this.clearSource()}handleMetadata(){if(this.pictureMissing){this.handleMissingPicture();return}this.pendingSeek!==null&&(this.media.currentTime=this.pendingSeek,this.pendingSeek=null),this.resetPreload(),this.changed()}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:t,muted:i}=this.media;this.options.emit("volumechange",{volume:t,muted:i})}handleRateChange(){const{playbackRate:t}=this.media;t===this.lastRate||!(t>0)||(this.lastRate=t,this._rate=t,this.changed(),this.options.emit("ratechange",{playbackRate:t}))}timeChanged(){this.changed();const{currentTime:t,duration:i}=this;this.options.emit("timeupdate",{currentTime:t,duration:i})}changed(){this.options.onChange();const t=this.status;t!==this.lastStatus&&(this.lastStatus=t,this.options.emit("statuschange",{status:t}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(t){this.applyVolume(t,t>(this.muted?0:this.volume))}stepVolume(t){this.applyVolume(this.volume+t,t>0)}applyVolume(t,i){this.volume=Math.round(t*100)/100,i&&(this.muted=!1)}}let W=null;function $(e,t){try{navigator.mediaSession.setActionHandler(e,t)}catch{}}const si=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class ri{constructor(t){this.id=Symbol("av-media-session"),this.handlers=t}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return W===this.id}claim(t){this.available&&(W=this.id,this.update(t),navigator.mediaSession.playbackState="playing")}update(t){if(!this.isOwner)return;const{title:i,artist:s,album:r,artworkUrl:a,multiTrack:o}=t;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:i,artist:s??"",album:r??"",artwork:a?[{src:a}]:[]})),this.setHandlers(o,t.seekSeconds)}setHandlers(t,i){const{play:s,pause:r,seekTo:a,seekBy:o,previous:T,next:_t}=this.handlers;$("play",()=>s()),$("pause",()=>r()),$("seekto",it=>{it.seekTime!==void 0&&a(it.seekTime)}),$("previoustrack",t?()=>T():null),$("nexttrack",t?()=>_t():null),$("seekbackward",t?null:()=>o(-i)),$("seekforward",t?null:()=>o(i))}setPlaying(t){this.isOwner&&(navigator.mediaSession.playbackState=t?"playing":"paused")}setPosition(t,i,s){this.isOwner&&[t,i,s].every(Number.isFinite)&&(!(t>0)||!(s>0)||navigator.mediaSession.setPositionState?.({duration:t,position:Math.min(Math.max(i,0),t),playbackRate:s}))}release(){if(this.isOwner&&(W=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const t of si)$(t,null)}}}const G="picture-in-picture";class ai{constructor(t,i){this._active=!1,this.video=t,this.onChange=i,t.addEventListener("enterpictureinpicture",()=>this.set(!0)),t.addEventListener("leavepictureinpicture",()=>this.set(!1)),t.addEventListener("webkitpresentationmodechanged",()=>this.set(this.video.webkitPresentationMode===G))}get supported(){return this.standard||this.webkit}get active(){return this._active}async toggle(){try{this.standard?await this.toggleStandard():this.webkit&&this.video.webkitSetPresentationMode?.(this.active?"inline":G)}catch{}}get standard(){return!!document.pictureInPictureEnabled&&!!this.video.requestPictureInPicture}get webkit(){return!!this.video.webkitSupportsPresentationMode?.(G)}async toggleStandard(){this.active?await document.exitPictureInPicture():await this.video.requestPictureInPicture()}set(t){t!==this._active&&(this._active=t,this.onChange(t))}}function oi(e,t){const i=new URL(e),s=i.search.slice(1).split("&").filter(r=>r&&r.split("=")[0]!=="start");return t!==void 0&&Number.isFinite(t)&&s.push(`start=${Math.max(0,Math.floor(t))}`),i.search=s.join("&"),i.href}var ni=Object.defineProperty,li=Object.getOwnPropertyDescriptor,p=(e,t,i,s)=>{for(var r=s>1?void 0:s?li(t,i):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(r=(s?o(t,i,r):o(r))||r);return s&&r&&ni(t,i,r),r};const ci=[],hi=[];let h=class extends E{constructor(){super(),this.autoplay=!1,this.backSeconds=X,this.seekStep=wt,this.volumeStep=kt,this.playbackRates=Tt,this.controlsHideDelay=$t,this.loadTimedText=Ye,this.announcement="",this.captionText="",this.autoplayTried=!1,this.audio=Object.assign(document.createElement("audio"),{preload:"none"}),this.video=Object.assign(document.createElement("video"),{preload:"none",playsInline:!0}),this._mediaType="audio",this.fullscreenControl=new ti({video:this.video,stage:()=>this.stage,play:()=>this.play(),onChange:e=>{this.requestUpdate(),this.emit("fullscreenchange",{active:e})}}),this.pipControl=new ai(this.video,e=>{this.requestUpdate(),this.emit("pictureinpicturechange",{active:e})}),this.captions=new Ze({video:this.video,track:()=>this.mediaType==="video"?this.currentTrack:void 0,load:e=>this.loadTimedText(e),onText:e=>{this.captionText=e},onChange:e=>{this.requestUpdate(),this.emit("captionchange",{caption:e})},onFail:()=>{this.announcement=n("Captions couldn't be loaded.")}}),this.controller=new ii(this.audio,{emit:(e,t)=>this.handleControllerEvent(e,t),onChange:()=>{this.captions.sync(),this.requestUpdate()}}),this.mediaSession=new ri({play:()=>this.play(),pause:()=>this.pause(),seekTo:e=>this.seekTo(e),seekBy:e=>this.seekBy(e),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:e=>this.seekBy(e),seekTo:e=>this.seekTo(e),scrubTo:e=>{this.seekTo(e),this.play()},seekToPercent:e=>{this.duration&&this.seekTo(this.duration*e/100)},setVolume:e=>this.controller.adjustVolume(e),changeVolume:e=>this.controller.stepVolume(e),setRate:e=>{this.playbackRate=e},toggleFullscreen:()=>{this.toggleFullscreen()},togglePictureInPicture:()=>{this.togglePictureInPicture()},toggleCaptions:()=>this.captions.toggle(),setCaption:e=>this.selectCaption(e),setQuality:e=>this.selectQuality(e)},this.attachMedia(this.audio);for(const e of["loadedmetadata","resize","emptied"])this.video.addEventListener(e,()=>this.requestUpdate())}attachMedia(e){this.mediaListeners?.abort(),this.mediaListeners=new AbortController;const{signal:t}=this.mediaListeners;e.addEventListener("playing",()=>this.mediaSession.claim(this.sessionInfo),{signal:t});for(const i of["playing","durationchange","seeked","ratechange"])e.addEventListener(i,()=>this.updatePosition(),{signal:t})}get mediaType(){return this._mediaType}set mediaType(e){const t=e==="video"?"video":"audio";if(t===this._mediaType)return;this.leaveScreenModes(),this._mediaType=t;const i=t==="video"?this.video:this.audio;this.attachMedia(i),this.controller.setMedia(i)}get fullscreen(){return this.fullscreenControl.active}get pictureInPicture(){return this.pipControl.active}toggleFullscreen(){return this.mediaType!=="video"?Promise.resolve():this.fullscreenControl.toggle()}togglePictureInPicture(){return this.mediaType!=="video"?Promise.resolve():this.pipControl.toggle()}leaveScreenModes(){this.fullscreenControl.leave(),this.pictureInPicture&&this.togglePictureInPicture()}get tracks(){return this.controller.tracks}set tracks(e){this.controller.setTracks(e??[]),this.mediaSession.update(this.sessionInfo)}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(e){this.controller.initialTrackId=e}get startTime(){return this.controller.startTime}set startTime(e){this.controller.startTime=e}get volume(){return this.controller.volume}set volume(e){this.controller.volume=e}get muted(){return this.controller.muted}set muted(e){this.controller.muted=e}get playbackRate(){return this.controller.playbackRate}set playbackRate(e){this.controller.playbackRate=e}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(e){this.controller.unmuteVolume=e}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:e=!1}={}){const t=new URL(this.shareUrl||location.href,location.href);return oi(t.href,e?this.currentTime:void 0)}play(){this.announcement="",this.controller.play()}pause(){this.controller.pause()}togglePlay(){this.announcement="",this.controller.togglePlay()}seekTo(e){this.controller.seekTo(e)}seekBy(e){this.controller.seekBy(e)}selectTrack(e,{play:t=!0}={}){this.announcement="",this.controller.select(this.tracks.findIndex(i=>i.id===e),t)}selectCaption(e){this.announcement="",this.captions.select(e)}selectQuality(e){if(this.announcement="",!this.controller.selectQuality(e))return;const t=this.currentTrack.sources[e];this.emit("qualitychange",{source:t})}next(){this.announcement="",this.controller.next()}previous(){this.announcement="",this.controller.previous()}render(){const e=this.controller.state,t=this.mediaType==="video",i=t?n("Video player"):n("Audio player");return c`
      ${t?u:this.audio}
      <section role="region" aria-label=${this.label??i}>
        ${t?this.stageTemplate(e):this.audioControlsTemplate(e)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${this.tracks}
          .currentIndex=${e.trackIndex}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${t?u:this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `}audioControlsTemplate(e){return c`<ia-av-player-audio-controls
      exportparts="pill, menu"
      .state=${e}
      .trackCount=${this.tracks.length}
      .canGoNext=${e.trackIndex<this.tracks.length-1}
      .waveformUrl=${this.currentTrack?.waveformUrl}
      .backSeconds=${this.backSeconds}
      .seekStep=${this.seekStep}
      .volumeStep=${this.volumeStep}
      .playbackRates=${this.playbackRates}
      @avaction=${this.handleAction}
      @contextmenu=${this.handleContextMenu}
    ></ia-av-player-audio-controls>`}stageTemplate(e){return c`<div
      class="stage"
      part="stage"
      @fullscreenchange=${this.handleFullscreenChange}
    >
      ${this.video}
      <ia-av-player-video-controls
        exportparts="menu"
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
        .pictureInPictureAvailable=${this.pipControl.supported}
        .pictureInPicture=${this.pictureInPicture}
        .captions=${this.currentTrack?.captions??ci}
        .captionIndex=${this.captions.index}
        .captionText=${this.captionText}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(e.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails??hi}
        .pressDismissed=${t=>this.contextMenu?.dismissedBy===t}
        @avaction=${this.handleAction}
        @contextmenu=${this.handleContextMenu}
      ></ia-av-player-video-controls>
      ${this.popupsTemplate}
    </div>`}qualityIndex(e){const t=this.currentTrack?.sources[e]?.height;return this.controller.qualities.find(({source:s})=>s.height===t)?.index??-1}get popupsTemplate(){return c`<ia-av-player-context-menu
        part="context-menu"
        .mediaType=${this.mediaType}
        .pictureInPictureAvailable=${this.mediaType==="video"&&this.pipControl.supported}
        .urlFor=${e=>this.getShareUrl({atCurrentTime:e})}
        @linkcopied=${this.handleLinkCopied}
        @copyfailed=${this.handleCopyFailed}
        @shortcutsrequest=${this.handleShortcutsRequest}
        @pictureinpicturerequest=${()=>this.togglePictureInPicture()}
      ></ia-av-player-context-menu>
      <ia-av-player-shortcuts
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`}updated(e){(e.has("albumTitle")||e.has("artworkUrl"))&&this.mediaSession.update(this.sessionInfo),this.mediaType==="video"&&this.updateStage(),this.tryAutoplay()}updateStage(){const e=this.currentTrack?.posterUrl;e?this.video.getAttribute("poster")!==e&&(this.video.poster=e):this.video.removeAttribute("poster"),this.stage?.style.setProperty("--av-player-video-ratio--",String(this.videoRatio))}get videoRatio(){const{videoWidth:e,videoHeight:t}=this.video;if(e&&t)return e/t;const i=this.currentTrack?.sources.find(s=>s.width&&s.height);return i?i.width/i.height:K}handleFullscreenChange(e){e.stopPropagation(),this.fullscreenControl.sync()}tryAutoplay(){!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.leaveScreenModes(),this.pause(),this.mediaSession.release()}handleAction(e){this.announcement="";const t=e.detail;this.actions[t.type]("value"in t?t.value:0)}handlePlayToggle(e){e.preventDefault(),this.togglePlay()}handleTrackSelect(e){this.announcement="",this.controller.select(e.detail.index)}handleContextMenu(e){this.announcement="",this.contextMenu?.handleContextMenu(e)}handlePageChange(e){this.emit("playlistpagechange",e.detail)}handleLinkCopied(e){this.announcement=n("Link copied"),this.emit("linkcopied",e.detail)}handleCopyFailed(){this.announcement=n("Couldn't copy the link.")}handleShortcutsRequest(e){this.shortcuts?.open(e.detail.returnTo)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}get sessionInfo(){const e=this.currentTrack;return{title:e?.title??"",artist:e?.artist,album:this.albumTitle,artworkUrl:this.artworkUrl,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.playbackRate)}handleControllerEvent(e,t){this.announce(e,t),e==="trackchange"&&this.mediaSession.update(this.sessionInfo),e==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(e,t)}announce(e,t){if(e==="playbackerror"){this.announcement=this.mediaType==="video"?n("This video can't be played."):n("This track can't be played.");return}if(e!=="trackchange")return;const{reason:i,track:s}=t;i==="auto"&&(this.announcement=n(L`Now playing: ${s.title}`))}static get styles(){return m`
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

      .stage {
        position: relative;
        container-type: inline-size;
        width: min(
          100%,
          calc(
            var(--av-player-video-max-height--) *
              var(--av-player-video-ratio--, ${k(K)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${k(K)}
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
    `}};p([l({type:Boolean})],h.prototype,"autoplay",2);p([l({type:String,attribute:"album-title"})],h.prototype,"albumTitle",2);p([l({type:String,attribute:"artwork-url"})],h.prototype,"artworkUrl",2);p([l({type:String})],h.prototype,"label",2);p([l({type:String,attribute:"share-url"})],h.prototype,"shareUrl",2);p([l({type:Number,attribute:"back-seconds"})],h.prototype,"backSeconds",2);p([l({type:Number,attribute:"seek-step"})],h.prototype,"seekStep",2);p([l({type:Number,attribute:"volume-step"})],h.prototype,"volumeStep",2);p([l({attribute:!1})],h.prototype,"playbackRates",2);p([l({type:Number,attribute:"controls-hide-delay"})],h.prototype,"controlsHideDelay",2);p([l({attribute:!1})],h.prototype,"loadTimedText",2);p([y()],h.prototype,"announcement",2);p([y()],h.prototype,"captionText",2);p([w("ia-av-player-context-menu")],h.prototype,"contextMenu",2);p([w("ia-av-player-shortcuts")],h.prototype,"shortcuts",2);p([w(".stage")],h.prototype,"stage",2);p([l({type:String,attribute:"media-type"})],h.prototype,"mediaType",1);p([l({attribute:!1})],h.prototype,"tracks",1);p([l({type:String,attribute:"initial-track-id"})],h.prototype,"initialTrackId",1);p([l({type:Number,attribute:"start-time"})],h.prototype,"startTime",1);p([l({type:Number})],h.prototype,"volume",1);p([l({type:Boolean})],h.prototype,"muted",1);p([l({type:Number,attribute:"playback-rate"})],h.prototype,"playbackRate",1);p([l({type:Number,attribute:"unmute-volume"})],h.prototype,"unmuteVolume",1);h=p([C("ia-av-player"),I()],h);const wi=Object.freeze(Object.defineProperty({__proto__:null,get IAAvPlayer(){return h}},Symbol.toStringTag,{value:"Module"}));export{wi as i,xi as t};
