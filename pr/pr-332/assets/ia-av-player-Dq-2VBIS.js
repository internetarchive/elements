import{r as b,n as l,e as k,d as E,i as C,v as x,b as c,m as a,c as f,s as L,A as h,u as w,x as Ce}from"./index-BT1VSXGb.js";import{l as I}from"./localized-decorator-MqtxYKNl.js";import{i as g,a as U}from"./ia-status-indicator-CJJOOtz1.js";import"./ia-waveform-progress-Ds7cSZ6V.js";import{_ as de,a as Ie,b as me,c as Ae,d as Oe,e as Me,f as Re,g as Be,h as Fe,i as Le,j as De,k as Ne,l as Ue,m as Ve,n as qe,o as se,p as ze,q as He,r as je,s as Ke}from"./thumbnails-B_wE7wyz.js";import{f as R}from"./format-duration-ad6iqQX0.js";import"./ia-scrubber-bar-BS3JSccm.js";import{r as fe}from"./query-all-D5mkgo99.js";import{d as We}from"./download-url-CwtO5fl3.js";var Ge=Object.defineProperty,Xe=Object.getOwnPropertyDescriptor,A=(t,e,i,s)=>{for(var r=s>1?void 0:s?Xe(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&Ge(e,i,r),r};let $=class extends C{constructor(){super(...arguments),this.sections=[]}get section(){return this.sections.find(t=>t.id===this.active)??this.sections[0]}willUpdate(t){t.has("openSection")&&(this.active=this.openSection)}render(){const{section:t}=this,e=this.sections.length>1;return c`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${x({top:!0,tabbed:e})}>
          ${e?this.tabsTemplate:c`<span class="section">${t?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${a("Close")}
            @click=${this.requestClose}
          >
            ${g(de)}
          </button>
        </div>
        ${t&&e?c`<div
              role="tabpanel"
              id="panel"
              aria-labelledby="tab-${t.id}"
            >
              ${this.optionsTemplate(t)}
            </div>`:t&&this.optionsTemplate(t)}
      </div>
    `}get tabsTemplate(){const t=this.section?.id;return c`<div
      class="tabs"
      role="tablist"
      aria-label=${a("Playback settings")}
    >
      ${this.sections.map(({id:e,label:i,icon:s})=>c`<button
            type="button"
            role="tab"
            id="tab-${e}"
            aria-label=${i}
            aria-selected=${e===t?"true":"false"}
            aria-controls="panel"
            tabindex=${e===t?"0":"-1"}
            @click=${()=>this.openTab(e)}
          >
            ${g(s)}
          </button>`)}
    </div>`}optionsTemplate(t){const{options:e,selected:i}=t,s=e.some(r=>r.value===i)?i:e[0]?.value;return c`<div class="options" role="menu" aria-label=${t.label}>
      ${e.map(({value:r,label:n})=>c`<button
            type="button"
            role="menuitemradio"
            aria-checked=${r===i?"true":"false"}
            tabindex=${r===s?"0":"-1"}
            @click=${()=>this.select(t.id,r)}
          >
            ${n}
          </button>`)}
    </div>`}firstUpdated(){this.focusCurrent()}focusCurrent(){(this.checked??this.items[0])?.focus({preventScroll:!0})}async openTab(t){this.active=t,await this.updateComplete,this.activeTab?.focus({preventScroll:!0})}select(t,e){this.dispatchEvent(new CustomEvent("optionselect",{detail:{section:t,value:e}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),this.requestClose();return}const e=t.composedPath()[0];e.getAttribute("role")==="tab"?this.handleTabKey(t):this.handleItemKey(t,e)}handleTabKey(t){const e=this.sections.map(r=>r.id),i=e.indexOf(this.section?.id??""),s={ArrowLeft:(i-1+e.length)%e.length,ArrowRight:(i+1)%e.length,Home:0,End:e.length-1};!t.key.startsWith("Arrow")&&!(t.key in s)||(t.preventDefault(),t.stopPropagation(),t.key==="ArrowDown"?this.focusCurrent():t.key in s&&this.openTab(e[s[t.key]]))}handleItemKey(t,e){const i=[...this.items],s=i.indexOf(e);if(s<0)return;const r={ArrowUp:(s-1+i.length)%i.length,ArrowDown:(s+1)%i.length,Home:0,End:i.length-1};(t.key.startsWith("Arrow")||t.key in r)&&(t.preventDefault(),t.stopPropagation(),i[r[t.key]??s].focus())}static get styles(){return[U,f`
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
      `]}};A([l({attribute:!1})],$.prototype,"sections",2);A([l({type:String})],$.prototype,"openSection",2);A([b()],$.prototype,"active",2);A([k('[aria-checked="true"]')],$.prototype,"checked",2);A([k('[aria-selected="true"]')],$.prototype,"activeTab",2);A([fe('[role="menuitemradio"]')],$.prototype,"items",2);$=A([E("ia-av-player-menu"),I()],$);const Ye=[{key:()=>a("Space"),label:()=>a("Play or pause")},{key:()=>"↑",label:()=>a("Increase volume")},{key:()=>"↓",label:()=>a("Decrease volume")},{key:()=>"→",label:()=>a("Seek forward")},{key:()=>"←",label:()=>a("Seek backward")},{key:()=>"M",label:()=>a("Mute or unmute")},{key:()=>"0-9",label:()=>a("Jump to 0% to 90%")},{key:()=>"F",label:()=>a("Full screen"),videoOnly:!0},{key:()=>"C",label:()=>a("Captions on or off"),videoOnly:!0}];function Qe(t){return t==="ArrowLeft"||t==="ArrowDown"?-1:t==="ArrowRight"||t==="ArrowUp"?1:0}function Je(t,e,i){const s=Qe(t);return s?t==="ArrowUp"||t==="ArrowDown"||e==="volume"?{type:"changeVolume",value:s*i.volume}:{type:"seekBy",value:s*i.seek}:null}function ge(t,e,i,s=!1){return s&&(t==="f"||t==="F")?{type:"toggleFullscreen"}:s&&(t==="c"||t==="C")?{type:"toggleCaptions"}:t===" "||t==="Enter"?e==="button"?null:{type:"togglePlay"}:t==="m"||t==="M"?{type:"toggleMute"}:/^[0-9]$/.test(t)?{type:"seekToPercent",value:Number(t)*10}:Je(t,e,i)}const Y="data-pointer-focus",be=t=>t.getRootNode().activeElement===t;function ye(t){const e=t.currentTarget;be(e)||(e.removeAttribute(Y),e.removeEventListener("blur",ye))}function Q(t){!t||!be(t)||(t.setAttribute(Y,""),t.addEventListener("blur",ye))}function J(t){if(!t.detail)return;const e=t.composedPath().find(i=>i instanceof HTMLButtonElement);Q(e)}const D=t=>t instanceof Element&&t.hasAttribute(Y);function ve(t){t.key===" "&&t.composedPath()[0].addEventListener("keyup",e=>e.preventDefault(),{once:!0})}const xe=.9,Ze=.5,X=10,we=5,ke=.1,Te=[.25,.5,.75,1,1.25,1.5,1.75,2,3],et=200,tt=545,it=490,st=725,z=8,Z=2,rt=12,nt=1200,Se=2e3,ot=480,K=4/3,at=3600,lt=540,ct=590,ht=.25,$e=13,re=12,ut=5;var pt=Object.defineProperty,v=(t,e,i,s)=>{for(var r=void 0,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(e,i,r)||r);return r&&pt(e,i,r),r};function dt(){const t=document.createElement("audio");return t.volume=.5,t.volume===.5}const mt={status:"idle",wantsToPlay:!1,trackIndex:-1,sourceIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:xe,muted:!1,playbackRate:1};function ft(t){return t instanceof HTMLButtonElement?D(t)?"pill":"button":t instanceof HTMLInputElement&&t.type==="range"?t.classList.contains("volume-range")?"volume":"seek":"pill"}const F={clock:!0};class y extends C{constructor(){super(...arguments),this.state=mt,this.trackCount=0,this.canGoNext=!1,this.backSeconds=X,this.seekStep=we,this.volumeStep=ke,this.playbackRates=Te,this.volumeAdjustable=dt(),this.volumeOpen=!1,this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:e=>this.menuByPointer=e.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:e=>this.handleKeyDown(e),capture:!0},this.outsidePress=e=>{const i=e.composedPath(),s=this.shadowRoot?.querySelector("ia-av-player-menu");s&&i.includes(s)||this.menuButtons.some(r=>i.includes(r))||(this.dismissedBy=e,this.menuOpen=!1)}}send(e){this.dispatchEvent(new CustomEvent("avaction",{detail:e}))}get menuClass(){return""}get settingsIcon(){return Ie}get playGlyph(){const{wantsToPlay:e,status:i}=this.state;return i==="loading"?c`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`:g(e?me:Ae)}get playTemplate(){const{wantsToPlay:e}=this.state;return c`<button
      type="button"
      class=${x({play:!0,pausable:e})}
      aria-label=${e?a("Pause"):a("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get backTemplate(){const e=this.backSeconds;return c`<button
      type="button"
      class="back"
      aria-label=${a(L`Back ${e} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-e})}
    >
      ${e===X?g(Oe):c`${g(Me)}<span class="seconds">${e}</span>`}
    </button>`}get volumeTemplate(){const{volume:e,muted:i}=this.state,s=i||e===0,r=i?0:e;return c`<div
      class="volume"
      @pointerenter=${this.handlePointerEnter}
      @pointerleave=${this.closeVolume}
      @focusin=${this.handleVolumeFocus}
      @focusout=${this.handleVolumeBlur}
    >
      <button
        type="button"
        class="mute"
        aria-label=${s?a("Unmute"):a("Mute")}
        @click=${()=>this.send({type:"toggleMute"})}
      >
        ${g(s?Re:Be)}
      </button>
      ${this.volumeAdjustable?c`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${a("Volume")}
              aria-valuetext=${a(L`${Math.round(r*100)} percent`)}
              .value=${String(r)}
              @input=${this.handleVolumeInput}
            />
          </div>`:h}
    </div>`}get trackButtonsTemplate(){return c`<button
        type="button"
        class="previous"
        aria-label=${a("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${g(Fe)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${a("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${g(Le)}
      </button>`}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return c`<div class="time">
      <span class="elapsed">${R(this.shownTime,F)}</span>
      <span class="total">/ ${R(this.state.duration,F)}</span>
    </div>`}get scrubberTemplate(){const{duration:e,bufferedEnd:i}=this.state,s=this.shownTime,r=a(L`${R(s,F)} of ${R(e,F)}`);return c`<ia-scrubber-bar
      .min=${0}
      .max=${e||1}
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
      aria-label=${a("Playback settings")}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen?"true":"false"}
      @click=${this.toggleMenu}
    >
      ${g(this.settingsIcon)}
    </button>`}get menuButtons(){return this.settingsButton?[this.settingsButton]:[]}get menuSections(){return[{id:"speed",label:a("Playback speed"),icon:De,options:this.playbackRates.map(e=>({value:e,label:`${e}x`})),selected:this.state.playbackRate}]}optionAction(e){if(e.section==="speed")return{type:"setRate",value:e.value}}get menuTemplate(){return c`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${e=>{const i=this.optionAction(e.detail);i&&this.send(i),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu(this.settingsButton)}openMenu(e,i){this.menuByPointer=!1,this.menuOpener=e,this.menuSection=i,this.menuOpen=!0}closeMenu(){this.menuOpen=!1;const e=this.menuOpener,i=e?.isConnected?e:this.settingsButton;i?.focus(),this.menuByPointer&&Q(i)}handleMenuBlur(e){const i=e.relatedTarget;!i||i===this.keyRoot||this.menuButtons.includes(i)||e.currentTarget.shadowRoot?.contains(i)||(this.menuOpen=!1)}handlePointerEnter(e){e.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(e){const i=e.target;this.volumeAdjustable&&i.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(e){e.currentTarget.contains(e.relatedTarget)||this.closeVolume()}handleVolumeInput(e){const i=Number(e.target.value);this.send({type:"setVolume",value:i})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(e){const{value:i}=e.detail;!this.state.duration||i===this.committedScrub||(this.scrubValue=i,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),et)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const e=this.scrubValue;e!==null&&(this.committedScrub=e,this.send({type:this.scrubAction,value:e}),this.scrubValue=null)}handleKeyDown(e){if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="Escape"&&this.menuOpen){e.preventDefault(),e.stopPropagation(),this.closeMenu();return}const i=this.keyAction(e.key,ft(e.composedPath()[0]));i&&(e.preventDefault(),e.stopPropagation(),D(e.composedPath()[0])&&ve(e),this.send(i))}keyAction(e,i){return ge(e,i,{seek:this.seekStep,volume:this.volumeStep})}willUpdate(e){if(e.has("state")){const i=e.get("state");i&&i.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const s=i?.status==="error";i&&s!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(e){e.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus())}watchOutsidePresses(e){document[e?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}}v([l({attribute:!1})],y.prototype,"state");v([l({type:Number})],y.prototype,"trackCount");v([l({type:Boolean})],y.prototype,"canGoNext");v([l({type:Number})],y.prototype,"backSeconds");v([l({type:Number})],y.prototype,"seekStep");v([l({type:Number})],y.prototype,"volumeStep");v([l({attribute:!1})],y.prototype,"playbackRates");v([l({type:Boolean})],y.prototype,"volumeAdjustable");v([b()],y.prototype,"volumeOpen");v([b()],y.prototype,"menuOpen");v([b()],y.prototype,"menuSection");v([b()],y.prototype,"scrubValue");v([k(".settings")],y.prototype,"settingsButton");v([k(".play")],y.prototype,"playButton");v([k(".retry")],y.prototype,"retryButton");var gt=Object.defineProperty,bt=Object.getOwnPropertyDescriptor,j=(t,e,i,s)=>{for(var r=s>1?void 0:s?bt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&gt(e,i,r),r};const yt=f`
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
`,vt=f`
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
`,xt=f`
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

  @container (max-width: ${w(tt-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${w(it-.02)}px) {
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
`;let N=class extends y{constructor(){super(...arguments),this.scrubAction="scrubTo"}get keyRoot(){return this.pill}get menuClass(){return this.trackCount<=1?"single":""}render(){const t=this.state.status==="error";return c`
      <div
        class=${x({pill:!0,failed:t})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${J}
      >
        ${t?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:h}
    `}get errorTemplate(){return c`<div class="error">
      <span>${a("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${a("Try again")}
      </button>
    </div>`}get transportTemplate(){const t=this.trackCount>1;return c`<div
      class=${x({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${t?this.trackButtonsTemplate:h} ${this.settingsTemplate}
      </div>
      ${this.timeTemplate}
    </div>`}get waveTemplate(){const{duration:t}=this.state,e=this.shownTime,i=this.waveformUrl;return c`<div class="wave">
      ${i&&i!==this.failedWaveformUrl?c`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${i}
            .percentComplete=${t?e/t*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=i}
          ></ia-waveform-progress>`:h}
      ${this.scrubberTemplate}
    </div>`}static get styles(){return[U,yt,vt,xt]}};j([l({type:String})],N.prototype,"waveformUrl",2);j([b()],N.prototype,"failedWaveformUrl",2);j([k(".pill")],N.prototype,"pill",2);N=j([E("ia-av-player-audio-controls"),I()],N);var wt=Object.defineProperty,kt=Object.getOwnPropertyDescriptor,O=(t,e,i,s)=>{for(var r=s>1?void 0:s?kt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&wt(e,i,r),r};const ne=229,Tt=["pill","surface"];function St(){let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement&&t!==document.body?t:null}let P=class extends C{constructor(){super(...arguments),this.urlFor=()=>location.href,this.mediaType="audio",this.pictureInPictureAvailable=!1,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=t=>{t.composedPath().includes(this)||(this.dismissedBy=t,this.close(!1))},this.scrolled=()=>this.close()}handleContextMenu(t){const e=t.composedPath();if(!e.some(o=>o instanceof HTMLElement&&Tt.some(T=>o.classList.contains(T)))||t.shiftKey&&t.button===2)return;t.preventDefault();const s=e[0],r=!t.clientX&&!t.clientY||s.matches("button:focus-visible"),n=s.getBoundingClientRect();this.openAt(r?n.left:t.clientX,r?n.bottom:t.clientY)}openAt(t,e){this.open||(this.returnTo=St()),this.reset(),this.open=!0;const s=(this.parentElement??this.getRootNode().host).getBoundingClientRect(),r=Math.min(t-s.left,s.width-ne);this.style.setProperty("left",`${Math.max(r,0)}px`),this.style.setProperty("top",`${e-s.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>{if(this.mediaType==="video"){const n=s.height-this.offsetHeight,o=Math.min(e-s.top,n);this.style.setProperty("top",`${Math.max(o,0)}px`)}this.focusItem(0)})}close(t=!0){if(!this.open)return;const e=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),t&&e&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const t=this.getRootNode(),e=[...t.querySelectorAll("*")].flatMap(s=>s.shadowRoot??[]);let i=t;for(;i instanceof ShadowRoot;)e.push(i),i=i.host.getRootNode();this.scrollRoots=[...e,document],this.scrollRoots.forEach(s=>s.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(t=>t.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?c`<div
      role="menu"
      aria-label=${a("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${t=>t.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate("shortcuts",a("Keyboard shortcuts"),()=>this.requestShortcuts())}
      ${this.pictureInPictureAvailable?this.itemTemplate("pip",a("Picture in picture"),()=>this.requestPictureInPicture()):h}
    </div>`:h}get copyItemsTemplate(){const t=this.mediaType==="video";return[this.itemTemplate("copy",t?a("Copy video link"):a("Copy audio link"),()=>this.copy("copy",!1)),this.itemTemplate("copyAtTime",t?a("Copy video link at current time"):a("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))]}requestPictureInPicture(){this.dispatchEvent(new CustomEvent("pictureinpicturerequest")),this.close()}itemTemplate(t,e,i){let s=e;return this.result?.item===t&&(s=this.result.copied?a("Link copied"):a("Couldn't copy the link.")),c`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${i}
    >
      ${s}
    </button>`}async copy(t,e){const i=this.urlFor(e),{opening:s}=this;let r=!0;try{await navigator.clipboard.writeText(i)}catch{r=!1}this.dispatchEvent(r?new CustomEvent("linkcopied",{detail:{url:i,atCurrentTime:e}}):new CustomEvent("copyfailed")),s===this.opening&&(this.result={item:t,copied:r},clearTimeout(this.closeTimer),r&&(this.closeTimer=setTimeout(()=>this.close(),nt)))}requestShortcuts(){const{returnTo:t}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:t}}))}focusItem(t){const{items:e}=this;e[(t+e.length)%e.length]?.focus({preventScroll:!0})}handleKeyDown(t){if(t.key==="Tab"){this.close();return}const e=[...this.items].indexOf(this.shadowRoot?.activeElement),s={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(e-1),ArrowDown:()=>this.focusItem(e+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[t.key];s&&(t.preventDefault(),t.stopPropagation(),s())}static get styles(){return f`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${w(ne)}px;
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
    `}};O([l({attribute:!1})],P.prototype,"urlFor",2);O([l({type:String,attribute:"media-type"})],P.prototype,"mediaType",2);O([l({type:Boolean})],P.prototype,"pictureInPictureAvailable",2);O([b()],P.prototype,"open",2);O([b()],P.prototype,"result",2);O([fe("button")],P.prototype,"items",2);P=O([E("ia-av-player-context-menu"),I()],P);var $t=Object.defineProperty,Pt=Object.getOwnPropertyDescriptor,V=(t,e,i,s)=>{for(var r=s>1?void 0:s?Pt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&$t(e,i,r),r};const _t={clock:!0},q=z*Z,Et=f`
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
`,Ct=f`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${w(st)}px) {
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
      grid-template-rows: repeat(${w(z)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${w(100/Z)}%;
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
`;let B=class extends C{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>z}get pages(){return Math.max(1,Math.ceil(this.tracks.length/q))}get columns(){return Math.ceil(this.tracks.length/z)}render(){const t=this.pages>1&&this.columns%Z!==0;return c`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:h}
        <ol
          class=${x({paged:this.paged,"short-end":t})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${Ce(this.tracks,e=>e.id,(e,i)=>this.rowTemplate(e,i))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:h}
    `}rowTemplate(t,e){const i=e===this.currentIndex;return c`
      <li class=${x({"page-start":e%q===0})}>
        <button
          type="button"
          class=${x({"with-artist":!!t.artist})}
          aria-current=${i?"true":h}
          @click=${s=>{J(s),this.select(e)}}
          @focus=${()=>this.showPageOf(e)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${e+1}</span>
          <span class="title" title=${this.paged?t.title:h}>
            <span class="title-text">${t.title}</span>
            ${t.artist?c`<span class="artist">${t.artist}</span>`:h}
          </span>
          <span class="length">
            ${t.duration?R(t.duration,_t):""}
          </span>
        </button>
      </li>
    `}get arrowsTemplate(){return c`<button
        type="button"
        class="arrow previous"
        aria-label=${a("Previous page of tracks")}
        ?hidden=${this.page===0}
        @click=${()=>this.press(this.headedFor-1,"arrow")}
      >
        ${g(Ne)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${a("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${g(Ue)}
      </button>`}get pagesTemplate(){const{pages:t}=this;return t>rt?c`<div class="pages">${this.page+1} / ${t}</div>`:c`<div class="pages">
      ${Array.from({length:t},(e,i)=>{const s=i+1;return c`<button
          type="button"
          class="dot"
          aria-label=${a(L`Page ${s} of ${t}`)}
          aria-current=${i===this.page?"true":h}
          @click=${()=>this.press(i,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}select(t){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:t}}))}press(t,e){t===this.headedFor||t<0||t>=this.pages||(this.scrollToPage(t,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:t+1,pages:this.pages,control:e}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(t){this.isSideways&&this.scrollToPage(Math.floor(t/q),"auto")}scrollToPage(t,e){const i=this.list;if(!i)return;const s=t*i.clientWidth;this.target=Math.abs(i.scrollLeft-s)<1?null:t,i.scrollTo({left:s,behavior:e})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const t=this.list;t?.clientWidth&&(this.sideways&&t.clientWidth!==this.width||(this.page=Math.min(Math.round(t.scrollLeft/t.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const t=this.list;t&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(t))}handleResize(){const t=this.list?.clientWidth;if(!t){this.sideways=void 0;return}const e=this.isSideways,i=e!==this.sideways,s=t!==this.width;if(this.sideways=e,this.width=t,i)this.revealCurrent("auto");else if(e&&s)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(t){t.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const e=this.shadowRoot?.activeElement;this.focusedArrow=e?.matches(".arrow")?e:null}handleRowKey(t){if(t.ctrlKey||t.metaKey||t.altKey||t.key!==" "&&t.key!=="Enter"||!D(t.currentTarget??void 0))return;const e=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(e)||(t.preventDefault(),t.stopPropagation(),ve(t))}updated(t){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),t.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(t)?this.revealCurrent("auto"):t.has("currentIndex")&&this.revealCurrent(this.motion),t.has("tracks")&&this.syncPage()}hasNewTracks(t){const e=t.get("tracks");return e?.length?e.length!==this.tracks.length||e.some((i,s)=>i.id!==this.tracks[s].id):!1}revealCurrent(t){const e=this.list,i=e?.querySelector("[aria-current]");if(!e||!i)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/q),e.classList.contains("paged")?t:"auto");return}const s=e.getBoundingClientRect(),r=i.getBoundingClientRect();r.top<s.top?e.scrollTop-=s.top-r.top:r.bottom>s.bottom&&(e.scrollTop+=r.bottom-s.bottom)}static get styles(){return[U,Et,Ct]}};V([l({attribute:!1})],B.prototype,"tracks",2);V([l({type:Number})],B.prototype,"currentIndex",2);V([b()],B.prototype,"page",2);V([k("ol")],B.prototype,"list",2);B=V([E("ia-av-player-playlist"),I()],B);var It=Object.defineProperty,At=Object.getOwnPropertyDescriptor,ee=(t,e,i,s)=>{for(var r=s>1?void 0:s?At(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&It(e,i,r),r};let H=class extends C{constructor(){super(...arguments),this.mediaType="audio",this.returnTo=null}open(t=null){this.dialog.open||(this.returnTo=t,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return c`<dialog
      aria-labelledby="title"
      @click=${this.handleClick}
      @close=${()=>this.returnTo?.focus({preventScroll:!0})}
    >
      <div class="content">
        <button
          type="button"
          class="close"
          aria-label=${a("Close")}
          @click=${this.close}
        >
          ${g(de)}
        </button>
        <h2 id="title">${a("Keyboard shortcuts")}</h2>
        <dl>
          ${Ye.filter(({videoOnly:t})=>!t||this.mediaType==="video").map(({key:t,label:e})=>c`<div>
                <dt>${e()}</dt>
                <dd><kbd>${t()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(t){t.target===this.dialog&&this.close()}static get styles(){return[U,f`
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
      `]}};ee([l({type:String,attribute:"media-type"})],H.prototype,"mediaType",2);ee([k("dialog")],H.prototype,"dialog",2);H=ee([E("ia-av-player-shortcuts"),I()],H);var Ot=Object.defineProperty,Mt=Object.getOwnPropertyDescriptor,M=(t,e,i,s)=>{for(var r=s>1?void 0:s?Mt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&Ot(e,i,r),r};function Rt(t,e,i,s=$e){const r=(t-e.left-s/2)/(e.width-s);return{x:t-i.left,stageWidth:i.width,fraction:Math.min(Math.max(r,0),1)}}class Bt{constructor(e,i){this.pointer=null,this.move=s=>{this.dragging||s.pointerType!=="mouse"||!this.hovers()||this.follow(s,s.currentTarget)},this.leave=()=>{this.dragging||this.set(null)},this.down=s=>{if(s.button!==0)return;const r=s.currentTarget;this.release(),this.dragging=new AbortController;const{signal:n}=this.dragging;window.addEventListener("pointermove",o=>this.follow(o,r),{signal:n});for(const o of["pointerup","pointercancel"])window.addEventListener(o,T=>this.drop(T,r),{signal:n});this.follow(s,r)},this.host=e,this.hovers=i,e.addController(this)}reset(){this.release(),this.pointer=null}hostDisconnected(){this.reset()}drop(e,i){this.release(),e.pointerType==="mouse"&&this.hovers()&&e.composedPath().includes(i)||this.set(null)}release(){this.dragging?.abort(),this.dragging=void 0}follow(e,i){this.set(Rt(e.clientX,i.getBoundingClientRect(),this.host.getBoundingClientRect()))}set(e){!e&&!this.pointer||(this.pointer=e,this.host.requestUpdate())}}let _=class extends C{constructor(){super(...arguments),this.seconds=0,this.pointerX=0,this.stageWidth=0,this.compact=!1}render(){const{url:t}=this;return c`${t&&t!==this.failedUrl?c`<img src=${t} alt="" @error=${()=>this.failedUrl=t} />`:h}
      <div class="label">${R(this.seconds,F)}</div>
      <div class="caret"></div>`}updated(){const t=this.offsetWidth,e=Math.max(Math.min(this.pointerX-t/2,this.stageWidth-re-t),re);this.style.setProperty("left",`${e}px`),this.style.setProperty("--caret-x--",`${this.pointerX-e}px`)}static get styles(){return f`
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
    `}};M([l({type:Number})],_.prototype,"seconds",2);M([l({type:String})],_.prototype,"url",2);M([l({type:Number})],_.prototype,"pointerX",2);M([l({type:Number})],_.prototype,"stageWidth",2);M([l({type:Boolean,reflect:!0})],_.prototype,"compact",2);M([b()],_.prototype,"failedUrl",2);_=M([E("ia-av-player-preview")],_);const Ft=/^(\d{6})\.jpg$/;function $i(t,e,i,s=ut){const r=`${t}.thumbs/${i}_`;return e.flatMap(n=>{if(!n.startsWith(r))return[];const o=Ft.exec(n.slice(r.length));return o?[{name:n,seconds:Number(o[1])}]:[]}).sort((n,o)=>n.seconds-o.seconds).map(({name:n,seconds:o},T)=>({start:T===0?0:Math.max(o-s,0),url:We(t,n)}))}function Lt(t,e){let i;for(const s of t){if(s.start>e)break;i=s}return i}var Dt=Object.defineProperty,Nt=Object.getOwnPropertyDescriptor,m=(t,e,i,s)=>{for(var r=s>1?void 0:s?Nt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&Dt(e,i,r),r};const Ut="button, input, .bar, .endscreen",Pe=t=>t.composedPath().some(e=>e instanceof Element&&e.matches(".endscreen")),Vt=f`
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

  .end-button .ia-icon {
    width: 18px;
    height: 20px;
  }

  /* The gear has no fill of its own. */
  .settings .ia-icon {
    fill: currentColor;
  }
`,qt=f`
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
    --ia-theme-scrubber-thumb-diameter: ${w($e)}px;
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
`,zt=f`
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
`,Ht=f`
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
`,jt=f`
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

  @container (max-width: ${w(lt-.02)}px) {
    .surface:not(.compact) .buttons button {
      width: 40px;
    }

    .surface.has-end-screen:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${w(ct-.02)}px) {
    .surface.has-end-screen:not(.compact) .buttons button {
      width: 40px;
    }
  }
`,Kt=f`
  .endscreen {
    position: absolute;
    inset: 0 0 44px 0;
    box-sizing: border-box;
    padding-bottom: 17px;
    overflow: auto;
    background: rgba(0, 0, 0, 0.7);
    color: var(--av-player-icon-active-color--, #fff);
  }
`,Wt=f`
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
`;let d=class extends y{constructor(){super(...arguments),this.fullscreenAvailable=!1,this.fullscreen=!1,this.pictureInPictureAvailable=!1,this.pictureInPicture=!1,this.captions=[],this.captionIndex=-1,this.captionText="",this.qualities=[],this.quality=-1,this.thumbnails=[],this.controlsHideDelay=Se,this.pressDismissed=()=>!1,this.hasEndScreen=!1,this.endScreenShown=!1,this.endScreenOpened=!1,this.endScreenLabel="",this.compact=!1,this.dismissed=!1,this.barFocused=!1,this.scrubAction="seekTo",this.seekHover=new Bt(this,()=>!this.compact),this.pointerOnBar=!1,this.press={type:"",onlyCloses:!1,barShown:!0},this.pointerFocused=null,this.resizes=new ResizeObserver(([t])=>{this.compact=t.contentRect.width<ot})}get keyRoot(){return this.shadowRoot?.querySelector(".surface")}get settingsIcon(){return Ve}get playGlyph(){return this.state.status==="loading"&&!this.compact?g(me):super.playGlyph}get menuButtons(){const t=this.shadowRoot?.querySelector(".cc"),e=super.menuButtons;return t?[...e,t]:e}get menuSections(){const t=super.menuSections;return this.qualities.length>1&&t.unshift(this.qualitySection),this.captions.length&&t.push(this.captionSection),t}get qualitySection(){return{id:"quality",label:a("Quality"),icon:qe,options:this.qualities.map(({index:t,source:e})=>({value:t,label:e.label??`${e.height}p`})),selected:this.quality}}get captionSection(){return{id:"captions",label:a("Captions"),icon:se,options:[{value:-1,label:a("Off")},...this.captions.map(({label:t},e)=>({value:e,label:t}))],selected:this.captionIndex}}optionAction(t){const{section:e,value:i}=t;return e==="quality"?{type:"setQuality",value:i}:e==="captions"?{type:"setCaption",value:i}:super.optionAction(t)}keyAction(t,e){const i={seek:this.seekStep,volume:this.volumeStep};return ge(t,e,i,!0)}handleKeyDown(t){this.activity();const e=this.endScreenShown&&this.endScreenOpened;if(t.key==="Escape"&&!this.menuOpen&&e){t.preventDefault(),t.stopPropagation(),this.send({type:"toggleEndScreen"}),this.shadowRoot?.querySelector(".end-button")?.focus();return}t.key!=="Escape"&&Pe(t)||super.handleKeyDown(t)}get barHidden(){return this.endScreenShown?!1:this.state.status==="idle"?!this.barFocused:this.dismissed}render(){const{status:t}=this.state;return c`
      <div
        class=${x({surface:!0,compact:this.compact,idle:t==="idle"&&!this.endScreenShown,hidden:this.barHidden,playing:t==="playing","has-end-screen":this.hasEndScreen})}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${t==="error"?this.errorTemplate:[this.captionTemplate,this.endScreenTemplate,this.centerTemplate,this.barTemplate,this.previewTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:h}
    `}get errorTemplate(){return c`<div class="error">
      <span>${a("This video can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${a("Try again")}
      </button>
      ${this.fullscreen?this.fullscreenTemplate:h}
    </div>`}get endScreenTemplate(){return c`<div
      class="endscreen"
      part="endscreen"
      role="region"
      aria-label=${this.endScreenLabel}
      ?hidden=${!this.endScreenShown}
    >
      <slot name="endscreen"></slot>
    </div>`}get centerTemplate(){const{status:t,wantsToPlay:e}=this.state,i=t==="idle";return this.endScreenShown?h:this.compact?c`<div class=${x({center:!0,hideable:!i})}>
      ${i?h:this.backTemplate} ${this.bigPlayTemplate(e)}
    </div>`:t==="loading"?this.spinnerTemplate:i?this.bigPlayTemplate(e):h}get spinnerTemplate(){return c`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`}bigPlayTemplate(t){return c`<button
      type="button"
      class=${x({play:!0,big:!0,pausable:t})}
      aria-label=${t?a("Pause"):a("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get barTemplate(){const t=this.state.duration>=at;return c`<div
      class=${x({bar:!0,long:t})}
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
        ${this.barStartTemplate}
        <span class="gap"></span>
        ${this.trackCount>1?this.trackButtonsTemplate:h}
        ${this.endButtonTemplate} ${this.captionsTemplate}
        ${this.settingsTemplate} ${this.pictureInPictureTemplate}
        ${this.fullscreenTemplate}
      </div>
    </div>`}get barStartTemplate(){const{compact:t,endScreenShown:e}=this;return[!t||e?this.playTemplate:h,t?h:this.backTemplate,this.volumeTemplate,!t||!e?this.timeTemplate:h]}get endButtonTemplate(){if(!this.hasEndScreen)return h;const t=this.endScreenShown&&!this.endScreenOpened;return c`<button
      type="button"
      class="end-button"
      aria-label=${this.endScreenLabel}
      aria-pressed=${this.endScreenShown?"true":"false"}
      aria-disabled=${t?"true":"false"}
      @click=${()=>{t||this.send({type:"toggleEndScreen"})}}
    >
      ${g(ze)}
    </button>`}get captionsTemplate(){return this.captions.length?c`<button
      type="button"
      class="cc"
      aria-label=${a("Captions")}
      aria-pressed=${this.captionIndex>=0?"true":"false"}
      @click=${this.toggleCaptionMenu}
    >
      ${g(se)}
    </button>`:h}toggleCaptionMenu(t){this.menuOpen&&this.menuSection==="captions"?this.closeMenu():this.openMenu(t.currentTarget,"captions")}get captionTemplate(){return this.captionText?c`<div class="captions"><span>${this.captionText}</span></div>`:h}get previewTemplate(){const{pointer:t}=this.seekHover,{duration:e}=this.state;if(!t||!e)return h;const i=t.fraction*e;return c`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${i}
      .url=${Lt(this.thumbnails,i)?.url}
      .pointerX=${t.x}
      .stageWidth=${t.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`}get pictureInPictureTemplate(){return!this.pictureInPictureAvailable||this.compact?h:c`<button
      type="button"
      class="pip"
      aria-label=${a("Picture in picture")}
      aria-pressed=${this.pictureInPicture?"true":"false"}
      @click=${()=>this.send({type:"togglePictureInPicture"})}
    >
      ${g(He)}
    </button>`}get fullscreenTemplate(){return this.fullscreenAvailable?c`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen?a("Exit full screen"):a("Full screen")}
      @click=${()=>this.send({type:"toggleFullscreen"})}
    >
      ${g(this.fullscreen?je:Ke)}
    </button>`:h}handleBarBlur(t){const e=t.currentTarget;this.barFocused=e.contains(t.relatedTarget)}get held(){let t=this.shadowRoot?.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return this.menuOpen||this.scrubbing||this.scrubValue!==null||this.pointerOnBar||!!t&&!t.classList.contains("surface")&&!D(t)&&t.matches(":focus-visible")}activity(){this.dismissed=!1,this.armHide()}armHide(){clearTimeout(this.hideTimer),this.state.status==="playing"&&(this.hideTimer=setTimeout(()=>{this.held?this.armHide():this.dismissed=!0},this.controlsHideDelay))}handlePointerDown(t){this.press={type:t.pointerType,onlyCloses:this.dismissedBy===t||this.pressDismissed(t),barShown:!this.barHidden},t.pointerType!=="touch"&&this.activity()}handlePointerMove(t){t.pointerType==="mouse"&&this.activity()}handleClick(t){const{status:e}=this.state;if(e==="error")return;t.composedPath().some(s=>s instanceof Element&&s.matches(Ut))||this.press.onlyCloses?this.activity():this.press.type==="touch"&&e!=="idle"?this.toggleBar(this.press.barShown):this.send({type:"togglePlay"})}toggleBar(t){if(!t){this.activity();return}clearTimeout(this.hideTimer),this.dismissed=!0}willUpdate(t){if(super.willUpdate(t),this.pointerFocused=this.pointerFocusedButton(),(t.has("compact")||t.has("fullscreen")||t.has("endScreenShown"))&&(this.focusedBefore=this.shadowRoot?.activeElement),!t.has("state"))return;const e=t.get("state"),{status:i}=this.state;i!==e?.status&&(this.keepPlayFocused(e?.status),i!=="playing"&&(this.dismissed=!1),i==="error"&&(this.pointerOnBar=!1,this.barFocused=!1,this.seekHover.reset()))}keepPlayFocused(t){const e=this.shadowRoot?.activeElement;t==="idle"&&e?.classList.contains("big")&&(this.restoreFocus=!this.compact),this.state.status==="idle"&&e?.matches(".bar .play")&&(this.restoreFocus=!0)}updated(t){super.updated(t);const e=t.get("state");t.has("state")&&e?.status!==this.state.status&&this.armHide(),this.handOnFocus();const i=this.shadowRoot?.activeElement;this.pointerFocused&&i!==this.pointerFocused&&Q(i)}firstUpdated(){this.keyRoot?.addEventListener("click",J,!0)}pointerFocusedButton(){const t=this.shadowRoot?.activeElement;return t&&D(t)?t:null}handOnFocus(){const t=this.focusedBefore;if(this.focusedBefore=void 0,!t||t.isConnected)return;const e=t.classList.contains("back")?".back":".play";(this.shadowRoot?.querySelector(e)??this.retryButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.resizes.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizes.disconnect(),clearTimeout(this.hideTimer),this.pointerOnBar=!1,this.barFocused=!1}static get styles(){return[U,Ht,qt,Vt,zt,jt,Kt,Wt,f`
        .compact .long .total {
          display: none;
        }
      `]}};m([l({type:Boolean})],d.prototype,"fullscreenAvailable",2);m([l({type:Boolean})],d.prototype,"fullscreen",2);m([l({type:Boolean})],d.prototype,"pictureInPictureAvailable",2);m([l({type:Boolean})],d.prototype,"pictureInPicture",2);m([l({attribute:!1})],d.prototype,"captions",2);m([l({type:Number})],d.prototype,"captionIndex",2);m([l({type:String})],d.prototype,"captionText",2);m([l({attribute:!1})],d.prototype,"qualities",2);m([l({type:Number})],d.prototype,"quality",2);m([l({attribute:!1})],d.prototype,"thumbnails",2);m([l({type:Number,attribute:"controls-hide-delay"})],d.prototype,"controlsHideDelay",2);m([l({attribute:!1})],d.prototype,"pressDismissed",2);m([l({type:Boolean})],d.prototype,"hasEndScreen",2);m([l({type:Boolean})],d.prototype,"endScreenShown",2);m([l({type:Boolean})],d.prototype,"endScreenOpened",2);m([l({type:String})],d.prototype,"endScreenLabel",2);m([b()],d.prototype,"compact",2);m([b()],d.prototype,"dismissed",2);m([b()],d.prototype,"barFocused",2);d=m([E("ia-av-player-video-controls"),I()],d);const oe=String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`,Gt=new RegExp(String.raw`^\s*${oe}\s*-->\s*${oe}(?:\s.*)?$`),Xt=/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/,Yt=/<\/?[a-z\d][^>]*>/gi,_e={amp:"&",lt:"<",gt:">",nbsp:" ",lrm:"‎",rlm:"‏"},Qt=new RegExp(`&(${Object.keys(_e).join("|")});`,"g");function ae(t){return t.replace(",",".").split(":").reduce((e,i)=>e*60+Number(i),0)}const Jt=t=>t.join(`
`).replace(Yt,"").replace(Qt,(e,i)=>_e[i]).trim();function Zt(t){const e=t.split(`
`);if(Xt.test(e[0]))return null;const i=e.findIndex(T=>T.includes("-->")),s=i<0?null:Gt.exec(e[i]);if(!s)return null;const r=ae(s[1]),n=ae(s[2]),o=Jt(e.slice(i+1));return n>r&&o?{start:r,end:n,text:o}:null}function ei(t){return t.replace(/^\ufeff/,"").replace(/\r\n?/g,`
`).split(/\n(?:[ \t]*\n)+/).map(e=>Zt(e.replace(/^\n+/,""))).filter(e=>!!e).sort((e,i)=>e.start-i.start)}async function ti(t){const e=await fetch(t);if(!e.ok)throw new Error(`${e.status} for ${t}`);return e.text()}const ii=t=>JSON.stringify(t.map(e=>[e.url,e.label,e.lang]));function le(t,e){const i=t.findIndex(s=>s.lang===e.lang&&s.label===e.label);return i>=0?i:t.findIndex(s=>s.lang===e.lang)}const si=t=>t.replaceAll("&","&amp;").replaceAll("<","&lt;");class ri{constructor(e){this.captions=[],this.key="",this.shown=null,this.videoFullscreen=!1,this.pictureInPicture=!1,this.request=0,this.files=new Map,this.texts=new WeakMap,this.options=e;const{video:i}=e;for(const s of["seeked","emptied"])i.addEventListener(s,()=>this.refresh());this.followNativeDisplays(i)}followNativeDisplays(e){const i=n=>{this.videoFullscreen=n,this.updateMode()},s=n=>{this.pictureInPicture=n,this.updateMode()},r={webkitbeginfullscreen:()=>i(!0),webkitendfullscreen:()=>i(!1),enterpictureinpicture:()=>s(!0),leavepictureinpicture:()=>s(!1),webkitpresentationmodechanged:()=>s(e.webkitPresentationMode==="picture-in-picture")};for(const[n,o]of Object.entries(r))e.addEventListener(n,o)}get index(){return this.shown?this.captions.indexOf(this.shown):-1}sync(){const e=this.options.track(),i=e?.captions??[],s=i===this.captions;if(e?.id===this.trackId&&s)return;const r=ii(i),n=e?.id===this.trackId&&r===this.key,o=this.index;if(this.trackId=e?.id,this.captions=i,this.key=r,n){o>=0&&(this.shown=i[o]);return}this.apply(i[this.carried()]??null)}select(e){this.sync();const i=this.captions[e];!i&&e!==-1||(this.wanted=i??null,this.apply(i??null))}toggle(){if(this.sync(),this.shown){this.select(-1);return}const e=this.last?le(this.captions,this.last):-1;this.select(Math.max(e,0))}carried(){return this.wanted===null?-1:this.wanted?le(this.captions,this.wanted):this.captions.findIndex(e=>e.default)}apply(e){const i=this.shown;this.shown=e,e&&(this.last=e),i?.url!==e?.url&&(this.request+=1,this.clear(),this.options.onChange(e),e&&this.fill(e))}async fill(e){const{request:i}=this;let s=[];try{s=await this.read(e.url)}catch{}if(i===this.request){if(!s.length){this.files.delete(e.url),this.shown=null,this.options.onChange(null),this.options.onFail();return}this.addCues(s)}}read(e){let i=this.files.get(e);return i||(i=this.options.load(e).then(ei),this.files.set(e,i),i.catch(()=>this.files.delete(e))),i}addCues(e){const i=this.ensureTrack();for(const{start:s,end:r,text:n}of e){const o=new VTTCue(s,r,si(n));this.texts.set(o,n),i.addCue(o)}}ensureTrack(){return this.textTrack||(this.textTrack=this.options.video.addTextTrack("subtitles"),this.textTrack.addEventListener("cuechange",()=>this.refresh()),this.updateMode()),this.textTrack}updateMode(){if(!this.textTrack)return;const e=this.videoFullscreen||this.pictureInPicture;this.textTrack.mode=e?"showing":"hidden"}clear(){const e=this.textTrack?.cues;for(;e?.length;)this.textTrack.removeCue(e[0]);this.options.onText("")}refresh(){const e=Array.from(this.textTrack?.activeCues??[]);this.options.onText(e.map(i=>this.texts.get(i)??"").join(`
`))}}class ni{constructor(e){this.videoActive=!1,this.lastActive=!1,this.options=e,this.video=e.video,this.video.addEventListener("webkitbeginfullscreen",()=>{this.videoActive=!0,this.sync()}),this.video.addEventListener("webkitendfullscreen",()=>{this.videoActive=!1,this.sync()}),this.video.addEventListener("pause",()=>{this.video.paused&&this.pending?.abort()})}get supported(){return!!(this.options.stage()??document.documentElement).requestFullscreen||!!this.video.webkitEnterFullscreen}get active(){if(this.videoActive)return!0;const e=this.options.stage(),i=e?.getRootNode();return!!e&&i?.fullscreenElement===e}sync(){const{active:e}=this;e!==this.lastActive&&(this.lastActive=e,this.options.onChange(e))}async toggle(){try{this.active?await this.exit():await this.enter()}catch{}}leaveVideo(){this.videoActive&&this.video.webkitExitFullscreen?.()}leave(){this.pending?.abort(),this.active?this.toggle():this.sync()}async exit(){if(this.videoActive){this.video.webkitExitFullscreen?.();return}try{await document.exitFullscreen()}finally{this.sync()}}async enter(){const e=this.options.stage();e?.requestFullscreen?await e.requestFullscreen():this.video.webkitEnterFullscreen&&this.enterVideo()}enterVideo(){if(this.pending?.abort(),this.video.readyState!==HTMLMediaElement.HAVE_NOTHING){this.video.webkitEnterFullscreen?.();return}this.pending=new AbortController,this.video.addEventListener("loadedmetadata",()=>{try{this.video.webkitEnterFullscreen?.()}catch{}},{once:!0,signal:this.pending.signal}),this.options.play()}}const te="video/ogg",oi=`${te}; codecs="theora"`,ce=t=>t.mimetype.startsWith(te),he=(t,e)=>Math.min(Math.max(t,0),e),ue=t=>JSON.stringify(t.sources.map(e=>e.url)),pe=(t,e)=>!!e&&t.id===e.id&&ue(t)===ue(e);class ai{constructor(e,i){this.unmuteVolume=Ze,this.listeners=new AbortController,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.failedSources=new Set,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this.requestedTime=0,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=e,this.options=i,e.volume=xe,this.lastVolume=this.volumeKey,this.listen()}listen(){const e={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>this.changed(),progress:()=>this.changed(),timeupdate:()=>this.timeChanged(),seeking:()=>this.handleSeeking(),seeked:()=>this.timeChanged(),volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()},{signal:i}=this.listeners;for(const[s,r]of Object.entries(e))this.media.addEventListener(s,r,{signal:i})}setMedia(e){const i=this.media;if(e===i)return;const s=this.currentTime;this.listeners.abort(),i.pause(),this.resetPreload(),this.clearSource(),this.media=e,this.listeners=new AbortController,e.volume=i.volume,e.muted=i.muted,this.applyRate(),this.listen(),this.rolling=!1,this.index>=0&&!this.failed&&this.moveSource(s),this.changed()}moveSource(e){this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=e||null,this.wantsToPlay&&this.startPlayback()}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:e}=this.media;return this.index<0?0:Number.isFinite(e)&&e>0?e:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:e}=this.media,i=this.currentTime;for(let s=0;s<e.length;s+=1)if(e.start(s)<=i&&i<=e.end(s))return e.end(s);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(e){Number.isFinite(e)&&(this.media.volume=he(e,1),this.changed())}get muted(){return this.media.muted}set muted(e){this.media.muted=e,this.changed()}get playbackRate(){return this._rate}set playbackRate(e){e>0&&(this._rate=e,this.applyRate(),this.changed())}get initialTrackId(){return this._initialTrackId}set initialTrackId(e){this._initialTrackId=e,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(e){this._startTime=e>0?e:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const e=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(e,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,sourceIndex:this.sourceIndex,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(e){const i=this._tracks,s=this.currentTrack;if(this._tracks=e,!(e.length===i.length&&e.every((n,o)=>pe(n,i[o])))){const n=e.findIndex(o=>o.id===s?.id);s&&n>=0&&pe(s,e[n])?this.index=n:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.options.onMove?.(),this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(e){if(this.index<0||!Number.isFinite(e))return;const i=he(e,this.duration||Number.MAX_SAFE_INTEGER);this.commands+=1,this.finished=!1,this.startSpent=!0,this.options.onMove?.(),this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=i:(this.pendingSeek=null,this.moveTo(i)),this.timeChanged()}seekBy(e){this.seekTo(this.currentTime+e)}select(e,i=!0){if(this._tracks[e]){if(this.startSpent=!0,this.commands+=1,e===this.index){i&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=i,i||this.media.pause(),this.load(e,"user"),i&&this.startPlayback(),this.changed()}}next(){this.select(this.index+1)}previous(){if(this.index>0){this.select(this.index-1);return}this.seekTo(0),this.play()}playable(e){const s=e.mimetype===te&&this.media instanceof HTMLVideoElement?oi:e.mimetype;return this.media.canPlayType(s)!==""}firstPlayable(){return(this.currentTrack?.sources??[]).findIndex((i,s)=>!this.failedSources.has(s)&&this.playable(i))}startingSource(){const e=this.preferredHeight,i=e?this.currentTrack?.sources.findIndex(s=>s.height===e&&this.playable(s))??-1:-1;return i>=0?i:this.firstPlayable()}get qualities(){const e=(this.currentTrack?.sources??[]).map((r,n)=>({source:r,index:n})).filter(({source:r,index:n})=>!this.failedSources.has(n)&&this.playable(r)),i=e.every(({source:r})=>ce(r)),s=new Map;for(const r of e){const{height:n}=r.source;!n||s.has(n)||(i||!ce(r.source))&&s.set(n,r)}return[...s.values()].sort((r,n)=>r.source.height-n.source.height)}selectQuality(e){const i=this.currentTrack?.sources[e];return!i||!this.playable(i)||(this.preferredHeight=i.height,e===this.sourceIndex)?!1:(this.commands+=1,this.switchSource(e),!0)}switchSource(e){const i=this.currentTime,s=!this.wantsToPlay&&(this.status!=="idle"||i>0);this.sourceIndex=e,this.failedSources.delete(e),this.failed=!1,this.rolling=!1,s&&(this.restorePreload??=this.media.preload,this.media.preload="metadata"),this.setSource(),this.pendingSeek=i||null,s&&this.media.load(),this.wantsToPlay&&this.startPlayback(),this.changed()}resetPreload(){this.restorePreload!==void 0&&(this.media.preload=this.restorePreload,this.restorePreload=void 0)}load(e,i){this.index=e,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.pendingSeek=i==="initial"&&!this.startSpent&&this._startTime||null,this.resetPreload(),this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0?this.setSource():this.clearSource(),this.options.onMove?.();const s=this._tracks[e];this.options.emit("trackchange",{track:s,index:e,reason:i})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){const e=this.pendingSeek;this.failed=!1,this.rolling=!1,this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=e}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(e=>{e?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const e=this.currentTrack;e&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:e}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.options.onMove?.(),this.changed())}moveTo(e){this.requestedTime=e,this.media.currentTime=e}handleSeeking(){Math.abs(this.media.currentTime-this.requestedTime)<=ht||(this.finished=!1,this.options.onMove?.(),this.changed())}handlePlaying(){this.rolling=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.changed();const e=this.currentTrack;this.announcedStart||!e||(this.announcedStart=!0,this.options.emit("trackstarted",{track:e,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const e=this.currentTrack;if(!e||!this.wantsToPlay)return;const i=this.index,{commands:s}=this;if(this.options.emit("trackended",{track:e,index:i}),s!==this.commands||this.currentTrack?.id!==e.id){this.settleAfterEnd();return}const r=this._tracks[i+1];if(r&&r.autoplay!==!1){this.load(i+1,"auto"),this.startPlayback(),this.changed();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),r||this.options.emit("playlistended",void 0)}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const e=this.currentTime;this.failedSources.add(this.sourceIndex);const i=this.firstPlayable();if(i<0){this.pendingSeek=e||null,this.fail();return}this.sourceIndex=i,this.rolling=!1,this.setSource(),this.pendingSeek=e||null,this.wantsToPlay&&this.startPlayback(),this.changed()}get pictureMissing(){const e=this.currentTrack?.sources[this.sourceIndex];return this.media instanceof HTMLVideoElement&&this.media.videoWidth===0&&!!e?.mimetype.startsWith("video/")}handleMissingPicture(){this.handleError(),this.failed&&this.clearSource()}handleMetadata(){if(this.pictureMissing){this.handleMissingPicture();return}this.pendingSeek!==null&&(this.moveTo(this.pendingSeek),this.pendingSeek=null),this.resetPreload(),this.changed()}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:e,muted:i}=this.media;this.options.emit("volumechange",{volume:e,muted:i})}handleRateChange(){const{playbackRate:e}=this.media;e===this.lastRate||!(e>0)||(this.lastRate=e,this._rate=e,this.changed(),this.options.emit("ratechange",{playbackRate:e}))}timeChanged(){this.changed();const{currentTime:e,duration:i}=this;this.options.emit("timeupdate",{currentTime:e,duration:i})}changed(){this.options.onChange();const e=this.status;e!==this.lastStatus&&(this.lastStatus=e,this.options.emit("statuschange",{status:e}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(e){this.applyVolume(e,e>(this.muted?0:this.volume))}stepVolume(e){this.applyVolume(this.volume+e,e>0)}applyVolume(e,i){this.volume=Math.round(e*100)/100,i&&(this.muted=!1)}}let W=null;function S(t,e){try{navigator.mediaSession.setActionHandler(t,e)}catch{}}const li=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class ci{constructor(e){this.id=Symbol("av-media-session"),this.handlers=e}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return W===this.id}claim(e){this.available&&(W=this.id,this.update(e),navigator.mediaSession.playbackState="playing")}update(e){if(!this.isOwner)return;const{title:i,artist:s,album:r,artworkUrl:n,multiTrack:o}=e;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:i,artist:s??"",album:r??"",artwork:n?[{src:n}]:[]})),this.setHandlers(o,e.seekSeconds)}setHandlers(e,i){const{play:s,pause:r,seekTo:n,seekBy:o,previous:T,next:Ee}=this.handlers;S("play",()=>s()),S("pause",()=>r()),S("seekto",ie=>{ie.seekTime!==void 0&&n(ie.seekTime)}),S("previoustrack",e?()=>T():null),S("nexttrack",e?()=>Ee():null),S("seekbackward",e?null:()=>o(-i)),S("seekforward",e?null:()=>o(i))}setPlaying(e){this.isOwner&&(navigator.mediaSession.playbackState=e?"playing":"paused")}setPosition(e,i,s){this.isOwner&&[e,i,s].every(Number.isFinite)&&(!(e>0)||!(s>0)||navigator.mediaSession.setPositionState?.({duration:e,position:Math.min(Math.max(i,0),e),playbackRate:s}))}release(){if(this.isOwner&&(W=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const e of li)S(e,null)}}}const G="picture-in-picture";class hi{constructor(e,i){this._active=!1,this.video=e,this.onChange=i,e.addEventListener("enterpictureinpicture",()=>this.set(!0)),e.addEventListener("leavepictureinpicture",()=>this.set(!1)),e.addEventListener("webkitpresentationmodechanged",()=>this.set(this.video.webkitPresentationMode===G))}get supported(){return this.standard||this.webkit}get active(){return this._active}async toggle(){try{this.standard?await this.toggleStandard():this.webkit&&this.video.webkitSetPresentationMode?.(this.active?"inline":G)}catch{}}get standard(){return!!document.pictureInPictureEnabled&&!!this.video.requestPictureInPicture}get webkit(){return!!this.video.webkitSupportsPresentationMode?.(G)}async toggleStandard(){this.active?await document.exitPictureInPicture():await this.video.requestPictureInPicture()}set(e){e!==this._active&&(this._active=e,this.onChange(e))}}function ui(t,e){const i=new URL(t),s=i.search.slice(1).split("&").filter(r=>r&&r.split("=")[0]!=="start");return e!==void 0&&Number.isFinite(e)&&s.push(`start=${Math.max(0,Math.floor(e))}`),i.search=s.join("&"),i.href}var pi=Object.defineProperty,di=Object.getOwnPropertyDescriptor,p=(t,e,i,s)=>{for(var r=s>1?void 0:s?di(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(s?o(e,i,r):o(r))||r);return s&&r&&pi(e,i,r),r};const mi=[],fi=[];let u=class extends C{constructor(){super(),this.autoplay=!1,this.backSeconds=X,this.seekStep=we,this.volumeStep=ke,this.playbackRates=Te,this.controlsHideDelay=Se,this.endScreenFilled=!1,this.endScreenOpened=!1,this.endScreenReported=!1,this.loadTimedText=ti,this.announcement="",this.captionText="",this.autoplayTried=!1,this.audio=Object.assign(document.createElement("audio"),{preload:"none"}),this.video=Object.assign(document.createElement("video"),{preload:"none",playsInline:!0}),this._mediaType="audio",this.fullscreenControl=new ni({video:this.video,stage:()=>this.stage,play:()=>this.play(),onChange:t=>{this.requestUpdate(),this.emit("fullscreenchange",{active:t})}}),this.pipControl=new hi(this.video,t=>{this.requestUpdate(),this.emit("pictureinpicturechange",{active:t})}),this.captions=new ri({video:this.video,track:()=>this.mediaType==="video"?this.currentTrack:void 0,load:t=>this.loadTimedText(t),onText:t=>{this.captionText=t},onChange:t=>{this.requestUpdate(),this.emit("captionchange",{caption:t})},onFail:()=>{this.announcement=a("Captions couldn't be loaded.")}}),this.controller=new ai(this.audio,{emit:(t,e)=>this.handleControllerEvent(t,e),onChange:()=>{this.captions.sync(),this.syncEndScreen(),this.requestUpdate()},onMove:()=>{this.endScreenOpened=!1}}),this.mediaSession=new ci({play:()=>this.play(),pause:()=>this.pause(),seekTo:t=>this.seekTo(t),seekBy:t=>this.seekBy(t),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:t=>this.seekBy(t),seekTo:t=>this.seekTo(t),scrubTo:t=>{this.seekTo(t),this.play()},seekToPercent:t=>{this.duration&&this.seekTo(this.duration*t/100)},setVolume:t=>this.controller.adjustVolume(t),changeVolume:t=>this.controller.stepVolume(t),setRate:t=>{this.playbackRate=t},toggleFullscreen:()=>{this.toggleFullscreen()},togglePictureInPicture:()=>{this.togglePictureInPicture()},toggleCaptions:()=>this.captions.toggle(),toggleEndScreen:()=>this.toggleEndScreen(),setCaption:t=>this.selectCaption(t),setQuality:t=>this.selectQuality(t)},this.attachMedia(this.audio);for(const t of["loadedmetadata","resize","emptied"])this.video.addEventListener(t,()=>this.requestUpdate())}attachMedia(t){this.mediaListeners?.abort(),this.mediaListeners=new AbortController;const{signal:e}=this.mediaListeners;t.addEventListener("playing",()=>this.mediaSession.claim(this.sessionInfo),{signal:e});for(const i of["playing","durationchange","seeked","ratechange"])t.addEventListener(i,()=>this.updatePosition(),{signal:e})}get mediaType(){return this._mediaType}set mediaType(t){const e=t==="video"?"video":"audio";if(e===this._mediaType)return;this.leaveScreenModes(),this._mediaType=e,this.endScreenFilled=!1,this.endScreenOpened=!1;const i=e==="video"?this.video:this.audio;this.attachMedia(i),this.controller.setMedia(i)}get fullscreen(){return this.fullscreenControl.active}get pictureInPicture(){return this.pipControl.active}toggleFullscreen(){return this.mediaType!=="video"?Promise.resolve():this.fullscreenControl.toggle()}togglePictureInPicture(){return this.mediaType!=="video"?Promise.resolve():this.pipControl.toggle()}leaveScreenModes(){this.fullscreenControl.leave(),this.pictureInPicture&&this.togglePictureInPicture()}get tracks(){return this.controller.tracks}set tracks(t){this.controller.setTracks(t??[]),this.mediaSession.update(this.sessionInfo)}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(t){this.controller.initialTrackId=t}get startTime(){return this.controller.startTime}set startTime(t){this.controller.startTime=t}get volume(){return this.controller.volume}set volume(t){this.controller.volume=t}get muted(){return this.controller.muted}set muted(t){this.controller.muted=t}get playbackRate(){return this.controller.playbackRate}set playbackRate(t){this.controller.playbackRate=t}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(t){this.controller.unmuteVolume=t}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:t=!1}={}){const e=new URL(this.shareUrl||location.href,location.href);return ui(e.href,t?this.currentTime:void 0)}play(){this.announcement="",this.controller.play()}pause(){this.controller.pause()}togglePlay(){this.announcement="",this.controller.togglePlay()}seekTo(t){this.controller.seekTo(t)}seekBy(t){this.controller.seekBy(t)}selectTrack(t,{play:e=!0}={}){this.announcement="",this.controller.select(this.tracks.findIndex(i=>i.id===t),e)}selectCaption(t){this.announcement="",this.captions.select(t)}selectQuality(t){if(this.announcement="",!this.controller.selectQuality(t))return;const e=this.currentTrack.sources[t];this.emit("qualitychange",{source:e})}next(){this.announcement="",this.controller.next()}previous(){this.announcement="",this.controller.previous()}render(){const t=this.controller.state,e=this.mediaType==="video",i=e?a("Video player"):a("Audio player");return c`
      ${e?h:this.audio}
      <section role="region" aria-label=${this.label??i}>
        ${e?this.stageTemplate(t):this.audioControlsTemplate(t)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${this.tracks}
          .currentIndex=${t.trackIndex}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${e?h:this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `}audioControlsTemplate(t){return c`<ia-av-player-audio-controls
      exportparts="pill, menu"
      .state=${t}
      .trackCount=${this.tracks.length}
      .canGoNext=${t.trackIndex<this.tracks.length-1}
      .waveformUrl=${this.currentTrack?.waveformUrl}
      .backSeconds=${this.backSeconds}
      .seekStep=${this.seekStep}
      .volumeStep=${this.volumeStep}
      .playbackRates=${this.playbackRates}
      @avaction=${this.handleAction}
      @contextmenu=${this.handleContextMenu}
    ></ia-av-player-audio-controls>`}stageTemplate(t){return c`<div
      class="stage"
      part="stage"
      @fullscreenchange=${this.handleFullscreenChange}
    >
      ${this.video}
      <ia-av-player-video-controls
        exportparts="menu, endscreen"
        .state=${t}
        .trackCount=${this.tracks.length}
        .canGoNext=${t.trackIndex<this.tracks.length-1}
        .backSeconds=${this.backSeconds}
        .seekStep=${this.seekStep}
        .volumeStep=${this.volumeStep}
        .playbackRates=${this.playbackRates}
        .controlsHideDelay=${this.controlsHideDelay}
        .fullscreenAvailable=${this.fullscreenControl.supported}
        .fullscreen=${this.fullscreen}
        .pictureInPictureAvailable=${this.pipControl.supported}
        .pictureInPicture=${this.pictureInPicture}
        .captions=${this.currentTrack?.captions??mi}
        .captionIndex=${this.captions.index}
        .captionText=${this.captionText}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(t.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails??fi}
        .pressDismissed=${e=>this.contextMenu?.dismissedBy===e}
        .hasEndScreen=${this.endScreenFilled}
        .endScreenShown=${this.endScreenShown}
        .endScreenOpened=${this.endScreenOpened}
        .endScreenLabel=${this.endScreenLabel??a("Related videos")}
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
    </div>`}get endScreenShown(){if(this.mediaType!=="video"||!this.endScreenFilled)return!1;const{status:t,currentTrackIndex:e}=this.controller;if(t==="error")return!1;const i=t==="ended"&&e===this.tracks.length-1;return this.endScreenOpened||i}syncEndScreen(){const t=this.endScreenShown;if(t===this.endScreenReported)return;this.endScreenReported=t;let e="closed";t&&(e=this.endScreenOpened?"button":"ended"),e==="ended"&&this.fullscreenControl.leaveVideo(),this.emit("endscreenchange",{shown:t,reason:e})}toggleEndScreen(){this.endScreenOpened||this.pause(),this.endScreenOpened=!this.endScreenOpened,this.syncEndScreen()}handleEndScreenSlot(t){const e=t.currentTarget;this.endScreenFilled=e.assignedElements({flatten:!0}).length>0,this.endScreenFilled||(this.endScreenOpened=!1),this.syncEndScreen()}qualityIndex(t){const e=this.currentTrack?.sources[t]?.height;return this.controller.qualities.find(({source:s})=>s.height===e)?.index??-1}get popupsTemplate(){return c`<ia-av-player-context-menu
        part="context-menu"
        .mediaType=${this.mediaType}
        .pictureInPictureAvailable=${this.mediaType==="video"&&this.pipControl.supported}
        .urlFor=${t=>this.getShareUrl({atCurrentTime:t})}
        @linkcopied=${this.handleLinkCopied}
        @copyfailed=${this.handleCopyFailed}
        @shortcutsrequest=${this.handleShortcutsRequest}
        @pictureinpicturerequest=${()=>this.togglePictureInPicture()}
      ></ia-av-player-context-menu>
      <ia-av-player-shortcuts
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`}updated(t){(t.has("albumTitle")||t.has("artworkUrl"))&&this.mediaSession.update(this.sessionInfo),this.mediaType==="video"&&this.updateStage(),this.tryAutoplay()}updateStage(){const t=this.currentTrack?.posterUrl;t?this.video.getAttribute("poster")!==t&&(this.video.poster=t):this.video.removeAttribute("poster"),this.stage?.style.setProperty("--av-player-video-ratio--",String(this.videoRatio))}get videoRatio(){const{videoWidth:t,videoHeight:e}=this.video;if(t&&e)return t/e;const i=this.currentTrack?.sources.find(s=>s.width&&s.height);return i?i.width/i.height:K}handleFullscreenChange(t){t.stopPropagation(),this.fullscreenControl.sync()}tryAutoplay(){!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.leaveScreenModes(),this.pause(),this.mediaSession.release()}handleAction(t){this.announcement="";const e=t.detail;this.actions[e.type]("value"in e?e.value:0)}handlePlayToggle(t){t.preventDefault(),this.togglePlay()}handleTrackSelect(t){this.announcement="",this.controller.select(t.detail.index)}handleContextMenu(t){this.announcement="",Pe(t)||this.contextMenu?.handleContextMenu(t)}handlePageChange(t){this.emit("playlistpagechange",t.detail)}handleLinkCopied(t){this.announcement=a("Link copied"),this.emit("linkcopied",t.detail)}handleCopyFailed(){this.announcement=a("Couldn't copy the link.")}handleShortcutsRequest(t){this.shortcuts?.open(t.detail.returnTo)}emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}get sessionInfo(){const t=this.currentTrack;return{title:t?.title??"",artist:t?.artist,album:this.albumTitle,artworkUrl:this.artworkUrl,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.playbackRate)}handleControllerEvent(t,e){this.announce(t,e),t==="trackchange"&&this.mediaSession.update(this.sessionInfo),t==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(t,e)}announce(t,e){if(t==="playbackerror"){this.announcement=this.mediaType==="video"?a("This video can't be played."):a("This track can't be played.");return}if(t!=="trackchange")return;const{reason:i,track:s}=e;i==="auto"&&(this.announcement=a(L`Now playing: ${s.title}`))}static get styles(){return f`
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
              var(--av-player-video-ratio--, ${w(K)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${w(K)}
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
    `}};p([l({type:Boolean})],u.prototype,"autoplay",2);p([l({type:String,attribute:"album-title"})],u.prototype,"albumTitle",2);p([l({type:String,attribute:"artwork-url"})],u.prototype,"artworkUrl",2);p([l({type:String})],u.prototype,"label",2);p([l({type:String,attribute:"share-url"})],u.prototype,"shareUrl",2);p([l({type:Number,attribute:"back-seconds"})],u.prototype,"backSeconds",2);p([l({type:Number,attribute:"seek-step"})],u.prototype,"seekStep",2);p([l({type:Number,attribute:"volume-step"})],u.prototype,"volumeStep",2);p([l({attribute:!1})],u.prototype,"playbackRates",2);p([l({type:Number,attribute:"controls-hide-delay"})],u.prototype,"controlsHideDelay",2);p([l({type:String,attribute:"end-screen-label"})],u.prototype,"endScreenLabel",2);p([b()],u.prototype,"endScreenFilled",2);p([b()],u.prototype,"endScreenOpened",2);p([l({attribute:!1})],u.prototype,"loadTimedText",2);p([b()],u.prototype,"announcement",2);p([b()],u.prototype,"captionText",2);p([k("ia-av-player-context-menu")],u.prototype,"contextMenu",2);p([k("ia-av-player-shortcuts")],u.prototype,"shortcuts",2);p([k(".stage")],u.prototype,"stage",2);p([l({type:String,attribute:"media-type"})],u.prototype,"mediaType",1);p([l({attribute:!1})],u.prototype,"tracks",1);p([l({type:String,attribute:"initial-track-id"})],u.prototype,"initialTrackId",1);p([l({type:Number,attribute:"start-time"})],u.prototype,"startTime",1);p([l({type:Number})],u.prototype,"volume",1);p([l({type:Boolean})],u.prototype,"muted",1);p([l({type:Number,attribute:"playback-rate"})],u.prototype,"playbackRate",1);p([l({type:Number,attribute:"unmute-volume"})],u.prototype,"unmuteVolume",1);u=p([E("ia-av-player"),I()],u);const Pi=Object.freeze(Object.defineProperty({__proto__:null,get IAAvPlayer(){return u}},Symbol.toStringTag,{value:"Module"}));export{Pi as i,$i as t};
