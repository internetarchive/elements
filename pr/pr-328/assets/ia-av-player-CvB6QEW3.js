import{n as l,e as g,d as S,i as P,m as r,b as h,c as b,u as k,r as v,A as f,v as x,s as C,x as lt}from"./index-C4xVsp7Z.js";import{l as _}from"./localized-decorator-Q8XwoaHI.js";import{_ as ht,a as Y,b as ct,c as ut,d as dt,e as pt,f as mt,g as ft,h as gt,i as bt,j as yt,k as vt,l as xt}from"./arrow-right-CpP9KOqQ.js";import{f as E}from"./format-duration-ad6iqQX0.js";import{i as m,a as L}from"./ia-status-indicator-DG4mRlJ5.js";import"./ia-scrubber-bar-dyGoRNEu.js";import"./ia-waveform-progress-r7Wpro53.js";import{r as X}from"./query-all-_98KDz6i.js";import"./mediatype-web-BC3g90in.js";import"./scrubber-previous-section-DwYig-YG.js";const J=.9,kt=.5,D=10,Z=5,Q=.1,V=[.25,.5,.75,1,1.25,1.5,1.75,2,3],wt=200,Tt=545,$t=490,St=725,B=8,F=2,Pt=12,_t=1200;var Et=Object.defineProperty,Ct=Object.getOwnPropertyDescriptor,A=(t,e,i,s)=>{for(var a=s>1?void 0:s?Ct(e,i):e,o=t.length-1,n;o>=0;o--)(n=t[o])&&(a=(s?n(e,i,a):n(a))||a);return s&&a&&Et(e,i,a),a};let w=class extends P{constructor(){super(...arguments),this.rates=V,this.rate=1}render(){return h`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class="top">
          <span class="section">${m(ht)}</span>
          <button
            type="button"
            class="close"
            aria-label=${r("Close")}
            @click=${this.requestClose}
          >
            ${m(Y)}
          </button>
        </div>
        <div class="options" role="menu" aria-label=${r("Playback speed")}>
          ${this.rates.map(t=>this.optionTemplate(t))}
        </div>
      </div>
    `}optionTemplate(t){const e=t===this.rate,i=this.rates.includes(this.rate)?this.rate:this.rates[0];return h`<button
      type="button"
      role="menuitemradio"
      aria-checked=${e?"true":"false"}
      tabindex=${t===i?"0":"-1"}
      @click=${()=>this.select(t)}
    >
      ${t}x
    </button>`}firstUpdated(){this.focusCurrent()}focusCurrent(){(this.checked??this.items[0])?.focus({preventScroll:!0})}select(t){this.dispatchEvent(new CustomEvent("rateselect",{detail:{rate:t}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),this.requestClose();return}const e=[...this.items],i=e.indexOf(t.composedPath()[0]);if(i<0)return;const s={ArrowUp:(i-1+e.length)%e.length,ArrowDown:(i+1)%e.length,Home:0,End:e.length-1};(t.key.startsWith("Arrow")||t.key in s)&&(t.preventDefault(),t.stopPropagation(),e[s[t.key]??i].focus())}static get styles(){return[L,b`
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

        .section {
          align-self: stretch;
          display: flex;
          align-items: center;
          border-bottom: 2px solid var(--av-player-icon-active-color--, #fff);
          color: var(--av-player-icon-active-color--, #fff);
        }

        .section .ia-icon {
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
          max-height: 250px;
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
      `]}};A([l({attribute:!1})],w.prototype,"rates",2);A([l({type:Number})],w.prototype,"rate",2);A([g('[aria-checked="true"]')],w.prototype,"checked",2);A([X('[role="menuitemradio"]')],w.prototype,"items",2);w=A([S("ia-av-player-menu"),_()],w);const At=[{key:()=>r("Space"),label:()=>r("Play or pause")},{key:()=>"↑",label:()=>r("Increase volume")},{key:()=>"↓",label:()=>r("Decrease volume")},{key:()=>"→",label:()=>r("Seek forward")},{key:()=>"←",label:()=>r("Seek backward")},{key:()=>"M",label:()=>r("Mute or unmute")},{key:()=>"0-9",label:()=>r("Jump to 0% to 90%")}];function Ot(t){return t==="ArrowLeft"||t==="ArrowDown"?-1:t==="ArrowRight"||t==="ArrowUp"?1:0}function Mt(t,e,i){const s=Ot(t);return s?t==="ArrowUp"||t==="ArrowDown"||e==="volume"?{type:"changeVolume",value:s*i.volume}:{type:"seekBy",value:s*i.seek}:null}function It(t,e,i){return t===" "||t==="Enter"?e==="button"?null:{type:"togglePlay"}:t==="m"||t==="M"?{type:"toggleMute"}:/^[0-9]$/.test(t)?{type:"seekToPercent",value:Number(t)*10}:Mt(t,e,i)}const z="data-pointer-focus",tt=t=>t.getRootNode().activeElement===t;function et(t){const e=t.currentTarget;tt(e)||(e.removeAttribute(z),e.removeEventListener("blur",et))}function it(t){!t||!tt(t)||(t.setAttribute(z,""),t.addEventListener("blur",et))}function st(t){if(!t.detail)return;const e=t.composedPath().find(i=>i instanceof HTMLButtonElement);it(e)}const K=t=>t instanceof Element&&t.hasAttribute(z);function at(t){t.key===" "&&t.composedPath()[0].addEventListener("keyup",e=>e.preventDefault(),{once:!0})}var Rt=Object.defineProperty,Bt=Object.getOwnPropertyDescriptor,p=(t,e,i,s)=>{for(var a=s>1?void 0:s?Bt(e,i):e,o=t.length-1,n;o>=0;o--)(n=t[o])&&(a=(s?n(e,i,a):n(a))||a);return s&&a&&Rt(e,i,a),a};function Lt(){const t=document.createElement("audio");return t.volume=.5,t.volume===.5}const Nt={status:"idle",wantsToPlay:!1,trackIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:J,muted:!1,playbackRate:1};function Dt(t){return t instanceof HTMLButtonElement?K(t)?"pill":"button":t instanceof HTMLInputElement&&t.type==="range"?t.classList.contains("volume-range")?"volume":"seek":"pill"}const Ut=b`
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
`,Vt=b`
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
`,Ft=b`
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

  @container (max-width: ${k(Tt-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${k($t-.02)}px) {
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
`,I={clock:!0};let d=class extends P{constructor(){super(...arguments),this.state=Nt,this.trackCount=0,this.canGoNext=!1,this.backSeconds=D,this.seekStep=Z,this.volumeStep=Q,this.playbackRates=V,this.volumeAdjustable=Lt(),this.volumeOpen=!1,this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:t=>this.menuByPointer=t.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:t=>this.handleKeyDown(t),capture:!0},this.outsidePress=t=>{const e=t.composedPath(),i=this.shadowRoot?.querySelector("ia-av-player-menu");i&&e.includes(i)||this.settingsButton&&e.includes(this.settingsButton)||(this.menuOpen=!1)}}send(t){this.dispatchEvent(new CustomEvent("avaction",{detail:t}))}render(){const t=this.state.status==="error";return h`
      <div
        class=${x({pill:!0,failed:t})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${st}
      >
        ${t?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:f}
    `}get errorTemplate(){return h`<div class="error">
      <span>${r("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${r("Try again")}
      </button>
    </div>`}get transportTemplate(){const t=this.trackCount>1;return h`<div
      class=${x({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${t?this.trackButtonsTemplate:f}
        <button
          type="button"
          class="settings"
          aria-label=${r("Playback settings")}
          aria-haspopup="menu"
          aria-expanded=${this.menuOpen?"true":"false"}
          @click=${this.toggleMenu}
        >
          ${m(ct)}
        </button>
      </div>
      ${this.timeTemplate}
    </div>`}get playTemplate(){const{wantsToPlay:t,status:e}=this.state,i=e==="loading"?h`<span class="spinner" aria-hidden="true">
            <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
          </span>`:m(t?ut:dt);return h`<button
      type="button"
      class=${x({play:!0,pausable:t})}
      aria-label=${t?r("Pause"):r("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${i}
    </button>`}get backTemplate(){const t=this.backSeconds;return h`<button
      type="button"
      class="back"
      aria-label=${r(C`Back ${t} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-t})}
    >
      ${t===D?m(pt):h`${m(mt)}<span class="seconds">${t}</span>`}
    </button>`}get volumeTemplate(){const{volume:t,muted:e}=this.state,i=e||t===0,s=e?0:t;return h`<div
      class="volume"
      @pointerenter=${this.handlePointerEnter}
      @pointerleave=${this.closeVolume}
      @focusin=${this.handleVolumeFocus}
      @focusout=${this.handleVolumeBlur}
    >
      <button
        type="button"
        class="mute"
        aria-label=${i?r("Unmute"):r("Mute")}
        @click=${()=>this.send({type:"toggleMute"})}
      >
        ${m(i?ft:gt)}
      </button>
      ${this.volumeAdjustable?h`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${r("Volume")}
              aria-valuetext=${r(C`${Math.round(s*100)} percent`)}
              .value=${String(s)}
              @input=${this.handleVolumeInput}
            />
          </div>`:f}
    </div>`}get trackButtonsTemplate(){return h`<button
        type="button"
        class="previous"
        aria-label=${r("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${m(bt)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${r("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${m(yt)}
      </button>`}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return h`<div class="time">
      <span class="elapsed">${E(this.shownTime,I)}</span>
      <span class="total">/ ${E(this.state.duration,I)}</span>
    </div>`}get waveTemplate(){const{duration:t}=this.state,e=this.shownTime,i=this.waveformUrl,s=r(C`${E(e,I)} of ${E(t,I)}`);return h`<div class="wave">
      ${i&&i!==this.failedWaveformUrl?h`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${i}
            .percentComplete=${t?e/t*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=i}
          ></ia-waveform-progress>`:f}
      <ia-scrubber-bar
        .min=${0}
        .max=${t||1}
        .step=${.1}
        .value=${e}
        .buffered=${this.state.bufferedEnd}
        .valueText=${s}
        @valuechange=${this.handleScrub}
        @userInteractionStarted=${this.handleScrubStart}
        @userInteractionEnded=${this.handleScrubEnd}
      ></ia-scrubber-bar>
    </div>`}get menuTemplate(){return h`<ia-av-player-menu
      part="menu"
      class=${x({single:this.trackCount<=1})}
      .rates=${this.playbackRates}
      .rate=${this.state.playbackRate}
      @rateselect=${t=>{this.send({type:"setRate",value:t.detail.rate}),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}toggleMenu(){this.menuOpen?this.closeMenu():(this.menuByPointer=!1,this.menuOpen=!0)}closeMenu(){this.menuOpen=!1,this.settingsButton?.focus(),this.menuByPointer&&it(this.settingsButton)}handleMenuBlur(t){const e=t.relatedTarget;!e||e===this.settingsButton||e===this.pill||t.currentTarget.shadowRoot?.contains(e)||(this.menuOpen=!1)}handlePointerEnter(t){t.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(t){const e=t.target;this.volumeAdjustable&&e.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(t){t.currentTarget.contains(t.relatedTarget)||this.closeVolume()}handleVolumeInput(t){const e=Number(t.target.value);this.send({type:"setVolume",value:e})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(t){const{value:e}=t.detail;!this.state.duration||e===this.committedScrub||(this.scrubValue=e,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),wt)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const t=this.scrubValue;t!==null&&(this.committedScrub=t,this.send({type:"scrubTo",value:t}),this.scrubValue=null)}handleKeyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"&&this.menuOpen){t.preventDefault(),t.stopPropagation(),this.closeMenu();return}const e=It(t.key,Dt(t.composedPath()[0]),{seek:this.seekStep,volume:this.volumeStep});e&&(t.preventDefault(),t.stopPropagation(),K(t.composedPath()[0])&&at(t),this.send(e))}willUpdate(t){if(t.has("state")){const e=t.get("state");e&&e.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const i=e?.status==="error";e&&i!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(t){t.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus())}watchOutsidePresses(t){document[t?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}static get styles(){return[L,Ut,Vt,Ft]}};p([l({attribute:!1})],d.prototype,"state",2);p([l({type:Number})],d.prototype,"trackCount",2);p([l({type:Boolean})],d.prototype,"canGoNext",2);p([l({type:String})],d.prototype,"waveformUrl",2);p([l({type:Number})],d.prototype,"backSeconds",2);p([l({type:Number})],d.prototype,"seekStep",2);p([l({type:Number})],d.prototype,"volumeStep",2);p([l({attribute:!1})],d.prototype,"playbackRates",2);p([l({type:Boolean})],d.prototype,"volumeAdjustable",2);p([v()],d.prototype,"volumeOpen",2);p([v()],d.prototype,"menuOpen",2);p([v()],d.prototype,"scrubValue",2);p([v()],d.prototype,"failedWaveformUrl",2);p([g(".settings")],d.prototype,"settingsButton",2);p([g(".pill")],d.prototype,"pill",2);p([g(".play")],d.prototype,"playButton",2);p([g(".retry")],d.prototype,"retryButton",2);d=p([S("ia-av-player-audio-controls"),_()],d);var zt=Object.defineProperty,Kt=Object.getOwnPropertyDescriptor,O=(t,e,i,s)=>{for(var a=s>1?void 0:s?Kt(e,i):e,o=t.length-1,n;o>=0;o--)(n=t[o])&&(a=(s?n(e,i,a):n(a))||a);return s&&a&&zt(e,i,a),a};const H=229;function jt(){let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement&&t!==document.body?t:null}let T=class extends P{constructor(){super(...arguments),this.urlFor=()=>location.href,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=t=>{t.composedPath().includes(this)||this.close(!1)},this.scrolled=()=>this.close()}handleContextMenu(t){const e=t.composedPath();if(!e.some(n=>n instanceof HTMLElement&&n.classList.contains("pill"))||t.shiftKey&&t.button===2)return;t.preventDefault();const s=e[0],a=!t.clientX&&!t.clientY||s.matches("button:focus-visible"),o=s.getBoundingClientRect();this.openAt(a?o.left:t.clientX,a?o.bottom:t.clientY)}openAt(t,e){this.open||(this.returnTo=jt()),this.reset(),this.open=!0;const i=this.getRootNode().host.getBoundingClientRect(),s=Math.min(t-i.left,i.width-H);this.style.setProperty("left",`${Math.max(s,0)}px`),this.style.setProperty("top",`${e-i.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>this.focusItem(0))}close(t=!0){if(!this.open)return;const e=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),t&&e&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const t=this.getRootNode(),e=[...t.querySelectorAll("*")].flatMap(s=>s.shadowRoot??[]);let i=t;for(;i instanceof ShadowRoot;)e.push(i),i=i.host.getRootNode();this.scrollRoots=[...e,document],this.scrollRoots.forEach(s=>s.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(t=>t.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?h`<div
      role="menu"
      aria-label=${r("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${t=>t.preventDefault()}
    >
      ${this.itemTemplate("copy",r("Copy audio link"),()=>this.copy("copy",!1))}
      ${this.itemTemplate("copyAtTime",r("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))}
      ${this.itemTemplate("shortcuts",r("Keyboard shortcuts"),()=>this.requestShortcuts())}
    </div>`:f}itemTemplate(t,e,i){let s=e;return this.result?.item===t&&(s=this.result.copied?r("Link copied"):r("Couldn't copy the link.")),h`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${i}
    >
      ${s}
    </button>`}async copy(t,e){const i=this.urlFor(e),{opening:s}=this;let a=!0;try{await navigator.clipboard.writeText(i)}catch{a=!1}this.dispatchEvent(a?new CustomEvent("linkcopied",{detail:{url:i,atCurrentTime:e}}):new CustomEvent("copyfailed")),s===this.opening&&(this.result={item:t,copied:a},clearTimeout(this.closeTimer),a&&(this.closeTimer=setTimeout(()=>this.close(),_t)))}requestShortcuts(){const{returnTo:t}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:t}}))}focusItem(t){const{items:e}=this;e[(t+e.length)%e.length]?.focus({preventScroll:!0})}handleKeyDown(t){if(t.key==="Tab"){this.close();return}const e=[...this.items].indexOf(this.shadowRoot?.activeElement),s={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(e-1),ArrowDown:()=>this.focusItem(e+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[t.key];s&&(t.preventDefault(),t.stopPropagation(),s())}static get styles(){return b`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${k(H)}px;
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
    `}};O([l({attribute:!1})],T.prototype,"urlFor",2);O([v()],T.prototype,"open",2);O([v()],T.prototype,"result",2);O([X("button")],T.prototype,"items",2);T=O([S("ia-av-player-context-menu"),_()],T);var Ht=Object.defineProperty,Wt=Object.getOwnPropertyDescriptor,M=(t,e,i,s)=>{for(var a=s>1?void 0:s?Wt(e,i):e,o=t.length-1,n;o>=0;o--)(n=t[o])&&(a=(s?n(e,i,a):n(a))||a);return s&&a&&Ht(e,i,a),a};const qt={clock:!0},R=B*F,Gt=b`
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
`,Yt=b`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${k(St)}px) {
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
      grid-template-rows: repeat(${k(B)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${k(100/F)}%;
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
`;let $=class extends P{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>B}get pages(){return Math.max(1,Math.ceil(this.tracks.length/R))}get columns(){return Math.ceil(this.tracks.length/B)}render(){const t=this.pages>1&&this.columns%F!==0;return h`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:f}
        <ol
          class=${x({paged:this.paged,"short-end":t})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${lt(this.tracks,e=>e.id,(e,i)=>this.rowTemplate(e,i))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:f}
    `}rowTemplate(t,e){const i=e===this.currentIndex;return h`
      <li class=${x({"page-start":e%R===0})}>
        <button
          type="button"
          class=${x({"with-artist":!!t.artist})}
          aria-current=${i?"true":f}
          @click=${s=>{st(s),this.select(e)}}
          @focus=${()=>this.showPageOf(e)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${e+1}</span>
          <span class="title" title=${this.paged?t.title:f}>
            <span class="title-text">${t.title}</span>
            ${t.artist?h`<span class="artist">${t.artist}</span>`:f}
          </span>
          <span class="length">
            ${t.duration?E(t.duration,qt):""}
          </span>
        </button>
      </li>
    `}get arrowsTemplate(){return h`<button
        type="button"
        class="arrow previous"
        aria-label=${r("Previous page of tracks")}
        ?hidden=${this.page===0}
        @click=${()=>this.press(this.headedFor-1,"arrow")}
      >
        ${m(vt)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${r("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${m(xt)}
      </button>`}get pagesTemplate(){const{pages:t}=this;return t>Pt?h`<div class="pages">${this.page+1} / ${t}</div>`:h`<div class="pages">
      ${Array.from({length:t},(e,i)=>{const s=i+1;return h`<button
          type="button"
          class="dot"
          aria-label=${r(C`Page ${s} of ${t}`)}
          aria-current=${i===this.page?"true":f}
          @click=${()=>this.press(i,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}select(t){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:t}}))}press(t,e){t===this.headedFor||t<0||t>=this.pages||(this.scrollToPage(t,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:t+1,pages:this.pages,control:e}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(t){this.isSideways&&this.scrollToPage(Math.floor(t/R),"auto")}scrollToPage(t,e){const i=this.list;if(!i)return;const s=t*i.clientWidth;this.target=Math.abs(i.scrollLeft-s)<1?null:t,i.scrollTo({left:s,behavior:e})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const t=this.list;t?.clientWidth&&(this.sideways&&t.clientWidth!==this.width||(this.page=Math.min(Math.round(t.scrollLeft/t.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const t=this.list;t&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(t))}handleResize(){const t=this.list?.clientWidth;if(!t){this.sideways=void 0;return}const e=this.isSideways,i=e!==this.sideways,s=t!==this.width;if(this.sideways=e,this.width=t,i)this.revealCurrent("auto");else if(e&&s)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(t){t.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const e=this.shadowRoot?.activeElement;this.focusedArrow=e?.matches(".arrow")?e:null}handleRowKey(t){if(t.ctrlKey||t.metaKey||t.altKey||t.key!==" "&&t.key!=="Enter"||!K(t.currentTarget??void 0))return;const e=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(e)||(t.preventDefault(),t.stopPropagation(),at(t))}updated(t){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),t.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(t)?this.revealCurrent("auto"):t.has("currentIndex")&&this.revealCurrent(this.motion),t.has("tracks")&&this.syncPage()}hasNewTracks(t){const e=t.get("tracks");return e?.length?e.length!==this.tracks.length||e.some((i,s)=>i.id!==this.tracks[s].id):!1}revealCurrent(t){const e=this.list,i=e?.querySelector("[aria-current]");if(!e||!i)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/R),e.classList.contains("paged")?t:"auto");return}const s=e.getBoundingClientRect(),a=i.getBoundingClientRect();a.top<s.top?e.scrollTop-=s.top-a.top:a.bottom>s.bottom&&(e.scrollTop+=a.bottom-s.bottom)}static get styles(){return[L,Gt,Yt]}};M([l({attribute:!1})],$.prototype,"tracks",2);M([l({type:Number})],$.prototype,"currentIndex",2);M([v()],$.prototype,"page",2);M([g("ol")],$.prototype,"list",2);$=M([S("ia-av-player-playlist"),_()],$);var Xt=Object.defineProperty,Jt=Object.getOwnPropertyDescriptor,rt=(t,e,i,s)=>{for(var a=s>1?void 0:s?Jt(e,i):e,o=t.length-1,n;o>=0;o--)(n=t[o])&&(a=(s?n(e,i,a):n(a))||a);return s&&a&&Xt(e,i,a),a};let U=class extends P{constructor(){super(...arguments),this.returnTo=null}open(t=null){this.dialog.open||(this.returnTo=t,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return h`<dialog
      aria-labelledby="title"
      @click=${this.handleClick}
      @close=${()=>this.returnTo?.focus({preventScroll:!0})}
    >
      <div class="content">
        <button
          type="button"
          class="close"
          aria-label=${r("Close")}
          @click=${this.close}
        >
          ${m(Y)}
        </button>
        <h2 id="title">${r("Keyboard shortcuts")}</h2>
        <dl>
          ${At.map(({key:t,label:e})=>h`<div>
                <dt>${e()}</dt>
                <dd><kbd>${t()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(t){t.target===this.dialog&&this.close()}static get styles(){return[L,b`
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
      `]}};rt([g("dialog")],U.prototype,"dialog",2);U=rt([S("ia-av-player-shortcuts"),_()],U);const W=(t,e)=>Math.min(Math.max(t,0),e),q=t=>JSON.stringify(t.sources.map(e=>e.url)),G=(t,e)=>!!e&&t.id===e.id&&q(t)===q(e);class Zt{constructor(e,i){this.unmuteVolume=kt,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=e,this.options=i,e.volume=J,this.lastVolume=this.volumeKey,this.listen()}listen(){const e={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>this.changed(),progress:()=>this.changed(),timeupdate:()=>this.timeChanged(),seeked:()=>this.timeChanged(),volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()};for(const[i,s]of Object.entries(e))this.media.addEventListener(i,s)}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:e}=this.media;return this.index<0?0:Number.isFinite(e)&&e>0?e:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:e}=this.media,i=this.currentTime;for(let s=0;s<e.length;s+=1)if(e.start(s)<=i&&i<=e.end(s))return e.end(s);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(e){Number.isFinite(e)&&(this.media.volume=W(e,1),this.changed())}get muted(){return this.media.muted}set muted(e){this.media.muted=e,this.changed()}get playbackRate(){return this._rate}set playbackRate(e){e>0&&(this._rate=e,this.applyRate(),this.changed())}get initialTrackId(){return this._initialTrackId}set initialTrackId(e){this._initialTrackId=e,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(e){this._startTime=e>0?e:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const e=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(e,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(e){const i=this._tracks,s=this.currentTrack;if(this._tracks=e,!(e.length===i.length&&e.every((o,n)=>G(o,i[n])))){const o=e.findIndex(n=>n.id===s?.id);s&&o>=0&&G(s,e[o])?this.index=o:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(e){if(this.index<0||!Number.isFinite(e))return;const i=W(e,this.duration||Number.MAX_SAFE_INTEGER);this.commands+=1,this.finished=!1,this.startSpent=!0,this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=i:(this.pendingSeek=null,this.media.currentTime=i),this.timeChanged()}seekBy(e){this.seekTo(this.currentTime+e)}select(e,i=!0){if(this._tracks[e]){if(this.startSpent=!0,this.commands+=1,e===this.index){i&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=i,i||this.media.pause(),this.load(e,"user"),i&&this.startPlayback(),this.changed()}}next(){this.select(this.index+1)}previous(){if(this.index>0){this.select(this.index-1);return}this.seekTo(0),this.play()}firstPlayable(e){return(this.currentTrack?.sources??[]).findIndex((s,a)=>a>=e&&this.media.canPlayType(s.mimetype)!=="")}load(e,i){this.index=e,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.pendingSeek=i==="initial"&&!this.startSpent&&this._startTime||null,this.sourceIndex=this.firstPlayable(0),this.sourceIndex>=0?this.setSource():this.clearSource();const s=this._tracks[e];this.options.emit("trackchange",{track:s,index:e,reason:i})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){const e=this.pendingSeek;this.failed=!1,this.rolling=!1,this.sourceIndex=this.firstPlayable(0),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=e}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(e=>{e?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const e=this.currentTrack;e&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:e}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.changed())}handlePlaying(){this.rolling=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.changed();const e=this.currentTrack;this.announcedStart||!e||(this.announcedStart=!0,this.options.emit("trackstarted",{track:e,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const e=this.currentTrack;if(!e||!this.wantsToPlay)return;const i=this.index,{commands:s}=this;if(this.options.emit("trackended",{track:e,index:i}),s!==this.commands||this.currentTrack?.id!==e.id){this.settleAfterEnd();return}const a=this._tracks[i+1];if(a&&a.autoplay!==!1){this.load(i+1,"auto"),this.startPlayback(),this.changed();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),a||this.options.emit("playlistended",void 0)}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const e=this.currentTime,i=this.firstPlayable(this.sourceIndex+1);if(i<0){this.pendingSeek=e||null,this.fail();return}this.sourceIndex=i,this.rolling=!1,this.setSource(),this.pendingSeek=e||null,this.wantsToPlay&&this.startPlayback(),this.changed()}handleMetadata(){this.pendingSeek!==null&&(this.media.currentTime=this.pendingSeek,this.pendingSeek=null),this.changed()}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:e,muted:i}=this.media;this.options.emit("volumechange",{volume:e,muted:i})}handleRateChange(){const{playbackRate:e}=this.media;e===this.lastRate||!(e>0)||(this.lastRate=e,this._rate=e,this.changed(),this.options.emit("ratechange",{playbackRate:e}))}timeChanged(){this.changed();const{currentTime:e,duration:i}=this;this.options.emit("timeupdate",{currentTime:e,duration:i})}changed(){this.options.onChange();const e=this.status;e!==this.lastStatus&&(this.lastStatus=e,this.options.emit("statuschange",{status:e}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(e){this.applyVolume(e,e>(this.muted?0:this.volume))}stepVolume(e){this.applyVolume(this.volume+e,e>0)}applyVolume(e,i){this.volume=Math.round(e*100)/100,i&&(this.muted=!1)}}let N=null;function y(t,e){try{navigator.mediaSession.setActionHandler(t,e)}catch{}}const Qt=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class te{constructor(e){this.id=Symbol("av-media-session"),this.handlers=e}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return N===this.id}claim(e){this.available&&(N=this.id,this.update(e),navigator.mediaSession.playbackState="playing")}update(e){if(!this.isOwner)return;const{title:i,artist:s,album:a,artworkUrl:o,multiTrack:n}=e;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:i,artist:s??"",album:a??"",artwork:o?[{src:o}]:[]})),this.setHandlers(n,e.seekSeconds)}setHandlers(e,i){const{play:s,pause:a,seekTo:o,seekBy:n,previous:ot,next:nt}=this.handlers;y("play",()=>s()),y("pause",()=>a()),y("seekto",j=>{j.seekTime!==void 0&&o(j.seekTime)}),y("previoustrack",e?()=>ot():null),y("nexttrack",e?()=>nt():null),y("seekbackward",e?null:()=>n(-i)),y("seekforward",e?null:()=>n(i))}setPlaying(e){this.isOwner&&(navigator.mediaSession.playbackState=e?"playing":"paused")}setPosition(e,i,s){this.isOwner&&[e,i,s].every(Number.isFinite)&&(!(e>0)||!(s>0)||navigator.mediaSession.setPositionState?.({duration:e,position:Math.min(Math.max(i,0),e),playbackRate:s}))}release(){if(this.isOwner&&(N=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const e of Qt)y(e,null)}}}function ee(t,e){const i=new URL(t),s=i.search.slice(1).split("&").filter(a=>a&&a.split("=")[0]!=="start");return e!==void 0&&Number.isFinite(e)&&s.push(`start=${Math.max(0,Math.floor(e))}`),i.search=s.join("&"),i.href}var ie=Object.defineProperty,se=Object.getOwnPropertyDescriptor,u=(t,e,i,s)=>{for(var a=s>1?void 0:s?se(e,i):e,o=t.length-1,n;o>=0;o--)(n=t[o])&&(a=(s?n(e,i,a):n(a))||a);return s&&a&&ie(e,i,a),a};let c=class extends P{constructor(){super(),this.autoplay=!1,this.backSeconds=D,this.seekStep=Z,this.volumeStep=Q,this.playbackRates=V,this.announcement="",this.autoplayTried=!1,this.media=Object.assign(document.createElement("audio"),{preload:"none"}),this.controller=new Zt(this.media,{emit:(t,e)=>this.handleControllerEvent(t,e),onChange:()=>this.requestUpdate()}),this.mediaSession=new te({play:()=>this.play(),pause:()=>this.pause(),seekTo:t=>this.seekTo(t),seekBy:t=>this.seekBy(t),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:t=>this.seekBy(t),seekTo:t=>this.seekTo(t),scrubTo:t=>{this.seekTo(t),this.play()},seekToPercent:t=>{this.duration&&this.seekTo(this.duration*t/100)},setVolume:t=>this.controller.adjustVolume(t),changeVolume:t=>this.controller.stepVolume(t),setRate:t=>{this.playbackRate=t}},this.media.addEventListener("playing",()=>this.mediaSession.claim(this.sessionInfo));for(const t of["playing","durationchange","seeked","ratechange"])this.media.addEventListener(t,()=>this.updatePosition())}get tracks(){return this.controller.tracks}set tracks(t){this.controller.setTracks(t??[]),this.mediaSession.update(this.sessionInfo)}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(t){this.controller.initialTrackId=t}get startTime(){return this.controller.startTime}set startTime(t){this.controller.startTime=t}get volume(){return this.controller.volume}set volume(t){this.controller.volume=t}get muted(){return this.controller.muted}set muted(t){this.controller.muted=t}get playbackRate(){return this.controller.playbackRate}set playbackRate(t){this.controller.playbackRate=t}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(t){this.controller.unmuteVolume=t}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:t=!1}={}){const e=new URL(this.shareUrl||location.href,location.href);return ee(e.href,t?this.currentTime:void 0)}play(){this.announcement="",this.controller.play()}pause(){this.controller.pause()}togglePlay(){this.announcement="",this.controller.togglePlay()}seekTo(t){this.controller.seekTo(t)}seekBy(t){this.controller.seekBy(t)}selectTrack(t,{play:e=!0}={}){this.announcement="",this.controller.select(this.tracks.findIndex(i=>i.id===t),e)}next(){this.announcement="",this.controller.next()}previous(){this.announcement="",this.controller.previous()}render(){const t=this.controller.state;return h`
      ${this.media}
      <section role="region" aria-label=${this.label??r("Audio player")}>
        <ia-av-player-audio-controls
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
        ></ia-av-player-audio-controls>
        <ia-av-player-playlist
          part="playlist"
          .tracks=${this.tracks}
          .currentIndex=${t.trackIndex}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      <ia-av-player-context-menu
        part="context-menu"
        .urlFor=${e=>this.getShareUrl({atCurrentTime:e})}
        @linkcopied=${this.handleLinkCopied}
        @copyfailed=${this.handleCopyFailed}
        @shortcutsrequest=${this.handleShortcutsRequest}
      ></ia-av-player-context-menu>
      <ia-av-player-shortcuts></ia-av-player-shortcuts>
      <div class="sr-only" role="status">${this.announcement}</div>
    `}updated(t){(t.has("albumTitle")||t.has("artworkUrl"))&&this.mediaSession.update(this.sessionInfo),this.tryAutoplay()}tryAutoplay(){!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.pause(),this.mediaSession.release()}handleAction(t){this.announcement="";const e=t.detail;this.actions[e.type]("value"in e?e.value:0)}handlePlayToggle(t){t.preventDefault(),this.togglePlay()}handleTrackSelect(t){this.announcement="",this.controller.select(t.detail.index)}handleContextMenu(t){this.announcement="",this.contextMenu?.handleContextMenu(t)}handlePageChange(t){this.emit("playlistpagechange",t.detail)}handleLinkCopied(t){this.announcement=r("Link copied"),this.emit("linkcopied",t.detail)}handleCopyFailed(){this.announcement=r("Couldn't copy the link.")}handleShortcutsRequest(t){this.shortcuts?.open(t.detail.returnTo)}emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}get sessionInfo(){const t=this.currentTrack;return{title:t?.title??"",artist:t?.artist,album:this.albumTitle,artworkUrl:this.artworkUrl,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.playbackRate)}handleControllerEvent(t,e){this.announce(t,e),t==="trackchange"&&this.mediaSession.update(this.sessionInfo),t==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(t,e)}announce(t,e){if(t==="playbackerror"){this.announcement=r("This track can't be played.");return}if(t!=="trackchange")return;const{reason:i,track:s}=e;i==="auto"&&(this.announcement=r(C`Now playing: ${s.title}`))}static get styles(){return b`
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

        display: block;
        position: relative;
        container-type: inline-size;
        font-family: Arial, sans-serif;
      }

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `}};u([l({type:Boolean})],c.prototype,"autoplay",2);u([l({type:String,attribute:"album-title"})],c.prototype,"albumTitle",2);u([l({type:String,attribute:"artwork-url"})],c.prototype,"artworkUrl",2);u([l({type:String})],c.prototype,"label",2);u([l({type:String,attribute:"share-url"})],c.prototype,"shareUrl",2);u([l({type:Number,attribute:"back-seconds"})],c.prototype,"backSeconds",2);u([l({type:Number,attribute:"seek-step"})],c.prototype,"seekStep",2);u([l({type:Number,attribute:"volume-step"})],c.prototype,"volumeStep",2);u([l({attribute:!1})],c.prototype,"playbackRates",2);u([v()],c.prototype,"announcement",2);u([g("ia-av-player-context-menu")],c.prototype,"contextMenu",2);u([g("ia-av-player-shortcuts")],c.prototype,"shortcuts",2);u([l({attribute:!1})],c.prototype,"tracks",1);u([l({type:String,attribute:"initial-track-id"})],c.prototype,"initialTrackId",1);u([l({type:Number,attribute:"start-time"})],c.prototype,"startTime",1);u([l({type:Number})],c.prototype,"volume",1);u([l({type:Boolean})],c.prototype,"muted",1);u([l({type:Number,attribute:"playback-rate"})],c.prototype,"playbackRate",1);u([l({type:Number,attribute:"unmute-volume"})],c.prototype,"unmuteVolume",1);c=u([S("ia-av-player"),_()],c);export{c as IAAvPlayer};
