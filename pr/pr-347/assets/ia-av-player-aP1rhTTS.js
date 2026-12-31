import{r as x,n as l,e as S,d as P,i as M,v as k,b as h,m as n,A as c,c as g,u as b,s as T,x as le}from"./index-CVGH-sbD.js";import{l as L}from"./localized-decorator-DO1E3QcD.js";import{i as m,a as H}from"./ia-status-indicator-CPZ04efA.js";import"./ia-waveform-progress-BIUuhFEl.js";import{_ as Lt,a as he,b as It,c as ce,d as pe,e as ue,f as de,g as fe,h as me,i as ge,j as ut,k as be,l as dt,m as ft,n as ye,o as ve,p as mt,q as xe,r as we,s as Te,t as ke,u as Se,v as $e,w as gt,x as _e,y as Pe,z as Ee,A as Ae}from"./thumbnails-QFDBLpd6.js";import{a as N}from"./ia-transcript-view-D4L6eCqT.js";import"./ia-scrubber-bar-CNoAZwpa.js";import{r as Nt}from"./query-all-CIxDCI_k.js";import{i as Ce}from"./keyed-BZ9lpnxY.js";import{_ as Oe}from"./caret-open-rCZzfWGL.js";import{TranscriptConfig as Re,TranscriptEntryConfig as Me}from"./models-AFUViGUm.js";import{d as Le}from"./download-url-CwtO5fl3.js";var Ie=Object.defineProperty,Ne=Object.getOwnPropertyDescriptor,F=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ne(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Ie(t,i,r),r};let C=class extends M{constructor(){super(...arguments),this.sections=[]}get section(){return this.sections.find(e=>e.id===this.active)??this.sections[0]}willUpdate(e){e.has("openSection")&&(this.active=this.openSection)}render(){const{section:e}=this,t=this.sections.length>1;return h`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${k({top:!0,tabbed:t})}>
          ${t?this.tabsTemplate:h`<span class="section">${e?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${n("Close")}
            @click=${this.requestClose}
          >
            ${m(Lt)}
          </button>
        </div>
        ${e&&t?h`<div
              role="tabpanel"
              id="panel"
              aria-labelledby="tab-${e.id}"
            >
              ${this.optionsTemplate(e)}
            </div>`:e&&this.optionsTemplate(e)}
      </div>
    `}get tabsTemplate(){const e=this.section?.id;return h`<div
      class="tabs"
      role="tablist"
      aria-label=${n("Playback settings")}
    >
      ${this.sections.map(({id:t,label:i,icon:s})=>h`<button
            type="button"
            role="tab"
            id="tab-${t}"
            aria-label=${i}
            aria-selected=${t===e?"true":"false"}
            aria-controls="panel"
            tabindex=${t===e?"0":"-1"}
            @click=${()=>this.openTab(t)}
          >
            ${m(s)}
          </button>`)}
    </div>`}optionsTemplate(e){const{options:t,selected:i,actions:s}=e,r=t.some(o=>o.value===i)?i:t[0]?.value;return h`<div
      class="options"
      role="menu"
      tabindex="-1"
      aria-label=${e.label}
    >
      ${t.map(({value:o,label:a})=>h`<button
            type="button"
            role=${s?"menuitem":"menuitemradio"}
            aria-checked=${s?c:String(o===i)}
            tabindex=${o===r?"0":"-1"}
            @click=${()=>this.select(e.id,o)}
          >
            ${a}
          </button>`)}
    </div>`}firstUpdated(){this.focusCurrent()}focusCurrent(){const e=this.checked??this.items[0];if(!e)return;e.focus({preventScroll:!0});const t=e.parentElement,i=e.getBoundingClientRect(),s=t.getBoundingClientRect();t.scrollTop+=Math.max(i.bottom-s.bottom,0)+Math.min(i.top-s.top,0)}async openTab(e){this.active=e,await this.updateComplete,this.activeTab?.focus({preventScroll:!0})}select(e,t){this.dispatchEvent(new CustomEvent("optionselect",{detail:{section:e,value:t}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.requestClose();return}const t=e.composedPath()[0];t.getAttribute("role")==="tab"?this.handleTabKey(e):this.handleItemKey(e,t)}handleTabKey(e){const t=this.sections.map(r=>r.id),i=t.indexOf(this.section?.id??""),s={ArrowLeft:(i-1+t.length)%t.length,ArrowRight:(i+1)%t.length,Home:0,End:t.length-1};!e.key.startsWith("Arrow")&&!(e.key in s)||(e.preventDefault(),e.stopPropagation(),e.key==="ArrowDown"?this.focusCurrent():e.key in s&&this.openTab(t[s[e.key]]))}handleItemKey(e,t){const i=[...this.items],s=i.indexOf(t);if(s<0)return;const r={ArrowUp:(s-1+i.length)%i.length,ArrowDown:(s+1)%i.length,Home:0,End:i.length-1};(e.key.startsWith("Arrow")||e.key in r)&&(e.preventDefault(),e.stopPropagation(),i[r[e.key]??s].focus())}static get styles(){return[H,g`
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
          min-width: 0;
        }

        [role='tab'] {
          position: relative;
          display: grid;
          place-items: center;
          width: 44px;
          min-width: 0;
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

        [role^='menuitem'] {
          position: relative;
          display: block;
          width: 100%;
          padding: 7px 0 7px 20px;
          font-size: 12px;
          line-height: 21px;
          text-align: left;
        }

        [role^='menuitem']:hover,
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
      `]}};F([l({attribute:!1})],C.prototype,"sections",2);F([l({type:String})],C.prototype,"openSection",2);F([x()],C.prototype,"active",2);F([S('[aria-checked="true"]')],C.prototype,"checked",2);F([S('[aria-selected="true"]')],C.prototype,"activeTab",2);F([Nt('[role^="menuitem"]')],C.prototype,"items",2);C=F([P("ia-av-player-menu"),L()],C);const Bt=.9,Be=.5,it=10,Dt=5,Ft=.1,qt=[.25,.5,.75,1,1.25,1.5,1.75,2,3],De=200,Fe=545,qe=490,Ue=725,Ve=360,X=8,ot=2,He=12,ze="-:--",Ke=1200,Ut=2e3,We=480,tt=4/3,je=3600,Ge=540,Ye=590,Qe=640,Xe=560,Je=540,Ze=400,Vt=.25,nt=13,bt=12,ti=490,ei=3600,ii=.001,si=600,ri=720,oi=5,Ht=[5,10,15,30,45,60],st=0,rt=-1,yt=0,vt=1,xt=2,zt="a",Kt="b",Wt="x",ni=.5,ai=10,jt=9,li=1,wt=2,hi=[{key:()=>n("Space"),label:()=>n("Play or pause")},{key:()=>"↑",label:()=>n("Increase volume")},{key:()=>"↓",label:()=>n("Decrease volume")},{key:()=>"→",label:()=>n("Seek forward")},{key:()=>"←",label:()=>n("Seek backward")},{key:()=>"M",label:()=>n("Mute or unmute")},{key:()=>"0-9",label:()=>n("Jump to 0% to 90%")},{key:()=>"F",label:()=>n("Full screen"),videoOnly:!0},{key:()=>"C",label:()=>n("Captions on or off"),videoOnly:!0},{key:()=>zt.toUpperCase(),label:()=>n("Start loop here"),loopOnly:!0},{key:()=>Kt.toUpperCase(),label:()=>n("End loop here"),loopOnly:!0},{key:()=>Wt.toUpperCase(),label:()=>n("Clear loop"),loopOnly:!0}];function ci(e){const i={[zt]:"markLoopStart",[Kt]:"markLoopEnd",[Wt]:"clearLoop"}[e.toLowerCase()];return i?{type:i}:null}function pi(e){return e==="ArrowLeft"||e==="ArrowDown"?-1:e==="ArrowRight"||e==="ArrowUp"?1:0}function ui(e,t,i){const s=pi(e);return s?e==="ArrowUp"||e==="ArrowDown"||t==="volume"?{type:"changeVolume",value:s*i.volume}:{type:"seekBy",value:s*i.seek}:null}function Gt(e,t,i,s=!1){return s&&(e==="f"||e==="F")?{type:"toggleFullscreen"}:s&&(e==="c"||e==="C")?{type:"toggleCaptions"}:e===" "||e==="Enter"?t==="button"?null:{type:"togglePlay"}:e==="m"||e==="M"?{type:"toggleMute"}:/^[0-9]$/.test(e)?{type:"seekToPercent",value:Number(e)*10}:ui(e,t,i)}const I=["off","all","one"],di=500,E=e=>!!e&&e.autoplay!==!1;class fi{constructor(t=Math.random){this.repeat="off",this.items=[],this.shuffled=!1,this.history=[],this.cursor=-1,this.queue=[],this.random=t}get shuffle(){return this.shuffled}set shuffle(t){t!==this.shuffled&&(this.shuffled=t,this.start(this.current))}start(t){this.current=t,this.history=this.shuffled&&t!==void 0?[t]:[],this.cursor=this.history.length-1,this.queue=this.shuffled?this.deal().filter(i=>i!==t):[]}jump(t){t!==this.current&&(this.current=t,this.shuffled&&(this.queue.length||(this.queue=this.deal()),this.queue=this.queue.filter(i=>i!==t),this.record(t)))}setItems(t){const i=new Set(this.items.map(a=>a.id));this.items=t.map(({id:a,autoplay:w})=>({id:a,autoplay:w}));const s=new Set(this.items.map(a=>a.id));if(this.current!==void 0&&!s.has(this.current)&&(this.current=void 0),!this.shuffled)return;const r=a=>s.has(a),o=this.history.slice(0,this.cursor+1).filter(r).length;this.history=this.history.filter(r),this.cursor=this.current===void 0?this.history.length-1:o-1,this.queue=this.queue.filter(r);for(const{id:a}of this.items){if(i.has(a)||a===this.current)continue;const w=Math.floor(this.random()*(this.queue.length+1));this.queue.splice(w,0,a)}this.queue=this.autoplayFirst(this.queue)}get hasNext(){return this.repeat==="all"&&this.items.length?!0:this.shuffled?this.cursor<this.history.length-1||!!this.queue.length:this.listNext!==void 0}next(){if(!this.shuffled){const t=this.listNext??(this.repeat==="all"?this.items[0]?.id:void 0);return t!==void 0&&(this.current=t),t}if(this.cursor<this.history.length-1)return this.cursor+=1,this.current=this.history[this.cursor],this.current;if(!this.queue.length){if(this.repeat!=="all"||!this.items.length)return;this.newRound()}return this.takeQueued()}previous(){let t;if(this.shuffled)this.cursor>0&&(this.cursor-=1,t=this.history[this.cursor]);else{const i=this.indexOf(this.current);i>0?t=this.items[i-1].id:this.repeat==="all"&&(t=this.items[this.items.length-1]?.id)}return t!==void 0&&(this.current=t),t}advance(){if(this.repeat==="one")return{type:"replay"};if(this.repeat==="off")return this.advanceOnce();const t=this.current,i=this.shuffled?this.loopShuffled():this.loopList();return i===void 0?{type:"stop",over:!1}:i===t?{type:"replay"}:{type:"play",id:i}}advanceOnce(){if(!this.hasNext)return{type:"stop",over:!0};const t=this.shuffled?this.history[this.cursor+1]??this.queue[0]:this.listNext;return E(this.item(t))?{type:"play",id:this.next()}:{type:"stop",over:!1}}loopList(){const{length:t}=this.items,i=this.indexOf(this.current);for(let s=1;s<=t;s+=1){const r=this.items[(i+s)%t];if(E(r))return this.current=r.id,r.id}}loopShuffled(){for(;this.cursor<this.history.length-1;){this.cursor+=1;const t=this.history[this.cursor];if(E(this.item(t)))return this.current=t,t}if(this.items.some(E))return E(this.item(this.queue[0]))||this.newRound(),this.takeQueued()}takeQueued(){const t=this.queue.shift();if(t!==void 0)return this.current=t,this.record(t),t}record(t){this.cursor>=0&&this.cursor<this.history.length-1&&this.history.push(...this.history.splice(this.cursor,1)),this.history.push(t),this.history.splice(0,this.history.length-di),this.cursor=this.history.length-1}newRound(){const t=this.deal();if(t[0]===this.current){const i=E(this.item(t[0])),s=t.findIndex((r,o)=>o>0&&E(this.item(r))===i);s>0&&([t[0],t[s]]=[t[s],t[0]])}this.queue=t}deal(){const t=this.items.map(i=>i.id);for(let i=t.length-1;i>0;i-=1){const s=Math.floor(this.random()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return this.autoplayFirst(t)}autoplayFirst(t){const i=s=>E(this.item(s));return[...t.filter(i),...t.filter(s=>!i(s))]}item(t){return this.items[this.indexOf(t)]}indexOf(t){return this.items.findIndex(i=>i.id===t)}get listNext(){return this.items[this.indexOf(this.current)+1]?.id}}const mi=1,gi=60,Yt=e=>e==="track"||typeof e=="number"&&Number.isFinite(e)&&e>0;class bi{constructor(t=Date.now){this._setting=null,this.left=0,this.now=t}get setting(){return this._setting}get remaining(){return typeof this._setting=="number"?this.left:null}set(t){this._setting=t,this.left=typeof t=="number"?t*gi:0,this.last=void 0}rebase(){this.last=void 0}count(t,i){const s=this.now(),{last:r}=this;if(this.last={position:t,speed:i,at:s},typeof this._setting!="number")return!1;if(r){const o=(t-r.position)/r.speed,a=(s-r.at)/1e3+mi;this.left-=Math.min(Math.max(o,0),a)}return this.left<=0}trackEnded(t,i){const s=this.count(t,i);return this.last=void 0,s||this._setting==="track"}}const at="data-pointer-focus",Qt=e=>e.getRootNode().activeElement===e;function Xt(e){const t=e.currentTarget;Qt(t)||(t.removeAttribute(at),t.removeEventListener("blur",Xt))}function lt(e){!e||!Qt(e)||(e.setAttribute(at,""),e.addEventListener("blur",Xt))}function ht(e){if(!e.detail)return;const t=e.composedPath().find(i=>i instanceof HTMLButtonElement);lt(t)}const W=e=>e instanceof Element&&e.hasAttribute(at);function Jt(e){e.key===" "&&e.composedPath()[0].addEventListener("keyup",t=>t.preventDefault(),{once:!0})}var yi=Object.defineProperty,f=(e,t,i,s)=>{for(var r=void 0,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=a(t,i,r)||r);return r&&yi(t,i,r),r};function vi(){const e=document.createElement("audio");return e.volume=.5,e.volume===.5}const xi={status:"idle",wantsToPlay:!1,trackIndex:-1,sourceIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:Bt,muted:!1,playbackRate:1};function wi(e){return e instanceof HTMLButtonElement?W(e)?"pill":"button":e instanceof HTMLInputElement&&e.type==="range"?e.classList.contains("volume-range")?"volume":"seek":"pill"}const V={clock:!0},Tt=".sleep-left, .loop-chip",Zt=".shuffle, .repeat",te=g`
  .shuffle[aria-pressed='true'],
  .repeat[aria-pressed='true'] {
    color: var(--av-player-icon-active-color--, #fff);
  }

  /* A dot, so that on doesn't rest on color alone. */
  .shuffle[aria-pressed='true']::after,
  .repeat[aria-pressed='true']::after {
    content: '';
    position: absolute;
    left: calc(50% - 2px);
    bottom: 5px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: currentColor;
  }
`;function Ti(e){const t=String(e%60).padStart(2,"0");return`${Math.floor(e/60)}:${t}`}const B=e=>N(e,V),ee=g`
  .loop-marks {
    position: absolute;
    top: 50%;
    left: calc(var(--loop-inset--) + ${b(wt)}px);
    right: calc(var(--loop-inset--) - ${b(wt)}px);
    height: 0;
    pointer-events: none;
  }

  .loop-marks span {
    position: absolute;
    top: -9px;
    background: var(--av-player-loop-color--, #00a1dd);
  }

  .loop-start,
  .loop-end {
    width: 2px;
    height: 17px;
    margin-left: -1px;
  }

  .loop-start {
    left: var(--loop-start--);
  }

  .loop-end {
    left: var(--loop-end--);
  }

  .loop-band {
    left: var(--loop-start--);
    width: calc(var(--loop-end--) - var(--loop-start--));
    height: 3px;
  }
`,ie=g`
  .sleep-left,
  .loop-chip {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 4px;
    width: auto;
    height: 24px;
    padding: 0 8px;
    border-radius: 12px;
    background: var(--av-player-menu-color--, #262626);
    color: var(--av-player-icon-active-color--, #fff);
    font-size: 12px;
    white-space: nowrap;
  }

  .sleep-left .ia-icon,
  .loop-chip .ia-icon {
    width: 14px;
    height: 14px;
  }
`;class d extends M{constructor(){super(...arguments),this.state=xi,this.trackCount=0,this.canGoNext=!1,this.shuffleAvailable=!1,this.shuffle=!1,this.repeatAvailable=!1,this.repeat="off",this.sleepTimerAvailable=!1,this.sleepTimer=null,this.sleepTimerLeft=null,this.sleepTimerMinutes=Ht,this.loopAvailable=!1,this.loopRange=null,this.backSeconds=it,this.seekStep=Dt,this.volumeStep=Ft,this.playbackRates=qt,this.speedAvailable=!0,this.castAvailable=!1,this.casting=!1,this.airPlay=!1,this.volumeAdjustable=vi(),this.volumeOpen=!1,this.orderResizes=new ResizeObserver(([t])=>{this.fitOrderButtons(t.contentRect.width>=this.orderButtonsFrom)}),this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:t=>this.menuByPointer=t.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:t=>this.handleKeyDown(t),capture:!0},this.outsidePress=t=>{const i=t.composedPath(),s=this.shadowRoot?.querySelector("ia-av-player-menu");s&&i.includes(s)||this.menuButtons.some(r=>i.includes(r))||(this.dismissedBy=t,this.menuOpen=!1)}}send(t){this.dispatchEvent(new CustomEvent("avaction",{detail:t}))}get menuClass(){return""}get settingsIcon(){return he}get playGlyph(){const{wantsToPlay:t,status:i}=this.state;return i==="loading"?h`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`:m(t?It:ce)}get playTemplate(){const{wantsToPlay:t}=this.state;return h`<button
      type="button"
      class=${k({play:!0,pausable:t})}
      aria-label=${t?n("Pause"):n("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get backTemplate(){const t=this.backSeconds;return h`<button
      type="button"
      class="back"
      aria-label=${n(T`Back ${t} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-t})}
    >
      ${t===it?m(pe):h`${m(ue)}<span class="seconds">${t}</span>`}
    </button>`}get volumeTemplate(){const{volume:t,muted:i}=this.state,s=i||t===0,r=i?0:t;return h`<div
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
        ${m(s?de:fe)}
      </button>
      ${this.volumeAdjustable?h`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${n("Volume")}
              aria-valuetext=${n(T`${Math.round(r*100)} percent`)}
              .value=${String(r)}
              @input=${this.handleVolumeInput}
            />
          </div>`:c}
    </div>`}get trackButtonsTemplate(){return h`<button
        type="button"
        class="previous"
        aria-label=${n("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${m(me)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${n("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${m(ge)}
      </button>`}fitOrderButtons(t){if(t===this.orderButtonsFit)return;const i=this.shuffleAvailable||this.repeatAvailable,s=this.shadowRoot?.querySelector("ia-av-player-menu");this.menuOpen&&i&&this.orderButtonsFit!==void 0&&(s&&this.shadowRoot?.activeElement===s?this.closeMenu():this.menuOpen=!1),this.orderButtonsFit=t}get shuffleTemplate(){return!this.shuffleAvailable||!this.orderButtonsFit?c:h`<button
      type="button"
      class="shuffle"
      aria-label=${n("Shuffle")}
      aria-pressed=${this.shuffle?"true":"false"}
      @click=${()=>this.send({type:"setShuffle",value:this.shuffle?0:1})}
    >
      ${m(ut)}
    </button>`}get repeatTemplate(){if(!this.repeatAvailable||!this.orderButtonsFit)return c;const t={off:n("Repeat"),all:n("Repeat all"),one:n("Repeat one")};return h`<button
      type="button"
      class="repeat"
      aria-label=${t[this.repeat]}
      aria-pressed=${this.repeat==="off"?"false":"true"}
      @click=${this.cycleRepeat}
    >
      ${m(this.repeat==="one"?be:dt)}
    </button>`}get repeatModes(){return this.trackCount>1?I:I.filter(t=>t!=="all")}cycleRepeat(){const t=this.repeatModes,i=t[(t.indexOf(this.repeat)+1)%t.length];this.send({type:"setRepeat",value:I.indexOf(i)})}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return h`<div class="time">
      <span class="elapsed">${N(this.shownTime,V)}</span>
      <span class="total">/ ${N(this.state.duration,V)}</span>
    </div>`}get scrubberTemplate(){const{duration:t,bufferedEnd:i}=this.state,s=this.shownTime;let r=n(T`${N(s,V)} of ${N(t,V)}`);const o=this.shownLoop;if(o?.end!=null){const a=B(o.start),w=B(o.end);r=`${r}, ${n(T`loop ${a} to ${w}`)}`}return h`<ia-scrubber-bar
      .min=${0}
      .max=${t||1}
      .step=${.1}
      .value=${s}
      .buffered=${i}
      .valueText=${r}
      @valuechange=${this.handleScrub}
      @userInteractionStarted=${this.handleScrubStart}
      @userInteractionEnded=${this.handleScrubEnd}
    ></ia-scrubber-bar>`}get shownLoop(){return this.loopAvailable?this.loopRange:null}get loopMarksTemplate(){const t=this.shownLoop;return!t||!this.state.duration?c:h`<div class="loop-marks" aria-hidden="true">
      ${t.end===null?c:h`<span class="loop-band"></span><span class="loop-end"></span>`}
      <span class="loop-start"></span>
    </div>`}placeLoopMarks(){const t=this.shadowRoot?.querySelector(".loop-marks"),i=this.shownLoop;if(!t||!i)return;const s=r=>`${Math.min(r/this.state.duration,1)*100}%`;t.style.setProperty("--loop-start--",s(i.start)),t.style.setProperty("--loop-end--",s(i.end??i.start))}get loopChipTemplate(){const t=this.shownLoop;if(!t)return c;const i=B(t.start),s=t.end===null?null:B(t.end),r=s===null?n(T`A loop start: ${i}`):n(T`A-B loop: ${i} to ${s}`);return h`<button
      type="button"
      class="loop-chip"
      aria-label=${r}
      aria-haspopup="menu"
      @click=${o=>this.toggleChipMenu(o,"loop")}
    >
      ${m(ft)}<span>${t.end===null?"A":"A-B"}</span>
    </button>`}get castTemplate(){if(!this.castAvailable)return c;const t=this.castDevice;return h`<button
      type="button"
      class="cast"
      aria-label=${this.casting&&t?n(T`Stop playing on ${t}`):n("Play on another device")}
      aria-pressed=${this.casting?"true":"false"}
      @click=${()=>this.send({type:"toggleCast"})}
    >
      ${m(this.airPlay?ye:ve)}
    </button>`}get sleepLeftTemplate(){if(!this.sleepTimerAvailable||this.sleepTimer===null)return c;const t=this.sleepTimerLeft,i=Math.ceil((t??0)/60);let s=n(T`Sleep timer: ${i} minutes left`);return this.sleepTimer==="track"?s=n("Sleep timer: end of track"):i===1&&(s=n("Sleep timer: 1 minute left")),h`<button
      type="button"
      class=${k({"sleep-left":!0,timed:t!==null})}
      aria-label=${s}
      aria-haspopup="menu"
      @click=${r=>this.toggleChipMenu(r,"sleep")}
    >
      ${m(mt)}
      ${t===null?c:h`<span>${Ti(Math.ceil(t))}</span>`}
    </button>`}toggleChipMenu(t,i){this.menuOpen?this.closeMenu():this.openMenu(t.currentTarget,i)}get settingsTemplate(){return this.menuSections.length?h`<button
      type="button"
      class="settings"
      aria-label=${n("Playback settings")}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen?"true":"false"}
      @click=${this.toggleMenu}
    >
      ${m(this.settingsIcon)}
    </button>`:c}get menuButtons(){const t=this.shadowRoot?.querySelectorAll(Tt)??[];return[this.settingsButton,...t].filter(i=>!!i)}get menuSections(){const t=this.speedAvailable?[this.speedSection]:[];return this.orderButtonsFit===!1&&t.push(...this.orderSections),this.sleepTimerAvailable&&t.push(this.sleepSection),this.loopAvailable&&t.push(this.loopSection),t}get sleepSection(){const t=this.sleepTimer;let i=t===null?st:rt;return typeof t=="number"&&(i=t),{id:"sleep",label:n("Sleep timer"),icon:mt,options:[{value:st,label:n("Off")},{value:rt,label:n("End of track")},...this.sleepTimerMinutes.filter(Yt).map(s=>({value:s,label:s===1?n("1 minute"):n(T`${s} minutes`)}))],selected:i}}get loopSection(){const t=[{value:yt,label:n("Start loop here")},{value:vt,label:n("End loop here")}];return this.loopRange&&t.push({value:xt,label:n("Clear loop")}),{id:"loop",label:n("Loop a section"),icon:ft,options:t,selected:-1,actions:!0}}get speedSection(){return{id:"speed",label:n("Playback speed"),icon:xe,options:this.playbackRates.map(t=>({value:t,label:`${t}x`})),selected:this.state.playbackRate}}get orderSections(){const t=[];if(this.shuffleAvailable&&t.push({id:"shuffle",label:n("Shuffle"),icon:ut,options:[{value:0,label:n("Off")},{value:1,label:n("On")}],selected:this.shuffle?1:0}),this.repeatAvailable){const i={off:n("Off"),all:n("All"),one:n("One")};t.push({id:"repeat",label:n("Repeat"),icon:dt,options:this.repeatModes.map(s=>({value:I.indexOf(s),label:i[s]})),selected:I.indexOf(this.repeat)})}return t}optionAction(t){if(t.section==="loop")return{type:{[yt]:"markLoopStart",[vt]:"markLoopEnd",[xt]:"clearLoop"}[t.value]};const s={speed:"setRate",shuffle:"setShuffle",repeat:"setRepeat",sleep:"setSleepTimer"}[t.section];return s&&{type:s,value:t.value}}get menuTemplate(){return h`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${t=>{const i=this.optionAction(t.detail);i&&this.send(i),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}dismiss(){this.menuOpen=!1,this.volumeOpen=!1,clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu(this.settingsButton)}openMenu(t,i){this.menuByPointer=!1,this.menuOpener=t,this.menuSection=i,this.menuOpen=!0}closeMenu(){this.menuOpen=!1;const t=this.menuOpener,i=t?.isConnected?t:this.settingsButton;i?.focus(),this.menuByPointer&&lt(i)}handleMenuBlur(t){const i=t.relatedTarget;!i||i===this.keyRoot||this.menuButtons.includes(i)||t.currentTarget.shadowRoot?.contains(i)||(this.menuOpen=!1)}handlePointerEnter(t){t.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(t){const i=t.target;this.volumeAdjustable&&i.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(t){t.currentTarget.contains(t.relatedTarget)||this.closeVolume()}handleVolumeInput(t){const i=Number(t.target.value);this.send({type:"setVolume",value:i})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(t){const{value:i}=t.detail;!this.state.duration||i===this.committedScrub||(this.scrubValue=i,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),De)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const t=this.scrubValue;t!==null&&(this.committedScrub=t,this.send({type:this.scrubAction,value:t}),this.scrubValue=null)}handleKeyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"&&this.menuOpen){t.preventDefault(),t.stopPropagation(),this.closeMenu();return}const i=this.loopAvailable?ci(t.key):null,s=i??this.keyAction(t.key,wi(t.composedPath()[0]));s&&(t.preventDefault(),t.stopPropagation(),W(t.composedPath()[0])&&Jt(t),!(i&&t.repeat)&&this.send(s))}keyAction(t,i){return Gt(t,i,{seek:this.seekStep,volume:this.volumeStep})}willUpdate(t){t.has("casting")&&(this.menuOpen=!1);const i=this.shadowRoot?.activeElement;if(this.focusedOrderButton=i?.matches(`${Zt}, ${Tt}`)?i:null,t.has("state")){const s=t.get("state");s&&s.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const r=s?.status==="error";s&&r!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(t){this.placeLoopMarks(),t.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus());const i=this.focusedOrderButton;i&&!i.isConnected&&(this.settingsButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.orderResizes.observe(this)}watchOutsidePresses(t){document[t?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),this.orderResizes.disconnect(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}}f([l({attribute:!1})],d.prototype,"state");f([l({type:Number})],d.prototype,"trackCount");f([l({type:Boolean})],d.prototype,"canGoNext");f([l({type:Boolean})],d.prototype,"shuffleAvailable");f([l({type:Boolean})],d.prototype,"shuffle");f([l({type:Boolean})],d.prototype,"repeatAvailable");f([l({type:String})],d.prototype,"repeat");f([l({type:Boolean})],d.prototype,"sleepTimerAvailable");f([l({attribute:!1})],d.prototype,"sleepTimer");f([l({attribute:!1})],d.prototype,"sleepTimerLeft");f([l({attribute:!1})],d.prototype,"sleepTimerMinutes");f([l({type:Boolean})],d.prototype,"loopAvailable");f([l({attribute:!1})],d.prototype,"loopRange");f([l({type:Number})],d.prototype,"backSeconds");f([l({type:Number})],d.prototype,"seekStep");f([l({type:Number})],d.prototype,"volumeStep");f([l({attribute:!1})],d.prototype,"playbackRates");f([l({type:Boolean})],d.prototype,"speedAvailable");f([l({type:Boolean})],d.prototype,"castAvailable");f([l({type:Boolean})],d.prototype,"casting");f([l({type:String})],d.prototype,"castDevice");f([l({type:Boolean})],d.prototype,"airPlay");f([l({type:Boolean})],d.prototype,"volumeAdjustable");f([x()],d.prototype,"volumeOpen");f([x()],d.prototype,"orderButtonsFit");f([x()],d.prototype,"menuOpen");f([x()],d.prototype,"menuSection");f([x()],d.prototype,"scrubValue");f([S(".settings")],d.prototype,"settingsButton");f([S(".play")],d.prototype,"playButton");f([S(".retry")],d.prototype,"retryButton");var ki=Object.defineProperty,Si=Object.getOwnPropertyDescriptor,J=(e,t,i,s)=>{for(var r=s>1?void 0:s?Si(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&ki(t,i,r),r};const $i=g`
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
  .next .ia-icon,
  .shuffle .ia-icon,
  .repeat .ia-icon {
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
`,_i=g`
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
    --ia-theme-scrubber-thumb-diameter: ${b(jt)}px;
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
`,Pi=g`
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

  @container (max-width: ${b(Fe-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${b(qe-.02)}px) {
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

  /* Little waveform is left here, so the time takes some of its margin too. */
  @container (max-width: ${b(Ve-.02)}px) {
    .wave:has(.sleep-left, .loop-chip) {
      margin-right: 8px;
    }

    .sleep-left,
    .loop-chip {
      right: -4px;
      padding: 0 4px;
      font-size: 11px;
    }

    /* With no time to show, the icon is all there is. */
    .sleep-left.timed .ia-icon,
    .loop-chip .ia-icon {
      display: none;
    }
  }

  /* In the error state the message takes the waveform's room. */
  .pill.failed {
    padding-right: 25px;
  }
`;let j=class extends d{constructor(){super(...arguments),this.scrubAction="scrubTo",this.orderButtonsFrom=si}get keyRoot(){return this.pill}get menuClass(){const e=this.trackCount<=1?"single":"";return this.castAvailable?`${e} with-cast`:e}render(){const e=this.state.status==="error";return h`
      <div
        class=${k({pill:!0,failed:e})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${ht}
      >
        ${e?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:c}
    `}get errorTemplate(){return h`<div class="error">
      <span>${n("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${n("Try again")}
      </button>
      ${this.casting?this.castTemplate:c}
    </div>`}get transportTemplate(){const e=this.trackCount>1;return h`<div
      class=${k({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${e?this.trackButtonsTemplate:c} ${this.castTemplate}
        ${this.settingsTemplate} ${this.shuffleTemplate} ${this.repeatTemplate}
      </div>
      ${this.timeTemplate}
    </div>`}get waveTemplate(){const{duration:e}=this.state,t=this.shownTime,i=this.waveformUrl;return h`<div class="wave">
      ${i&&i!==this.failedWaveformUrl?h`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${i}
            .percentComplete=${e?t/e*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=i}
          ></ia-waveform-progress>`:c}
      ${this.scrubberTemplate} ${this.loopMarksTemplate}
      ${this.sleepLeftTemplate} ${this.loopChipTemplate}
    </div>`}static get styles(){return[H,$i,te,_i,ie,ee,g`
        .sleep-left {
          top: 1px;
          right: 0;
        }

        /* Under the rail, clear of the time left. */
        .loop-chip {
          bottom: 0;
          right: 0;
        }

        .loop-marks {
          --loop-inset--: ${b(jt/2+li)}px;
        }
      `,Pi]}};J([l({type:String})],j.prototype,"waveformUrl",2);J([x()],j.prototype,"failedWaveformUrl",2);J([S(".pill")],j.prototype,"pill",2);j=J([P("ia-av-player-audio-controls"),L()],j);var Ei=Object.defineProperty,Ai=Object.getOwnPropertyDescriptor,q=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ai(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Ei(t,i,r),r};const kt=229,Ci=["pill","surface"];function Oi(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement&&e!==document.body?e:null}let O=class extends M{constructor(){super(...arguments),this.urlFor=()=>location.href,this.mediaType="audio",this.pictureInPictureAvailable=!1,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=e=>{e.composedPath().includes(this)||(this.dismissedBy=e,this.close(!1))},this.scrolled=()=>this.close()}handleContextMenu(e){const t=e.composedPath();if(!t.some(a=>a instanceof HTMLElement&&Ci.some(w=>a.classList.contains(w)))||e.shiftKey&&e.button===2)return;e.preventDefault();const s=t[0],r=!e.clientX&&!e.clientY||s.matches("button:focus-visible"),o=s.getBoundingClientRect();this.openAt(r?o.left:e.clientX,r?o.bottom:e.clientY)}openAt(e,t){this.open||(this.returnTo=Oi()),this.reset(),this.open=!0;const s=(this.parentElement??this.getRootNode().host).getBoundingClientRect(),r=Math.min(e-s.left,s.width-kt);this.style.setProperty("left",`${Math.max(r,0)}px`),this.style.setProperty("top",`${t-s.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>{if(this.mediaType==="video"){const o=s.height-this.offsetHeight,a=Math.min(t-s.top,o);this.style.setProperty("top",`${Math.max(a,0)}px`)}this.focusItem(0)})}close(e=!0){if(!this.open)return;const t=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),e&&t&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const e=this.getRootNode(),t=[...e.querySelectorAll("*")].flatMap(s=>s.shadowRoot??[]);let i=e;for(;i instanceof ShadowRoot;)t.push(i),i=i.host.getRootNode();this.scrollRoots=[...t,document],this.scrollRoots.forEach(s=>s.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(e=>e.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?h`<div
      role="menu"
      aria-label=${n("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${e=>e.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate("shortcuts",n("Keyboard shortcuts"),()=>this.requestShortcuts())}
      ${this.pictureInPictureAvailable?this.itemTemplate("pip",n("Picture in picture"),()=>this.requestPictureInPicture()):c}
    </div>`:c}get copyItemsTemplate(){const e=this.mediaType==="video";return[this.itemTemplate("copy",e?n("Copy video link"):n("Copy audio link"),()=>this.copy("copy",!1)),this.itemTemplate("copyAtTime",e?n("Copy video link at current time"):n("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))]}requestPictureInPicture(){this.dispatchEvent(new CustomEvent("pictureinpicturerequest")),this.close()}itemTemplate(e,t,i){let s=t;return this.result?.item===e&&(s=this.result.copied?n("Link copied"):n("Couldn't copy the link.")),h`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${i}
    >
      ${s}
    </button>`}async copy(e,t){const i=this.urlFor(t),{opening:s}=this;let r=!0;try{await navigator.clipboard.writeText(i)}catch{r=!1}this.dispatchEvent(r?new CustomEvent("linkcopied",{detail:{url:i,atCurrentTime:t}}):new CustomEvent("copyfailed")),s===this.opening&&(this.result={item:e,copied:r},clearTimeout(this.closeTimer),r&&(this.closeTimer=setTimeout(()=>this.close(),Ke)))}requestShortcuts(){const{returnTo:e}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:e}}))}focusItem(e){const{items:t}=this;t[(e+t.length)%t.length]?.focus({preventScroll:!0})}handleKeyDown(e){if(e.key==="Tab"){this.close();return}const t=[...this.items].indexOf(this.shadowRoot?.activeElement),s={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(t-1),ArrowDown:()=>this.focusItem(t+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[e.key];s&&(e.preventDefault(),e.stopPropagation(),s())}static get styles(){return g`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${b(kt)}px;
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
    `}};q([l({attribute:!1})],O.prototype,"urlFor",2);q([l({type:String,attribute:"media-type"})],O.prototype,"mediaType",2);q([l({type:Boolean})],O.prototype,"pictureInPictureAvailable",2);q([x()],O.prototype,"open",2);q([x()],O.prototype,"result",2);q([Nt("button")],O.prototype,"items",2);O=q([P("ia-av-player-context-menu"),L()],O);var Ri=Object.defineProperty,Mi=Object.getOwnPropertyDescriptor,z=(e,t,i,s)=>{for(var r=s>1?void 0:s?Mi(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Ri(t,i,r),r};const Li={clock:!0},Y=X*ot,Ii=g`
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
`,Ni=g`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${b(Ue)}px) {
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
      grid-template-rows: repeat(${b(X)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${b(100/ot)}%;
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
`;let D=class extends M{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.unknownLength="",this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>X}get pages(){return Math.max(1,Math.ceil(this.tracks.length/Y))}get columns(){return Math.ceil(this.tracks.length/X)}render(){const e=this.pages>1&&this.columns%ot!==0;return h`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:c}
        <ol
          class=${k({paged:this.paged,"short-end":e})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${le(this.tracks,t=>t.id,(t,i)=>this.rowTemplate(t,i))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:c}
    `}rowTemplate(e,t){const i=t===this.currentIndex;return h`
      <li class=${k({"page-start":t%Y===0})}>
        <button
          type="button"
          class=${k({"with-artist":!!e.artist})}
          aria-current=${i?"true":c}
          @click=${s=>{ht(s),this.select(t)}}
          @focus=${()=>this.showPageOf(t)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${t+1}</span>
          <span class="title" title=${this.paged?e.title:c}>
            <span class="title-text">${e.title}</span>
            ${e.artist?h`<span class="artist">${e.artist}</span>`:c}
          </span>
          <span class="length">
            ${e.duration?N(e.duration,Li):this.unknownLength}
          </span>
        </button>
      </li>
    `}get arrowsTemplate(){return h`<button
        type="button"
        class="arrow previous"
        aria-label=${n("Previous page of tracks")}
        ?hidden=${this.page===0}
        @click=${()=>this.press(this.headedFor-1,"arrow")}
      >
        ${m(we)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${n("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${m(Te)}
      </button>`}get pagesTemplate(){const{pages:e}=this;return e>He?h`<div class="pages">${this.page+1} / ${e}</div>`:h`<div class="pages">
      ${Array.from({length:e},(t,i)=>{const s=i+1;return h`<button
          type="button"
          class="dot"
          aria-label=${n(T`Page ${s} of ${e}`)}
          aria-current=${i===this.page?"true":c}
          @click=${()=>this.press(i,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}focusFirstRow(){const e=this.list,t=e?.querySelector("button");!e||!t||(e.scrollTop=0,t.focus({preventScroll:!0}))}select(e){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:e}}))}press(e,t){e===this.headedFor||e<0||e>=this.pages||(this.scrollToPage(e,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:e+1,pages:this.pages,control:t}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(e){this.isSideways&&this.scrollToPage(Math.floor(e/Y),"auto")}scrollToPage(e,t){const i=this.list;if(!i)return;const s=e*i.clientWidth;this.target=Math.abs(i.scrollLeft-s)<1?null:e,i.scrollTo({left:s,behavior:t})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const e=this.list;e?.clientWidth&&(this.sideways&&e.clientWidth!==this.width||(this.page=Math.min(Math.round(e.scrollLeft/e.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const e=this.list;e&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(e))}handleResize(){const e=this.list?.clientWidth;if(!e){this.sideways=void 0;return}const t=this.isSideways,i=t!==this.sideways,s=e!==this.width;if(this.sideways=t,this.width=e,i)this.revealCurrent("auto");else if(t&&s)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(e){e.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const t=this.shadowRoot?.activeElement;this.focusedArrow=t?.matches(".arrow")?t:null}handleRowKey(e){if(e.ctrlKey||e.metaKey||e.altKey||e.key!==" "&&e.key!=="Enter"||!W(e.currentTarget??void 0))return;const t=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(t)||(e.preventDefault(),e.stopPropagation(),Jt(e))}updated(e){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),e.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(e)?this.revealCurrent("auto"):e.has("currentIndex")&&this.revealCurrent(this.motion),e.has("tracks")&&this.syncPage()}hasNewTracks(e){const t=e.get("tracks");return t?.length?t.length!==this.tracks.length||t.some((i,s)=>i.id!==this.tracks[s].id):!1}revealCurrent(e){const t=this.list,i=t?.querySelector("[aria-current]");if(!t||!i)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/Y),t.classList.contains("paged")?e:"auto");return}const s=t.getBoundingClientRect(),r=i.getBoundingClientRect();r.top<s.top?t.scrollTop-=s.top-r.top:r.bottom>s.bottom&&(t.scrollTop+=r.bottom-s.bottom)}static get styles(){return[H,Ii,Ni]}};z([l({attribute:!1})],D.prototype,"tracks",2);z([l({type:Number})],D.prototype,"currentIndex",2);z([l({type:String})],D.prototype,"unknownLength",2);z([x()],D.prototype,"page",2);z([S("ol")],D.prototype,"list",2);D=z([P("ia-av-player-playlist"),L()],D);var Bi=Object.defineProperty,Di=Object.getOwnPropertyDescriptor,Z=(e,t,i,s)=>{for(var r=s>1?void 0:s?Di(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Bi(t,i,r),r};let G=class extends M{constructor(){super(...arguments),this.mediaType="audio",this.loopAvailable=!0,this.returnTo=null}open(e=null){this.dialog.open||(this.returnTo=e,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return h`<dialog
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
          ${m(Lt)}
        </button>
        <h2 id="title">${n("Keyboard shortcuts")}</h2>
        <dl>
          ${hi.filter(({videoOnly:e,loopOnly:t})=>(!e||this.mediaType==="video")&&(!t||this.loopAvailable)).map(({key:e,label:t})=>h`<div>
                <dt>${t()}</dt>
                <dd><kbd>${e()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(e){e.target===this.dialog&&this.close()}static get styles(){return[H,g`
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
      `]}};Z([l({type:String,attribute:"media-type"})],G.prototype,"mediaType",2);Z([l({type:Boolean})],G.prototype,"loopAvailable",2);Z([S("dialog")],G.prototype,"dialog",2);G=Z([P("ia-av-player-shortcuts"),L()],G);const St=String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`,Fi=new RegExp(String.raw`^\s*${St}\s*-->\s*${St}(?:\s.*)?$`),qi=/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/,Ui=/<\/?[a-z\d][^>]*>/gi,se={amp:"&",lt:"<",gt:">",nbsp:" ",lrm:"‎",rlm:"‏"},Vi=new RegExp(`&(${Object.keys(se).join("|")});`,"g");function $t(e){return e.replace(",",".").split(":").reduce((t,i)=>t*60+Number(i),0)}const Hi=e=>e.join(`
`).replace(Ui,"").replace(Vi,(t,i)=>se[i]).trim();function zi(e){const t=e.split(`
`);if(qi.test(t[0]))return null;const i=t.findIndex(w=>w.includes("-->")),s=i<0?null:Fi.exec(t[i]);if(!s)return null;const r=$t(s[1]),o=$t(s[2]),a=Hi(t.slice(i+1));return o>r&&a?{start:r,end:o,text:a}:null}function re(e){return e.replace(/^\ufeff/,"").replace(/\r\n?/g,`
`).split(/\n(?:[ \t]*\n)+/).map(t=>zi(t.replace(/^\n+/,""))).filter(t=>!!t).sort((t,i)=>t.start-i.start)}async function oe(e){const t=await fetch(e);if(!t.ok)throw new Error(`${t.status} for ${e}`);return t.text()}const Ki=e=>JSON.stringify(e.map(t=>[t.url,t.label,t.lang]));function _t(e,t){const i=e.findIndex(s=>s.lang===t.lang&&s.label===t.label);return i>=0?i:e.findIndex(s=>s.lang===t.lang)}const Wi=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;");class ji{constructor(t){this.captions=[],this.key="",this.shown=null,this.videoFullscreen=!1,this.pictureInPicture=!1,this.request=0,this.files=new Map,this.texts=new WeakMap,this.options=t;const{video:i}=t;for(const s of["seeked","emptied"])i.addEventListener(s,()=>this.refresh());this.followNativeDisplays(i)}followNativeDisplays(t){const i=o=>{this.videoFullscreen=o,this.updateMode()},s=o=>{this.pictureInPicture=o,this.updateMode()},r={webkitbeginfullscreen:()=>i(!0),webkitendfullscreen:()=>i(!1),enterpictureinpicture:()=>s(!0),leavepictureinpicture:()=>s(!1),webkitpresentationmodechanged:()=>s(t.webkitPresentationMode==="picture-in-picture")};for(const[o,a]of Object.entries(r))t.addEventListener(o,a)}get index(){return this.shown?this.captions.indexOf(this.shown):-1}sync(){const t=this.options.track(),i=t?.captions??[],s=i===this.captions;if(t?.id===this.trackId&&s)return;const r=Ki(i),o=t?.id===this.trackId&&r===this.key,a=this.index;if(this.trackId=t?.id,this.captions=i,this.key=r,o){a>=0&&(this.shown=i[a]);return}this.apply(i[this.carried()]??null)}select(t){this.sync();const i=this.captions[t];!i&&t!==-1||(this.wanted=i??null,this.apply(i??null))}toggle(){if(this.sync(),this.shown){this.select(-1);return}const t=this.last?_t(this.captions,this.last):-1;this.select(Math.max(t,0))}carried(){return this.wanted===null?-1:this.wanted?_t(this.captions,this.wanted):this.captions.findIndex(t=>t.default)}apply(t){const i=this.shown;this.shown=t,t&&(this.last=t),i?.url!==t?.url&&(this.request+=1,this.clear(),this.options.onChange(t),t&&this.fill(t))}async fill(t){const{request:i}=this;let s=[];try{s=await this.read(t.url)}catch{}if(i===this.request){if(!s.length){this.files.delete(t.url),this.shown=null,this.options.onChange(null),this.options.onFail();return}this.addCues(s)}}read(t){let i=this.files.get(t);return i||(i=this.options.load(t).then(re),this.files.set(t,i),i.catch(()=>this.files.delete(t))),i}addCues(t){const i=this.ensureTrack();for(const{start:s,end:r,text:o}of t){const a=new VTTCue(s,r,Wi(o));this.texts.set(a,o),i.addCue(a)}}ensureTrack(){return this.textTrack||(this.textTrack=this.options.video.addTextTrack("subtitles"),this.textTrack.addEventListener("cuechange",()=>this.refresh()),this.updateMode()),this.textTrack}updateMode(){if(!this.textTrack)return;const t=this.videoFullscreen||this.pictureInPicture;this.textTrack.mode=t?"showing":"hidden"}clear(){const t=this.textTrack?.cues;for(;t?.length;)this.textTrack.removeCue(t[0]);this.options.onText("")}refresh(){const t=Array.from(this.textTrack?.activeCues??[]);this.options.onText(t.map(i=>this.texts.get(i)??"").join(`
`))}}var Gi=Object.defineProperty,Yi=Object.getOwnPropertyDescriptor,_=(e,t,i,s)=>{for(var r=s>1?void 0:s?Yi(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Gi(t,i,r),r};function Qi(e){const t=re(e);if(!t.length)throw new Error("No cues in the transcript");return new Re(t.map((i,s)=>new Me(s,i.start,i.end-ii,i.text,!1)))}let $=class extends M{constructor(){super(...arguments),this.label="",this.open=!1,this.currentTime=0,this.duration=0,this.load=oe,this.files=new Map,this.refocus=!1}async show(e){let t=this.files.get(e);t||(t=this.load(e).then(Qi),this.files.set(e,t),t.catch(()=>this.files.delete(e)));let i=null;try{i=await t}catch{}e!==this.url||!this.open||this.result?.url===e||(this.result={url:e,transcript:i},i||this.dispatchEvent(new CustomEvent("transcripterror")))}willUpdate(e){if(!(!e.has("url")&&!e.has("open"))&&((e.has("url")||!this.result?.transcript)&&(this.result=void 0),e.has("url"))){const t=this.shadowRoot?.activeElement;this.refocus=!!t&&!!this.panel?.contains(t)}}updated(e){this.refocus&&(this.refocus=!1,this.toggle?.focus()),(e.has("url")||e.has("open"))&&this.open&&this.url&&!this.result&&this.show(this.url)}render(){return this.url?h`
      <div class="row">
        <button
          type="button"
          class="toggle"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="panel"
          @click=${()=>this.setOpen(!this.open)}
        >
          ${m(ke)}
          <span>${this.label}</span>
          <span class=${k({caret:!0,closed:!this.open})}>
            ${m(Oe)}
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
        ${this.open?this.bodyTemplate:c}
      </div>
    `:c}get bodyTemplate(){const{result:e}=this;if(!e||e.url!==this.url)return h`<div class="note" aria-hidden="true">
        <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
      </div>`;if(!e.transcript)return h`<div class="note">
        ${n("The transcript couldn't be loaded.")}
      </div>`;const t=Math.max(this.duration,this.currentTime);return Ce(e.url,h`<ia-transcript-view
        class=${k({hours:t>=ei})}
        .config=${e.transcript}
        .currentTime=${this.currentTime}
        .keyboardNavigation=${!0}
        @transcriptEntrySelected=${this.handlePick}
      ></ia-transcript-view>`)}setOpen(e){this.open=e,this.dispatchEvent(new CustomEvent("transcripttoggle",{detail:{open:e}}))}handleKeyDown(e){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggle?.focus(),this.setOpen(!1))}handlePick(e){const t=e.currentTarget;this.dispatchEvent(new CustomEvent("transcriptpick",{detail:{seconds:e.detail.entry.start}})),queueMicrotask(()=>t.autoScroll=!0)}static get styles(){return[H,g`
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

        @container (min-width: ${b(ti)}px) {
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
      `]}};_([l({type:String})],$.prototype,"url",2);_([l({type:String})],$.prototype,"label",2);_([l({type:Boolean})],$.prototype,"open",2);_([l({type:Number})],$.prototype,"currentTime",2);_([l({type:Number})],$.prototype,"duration",2);_([l({attribute:!1})],$.prototype,"load",2);_([x()],$.prototype,"result",2);_([S(".toggle")],$.prototype,"toggle",2);_([S(".panel")],$.prototype,"panel",2);$=_([P("ia-av-player-transcript"),L()],$);var Xi=Object.defineProperty,Ji=Object.getOwnPropertyDescriptor,U=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ji(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Xi(t,i,r),r};function Zi(e,t,i,s=nt){const r=(e-t.left-s/2)/(t.width-s);return{x:e-i.left,stageWidth:i.width,fraction:Math.min(Math.max(r,0),1)}}class ts{constructor(t,i){this.pointer=null,this.move=s=>{this.dragging||s.pointerType!=="mouse"||!this.hovers()||this.follow(s,s.currentTarget)},this.leave=()=>{this.dragging||this.set(null)},this.down=s=>{if(s.button!==0)return;const r=s.currentTarget;this.release(),this.dragging=new AbortController;const{signal:o}=this.dragging;window.addEventListener("pointermove",a=>this.follow(a,r),{signal:o});for(const a of["pointerup","pointercancel"])window.addEventListener(a,w=>this.drop(w,r),{signal:o});this.follow(s,r)},this.host=t,this.hovers=i,t.addController(this)}reset(){this.release(),this.pointer=null}hostDisconnected(){this.reset()}drop(t,i){this.release(),t.pointerType==="mouse"&&this.hovers()&&t.composedPath().includes(i)||this.set(null)}release(){this.dragging?.abort(),this.dragging=void 0}follow(t,i){this.set(Zi(t.clientX,i.getBoundingClientRect(),this.host.getBoundingClientRect()))}set(t){!t&&!this.pointer||(this.pointer=t,this.host.requestUpdate())}}let R=class extends M{constructor(){super(...arguments),this.seconds=0,this.pointerX=0,this.stageWidth=0,this.compact=!1}render(){const{url:e}=this;return h`${e&&e!==this.failedUrl?h`<img src=${e} alt="" @error=${()=>this.failedUrl=e} />`:c}
      <div class="label">${N(this.seconds,V)}</div>
      <div class="caret"></div>`}updated(){const e=this.offsetWidth,t=Math.max(Math.min(this.pointerX-e/2,this.stageWidth-bt-e),bt);this.style.setProperty("left",`${t}px`),this.style.setProperty("--caret-x--",`${this.pointerX-t}px`)}static get styles(){return g`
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
    `}};U([l({type:Number})],R.prototype,"seconds",2);U([l({type:String})],R.prototype,"url",2);U([l({type:Number})],R.prototype,"pointerX",2);U([l({type:Number})],R.prototype,"stageWidth",2);U([l({type:Boolean,reflect:!0})],R.prototype,"compact",2);U([x()],R.prototype,"failedUrl",2);R=U([P("ia-av-player-preview")],R);const es=/^(\d{6})\.jpg$/;function Qs(e,t,i,s=oi){const r=`${e}.thumbs/${i}_`;return t.flatMap(o=>{if(!o.startsWith(r))return[];const a=es.exec(o.slice(r.length));return a?[{name:o,seconds:Number(a[1])}]:[]}).sort((o,a)=>o.seconds-a.seconds).map(({name:o,seconds:a},w)=>({start:w===0?0:Math.max(a-s,0),url:Le(e,o)}))}function is(e,t){let i;for(const s of e){if(s.start>t)break;i=s}return i}var ss=Object.defineProperty,rs=Object.getOwnPropertyDescriptor,v=(e,t,i,s)=>{for(var r=s>1?void 0:s?rs(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&ss(t,i,r),r};const os="button, input, .bar, .endscreen",ne=e=>e.composedPath().some(t=>t instanceof Element&&t.matches(".endscreen")),ns=g`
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
  .shuffle .ia-icon,
  .repeat .ia-icon,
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
`,as=g`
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
    --ia-theme-scrubber-thumb-diameter: ${b(nt)}px;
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
`,ls=g`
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
`,hs=g`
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
`,cs=g`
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

  @container (max-width: ${b(Ge-.02)}px) {
    .surface:not(.compact) .buttons button {
      width: 40px;
    }

    .surface.has-end-screen:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${b(Ye-.02)}px) {
    .surface.has-end-screen:not(.compact) .buttons button {
      width: 40px;
    }
  }

  /*
    With the cast button, the full bar has to give up room sooner. These come
    after the rules above, to win over them.
  */
  @container (max-width: ${b(Qe-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 40px;
    }
  }

  @container (max-width: ${b(Xe-.02)}px) {
    .surface.has-cast:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${b(Je-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 36px;
    }
  }

  @container (max-width: ${b(Ze-.02)}px) {
    .surface.has-cast.compact .total {
      display: none;
    }
  }
`,ps=g`
  .endscreen {
    position: absolute;
    inset: 0 0 44px 0;
    box-sizing: border-box;
    padding-bottom: 17px;
    overflow: auto;
    background: rgba(0, 0, 0, 0.7);
    color: var(--av-player-icon-active-color--, #fff);
  }
`,us=g`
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
`;let y=class extends d{constructor(){super(...arguments),this.fullscreenAvailable=!1,this.fullscreen=!1,this.pictureInPictureAvailable=!1,this.pictureInPicture=!1,this.captions=[],this.captionIndex=-1,this.captionText="",this.qualities=[],this.quality=-1,this.thumbnails=[],this.controlsHideDelay=Ut,this.pressDismissed=()=>!1,this.hasEndScreen=!1,this.endScreenShown=!1,this.endScreenOpened=!1,this.endScreenLabel="",this.compact=!1,this.dismissed=!1,this.barFocused=!1,this.scrubAction="seekTo",this.orderButtonsFrom=ri,this.seekHover=new ts(this,()=>!this.compact),this.pointerOnBar=!1,this.press={type:"",onlyCloses:!1,barShown:!0},this.pointerFocused=null,this.resizes=new ResizeObserver(([e])=>{this.compact=e.contentRect.width<We})}get keyRoot(){return this.shadowRoot?.querySelector(".surface")}get settingsIcon(){return Se}get playGlyph(){return this.state.status==="loading"&&!this.compact?m(It):super.playGlyph}get menuButtons(){const e=this.shadowRoot?.querySelector(".cc"),t=super.menuButtons;return e?[...t,e]:t}get menuSections(){const e=super.menuSections;return this.qualities.length>1&&e.unshift(this.qualitySection),this.captions.length&&e.push(this.captionSection),e}get qualitySection(){return{id:"quality",label:n("Quality"),icon:$e,options:this.qualities.map(({index:e,source:t})=>({value:e,label:t.label??`${t.height}p`})),selected:this.quality}}get captionSection(){return{id:"captions",label:n("Captions"),icon:gt,options:[{value:-1,label:n("Off")},...this.captions.map(({label:e},t)=>({value:t,label:e}))],selected:this.captionIndex}}optionAction(e){const{section:t,value:i}=e;return t==="quality"?{type:"setQuality",value:i}:t==="captions"?{type:"setCaption",value:i}:super.optionAction(e)}keyAction(e,t){const i={seek:this.seekStep,volume:this.volumeStep};return Gt(e,t,i,!0)}handleKeyDown(e){this.activity();const t=this.endScreenShown&&this.endScreenOpened;if(e.key==="Escape"&&!this.menuOpen&&t){e.preventDefault(),e.stopPropagation(),this.send({type:"toggleEndScreen"}),this.shadowRoot?.querySelector(".end-button")?.focus();return}e.key!=="Escape"&&ne(e)||super.handleKeyDown(e)}get barHidden(){return this.endScreenShown||this.casting?!1:this.state.status==="idle"?!this.barFocused:this.dismissed}render(){const{status:e}=this.state;return h`
      <div
        class=${k({surface:!0,compact:this.compact,idle:e==="idle"&&!this.endScreenShown&&!this.casting,hidden:this.barHidden,playing:e==="playing","has-end-screen":this.hasEndScreen,"has-cast":this.castAvailable})}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${e==="error"?this.errorTemplate:[this.castingTemplate,this.captionTemplate,this.endScreenTemplate,this.centerTemplate,this.barTemplate,this.previewTemplate,this.endScreenShown?c:this.sleepLeftTemplate,this.endScreenShown?c:this.loopChipTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:c}
    `}get errorTemplate(){return h`<div class="error">
      <span>${n("This video can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${n("Try again")}
      </button>
      ${this.casting?this.castTemplate:c}
      ${this.fullscreen?this.fullscreenTemplate:c}
    </div>`}get castingTemplate(){const e=this.castDevice;if(!this.casting||!e||this.endScreenShown)return c;const t=this.state.status==="loading"&&!this.compact;return h`<div class=${k({casting:!0,busy:t})}>
      ${n(T`Playing on ${e}`)}
    </div>`}get endScreenTemplate(){return h`<div
      class="endscreen"
      part="endscreen"
      role="region"
      aria-label=${this.endScreenLabel}
      ?hidden=${!this.endScreenShown}
    >
      <slot name="endscreen"></slot>
    </div>`}get centerTemplate(){const{status:e,wantsToPlay:t}=this.state,i=e==="idle";return this.endScreenShown?c:this.compact?h`<div class=${k({center:!0,hideable:!i})}>
      ${i?c:this.backTemplate} ${this.bigPlayTemplate(t)}
    </div>`:e==="loading"?this.spinnerTemplate:i&&!this.casting?this.bigPlayTemplate(t):c}get spinnerTemplate(){return h`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`}bigPlayTemplate(e){return h`<button
      type="button"
      class=${k({play:!0,big:!0,pausable:e})}
      aria-label=${e?n("Pause"):n("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get barTemplate(){const e=this.state.duration>=je;return h`<div
      class=${k({bar:!0,long:e})}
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
        ${this.scrubberTemplate} ${this.loopMarksTemplate}
      </div>
      <div class=${k({buttons:!0,"volume-open":this.volumeOpen})}>
        ${this.barStartTemplate}
        <span class="gap"></span>
        ${this.shuffleTemplate} ${this.repeatTemplate}
        ${this.trackCount>1?this.trackButtonsTemplate:c}
        ${this.endButtonTemplate} ${this.castTemplate} ${this.captionsTemplate}
        ${this.settingsTemplate} ${this.pictureInPictureTemplate}
        ${this.fullscreenTemplate}
      </div>
    </div>`}get barStartTemplate(){const{compact:e,endScreenShown:t}=this;return[!e||t?this.playTemplate:c,e?c:this.backTemplate,this.volumeTemplate,!e||!t?this.timeTemplate:c]}get endButtonTemplate(){if(!this.hasEndScreen)return c;const e=this.endScreenShown&&!this.endScreenOpened;return h`<button
      type="button"
      class="end-button"
      aria-label=${this.endScreenLabel}
      aria-pressed=${this.endScreenShown?"true":"false"}
      aria-disabled=${e?"true":"false"}
      @click=${()=>{e||this.send({type:"toggleEndScreen"})}}
    >
      ${m(_e)}
    </button>`}get captionsTemplate(){return this.captions.length?h`<button
      type="button"
      class="cc"
      aria-label=${n("Captions")}
      aria-pressed=${this.captionIndex>=0?"true":"false"}
      @click=${this.toggleCaptionMenu}
    >
      ${m(gt)}
    </button>`:c}toggleCaptionMenu(e){this.menuOpen&&this.menuSection==="captions"?this.closeMenu():this.openMenu(e.currentTarget,"captions")}get captionTemplate(){return this.captionText?h`<div class="captions"><span>${this.captionText}</span></div>`:c}get previewTemplate(){const{pointer:e}=this.seekHover,{duration:t}=this.state;if(!e||!t)return c;const i=e.fraction*t;return h`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${i}
      .url=${is(this.thumbnails,i)?.url}
      .pointerX=${e.x}
      .stageWidth=${e.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`}get pictureInPictureTemplate(){return!this.pictureInPictureAvailable||this.compact?c:h`<button
      type="button"
      class="pip"
      aria-label=${n("Picture in picture")}
      aria-pressed=${this.pictureInPicture?"true":"false"}
      @click=${()=>this.send({type:"togglePictureInPicture"})}
    >
      ${m(Pe)}
    </button>`}get fullscreenTemplate(){return this.fullscreenAvailable?h`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen?n("Exit full screen"):n("Full screen")}
      @click=${()=>this.send({type:"toggleFullscreen"})}
    >
      ${m(this.fullscreen?Ee:Ae)}
    </button>`:c}handleBarBlur(e){const t=e.currentTarget;this.barFocused=t.contains(e.relatedTarget)}get held(){let e=this.shadowRoot?.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return this.menuOpen||this.scrubbing||this.scrubValue!==null||this.pointerOnBar||!!e&&!e.classList.contains("surface")&&!W(e)&&e.matches(":focus-visible")}activity(){this.dismissed=!1,this.armHide()}armHide(){clearTimeout(this.hideTimer),this.state.status==="playing"&&(this.hideTimer=setTimeout(()=>{this.held?this.armHide():this.dismissed=!0},this.controlsHideDelay))}handlePointerDown(e){this.press={type:e.pointerType,onlyCloses:this.dismissedBy===e||this.pressDismissed(e),barShown:!this.barHidden},e.pointerType!=="touch"&&this.activity()}handlePointerMove(e){e.pointerType==="mouse"&&this.activity()}handleClick(e){const{status:t}=this.state;if(t==="error")return;e.composedPath().some(s=>s instanceof Element&&s.matches(os))||this.press.onlyCloses?this.activity():this.press.type==="touch"&&t!=="idle"?this.toggleBar(this.press.barShown):this.send({type:"togglePlay"})}toggleBar(e){if(!e){this.activity();return}clearTimeout(this.hideTimer),this.dismissed=!0}willUpdate(e){if(super.willUpdate(e),this.pointerFocused=this.pointerFocusedButton(),(e.has("compact")||e.has("fullscreen")||e.has("endScreenShown")||e.has("casting"))&&(this.focusedBefore=this.shadowRoot?.activeElement),!e.has("state"))return;const t=e.get("state"),{status:i}=this.state;i!==t?.status&&(this.keepPlayFocused(t?.status),i!=="playing"&&(this.dismissed=!1),i==="error"&&(this.pointerOnBar=!1,this.barFocused=!1,this.seekHover.reset()))}keepPlayFocused(e){const t=this.shadowRoot?.activeElement;e==="idle"&&t?.classList.contains("big")&&(this.restoreFocus=!this.compact),this.state.status==="idle"&&t?.matches(".bar .play")&&(this.restoreFocus=!0)}updated(e){super.updated(e);const t=e.get("state");e.has("state")&&t?.status!==this.state.status&&this.armHide(),this.handOnFocus();const i=this.shadowRoot?.activeElement;this.pointerFocused&&i!==this.pointerFocused&&lt(i)}firstUpdated(){this.keyRoot?.addEventListener("click",ht,!0)}pointerFocusedButton(){const e=this.shadowRoot?.activeElement;return e&&W(e)?e:null}handOnFocus(){const e=this.focusedBefore;if(this.focusedBefore=void 0,!e||e.isConnected||e.matches(Zt))return;const t=e.classList.contains("back")?".back":".play";(this.shadowRoot?.querySelector(t)??this.retryButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.resizes.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizes.disconnect(),clearTimeout(this.hideTimer),this.pointerOnBar=!1,this.barFocused=!1}static get styles(){return[H,hs,as,ns,te,ie,ee,ls,cs,ps,us,g`
        .sleep-left {
          top: 8px;
          right: 8px;
        }

        .loop-chip {
          top: 8px;
          left: 8px;
        }

        .loop-marks {
          --loop-inset--: ${b(nt/2)}px;
        }

        .hidden.playing .sleep-left,
        .hidden.playing .loop-chip {
          opacity: 0;
          pointer-events: none;
        }

        .compact .long .total {
          display: none;
        }
      `]}};v([l({type:Boolean})],y.prototype,"fullscreenAvailable",2);v([l({type:Boolean})],y.prototype,"fullscreen",2);v([l({type:Boolean})],y.prototype,"pictureInPictureAvailable",2);v([l({type:Boolean})],y.prototype,"pictureInPicture",2);v([l({attribute:!1})],y.prototype,"captions",2);v([l({type:Number})],y.prototype,"captionIndex",2);v([l({type:String})],y.prototype,"captionText",2);v([l({attribute:!1})],y.prototype,"qualities",2);v([l({type:Number})],y.prototype,"quality",2);v([l({attribute:!1})],y.prototype,"thumbnails",2);v([l({type:Number,attribute:"controls-hide-delay"})],y.prototype,"controlsHideDelay",2);v([l({attribute:!1})],y.prototype,"pressDismissed",2);v([l({type:Boolean})],y.prototype,"hasEndScreen",2);v([l({type:Boolean})],y.prototype,"endScreenShown",2);v([l({type:Boolean})],y.prototype,"endScreenOpened",2);v([l({type:String})],y.prototype,"endScreenLabel",2);v([x()],y.prototype,"compact",2);v([x()],y.prototype,"dismissed",2);v([x()],y.prototype,"barFocused",2);y=v([P("ia-av-player-video-controls"),L()],y);function Pt(e,t){return e.webkitShowPlaybackTargetPicker?"airplay":e.remote?t?"adapter":"remote":null}function ds(e,t,i){e.addEventListener("webkitplaybacktargetavailabilitychanged",s=>{const{availability:r}=s;t.available(r==="available")},{signal:i}),e.addEventListener("webkitcurrentplaybacktargetiswirelesschanged",()=>t.active(!!e.webkitCurrentPlaybackTargetIsWireless),{signal:i})}function fs(e,t,i,s){const{remote:r}=e;r.addEventListener("connect",()=>i.active(!0),{signal:s}),r.addEventListener("disconnect",()=>i.active(!1),{signal:s}),r.watchAvailability(a=>{s.aborted||i.available(a)}).then(a=>{const w=()=>{r.cancelWatchAvailability(a).catch(()=>{})};s.aborted?w():s.addEventListener("abort",w)},()=>{s.aborted||i.available(t)})}function ms(e,t,i,s){t==="airplay"?ds(e,i,s):t&&fs(e,t==="adapter",i,s)}const gs=/^((audio|video)\/mp4|audio\/(mpeg|mp3))\b/i,bs={length:0,start:()=>0,end:()=>0};class ys extends EventTarget{constructor(t,i){super(),this.preload="none",this.defaultPlaybackRate=1,this.url="",this.position=0,this.length=NaN,this.level=1,this.silent=!1,this.rate=1,this.stopped=!0,this.over=!1,this.ready=!1,this.spent=!1,this.queued=!1,this.request=0,this.rolling=!1,this.devicePaused=!0,this.errorSeen=!1,this.reports=0,this.closed=!1,this.session=t,this.describe=i,t.onState(s=>this.update(s))}get src(){return this.url}set src(t){this.url=t,this.position=0,this.length=NaN,this.over=!1,this.queueLoad()}get currentTime(){return this.position}set currentTime(t){const i=Math.abs(t-this.position)>Vt;this.position=t,this.over=!1,i&&this.ready&&!this.spent&&this.command(()=>this.session.seekTo(t)),this.emitSoon("seeked")}get duration(){return this.length}get paused(){return this.stopped}get ended(){return this.over}get readyState(){return this.ready?HTMLMediaElement.HAVE_METADATA:HTMLMediaElement.HAVE_NOTHING}get buffered(){return bs}get volume(){return this.level}set volume(t){this.level=t,this.command(()=>this.session.setVolume(t)),this.emitSoon("volumechange")}get muted(){return this.silent}set muted(t){this.silent=t,this.command(()=>this.session.setMuted(t)),this.emitSoon("volumechange")}get playbackRate(){return this.rate}set playbackRate(t){this.rate=t,this.ready&&this.command(()=>this.session.setRate?.(t)),this.emitSoon("ratechange")}canPlayType(t){return gs.test(t)?"probably":""}hasAttribute(t){return t==="src"&&!!this.url}removeAttribute(t){t==="src"&&(this.url="",this.request+=1,this.ready=!1,this.position=0,this.length=NaN,this.over=!1,this.command(()=>this.session.pause()))}load(){}play(){return this.stopped=!1,this.over=!1,this.spent?this.queueLoad():this.ready&&this.command(()=>this.session.play()),Promise.resolve()}pause(){this.stopped=!0,this.rolling=!1,this.ready&&this.command(()=>this.session.pause())}close(){this.closed=!0,this.request+=1}command(t){this.closed||t()}emit(t){this.dispatchEvent(new Event(t))}emitSoon(t){queueMicrotask(()=>this.emit(t))}queueLoad(){this.ready=!1,this.spent=!1,this.rolling=!1,this.request+=1,!this.queued&&(this.queued=!0,queueMicrotask(()=>this.sendLoad()))}sendLoad(){if(this.queued=!1,this.closed||!this.url)return;const{request:t}=this,i=!this.stopped,s=this.describe(this.url);this.devicePaused=!0,this.errorSeen=!1,this.session.load(s,i).then(()=>{t===this.request&&this.loaded(i,s.startTime)},()=>{t===this.request&&this.emit("error")})}loaded(t,i){this.ready=!0,this.position=i,this.command(()=>this.session.setRate?.(this.rate)),t===this.stopped&&this.command(()=>this.stopped?this.session.pause():this.session.play()),this.emit("loadedmetadata")}update(t){if(!this.closed&&(this.updateVolume(t),!!this.ready)){if(this.updateDuration(t.duration),t.error)this.fail();else if(t.ended)this.finish();else if(!this.spent){this.reports+=1;const i=this.reports;this.updateTime(t.currentTime),i===this.reports&&this.updatePlaying(t)}}}updateVolume({volume:t,muted:i}){t===this.level&&i===this.silent||(this.level=t,this.silent=i,this.emit("volumechange"))}updateDuration(t){!(t>0)||t===this.length||(this.length=t,this.emit("durationchange"))}updateTime(t){t!==this.position&&(this.position=t,this.emit("timeupdate"))}fail(){this.errorSeen||(this.errorSeen=!0,this.emit("error"))}finish(){this.spent||(this.spent=!0,this.over=!0,this.stopped=!0,this.rolling=!1,this.length>0&&(this.position=this.length),this.emit("ended"))}updatePlaying({paused:t,buffering:i}){t!==this.devicePaused&&(this.devicePaused=t,this.stopped=t,t&&(this.rolling=!1),this.emit(t?"pause":"play"),!t&&i&&this.emit("waiting")),!(t||this.stopped||i!==this.rolling)&&(this.rolling=!i,this.emit(i?"waiting":"playing"))}}class vs{constructor(t){this._kind=null,this.available=!1,this.native=!1,this.connecting=!1,this.generation=0,this.options=t}get kind(){return this._kind}get offered(){return this.available||this.active}get active(){return this.native||!!this.remote}get remoteControlled(){return!!this.remote}get deviceName(){return this.remote?.session.deviceName}get speedAvailable(){return!this.remote||!!this.remote.session.setRate}watch(){this.watcher?.abort();const t=this.options.media(),i=Pt(t,!!this.options.adapter());i!==this._kind&&(this.available=!1),this._kind=i,this.watcher=new AbortController,ms(t,this._kind,{available:s=>{this.available=s,this.options.onUpdate()},active:s=>this.setNative(s)},this.watcher.signal),this.options.onUpdate()}unwatch(){this.watcher?.abort(),this.available=!1,this.setNative(!1)}setNative(t){t!==this.native&&(this.native=t,this.options.onActive(t))}toggle(){if(this.remote){this.stop();return}const t=this.options.media(),i=Pt(t,!!this.options.adapter());i==="airplay"?t.webkitShowPlaybackTargetPicker():i==="remote"?t.remote.prompt().catch(()=>{}):i==="adapter"&&this.connect(this.options.adapter())}async connect(t){if(this.connecting)return;this.connecting=!0;const{generation:i}=this;let s=null;try{s=await t.connect()}catch{i===this.generation&&this.options.onFail()}finally{this.connecting=!1}s&&(i!==this.generation?s.end():this.start(s))}start(t){const i=new ys(t,this.options.describe);this.remote=i,this.watcher?.abort(),t.onEnd(()=>{this.remote===i&&this.stop({endSession:!1})}),this.options.onStart(i),this.options.onActive(!0,t.deviceName)}stop({endSession:t=!0}={}){this.generation+=1;const{remote:i}=this;i&&(this.remote=void 0,i.close(),t&&i.session.end(),this.options.onStop(),this.watch(),this.options.onActive(!1,i.session.deviceName))}cancel(){this.stop(),this.unwatch()}}class xs{constructor(t){this.videoActive=!1,this.lastActive=!1,this.options=t,this.video=t.video,this.video.addEventListener("webkitbeginfullscreen",()=>{this.videoActive=!0,this.sync()}),this.video.addEventListener("webkitendfullscreen",()=>{this.videoActive=!1,this.sync()}),this.video.addEventListener("pause",()=>{this.video.paused&&this.pending?.abort()})}get supported(){return!!(this.options.stage()??document.documentElement).requestFullscreen||!!this.video.webkitEnterFullscreen}get active(){if(this.videoActive)return!0;const t=this.options.stage(),i=t?.getRootNode();return!!t&&i?.fullscreenElement===t}sync(){const{active:t}=this;t!==this.lastActive&&(this.lastActive=t,this.options.onChange(t))}async toggle(){try{this.active?await this.exit():await this.enter()}catch{}}leaveVideo(){this.videoActive&&this.video.webkitExitFullscreen?.()}leave(){this.pending?.abort(),this.active?this.toggle():this.sync()}async exit(){if(this.videoActive){this.video.webkitExitFullscreen?.();return}try{await document.exitFullscreen()}finally{this.sync()}}async enter(){const t=this.options.stage();t?.requestFullscreen?await t.requestFullscreen():this.video.webkitEnterFullscreen&&this.enterVideo()}enterVideo(){if(this.pending?.abort(),this.video.readyState!==HTMLMediaElement.HAVE_NOTHING){this.video.webkitEnterFullscreen?.();return}this.pending=new AbortController,this.video.addEventListener("loadedmetadata",()=>{try{this.video.webkitEnterFullscreen?.()}catch{}},{once:!0,signal:this.pending.signal}),this.options.play()}}const ws=2,Ts=.5,K=(e,t)=>Math.max(t?Math.min(e,t):e,0);class ks{constructor(){this.minSeconds=ws,this._range=null,this._armed=!1}get range(){return this._range&&{...this._range}}get armed(){return this._armed&&this._range?.end!=null}markStart(t,i){const s=this._range?.end??null,r=K(t,i);s!==null&&r<s?this.fit(r,s,i,t):this.replace({start:r,end:null},!1)}markEnd(t,i){this.fit(this._range?.start??0,t,i,t)}set(t,i,s,r){this.fit(t,i,s,r)}clear(){this.replace(null,!1)}clampTo(t){const i=this._range;if(!i||!t)return!1;if(i.start>=t)return this.clear(),!0;if(i.end===null||i.end<=t)return!1;const s=this._armed;return this.fit(i.start,t,t,0),this._armed=s,!0}moved(t){const i=this._range?.end;this._armed=i!=null&&t<i}report(t){const i=this._range?.end;return i==null?null:(t<i&&(this._armed=!0),this._armed?i-t:null)}fit(t,i,s,r){let o=K(Math.min(t,i),s),a=K(Math.max(t,i),s);a-o<this.minSeconds&&(a=K(o+this.minSeconds,s),o=K(a-this.minSeconds,s)),this.replace({start:o,end:a},r<=a+Ts)}replace(t,i){this._range=t,this._armed=i}}const ct="video/ogg",Ss=`${ct}; codecs="theora"`,Et=e=>e.mimetype.startsWith(ct),At=(e,t)=>Math.min(Math.max(e,0),t),Ct=e=>JSON.stringify(e.sources.map(t=>t.url)),Ot=(e,t)=>!!t&&e.id===t.id&&Ct(e)===Ct(t);class $s{constructor(t,i){this.unmuteVolume=Be,this.order=new fi,this.sleep=new bi,this.loop=new ks,this.listeners=new AbortController,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.failedSources=new Set,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this.requestedTime=0,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=t,this.options=i,t.volume=Bt,this.lastVolume=this.volumeKey,this.listen()}listen(){const t={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>{this.clampLoop(),this.changed()},progress:()=>this.changed(),timeupdate:()=>{this.runLoop()||this.timeChanged()},seeking:()=>this.handleSeeking(),seeked:()=>this.timeChanged(),volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()},{signal:i}=this.listeners;for(const s of["playing","pause","waiting","timeupdate","ratechange","seeked"])this.media.addEventListener(s,()=>this.countListening(),{signal:i});for(const[s,r]of Object.entries(t))this.media.addEventListener(s,r,{signal:i})}setMedia(t,{keepVolume:i=!1}={}){const s=this.media;if(t===s)return;const r=this.currentTime;this.listeners.abort(),s.pause(),this.resetPreload(),this.clearSource(),this.sleep.rebase(),this.media=t,this.listeners=new AbortController,i||(t.volume=s.volume,t.muted=s.muted),this.lastVolume=this.volumeKey,this.applyRate(),this.listen(),this.rolling=!1,this.failed=!1,this.index>=0&&this.moveSource(r),this.changed()}moveSource(t){this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback()}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:t}=this.media;return this.index<0?0:Number.isFinite(t)&&t>0?t:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:t}=this.media,i=this.currentTime;for(let s=0;s<t.length;s+=1)if(t.start(s)<=i&&i<=t.end(s))return t.end(s);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(t){Number.isFinite(t)&&(this.media.volume=At(t,1),this.changed())}get muted(){return this.media.muted}set muted(t){this.media.muted=t,this.changed()}get playbackRate(){return this._rate}set playbackRate(t){t>0&&(this._rate=t,this.applyRate(),this.changed())}get shuffle(){return this.order.shuffle}set shuffle(t){t!==this.order.shuffle&&(this.order.shuffle=t,this.changed(),this.options.emit("shufflechange",{shuffle:t}))}get repeat(){return this.order.repeat}set repeat(t){t!==this.order.repeat&&(this.order.repeat=t,this.changed(),this.options.emit("repeatchange",{repeat:t}))}get sleepTimer(){return this.sleep.setting}get sleepTimerRemaining(){if(this.sleep.setting!=="track"){const i=this.sleep.remaining;return i===null?null:Math.max(i,0)}const{duration:t}=this;return t?Math.max(t-this.currentTime,0)/this.speed:null}setSleepTimer(t){t!==null&&!Yt(t)||t===null&&this.sleep.setting===null||(this.sleep.set(t),this.countListening(),this.changed(),this.options.emit("sleeptimerchange",{sleepTimer:t,reason:t===null?"cancelled":"set"}))}get loopRange(){return this.loop.range}get loopMinSeconds(){return this.loop.minSeconds}set loopMinSeconds(t){t>0&&(this.loop.minSeconds=t)}markLoopStart(){this.index<0||(this.loop.markStart(this.currentTime,this.duration),this.loopChanged("set"))}markLoopEnd(){this.index<0||(this.loop.markEnd(this.currentTime,this.duration),this.loopChanged("set"))}setLoop(t,i){this.index<0||!Number.isFinite(t)||!Number.isFinite(i)||(this.loop.set(t,i,this.duration,this.currentTime),this.loopChanged("set"))}clearLoop(t="cleared"){this.loop.range&&(this.loop.clear(),t==="trackchange"?this.emitLoop(t):this.loopChanged(t))}clampLoop(){this.loop.clampTo(this.duration)&&this.emitLoop(this.loop.range?"set":"cleared")}loopChanged(t){this.changed(),this.emitLoop(t),this.runLoop()}emitLoop(t){this.options.emit("loopchange",{loop:this.loop.range,reason:t})}get looping(){return(this.options.canLoop?.()??!0)&&this.sleep.setting!=="track"}runLoop(){if(clearTimeout(this.loopTimer),this.between||this.media.paused||!this.wantsToPlay)return!1;if(!this.looping)return this.loop.moved(this.media.currentTime),!1;const t=this.loop.report(this.media.currentTime);if(t===null)return!1;if(t<=0)return this.wrapLoop(),!0;const i=t/this.speed;if(this.rolling&&i<ni){const s=Math.max(i*1e3,ai);this.loopTimer=setTimeout(()=>this.runLoop(),s)}return!1}wrapLoop(){const{start:t}=this.loop.range;this.sleep.count(this.media.currentTime,this.speed),this.sleep.rebase(),this.loop.moved(t),this.moveTo(t),this.options.onSeek?.(),this.timeChanged()}get speed(){return this.options.playingSpeed?.()??this._rate}get between(){return this.index<0||this.pendingSeek!==null||!!this.media.seeking}countListening(){if(this.media.ended)return;if(this.between){this.sleep.rebase();return}const t=this.sleep.count(this.media.currentTime,this.speed);this.media.paused&&this.sleep.rebase(),t&&(this.sleep.set(null),this.pause(),this.announceSleep())}announceSleep(){this.options.emit("sleeptimerchange",{sleepTimer:null,reason:"fired"})}get canGoNext(){return this.order.hasNext}get initialTrackId(){return this._initialTrackId}set initialTrackId(t){this._initialTrackId=t,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(t){this._startTime=t>0?t:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const t=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(t,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,sourceIndex:this.sourceIndex,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(t){const i=this._tracks,s=this.currentTrack;if(this._tracks=t,this.order.setItems(t),!(t.length===i.length&&t.every((o,a)=>Ot(o,i[a])))){const o=t.findIndex(a=>a.id===s?.id);s&&o>=0&&Ot(s,t[o])?this.index=o:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.clearLoop("trackchange"),this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.options.onMove?.(),this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(t){if(this.index<0||!Number.isFinite(t))return;const i=At(t,this.duration||Number.MAX_SAFE_INTEGER);!this.between&&!this.media.paused&&this.sleep.count(this.media.currentTime,this.speed),this.sleep.rebase(),this.commands+=1,this.finished=!1,this.startSpent=!0,this.options.onMove?.(),this.loop.moved(i),this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=i:(this.pendingSeek=null,this.moveTo(i)),this.options.onSeek?.(),this.timeChanged()}seekBy(t){this.seekTo(this.currentTime+t)}select(t,i=!0){const s=this._tracks[t];s&&(!this.startSpent&&t!==this.index&&this.order.start(s.id),this.show(t,i))}show(t,i){if(this.startSpent=!0,this.commands+=1,t===this.index){i&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=i,i||this.media.pause(),this.load(t,"user"),i&&this.startPlayback(),this.changed()}next(){const t=this.order.next();t!==void 0&&this.goTo(t)}previous(){const t=this.order.previous();if(t!==void 0){this.goTo(t);return}this.seekTo(0),this.play()}goTo(t){const i=this.indexOf(t);if(i!==this.index){this.show(i,!0);return}this.seekTo(0),this.play()}indexOf(t){return this._tracks.findIndex(i=>i.id===t)}playable(t){const s=t.mimetype===ct&&this.media instanceof HTMLVideoElement?Ss:t.mimetype;return this.media.canPlayType(s)!==""}firstPlayable(){return(this.currentTrack?.sources??[]).findIndex((i,s)=>!this.failedSources.has(s)&&this.playable(i))}startingSource(){const t=this.preferredHeight,i=t?this.currentTrack?.sources.findIndex(s=>s.height===t&&this.playable(s))??-1:-1;return i>=0?i:this.firstPlayable()}get qualities(){const t=(this.currentTrack?.sources??[]).map((r,o)=>({source:r,index:o})).filter(({source:r,index:o})=>!this.failedSources.has(o)&&this.playable(r)),i=t.every(({source:r})=>Et(r)),s=new Map;for(const r of t){const{height:o}=r.source;!o||s.has(o)||(i||!Et(r.source))&&s.set(o,r)}return[...s.values()].sort((r,o)=>r.source.height-o.source.height)}selectQuality(t){const i=this.currentTrack?.sources[t];return!i||!this.playable(i)||(this.preferredHeight=i.height,t===this.sourceIndex)?!1:(this.commands+=1,this.switchSource(t),!0)}switchSource(t){const i=this.currentTime,s=!this.wantsToPlay&&(this.status!=="idle"||i>0);this.sleep.rebase(),this.sourceIndex=t,this.failedSources.delete(t),this.failed=!1,this.rolling=!1,s&&(this.restorePreload??=this.media.preload,this.media.preload="metadata"),this.setSource(),this.pendingSeek=i||null,s&&this.media.load(),this.wantsToPlay&&this.startPlayback(),this.changed()}resetPreload(){this.restorePreload!==void 0&&(this.media.preload=this.restorePreload,this.restorePreload=void 0)}load(t,i){const{id:s}=this._tracks[t];this.sleep.rebase(),i==="initial"&&!this.startSpent?this.order.start(s):this.order.jump(s),this.index=t,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.pendingSeek=i==="initial"&&!this.startSpent&&this._startTime||null,this.clearLoop("trackchange"),this.resetPreload(),this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0?this.setSource():this.clearSource(),this.options.onMove?.();const r=this._tracks[t];this.options.emit("trackchange",{track:r,index:t,reason:i})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){this.sleep.rebase();const t=this.pendingSeek;this.failed=!1,this.rolling=!1,this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0||!this.wantsToPlay)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(t=>{t?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const t=this.currentTrack;t&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:t}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.options.onMove?.(),this.changed())}moveTo(t){this.requestedTime=t,this.media.currentTime=t}handleSeeking(){Math.abs(this.media.currentTime-this.requestedTime)<=Vt||(this.finished=!1,this.sleep.rebase(),this.loop.moved(this.media.currentTime),this.options.onMove?.(),this.changed())}handlePlaying(){this.rolling=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.changed();const t=this.currentTrack;this.announcedStart||!t||(this.announcedStart=!0,this.options.emit("trackstarted",{track:t,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const t=this.currentTrack;if(!t||!this.wantsToPlay)return;const i=this.index;if(this.looping&&this.loop.armed){this.wrapLoop(),this.startPlayback();return}const s=this.sleep.trackEnded(this.media.currentTime,this.speed);s&&this.sleep.set(null);const{commands:r}=this;if(this.options.emit("trackended",{track:t,index:i}),s){this.fallAsleep(t);return}if(r!==this.commands||this.currentTrack?.id!==t.id){this.settleAfterEnd();return}const o=this.order.advance();o.type==="replay"?this.replay():o.type==="play"?(this.load(this.indexOf(o.id),"auto"),this.startPlayback(),this.changed()):(this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),o.over&&this.options.emit("playlistended",void 0))}fallAsleep(t){const i=this.currentTrack?.id===t.id;this.pause(),this.rolling=!1,i&&this.media.ended&&(this.finished=!0),this.changed(),this.announceSleep(),i&&this.repeat==="off"&&!this.order.hasNext&&this.options.emit("playlistended",void 0)}replay(){this.sleep.rebase(),this.announcedStart=!1,this.options.onMove?.(),this.loop.moved(0),this.moveTo(0),this.options.onSeek?.(),this.startPlayback(),this.timeChanged()}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const t=this.currentTime;this.sleep.rebase(),this.failedSources.add(this.sourceIndex);const i=this.firstPlayable();if(i<0){this.pendingSeek=t||null,this.fail();return}this.sourceIndex=i,this.rolling=!1,this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback(),this.changed()}get pictureMissing(){const t=this.currentTrack?.sources[this.sourceIndex];return this.media instanceof HTMLVideoElement&&this.media.videoWidth===0&&!!t?.mimetype.startsWith("video/")}handleMissingPicture(){this.handleError(),this.failed&&this.clearSource()}handleMetadata(){if(this.pictureMissing){this.handleMissingPicture();return}this.pendingSeek!==null&&(this.moveTo(this.pendingSeek),this.pendingSeek=null,this.sleep.rebase()),this.resetPreload(),this.clampLoop(),this.changed()}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:t,muted:i}=this.media;this.options.emit("volumechange",{volume:t,muted:i})}handleRateChange(){const{playbackRate:t}=this.media;t===this.lastRate||!(t>0)||(this.lastRate=t,this._rate=t,this.changed(),this.options.emit("ratechange",{playbackRate:t}))}timeChanged(){this.changed();const{currentTime:t,duration:i}=this;this.options.emit("timeupdate",{currentTime:t,duration:i})}changed(){this.options.onChange();const t=this.status;t!==this.lastStatus&&(this.lastStatus=t,this.options.emit("statuschange",{status:t}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(t){this.applyVolume(t,t>(this.muted?0:this.volume))}stepVolume(t){this.applyVolume(this.volume+t,t>0)}applyVolume(t,i){this.volume=Math.round(t*100)/100,i&&(this.muted=!1)}}function _s(e=[]){return e.flatMap(t=>{if(!t.src)return[];try{return[{...t,src:new URL(t.src,document.baseURI).href}]}catch{return[]}})}const Rt=e=>e?[{src:e}]:[];function Ps(e,t){const i=[e?.artwork,Rt(e?.posterUrl),t.artwork,Rt(t.artworkUrl)];return{title:e?.title??"",artist:e?.artist||t.artist||void 0,album:e?.album||t.album||void 0,artwork:i.map(_s).find(s=>s.length)??[]}}function Mt({sizes:e=""}){const t=[...e.matchAll(/(\d+)x(\d+)/gi)].map(([,i,s])=>Number(i)*Number(s));return Math.max(0,...t)}function Es(e=[]){return[...e].sort((t,i)=>Mt(i)-Mt(t))[0]}let Q=null;function A(e,t){try{navigator.mediaSession.setActionHandler(e,t)}catch{}}const As=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class Cs{constructor(t){this.id=Symbol("av-media-session"),this.handlers=t}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return Q===this.id}claim(t){if(!this.available)return;const i=Q!==null&&!this.isOwner;Q=this.id,i&&this.clearPosition(),this.update(t),navigator.mediaSession.playbackState="playing"}update(t){if(!this.isOwner)return;const{title:i,artist:s,album:r,artwork:o,multiTrack:a}=t;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:i,artist:s??"",album:r??"",artwork:o??[]})),this.setHandlers(a,t.seekSeconds)}setHandlers(t,i){const{play:s,pause:r,seekTo:o,seekBy:a,previous:w,next:ae}=this.handlers;A("play",()=>s()),A("pause",()=>r()),A("seekto",pt=>{pt.seekTime!==void 0&&o(pt.seekTime)}),A("previoustrack",t?()=>w():null),A("nexttrack",t?()=>ae():null),A("seekbackward",t?null:()=>a(-i)),A("seekforward",t?null:()=>a(i))}setPlaying(t){this.isOwner&&(navigator.mediaSession.playbackState=t?"playing":"paused")}setPosition(t,i,s){this.isOwner&&[t,i,s].every(Number.isFinite)&&(!(t>0)||!(s>0)||navigator.mediaSession.setPositionState?.({duration:t,position:Math.min(Math.max(i,0),t),playbackRate:s}))}clearPosition(){this.isOwner&&navigator.mediaSession.setPositionState?.()}release(){if(this.isOwner&&(this.clearPosition(),Q=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const t of As)A(t,null)}}}const et="picture-in-picture";class Os{constructor(t,i){this._active=!1,this.video=t,this.onChange=i,t.addEventListener("enterpictureinpicture",()=>this.set(!0)),t.addEventListener("leavepictureinpicture",()=>this.set(!1)),t.addEventListener("webkitpresentationmodechanged",()=>this.set(this.video.webkitPresentationMode===et))}get supported(){return this.standard||this.webkit}get active(){return this._active}async toggle(){try{this.standard?await this.toggleStandard():this.webkit&&this.video.webkitSetPresentationMode?.(this.active?"inline":et)}catch{}}get standard(){return!!document.pictureInPictureEnabled&&!!this.video.requestPictureInPicture}get webkit(){return!!this.video.webkitSupportsPresentationMode?.(et)}async toggleStandard(){this.active?await document.exitPictureInPicture():await this.video.requestPictureInPicture()}set(t){t!==this._active&&(this._active=t,this.onChange(t))}}function Rs(e,t){const i=new URL(e),s=i.search.slice(1).split("&").filter(r=>r&&r.split("=")[0]!=="start");return t!==void 0&&Number.isFinite(t)&&s.push(`start=${Math.max(0,Math.floor(t))}`),i.search=s.join("&"),i.href}var Ms=Object.defineProperty,Ls=Object.getOwnPropertyDescriptor,u=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ls(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Ms(t,i,r),r};const Is=[],Ns=[],Bs=["albumTitle","artist","artwork","artworkUrl","backSeconds"];let p=class extends M{constructor(){super(),this.autoplay=!1,this.backSeconds=it,this.seekStep=Dt,this.volumeStep=Ft,this.playbackRates=qt,this.controlsHideDelay=Ut,this.transcriptOpen=!1,this._shuffle=!1,this._repeat="off",this._noShuffle=!1,this._noRepeat=!1,this.sleepTimerMinutes=Ht,this._noSleepTimer=!1,this._noLoop=!1,this._externalTracks=null,this.refocusRows=!1,this.endScreenFilled=!1,this.endScreenOpened=!1,this.endScreenReported=!1,this.loadTimedText=oe,this.loadTranscript=e=>this.loadTimedText(e),this.announcement="",this.captionText="",this.autoplayTried=!1,this.audio=Object.assign(document.createElement("audio"),{preload:"none"}),this.video=Object.assign(document.createElement("video"),{preload:"none",playsInline:!0}),this._mediaType="audio",this.fullscreenControl=new xs({video:this.video,stage:()=>this.stage,play:()=>this.play(),onChange:e=>{this.requestUpdate(),this.emit("fullscreenchange",{active:e})}}),this.pipControl=new Os(this.video,e=>{this.requestUpdate(),this.emit("pictureinpicturechange",{active:e})}),this.captions=new ji({video:this.video,track:()=>this.mediaType==="video"?this.currentTrack:void 0,load:e=>this.loadTimedText(e),onText:e=>{this.captionText=e},onChange:e=>{this.requestUpdate(),this.emit("captionchange",{caption:e})},onFail:()=>{this.announcement=n("Captions couldn't be loaded.")}}),this.controller=new $s(this.audio,{emit:(e,t)=>this.handleControllerEvent(e,t),onChange:()=>{this.captions.sync(),this.syncEndScreen(),this.requestUpdate()},onMove:()=>{this.endScreenOpened=!1},onSeek:()=>this.updatePosition(),playingSpeed:()=>this.casts.speedAvailable?this.playbackRate:1,canLoop:()=>!this.casts.remoteControlled}),this.casts=new vs({adapter:()=>this.castAdapter,media:()=>this.localMedia,describe:e=>this.castMedia(e),onStart:e=>{this.pictureInPicture&&this.pipControl.toggle(),this.moveTo(e)},onStop:()=>{this.controller.pause(),this.moveTo(this.localMedia)},onActive:(e,t)=>{this.announceCast(e,t),this.requestUpdate(),this.emit("castchange",{active:e,deviceName:t})},onUpdate:()=>this.requestUpdate(),onFail:()=>{this.announcement=n("Couldn't connect to the device.")}}),this.mediaSession=new Cs({play:()=>this.play(),pause:()=>this.pause(),seekTo:e=>this.seekTo(e),seekBy:e=>this.seekBy(e),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:e=>this.seekBy(e),seekTo:e=>this.seekTo(e),scrubTo:e=>{this.seekTo(e),this.play()},seekToPercent:e=>{this.duration&&this.seekTo(this.duration*e/100)},setVolume:e=>this.controller.adjustVolume(e),changeVolume:e=>this.controller.stepVolume(e),setRate:e=>{this.playbackRate=e},toggleFullscreen:()=>{this.toggleFullscreen()},togglePictureInPicture:()=>{this.togglePictureInPicture()},toggleCaptions:()=>this.captions.toggle(),toggleEndScreen:()=>this.toggleEndScreen(),toggleCast:()=>this.casts.toggle(),setCaption:e=>this.selectCaption(e),setQuality:e=>this.selectQuality(e),setShuffle:e=>this.chooseShuffle(!!e),setRepeat:e=>this.chooseRepeat(I[e]),setSleepTimer:e=>this.chooseSleepTimer(e),markLoopStart:()=>this.markLoopStart(),markLoopEnd:()=>this.markLoopEnd(),clearLoop:()=>this.clearLoop()};for(const e of[this.audio,this.video])e.setAttribute("x-webkit-airplay","allow");this.attachMedia(this.audio);for(const e of["loadedmetadata","resize","emptied"])this.video.addEventListener(e,()=>this.requestUpdate())}get shuffle(){return this.controller.shuffle}set shuffle(e){this._shuffle=!!e,this.applyOrder()}get repeat(){return this.controller.repeat}set repeat(e){this._repeat=I.includes(e)?e:"off",this.applyOrder()}get noShuffle(){return this._noShuffle}set noShuffle(e){this._noShuffle=!!e,this.applyOrder()}get noRepeat(){return this._noRepeat}set noRepeat(e){this._noRepeat=!!e,this.applyOrder()}get noSleepTimer(){return this._noSleepTimer}set noSleepTimer(e){this._noSleepTimer=!!e,this._noSleepTimer&&this.controller.setSleepTimer(null)}get noLoop(){return this._noLoop}set noLoop(e){this._noLoop=!!e,this._noLoop&&this.controller.clearLoop()}get loopMinSeconds(){return this.controller.loopMinSeconds}set loopMinSeconds(e){this.controller.loopMinSeconds=e}get externalTracks(){return this._externalTracks}set externalTracks(e){const t=this.external;this._externalTracks=e??null,t!==this.external&&(this.external?this.enterExternal():this.syncEndScreen())}applyOrder(){this.controller.shuffle=this._shuffle&&!this._noShuffle,this.controller.repeat=this._noRepeat?"off":this._repeat}chooseShuffle(e){this.shuffle=e,this.announcement=e?n("Shuffle on"):n("Shuffle off")}chooseRepeat(e){this.repeat=e,this.announcement={off:n("Repeat off"),all:n("Repeating all tracks"),one:n("Repeating this track")}[e]}chooseSleepTimer(e){e===rt?this.setSleepTimer("track"):this.setSleepTimer(e===st?null:e)}get sleepTimer(){return this.controller.sleepTimer}get sleepTimerRemaining(){return this.controller.sleepTimerRemaining}setSleepTimer(e){this.noSleepTimer||this.external||this.controller.setSleepTimer(e)}noteHeldLoop(){if(this.sleepTimer!=="track"||this.loopRange?.end==null)return;const e=n("The loop won't run until that sleep timer is off.");this.announcement=`${this.announcement}. ${e}`}announceSleepTimer({sleepTimer:e,reason:t}){t==="fired"?this.announcement=n("Sleep timer ended. Playback paused."):e===null?this.announcement=n("Sleep timer off"):e==="track"?this.announcement=n("Sleep timer set for the end of the track"):e===1?this.announcement=n("Sleep timer set for 1 minute"):this.announcement=n(T`Sleep timer set for ${e} minutes`),t==="set"&&this.noteHeldLoop()}get loopRange(){return this.controller.loopRange}setLoop(e,t){this.noLoop||this.external||this.controller.setLoop(e,t)}markLoopStart(){this.noLoop||this.external||this.controller.markLoopStart()}markLoopEnd(){this.noLoop||this.external||this.controller.markLoopEnd()}clearLoop(){this.controller.clearLoop()}announceLoop({loop:e,reason:t}){if(t!=="trackchange")if(!e)this.announcement=n("Loop cleared");else if(e.end===null){const i=B(e.start);this.announcement=n(T`Loop start set at ${i}`)}else{const i=B(e.start),s=B(e.end);this.announcement=n(T`Looping ${i} to ${s}`),this.noteHeldLoop()}}get loopControls(){return{loopAvailable:!this.noLoop&&this.tracks.length>0&&!this.casts.remoteControlled,loopRange:this.loopRange}}get orderControls(){return{shuffle:this.shuffle,shuffleAvailable:!this.noShuffle&&this.tracks.length>1,repeat:this.repeat,repeatAvailable:!this.noRepeat&&this.tracks.length>0}}get localMedia(){return this.mediaType==="video"?this.video:this.audio}moveTo(e){this.attachMedia(e),this.controller.setMedia(e,{keepVolume:!0})}castMedia(e){const{title:t,artist:i,album:s,artwork:r}=this.trackDescription;return{url:new URL(e,location.href).href,mimetype:this.currentTrack?.sources.find(o=>o.url===e)?.mimetype??"",title:t,artist:i,album:s,imageUrl:Es(r)?.src,startTime:this.currentTime}}announceCast(e,t){if(e){if(this.announcement=t?n(T`Connected to ${t}.`):n("Connected to another device."),this.loopRange&&this.casts.remoteControlled){const i=n("The loop won't run while playing there.");this.announcement=`${this.announcement} ${i}`}}else this.announcement=t?n(T`Stopped playing on ${t}.`):n("Stopped playing on another device.")}get casting(){return this.casts.active}attachMedia(e){this.mediaListeners?.abort(),this.mediaListeners=new AbortController;const{signal:t}=this.mediaListeners;e.addEventListener("play",()=>{this.external&&this.pause()},{signal:t}),e.addEventListener("playing",()=>{this.external||this.mediaSession.claim(this.sessionInfo)},{signal:t});for(const i of["playing","durationchange","seeking","seeked","ratechange"])e.addEventListener(i,()=>this.updatePosition(),{signal:t})}get mediaType(){return this._mediaType}set mediaType(e){const t=e==="video"?"video":"audio";t!==this._mediaType&&(this.leaveScreenModes(),this.casts.cancel(),this._mediaType=t,this.endScreenFilled=!1,this.endScreenOpened=!1,this.attachMedia(this.localMedia),this.controller.setMedia(this.localMedia),this.isConnected&&this.casts.watch())}get fullscreen(){return this.fullscreenControl.active}get pictureInPicture(){return this.pipControl.active}toggleFullscreen(){return this.mediaType!=="video"||this.external?Promise.resolve():this.fullscreenControl.toggle()}togglePictureInPicture(){return this.mediaType!=="video"||this.external||this.casts.remoteControlled?Promise.resolve():this.pipControl.toggle()}leaveScreenModes(){this.fullscreenControl.leave(),this.pictureInPicture&&this.pipControl.toggle()}get external(){return!!this._externalTracks}enterExternal(){this.refocusRows=!!(this.shadowRoot?.activeElement??this.querySelector(":focus")),this.announcement="",this.endScreenOpened=!1,this.transcriptOpen=!1,this.casts.stop(),this.controller.setSleepTimer(null),this.pause(),this.mediaSession.release(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.controls?.dismiss(),this.leaveScreenModes()}async focusRows(){const e=this.playlist;e&&(await e.updateComplete,e.shadowRoot.activeElement||e.focusFirstRow())}get tracks(){return this.controller.tracks}set tracks(e){this.controller.setTracks(e??[]),this.refreshMediaSession()}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(e){this.controller.initialTrackId=e}get startTime(){return this.controller.startTime}set startTime(e){this.controller.startTime=e}get volume(){return this.controller.volume}set volume(e){this.controller.volume=e}get muted(){return this.controller.muted}set muted(e){this.controller.muted=e}get playbackRate(){return this.controller.playbackRate}set playbackRate(e){this.controller.playbackRate=e}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(e){this.controller.unmuteVolume=e}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:e=!1}={}){const t=new URL(this.shareUrl||location.href,location.href);return Rs(t.href,e?this.currentTime:void 0)}play(){this.external||(this.announcement="",this.controller.play())}pause(){this.controller.pause()}togglePlay(){this.external||(this.announcement="",this.controller.togglePlay())}seekTo(e){this.controller.seekTo(e)}seekBy(e){this.controller.seekBy(e)}selectTrack(e,{play:t=!0}={}){this.external||(this.announcement="",this.controller.select(this.tracks.findIndex(i=>i.id===e),t))}selectCaption(e){this.announcement="",this.captions.select(e)}selectQuality(e){if(this.announcement="",!this.controller.selectQuality(e))return;const t=this.currentTrack.sources[e];this.emit("qualitychange",{source:t})}next(){this.external||(this.announcement="",this.controller.next())}previous(){this.external||(this.announcement="",this.controller.previous())}render(){const e=this.controller.state,t=this.orderControls,i=this.loopControls,s=this.mediaType==="video",r=s?n("Video player"):n("Audio player"),o=this.externalTracks;return h`
      ${s?c:this.audio}
      <section role="region" aria-label=${this.label??r}>
        <div class="external" ?hidden=${!o}>
          <slot name="external"></slot>
        </div>
        ${s?this.stageTemplate(e,t,i):this.audioControlsTemplate(e,t,i)}
        ${this.transcriptTemplate(e)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${o??this.tracks}
          .currentIndex=${o?this.externalIndex:e.trackIndex}
          .unknownLength=${o?ze:""}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${s?c:this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `}audioControlsTemplate(e,t,i){return h`<ia-av-player-audio-controls
      ?hidden=${this.external}
      exportparts="pill, menu"
      .state=${e}
      .trackCount=${this.tracks.length}
      .canGoNext=${this.controller.canGoNext}
      .shuffle=${t.shuffle}
      .shuffleAvailable=${t.shuffleAvailable}
      .repeat=${t.repeat}
      .repeatAvailable=${t.repeatAvailable}
      .sleepTimerAvailable=${!this.noSleepTimer&&this.tracks.length>0}
      .sleepTimer=${this.sleepTimer}
      .sleepTimerLeft=${this.sleepTimerRemaining}
      .sleepTimerMinutes=${this.sleepTimerMinutes}
      .loopAvailable=${i.loopAvailable}
      .loopRange=${i.loopRange}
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
    ></ia-av-player-audio-controls>`}transcriptTemplate(e){return h`<ia-av-player-transcript
      part="transcript"
      ?hidden=${this.external}
      .url=${this.currentTrack?.transcriptUrl}
      .label=${this.transcriptLabel??n("Transcript")}
      .open=${this.transcriptOpen&&!this.external}
      .currentTime=${e.currentTime}
      .duration=${e.duration}
      .load=${this.loadTranscript}
      @transcripttoggle=${this.handleTranscriptToggle}
      @transcriptpick=${this.handleTranscriptPick}
      @transcripterror=${this.handleTranscriptError}
    ></ia-av-player-transcript>`}handleTranscriptToggle(e){this.announcement="",this.transcriptOpen=e.detail.open,this.emit("transcripttoggle",e.detail)}handleTranscriptPick(e){this.announcement="";const t=this.mediaType==="video"?"seekTo":"scrubTo";this.actions[t](e.detail.seconds)}handleTranscriptError(){this.announcement=n("The transcript couldn't be loaded.")}stageTemplate(e,t,i){const s=this.casts.remoteControlled;return h`<div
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
        .canGoNext=${this.controller.canGoNext}
        .shuffle=${t.shuffle}
        .shuffleAvailable=${t.shuffleAvailable}
        .repeat=${t.repeat}
        .repeatAvailable=${t.repeatAvailable}
        .sleepTimerAvailable=${!this.noSleepTimer&&this.tracks.length>0}
        .sleepTimer=${this.sleepTimer}
        .sleepTimerLeft=${this.sleepTimerRemaining}
        .sleepTimerMinutes=${this.sleepTimerMinutes}
        .loopAvailable=${i.loopAvailable}
        .loopRange=${i.loopRange}
        .backSeconds=${this.backSeconds}
        .seekStep=${this.seekStep}
        .volumeStep=${this.volumeStep}
        .playbackRates=${this.playbackRates}
        .controlsHideDelay=${this.controlsHideDelay}
        .fullscreenAvailable=${this.fullscreenControl.supported}
        .fullscreen=${this.fullscreen}
        .pictureInPictureAvailable=${this.pipControl.supported&&!s}
        .pictureInPicture=${this.pictureInPicture}
        .captions=${(s?void 0:this.currentTrack?.captions)??Is}
        .captionIndex=${this.captions.index}
        .captionText=${s?"":this.captionText}
        .speedAvailable=${this.casts.speedAvailable}
        .castAvailable=${this.casts.offered}
        .casting=${this.casting}
        .castDevice=${this.casts.deviceName}
        .airPlay=${this.casts.kind==="airplay"}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(e.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails??Ns}
        .pressDismissed=${r=>this.contextMenu?.dismissedBy===r}
        .hasEndScreen=${this.endScreenFilled}
        .endScreenShown=${this.endScreenShown}
        .endScreenOpened=${this.endScreenOpened}
        .endScreenLabel=${this.endScreenLabel??n("Related videos")}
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
    </div>`}get externalIndex(){return(this.externalTracks??[]).findIndex(t=>t.id===this.externalTrackId)}get endScreenShown(){if(this.mediaType!=="video"||!this.endScreenFilled||this.external)return!1;const{status:e,canGoNext:t}=this.controller;if(e==="error")return!1;const i=e==="ended"&&!t;return this.endScreenOpened||i}syncEndScreen(){const e=this.endScreenShown;if(e===this.endScreenReported)return;this.endScreenReported=e;let t="closed";e&&(t=this.endScreenOpened?"button":"ended"),t==="ended"&&this.fullscreenControl.leaveVideo(),this.emit("endscreenchange",{shown:e,reason:t})}toggleEndScreen(){this.endScreenOpened||this.pause(),this.endScreenOpened=!this.endScreenOpened,this.syncEndScreen()}handleEndScreenSlot(e){const t=e.currentTarget;this.endScreenFilled=t.assignedElements({flatten:!0}).length>0,this.endScreenFilled||(this.endScreenOpened=!1),this.syncEndScreen()}qualityIndex(e){const t=this.currentTrack?.sources[e]?.height;return this.controller.qualities.find(({source:s})=>s.height===t)?.index??-1}get popupsTemplate(){return h`<ia-av-player-context-menu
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
        .loopAvailable=${!this.noLoop}
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`}updated(e){e.has("castAdapter")&&this.followAdapter(),Bs.some(t=>e.has(t))&&this.mediaSession.update(this.sessionInfo),this.mediaType==="video"&&this.updateStage(),this.refocusRows&&(this.refocusRows=!1,this.focusRows()),this.tryAutoplay()}updateStage(){const e=this.currentTrack?.posterUrl;e?this.video.getAttribute("poster")!==e&&(this.video.poster=e):this.video.removeAttribute("poster"),this.stage?.style.setProperty("--av-player-video-ratio--",String(this.videoRatio))}get videoRatio(){const{videoWidth:e,videoHeight:t}=this.video;if(e&&t)return e/t;const i=this.currentTrack?.sources.find(s=>s.width&&s.height);return i?i.width/i.height:tt}handleFullscreenChange(e){e.stopPropagation(),this.fullscreenControl.sync()}tryAutoplay(){this.external||!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}followAdapter(){this.castAdapter||this.casts.stop(),this.casts.watch()}connectedCallback(){super.connectedCallback(),this.casts.watch()}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.leaveScreenModes(),this.casts.cancel(),this.pause(),this.mediaSession.release()}handleAction(e){if(this.external)return;this.announcement="";const t=e.detail;this.actions[t.type]("value"in t?t.value:0)}handlePlayToggle(e){this.external||(e.preventDefault(),this.togglePlay())}handleTrackSelect(e){this.announcement="";const{index:t}=e.detail,i=this.externalTracks;if(i){this.emit("externaltrackselect",{track:i[t],index:t});return}this.controller.select(t)}handleContextMenu(e){this.announcement="",ne(e)||this.contextMenu?.handleContextMenu(e)}handlePageChange(e){this.emit("playlistpagechange",e.detail)}handleLinkCopied(e){this.announcement=n("Link copied"),this.emit("linkcopied",e.detail)}handleCopyFailed(){this.announcement=n("Couldn't copy the link.")}handleShortcutsRequest(e){this.shortcuts?.open(e.detail.returnTo)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}get trackDescription(){return Ps(this.currentTrack,{artist:this.artist,album:this.albumTitle,artwork:this.artwork,artworkUrl:this.artworkUrl})}get sessionInfo(){return{...this.trackDescription,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}refreshMediaSession(){this.mediaSession.update(this.sessionInfo),this.mediaSession.clearPosition(),this.updatePosition()}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.casts.speedAvailable?this.playbackRate:1)}handleControllerEvent(e,t){this.announce(e,t),e==="trackchange"&&this.refreshMediaSession(),e==="timeupdate"&&this.paused&&this.updatePosition(),e==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(e,t)}announce(e,t){if(e==="playbackerror"){this.announcement=this.mediaType==="video"?n("This video can't be played."):n("This track can't be played.");return}if(e==="sleeptimerchange"){this.announceSleepTimer(t);return}if(e==="loopchange"){this.announceLoop(t);return}if(e!=="trackchange")return;const{reason:i,track:s}=t;i==="auto"&&(this.announcement=n(T`Now playing: ${s.title}`))}static get styles(){return g`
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
        --av-player-loop-color--: var(--ia-theme-av-player-loop-color, #00a1dd);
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
              var(--av-player-video-ratio--, ${b(tt)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${b(tt)}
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
    `}};u([l({type:Boolean})],p.prototype,"autoplay",2);u([l({type:String,attribute:"album-title"})],p.prototype,"albumTitle",2);u([l({type:String})],p.prototype,"artist",2);u([l({attribute:!1})],p.prototype,"artwork",2);u([l({type:String,attribute:"artwork-url"})],p.prototype,"artworkUrl",2);u([l({type:String})],p.prototype,"label",2);u([l({type:String,attribute:"share-url"})],p.prototype,"shareUrl",2);u([l({type:Number,attribute:"back-seconds"})],p.prototype,"backSeconds",2);u([l({type:Number,attribute:"seek-step"})],p.prototype,"seekStep",2);u([l({type:Number,attribute:"volume-step"})],p.prototype,"volumeStep",2);u([l({attribute:!1})],p.prototype,"playbackRates",2);u([l({type:Number,attribute:"controls-hide-delay"})],p.prototype,"controlsHideDelay",2);u([l({type:String,attribute:"end-screen-label"})],p.prototype,"endScreenLabel",2);u([l({type:String,attribute:"transcript-label"})],p.prototype,"transcriptLabel",2);u([l({type:Boolean,attribute:"transcript-open"})],p.prototype,"transcriptOpen",2);u([l({type:Boolean})],p.prototype,"shuffle",1);u([l({type:String})],p.prototype,"repeat",1);u([l({type:Boolean,attribute:"no-shuffle"})],p.prototype,"noShuffle",1);u([l({type:Boolean,attribute:"no-repeat"})],p.prototype,"noRepeat",1);u([l({attribute:!1})],p.prototype,"sleepTimerMinutes",2);u([l({type:Boolean,attribute:"no-sleep-timer"})],p.prototype,"noSleepTimer",1);u([l({type:Boolean,attribute:"no-loop"})],p.prototype,"noLoop",1);u([l({type:Number,attribute:"loop-min-seconds"})],p.prototype,"loopMinSeconds",1);u([l({attribute:!1})],p.prototype,"externalTracks",1);u([l({type:String,attribute:"external-track-id"})],p.prototype,"externalTrackId",2);u([S("ia-av-player-playlist")],p.prototype,"playlist",2);u([S("ia-av-player-audio-controls, ia-av-player-video-controls")],p.prototype,"controls",2);u([x()],p.prototype,"endScreenFilled",2);u([x()],p.prototype,"endScreenOpened",2);u([l({attribute:!1})],p.prototype,"loadTimedText",2);u([l({attribute:!1})],p.prototype,"castAdapter",2);u([x()],p.prototype,"announcement",2);u([x()],p.prototype,"captionText",2);u([S("ia-av-player-context-menu")],p.prototype,"contextMenu",2);u([S("ia-av-player-shortcuts")],p.prototype,"shortcuts",2);u([S(".stage")],p.prototype,"stage",2);u([l({type:String,attribute:"media-type"})],p.prototype,"mediaType",1);u([l({attribute:!1})],p.prototype,"tracks",1);u([l({type:String,attribute:"initial-track-id"})],p.prototype,"initialTrackId",1);u([l({type:Number,attribute:"start-time"})],p.prototype,"startTime",1);u([l({type:Number})],p.prototype,"volume",1);u([l({type:Boolean})],p.prototype,"muted",1);u([l({type:Number,attribute:"playback-rate"})],p.prototype,"playbackRate",1);u([l({type:Number,attribute:"unmute-volume"})],p.prototype,"unmuteVolume",1);p=u([P("ia-av-player"),L()],p);const Xs=Object.freeze(Object.defineProperty({__proto__:null,get IAAVPlayer(){return p}},Symbol.toStringTag,{value:"Module"}));export{Xs as i,Qs as t};
