import{n as r,e as v,d as P,i as E,m as c,b as l,c as b,u as O,r as T,A as g,v as x,s as $,x as Z}from"./index-CtRvS8-Q.js";import{l as B}from"./localized-decorator-B5Hd4E4w.js";import{_ as Q,a as tt,b as et,c as it,d as st,e as at,f as rt,g as nt,h as ot,i as lt,j as ut}from"./playback-speed-DS95fuKY.js";import{f as k}from"./format-duration-ad6iqQX0.js";import{i as m,a as K}from"./ia-status-indicator-Cn-H41qS.js";import"./ia-scrubber-bar-B6H3pq5v.js";import"./ia-waveform-progress-NSLHJO16.js";import{r as ct}from"./query-all-nf3D6J_W.js";import"./mediatype-web-CfwuNwsz.js";import"./scrubber-previous-section-BdBg5bTf.js";const F=.9,ht=.5,A=10,j=5,z=.1,R=[.25,.5,.75,1,1.25,1.5,1.75,2,3],pt=200,dt=545,mt=490,ft=725,gt=8;var yt=Object.defineProperty,vt=Object.getOwnPropertyDescriptor,S=(t,e,i,s)=>{for(var a=s>1?void 0:s?vt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(a=(s?o(e,i,a):o(a))||a);return s&&a&&yt(e,i,a),a};let y=class extends E{constructor(){super(...arguments),this.rates=R,this.rate=1}render(){return l`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class="top">
          <span class="section">${m(Q)}</span>
          <button
            type="button"
            class="close"
            aria-label=${c("Close")}
            @click=${this.requestClose}
          >
            ${m(tt)}
          </button>
        </div>
        <div class="options" role="menu" aria-label=${c("Playback speed")}>
          ${this.rates.map(t=>this.optionTemplate(t))}
        </div>
      </div>
    `}optionTemplate(t){const e=t===this.rate,i=this.rates.includes(this.rate)?this.rate:this.rates[0];return l`<button
      type="button"
      role="menuitemradio"
      aria-checked=${e?"true":"false"}
      tabindex=${t===i?"0":"-1"}
      @click=${()=>this.select(t)}
    >
      ${t}x
    </button>`}firstUpdated(){this.focusCurrent()}focusCurrent(){(this.checked??this.items[0])?.focus({preventScroll:!0})}select(t){this.dispatchEvent(new CustomEvent("rateselect",{detail:{rate:t}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),this.requestClose();return}const e=[...this.items],i=e.indexOf(t.composedPath()[0]);if(i<0)return;const s={ArrowUp:(i-1+e.length)%e.length,ArrowDown:(i+1)%e.length,Home:0,End:e.length-1};(t.key.startsWith("Arrow")||t.key in s)&&(t.preventDefault(),t.stopPropagation(),e[s[t.key]??i].focus())}static get styles(){return[K,b`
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
      `]}};S([r({attribute:!1})],y.prototype,"rates",2);S([r({type:Number})],y.prototype,"rate",2);S([v('[aria-checked="true"]')],y.prototype,"checked",2);S([ct('[role="menuitemradio"]')],y.prototype,"items",2);y=S([P("ia-av-player-menu"),B()],y);function bt(t){return t==="ArrowLeft"||t==="ArrowDown"?-1:t==="ArrowRight"||t==="ArrowUp"?1:0}function xt(t,e,i){const s=bt(t);return s?t==="ArrowUp"||t==="ArrowDown"||e==="volume"?{type:"changeVolume",value:s*i.volume}:{type:"seekBy",value:s*i.seek}:null}function kt(t,e,i){return t===" "||t==="Enter"?e==="button"?null:{type:"togglePlay"}:t==="m"||t==="M"?{type:"toggleMute"}:/^[0-9]$/.test(t)?{type:"seekToPercent",value:Number(t)*10}:xt(t,e,i)}const M="data-pointer-focus",H=t=>t.getRootNode().activeElement===t;function W(t){const e=t.currentTarget;H(e)||(e.removeAttribute(M),e.removeEventListener("blur",W))}function G(t){!t||!H(t)||(t.setAttribute(M,""),t.addEventListener("blur",W))}function q(t){if(!t.detail)return;const e=t.composedPath().find(i=>i instanceof HTMLButtonElement);G(e)}const V=t=>t instanceof Element&&t.hasAttribute(M);function X(t){t.key===" "&&t.composedPath()[0].addEventListener("keyup",e=>e.preventDefault(),{once:!0})}var wt=Object.defineProperty,Tt=Object.getOwnPropertyDescriptor,p=(t,e,i,s)=>{for(var a=s>1?void 0:s?Tt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(a=(s?o(e,i,a):o(a))||a);return s&&a&&wt(e,i,a),a};function St(){const t=document.createElement("audio");return t.volume=.5,t.volume===.5}const _t={status:"idle",wantsToPlay:!1,trackIndex:-1,currentTime:0,duration:0,volume:F,muted:!1,playbackRate:1};function $t(t){return t instanceof HTMLButtonElement?V(t)?"pill":"button":t instanceof HTMLInputElement&&t.type==="range"?t.classList.contains("volume-range")?"volume":"seek":"pill"}const Pt=b`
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
`,Et=b`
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
    --ia-theme-scrubber-focus-outline: 2px solid
      var(--av-player-focus-color--, #5b9dff);
  }
`,Ct=b`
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

  @container (max-width: ${O(dt-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${O(mt-.02)}px) {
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
`,_={clock:!0};let u=class extends E{constructor(){super(...arguments),this.state=_t,this.trackCount=0,this.canGoNext=!1,this.backSeconds=A,this.seekStep=j,this.volumeStep=z,this.playbackRates=R,this.volumeAdjustable=St(),this.volumeOpen=!1,this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:t=>this.menuByPointer=t.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:t=>this.handleKeyDown(t),capture:!0},this.outsidePress=t=>{const e=t.composedPath(),i=this.shadowRoot?.querySelector("ia-av-player-menu");i&&e.includes(i)||this.settingsButton&&e.includes(this.settingsButton)||(this.menuOpen=!1)}}send(t){this.dispatchEvent(new CustomEvent("avaction",{detail:t}))}render(){const t=this.state.status==="error";return l`
      <div
        class=${x({pill:!0,failed:t})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${q}
      >
        ${t?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:g}
    `}get errorTemplate(){return l`<div class="error">
      <span>${c("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${c("Try again")}
      </button>
    </div>`}get transportTemplate(){const t=this.trackCount>1;return l`<div
      class=${x({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${t?this.trackButtonsTemplate:g}
        <button
          type="button"
          class="settings"
          aria-label=${c("Playback settings")}
          aria-haspopup="menu"
          aria-expanded=${this.menuOpen?"true":"false"}
          @click=${this.toggleMenu}
        >
          ${m(et)}
        </button>
      </div>
      ${this.timeTemplate}
    </div>`}get playTemplate(){const{wantsToPlay:t,status:e}=this.state,i=e==="loading"?l`<span class="spinner" aria-hidden="true">
            <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
          </span>`:m(t?it:st);return l`<button
      type="button"
      class=${x({play:!0,pausable:t})}
      aria-label=${t?c("Pause"):c("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${i}
    </button>`}get backTemplate(){const t=this.backSeconds;return l`<button
      type="button"
      class="back"
      aria-label=${c($`Back ${t} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-t})}
    >
      ${t===A?m(at):l`${m(rt)}<span class="seconds">${t}</span>`}
    </button>`}get volumeTemplate(){const{volume:t,muted:e}=this.state,i=e||t===0,s=e?0:t;return l`<div
      class="volume"
      @pointerenter=${this.handlePointerEnter}
      @pointerleave=${this.closeVolume}
      @focusin=${this.handleVolumeFocus}
      @focusout=${this.handleVolumeBlur}
    >
      <button
        type="button"
        class="mute"
        aria-label=${i?c("Unmute"):c("Mute")}
        @click=${()=>this.send({type:"toggleMute"})}
      >
        ${m(i?nt:ot)}
      </button>
      ${this.volumeAdjustable?l`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${c("Volume")}
              aria-valuetext=${c($`${Math.round(s*100)} percent`)}
              .value=${String(s)}
              @input=${this.handleVolumeInput}
            />
          </div>`:g}
    </div>`}get trackButtonsTemplate(){return l`<button
        type="button"
        class="previous"
        aria-label=${c("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${m(lt)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${c("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${m(ut)}
      </button>`}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return l`<div class="time">
      <span class="elapsed">${k(this.shownTime,_)}</span>
      <span class="total">/ ${k(this.state.duration,_)}</span>
    </div>`}get waveTemplate(){const{duration:t}=this.state,e=this.shownTime,i=this.waveformUrl,s=c($`${k(e,_)} of ${k(t,_)}`);return l`<div class="wave">
      ${i&&i!==this.failedWaveformUrl?l`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${i}
            .percentComplete=${t?e/t*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=i}
          ></ia-waveform-progress>`:g}
      <ia-scrubber-bar
        .min=${0}
        .max=${t||1}
        .step=${.1}
        .value=${e}
        .valueText=${s}
        @valuechange=${this.handleScrub}
        @userInteractionStarted=${this.handleScrubStart}
        @userInteractionEnded=${this.handleScrubEnd}
      ></ia-scrubber-bar>
    </div>`}get menuTemplate(){return l`<ia-av-player-menu
      part="menu"
      class=${x({single:this.trackCount<=1})}
      .rates=${this.playbackRates}
      .rate=${this.state.playbackRate}
      @rateselect=${t=>{this.send({type:"setRate",value:t.detail.rate}),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}toggleMenu(){this.menuOpen?this.closeMenu():(this.menuByPointer=!1,this.menuOpen=!0)}closeMenu(){this.menuOpen=!1,this.settingsButton?.focus(),this.menuByPointer&&G(this.settingsButton)}handleMenuBlur(t){const e=t.relatedTarget;!e||e===this.settingsButton||e===this.pill||t.currentTarget.shadowRoot?.contains(e)||(this.menuOpen=!1)}handlePointerEnter(t){t.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(t){const e=t.target;this.volumeAdjustable&&e.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(t){t.currentTarget.contains(t.relatedTarget)||this.closeVolume()}handleVolumeInput(t){const e=Number(t.target.value);this.send({type:"setVolume",value:e})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(t){const{value:e}=t.detail;!this.state.duration||e===this.committedScrub||(this.scrubValue=e,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),pt)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const t=this.scrubValue;t!==null&&(this.committedScrub=t,this.send({type:"scrubTo",value:t}),this.scrubValue=null)}handleKeyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"&&this.menuOpen){t.preventDefault(),t.stopPropagation(),this.closeMenu();return}const e=kt(t.key,$t(t.composedPath()[0]),{seek:this.seekStep,volume:this.volumeStep});e&&(t.preventDefault(),t.stopPropagation(),V(t.composedPath()[0])&&X(t),this.send(e))}willUpdate(t){if(t.has("state")){const e=t.get("state");e&&e.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const i=e?.status==="error";e&&i!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(t){t.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus())}watchOutsidePresses(t){document[t?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}static get styles(){return[K,Pt,Et,Ct]}};p([r({attribute:!1})],u.prototype,"state",2);p([r({type:Number})],u.prototype,"trackCount",2);p([r({type:Boolean})],u.prototype,"canGoNext",2);p([r({type:String})],u.prototype,"waveformUrl",2);p([r({type:Number})],u.prototype,"backSeconds",2);p([r({type:Number})],u.prototype,"seekStep",2);p([r({type:Number})],u.prototype,"volumeStep",2);p([r({attribute:!1})],u.prototype,"playbackRates",2);p([r({type:Boolean})],u.prototype,"volumeAdjustable",2);p([T()],u.prototype,"volumeOpen",2);p([T()],u.prototype,"menuOpen",2);p([T()],u.prototype,"scrubValue",2);p([T()],u.prototype,"failedWaveformUrl",2);p([v(".settings")],u.prototype,"settingsButton",2);p([v(".pill")],u.prototype,"pill",2);p([v(".play")],u.prototype,"playButton",2);p([v(".retry")],u.prototype,"retryButton",2);u=p([P("ia-av-player-audio-controls"),B()],u);var It=Object.defineProperty,Ot=Object.getOwnPropertyDescriptor,C=(t,e,i,s)=>{for(var a=s>1?void 0:s?Ot(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(a=(s?o(e,i,a):o(a))||a);return s&&a&&It(e,i,a),a};const At={clock:!0};let w=class extends E{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1}render(){const t=this.columns;return l`
      <ol class=${x({columns:t===2})}>
        ${Z(this.tracks,e=>e.id,(e,i)=>this.rowTemplate(e,i))}
      </ol>
    `}get columns(){return this.tracks.length>gt?2:1}rowTemplate(t,e){const i=e===this.currentIndex;return l`
      <li>
        <button
          type="button"
          aria-current=${i?"true":g}
          @click=${s=>{q(s),this.select(e)}}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${e+1}</span>
          <span class="title">
            ${t.title}
            ${t.artist?l`<span class="artist">${t.artist}</span>`:g}
          </span>
          <span class="length">
            ${t.duration?k(t.duration,At):""}
          </span>
        </button>
      </li>
    `}select(t){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:t}}))}handleRowKey(t){if(t.ctrlKey||t.metaKey||t.altKey||t.key!==" "&&t.key!=="Enter"||!V(t.currentTarget??void 0))return;const e=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(e)||(t.preventDefault(),t.stopPropagation(),X(t))}updated(t){const e=Math.ceil(this.tracks.length/this.columns);this.list?.style.setProperty("--rows--",String(e)),t.has("currentIndex")&&this.revealCurrent()}revealCurrent(){const t=this.list,e=t?.querySelector("[aria-current]");if(!t||!e)return;const i=t.getBoundingClientRect(),s=e.getBoundingClientRect();s.top<i.top?t.scrollTop-=i.top-s.top:s.bottom>i.bottom&&(t.scrollTop+=s.bottom-i.bottom)}static get styles(){return b`
      :host {
        display: block;
        margin: 10px 25px 0;
        color: var(--av-player-text-color--, #fff);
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

      button {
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

      @container (min-width: ${O(ft)}px) {
        ol {
          display: grid;
          grid-template-columns: 100%;
          align-content: start;
          height: 350px;
          max-height: none;
        }

        ol.columns {
          grid-template-columns: 50% 50%;
          grid-template-rows: repeat(var(--rows--), max-content);
          grid-auto-flow: column;
        }

        li {
          width: 49%;
          margin: 0 0.5%;
        }

        ol.columns li {
          width: 98%;
          margin: 0 1%;
        }
      }
    `}};C([r({attribute:!1})],w.prototype,"tracks",2);C([r({type:Number})],w.prototype,"currentIndex",2);C([v("ol")],w.prototype,"list",2);w=C([P("ia-av-player-playlist")],w);const L=(t,e)=>Math.min(Math.max(t,0),e),D=t=>JSON.stringify(t.sources.map(e=>e.url)),U=(t,e)=>!!e&&t.id===e.id&&D(t)===D(e);class Bt{constructor(e,i){this.unmuteVolume=ht,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=e,this.options=i,e.volume=F,this.lastVolume=this.volumeKey,this.listen()}listen(){const e={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>this.changed(),timeupdate:()=>this.timeChanged(),seeked:()=>this.timeChanged(),volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()};for(const[i,s]of Object.entries(e))this.media.addEventListener(i,s)}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:e}=this.media;return this.index<0?0:Number.isFinite(e)&&e>0?e:this.currentTrack?.duration??0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(e){Number.isFinite(e)&&(this.media.volume=L(e,1),this.changed())}get muted(){return this.media.muted}set muted(e){this.media.muted=e,this.changed()}get playbackRate(){return this._rate}set playbackRate(e){e>0&&(this._rate=e,this.applyRate(),this.changed())}get initialTrackId(){return this._initialTrackId}set initialTrackId(e){this._initialTrackId=e,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(e){this._startTime=e>0?e:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const e=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(e,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,currentTime:this.currentTime,duration:this.duration,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(e){const i=this._tracks,s=this.currentTrack;if(this._tracks=e,!(e.length===i.length&&e.every((n,o)=>U(n,i[o])))){const n=e.findIndex(o=>o.id===s?.id);s&&n>=0&&U(s,e[n])?this.index=n:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(e){if(this.index<0||!Number.isFinite(e))return;const i=L(e,this.duration||Number.MAX_SAFE_INTEGER);this.commands+=1,this.finished=!1,this.startSpent=!0,this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=i:(this.pendingSeek=null,this.media.currentTime=i),this.timeChanged()}seekBy(e){this.seekTo(this.currentTime+e)}select(e,i=!0){if(this._tracks[e]){if(this.startSpent=!0,this.commands+=1,e===this.index){i&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=i,i||this.media.pause(),this.load(e,"user"),i&&this.startPlayback(),this.changed()}}next(){this.select(this.index+1)}previous(){if(this.index>0){this.select(this.index-1);return}this.seekTo(0),this.play()}firstPlayable(e){return(this.currentTrack?.sources??[]).findIndex((s,a)=>a>=e&&this.media.canPlayType(s.mimetype)!=="")}load(e,i){this.index=e,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.pendingSeek=i==="initial"&&!this.startSpent&&this._startTime||null,this.sourceIndex=this.firstPlayable(0),this.sourceIndex>=0?this.setSource():this.clearSource();const s=this._tracks[e];this.options.emit("trackchange",{track:s,index:e,reason:i})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){const e=this.pendingSeek;this.failed=!1,this.rolling=!1,this.sourceIndex=this.firstPlayable(0),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=e}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(e=>{e?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const e=this.currentTrack;e&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:e}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.changed())}handlePlaying(){this.rolling=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.changed();const e=this.currentTrack;this.announcedStart||!e||(this.announcedStart=!0,this.options.emit("trackstarted",{track:e,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const e=this.currentTrack;if(!e||!this.wantsToPlay)return;const i=this.index,{commands:s}=this;if(this.options.emit("trackended",{track:e,index:i}),s!==this.commands||this.currentTrack?.id!==e.id){this.settleAfterEnd();return}const a=this._tracks[i+1];if(a&&a.autoplay!==!1){this.load(i+1,"auto"),this.startPlayback(),this.changed();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),a||this.options.emit("playlistended",void 0)}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const e=this.currentTime,i=this.firstPlayable(this.sourceIndex+1);if(i<0){this.pendingSeek=e||null,this.fail();return}this.sourceIndex=i,this.rolling=!1,this.setSource(),this.pendingSeek=e||null,this.wantsToPlay&&this.startPlayback(),this.changed()}handleMetadata(){this.pendingSeek!==null&&(this.media.currentTime=this.pendingSeek,this.pendingSeek=null),this.changed()}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:e,muted:i}=this.media;this.options.emit("volumechange",{volume:e,muted:i})}handleRateChange(){const{playbackRate:e}=this.media;e===this.lastRate||!(e>0)||(this.lastRate=e,this._rate=e,this.changed(),this.options.emit("ratechange",{playbackRate:e}))}timeChanged(){this.changed();const{currentTime:e,duration:i}=this;this.options.emit("timeupdate",{currentTime:e,duration:i})}changed(){this.options.onChange();const e=this.status;e!==this.lastStatus&&(this.lastStatus=e,this.options.emit("statuschange",{status:e}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(e){this.applyVolume(e,e>(this.muted?0:this.volume))}stepVolume(e){this.applyVolume(this.volume+e,e>0)}applyVolume(e,i){this.volume=Math.round(e*100)/100,i&&(this.muted=!1)}}let I=null;function f(t,e){try{navigator.mediaSession.setActionHandler(t,e)}catch{}}const Rt=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class Mt{constructor(e){this.id=Symbol("av-media-session"),this.handlers=e}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return I===this.id}claim(e){this.available&&(I=this.id,this.update(e),navigator.mediaSession.playbackState="playing")}update(e){if(!this.isOwner)return;const{title:i,artist:s,album:a,artworkUrl:n,multiTrack:o}=e;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:i,artist:s??"",album:a??"",artwork:n?[{src:n}]:[]})),this.setHandlers(o,e.seekSeconds)}setHandlers(e,i){const{play:s,pause:a,seekTo:n,seekBy:o,previous:Y,next:J}=this.handlers;f("play",()=>s()),f("pause",()=>a()),f("seekto",N=>{N.seekTime!==void 0&&n(N.seekTime)}),f("previoustrack",e?()=>Y():null),f("nexttrack",e?()=>J():null),f("seekbackward",e?null:()=>o(-i)),f("seekforward",e?null:()=>o(i))}setPlaying(e){this.isOwner&&(navigator.mediaSession.playbackState=e?"playing":"paused")}setPosition(e,i,s){this.isOwner&&[e,i,s].every(Number.isFinite)&&(!(e>0)||!(s>0)||navigator.mediaSession.setPositionState?.({duration:e,position:Math.min(Math.max(i,0),e),playbackRate:s}))}release(){if(this.isOwner&&(I=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const e of Rt)f(e,null)}}}var Vt=Object.defineProperty,Nt=Object.getOwnPropertyDescriptor,d=(t,e,i,s)=>{for(var a=s>1?void 0:s?Nt(e,i):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(a=(s?o(e,i,a):o(a))||a);return s&&a&&Vt(e,i,a),a};let h=class extends E{constructor(){super(),this.autoplay=!1,this.backSeconds=A,this.seekStep=j,this.volumeStep=z,this.playbackRates=R,this.announcement="",this.autoplayTried=!1,this.media=Object.assign(document.createElement("audio"),{preload:"none"}),this.controller=new Bt(this.media,{emit:(t,e)=>this.handleControllerEvent(t,e),onChange:()=>this.requestUpdate()}),this.mediaSession=new Mt({play:()=>this.play(),pause:()=>this.pause(),seekTo:t=>this.seekTo(t),seekBy:t=>this.seekBy(t),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:t=>this.seekBy(t),seekTo:t=>this.seekTo(t),scrubTo:t=>{this.seekTo(t),this.play()},seekToPercent:t=>{this.duration&&this.seekTo(this.duration*t/100)},setVolume:t=>this.controller.adjustVolume(t),changeVolume:t=>this.controller.stepVolume(t),setRate:t=>{this.playbackRate=t}},this.media.addEventListener("playing",()=>this.mediaSession.claim(this.sessionInfo));for(const t of["playing","durationchange","seeked","ratechange"])this.media.addEventListener(t,()=>this.updatePosition())}get tracks(){return this.controller.tracks}set tracks(t){this.controller.setTracks(t??[]),this.mediaSession.update(this.sessionInfo)}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(t){this.controller.initialTrackId=t}get startTime(){return this.controller.startTime}set startTime(t){this.controller.startTime=t}get volume(){return this.controller.volume}set volume(t){this.controller.volume=t}get muted(){return this.controller.muted}set muted(t){this.controller.muted=t}get playbackRate(){return this.controller.playbackRate}set playbackRate(t){this.controller.playbackRate=t}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(t){this.controller.unmuteVolume=t}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}play(){this.announcement="",this.controller.play()}pause(){this.controller.pause()}togglePlay(){this.announcement="",this.controller.togglePlay()}seekTo(t){this.controller.seekTo(t)}seekBy(t){this.controller.seekBy(t)}selectTrack(t,{play:e=!0}={}){this.announcement="",this.controller.select(this.tracks.findIndex(i=>i.id===t),e)}next(){this.announcement="",this.controller.next()}previous(){this.announcement="",this.controller.previous()}render(){const t=this.controller.state;return l`
      ${this.media}
      <section role="region" aria-label=${this.label??c("Audio player")}>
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
        ></ia-av-player-audio-controls>
        <ia-av-player-playlist
          part="playlist"
          .tracks=${this.tracks}
          .currentIndex=${t.trackIndex}
          @trackselect=${this.handleTrackSelect}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      <div class="sr-only" role="status">${this.announcement}</div>
    `}updated(t){(t.has("albumTitle")||t.has("artworkUrl"))&&this.mediaSession.update(this.sessionInfo),this.tryAutoplay()}tryAutoplay(){!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}disconnectedCallback(){super.disconnectedCallback(),this.pause(),this.mediaSession.release()}handleAction(t){this.announcement="";const e=t.detail;this.actions[e.type]("value"in e?e.value:0)}handlePlayToggle(t){t.preventDefault(),this.togglePlay()}handleTrackSelect(t){this.announcement="",this.controller.select(t.detail.index)}get sessionInfo(){const t=this.currentTrack;return{title:t?.title??"",artist:t?.artist,album:this.albumTitle,artworkUrl:this.artworkUrl,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.playbackRate)}handleControllerEvent(t,e){this.announce(t,e),t==="trackchange"&&this.mediaSession.update(this.sessionInfo),t==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.dispatchEvent(new CustomEvent(t,{detail:e}))}announce(t,e){if(t==="playbackerror"){this.announcement=c("This track can't be played.");return}if(t!=="trackchange")return;const{reason:i,track:s}=e;i==="auto"&&(this.announcement=c($`Now playing: ${s.title}`))}static get styles(){return b`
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
    `}};d([r({type:Boolean})],h.prototype,"autoplay",2);d([r({type:String,attribute:"album-title"})],h.prototype,"albumTitle",2);d([r({type:String,attribute:"artwork-url"})],h.prototype,"artworkUrl",2);d([r({type:String})],h.prototype,"label",2);d([r({type:Number,attribute:"back-seconds"})],h.prototype,"backSeconds",2);d([r({type:Number,attribute:"seek-step"})],h.prototype,"seekStep",2);d([r({type:Number,attribute:"volume-step"})],h.prototype,"volumeStep",2);d([r({attribute:!1})],h.prototype,"playbackRates",2);d([T()],h.prototype,"announcement",2);d([r({attribute:!1})],h.prototype,"tracks",1);d([r({type:String,attribute:"initial-track-id"})],h.prototype,"initialTrackId",1);d([r({type:Number,attribute:"start-time"})],h.prototype,"startTime",1);d([r({type:Number})],h.prototype,"volume",1);d([r({type:Boolean})],h.prototype,"muted",1);d([r({type:Number,attribute:"playback-rate"})],h.prototype,"playbackRate",1);d([r({type:Number,attribute:"unmute-volume"})],h.prototype,"unmuteVolume",1);h=d([P("ia-av-player"),B()],h);export{h as IAAvPlayer};
