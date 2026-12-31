import{r as w,n as l,e as S,d as P,i as I,v as k,b as h,m as n,A as u,c as b,u as y,s as T,x as ve}from"./index-D7X_7eEh.js";import{l as N}from"./localized-decorator-7yx5t65K.js";import{i as g,a as K}from"./ia-status-indicator-BNw5kHZG.js";import"./ia-waveform-progress-Cgl89qKb.js";import{_ as zt,a as xe,b as jt,c as we,d as Te,e as ke,f as Se,g as _e,h as $e,i as Ee,j as bt,k as Pe,l as yt,m as vt,n as Ae,o as Oe,p as xt,q as Re,r as Ce,s as Me,t as Le,u as Ie,v as Ne,w as Be,x as wt,y as De,z as Fe,A as Ue,B as qe}from"./thumbnails-BPXxEpEK.js";import{a as D}from"./ia-transcript-view-D2uXH1Nc.js";import"./ia-scrubber-bar-l5muUo6f.js";import{r as Wt}from"./query-all-B6V7szgP.js";import{i as Ve}from"./keyed-C4b0EA7f.js";import{_ as He}from"./caret-open-QhAyyXdc.js";import{TranscriptConfig as Ke,TranscriptEntryConfig as ze}from"./models-B9qhYkK2.js";import{d as je}from"./download-url-CwtO5fl3.js";var We=Object.defineProperty,Ge=Object.getOwnPropertyDescriptor,U=(e,t,s,i)=>{for(var r=i>1?void 0:i?Ge(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&We(t,s,r),r};let C=class extends I{constructor(){super(...arguments),this.sections=[]}get section(){return this.sections.find(e=>e.id===this.active)??this.sections[0]}willUpdate(e){e.has("openSection")&&(this.active=this.openSection)}render(){const{section:e}=this,t=this.sections.length>1;return h`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${k({top:!0,tabbed:t})}>
          ${t?this.tabsTemplate:h`<span class="section">${e?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${n("Close")}
            @click=${this.requestClose}
          >
            ${g(zt)}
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
      ${this.sections.map(({id:t,label:s,icon:i})=>h`<button
            type="button"
            role="tab"
            id="tab-${t}"
            aria-label=${s}
            aria-selected=${t===e?"true":"false"}
            aria-controls="panel"
            tabindex=${t===e?"0":"-1"}
            @click=${()=>this.openTab(t)}
          >
            ${g(i)}
          </button>`)}
    </div>`}optionsTemplate(e){const{options:t,selected:s,actions:i}=e,r=t.some(o=>o.value===s)?s:t[0]?.value;return h`<div
      class="options"
      role="menu"
      tabindex="-1"
      aria-label=${e.label}
    >
      ${t.map(({value:o,label:a,action:m=i})=>h`<button
            type="button"
            role=${m?"menuitem":"menuitemradio"}
            aria-checked=${m?u:String(o===s)}
            tabindex=${o===r?"0":"-1"}
            @click=${()=>this.select(e.id,o)}
          >
            ${a}
          </button>`)}
    </div>`}firstUpdated(){this.focusCurrent()}focusCurrent(){const e=this.checked??this.items[0];if(!e)return;e.focus({preventScroll:!0});const t=e.parentElement,s=e.getBoundingClientRect(),i=t.getBoundingClientRect();t.scrollTop+=Math.max(s.bottom-i.bottom,0)+Math.min(s.top-i.top,0)}async openTab(e){this.active=e,await this.updateComplete,this.activeTab?.focus({preventScroll:!0})}select(e,t){this.dispatchEvent(new CustomEvent("optionselect",{detail:{section:e,value:t}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.requestClose();return}const t=e.composedPath()[0];t.getAttribute("role")==="tab"?this.handleTabKey(e):this.handleItemKey(e,t)}handleTabKey(e){const t=this.sections.map(r=>r.id),s=t.indexOf(this.section?.id??""),i={ArrowLeft:(s-1+t.length)%t.length,ArrowRight:(s+1)%t.length,Home:0,End:t.length-1};!e.key.startsWith("Arrow")&&!(e.key in i)||(e.preventDefault(),e.stopPropagation(),e.key==="ArrowDown"?this.focusCurrent():e.key in i&&this.openTab(t[i[e.key]]))}handleItemKey(e,t){const s=[...this.items],i=s.indexOf(t);if(i<0)return;const r={ArrowUp:(i-1+s.length)%s.length,ArrowDown:(i+1)%s.length,Home:0,End:s.length-1};(e.key.startsWith("Arrow")||e.key in r)&&(e.preventDefault(),e.stopPropagation(),s[r[e.key]??i].focus())}static get styles(){return[K,b`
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
          left: calc(50% - 12px);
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
      `]}};U([l({attribute:!1})],C.prototype,"sections",2);U([l({type:String})],C.prototype,"openSection",2);U([w()],C.prototype,"active",2);U([S('[aria-checked="true"]')],C.prototype,"checked",2);U([S('[aria-selected="true"]')],C.prototype,"activeTab",2);U([Wt('[role^="menuitem"]')],C.prototype,"items",2);C=U([P("ia-av-player-menu"),N()],C);const Gt=.9,Ye=.5,at=10,Yt=5,Xt=.1,Qt=[.25,.5,.75,1,1.25,1.5,1.75,2,3],Xe=200,Qe=545,Je=490,Ze=725,ts=360,J=8,ct=2,es=12,ss="-:--",is=1200,Jt=2e3,rs=480,et=4/3,os=3600,ns=540,as=590,ls=640,hs=560,cs=540,ps=400,Zt=.25,pt=13,Tt=12,us=490,ds=3600,fs=.001,ms=600,gs=720,bs=5,te=[5,10,15,30,45,60],lt=0,ht=-1,kt=0,St=1,_t=2,ee="a",se="b",ie="x",ys=.5,vs=10,re=9,xs=1,$t=2,ws=50,Ts=100,ks=30,Ss=15,_s=15,$s=5,Es="ia-av-player-resume",Et=0,Pt=1,At=2,Ps=[{key:()=>n("Space"),label:()=>n("Play or pause")},{key:()=>"↑",label:()=>n("Increase volume")},{key:()=>"↓",label:()=>n("Decrease volume")},{key:()=>"→",label:()=>n("Seek forward")},{key:()=>"←",label:()=>n("Seek backward")},{key:()=>"M",label:()=>n("Mute or unmute")},{key:()=>"0-9",label:()=>n("Jump to 0% to 90%")},{key:()=>"F",label:()=>n("Full screen"),videoOnly:!0},{key:()=>"C",label:()=>n("Captions on or off"),videoOnly:!0},{key:()=>ee.toUpperCase(),label:()=>n("Start loop here"),loopOnly:!0},{key:()=>se.toUpperCase(),label:()=>n("End loop here"),loopOnly:!0},{key:()=>ie.toUpperCase(),label:()=>n("Clear loop"),loopOnly:!0}];function As(e){const s={[ee]:"markLoopStart",[se]:"markLoopEnd",[ie]:"clearLoop"}[e.toLowerCase()];return s?{type:s}:null}function Os(e){return e==="ArrowLeft"||e==="ArrowDown"?-1:e==="ArrowRight"||e==="ArrowUp"?1:0}function Rs(e,t,s){const i=Os(e);return i?e==="ArrowUp"||e==="ArrowDown"||t==="volume"?{type:"changeVolume",value:i*s.volume}:{type:"seekBy",value:i*s.seek}:null}function oe(e,t,s,i=!1){return i&&(e==="f"||e==="F")?{type:"toggleFullscreen"}:i&&(e==="c"||e==="C")?{type:"toggleCaptions"}:e===" "||e==="Enter"?t==="button"?null:{type:"togglePlay"}:e==="m"||e==="M"?{type:"toggleMute"}:/^[0-9]$/.test(e)?{type:"seekToPercent",value:Number(e)*10}:Rs(e,t,s)}const B=["off","all","one"],Cs=500,A=e=>!!e&&e.autoplay!==!1;class Ms{constructor(t=Math.random){this.repeat="off",this.items=[],this.shuffled=!1,this.history=[],this.cursor=-1,this.queue=[],this.random=t}get shuffle(){return this.shuffled}set shuffle(t){t!==this.shuffled&&(this.shuffled=t,this.start(this.current))}start(t){this.current=t,this.history=this.shuffled&&t!==void 0?[t]:[],this.cursor=this.history.length-1,this.queue=this.shuffled?this.deal().filter(s=>s!==t):[]}jump(t){t!==this.current&&(this.current=t,this.shuffled&&(this.queue.length||(this.queue=this.deal()),this.queue=this.queue.filter(s=>s!==t),this.record(t)))}setItems(t){const s=new Set(this.items.map(a=>a.id));this.items=t.map(({id:a,autoplay:m})=>({id:a,autoplay:m}));const i=new Set(this.items.map(a=>a.id));if(this.current!==void 0&&!i.has(this.current)&&(this.current=void 0),!this.shuffled)return;const r=a=>i.has(a),o=this.history.slice(0,this.cursor+1).filter(r).length;this.history=this.history.filter(r),this.cursor=this.current===void 0?this.history.length-1:o-1,this.queue=this.queue.filter(r);for(const{id:a}of this.items){if(s.has(a)||a===this.current)continue;const m=Math.floor(this.random()*(this.queue.length+1));this.queue.splice(m,0,a)}this.queue=this.autoplayFirst(this.queue)}get hasNext(){return this.repeat==="all"&&this.items.length?!0:this.shuffled?this.cursor<this.history.length-1||!!this.queue.length:this.listNext!==void 0}next(){if(!this.shuffled){const t=this.listNext??(this.repeat==="all"?this.items[0]?.id:void 0);return t!==void 0&&(this.current=t),t}if(this.cursor<this.history.length-1)return this.cursor+=1,this.current=this.history[this.cursor],this.current;if(!this.queue.length){if(this.repeat!=="all"||!this.items.length)return;this.newRound()}return this.takeQueued()}previous(){let t;if(this.shuffled)this.cursor>0&&(this.cursor-=1,t=this.history[this.cursor]);else{const s=this.indexOf(this.current);s>0?t=this.items[s-1].id:this.repeat==="all"&&(t=this.items[this.items.length-1]?.id)}return t!==void 0&&(this.current=t),t}advance(){if(this.repeat==="one")return{type:"replay"};if(this.repeat==="off")return this.advanceOnce();const t=this.current,s=this.shuffled?this.loopShuffled():this.loopList();return s===void 0?{type:"stop",over:!1}:s===t?{type:"replay"}:{type:"play",id:s}}advanceOnce(){if(!this.hasNext)return{type:"stop",over:!0};const t=this.shuffled?this.history[this.cursor+1]??this.queue[0]:this.listNext;return A(this.item(t))?{type:"play",id:this.next()}:{type:"stop",over:!1}}loopList(){const{length:t}=this.items,s=this.indexOf(this.current);for(let i=1;i<=t;i+=1){const r=this.items[(s+i)%t];if(A(r))return this.current=r.id,r.id}}loopShuffled(){for(;this.cursor<this.history.length-1;){this.cursor+=1;const t=this.history[this.cursor];if(A(this.item(t)))return this.current=t,t}if(this.items.some(A))return A(this.item(this.queue[0]))||this.newRound(),this.takeQueued()}takeQueued(){const t=this.queue.shift();if(t!==void 0)return this.current=t,this.record(t),t}record(t){this.cursor>=0&&this.cursor<this.history.length-1&&this.history.push(...this.history.splice(this.cursor,1)),this.history.push(t),this.history.splice(0,this.history.length-Cs),this.cursor=this.history.length-1}newRound(){const t=this.deal();if(t[0]===this.current){const s=A(this.item(t[0])),i=t.findIndex((r,o)=>o>0&&A(this.item(r))===s);i>0&&([t[0],t[i]]=[t[i],t[0]])}this.queue=t}deal(){const t=this.items.map(s=>s.id);for(let s=t.length-1;s>0;s-=1){const i=Math.floor(this.random()*(s+1));[t[s],t[i]]=[t[i],t[s]]}return this.autoplayFirst(t)}autoplayFirst(t){const s=i=>A(this.item(i));return[...t.filter(s),...t.filter(i=>!s(i))]}item(t){return this.items[this.indexOf(t)]}indexOf(t){return this.items.findIndex(s=>s.id===t)}get listNext(){return this.items[this.indexOf(this.current)+1]?.id}}const Ls=1,Is=60,ne=e=>e==="track"||typeof e=="number"&&Number.isFinite(e)&&e>0;class Ns{constructor(t=Date.now){this._setting=null,this.left=0,this.now=t}get setting(){return this._setting}get remaining(){return typeof this._setting=="number"?this.left:null}set(t){this._setting=t,this.left=typeof t=="number"?t*Is:0,this.last=void 0}rebase(){this.last=void 0}count(t,s){const i=this.now(),{last:r}=this;if(this.last={position:t,speed:s,at:i},typeof this._setting!="number")return!1;if(r){const o=(t-r.position)/r.speed,a=(i-r.at)/1e3+Ls;this.left-=Math.min(Math.max(o,0),a)}return this.left<=0}trackEnded(t,s){const i=this.count(t,s);return this.last=void 0,i||this._setting==="track"}}const ut="data-pointer-focus",ae=e=>e.getRootNode().activeElement===e;function le(e){const t=e.currentTarget;ae(t)||(t.removeAttribute(ut),t.removeEventListener("blur",le))}function dt(e){!e||!ae(e)||(e.setAttribute(ut,""),e.addEventListener("blur",le))}function ft(e){if(!e.detail)return;const t=e.composedPath().find(s=>s instanceof HTMLButtonElement);dt(t)}const W=e=>e instanceof Element&&e.hasAttribute(ut);function he(e){e.key===" "&&e.composedPath()[0].addEventListener("keyup",t=>t.preventDefault(),{once:!0})}var Bs=Object.defineProperty,f=(e,t,s,i)=>{for(var r=void 0,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=a(t,s,r)||r);return r&&Bs(t,s,r),r};function Ds(){const e=document.createElement("audio");return e.volume=.5,e.volume===.5}const Fs={status:"idle",wantsToPlay:!1,trackIndex:-1,sourceIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:Gt,muted:!1,playbackRate:1};function Us(e){return e instanceof HTMLButtonElement?W(e)?"pill":"button":e instanceof HTMLInputElement&&e.type==="range"?e.classList.contains("volume-range")?"volume":"seek":"pill"}const H={clock:!0},Ot=".sleep-left, .loop-chip",ce=".shuffle, .repeat",pe=b`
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
`;function qs(e){const t=String(e%60).padStart(2,"0");return`${Math.floor(e/60)}:${t}`}const R=e=>D(e,H),ue=b`
  .loop-marks {
    position: absolute;
    top: 50%;
    left: calc(var(--loop-inset--) + ${y($t)}px);
    right: calc(var(--loop-inset--) - ${y($t)}px);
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
`,de=b`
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
`;class d extends I{constructor(){super(...arguments),this.state=Fs,this.trackCount=0,this.canGoNext=!1,this.shuffleAvailable=!1,this.shuffle=!1,this.repeatAvailable=!1,this.repeat="off",this.sleepTimerAvailable=!1,this.sleepTimer=null,this.sleepTimerLeft=null,this.sleepTimerMinutes=te,this.resumeAvailable=!1,this.resumeEnabled=!1,this.loopAvailable=!1,this.loopRange=null,this.backSeconds=at,this.seekStep=Yt,this.volumeStep=Xt,this.playbackRates=Qt,this.speedAvailable=!0,this.castAvailable=!1,this.casting=!1,this.airPlay=!1,this.volumeAdjustable=Ds(),this.volumeOpen=!1,this.orderResizes=new ResizeObserver(([t])=>{this.fitOrderButtons(t.contentRect.width>=this.orderButtonsFrom)}),this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:t=>this.menuByPointer=t.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:t=>this.handleKeyDown(t),capture:!0},this.outsidePress=t=>{const s=t.composedPath(),i=this.shadowRoot?.querySelector("ia-av-player-menu");i&&s.includes(i)||this.menuButtons.some(r=>s.includes(r))||(this.dismissedBy=t,this.menuOpen=!1)}}send(t){this.dispatchEvent(new CustomEvent("avaction",{detail:t}))}get menuClass(){return""}get settingsIcon(){return xe}get playGlyph(){const{wantsToPlay:t,status:s}=this.state;return s==="loading"?h`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`:g(t?jt:we)}get playTemplate(){const{wantsToPlay:t}=this.state;return h`<button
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
      ${t===at?g(Te):h`${g(ke)}<span class="seconds">${t}</span>`}
    </button>`}get volumeTemplate(){const{volume:t,muted:s}=this.state,i=s||t===0,r=s?0:t;return h`<div
      class="volume"
      @pointerenter=${this.handlePointerEnter}
      @pointerleave=${this.closeVolume}
      @focusin=${this.handleVolumeFocus}
      @focusout=${this.handleVolumeBlur}
    >
      <button
        type="button"
        class="mute"
        aria-label=${i?n("Unmute"):n("Mute")}
        @click=${()=>this.send({type:"toggleMute"})}
      >
        ${g(i?Se:_e)}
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
          </div>`:u}
    </div>`}get trackButtonsTemplate(){return h`<button
        type="button"
        class="previous"
        aria-label=${n("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${g($e)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${n("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${g(Ee)}
      </button>`}fitOrderButtons(t){if(t===this.orderButtonsFit)return;const s=this.shuffleAvailable||this.repeatAvailable,i=this.shadowRoot?.querySelector("ia-av-player-menu");this.menuOpen&&s&&this.orderButtonsFit!==void 0&&(i&&this.shadowRoot?.activeElement===i?this.closeMenu():this.menuOpen=!1),this.orderButtonsFit=t}get shuffleTemplate(){return!this.shuffleAvailable||!this.orderButtonsFit?u:h`<button
      type="button"
      class="shuffle"
      aria-label=${n("Shuffle")}
      aria-pressed=${this.shuffle?"true":"false"}
      @click=${()=>this.send({type:"setShuffle",value:this.shuffle?0:1})}
    >
      ${g(bt)}
    </button>`}get repeatTemplate(){if(!this.repeatAvailable||!this.orderButtonsFit)return u;const t={off:n("Repeat"),all:n("Repeat all"),one:n("Repeat one")};return h`<button
      type="button"
      class="repeat"
      aria-label=${t[this.repeat]}
      aria-pressed=${this.repeat==="off"?"false":"true"}
      @click=${this.cycleRepeat}
    >
      ${g(this.repeat==="one"?Pe:yt)}
    </button>`}get repeatModes(){return this.trackCount>1?B:B.filter(t=>t!=="all")}cycleRepeat(){const t=this.repeatModes,s=t[(t.indexOf(this.repeat)+1)%t.length];this.send({type:"setRepeat",value:B.indexOf(s)})}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return h`<div class="time">
      <span class="elapsed">${D(this.shownTime,H)}</span>
      <span class="total">/ ${D(this.state.duration,H)}</span>
    </div>`}get scrubberTemplate(){const{duration:t,bufferedEnd:s}=this.state,i=this.shownTime;let r=n(T`${D(i,H)} of ${D(t,H)}`);const o=this.shownLoop;if(o?.end!=null){const a=R(o.start),m=R(o.end);r=`${r}, ${n(T`loop ${a} to ${m}`)}`}return h`<ia-scrubber-bar
      .min=${0}
      .max=${t||1}
      .step=${.1}
      .value=${i}
      .buffered=${s}
      .valueText=${r}
      @valuechange=${this.handleScrub}
      @userInteractionStarted=${this.handleScrubStart}
      @userInteractionEnded=${this.handleScrubEnd}
    ></ia-scrubber-bar>`}get shownLoop(){return this.loopAvailable?this.loopRange:null}get loopMarksTemplate(){const t=this.shownLoop;return!t||!this.state.duration?u:h`<div class="loop-marks" aria-hidden="true">
      ${t.end===null?u:h`<span class="loop-band"></span><span class="loop-end"></span>`}
      <span class="loop-start"></span>
    </div>`}placeLoopMarks(){const t=this.shadowRoot?.querySelector(".loop-marks"),s=this.shownLoop;if(!t||!s)return;const i=r=>`${Math.min(r/this.state.duration,1)*100}%`;t.style.setProperty("--loop-start--",i(s.start)),t.style.setProperty("--loop-end--",i(s.end??s.start))}get loopChipTemplate(){const t=this.shownLoop;if(!t)return u;const s=R(t.start),i=t.end===null?null:R(t.end),r=i===null?n(T`A loop start: ${s}`):n(T`A-B loop: ${s} to ${i}`);return h`<button
      type="button"
      class="loop-chip"
      aria-label=${r}
      aria-haspopup="menu"
      @click=${o=>this.toggleChipMenu(o,"loop")}
    >
      ${g(vt)}<span>${t.end===null?"A":"A-B"}</span>
    </button>`}get castTemplate(){if(!this.castAvailable)return u;const t=this.castDevice;return h`<button
      type="button"
      class="cast"
      aria-label=${this.casting&&t?n(T`Stop playing on ${t}`):n("Play on another device")}
      aria-pressed=${this.casting?"true":"false"}
      @click=${()=>this.send({type:"toggleCast"})}
    >
      ${g(this.airPlay?Ae:Oe)}
    </button>`}get sleepLeftTemplate(){if(!this.sleepTimerAvailable||this.sleepTimer===null)return u;const t=this.sleepTimerLeft,s=Math.ceil((t??0)/60);let i=n(T`Sleep timer: ${s} minutes left`);return this.sleepTimer==="track"?i=n("Sleep timer: end of track"):s===1&&(i=n("Sleep timer: 1 minute left")),h`<button
      type="button"
      class=${k({"sleep-left":!0,timed:t!==null})}
      aria-label=${i}
      aria-haspopup="menu"
      @click=${r=>this.toggleChipMenu(r,"sleep")}
    >
      ${g(xt)}
      ${t===null?u:h`<span>${qs(Math.ceil(t))}</span>`}
    </button>`}toggleChipMenu(t,s){this.menuOpen?this.closeMenu():this.openMenu(t.currentTarget,s)}get settingsTemplate(){return this.menuSections.length?h`<button
      type="button"
      class="settings"
      aria-label=${n("Playback settings")}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen?"true":"false"}
      @click=${this.toggleMenu}
    >
      ${g(this.settingsIcon)}
    </button>`:u}get menuButtons(){const t=this.shadowRoot?.querySelectorAll(Ot)??[];return[this.settingsButton,...t].filter(s=>!!s)}get menuSections(){const t=this.speedAvailable?[this.speedSection]:[];return this.orderButtonsFit===!1&&t.push(...this.orderSections),this.sleepTimerAvailable&&t.push(this.sleepSection),this.loopAvailable&&t.push(this.loopSection),this.resumeAvailable&&t.push(this.resumeSection),t}get resumeSection(){return{id:"resume",label:n("Remember my place"),icon:Re,options:[{value:Pt,label:n("On")},{value:Et,label:n("Off, and clear saved places")},{value:At,label:n("Clear saved places"),action:!0}],selected:this.resumeEnabled?Pt:Et}}get sleepSection(){const t=this.sleepTimer;let s=t===null?lt:ht;return typeof t=="number"&&(s=t),{id:"sleep",label:n("Sleep timer"),icon:xt,options:[{value:lt,label:n("Off")},{value:ht,label:n("End of track")},...this.sleepTimerMinutes.filter(ne).map(i=>({value:i,label:i===1?n("1 minute"):n(T`${i} minutes`)}))],selected:s}}get loopSection(){const t=[{value:kt,label:n("Start loop here")},{value:St,label:n("End loop here")}];return this.loopRange&&t.push({value:_t,label:n("Clear loop")}),{id:"loop",label:n("Loop a section"),icon:vt,options:t,selected:-1,actions:!0}}get speedSection(){return{id:"speed",label:n("Playback speed"),icon:Ce,options:this.playbackRates.map(t=>({value:t,label:`${t}x`})),selected:this.state.playbackRate}}get orderSections(){const t=[];if(this.shuffleAvailable&&t.push({id:"shuffle",label:n("Shuffle"),icon:bt,options:[{value:0,label:n("Off")},{value:1,label:n("On")}],selected:this.shuffle?1:0}),this.repeatAvailable){const s={off:n("Off"),all:n("All"),one:n("One")};t.push({id:"repeat",label:n("Repeat"),icon:yt,options:this.repeatModes.map(i=>({value:B.indexOf(i),label:s[i]})),selected:B.indexOf(this.repeat)})}return t}optionAction(t){if(t.section==="loop")return{type:{[kt]:"markLoopStart",[St]:"markLoopEnd",[_t]:"clearLoop"}[t.value]};if(t.section==="resume"&&t.value===At)return{type:"clearResumeHistory"};const i={resume:"setResume",speed:"setRate",shuffle:"setShuffle",repeat:"setRepeat",sleep:"setSleepTimer"}[t.section];return i&&{type:i,value:t.value}}get menuTemplate(){return h`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${t=>{const s=this.optionAction(t.detail);s&&this.send(s),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}dismiss(){this.menuOpen=!1,this.volumeOpen=!1,clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu(this.settingsButton)}openMenu(t,s){this.menuByPointer=!1,this.menuOpener=t,this.menuSection=s,this.menuOpen=!0}closeMenu(){this.menuOpen=!1;const t=this.menuOpener,s=t?.isConnected?t:this.settingsButton;s?.focus(),this.menuByPointer&&dt(s)}handleMenuBlur(t){const s=t.relatedTarget;!s||s===this.keyRoot||this.menuButtons.includes(s)||t.currentTarget.shadowRoot?.contains(s)||(this.menuOpen=!1)}handlePointerEnter(t){t.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(t){const s=t.target;this.volumeAdjustable&&s.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(t){t.currentTarget.contains(t.relatedTarget)||this.closeVolume()}handleVolumeInput(t){const s=Number(t.target.value);this.send({type:"setVolume",value:s})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(t){const{value:s}=t.detail;!this.state.duration||s===this.committedScrub||(this.scrubValue=s,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),Xe)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const t=this.scrubValue;t!==null&&(this.committedScrub=t,this.send({type:this.scrubAction,value:t}),this.scrubValue=null)}handleKeyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"&&this.menuOpen){t.preventDefault(),t.stopPropagation(),this.closeMenu();return}const s=this.loopAvailable?As(t.key):null,i=s??this.keyAction(t.key,Us(t.composedPath()[0]));i&&(t.preventDefault(),t.stopPropagation(),W(t.composedPath()[0])&&he(t),!(s&&t.repeat)&&this.send(i))}keyAction(t,s){return oe(t,s,{seek:this.seekStep,volume:this.volumeStep})}willUpdate(t){t.has("casting")&&(this.menuOpen=!1);const s=this.shadowRoot?.activeElement;if(this.focusedOrderButton=s?.matches(`${ce}, ${Ot}`)?s:null,t.has("state")){const i=t.get("state");i&&i.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const r=i?.status==="error";i&&r!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(t){this.placeLoopMarks(),t.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus());const s=this.focusedOrderButton;s&&!s.isConnected&&(this.settingsButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.orderResizes.observe(this)}watchOutsidePresses(t){document[t?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),this.orderResizes.disconnect(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}}f([l({attribute:!1})],d.prototype,"state");f([l({type:Number})],d.prototype,"trackCount");f([l({type:Boolean})],d.prototype,"canGoNext");f([l({type:Boolean})],d.prototype,"shuffleAvailable");f([l({type:Boolean})],d.prototype,"shuffle");f([l({type:Boolean})],d.prototype,"repeatAvailable");f([l({type:String})],d.prototype,"repeat");f([l({type:Boolean})],d.prototype,"sleepTimerAvailable");f([l({attribute:!1})],d.prototype,"sleepTimer");f([l({attribute:!1})],d.prototype,"sleepTimerLeft");f([l({attribute:!1})],d.prototype,"sleepTimerMinutes");f([l({type:Boolean})],d.prototype,"resumeAvailable");f([l({type:Boolean})],d.prototype,"resumeEnabled");f([l({type:Boolean})],d.prototype,"loopAvailable");f([l({attribute:!1})],d.prototype,"loopRange");f([l({type:Number})],d.prototype,"backSeconds");f([l({type:Number})],d.prototype,"seekStep");f([l({type:Number})],d.prototype,"volumeStep");f([l({attribute:!1})],d.prototype,"playbackRates");f([l({type:Boolean})],d.prototype,"speedAvailable");f([l({type:Boolean})],d.prototype,"castAvailable");f([l({type:Boolean})],d.prototype,"casting");f([l({type:String})],d.prototype,"castDevice");f([l({type:Boolean})],d.prototype,"airPlay");f([l({type:Boolean})],d.prototype,"volumeAdjustable");f([w()],d.prototype,"volumeOpen");f([w()],d.prototype,"orderButtonsFit");f([w()],d.prototype,"menuOpen");f([w()],d.prototype,"menuSection");f([w()],d.prototype,"scrubValue");f([S(".settings")],d.prototype,"settingsButton");f([S(".play")],d.prototype,"playButton");f([S(".retry")],d.prototype,"retryButton");var Vs=Object.defineProperty,Hs=Object.getOwnPropertyDescriptor,Z=(e,t,s,i)=>{for(var r=i>1?void 0:i?Hs(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&Vs(t,s,r),r};const Ks=b`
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
`,zs=b`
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
    --ia-theme-scrubber-thumb-diameter: ${y(re)}px;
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
`,js=b`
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

  @container (max-width: ${y(Qe-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${y(Je-.02)}px) {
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
  @container (max-width: ${y(ts-.02)}px) {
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
`;let G=class extends d{constructor(){super(...arguments),this.scrubAction="scrubTo",this.orderButtonsFrom=ms}get keyRoot(){return this.pill}get menuClass(){const e=this.trackCount<=1?"single":"";return this.castAvailable?`${e} with-cast`:e}render(){const e=this.state.status==="error";return h`
      <div
        class=${k({pill:!0,failed:e})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${ft}
      >
        ${e?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:u}
    `}get errorTemplate(){return h`<div class="error">
      <span>${n("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${n("Try again")}
      </button>
      ${this.casting?this.castTemplate:u}
    </div>`}get transportTemplate(){const e=this.trackCount>1;return h`<div
      class=${k({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${e?this.trackButtonsTemplate:u} ${this.castTemplate}
        ${this.settingsTemplate} ${this.shuffleTemplate} ${this.repeatTemplate}
      </div>
      ${this.timeTemplate}
    </div>`}get waveTemplate(){const{duration:e}=this.state,t=this.shownTime,s=this.waveformUrl;return h`<div class="wave">
      ${s&&s!==this.failedWaveformUrl?h`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${s}
            .percentComplete=${e?t/e*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=s}
          ></ia-waveform-progress>`:u}
      ${this.scrubberTemplate} ${this.loopMarksTemplate}
      ${this.sleepLeftTemplate} ${this.loopChipTemplate}
    </div>`}static get styles(){return[K,Ks,pe,zs,de,ue,b`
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
          --loop-inset--: ${y(re/2+xs)}px;
        }
      `,js]}};Z([l({type:String})],G.prototype,"waveformUrl",2);Z([w()],G.prototype,"failedWaveformUrl",2);Z([S(".pill")],G.prototype,"pill",2);G=Z([P("ia-av-player-audio-controls"),N()],G);var Ws=Object.defineProperty,Gs=Object.getOwnPropertyDescriptor,q=(e,t,s,i)=>{for(var r=i>1?void 0:i?Gs(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&Ws(t,s,r),r};const Rt=229,Ys=["pill","surface"];function Xs(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement&&e!==document.body?e:null}let M=class extends I{constructor(){super(...arguments),this.urlFor=()=>location.href,this.mediaType="audio",this.pictureInPictureAvailable=!1,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=e=>{e.composedPath().includes(this)||(this.dismissedBy=e,this.close(!1))},this.scrolled=()=>this.close()}handleContextMenu(e){const t=e.composedPath();if(!t.some(a=>a instanceof HTMLElement&&Ys.some(m=>a.classList.contains(m)))||e.shiftKey&&e.button===2)return;e.preventDefault();const i=t[0],r=!e.clientX&&!e.clientY||i.matches("button:focus-visible"),o=i.getBoundingClientRect();this.openAt(r?o.left:e.clientX,r?o.bottom:e.clientY)}openAt(e,t){this.open||(this.returnTo=Xs()),this.reset(),this.open=!0;const i=(this.parentElement??this.getRootNode().host).getBoundingClientRect(),r=Math.min(e-i.left,i.width-Rt);this.style.setProperty("left",`${Math.max(r,0)}px`),this.style.setProperty("top",`${t-i.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>{if(this.mediaType==="video"){const o=i.height-this.offsetHeight,a=Math.min(t-i.top,o);this.style.setProperty("top",`${Math.max(a,0)}px`)}this.focusItem(0)})}close(e=!0){if(!this.open)return;const t=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),e&&t&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const e=this.getRootNode(),t=[...e.querySelectorAll("*")].flatMap(i=>i.shadowRoot??[]);let s=e;for(;s instanceof ShadowRoot;)t.push(s),s=s.host.getRootNode();this.scrollRoots=[...t,document],this.scrollRoots.forEach(i=>i.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(e=>e.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?h`<div
      role="menu"
      aria-label=${n("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${e=>e.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate("shortcuts",n("Keyboard shortcuts"),()=>this.requestShortcuts())}
      ${this.pictureInPictureAvailable?this.itemTemplate("pip",n("Picture in picture"),()=>this.requestPictureInPicture()):u}
    </div>`:u}get copyItemsTemplate(){const e=this.mediaType==="video";return[this.itemTemplate("copy",e?n("Copy video link"):n("Copy audio link"),()=>this.copy("copy",!1)),this.itemTemplate("copyAtTime",e?n("Copy video link at current time"):n("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))]}requestPictureInPicture(){this.dispatchEvent(new CustomEvent("pictureinpicturerequest")),this.close()}itemTemplate(e,t,s){let i=t;return this.result?.item===e&&(i=this.result.copied?n("Link copied"):n("Couldn't copy the link.")),h`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${s}
    >
      ${i}
    </button>`}async copy(e,t){const s=this.urlFor(t),{opening:i}=this;let r=!0;try{await navigator.clipboard.writeText(s)}catch{r=!1}this.dispatchEvent(r?new CustomEvent("linkcopied",{detail:{url:s,atCurrentTime:t}}):new CustomEvent("copyfailed")),i===this.opening&&(this.result={item:e,copied:r},clearTimeout(this.closeTimer),r&&(this.closeTimer=setTimeout(()=>this.close(),is)))}requestShortcuts(){const{returnTo:e}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:e}}))}focusItem(e){const{items:t}=this;t[(e+t.length)%t.length]?.focus({preventScroll:!0})}handleKeyDown(e){if(e.key==="Tab"){this.close();return}const t=[...this.items].indexOf(this.shadowRoot?.activeElement),i={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(t-1),ArrowDown:()=>this.focusItem(t+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[e.key];i&&(e.preventDefault(),e.stopPropagation(),i())}static get styles(){return b`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${y(Rt)}px;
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
    `}};q([l({attribute:!1})],M.prototype,"urlFor",2);q([l({type:String,attribute:"media-type"})],M.prototype,"mediaType",2);q([l({type:Boolean})],M.prototype,"pictureInPictureAvailable",2);q([w()],M.prototype,"open",2);q([w()],M.prototype,"result",2);q([Wt("button")],M.prototype,"items",2);M=q([P("ia-av-player-context-menu"),N()],M);var Qs=Object.defineProperty,Js=Object.getOwnPropertyDescriptor,z=(e,t,s,i)=>{for(var r=i>1?void 0:i?Js(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&Qs(t,s,r),r};const Zs={clock:!0},X=J*ct,ti=b`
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
`,ei=b`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${y(Ze)}px) {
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
      grid-template-rows: repeat(${y(J)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${y(100/ct)}%;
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
`;let F=class extends I{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.unknownLength="",this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>J}get pages(){return Math.max(1,Math.ceil(this.tracks.length/X))}get columns(){return Math.ceil(this.tracks.length/J)}render(){const e=this.pages>1&&this.columns%ct!==0;return h`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:u}
        <ol
          class=${k({paged:this.paged,"short-end":e})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${ve(this.tracks,t=>t.id,(t,s)=>this.rowTemplate(t,s))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:u}
    `}rowTemplate(e,t){const s=t===this.currentIndex;return h`
      <li class=${k({"page-start":t%X===0})}>
        <button
          type="button"
          class=${k({"with-artist":!!e.artist})}
          aria-current=${s?"true":u}
          @click=${i=>{ft(i),this.select(t)}}
          @focus=${()=>this.showPageOf(t)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${t+1}</span>
          <span class="title" title=${this.paged?e.title:u}>
            <span class="title-text">${e.title}</span>
            ${e.artist?h`<span class="artist">${e.artist}</span>`:u}
          </span>
          <span class="length">
            ${e.duration?D(e.duration,Zs):this.unknownLength}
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
        ${g(Me)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${n("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${g(Le)}
      </button>`}get pagesTemplate(){const{pages:e}=this;return e>es?h`<div class="pages">${this.page+1} / ${e}</div>`:h`<div class="pages">
      ${Array.from({length:e},(t,s)=>{const i=s+1;return h`<button
          type="button"
          class="dot"
          aria-label=${n(T`Page ${i} of ${e}`)}
          aria-current=${s===this.page?"true":u}
          @click=${()=>this.press(s,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}focusFirstRow(){const e=this.list,t=e?.querySelector("button");!e||!t||(e.scrollTop=0,t.focus({preventScroll:!0}))}select(e){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:e}}))}press(e,t){e===this.headedFor||e<0||e>=this.pages||(this.scrollToPage(e,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:e+1,pages:this.pages,control:t}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(e){this.isSideways&&this.scrollToPage(Math.floor(e/X),"auto")}scrollToPage(e,t){const s=this.list;if(!s)return;const i=e*s.clientWidth;this.target=Math.abs(s.scrollLeft-i)<1?null:e,s.scrollTo({left:i,behavior:t})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const e=this.list;e?.clientWidth&&(this.sideways&&e.clientWidth!==this.width||(this.page=Math.min(Math.round(e.scrollLeft/e.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const e=this.list;e&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(e))}handleResize(){const e=this.list?.clientWidth;if(!e){this.sideways=void 0;return}const t=this.isSideways,s=t!==this.sideways,i=e!==this.width;if(this.sideways=t,this.width=e,s)this.revealCurrent("auto");else if(t&&i)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(e){e.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const t=this.shadowRoot?.activeElement;this.focusedArrow=t?.matches(".arrow")?t:null}handleRowKey(e){if(e.ctrlKey||e.metaKey||e.altKey||e.key!==" "&&e.key!=="Enter"||!W(e.currentTarget??void 0))return;const t=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(t)||(e.preventDefault(),e.stopPropagation(),he(e))}updated(e){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),e.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(e)?this.revealCurrent("auto"):e.has("currentIndex")&&this.revealCurrent(this.motion),e.has("tracks")&&this.syncPage()}hasNewTracks(e){const t=e.get("tracks");return t?.length?t.length!==this.tracks.length||t.some((s,i)=>s.id!==this.tracks[i].id):!1}revealCurrent(e){const t=this.list,s=t?.querySelector("[aria-current]");if(!t||!s)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/X),t.classList.contains("paged")?e:"auto");return}const i=t.getBoundingClientRect(),r=s.getBoundingClientRect();r.top<i.top?t.scrollTop-=i.top-r.top:r.bottom>i.bottom&&(t.scrollTop+=r.bottom-i.bottom)}static get styles(){return[K,ti,ei]}};z([l({attribute:!1})],F.prototype,"tracks",2);z([l({type:Number})],F.prototype,"currentIndex",2);z([l({type:String})],F.prototype,"unknownLength",2);z([w()],F.prototype,"page",2);z([S("ol")],F.prototype,"list",2);F=z([P("ia-av-player-playlist"),N()],F);var si=Object.defineProperty,ii=Object.getOwnPropertyDescriptor,tt=(e,t,s,i)=>{for(var r=i>1?void 0:i?ii(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&si(t,s,r),r};let Y=class extends I{constructor(){super(...arguments),this.mediaType="audio",this.loopAvailable=!0,this.returnTo=null}open(e=null){this.dialog.open||(this.returnTo=e,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return h`<dialog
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
          ${g(zt)}
        </button>
        <h2 id="title">${n("Keyboard shortcuts")}</h2>
        <dl>
          ${Ps.filter(({videoOnly:e,loopOnly:t})=>(!e||this.mediaType==="video")&&(!t||this.loopAvailable)).map(({key:e,label:t})=>h`<div>
                <dt>${t()}</dt>
                <dd><kbd>${e()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(e){e.target===this.dialog&&this.close()}static get styles(){return[K,b`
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
      `]}};tt([l({type:String,attribute:"media-type"})],Y.prototype,"mediaType",2);tt([l({type:Boolean})],Y.prototype,"loopAvailable",2);tt([S("dialog")],Y.prototype,"dialog",2);Y=tt([P("ia-av-player-shortcuts"),N()],Y);const Ct=String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`,ri=new RegExp(String.raw`^\s*${Ct}\s*-->\s*${Ct}(?:\s.*)?$`),oi=/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/,ni=/<\/?[a-z\d][^>]*>/gi,fe={amp:"&",lt:"<",gt:">",nbsp:" ",lrm:"‎",rlm:"‏"},ai=new RegExp(`&(${Object.keys(fe).join("|")});`,"g");function Mt(e){return e.replace(",",".").split(":").reduce((t,s)=>t*60+Number(s),0)}const li=e=>e.join(`
`).replace(ni,"").replace(ai,(t,s)=>fe[s]).trim();function hi(e){const t=e.split(`
`);if(oi.test(t[0]))return null;const s=t.findIndex(m=>m.includes("-->")),i=s<0?null:ri.exec(t[s]);if(!i)return null;const r=Mt(i[1]),o=Mt(i[2]),a=li(t.slice(s+1));return o>r&&a?{start:r,end:o,text:a}:null}function me(e){return e.replace(/^\ufeff/,"").replace(/\r\n?/g,`
`).split(/\n(?:[ \t]*\n)+/).map(t=>hi(t.replace(/^\n+/,""))).filter(t=>!!t).sort((t,s)=>t.start-s.start)}async function ge(e){const t=await fetch(e);if(!t.ok)throw new Error(`${t.status} for ${e}`);return t.text()}const ci=e=>JSON.stringify(e.map(t=>[t.url,t.label,t.lang]));function Lt(e,t){const s=e.findIndex(i=>i.lang===t.lang&&i.label===t.label);return s>=0?s:e.findIndex(i=>i.lang===t.lang)}const pi=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;");class ui{constructor(t){this.captions=[],this.key="",this.shown=null,this.videoFullscreen=!1,this.pictureInPicture=!1,this.request=0,this.files=new Map,this.texts=new WeakMap,this.options=t;const{video:s}=t;for(const i of["seeked","emptied"])s.addEventListener(i,()=>this.refresh());this.followNativeDisplays(s)}followNativeDisplays(t){const s=o=>{this.videoFullscreen=o,this.updateMode()},i=o=>{this.pictureInPicture=o,this.updateMode()},r={webkitbeginfullscreen:()=>s(!0),webkitendfullscreen:()=>s(!1),enterpictureinpicture:()=>i(!0),leavepictureinpicture:()=>i(!1),webkitpresentationmodechanged:()=>i(t.webkitPresentationMode==="picture-in-picture")};for(const[o,a]of Object.entries(r))t.addEventListener(o,a)}get index(){return this.shown?this.captions.indexOf(this.shown):-1}sync(){const t=this.options.track(),s=t?.captions??[],i=s===this.captions;if(t?.id===this.trackId&&i)return;const r=ci(s),o=t?.id===this.trackId&&r===this.key,a=this.index;if(this.trackId=t?.id,this.captions=s,this.key=r,o){a>=0&&(this.shown=s[a]);return}this.apply(s[this.carried()]??null)}select(t){this.sync();const s=this.captions[t];!s&&t!==-1||(this.wanted=s??null,this.apply(s??null))}toggle(){if(this.sync(),this.shown){this.select(-1);return}const t=this.last?Lt(this.captions,this.last):-1;this.select(Math.max(t,0))}carried(){return this.wanted===null?-1:this.wanted?Lt(this.captions,this.wanted):this.captions.findIndex(t=>t.default)}apply(t){const s=this.shown;this.shown=t,t&&(this.last=t),s?.url!==t?.url&&(this.request+=1,this.clear(),this.options.onChange(t),t&&this.fill(t))}async fill(t){const{request:s}=this;let i=[];try{i=await this.read(t.url)}catch{}if(s===this.request){if(!i.length){this.files.delete(t.url),this.shown=null,this.options.onChange(null),this.options.onFail();return}this.addCues(i)}}read(t){let s=this.files.get(t);return s||(s=this.options.load(t).then(me),this.files.set(t,s),s.catch(()=>this.files.delete(t))),s}addCues(t){const s=this.ensureTrack();for(const{start:i,end:r,text:o}of t){const a=new VTTCue(i,r,pi(o));this.texts.set(a,o),s.addCue(a)}}ensureTrack(){return this.textTrack||(this.textTrack=this.options.video.addTextTrack("subtitles"),this.textTrack.addEventListener("cuechange",()=>this.refresh()),this.updateMode()),this.textTrack}updateMode(){if(!this.textTrack)return;const t=this.videoFullscreen||this.pictureInPicture;this.textTrack.mode=t?"showing":"hidden"}clear(){const t=this.textTrack?.cues;for(;t?.length;)this.textTrack.removeCue(t[0]);this.options.onText("")}refresh(){const t=Array.from(this.textTrack?.activeCues??[]);this.options.onText(t.map(s=>this.texts.get(s)??"").join(`
`))}}var di=Object.defineProperty,fi=Object.getOwnPropertyDescriptor,E=(e,t,s,i)=>{for(var r=i>1?void 0:i?fi(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&di(t,s,r),r};function mi(e){const t=me(e);if(!t.length)throw new Error("No cues in the transcript");return new Ke(t.map((s,i)=>new ze(i,s.start,s.end-fs,s.text,!1)))}let _=class extends I{constructor(){super(...arguments),this.label="",this.open=!1,this.currentTime=0,this.duration=0,this.load=ge,this.files=new Map,this.refocus=!1}async show(e){let t=this.files.get(e);t||(t=this.load(e).then(mi),this.files.set(e,t),t.catch(()=>this.files.delete(e)));let s=null;try{s=await t}catch{}e!==this.url||!this.open||this.result?.url===e||(this.result={url:e,transcript:s},s||this.dispatchEvent(new CustomEvent("transcripterror")))}willUpdate(e){if(!(!e.has("url")&&!e.has("open"))&&((e.has("url")||!this.result?.transcript)&&(this.result=void 0),e.has("url"))){const t=this.shadowRoot?.activeElement;this.refocus=!!t&&!!this.panel?.contains(t)}}updated(e){this.refocus&&(this.refocus=!1,this.toggle?.focus()),(e.has("url")||e.has("open"))&&this.open&&this.url&&!this.result&&this.show(this.url)}render(){return this.url?h`
      <div class="row">
        <button
          type="button"
          class="toggle"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="panel"
          @click=${()=>this.setOpen(!this.open)}
        >
          ${g(Ie)}
          <span>${this.label}</span>
          <span class=${k({caret:!0,closed:!this.open})}>
            ${g(He)}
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
    `:u}get bodyTemplate(){const{result:e}=this;if(!e||e.url!==this.url)return h`<div class="note" aria-hidden="true">
        <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
      </div>`;if(!e.transcript)return h`<div class="note">
        ${n("The transcript couldn't be loaded.")}
      </div>`;const t=Math.max(this.duration,this.currentTime);return Ve(e.url,h`<ia-transcript-view
        class=${k({hours:t>=ds})}
        .config=${e.transcript}
        .currentTime=${this.currentTime}
        .keyboardNavigation=${!0}
        @transcriptEntrySelected=${this.handlePick}
      ></ia-transcript-view>`)}setOpen(e){this.open=e,this.dispatchEvent(new CustomEvent("transcripttoggle",{detail:{open:e}}))}handleKeyDown(e){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggle?.focus(),this.setOpen(!1))}handlePick(e){const t=e.currentTarget;this.dispatchEvent(new CustomEvent("transcriptpick",{detail:{seconds:e.detail.entry.start}})),queueMicrotask(()=>t.autoScroll=!0)}static get styles(){return[K,b`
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

        @container (min-width: ${y(us)}px) {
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
      `]}};E([l({type:String})],_.prototype,"url",2);E([l({type:String})],_.prototype,"label",2);E([l({type:Boolean})],_.prototype,"open",2);E([l({type:Number})],_.prototype,"currentTime",2);E([l({type:Number})],_.prototype,"duration",2);E([l({attribute:!1})],_.prototype,"load",2);E([w()],_.prototype,"result",2);E([S(".toggle")],_.prototype,"toggle",2);E([S(".panel")],_.prototype,"panel",2);_=E([P("ia-av-player-transcript"),N()],_);var gi=Object.defineProperty,bi=Object.getOwnPropertyDescriptor,V=(e,t,s,i)=>{for(var r=i>1?void 0:i?bi(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&gi(t,s,r),r};function yi(e,t,s,i=pt){const r=(e-t.left-i/2)/(t.width-i);return{x:e-s.left,stageWidth:s.width,fraction:Math.min(Math.max(r,0),1)}}class vi{constructor(t,s){this.pointer=null,this.move=i=>{this.dragging||i.pointerType!=="mouse"||!this.hovers()||this.follow(i,i.currentTarget)},this.leave=()=>{this.dragging||this.set(null)},this.down=i=>{if(i.button!==0)return;const r=i.currentTarget;this.release(),this.dragging=new AbortController;const{signal:o}=this.dragging;window.addEventListener("pointermove",a=>this.follow(a,r),{signal:o});for(const a of["pointerup","pointercancel"])window.addEventListener(a,m=>this.drop(m,r),{signal:o});this.follow(i,r)},this.host=t,this.hovers=s,t.addController(this)}reset(){this.release(),this.pointer=null}hostDisconnected(){this.reset()}drop(t,s){this.release(),t.pointerType==="mouse"&&this.hovers()&&t.composedPath().includes(s)||this.set(null)}release(){this.dragging?.abort(),this.dragging=void 0}follow(t,s){this.set(yi(t.clientX,s.getBoundingClientRect(),this.host.getBoundingClientRect()))}set(t){!t&&!this.pointer||(this.pointer=t,this.host.requestUpdate())}}let L=class extends I{constructor(){super(...arguments),this.seconds=0,this.pointerX=0,this.stageWidth=0,this.compact=!1}render(){const{url:e}=this;return h`${e&&e!==this.failedUrl?h`<img src=${e} alt="" @error=${()=>this.failedUrl=e} />`:u}
      <div class="label">${D(this.seconds,H)}</div>
      <div class="caret"></div>`}updated(){const e=this.offsetWidth,t=Math.max(Math.min(this.pointerX-e/2,this.stageWidth-Tt-e),Tt);this.style.setProperty("left",`${t}px`),this.style.setProperty("--caret-x--",`${this.pointerX-t}px`)}static get styles(){return b`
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
    `}};V([l({type:Number})],L.prototype,"seconds",2);V([l({type:String})],L.prototype,"url",2);V([l({type:Number})],L.prototype,"pointerX",2);V([l({type:Number})],L.prototype,"stageWidth",2);V([l({type:Boolean,reflect:!0})],L.prototype,"compact",2);V([w()],L.prototype,"failedUrl",2);L=V([P("ia-av-player-preview")],L);const xi=/^(\d{6})\.jpg$/;function wr(e,t,s,i=bs){const r=`${e}.thumbs/${s}_`;return t.flatMap(o=>{if(!o.startsWith(r))return[];const a=xi.exec(o.slice(r.length));return a?[{name:o,seconds:Number(a[1])}]:[]}).sort((o,a)=>o.seconds-a.seconds).map(({name:o,seconds:a},m)=>({start:m===0?0:Math.max(a-i,0),url:je(e,o)}))}function wi(e,t){let s;for(const i of e){if(i.start>t)break;s=i}return s}var Ti=Object.defineProperty,ki=Object.getOwnPropertyDescriptor,x=(e,t,s,i)=>{for(var r=i>1?void 0:i?ki(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&Ti(t,s,r),r};const Si="button, input, .bar, .endscreen",be=e=>e.composedPath().some(t=>t instanceof Element&&t.matches(".endscreen")),_i=b`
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
`,$i=b`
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
    --ia-theme-scrubber-thumb-diameter: ${y(pt)}px;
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
`,Ei=b`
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
`,Pi=b`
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
`,Ai=b`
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

  @container (max-width: ${y(ns-.02)}px) {
    .surface:not(.compact) .buttons button {
      width: 40px;
    }

    .surface.has-end-screen:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${y(as-.02)}px) {
    .surface.has-end-screen:not(.compact) .buttons button {
      width: 40px;
    }
  }

  /*
    With the cast button, the full bar has to give up room sooner. These come
    after the rules above, to win over them.
  */
  @container (max-width: ${y(ls-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 40px;
    }
  }

  @container (max-width: ${y(hs-.02)}px) {
    .surface.has-cast:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${y(cs-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 36px;
    }
  }

  @container (max-width: ${y(ps-.02)}px) {
    .surface.has-cast.compact .total {
      display: none;
    }
  }
`,Oi=b`
  .endscreen {
    position: absolute;
    inset: 0 0 44px 0;
    box-sizing: border-box;
    padding-bottom: 17px;
    overflow: auto;
    background: rgba(0, 0, 0, 0.7);
    color: var(--av-player-icon-active-color--, #fff);
  }
`,Ri=b`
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
`;let v=class extends d{constructor(){super(...arguments),this.fullscreenAvailable=!1,this.fullscreen=!1,this.pictureInPictureAvailable=!1,this.pictureInPicture=!1,this.captions=[],this.captionIndex=-1,this.captionText="",this.qualities=[],this.quality=-1,this.thumbnails=[],this.controlsHideDelay=Jt,this.pressDismissed=()=>!1,this.hasEndScreen=!1,this.endScreenShown=!1,this.endScreenOpened=!1,this.endScreenLabel="",this.compact=!1,this.dismissed=!1,this.barFocused=!1,this.scrubAction="seekTo",this.orderButtonsFrom=gs,this.seekHover=new vi(this,()=>!this.compact),this.pointerOnBar=!1,this.press={type:"",onlyCloses:!1,barShown:!0},this.pointerFocused=null,this.resizes=new ResizeObserver(([e])=>{this.compact=e.contentRect.width<rs})}get keyRoot(){return this.shadowRoot?.querySelector(".surface")}get settingsIcon(){return Ne}get playGlyph(){return this.state.status==="loading"&&!this.compact?g(jt):super.playGlyph}get menuButtons(){const e=this.shadowRoot?.querySelector(".cc"),t=super.menuButtons;return e?[...t,e]:t}get menuSections(){const e=super.menuSections;return this.qualities.length>1&&e.unshift(this.qualitySection),this.captions.length&&e.push(this.captionSection),e}get qualitySection(){return{id:"quality",label:n("Quality"),icon:Be,options:this.qualities.map(({index:e,source:t})=>({value:e,label:t.label??`${t.height}p`})),selected:this.quality}}get captionSection(){return{id:"captions",label:n("Captions"),icon:wt,options:[{value:-1,label:n("Off")},...this.captions.map(({label:e},t)=>({value:t,label:e}))],selected:this.captionIndex}}optionAction(e){const{section:t,value:s}=e;return t==="quality"?{type:"setQuality",value:s}:t==="captions"?{type:"setCaption",value:s}:super.optionAction(e)}keyAction(e,t){const s={seek:this.seekStep,volume:this.volumeStep};return oe(e,t,s,!0)}handleKeyDown(e){this.activity();const t=this.endScreenShown&&this.endScreenOpened;if(e.key==="Escape"&&!this.menuOpen&&t){e.preventDefault(),e.stopPropagation(),this.send({type:"toggleEndScreen"}),this.shadowRoot?.querySelector(".end-button")?.focus();return}e.key!=="Escape"&&be(e)||super.handleKeyDown(e)}get barHidden(){return this.endScreenShown||this.casting?!1:this.state.status==="idle"?!this.barFocused:this.dismissed}render(){const{status:e}=this.state;return h`
      <div
        class=${k({surface:!0,compact:this.compact,idle:e==="idle"&&!this.endScreenShown&&!this.casting,hidden:this.barHidden,playing:e==="playing","has-end-screen":this.hasEndScreen,"has-cast":this.castAvailable})}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${e==="error"?this.errorTemplate:[this.castingTemplate,this.captionTemplate,this.endScreenTemplate,this.centerTemplate,this.barTemplate,this.previewTemplate,this.endScreenShown?u:this.sleepLeftTemplate,this.endScreenShown?u:this.loopChipTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:u}
    `}get errorTemplate(){return h`<div class="error">
      <span>${n("This video can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${n("Try again")}
      </button>
      ${this.casting?this.castTemplate:u}
      ${this.fullscreen?this.fullscreenTemplate:u}
    </div>`}get castingTemplate(){const e=this.castDevice;if(!this.casting||!e||this.endScreenShown)return u;const t=this.state.status==="loading"&&!this.compact;return h`<div class=${k({casting:!0,busy:t})}>
      ${n(T`Playing on ${e}`)}
    </div>`}get endScreenTemplate(){return h`<div
      class="endscreen"
      part="endscreen"
      role="region"
      aria-label=${this.endScreenLabel}
      ?hidden=${!this.endScreenShown}
    >
      <slot name="endscreen"></slot>
    </div>`}get centerTemplate(){const{status:e,wantsToPlay:t}=this.state,s=e==="idle";return this.endScreenShown?u:this.compact?h`<div class=${k({center:!0,hideable:!s})}>
      ${s?u:this.backTemplate} ${this.bigPlayTemplate(t)}
    </div>`:e==="loading"?this.spinnerTemplate:s&&!this.casting?this.bigPlayTemplate(t):u}get spinnerTemplate(){return h`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`}bigPlayTemplate(e){return h`<button
      type="button"
      class=${k({play:!0,big:!0,pausable:e})}
      aria-label=${e?n("Pause"):n("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get barTemplate(){const e=this.state.duration>=os;return h`<div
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
        ${this.trackCount>1?this.trackButtonsTemplate:u}
        ${this.endButtonTemplate} ${this.castTemplate} ${this.captionsTemplate}
        ${this.settingsTemplate} ${this.pictureInPictureTemplate}
        ${this.fullscreenTemplate}
      </div>
    </div>`}get barStartTemplate(){const{compact:e,endScreenShown:t}=this;return[!e||t?this.playTemplate:u,e?u:this.backTemplate,this.volumeTemplate,!e||!t?this.timeTemplate:u]}get endButtonTemplate(){if(!this.hasEndScreen)return u;const e=this.endScreenShown&&!this.endScreenOpened;return h`<button
      type="button"
      class="end-button"
      aria-label=${this.endScreenLabel}
      aria-pressed=${this.endScreenShown?"true":"false"}
      aria-disabled=${e?"true":"false"}
      @click=${()=>{e||this.send({type:"toggleEndScreen"})}}
    >
      ${g(De)}
    </button>`}get captionsTemplate(){return this.captions.length?h`<button
      type="button"
      class="cc"
      aria-label=${n("Captions")}
      aria-pressed=${this.captionIndex>=0?"true":"false"}
      @click=${this.toggleCaptionMenu}
    >
      ${g(wt)}
    </button>`:u}toggleCaptionMenu(e){this.menuOpen&&this.menuSection==="captions"?this.closeMenu():this.openMenu(e.currentTarget,"captions")}get captionTemplate(){return this.captionText?h`<div class="captions"><span>${this.captionText}</span></div>`:u}get previewTemplate(){const{pointer:e}=this.seekHover,{duration:t}=this.state;if(!e||!t)return u;const s=e.fraction*t;return h`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${s}
      .url=${wi(this.thumbnails,s)?.url}
      .pointerX=${e.x}
      .stageWidth=${e.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`}get pictureInPictureTemplate(){return!this.pictureInPictureAvailable||this.compact?u:h`<button
      type="button"
      class="pip"
      aria-label=${n("Picture in picture")}
      aria-pressed=${this.pictureInPicture?"true":"false"}
      @click=${()=>this.send({type:"togglePictureInPicture"})}
    >
      ${g(Fe)}
    </button>`}get fullscreenTemplate(){return this.fullscreenAvailable?h`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen?n("Exit full screen"):n("Full screen")}
      @click=${()=>this.send({type:"toggleFullscreen"})}
    >
      ${g(this.fullscreen?Ue:qe)}
    </button>`:u}handleBarBlur(e){const t=e.currentTarget;this.barFocused=t.contains(e.relatedTarget)}get held(){let e=this.shadowRoot?.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return this.menuOpen||this.scrubbing||this.scrubValue!==null||this.pointerOnBar||!!e&&!e.classList.contains("surface")&&!W(e)&&e.matches(":focus-visible")}activity(){this.dismissed=!1,this.armHide()}armHide(){clearTimeout(this.hideTimer),this.state.status==="playing"&&(this.hideTimer=setTimeout(()=>{this.held?this.armHide():this.dismissed=!0},this.controlsHideDelay))}handlePointerDown(e){this.press={type:e.pointerType,onlyCloses:this.dismissedBy===e||this.pressDismissed(e),barShown:!this.barHidden},e.pointerType!=="touch"&&this.activity()}handlePointerMove(e){e.pointerType==="mouse"&&this.activity()}handleClick(e){const{status:t}=this.state;if(t==="error")return;e.composedPath().some(i=>i instanceof Element&&i.matches(Si))||this.press.onlyCloses?this.activity():this.press.type==="touch"&&t!=="idle"?this.toggleBar(this.press.barShown):this.send({type:"togglePlay"})}toggleBar(e){if(!e){this.activity();return}clearTimeout(this.hideTimer),this.dismissed=!0}willUpdate(e){if(super.willUpdate(e),this.pointerFocused=this.pointerFocusedButton(),(e.has("compact")||e.has("fullscreen")||e.has("endScreenShown")||e.has("casting"))&&(this.focusedBefore=this.shadowRoot?.activeElement),!e.has("state"))return;const t=e.get("state"),{status:s}=this.state;s!==t?.status&&(this.keepPlayFocused(t?.status),s!=="playing"&&(this.dismissed=!1),s==="error"&&(this.pointerOnBar=!1,this.barFocused=!1,this.seekHover.reset()))}keepPlayFocused(e){const t=this.shadowRoot?.activeElement;e==="idle"&&t?.classList.contains("big")&&(this.restoreFocus=!this.compact),this.state.status==="idle"&&t?.matches(".bar .play")&&(this.restoreFocus=!0)}updated(e){super.updated(e);const t=e.get("state");e.has("state")&&t?.status!==this.state.status&&this.armHide(),this.handOnFocus();const s=this.shadowRoot?.activeElement;this.pointerFocused&&s!==this.pointerFocused&&dt(s)}firstUpdated(){this.keyRoot?.addEventListener("click",ft,!0)}pointerFocusedButton(){const e=this.shadowRoot?.activeElement;return e&&W(e)?e:null}handOnFocus(){const e=this.focusedBefore;if(this.focusedBefore=void 0,!e||e.isConnected||e.matches(ce))return;const t=e.classList.contains("back")?".back":".play";(this.shadowRoot?.querySelector(t)??this.retryButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.resizes.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizes.disconnect(),clearTimeout(this.hideTimer),this.pointerOnBar=!1,this.barFocused=!1}static get styles(){return[K,Pi,$i,_i,pe,de,ue,Ei,Ai,Oi,Ri,b`
        .sleep-left {
          top: 8px;
          right: 8px;
        }

        .loop-chip {
          top: 8px;
          left: 8px;
        }

        .loop-marks {
          --loop-inset--: ${y(pt/2)}px;
        }

        .hidden.playing .sleep-left,
        .hidden.playing .loop-chip {
          opacity: 0;
          pointer-events: none;
        }

        .compact .long .total {
          display: none;
        }
      `]}};x([l({type:Boolean})],v.prototype,"fullscreenAvailable",2);x([l({type:Boolean})],v.prototype,"fullscreen",2);x([l({type:Boolean})],v.prototype,"pictureInPictureAvailable",2);x([l({type:Boolean})],v.prototype,"pictureInPicture",2);x([l({attribute:!1})],v.prototype,"captions",2);x([l({type:Number})],v.prototype,"captionIndex",2);x([l({type:String})],v.prototype,"captionText",2);x([l({attribute:!1})],v.prototype,"qualities",2);x([l({type:Number})],v.prototype,"quality",2);x([l({attribute:!1})],v.prototype,"thumbnails",2);x([l({type:Number,attribute:"controls-hide-delay"})],v.prototype,"controlsHideDelay",2);x([l({attribute:!1})],v.prototype,"pressDismissed",2);x([l({type:Boolean})],v.prototype,"hasEndScreen",2);x([l({type:Boolean})],v.prototype,"endScreenShown",2);x([l({type:Boolean})],v.prototype,"endScreenOpened",2);x([l({type:String})],v.prototype,"endScreenLabel",2);x([w()],v.prototype,"compact",2);x([w()],v.prototype,"dismissed",2);x([w()],v.prototype,"barFocused",2);v=x([P("ia-av-player-video-controls"),N()],v);function It(e,t){return e.webkitShowPlaybackTargetPicker?"airplay":e.remote?t?"adapter":"remote":null}function Ci(e,t,s){e.addEventListener("webkitplaybacktargetavailabilitychanged",i=>{const{availability:r}=i;t.available(r==="available")},{signal:s}),e.addEventListener("webkitcurrentplaybacktargetiswirelesschanged",()=>t.active(!!e.webkitCurrentPlaybackTargetIsWireless),{signal:s})}function Mi(e,t,s,i){const{remote:r}=e;r.addEventListener("connect",()=>s.active(!0),{signal:i}),r.addEventListener("disconnect",()=>s.active(!1),{signal:i}),r.watchAvailability(a=>{i.aborted||s.available(a)}).then(a=>{const m=()=>{r.cancelWatchAvailability(a).catch(()=>{})};i.aborted?m():i.addEventListener("abort",m)},()=>{i.aborted||s.available(t)})}function Li(e,t,s,i){t==="airplay"?Ci(e,s,i):t&&Mi(e,t==="adapter",s,i)}const Ii=/^((audio|video)\/mp4|audio\/(mpeg|mp3))\b/i,Ni={length:0,start:()=>0,end:()=>0};class Bi extends EventTarget{constructor(t,s){super(),this.preload="none",this.defaultPlaybackRate=1,this.url="",this.position=0,this.length=NaN,this.level=1,this.silent=!1,this.rate=1,this.stopped=!0,this.over=!1,this.ready=!1,this.spent=!1,this.queued=!1,this.request=0,this.rolling=!1,this.devicePaused=!0,this.errorSeen=!1,this.reports=0,this.closed=!1,this.session=t,this.describe=s,t.onState(i=>this.update(i))}get src(){return this.url}set src(t){this.url=t,this.position=0,this.length=NaN,this.over=!1,this.queueLoad()}get currentTime(){return this.position}set currentTime(t){const s=Math.abs(t-this.position)>Zt;this.position=t,this.over=!1,s&&this.ready&&!this.spent&&this.command(()=>this.session.seekTo(t)),this.emitSoon("seeked")}get duration(){return this.length}get paused(){return this.stopped}get ended(){return this.over}get readyState(){return this.ready?HTMLMediaElement.HAVE_METADATA:HTMLMediaElement.HAVE_NOTHING}get buffered(){return Ni}get volume(){return this.level}set volume(t){this.level=t,this.command(()=>this.session.setVolume(t)),this.emitSoon("volumechange")}get muted(){return this.silent}set muted(t){this.silent=t,this.command(()=>this.session.setMuted(t)),this.emitSoon("volumechange")}get playbackRate(){return this.rate}set playbackRate(t){this.rate=t,this.ready&&this.command(()=>this.session.setRate?.(t)),this.emitSoon("ratechange")}canPlayType(t){return Ii.test(t)?"probably":""}hasAttribute(t){return t==="src"&&!!this.url}removeAttribute(t){t==="src"&&(this.url="",this.request+=1,this.ready=!1,this.position=0,this.length=NaN,this.over=!1,this.command(()=>this.session.pause()))}load(){}play(){return this.stopped=!1,this.over=!1,this.spent?this.queueLoad():this.ready&&this.command(()=>this.session.play()),Promise.resolve()}pause(){this.stopped=!0,this.rolling=!1,this.ready&&this.command(()=>this.session.pause())}close(){this.closed=!0,this.request+=1}command(t){this.closed||t()}emit(t){this.dispatchEvent(new Event(t))}emitSoon(t){queueMicrotask(()=>this.emit(t))}queueLoad(){this.ready=!1,this.spent=!1,this.rolling=!1,this.request+=1,!this.queued&&(this.queued=!0,queueMicrotask(()=>this.sendLoad()))}sendLoad(){if(this.queued=!1,this.closed||!this.url)return;const{request:t}=this,s=!this.stopped,i=this.describe(this.url);this.devicePaused=!0,this.errorSeen=!1,this.session.load(i,s).then(()=>{t===this.request&&this.loaded(s,i.startTime)},()=>{t===this.request&&this.emit("error")})}loaded(t,s){this.ready=!0,this.position=s,this.command(()=>this.session.setRate?.(this.rate)),t===this.stopped&&this.command(()=>this.stopped?this.session.pause():this.session.play()),this.emit("loadedmetadata")}update(t){if(!this.closed&&(this.updateVolume(t),!!this.ready)){if(this.updateDuration(t.duration),t.error)this.fail();else if(t.ended)this.finish();else if(!this.spent){this.reports+=1;const s=this.reports;this.updateTime(t.currentTime),s===this.reports&&this.updatePlaying(t)}}}updateVolume({volume:t,muted:s}){t===this.level&&s===this.silent||(this.level=t,this.silent=s,this.emit("volumechange"))}updateDuration(t){!(t>0)||t===this.length||(this.length=t,this.emit("durationchange"))}updateTime(t){t!==this.position&&(this.position=t,this.emit("timeupdate"))}fail(){this.errorSeen||(this.errorSeen=!0,this.emit("error"))}finish(){this.spent||(this.spent=!0,this.over=!0,this.stopped=!0,this.rolling=!1,this.length>0&&(this.position=this.length),this.emit("ended"))}updatePlaying({paused:t,buffering:s}){t!==this.devicePaused&&(this.devicePaused=t,this.stopped=t,t&&(this.rolling=!1),this.emit(t?"pause":"play"),!t&&s&&this.emit("waiting")),!(t||this.stopped||s!==this.rolling)&&(this.rolling=!s,this.emit(s?"waiting":"playing"))}}class Di{constructor(t){this._kind=null,this.available=!1,this.native=!1,this.connecting=!1,this.generation=0,this.options=t}get kind(){return this._kind}get offered(){return this.available||this.active}get active(){return this.native||!!this.remote}get remoteControlled(){return!!this.remote}get deviceName(){return this.remote?.session.deviceName}get speedAvailable(){return!this.remote||!!this.remote.session.setRate}watch(){this.watcher?.abort();const t=this.options.media(),s=It(t,!!this.options.adapter());s!==this._kind&&(this.available=!1),this._kind=s,this.watcher=new AbortController,Li(t,this._kind,{available:i=>{this.available=i,this.options.onUpdate()},active:i=>this.setNative(i)},this.watcher.signal),this.options.onUpdate()}unwatch(){this.watcher?.abort(),this.available=!1,this.setNative(!1)}setNative(t){t!==this.native&&(this.native=t,this.options.onActive(t))}toggle(){if(this.remote){this.stop();return}const t=this.options.media(),s=It(t,!!this.options.adapter());s==="airplay"?t.webkitShowPlaybackTargetPicker():s==="remote"?t.remote.prompt().catch(()=>{}):s==="adapter"&&this.connect(this.options.adapter())}async connect(t){if(this.connecting)return;this.connecting=!0;const{generation:s}=this;let i=null;try{i=await t.connect()}catch{s===this.generation&&this.options.onFail()}finally{this.connecting=!1}i&&(s!==this.generation?i.end():this.start(i))}start(t){const s=new Bi(t,this.options.describe);this.remote=s,this.watcher?.abort(),t.onEnd(()=>{this.remote===s&&this.stop({endSession:!1})}),this.options.onStart(s),this.options.onActive(!0,t.deviceName)}stop({endSession:t=!0}={}){this.generation+=1;const{remote:s}=this;s&&(this.remote=void 0,s.close(),t&&s.session.end(),this.options.onStop(),this.watch(),this.options.onActive(!1,s.session.deviceName))}cancel(){this.stop(),this.unwatch()}}class Fi{constructor(t){this.videoActive=!1,this.lastActive=!1,this.options=t,this.video=t.video,this.video.addEventListener("webkitbeginfullscreen",()=>{this.videoActive=!0,this.sync()}),this.video.addEventListener("webkitendfullscreen",()=>{this.videoActive=!1,this.sync()}),this.video.addEventListener("pause",()=>{this.video.paused&&this.pending?.abort()})}get supported(){return!!(this.options.stage()??document.documentElement).requestFullscreen||!!this.video.webkitEnterFullscreen}get active(){if(this.videoActive)return!0;const t=this.options.stage(),s=t?.getRootNode();return!!t&&s?.fullscreenElement===t}sync(){const{active:t}=this;t!==this.lastActive&&(this.lastActive=t,this.options.onChange(t))}async toggle(){try{this.active?await this.exit():await this.enter()}catch{}}leaveVideo(){this.videoActive&&this.video.webkitExitFullscreen?.()}leave(){this.pending?.abort(),this.active?this.toggle():this.sync()}async exit(){if(this.videoActive){this.video.webkitExitFullscreen?.();return}try{await document.exitFullscreen()}finally{this.sync()}}async enter(){const t=this.options.stage();t?.requestFullscreen?await t.requestFullscreen():this.video.webkitEnterFullscreen&&this.enterVideo()}enterVideo(){if(this.pending?.abort(),this.video.readyState!==HTMLMediaElement.HAVE_NOTHING){this.video.webkitEnterFullscreen?.();return}this.pending=new AbortController,this.video.addEventListener("loadedmetadata",()=>{try{this.video.webkitEnterFullscreen?.()}catch{}},{once:!0,signal:this.pending.signal}),this.options.play()}}const Ui=2,qi=.5,j=(e,t)=>Math.max(t?Math.min(e,t):e,0);class Vi{constructor(){this.minSeconds=Ui,this._range=null,this._armed=!1}get range(){return this._range&&{...this._range}}get armed(){return this._armed&&this._range?.end!=null}markStart(t,s){const i=this._range?.end??null,r=j(t,s);i!==null&&r<i?this.fit(r,i,s,t):this.replace({start:r,end:null},!1)}markEnd(t,s){this.fit(this._range?.start??0,t,s,t)}set(t,s,i,r){this.fit(t,s,i,r)}clear(){this.replace(null,!1)}clampTo(t){const s=this._range;if(!s||!t)return!1;if(s.start>=t)return this.clear(),!0;if(s.end===null||s.end<=t)return!1;const i=this._armed;return this.fit(s.start,t,t,0),this._armed=i,!0}moved(t){const s=this._range?.end;this._armed=s!=null&&t<s}report(t){const s=this._range?.end;return s==null?null:(t<s&&(this._armed=!0),this._armed?s-t:null)}fit(t,s,i,r){let o=j(Math.min(t,s),i),a=j(Math.max(t,s),i);a-o<this.minSeconds&&(a=j(o+this.minSeconds,i),o=j(a-this.minSeconds,i)),this.replace({start:o,end:a},r<=a+qi)}replace(t,s){this._range=t,this._armed=s}}const mt="video/ogg",Hi=`${mt}; codecs="theora"`,Nt=e=>e.mimetype.startsWith(mt),Bt=(e,t)=>Math.min(Math.max(e,0),t),Dt=e=>JSON.stringify(e.sources.map(t=>t.url)),Ft=(e,t)=>!!t&&e.id===t.id&&Dt(e)===Dt(t);class Ki{constructor(t,s){this.unmuteVolume=Ye,this.order=new Ms,this.sleep=new Ns,this.loop=new Vi,this.listeners=new AbortController,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.failedSources=new Set,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this.resumedAt=null,this.moved=!1,this.loadReason="initial",this.carried=!1,this.pickUpDue=!1,this.chosen=!1,this.requestedTime=0,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=t,this.options=s,t.volume=Gt,this.lastVolume=this.volumeKey,this.listen()}listen(){const t={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>{this.clampLoop(),this.changed()},progress:()=>this.changed(),timeupdate:()=>this.handleTimeUpdate(),seeking:()=>this.handleSeeking(),seeked:()=>{this.keepPlace(),this.timeChanged()},volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()},{signal:s}=this.listeners;for(const i of["playing","pause","waiting","timeupdate","ratechange","seeked"])this.media.addEventListener(i,()=>this.countListening(),{signal:s});for(const[i,r]of Object.entries(t))this.media.addEventListener(i,r,{signal:s})}setMedia(t,{keepVolume:s=!1}={}){const i=this.media;if(t===i)return;const r=this.currentTime;this.keepPlace(),this.listeners.abort(),i.pause(),this.resetPreload(),this.clearSource(),this.sleep.rebase(),this.media=t,this.listeners=new AbortController,s||(t.volume=i.volume,t.muted=i.muted),this.lastVolume=this.volumeKey,this.applyRate(),this.listen(),this.rolling=!1,this.failed=!1,this.index>=0&&this.moveSource(r),this.changed()}moveSource(t){this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback()}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:t}=this.media;return this.index<0?0:Number.isFinite(t)&&t>0?t:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:t}=this.media,s=this.currentTime;for(let i=0;i<t.length;i+=1)if(t.start(i)<=s&&s<=t.end(i))return t.end(i);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(t){Number.isFinite(t)&&(this.media.volume=Bt(t,1),this.changed())}get muted(){return this.media.muted}set muted(t){this.media.muted=t,this.changed()}get playbackRate(){return this._rate}set playbackRate(t){t>0&&(this._rate=t,this.applyRate(),this.changed())}get shuffle(){return this.order.shuffle}set shuffle(t){t!==this.order.shuffle&&(this.order.shuffle=t,this.changed(),this.options.emit("shufflechange",{shuffle:t}))}get repeat(){return this.order.repeat}set repeat(t){t!==this.order.repeat&&(this.order.repeat=t,this.changed(),this.options.emit("repeatchange",{repeat:t}))}get sleepTimer(){return this.sleep.setting}get sleepTimerRemaining(){if(this.sleep.setting!=="track"){const s=this.sleep.remaining;return s===null?null:Math.max(s,0)}const{duration:t}=this;return t?Math.max(t-this.currentTime,0)/this.speed:null}setSleepTimer(t){t!==null&&!ne(t)||t===null&&this.sleep.setting===null||(this.sleep.set(t),this.countListening(),this.changed(),this.options.emit("sleeptimerchange",{sleepTimer:t,reason:t===null?"cancelled":"set"}))}get loopRange(){return this.loop.range}get loopMinSeconds(){return this.loop.minSeconds}set loopMinSeconds(t){t>0&&(this.loop.minSeconds=t)}markLoopStart(){this.index<0||(this.loop.markStart(this.currentTime,this.duration),this.loopChanged("set"))}markLoopEnd(){this.index<0||(this.loop.markEnd(this.currentTime,this.duration),this.loopChanged("set"))}setLoop(t,s){this.index<0||!Number.isFinite(t)||!Number.isFinite(s)||(this.loop.set(t,s,this.duration,this.currentTime),this.loopChanged("set"))}clearLoop(t="cleared"){this.loop.range&&(this.loop.clear(),t==="trackchange"?this.emitLoop(t):this.loopChanged(t))}clampLoop(){this.loop.clampTo(this.duration)&&this.emitLoop(this.loop.range?"set":"cleared")}loopChanged(t){this.changed(),this.emitLoop(t),this.runLoop()}emitLoop(t){this.options.emit("loopchange",{loop:this.loop.range,reason:t})}get looping(){return(this.options.canLoop?.()??!0)&&this.sleep.setting!=="track"}runLoop(){if(clearTimeout(this.loopTimer),this.between||this.media.paused||!this.wantsToPlay)return!1;if(!this.looping)return this.loop.moved(this.media.currentTime),!1;const t=this.loop.report(this.media.currentTime);if(t===null)return!1;if(t<=0)return this.wrapLoop(),!0;const s=t/this.speed;if(this.rolling&&s<ys){const i=Math.max(s*1e3,vs);this.loopTimer=setTimeout(()=>this.runLoop(),i)}return!1}wrapLoop(){const{start:t}=this.loop.range;this.sleep.count(this.media.currentTime,this.speed),this.sleep.rebase(),this.loop.moved(t),this.moveTo(t),this.options.onSeek?.(),this.timeChanged()}get speed(){return this.options.playingSpeed?.()??this._rate}get between(){return this.index<0||this.pendingSeek!==null||!!this.media.seeking}countListening(){if(this.media.ended)return;if(this.between){this.sleep.rebase();return}const t=this.sleep.count(this.media.currentTime,this.speed);this.media.paused&&this.sleep.rebase(),t&&(this.sleep.set(null),this.pause(),this.announceSleep())}announceSleep(){this.options.emit("sleeptimerchange",{sleepTimer:null,reason:"fired"})}get canGoNext(){return this.order.hasNext}get initialTrackId(){return this._initialTrackId}set initialTrackId(t){this._initialTrackId=t,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(t){this._startTime=t>0?t:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}startingPoint(t){return this.resumedAt=null,t==="initial"&&!this.startSpent?this._startTime||null:t!=="user"||!this.wantsToPlay?null:(this.resumedAt=this.keptPlace,this.resumedAt)}get keptPlace(){const{id:t,duration:s}=this.currentTrack;return this.options.resume?.positionFor(t,s)??null}pickUp(){const{resume:t}=this.options;if(!t||this.moved||this.loadReason==="auto")return;const s=!this.startSpent&&(this._startTime>0||!!this.options.startLinked?.());if(this.loadReason==="initial"&&s)return;const i=this.lastPlayed;this.chosen=!0,i>=0&&i!==this.index?(this.startSpent||this.order.start(this._tracks[i].id),this.startSpent=!0,this.load(i,"user")):this.goToKeptPlace()}get lastPlayed(){if(this.chosen||this._initialTrackId!=null)return-1;const t=this._tracks.map(s=>s.id);return this.options.resume?.lastTrack(t)??-1}goToKeptPlace(){if(this.pendingSeek!==null)return;const t=this.keptPlace;t!==null&&(this.resumedAt=t,this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=t:this.moveTo(t))}keepPlace(){this.between||this.options.resume?.keep(this.media.currentTime,this.media.duration)}followPlaces(t=!1){const s=this.options.itemId?.();if((!this.moved||this.loadedItem===void 0)&&(this.loadedItem=s),t&&(this.chosen=!1),t&&this.carried){this.options.resume?.load(void 0),this.replaceCurrent(),this.changed();return}const i=t&&this.moved;this.options.resume?.load(i?void 0:this.currentTrack?.id)}handleTimeUpdate(){if(!this.runLoop()){if(!this.between&&this.rolling&&!this.media.paused){const{resume:t}=this.options;t?.playing(),t?.report(this.media.currentTime,this.media.duration)}this.timeChanged()}}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const t=this._tracks.findIndex(s=>s.id===this._initialTrackId);return Math.max(t,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,sourceIndex:this.sourceIndex,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(t){const s=this._tracks,i=this.currentTrack;if(this._tracks=t,this.order.setItems(t),!(t.length===s.length&&t.every((o,a)=>Ft(o,s[a])))){const o=t.findIndex(a=>a.id===i?.id);i&&o>=0&&Ft(i,t[o])?this.index=o:this.carryOn(o)||(o<0&&(this.chosen=!1),this.replaceCurrent())}this.changed()}carryOn(t){const s=this.moved||this.wantsToPlay;if(t<0||this.finished||!s)return!1;const i=this.options.itemId?.();if(!i||i!==this.loadedItem)return!1;const r=this.index;this.index=t,this.failedSources.clear();const o=this.startingSource();return o<0?(this.index=r,!1):(this.carried=!0,this.switchSource(o),queueMicrotask(()=>this.carried=!1),!0)}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&(this.pickUpDue&&this.pickUp(),this.pickUpDue=!1,this.startPlayback())}unload(){this.index<0||(this.keepPlace(),this.options.resume?.load(void 0),this.clearLoop("trackchange"),this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play({pickUp:t=!0}={}){if(this.commands+=1,this.wantsToPlay=!0,this.options.onMove?.(),this.index<0){this.media.load(),this.pickUpDue=t,this.changed();return}t&&this.pickUp(),this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.keepPlace(),this.commands+=1,this.wantsToPlay=!1,this.pickUpDue=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(t){if(this.index<0||!Number.isFinite(t))return;const s=Bt(t,this.duration||Number.MAX_SAFE_INTEGER);!this.between&&!this.media.paused&&this.sleep.count(this.media.currentTime,this.speed),this.sleep.rebase(),this.commands+=1,this.finished=!1,this.startSpent=!0,this.moved=!0,this.chosen=!0,this.carried=!1,this.resumedAt=null,this.options.onMove?.(),this.loop.moved(s),this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=s:(this.pendingSeek=null,this.moveTo(s)),this.options.onSeek?.(),this.timeChanged()}seekBy(t){this.seekTo(this.currentTime+t)}select(t,s=!0){const i=this._tracks[t];i&&(!this.startSpent&&t!==this.index&&this.order.start(i.id),this.show(t,s))}show(t,s){if(this.startSpent=!0,this.chosen=!0,this.commands+=1,t===this.index){s&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=s,s||this.media.pause(),this.load(t,"user"),s&&this.startPlayback(),this.changed()}next(){const t=this.order.next();t!==void 0&&this.goTo(t)}previous(){const t=this.order.previous();if(t!==void 0){this.goTo(t);return}this.seekTo(0),this.play()}goTo(t){const s=this.indexOf(t);if(s!==this.index){this.show(s,!0);return}this.seekTo(0),this.play()}indexOf(t){return this._tracks.findIndex(s=>s.id===t)}playable(t){const i=t.mimetype===mt&&this.media instanceof HTMLVideoElement?Hi:t.mimetype;return this.media.canPlayType(i)!==""}firstPlayable(){return(this.currentTrack?.sources??[]).findIndex((s,i)=>!this.failedSources.has(i)&&this.playable(s))}startingSource(){const t=this.preferredHeight,s=t?this.currentTrack?.sources.findIndex(i=>i.height===t&&this.playable(i))??-1:-1;return s>=0?s:this.firstPlayable()}get qualities(){const t=(this.currentTrack?.sources??[]).map((r,o)=>({source:r,index:o})).filter(({source:r,index:o})=>!this.failedSources.has(o)&&this.playable(r)),s=t.every(({source:r})=>Nt(r)),i=new Map;for(const r of t){const{height:o}=r.source;!o||i.has(o)||(s||!Nt(r.source))&&i.set(o,r)}return[...i.values()].sort((r,o)=>r.source.height-o.source.height)}selectQuality(t){const s=this.currentTrack?.sources[t];return!s||!this.playable(s)||(this.preferredHeight=s.height,t===this.sourceIndex)?!1:(this.commands+=1,this.switchSource(t),!0)}switchSource(t){const s=this.currentTime,i=!this.wantsToPlay&&(this.status!=="idle"||s>0);this.sleep.rebase(),this.sourceIndex=t,this.failedSources.delete(t),this.failed=!1,this.rolling=!1,i&&(this.restorePreload??=this.media.preload,this.media.preload="metadata"),this.setSource(),this.pendingSeek=s||null,i&&this.media.load(),this.wantsToPlay&&this.startPlayback(),this.changed()}resetPreload(){this.restorePreload!==void 0&&(this.media.preload=this.restorePreload,this.restorePreload=void 0)}load(t,s){const{id:i}=this._tracks[t];this.keepPlace(),this.sleep.rebase(),s==="initial"&&!this.startSpent?this.order.start(i):this.order.jump(i),this.index=t,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.options.resume?.load(i),this.moved=!1,this.carried=!1,this.loadedItem=this.options.itemId?.(),this.loadReason=s,this.pendingSeek=this.startingPoint(s),this.clearLoop("trackchange"),this.resetPreload(),this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0?this.setSource():this.clearSource(),this.options.onMove?.();const r=this._tracks[t];this.options.emit("trackchange",{track:r,index:t,reason:s})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){this.sleep.rebase();const t=this.pendingSeek;this.failed=!1,this.rolling=!1,this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0||!this.wantsToPlay)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(t=>{t?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const t=this.currentTrack;t&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:t}))}handlePlay(){if(this.media.paused)return;const t=!this.wantsToPlay;this.wantsToPlay=!0,this.options.onMove?.();const{index:s}=this;t&&this.pickUp(),this.index!==s&&this.startPlayback(),this.changed()}moveTo(t){this.requestedTime=t,this.media.currentTime=t}handleSeeking(){Math.abs(this.media.currentTime-this.requestedTime)<=Zt||(this.finished=!1,this.moved=!0,this.sleep.rebase(),this.loop.moved(this.media.currentTime),this.options.onMove?.(),this.changed())}handlePlaying(){this.rolling=!0,this.moved=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.options.resume?.playing(),this.resumedAt!==null&&this.options.onResume?.(this.resumedAt),this.resumedAt=null,this.changed();const t=this.currentTrack;this.announcedStart||!t||(this.announcedStart=!0,this.options.emit("trackstarted",{track:t,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay&&this.keepPlace(),this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const t=this.currentTrack;if(!t||!this.wantsToPlay)return;const s=this.index;if(this.looping&&this.loop.armed){this.wrapLoop(),this.startPlayback();return}this.options.resume?.finished();const i=this.sleep.trackEnded(this.media.currentTime,this.speed);i&&this.sleep.set(null);const{commands:r}=this;if(this.options.emit("trackended",{track:t,index:s}),i){this.fallAsleep(t);return}if(r!==this.commands||this.currentTrack?.id!==t.id){this.settleAfterEnd();return}const o=this.order.advance();o.type==="replay"?this.replay():o.type==="play"?(this.load(this.indexOf(o.id),"auto"),this.startPlayback(),this.changed()):(this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),o.over&&this.options.emit("playlistended",void 0))}fallAsleep(t){const s=this.currentTrack?.id===t.id;this.pause(),this.rolling=!1,s&&this.media.ended&&(this.finished=!0),this.changed(),this.announceSleep(),s&&this.repeat==="off"&&!this.order.hasNext&&this.options.emit("playlistended",void 0)}replay(){this.sleep.rebase(),this.announcedStart=!1,this.options.onMove?.(),this.loop.moved(0),this.moveTo(0),this.options.onSeek?.(),this.startPlayback(),this.timeChanged()}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const t=this.currentTime;this.sleep.rebase(),this.failedSources.add(this.sourceIndex);const s=this.firstPlayable();if(s<0){this.pendingSeek=t||null,this.fail();return}this.sourceIndex=s,this.rolling=!1,this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback(),this.changed()}get pictureMissing(){const t=this.currentTrack?.sources[this.sourceIndex];return this.media instanceof HTMLVideoElement&&this.media.videoWidth===0&&!!t?.mimetype.startsWith("video/")}handleMissingPicture(){this.handleError(),this.failed&&this.clearSource()}handleMetadata(){if(this.pictureMissing){this.handleMissingPicture();return}this.pendingSeek!==null&&(this.checkResumedPlace(),this.moveTo(this.pendingSeek),this.pendingSeek=null,this.sleep.rebase()),this.resetPreload(),this.clampLoop(),this.changed()}checkResumedPlace(){const{resume:t}=this.options;this.resumedAt===null||!t||t.worthResuming(this.resumedAt,this.media.duration)||(this.resumedAt=null,this.pendingSeek=0)}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:t,muted:s}=this.media;this.options.emit("volumechange",{volume:t,muted:s})}handleRateChange(){const{playbackRate:t}=this.media;t===this.lastRate||!(t>0)||(this.lastRate=t,this._rate=t,this.changed(),this.options.emit("ratechange",{playbackRate:t}))}timeChanged(){this.changed();const{currentTime:t,duration:s}=this;this.options.emit("timeupdate",{currentTime:t,duration:s})}changed(){this.options.onChange();const t=this.status;t!==this.lastStatus&&(this.lastStatus=t,this.options.emit("statuschange",{status:t}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(t){this.applyVolume(t,t>(this.muted?0:this.volume))}stepVolume(t){this.applyVolume(this.volume+t,t>0)}applyVolume(t,s){this.volume=Math.round(t*100)/100,s&&(this.muted=!1)}}function zi(e=[]){return e.flatMap(t=>{if(!t.src)return[];try{return[{...t,src:new URL(t.src,document.baseURI).href}]}catch{return[]}})}const Ut=e=>e?[{src:e}]:[];function ji(e,t){const s=[e?.artwork,Ut(e?.posterUrl),t.artwork,Ut(t.artworkUrl)];return{title:e?.title??"",artist:e?.artist||t.artist||void 0,album:e?.album||t.album||void 0,artwork:s.map(zi).find(i=>i.length)??[]}}function qt({sizes:e=""}){const t=[...e.matchAll(/(\d+)x(\d+)/gi)].map(([,s,i])=>Number(s)*Number(i));return Math.max(0,...t)}function Wi(e=[]){return[...e].sort((t,s)=>qt(s)-qt(t))[0]}let Q=null;function O(e,t){try{navigator.mediaSession.setActionHandler(e,t)}catch{}}const Gi=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class Yi{constructor(t){this.id=Symbol("av-media-session"),this.handlers=t}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return Q===this.id}claim(t){if(!this.available)return;const s=Q!==null&&!this.isOwner;Q=this.id,s&&this.clearPosition(),this.update(t),navigator.mediaSession.playbackState="playing"}update(t){if(!this.isOwner)return;const{title:s,artist:i,album:r,artwork:o,multiTrack:a}=t;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:s,artist:i??"",album:r??"",artwork:o??[]})),this.setHandlers(a,t.seekSeconds)}setHandlers(t,s){const{play:i,pause:r,seekTo:o,seekBy:a,previous:m,next:$}=this.handlers;O("play",()=>i()),O("pause",()=>r()),O("seekto",gt=>{gt.seekTime!==void 0&&o(gt.seekTime)}),O("previoustrack",t?()=>m():null),O("nexttrack",t?()=>$():null),O("seekbackward",t?null:()=>a(-s)),O("seekforward",t?null:()=>a(s))}setPlaying(t){this.isOwner&&(navigator.mediaSession.playbackState=t?"playing":"paused")}setPosition(t,s,i){this.isOwner&&[t,s,i].every(Number.isFinite)&&(!(t>0)||!(i>0)||navigator.mediaSession.setPositionState?.({duration:t,position:Math.min(Math.max(s,0),t),playbackRate:i}))}clearPosition(){this.isOwner&&navigator.mediaSession.setPositionState?.()}release(){if(this.isOwner&&(this.clearPosition(),Q=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const t of Gi)O(t,null)}}}const st="picture-in-picture";class Xi{constructor(t,s){this._active=!1,this.video=t,this.onChange=s,t.addEventListener("enterpictureinpicture",()=>this.set(!0)),t.addEventListener("leavepictureinpicture",()=>this.set(!1)),t.addEventListener("webkitpresentationmodechanged",()=>this.set(this.video.webkitPresentationMode===st))}get supported(){return this.standard||this.webkit}get active(){return this._active}async toggle(){try{this.standard?await this.toggleStandard():this.webkit&&this.video.webkitSetPresentationMode?.(this.active?"inline":st)}catch{}}get standard(){return!!document.pictureInPictureEnabled&&!!this.video.requestPictureInPicture}get webkit(){return!!this.video.webkitSupportsPresentationMode?.(st)}async toggleStandard(){this.active?await document.exitPictureInPicture():await this.video.requestPictureInPicture()}set(t){t!==this._active&&(this._active=t,this.onChange(t))}}const Vt=1,Qi="-off",Ji=86400,Ht=/^[0-9a-z]{1,13}$/,Zi=BigInt("0xcbf29ce484222325"),tr=BigInt("0x100000001b3");function ye(e){let t=Zi;for(const s of new TextEncoder().encode(e))t=BigInt.asUintN(64,(t^BigInt(s))*tr);return t.toString(36)}const it=(e,t)=>ye(JSON.stringify([e,t])),rt=e=>ye(JSON.stringify([e])),ot=e=>!!e&&typeof e=="object"&&!Array.isArray(e),er=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&t>=0),Kt=e=>Math.max(...Object.values(e).map(([,t])=>t));function nt(e,t,s){return Object.fromEntries(Object.entries(e).sort(([,i],[,r])=>s(r)-s(i)).slice(0,Math.max(Math.floor(t)||0,0)))}class sr{constructor(t,s=()=>localStorage,i=Date.now){this.played=!1,this.held=!1,this.savedAt=0,this.declined=!1,this.settings=t,this.getStorage=s,this.now=i}get storage(){try{const t=this.getStorage();return t.getItem(this.settings().storageKey),t}catch{return}}get offKey(){return`${this.settings().storageKey}${Qi}`}get available(){const{itemId:t,off:s}=this.settings();return!s&&!!t&&!!this.storage}get enabled(){return this.declined?!1:this.storage?.getItem(this.offKey)===null}setEnabled(t){if(t&&this.enabled)return;this.savedPosition=void 0;const{storage:s}=this;this.declined=!1,t?this.held=!1:this.erase();try{t?s?.removeItem(this.offKey):s?.setItem(this.offKey,"1")}catch{this.declined=!t}}clear(){this.held=!0,this.erase()}hold(){this.held=!0}erase(){try{this.storage?.removeItem(this.settings().storageKey)}catch{}}worthResuming(t,s){const{nearStartSeconds:i,nearEndSeconds:r}=this.settings();return!(t>0)||t<i?!1:!s||!Number.isFinite(s)?!0:s-t>r}positionFor(t,s){const{itemId:i}=this.settings();if(!this.available||!this.enabled)return null;const o=this.read()[rt(i)]?.[it(i,t)]?.[0];return o===void 0?null:this.worthResuming(o,s)?o:null}lastTrack(t){const{itemId:s}=this.settings();if(!this.available||!this.enabled)return-1;const i=this.read()[rt(s)];if(!i)return-1;let r=-1,o=-1;return t.forEach((a,m)=>{const $=i[it(s,a)]?.[1]??-1;$>o&&([r,o]=[m,$])}),r}load(t){const{itemId:s}=this.settings();this.bound=s&&t!==void 0?{item:rt(s),track:it(s,t)}:void 0,this.played=!1,this.held=!1,this.savedAt=0,this.savedPosition=void 0}playing(){this.played=!0}report(t,s){const i=this.settings().saveSeconds*1e3;this.now()-this.savedAt>=i&&this.keep(t,s)}keep(t,s){if(!this.played||Math.floor(t)===this.savedPosition)return;this.savedPosition=Math.floor(t);const i=this.worthResuming(t,s)?Math.floor(t):null;this.write(i)}finished(){this.write(null),this.played=!1}prune(){const{off:t,storageKey:s}=this.settings();if(t)return;const i=this.storage?.getItem(s);if(i!=null)if(!this.enabled)this.erase();else{const r=this.read();this.encode(r)!==i&&this.store(r)}}write(t){const{bound:s}=this;if(!s||this.held||this.settings().off||!this.enabled)return;this.savedAt=this.now();const i=this.read(),r=i[s.item]??{};if(t===null){if(!r[s.track])return;delete r[s.track]}else r[s.track]=[t,Math.floor(this.savedAt/1e3)];i[s.item]=r,this.store(i)}read(){let t;try{const s=this.storage?.getItem(this.settings().storageKey);t=JSON.parse(s??"null")}catch{return{}}return!ot(t)||t.v!==Vt?{}:ot(t.items)?this.trim(t.items):{}}trim(t){const{maxItems:s,maxTracks:i}=this.settings(),r={};for(const[o,a]of Object.entries(t)){if(!Ht.test(o)||!ot(a))continue;const m=Object.entries(a).filter($=>Ht.test($[0])&&er($[1])&&this.fresh($[1]));m.length&&(r[o]=nt(Object.fromEntries(m),i,$=>$[1]),Object.keys(r[o]).length||delete r[o])}return nt(r,s,Kt)}fresh([,t]){const s=this.now()/1e3-t,i=this.settings().expireDays*Ji;return s<=i&&s>=-86400}encode(t){return JSON.stringify({v:Vt,items:t})}store(t){const{storageKey:s}=this.settings(),i=this.trim(t),r=nt(i,Object.keys(i).length/2,Kt);for(const o of[i,r])try{this.storage?.setItem(s,this.encode(o));return}catch{}this.erase()}}function ir(e,t){const s=new URL(e),i=s.search.slice(1).split("&").filter(r=>r&&r.split("=")[0]!=="start");return t!==void 0&&Number.isFinite(t)&&i.push(`start=${Math.max(0,Math.floor(t))}`),s.search=i.join("&"),s.href}var rr=Object.defineProperty,or=Object.getOwnPropertyDescriptor,p=(e,t,s,i)=>{for(var r=i>1?void 0:i?or(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(r=(i?a(t,s,r):a(r))||r);return i&&r&&rr(t,s,r),r};const nr=[],ar=[],lr=["albumTitle","artist","artwork","artworkUrl","backSeconds"];let c=class extends I{constructor(){super(),this.autoplay=!1,this.backSeconds=at,this.seekStep=Yt,this.volumeStep=Xt,this.playbackRates=Qt,this.controlsHideDelay=Jt,this.transcriptOpen=!1,this._shuffle=!1,this._repeat="off",this._noShuffle=!1,this._noRepeat=!1,this.sleepTimerMinutes=te,this._noSleepTimer=!1,this._noLoop=!1,this._noResume=!1,this.resumeMaxItems=ws,this.resumeMaxTracks=Ts,this.resumeExpireDays=ks,this.resumeNearStartSeconds=Ss,this.resumeNearEndSeconds=_s,this.resumeSaveSeconds=$s,this.resumeStorageKey=Es,this._externalTracks=null,this.refocusRows=!1,this.endScreenFilled=!1,this.endScreenOpened=!1,this.endScreenReported=!1,this.loadTimedText=ge,this.loadTranscript=e=>this.loadTimedText(e),this.announcement="",this.captionText="",this.autoplayTried=!1,this.audio=Object.assign(document.createElement("audio"),{preload:"none"}),this.video=Object.assign(document.createElement("video"),{preload:"none",playsInline:!0}),this._mediaType="audio",this.fullscreenControl=new Fi({video:this.video,stage:()=>this.stage,play:()=>this.play(),onChange:e=>{this.requestUpdate(),this.emit("fullscreenchange",{active:e})}}),this.pipControl=new Xi(this.video,e=>{this.requestUpdate(),this.emit("pictureinpicturechange",{active:e})}),this.captions=new ui({video:this.video,track:()=>this.mediaType==="video"?this.currentTrack:void 0,load:e=>this.loadTimedText(e),onText:e=>{this.captionText=e},onChange:e=>{this.requestUpdate(),this.emit("captionchange",{caption:e})},onFail:()=>{this.announcement=n("Captions couldn't be loaded.")}}),this.resume=new sr(()=>({itemId:this.itemId,off:this.noResume,maxItems:this.resumeMaxItems,maxTracks:this.resumeMaxTracks,expireDays:this.resumeExpireDays,nearStartSeconds:this.resumeNearStartSeconds,nearEndSeconds:this.resumeNearEndSeconds,saveSeconds:this.resumeSaveSeconds,storageKey:this.resumeStorageKey})),this.controller=new Ki(this.audio,{emit:(e,t)=>this.handleControllerEvent(e,t),onChange:()=>{this.captions.sync(),this.syncEndScreen(),this.requestUpdate()},onMove:()=>{this.endScreenOpened=!1},onSeek:()=>this.updatePosition(),playingSpeed:()=>this.casts.speedAvailable?this.playbackRate:1,canLoop:()=>!this.casts.remoteControlled,resume:this.resume,itemId:()=>this.itemId,startLinked:()=>new URLSearchParams(location.search).has("start"),onResume:e=>{const t=R(e);this.announcement=n(T`Picking up at ${t}`)}}),this.casts=new Di({adapter:()=>this.castAdapter,media:()=>this.localMedia,describe:e=>this.castMedia(e),onStart:e=>{this.pictureInPicture&&this.pipControl.toggle(),this.moveTo(e)},onStop:()=>{this.controller.pause(),this.moveTo(this.localMedia)},onActive:(e,t)=>{this.announceCast(e,t),this.requestUpdate(),this.emit("castchange",{active:e,deviceName:t})},onUpdate:()=>this.requestUpdate(),onFail:()=>{this.announcement=n("Couldn't connect to the device.")}}),this.mediaSession=new Yi({play:()=>this.play(),pause:()=>this.pause(),seekTo:e=>this.seekTo(e),seekBy:e=>this.seekBy(e),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:e=>this.seekBy(e),seekTo:e=>this.seekTo(e),scrubTo:e=>{this.seekTo(e),this.play()},seekToPercent:e=>{this.duration&&this.seekTo(this.duration*e/100)},setVolume:e=>this.controller.adjustVolume(e),changeVolume:e=>this.controller.stepVolume(e),setRate:e=>{this.playbackRate=e},toggleFullscreen:()=>{this.toggleFullscreen()},togglePictureInPicture:()=>{this.togglePictureInPicture()},toggleCaptions:()=>this.captions.toggle(),toggleEndScreen:()=>this.toggleEndScreen(),toggleCast:()=>this.casts.toggle(),setCaption:e=>this.selectCaption(e),setQuality:e=>this.selectQuality(e),setShuffle:e=>this.chooseShuffle(!!e),setRepeat:e=>this.chooseRepeat(B[e]),setSleepTimer:e=>this.chooseSleepTimer(e),markLoopStart:()=>this.markLoopStart(),markLoopEnd:()=>this.markLoopEnd(),clearLoop:()=>this.clearLoop(),setResume:e=>this.chooseResume(!!e),clearResumeHistory:()=>{this.clearResumeHistory(),this.announcement=n("Saved places cleared")}};for(const e of[this.audio,this.video])e.setAttribute("x-webkit-airplay","allow");this.attachMedia(this.audio);for(const e of["loadedmetadata","resize","emptied"])this.video.addEventListener(e,()=>this.requestUpdate())}get shuffle(){return this.controller.shuffle}set shuffle(e){this._shuffle=!!e,this.applyOrder()}get repeat(){return this.controller.repeat}set repeat(e){this._repeat=B.includes(e)?e:"off",this.applyOrder()}get noShuffle(){return this._noShuffle}set noShuffle(e){this._noShuffle=!!e,this.applyOrder()}get noRepeat(){return this._noRepeat}set noRepeat(e){this._noRepeat=!!e,this.applyOrder()}get noSleepTimer(){return this._noSleepTimer}set noSleepTimer(e){this._noSleepTimer=!!e,this._noSleepTimer&&this.controller.setSleepTimer(null)}get noLoop(){return this._noLoop}set noLoop(e){this._noLoop=!!e,this._noLoop&&this.controller.clearLoop()}get loopMinSeconds(){return this.controller.loopMinSeconds}set loopMinSeconds(e){this.controller.loopMinSeconds=e}get itemId(){return this._itemId}set itemId(e){if((e||void 0)===this._itemId)return;this.controller.keepPlace();const t=!!this._itemId&&!!e;this._itemId=e||void 0,this.controller.followPlaces(t)}get noResume(){return this._noResume}set noResume(e){!!e!==this._noResume&&(this._noResume=!!e,this.controller.followPlaces())}get externalTracks(){return this._externalTracks}set externalTracks(e){const t=this.external;this._externalTracks=e??null,t!==this.external&&(this.external?this.enterExternal():this.syncEndScreen())}applyOrder(){this.controller.shuffle=this._shuffle&&!this._noShuffle,this.controller.repeat=this._noRepeat?"off":this._repeat}chooseShuffle(e){this.shuffle=e,this.announcement=e?n("Shuffle on"):n("Shuffle off")}chooseRepeat(e){this.repeat=e,this.announcement={off:n("Repeat off"),all:n("Repeating all tracks"),one:n("Repeating this track")}[e]}chooseSleepTimer(e){e===ht?this.setSleepTimer("track"):this.setSleepTimer(e===lt?null:e)}chooseResume(e){this.setResumeEnabled(e),this.announcement=e?n("Remembering your place"):n("No longer remembering your place. Saved places cleared.")}get resumeEnabled(){return this.resume.enabled}setResumeEnabled(e){this.noResume||(this.resume.setEnabled(e),e&&this.controller.keepPlace(),this.requestUpdate())}clearResumeHistory(){this.resume.clear(),this.requestUpdate()}get resumeControls(){const e=this.tracks.length>0&&this.resume.available;return{resumeAvailable:e,resumeEnabled:e&&this.resume.enabled}}followPage(){this.pageListeners?.abort(),this.pageListeners=new AbortController;const{signal:e}=this.pageListeners,t=()=>this.controller.keepPlace();window.addEventListener("pagehide",t,{signal:e}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&t()},{signal:e}),window.addEventListener("storage",s=>this.handleStorage(s),{signal:e})}handleStorage({key:e,newValue:t}){e!==null&&!e.startsWith(this.resumeStorageKey)||((e===null||e===this.resumeStorageKey&&t===null)&&this.resume.hold(),this.requestUpdate())}get sleepTimer(){return this.controller.sleepTimer}get sleepTimerRemaining(){return this.controller.sleepTimerRemaining}setSleepTimer(e){this.noSleepTimer||this.external||this.controller.setSleepTimer(e)}noteHeldLoop(){if(this.sleepTimer!=="track"||this.loopRange?.end==null)return;const e=n("The loop won't run until that sleep timer is off.");this.announcement=`${this.announcement}. ${e}`}announceSleepTimer({sleepTimer:e,reason:t}){t==="fired"?this.announcement=n("Sleep timer ended. Playback paused."):e===null?this.announcement=n("Sleep timer off"):e==="track"?this.announcement=n("Sleep timer set for the end of the track"):e===1?this.announcement=n("Sleep timer set for 1 minute"):this.announcement=n(T`Sleep timer set for ${e} minutes`),t==="set"&&this.noteHeldLoop()}get loopRange(){return this.controller.loopRange}setLoop(e,t){this.noLoop||this.external||this.controller.setLoop(e,t)}markLoopStart(){this.noLoop||this.external||this.controller.markLoopStart()}markLoopEnd(){this.noLoop||this.external||this.controller.markLoopEnd()}clearLoop(){this.controller.clearLoop()}announceLoop({loop:e,reason:t}){if(t!=="trackchange")if(!e)this.announcement=n("Loop cleared");else if(e.end===null){const s=R(e.start);this.announcement=n(T`Loop start set at ${s}`)}else{const s=R(e.start),i=R(e.end);this.announcement=n(T`Looping ${s} to ${i}`),this.noteHeldLoop()}}get loopControls(){return{loopAvailable:!this.noLoop&&this.tracks.length>0&&!this.casts.remoteControlled,loopRange:this.loopRange}}get orderControls(){return{shuffle:this.shuffle,shuffleAvailable:!this.noShuffle&&this.tracks.length>1,repeat:this.repeat,repeatAvailable:!this.noRepeat&&this.tracks.length>0}}get localMedia(){return this.mediaType==="video"?this.video:this.audio}moveTo(e){this.attachMedia(e),this.controller.setMedia(e,{keepVolume:!0})}castMedia(e){const{title:t,artist:s,album:i,artwork:r}=this.trackDescription;return{url:new URL(e,location.href).href,mimetype:this.currentTrack?.sources.find(o=>o.url===e)?.mimetype??"",title:t,artist:s,album:i,imageUrl:Wi(r)?.src,startTime:this.currentTime}}announceCast(e,t){if(e){if(this.announcement=t?n(T`Connected to ${t}.`):n("Connected to another device."),this.loopRange&&this.casts.remoteControlled){const s=n("The loop won't run while playing there.");this.announcement=`${this.announcement} ${s}`}}else this.announcement=t?n(T`Stopped playing on ${t}.`):n("Stopped playing on another device.")}get casting(){return this.casts.active}attachMedia(e){this.mediaListeners?.abort(),this.mediaListeners=new AbortController;const{signal:t}=this.mediaListeners;e.addEventListener("play",()=>{this.external&&this.pause()},{signal:t}),e.addEventListener("playing",()=>{this.external||this.mediaSession.claim(this.sessionInfo)},{signal:t});for(const s of["playing","durationchange","seeking","seeked","ratechange"])e.addEventListener(s,()=>this.updatePosition(),{signal:t})}get mediaType(){return this._mediaType}set mediaType(e){const t=e==="video"?"video":"audio";t!==this._mediaType&&(this.leaveScreenModes(),this.casts.cancel(),this._mediaType=t,this.endScreenFilled=!1,this.endScreenOpened=!1,this.attachMedia(this.localMedia),this.controller.setMedia(this.localMedia),this.isConnected&&this.casts.watch())}get fullscreen(){return this.fullscreenControl.active}get pictureInPicture(){return this.pipControl.active}toggleFullscreen(){return this.mediaType!=="video"||this.external?Promise.resolve():this.fullscreenControl.toggle()}togglePictureInPicture(){return this.mediaType!=="video"||this.external||this.casts.remoteControlled?Promise.resolve():this.pipControl.toggle()}leaveScreenModes(){this.fullscreenControl.leave(),this.pictureInPicture&&this.pipControl.toggle()}get external(){return!!this._externalTracks}enterExternal(){this.refocusRows=!!(this.shadowRoot?.activeElement??this.querySelector(":focus")),this.announcement="",this.endScreenOpened=!1,this.transcriptOpen=!1,this.casts.stop(),this.controller.setSleepTimer(null),this.pause(),this.mediaSession.release(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.controls?.dismiss(),this.leaveScreenModes()}async focusRows(){const e=this.playlist;e&&(await e.updateComplete,e.shadowRoot.activeElement||e.focusFirstRow())}get tracks(){return this.controller.tracks}set tracks(e){this.controller.setTracks(e??[]),this.refreshMediaSession()}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(e){this.controller.initialTrackId=e}get startTime(){return this.controller.startTime}set startTime(e){this.controller.startTime=e}get volume(){return this.controller.volume}set volume(e){this.controller.volume=e}get muted(){return this.controller.muted}set muted(e){this.controller.muted=e}get playbackRate(){return this.controller.playbackRate}set playbackRate(e){this.controller.playbackRate=e}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(e){this.controller.unmuteVolume=e}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:e=!1}={}){const t=new URL(this.shareUrl||location.href,location.href);return ir(t.href,e?this.currentTime:void 0)}play(){this.external||(this.announcement="",this.controller.play())}pause(){this.controller.pause()}togglePlay(){this.external||(this.announcement="",this.controller.togglePlay())}seekTo(e){this.controller.seekTo(e)}seekBy(e){this.controller.seekBy(e)}selectTrack(e,{play:t=!0}={}){this.external||(this.announcement="",this.controller.select(this.tracks.findIndex(s=>s.id===e),t))}selectCaption(e){this.announcement="",this.captions.select(e)}selectQuality(e){if(this.announcement="",!this.controller.selectQuality(e))return;const t=this.currentTrack.sources[e];this.emit("qualitychange",{source:t})}next(){this.external||(this.announcement="",this.controller.next())}previous(){this.external||(this.announcement="",this.controller.previous())}render(){const e=this.controller.state,t=this.orderControls,s=this.loopControls,i=this.resumeControls,r=this.mediaType==="video",o=r?n("Video player"):n("Audio player"),a=this.externalTracks;return h`
      ${r?u:this.audio}
      <section role="region" aria-label=${this.label??o}>
        <div class="external" ?hidden=${!a}>
          <slot name="external"></slot>
        </div>
        ${r?this.stageTemplate(e,t,s,i):this.audioControlsTemplate(e,t,s,i)}
        ${this.transcriptTemplate(e)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${a??this.tracks}
          .currentIndex=${a?this.externalIndex:e.trackIndex}
          .unknownLength=${a?ss:""}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${r?u:this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `}audioControlsTemplate(e,t,s,i){return h`<ia-av-player-audio-controls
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
      .loopAvailable=${s.loopAvailable}
      .loopRange=${s.loopRange}
      .resumeAvailable=${i.resumeAvailable}
      .resumeEnabled=${i.resumeEnabled}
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
    ></ia-av-player-transcript>`}handleTranscriptToggle(e){this.announcement="",this.transcriptOpen=e.detail.open,this.emit("transcripttoggle",e.detail)}handleTranscriptPick(e){this.announcement="";const t=this.mediaType==="video"?"seekTo":"scrubTo";this.actions[t](e.detail.seconds)}handleTranscriptError(){this.announcement=n("The transcript couldn't be loaded.")}stageTemplate(e,t,s,i){const r=this.casts.remoteControlled;return h`<div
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
        .loopAvailable=${s.loopAvailable}
        .loopRange=${s.loopRange}
        .resumeAvailable=${i.resumeAvailable}
        .resumeEnabled=${i.resumeEnabled}
        .backSeconds=${this.backSeconds}
        .seekStep=${this.seekStep}
        .volumeStep=${this.volumeStep}
        .playbackRates=${this.playbackRates}
        .controlsHideDelay=${this.controlsHideDelay}
        .fullscreenAvailable=${this.fullscreenControl.supported}
        .fullscreen=${this.fullscreen}
        .pictureInPictureAvailable=${this.pipControl.supported&&!r}
        .pictureInPicture=${this.pictureInPicture}
        .captions=${(r?void 0:this.currentTrack?.captions)??nr}
        .captionIndex=${this.captions.index}
        .captionText=${r?"":this.captionText}
        .speedAvailable=${this.casts.speedAvailable}
        .castAvailable=${this.casts.offered}
        .casting=${this.casting}
        .castDevice=${this.casts.deviceName}
        .airPlay=${this.casts.kind==="airplay"}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(e.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails??ar}
        .pressDismissed=${o=>this.contextMenu?.dismissedBy===o}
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
    </div>`}get externalIndex(){return(this.externalTracks??[]).findIndex(t=>t.id===this.externalTrackId)}get endScreenShown(){if(this.mediaType!=="video"||!this.endScreenFilled||this.external)return!1;const{status:e,canGoNext:t}=this.controller;if(e==="error")return!1;const s=e==="ended"&&!t;return this.endScreenOpened||s}syncEndScreen(){const e=this.endScreenShown;if(e===this.endScreenReported)return;this.endScreenReported=e;let t="closed";e&&(t=this.endScreenOpened?"button":"ended"),t==="ended"&&this.fullscreenControl.leaveVideo(),this.emit("endscreenchange",{shown:e,reason:t})}toggleEndScreen(){this.endScreenOpened||this.pause(),this.endScreenOpened=!this.endScreenOpened,this.syncEndScreen()}handleEndScreenSlot(e){const t=e.currentTarget;this.endScreenFilled=t.assignedElements({flatten:!0}).length>0,this.endScreenFilled||(this.endScreenOpened=!1),this.syncEndScreen()}qualityIndex(e){const t=this.currentTrack?.sources[e]?.height;return this.controller.qualities.find(({source:i})=>i.height===t)?.index??-1}get popupsTemplate(){return h`<ia-av-player-context-menu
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
      ></ia-av-player-shortcuts>`}firstUpdated(){this.resume.prune()}updated(e){e.has("castAdapter")&&this.followAdapter(),lr.some(t=>e.has(t))&&this.mediaSession.update(this.sessionInfo),this.mediaType==="video"&&this.updateStage(),this.refocusRows&&(this.refocusRows=!1,this.focusRows()),this.tryAutoplay()}updateStage(){const e=this.currentTrack?.posterUrl;e?this.video.getAttribute("poster")!==e&&(this.video.poster=e):this.video.removeAttribute("poster"),this.stage?.style.setProperty("--av-player-video-ratio--",String(this.videoRatio))}get videoRatio(){const{videoWidth:e,videoHeight:t}=this.video;if(e&&t)return e/t;const s=this.currentTrack?.sources.find(i=>i.width&&i.height);return s?s.width/s.height:et}handleFullscreenChange(e){e.stopPropagation(),this.fullscreenControl.sync()}tryAutoplay(){this.external||!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.controller.play({pickUp:!1}))}followAdapter(){this.castAdapter||this.casts.stop(),this.casts.watch()}connectedCallback(){super.connectedCallback(),this.casts.watch(),this.followPage()}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.leaveScreenModes(),this.casts.cancel(),this.pause(),this.pageListeners?.abort(),this.mediaSession.release()}handleAction(e){if(this.external)return;this.announcement="";const t=e.detail;this.actions[t.type]("value"in t?t.value:0)}handlePlayToggle(e){this.external||(e.preventDefault(),this.togglePlay())}handleTrackSelect(e){this.announcement="";const{index:t}=e.detail,s=this.externalTracks;if(s){this.emit("externaltrackselect",{track:s[t],index:t});return}this.controller.select(t)}handleContextMenu(e){this.announcement="",be(e)||this.contextMenu?.handleContextMenu(e)}handlePageChange(e){this.emit("playlistpagechange",e.detail)}handleLinkCopied(e){this.announcement=n("Link copied"),this.emit("linkcopied",e.detail)}handleCopyFailed(){this.announcement=n("Couldn't copy the link.")}handleShortcutsRequest(e){this.shortcuts?.open(e.detail.returnTo)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}get trackDescription(){return ji(this.currentTrack,{artist:this.artist,album:this.albumTitle,artwork:this.artwork,artworkUrl:this.artworkUrl})}get sessionInfo(){return{...this.trackDescription,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}refreshMediaSession(){this.mediaSession.update(this.sessionInfo),this.mediaSession.clearPosition(),this.updatePosition()}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.casts.speedAvailable?this.playbackRate:1)}handleControllerEvent(e,t){this.announce(e,t),e==="trackchange"&&this.refreshMediaSession(),e==="timeupdate"&&this.paused&&this.updatePosition(),e==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(e,t)}announce(e,t){if(e==="playbackerror"){this.announcement=this.mediaType==="video"?n("This video can't be played."):n("This track can't be played.");return}if(e==="sleeptimerchange"){this.announceSleepTimer(t);return}if(e==="loopchange"){this.announceLoop(t);return}if(e!=="trackchange")return;const{reason:s,track:i}=t;s==="auto"&&(this.announcement=n(T`Now playing: ${i.title}`))}static get styles(){return b`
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
              var(--av-player-video-ratio--, ${y(et)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${y(et)}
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
    `}};p([l({type:Boolean})],c.prototype,"autoplay",2);p([l({type:String,attribute:"album-title"})],c.prototype,"albumTitle",2);p([l({type:String})],c.prototype,"artist",2);p([l({attribute:!1})],c.prototype,"artwork",2);p([l({type:String,attribute:"artwork-url"})],c.prototype,"artworkUrl",2);p([l({type:String})],c.prototype,"label",2);p([l({type:String,attribute:"share-url"})],c.prototype,"shareUrl",2);p([l({type:Number,attribute:"back-seconds"})],c.prototype,"backSeconds",2);p([l({type:Number,attribute:"seek-step"})],c.prototype,"seekStep",2);p([l({type:Number,attribute:"volume-step"})],c.prototype,"volumeStep",2);p([l({attribute:!1})],c.prototype,"playbackRates",2);p([l({type:Number,attribute:"controls-hide-delay"})],c.prototype,"controlsHideDelay",2);p([l({type:String,attribute:"end-screen-label"})],c.prototype,"endScreenLabel",2);p([l({type:String,attribute:"transcript-label"})],c.prototype,"transcriptLabel",2);p([l({type:Boolean,attribute:"transcript-open"})],c.prototype,"transcriptOpen",2);p([l({type:Boolean})],c.prototype,"shuffle",1);p([l({type:String})],c.prototype,"repeat",1);p([l({type:Boolean,attribute:"no-shuffle"})],c.prototype,"noShuffle",1);p([l({type:Boolean,attribute:"no-repeat"})],c.prototype,"noRepeat",1);p([l({attribute:!1})],c.prototype,"sleepTimerMinutes",2);p([l({type:Boolean,attribute:"no-sleep-timer"})],c.prototype,"noSleepTimer",1);p([l({type:Boolean,attribute:"no-loop"})],c.prototype,"noLoop",1);p([l({type:Number,attribute:"loop-min-seconds"})],c.prototype,"loopMinSeconds",1);p([l({type:String,attribute:"item-id"})],c.prototype,"itemId",1);p([l({type:Boolean,attribute:"no-resume"})],c.prototype,"noResume",1);p([l({type:Number,attribute:"resume-max-items"})],c.prototype,"resumeMaxItems",2);p([l({type:Number,attribute:"resume-max-tracks"})],c.prototype,"resumeMaxTracks",2);p([l({type:Number,attribute:"resume-expire-days"})],c.prototype,"resumeExpireDays",2);p([l({type:Number,attribute:"resume-near-start-seconds"})],c.prototype,"resumeNearStartSeconds",2);p([l({type:Number,attribute:"resume-near-end-seconds"})],c.prototype,"resumeNearEndSeconds",2);p([l({type:Number,attribute:"resume-save-seconds"})],c.prototype,"resumeSaveSeconds",2);p([l({type:String,attribute:"resume-storage-key"})],c.prototype,"resumeStorageKey",2);p([l({attribute:!1})],c.prototype,"externalTracks",1);p([l({type:String,attribute:"external-track-id"})],c.prototype,"externalTrackId",2);p([S("ia-av-player-playlist")],c.prototype,"playlist",2);p([S("ia-av-player-audio-controls, ia-av-player-video-controls")],c.prototype,"controls",2);p([w()],c.prototype,"endScreenFilled",2);p([w()],c.prototype,"endScreenOpened",2);p([l({attribute:!1})],c.prototype,"loadTimedText",2);p([l({attribute:!1})],c.prototype,"castAdapter",2);p([w()],c.prototype,"announcement",2);p([w()],c.prototype,"captionText",2);p([S("ia-av-player-context-menu")],c.prototype,"contextMenu",2);p([S("ia-av-player-shortcuts")],c.prototype,"shortcuts",2);p([S(".stage")],c.prototype,"stage",2);p([l({type:String,attribute:"media-type"})],c.prototype,"mediaType",1);p([l({attribute:!1})],c.prototype,"tracks",1);p([l({type:String,attribute:"initial-track-id"})],c.prototype,"initialTrackId",1);p([l({type:Number,attribute:"start-time"})],c.prototype,"startTime",1);p([l({type:Number})],c.prototype,"volume",1);p([l({type:Boolean})],c.prototype,"muted",1);p([l({type:Number,attribute:"playback-rate"})],c.prototype,"playbackRate",1);p([l({type:Number,attribute:"unmute-volume"})],c.prototype,"unmuteVolume",1);c=p([P("ia-av-player"),N()],c);const Tr=Object.freeze(Object.defineProperty({__proto__:null,get IAAVPlayer(){return c}},Symbol.toStringTag,{value:"Module"}));export{Tr as i,wr as t};
