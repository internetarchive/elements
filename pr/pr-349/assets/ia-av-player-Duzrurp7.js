import{r as w,n as l,e as S,d as P,i as N,v as k,b as h,m as n,A as u,c as b,u as y,s as T,x as vt}from"./index-B-xgsdX1.js";import{l as B}from"./localized-decorator-20UkRMhm.js";import{i as g,a as K}from"./ia-status-indicator-g26w6YoU.js";import"./ia-waveform-progress-BWAhNwjp.js";import{_ as ze,a as xt,b as je,c as wt,d as Tt,e as kt,f as St,g as _t,h as $t,i as Et,j as be,k as Pt,l as ye,m as ve,n as At,o as Ot,p as xe,q as Rt,r as Ct,s as Mt,t as Lt,u as It,v as Nt,w as Bt,x as we,y as Dt,z as Ft,A as Ut,B as qt}from"./thumbnails-Ckfdhw-A.js";import{a as R}from"./ia-transcript-view-Cm5uDXVu.js";import"./ia-scrubber-bar-DE2u5bjS.js";import{r as We}from"./query-all-BFjqZU60.js";import{i as Vt}from"./keyed-DVrkVulQ.js";import{_ as Ht}from"./caret-open-BU5JI-w2.js";import{TranscriptConfig as Kt,TranscriptEntryConfig as zt}from"./models-Dh4PA4lW.js";import{d as jt}from"./download-url-CwtO5fl3.js";var Wt=Object.defineProperty,Gt=Object.getOwnPropertyDescriptor,U=(t,e,s,i)=>{for(var r=i>1?void 0:i?Gt(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Wt(e,s,r),r};let M=class extends N{constructor(){super(...arguments),this.sections=[]}get section(){return this.sections.find(t=>t.id===this.active)??this.sections[0]}willUpdate(t){t.has("openSection")&&(this.active=this.openSection)}render(){const{section:t}=this,e=this.sections.length>1;return h`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${k({top:!0,tabbed:e})}>
          ${e?this.tabsTemplate:h`<span class="section">${t?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${n("Close")}
            @click=${this.requestClose}
          >
            ${g(ze)}
          </button>
        </div>
        ${t&&e?h`<div
              role="tabpanel"
              id="panel"
              aria-labelledby="tab-${t.id}"
            >
              ${this.optionsTemplate(t)}
            </div>`:t&&this.optionsTemplate(t)}
      </div>
    `}get tabsTemplate(){const t=this.section?.id;return h`<div
      class="tabs"
      role="tablist"
      aria-label=${n("Playback settings")}
    >
      ${this.sections.map(({id:e,label:s,icon:i})=>h`<button
            type="button"
            role="tab"
            id="tab-${e}"
            aria-label=${s}
            aria-selected=${e===t?"true":"false"}
            aria-controls="panel"
            tabindex=${e===t?"0":"-1"}
            @click=${()=>this.openTab(e)}
          >
            ${g(i)}
          </button>`)}
    </div>`}optionsTemplate(t){const{options:e,selected:s,actions:i}=t,r=e.some(o=>o.value===s)?s:e[0]?.value;return h`<div class="options" role="menu" aria-label=${t.label}>
      ${e.map(({value:o,label:a,action:m=i})=>h`<button
            type="button"
            role=${m?"menuitem":"menuitemradio"}
            aria-checked=${m?u:String(o===s)}
            tabindex=${o===r?"0":"-1"}
            @click=${()=>this.select(t.id,o)}
          >
            ${a}
          </button>`)}
    </div>`}firstUpdated(){this.focusCurrent()}focusCurrent(){(this.checked??this.items[0])?.focus({preventScroll:!0})}async openTab(t){this.active=t,await this.updateComplete,this.activeTab?.focus({preventScroll:!0})}select(t,e){this.dispatchEvent(new CustomEvent("optionselect",{detail:{section:t,value:e}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(t){if(t.key==="Escape"){t.preventDefault(),t.stopPropagation(),this.requestClose();return}const e=t.composedPath()[0];e.getAttribute("role")==="tab"?this.handleTabKey(t):this.handleItemKey(t,e)}handleTabKey(t){const e=this.sections.map(r=>r.id),s=e.indexOf(this.section?.id??""),i={ArrowLeft:(s-1+e.length)%e.length,ArrowRight:(s+1)%e.length,Home:0,End:e.length-1};!t.key.startsWith("Arrow")&&!(t.key in i)||(t.preventDefault(),t.stopPropagation(),t.key==="ArrowDown"?this.focusCurrent():t.key in i&&this.openTab(e[i[t.key]]))}handleItemKey(t,e){const s=[...this.items],i=s.indexOf(e);if(i<0)return;const r={ArrowUp:(i-1+s.length)%s.length,ArrowDown:(i+1)%s.length,Home:0,End:s.length-1};(t.key.startsWith("Arrow")||t.key in r)&&(t.preventDefault(),t.stopPropagation(),s[r[t.key]??i].focus())}static get styles(){return[K,b`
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
      `]}};U([l({attribute:!1})],M.prototype,"sections",2);U([l({type:String})],M.prototype,"openSection",2);U([w()],M.prototype,"active",2);U([S('[aria-checked="true"]')],M.prototype,"checked",2);U([S('[aria-selected="true"]')],M.prototype,"activeTab",2);U([We('[role^="menuitem"]')],M.prototype,"items",2);M=U([P("ia-av-player-menu"),B()],M);const Ge=.9,Yt=.5,ae=10,Ye=5,Xe=.1,Qe=[.25,.5,.75,1,1.25,1.5,1.75,2,3],Xt=200,Qt=545,Jt=490,Zt=725,es=360,J=8,ce=2,ts=12,ss="-:--",is=1200,Je=2e3,rs=480,te=4/3,os=3600,ns=540,as=590,ls=640,hs=560,cs=540,ps=400,Ze=.25,pe=13,Te=12,us=490,ds=3600,fs=.001,ms=600,gs=720,bs=5,et=[5,10,15,30,45,60],le=0,he=-1,ke=0,Se=1,_e=2,tt="a",st="b",it="x",ys=.5,vs=10,rt=9,xs=1,$e=2,ws=50,Ts=100,ks=30,Ss=15,_s=15,$s=5,Es="ia-av-player-resume",Ee=0,Pe=1,Ae=2,Ps=[{key:()=>n("Space"),label:()=>n("Play or pause")},{key:()=>"↑",label:()=>n("Increase volume")},{key:()=>"↓",label:()=>n("Decrease volume")},{key:()=>"→",label:()=>n("Seek forward")},{key:()=>"←",label:()=>n("Seek backward")},{key:()=>"M",label:()=>n("Mute or unmute")},{key:()=>"0-9",label:()=>n("Jump to 0% to 90%")},{key:()=>"F",label:()=>n("Full screen"),videoOnly:!0},{key:()=>"C",label:()=>n("Captions on or off"),videoOnly:!0},{key:()=>tt.toUpperCase(),label:()=>n("Start loop here"),loopOnly:!0},{key:()=>st.toUpperCase(),label:()=>n("End loop here"),loopOnly:!0},{key:()=>it.toUpperCase(),label:()=>n("Clear loop"),loopOnly:!0}];function As(t){const s={[tt]:"markLoopStart",[st]:"markLoopEnd",[it]:"clearLoop"}[t.toLowerCase()];return s?{type:s}:null}function Os(t){return t==="ArrowLeft"||t==="ArrowDown"?-1:t==="ArrowRight"||t==="ArrowUp"?1:0}function Rs(t,e,s){const i=Os(t);return i?t==="ArrowUp"||t==="ArrowDown"||e==="volume"?{type:"changeVolume",value:i*s.volume}:{type:"seekBy",value:i*s.seek}:null}function ot(t,e,s,i=!1){return i&&(t==="f"||t==="F")?{type:"toggleFullscreen"}:i&&(t==="c"||t==="C")?{type:"toggleCaptions"}:t===" "||t==="Enter"?e==="button"?null:{type:"togglePlay"}:t==="m"||t==="M"?{type:"toggleMute"}:/^[0-9]$/.test(t)?{type:"seekToPercent",value:Number(t)*10}:Rs(t,e,s)}const D=["off","all","one"],Cs=500,A=t=>!!t&&t.autoplay!==!1;class Ms{constructor(e=Math.random){this.repeat="off",this.items=[],this.shuffled=!1,this.history=[],this.cursor=-1,this.queue=[],this.random=e}get shuffle(){return this.shuffled}set shuffle(e){e!==this.shuffled&&(this.shuffled=e,this.start(this.current))}start(e){this.current=e,this.history=this.shuffled&&e!==void 0?[e]:[],this.cursor=this.history.length-1,this.queue=this.shuffled?this.deal().filter(s=>s!==e):[]}jump(e){e!==this.current&&(this.current=e,this.shuffled&&(this.queue.length||(this.queue=this.deal()),this.queue=this.queue.filter(s=>s!==e),this.record(e)))}setItems(e){const s=new Set(this.items.map(a=>a.id));this.items=e.map(({id:a,autoplay:m})=>({id:a,autoplay:m}));const i=new Set(this.items.map(a=>a.id));if(this.current!==void 0&&!i.has(this.current)&&(this.current=void 0),!this.shuffled)return;const r=a=>i.has(a),o=this.history.slice(0,this.cursor+1).filter(r).length;this.history=this.history.filter(r),this.cursor=this.current===void 0?this.history.length-1:o-1,this.queue=this.queue.filter(r);for(const{id:a}of this.items){if(s.has(a)||a===this.current)continue;const m=Math.floor(this.random()*(this.queue.length+1));this.queue.splice(m,0,a)}this.queue=this.autoplayFirst(this.queue)}get hasNext(){return this.repeat==="all"&&this.items.length?!0:this.shuffled?this.cursor<this.history.length-1||!!this.queue.length:this.listNext!==void 0}next(){if(!this.shuffled){const e=this.listNext??(this.repeat==="all"?this.items[0]?.id:void 0);return e!==void 0&&(this.current=e),e}if(this.cursor<this.history.length-1)return this.cursor+=1,this.current=this.history[this.cursor],this.current;if(!this.queue.length){if(this.repeat!=="all"||!this.items.length)return;this.newRound()}return this.takeQueued()}previous(){let e;if(this.shuffled)this.cursor>0&&(this.cursor-=1,e=this.history[this.cursor]);else{const s=this.indexOf(this.current);s>0?e=this.items[s-1].id:this.repeat==="all"&&(e=this.items[this.items.length-1]?.id)}return e!==void 0&&(this.current=e),e}advance(){if(this.repeat==="one")return{type:"replay"};if(this.repeat==="off")return this.advanceOnce();const e=this.current,s=this.shuffled?this.loopShuffled():this.loopList();return s===void 0?{type:"stop",over:!1}:s===e?{type:"replay"}:{type:"play",id:s}}advanceOnce(){if(!this.hasNext)return{type:"stop",over:!0};const e=this.shuffled?this.history[this.cursor+1]??this.queue[0]:this.listNext;return A(this.item(e))?{type:"play",id:this.next()}:{type:"stop",over:!1}}loopList(){const{length:e}=this.items,s=this.indexOf(this.current);for(let i=1;i<=e;i+=1){const r=this.items[(s+i)%e];if(A(r))return this.current=r.id,r.id}}loopShuffled(){for(;this.cursor<this.history.length-1;){this.cursor+=1;const e=this.history[this.cursor];if(A(this.item(e)))return this.current=e,e}if(this.items.some(A))return A(this.item(this.queue[0]))||this.newRound(),this.takeQueued()}takeQueued(){const e=this.queue.shift();if(e!==void 0)return this.current=e,this.record(e),e}record(e){this.cursor>=0&&this.cursor<this.history.length-1&&this.history.push(...this.history.splice(this.cursor,1)),this.history.push(e),this.history.splice(0,this.history.length-Cs),this.cursor=this.history.length-1}newRound(){const e=this.deal();if(e[0]===this.current){const s=A(this.item(e[0])),i=e.findIndex((r,o)=>o>0&&A(this.item(r))===s);i>0&&([e[0],e[i]]=[e[i],e[0]])}this.queue=e}deal(){const e=this.items.map(s=>s.id);for(let s=e.length-1;s>0;s-=1){const i=Math.floor(this.random()*(s+1));[e[s],e[i]]=[e[i],e[s]]}return this.autoplayFirst(e)}autoplayFirst(e){const s=i=>A(this.item(i));return[...e.filter(s),...e.filter(i=>!s(i))]}item(e){return this.items[this.indexOf(e)]}indexOf(e){return this.items.findIndex(s=>s.id===e)}get listNext(){return this.items[this.indexOf(this.current)+1]?.id}}const Ls=1,Is=60,nt=t=>t==="track"||typeof t=="number"&&Number.isFinite(t)&&t>0;class Ns{constructor(e=Date.now){this._setting=null,this.left=0,this.now=e}get setting(){return this._setting}get remaining(){return typeof this._setting=="number"?this.left:null}set(e){this._setting=e,this.left=typeof e=="number"?e*Is:0,this.last=void 0}rebase(){this.last=void 0}count(e,s){const i=this.now(),{last:r}=this;if(this.last={position:e,speed:s,at:i},typeof this._setting!="number")return!1;if(r){const o=(e-r.position)/r.speed,a=(i-r.at)/1e3+Ls;this.left-=Math.min(Math.max(o,0),a)}return this.left<=0}trackEnded(e,s){const i=this.count(e,s);return this.last=void 0,i||this._setting==="track"}}const ue="data-pointer-focus",at=t=>t.getRootNode().activeElement===t;function lt(t){const e=t.currentTarget;at(e)||(e.removeAttribute(ue),e.removeEventListener("blur",lt))}function de(t){!t||!at(t)||(t.setAttribute(ue,""),t.addEventListener("blur",lt))}function fe(t){if(!t.detail)return;const e=t.composedPath().find(s=>s instanceof HTMLButtonElement);de(e)}const W=t=>t instanceof Element&&t.hasAttribute(ue);function ht(t){t.key===" "&&t.composedPath()[0].addEventListener("keyup",e=>e.preventDefault(),{once:!0})}var Bs=Object.defineProperty,f=(t,e,s,i)=>{for(var r=void 0,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=a(e,s,r)||r);return r&&Bs(e,s,r),r};function Ds(){const t=document.createElement("audio");return t.volume=.5,t.volume===.5}const Fs={status:"idle",wantsToPlay:!1,trackIndex:-1,sourceIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:Ge,muted:!1,playbackRate:1};function Us(t){return t instanceof HTMLButtonElement?W(t)?"pill":"button":t instanceof HTMLInputElement&&t.type==="range"?t.classList.contains("volume-range")?"volume":"seek":"pill"}const H={clock:!0},Oe=".sleep-left, .loop-chip",ct=".shuffle, .repeat",pt=b`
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
`,C=t=>R(t,H),ut=b`
  .loop-marks {
    position: absolute;
    top: 50%;
    left: calc(var(--loop-inset--) + ${y($e)}px);
    right: calc(var(--loop-inset--) - ${y($e)}px);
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
`,dt=b`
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
`;class d extends N{constructor(){super(...arguments),this.state=Fs,this.trackCount=0,this.canGoNext=!1,this.shuffleAvailable=!1,this.shuffle=!1,this.repeatAvailable=!1,this.repeat="off",this.sleepTimerAvailable=!1,this.sleepTimer=null,this.sleepTimerLeft=null,this.sleepTimerMinutes=et,this.resumeAvailable=!1,this.resumeEnabled=!1,this.loopAvailable=!1,this.loopRange=null,this.backSeconds=ae,this.seekStep=Ye,this.volumeStep=Xe,this.playbackRates=Qe,this.speedAvailable=!0,this.castAvailable=!1,this.casting=!1,this.airPlay=!1,this.volumeAdjustable=Ds(),this.volumeOpen=!1,this.orderResizes=new ResizeObserver(([e])=>{this.fitOrderButtons(e.contentRect.width>=this.orderButtonsFrom)}),this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:e=>this.menuByPointer=e.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:e=>this.handleKeyDown(e),capture:!0},this.outsidePress=e=>{const s=e.composedPath(),i=this.shadowRoot?.querySelector("ia-av-player-menu");i&&s.includes(i)||this.menuButtons.some(r=>s.includes(r))||(this.dismissedBy=e,this.menuOpen=!1)}}send(e){this.dispatchEvent(new CustomEvent("avaction",{detail:e}))}get menuClass(){return""}get settingsIcon(){return xt}get playGlyph(){const{wantsToPlay:e,status:s}=this.state;return s==="loading"?h`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`:g(e?je:wt)}get playTemplate(){const{wantsToPlay:e}=this.state;return h`<button
      type="button"
      class=${k({play:!0,pausable:e})}
      aria-label=${e?n("Pause"):n("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get backTemplate(){const e=this.backSeconds;return h`<button
      type="button"
      class="back"
      aria-label=${n(T`Back ${e} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-e})}
    >
      ${e===ae?g(Tt):h`${g(kt)}<span class="seconds">${e}</span>`}
    </button>`}get volumeTemplate(){const{volume:e,muted:s}=this.state,i=s||e===0,r=s?0:e;return h`<div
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
        ${g(i?St:_t)}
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
        ${g($t)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${n("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${g(Et)}
      </button>`}fitOrderButtons(e){if(e===this.orderButtonsFit)return;const s=this.shuffleAvailable||this.repeatAvailable,i=this.shadowRoot?.querySelector("ia-av-player-menu");this.menuOpen&&s&&this.orderButtonsFit!==void 0&&(i&&this.shadowRoot?.activeElement===i?this.closeMenu():this.menuOpen=!1),this.orderButtonsFit=e}get shuffleTemplate(){return!this.shuffleAvailable||!this.orderButtonsFit?u:h`<button
      type="button"
      class="shuffle"
      aria-label=${n("Shuffle")}
      aria-pressed=${this.shuffle?"true":"false"}
      @click=${()=>this.send({type:"setShuffle",value:this.shuffle?0:1})}
    >
      ${g(be)}
    </button>`}get repeatTemplate(){if(!this.repeatAvailable||!this.orderButtonsFit)return u;const e={off:n("Repeat"),all:n("Repeat all"),one:n("Repeat one")};return h`<button
      type="button"
      class="repeat"
      aria-label=${e[this.repeat]}
      aria-pressed=${this.repeat==="off"?"false":"true"}
      @click=${this.cycleRepeat}
    >
      ${g(this.repeat==="one"?Pt:ye)}
    </button>`}get repeatModes(){return this.trackCount>1?D:D.filter(e=>e!=="all")}cycleRepeat(){const e=this.repeatModes,s=e[(e.indexOf(this.repeat)+1)%e.length];this.send({type:"setRepeat",value:D.indexOf(s)})}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return h`<div class="time">
      <span class="elapsed">${R(this.shownTime,H)}</span>
      <span class="total">/ ${R(this.state.duration,H)}</span>
    </div>`}get scrubberTemplate(){const{duration:e,bufferedEnd:s}=this.state,i=this.shownTime;let r=n(T`${R(i,H)} of ${R(e,H)}`);const o=this.shownLoop;if(o?.end!=null){const a=C(o.start),m=C(o.end);r=`${r}, ${n(T`loop ${a} to ${m}`)}`}return h`<ia-scrubber-bar
      .min=${0}
      .max=${e||1}
      .step=${.1}
      .value=${i}
      .buffered=${s}
      .valueText=${r}
      @valuechange=${this.handleScrub}
      @userInteractionStarted=${this.handleScrubStart}
      @userInteractionEnded=${this.handleScrubEnd}
    ></ia-scrubber-bar>`}get shownLoop(){return this.loopAvailable?this.loopRange:null}get loopMarksTemplate(){const e=this.shownLoop;return!e||!this.state.duration?u:h`<div class="loop-marks" aria-hidden="true">
      ${e.end===null?u:h`<span class="loop-band"></span><span class="loop-end"></span>`}
      <span class="loop-start"></span>
    </div>`}placeLoopMarks(){const e=this.shadowRoot?.querySelector(".loop-marks"),s=this.shownLoop;if(!e||!s)return;const i=r=>`${Math.min(r/this.state.duration,1)*100}%`;e.style.setProperty("--loop-start--",i(s.start)),e.style.setProperty("--loop-end--",i(s.end??s.start))}get loopChipTemplate(){const e=this.shownLoop;if(!e)return u;const s=C(e.start),i=e.end===null?null:C(e.end),r=i===null?n(T`A loop start: ${s}`):n(T`A-B loop: ${s} to ${i}`);return h`<button
      type="button"
      class="loop-chip"
      aria-label=${r}
      aria-haspopup="menu"
      @click=${o=>this.toggleChipMenu(o,"loop")}
    >
      ${g(ve)}<span>${e.end===null?"A":"A-B"}</span>
    </button>`}get castTemplate(){if(!this.castAvailable)return u;const e=this.castDevice;return h`<button
      type="button"
      class="cast"
      aria-label=${this.casting&&e?n(T`Stop playing on ${e}`):n("Play on another device")}
      aria-pressed=${this.casting?"true":"false"}
      @click=${()=>this.send({type:"toggleCast"})}
    >
      ${g(this.airPlay?At:Ot)}
    </button>`}get sleepLeftTemplate(){if(!this.sleepTimerAvailable||this.sleepTimer===null)return u;const e=this.sleepTimerLeft,s=Math.ceil((e??0)/60);let i=n(T`Sleep timer: ${s} minutes left`);return this.sleepTimer==="track"?i=n("Sleep timer: end of track"):s===1&&(i=n("Sleep timer: 1 minute left")),h`<button
      type="button"
      class="sleep-left"
      aria-label=${i}
      aria-haspopup="menu"
      @click=${r=>this.toggleChipMenu(r,"sleep")}
    >
      ${g(xe)}
      ${e===null?u:h`<span>${R(Math.ceil(e))}</span>`}
    </button>`}toggleChipMenu(e,s){this.menuOpen?this.closeMenu():this.openMenu(e.currentTarget,s)}get settingsTemplate(){return this.menuSections.length?h`<button
      type="button"
      class="settings"
      aria-label=${n("Playback settings")}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen?"true":"false"}
      @click=${this.toggleMenu}
    >
      ${g(this.settingsIcon)}
    </button>`:u}get menuButtons(){const e=this.shadowRoot?.querySelectorAll(Oe)??[];return[this.settingsButton,...e].filter(s=>!!s)}get menuSections(){const e=this.speedAvailable?[this.speedSection]:[];return this.orderButtonsFit===!1&&e.push(...this.orderSections),this.sleepTimerAvailable&&e.push(this.sleepSection),this.loopAvailable&&e.push(this.loopSection),this.resumeAvailable&&e.push(this.resumeSection),e}get resumeSection(){return{id:"resume",label:n("Remember my place"),icon:Rt,options:[{value:Pe,label:n("On")},{value:Ee,label:n("Off, and clear saved places")},{value:Ae,label:n("Clear saved places"),action:!0}],selected:this.resumeEnabled?Pe:Ee}}get sleepSection(){const e=this.sleepTimer;let s=e===null?le:he;return typeof e=="number"&&(s=e),{id:"sleep",label:n("Sleep timer"),icon:xe,options:[{value:le,label:n("Off")},...this.sleepTimerMinutes.filter(nt).map(i=>({value:i,label:i===1?n("1 minute"):n(T`${i} minutes`)})),{value:he,label:n("End of track")}],selected:s}}get loopSection(){const e=[{value:ke,label:n("Start loop here")},{value:Se,label:n("End loop here")}];return this.loopRange&&e.push({value:_e,label:n("Clear loop")}),{id:"loop",label:n("Loop a section"),icon:ve,options:e,selected:-1,actions:!0}}get speedSection(){return{id:"speed",label:n("Playback speed"),icon:Ct,options:this.playbackRates.map(e=>({value:e,label:`${e}x`})),selected:this.state.playbackRate}}get orderSections(){const e=[];if(this.shuffleAvailable&&e.push({id:"shuffle",label:n("Shuffle"),icon:be,options:[{value:0,label:n("Off")},{value:1,label:n("On")}],selected:this.shuffle?1:0}),this.repeatAvailable){const s={off:n("Off"),all:n("All"),one:n("One")};e.push({id:"repeat",label:n("Repeat"),icon:ye,options:this.repeatModes.map(i=>({value:D.indexOf(i),label:s[i]})),selected:D.indexOf(this.repeat)})}return e}optionAction(e){if(e.section==="loop")return{type:{[ke]:"markLoopStart",[Se]:"markLoopEnd",[_e]:"clearLoop"}[e.value]};if(e.section==="resume"&&e.value===Ae)return{type:"clearResumeHistory"};const i={resume:"setResume",speed:"setRate",shuffle:"setShuffle",repeat:"setRepeat",sleep:"setSleepTimer"}[e.section];return i&&{type:i,value:e.value}}get menuTemplate(){return h`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${e=>{const s=this.optionAction(e.detail);s&&this.send(s),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}dismiss(){this.menuOpen=!1,this.volumeOpen=!1,clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu(this.settingsButton)}openMenu(e,s){this.menuByPointer=!1,this.menuOpener=e,this.menuSection=s,this.menuOpen=!0}closeMenu(){this.menuOpen=!1;const e=this.menuOpener,s=e?.isConnected?e:this.settingsButton;s?.focus(),this.menuByPointer&&de(s)}handleMenuBlur(e){const s=e.relatedTarget;!s||s===this.keyRoot||this.menuButtons.includes(s)||e.currentTarget.shadowRoot?.contains(s)||(this.menuOpen=!1)}handlePointerEnter(e){e.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(e){const s=e.target;this.volumeAdjustable&&s.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(e){e.currentTarget.contains(e.relatedTarget)||this.closeVolume()}handleVolumeInput(e){const s=Number(e.target.value);this.send({type:"setVolume",value:s})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(e){const{value:s}=e.detail;!this.state.duration||s===this.committedScrub||(this.scrubValue=s,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),Xt)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const e=this.scrubValue;e!==null&&(this.committedScrub=e,this.send({type:this.scrubAction,value:e}),this.scrubValue=null)}handleKeyDown(e){if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="Escape"&&this.menuOpen){e.preventDefault(),e.stopPropagation(),this.closeMenu();return}const s=this.loopAvailable?As(e.key):null,i=s??this.keyAction(e.key,Us(e.composedPath()[0]));i&&(e.preventDefault(),e.stopPropagation(),W(e.composedPath()[0])&&ht(e),!(s&&e.repeat)&&this.send(i))}keyAction(e,s){return ot(e,s,{seek:this.seekStep,volume:this.volumeStep})}willUpdate(e){e.has("casting")&&(this.menuOpen=!1);const s=this.shadowRoot?.activeElement;if(this.focusedOrderButton=s?.matches(`${ct}, ${Oe}`)?s:null,e.has("state")){const i=e.get("state");i&&i.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const r=i?.status==="error";i&&r!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(e){this.placeLoopMarks(),e.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus());const s=this.focusedOrderButton;s&&!s.isConnected&&(this.settingsButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.orderResizes.observe(this)}watchOutsidePresses(e){document[e?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),this.orderResizes.disconnect(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}}f([l({attribute:!1})],d.prototype,"state");f([l({type:Number})],d.prototype,"trackCount");f([l({type:Boolean})],d.prototype,"canGoNext");f([l({type:Boolean})],d.prototype,"shuffleAvailable");f([l({type:Boolean})],d.prototype,"shuffle");f([l({type:Boolean})],d.prototype,"repeatAvailable");f([l({type:String})],d.prototype,"repeat");f([l({type:Boolean})],d.prototype,"sleepTimerAvailable");f([l({attribute:!1})],d.prototype,"sleepTimer");f([l({attribute:!1})],d.prototype,"sleepTimerLeft");f([l({attribute:!1})],d.prototype,"sleepTimerMinutes");f([l({type:Boolean})],d.prototype,"resumeAvailable");f([l({type:Boolean})],d.prototype,"resumeEnabled");f([l({type:Boolean})],d.prototype,"loopAvailable");f([l({attribute:!1})],d.prototype,"loopRange");f([l({type:Number})],d.prototype,"backSeconds");f([l({type:Number})],d.prototype,"seekStep");f([l({type:Number})],d.prototype,"volumeStep");f([l({attribute:!1})],d.prototype,"playbackRates");f([l({type:Boolean})],d.prototype,"speedAvailable");f([l({type:Boolean})],d.prototype,"castAvailable");f([l({type:Boolean})],d.prototype,"casting");f([l({type:String})],d.prototype,"castDevice");f([l({type:Boolean})],d.prototype,"airPlay");f([l({type:Boolean})],d.prototype,"volumeAdjustable");f([w()],d.prototype,"volumeOpen");f([w()],d.prototype,"orderButtonsFit");f([w()],d.prototype,"menuOpen");f([w()],d.prototype,"menuSection");f([w()],d.prototype,"scrubValue");f([S(".settings")],d.prototype,"settingsButton");f([S(".play")],d.prototype,"playButton");f([S(".retry")],d.prototype,"retryButton");var qs=Object.defineProperty,Vs=Object.getOwnPropertyDescriptor,Z=(t,e,s,i)=>{for(var r=i>1?void 0:i?Vs(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&qs(e,s,r),r};const Hs=b`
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
`,Ks=b`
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
    --ia-theme-scrubber-thumb-diameter: ${y(rt)}px;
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
`,zs=b`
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

  @container (max-width: ${y(Qt-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${y(Jt-.02)}px) {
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
  @container (max-width: ${y(es-.02)}px) {
    .wave:has(.sleep-left, .loop-chip) {
      margin-right: 8px;
    }

    .sleep-left,
    .loop-chip {
      right: -4px;
      padding: 0 4px;
      font-size: 11px;
    }

    .sleep-left .ia-icon,
    .loop-chip .ia-icon {
      display: none;
    }
  }

  /* In the error state the message takes the waveform's room. */
  .pill.failed {
    padding-right: 25px;
  }
`;let G=class extends d{constructor(){super(...arguments),this.scrubAction="scrubTo",this.orderButtonsFrom=ms}get keyRoot(){return this.pill}get menuClass(){const t=this.trackCount<=1?"single":"";return this.castAvailable?`${t} with-cast`:t}render(){const t=this.state.status==="error";return h`
      <div
        class=${k({pill:!0,failed:t})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${fe}
      >
        ${t?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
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
    </div>`}get transportTemplate(){const t=this.trackCount>1;return h`<div
      class=${k({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${t?this.trackButtonsTemplate:u} ${this.castTemplate}
        ${this.settingsTemplate} ${this.shuffleTemplate} ${this.repeatTemplate}
      </div>
      ${this.timeTemplate}
    </div>`}get waveTemplate(){const{duration:t}=this.state,e=this.shownTime,s=this.waveformUrl;return h`<div class="wave">
      ${s&&s!==this.failedWaveformUrl?h`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${s}
            .percentComplete=${t?e/t*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=s}
          ></ia-waveform-progress>`:u}
      ${this.scrubberTemplate} ${this.loopMarksTemplate}
      ${this.sleepLeftTemplate} ${this.loopChipTemplate}
    </div>`}static get styles(){return[K,Hs,pt,Ks,dt,ut,b`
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
          --loop-inset--: ${y(rt/2+xs)}px;
        }
      `,zs]}};Z([l({type:String})],G.prototype,"waveformUrl",2);Z([w()],G.prototype,"failedWaveformUrl",2);Z([S(".pill")],G.prototype,"pill",2);G=Z([P("ia-av-player-audio-controls"),B()],G);var js=Object.defineProperty,Ws=Object.getOwnPropertyDescriptor,q=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ws(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&js(e,s,r),r};const Re=229,Gs=["pill","surface"];function Ys(){let t=document.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement&&t!==document.body?t:null}let L=class extends N{constructor(){super(...arguments),this.urlFor=()=>location.href,this.mediaType="audio",this.pictureInPictureAvailable=!1,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=t=>{t.composedPath().includes(this)||(this.dismissedBy=t,this.close(!1))},this.scrolled=()=>this.close()}handleContextMenu(t){const e=t.composedPath();if(!e.some(a=>a instanceof HTMLElement&&Gs.some(m=>a.classList.contains(m)))||t.shiftKey&&t.button===2)return;t.preventDefault();const i=e[0],r=!t.clientX&&!t.clientY||i.matches("button:focus-visible"),o=i.getBoundingClientRect();this.openAt(r?o.left:t.clientX,r?o.bottom:t.clientY)}openAt(t,e){this.open||(this.returnTo=Ys()),this.reset(),this.open=!0;const i=(this.parentElement??this.getRootNode().host).getBoundingClientRect(),r=Math.min(t-i.left,i.width-Re);this.style.setProperty("left",`${Math.max(r,0)}px`),this.style.setProperty("top",`${e-i.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>{if(this.mediaType==="video"){const o=i.height-this.offsetHeight,a=Math.min(e-i.top,o);this.style.setProperty("top",`${Math.max(a,0)}px`)}this.focusItem(0)})}close(t=!0){if(!this.open)return;const e=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),t&&e&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const t=this.getRootNode(),e=[...t.querySelectorAll("*")].flatMap(i=>i.shadowRoot??[]);let s=t;for(;s instanceof ShadowRoot;)e.push(s),s=s.host.getRootNode();this.scrollRoots=[...e,document],this.scrollRoots.forEach(i=>i.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(t=>t.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?h`<div
      role="menu"
      aria-label=${n("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${t=>t.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate("shortcuts",n("Keyboard shortcuts"),()=>this.requestShortcuts())}
      ${this.pictureInPictureAvailable?this.itemTemplate("pip",n("Picture in picture"),()=>this.requestPictureInPicture()):u}
    </div>`:u}get copyItemsTemplate(){const t=this.mediaType==="video";return[this.itemTemplate("copy",t?n("Copy video link"):n("Copy audio link"),()=>this.copy("copy",!1)),this.itemTemplate("copyAtTime",t?n("Copy video link at current time"):n("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))]}requestPictureInPicture(){this.dispatchEvent(new CustomEvent("pictureinpicturerequest")),this.close()}itemTemplate(t,e,s){let i=e;return this.result?.item===t&&(i=this.result.copied?n("Link copied"):n("Couldn't copy the link.")),h`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${s}
    >
      ${i}
    </button>`}async copy(t,e){const s=this.urlFor(e),{opening:i}=this;let r=!0;try{await navigator.clipboard.writeText(s)}catch{r=!1}this.dispatchEvent(r?new CustomEvent("linkcopied",{detail:{url:s,atCurrentTime:e}}):new CustomEvent("copyfailed")),i===this.opening&&(this.result={item:t,copied:r},clearTimeout(this.closeTimer),r&&(this.closeTimer=setTimeout(()=>this.close(),is)))}requestShortcuts(){const{returnTo:t}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:t}}))}focusItem(t){const{items:e}=this;e[(t+e.length)%e.length]?.focus({preventScroll:!0})}handleKeyDown(t){if(t.key==="Tab"){this.close();return}const e=[...this.items].indexOf(this.shadowRoot?.activeElement),i={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(e-1),ArrowDown:()=>this.focusItem(e+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[t.key];i&&(t.preventDefault(),t.stopPropagation(),i())}static get styles(){return b`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${y(Re)}px;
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
    `}};q([l({attribute:!1})],L.prototype,"urlFor",2);q([l({type:String,attribute:"media-type"})],L.prototype,"mediaType",2);q([l({type:Boolean})],L.prototype,"pictureInPictureAvailable",2);q([w()],L.prototype,"open",2);q([w()],L.prototype,"result",2);q([We("button")],L.prototype,"items",2);L=q([P("ia-av-player-context-menu"),B()],L);var Xs=Object.defineProperty,Qs=Object.getOwnPropertyDescriptor,z=(t,e,s,i)=>{for(var r=i>1?void 0:i?Qs(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&Xs(e,s,r),r};const Js={clock:!0},X=J*ce,Zs=b`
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

  @container (min-width: ${y(Zt)}px) {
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
      grid-auto-columns: ${y(100/ce)}%;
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
`;let F=class extends N{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.unknownLength="",this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>J}get pages(){return Math.max(1,Math.ceil(this.tracks.length/X))}get columns(){return Math.ceil(this.tracks.length/J)}render(){const t=this.pages>1&&this.columns%ce!==0;return h`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:u}
        <ol
          class=${k({paged:this.paged,"short-end":t})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${vt(this.tracks,e=>e.id,(e,s)=>this.rowTemplate(e,s))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:u}
    `}rowTemplate(t,e){const s=e===this.currentIndex;return h`
      <li class=${k({"page-start":e%X===0})}>
        <button
          type="button"
          class=${k({"with-artist":!!t.artist})}
          aria-current=${s?"true":u}
          @click=${i=>{fe(i),this.select(e)}}
          @focus=${()=>this.showPageOf(e)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${e+1}</span>
          <span class="title" title=${this.paged?t.title:u}>
            <span class="title-text">${t.title}</span>
            ${t.artist?h`<span class="artist">${t.artist}</span>`:u}
          </span>
          <span class="length">
            ${t.duration?R(t.duration,Js):this.unknownLength}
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
        ${g(Mt)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${n("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${g(Lt)}
      </button>`}get pagesTemplate(){const{pages:t}=this;return t>ts?h`<div class="pages">${this.page+1} / ${t}</div>`:h`<div class="pages">
      ${Array.from({length:t},(e,s)=>{const i=s+1;return h`<button
          type="button"
          class="dot"
          aria-label=${n(T`Page ${i} of ${t}`)}
          aria-current=${s===this.page?"true":u}
          @click=${()=>this.press(s,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}focusFirstRow(){const t=this.list,e=t?.querySelector("button");!t||!e||(t.scrollTop=0,e.focus({preventScroll:!0}))}select(t){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:t}}))}press(t,e){t===this.headedFor||t<0||t>=this.pages||(this.scrollToPage(t,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:t+1,pages:this.pages,control:e}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(t){this.isSideways&&this.scrollToPage(Math.floor(t/X),"auto")}scrollToPage(t,e){const s=this.list;if(!s)return;const i=t*s.clientWidth;this.target=Math.abs(s.scrollLeft-i)<1?null:t,s.scrollTo({left:i,behavior:e})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const t=this.list;t?.clientWidth&&(this.sideways&&t.clientWidth!==this.width||(this.page=Math.min(Math.round(t.scrollLeft/t.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const t=this.list;t&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(t))}handleResize(){const t=this.list?.clientWidth;if(!t){this.sideways=void 0;return}const e=this.isSideways,s=e!==this.sideways,i=t!==this.width;if(this.sideways=e,this.width=t,s)this.revealCurrent("auto");else if(e&&i)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(t){t.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const e=this.shadowRoot?.activeElement;this.focusedArrow=e?.matches(".arrow")?e:null}handleRowKey(t){if(t.ctrlKey||t.metaKey||t.altKey||t.key!==" "&&t.key!=="Enter"||!W(t.currentTarget??void 0))return;const e=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(e)||(t.preventDefault(),t.stopPropagation(),ht(t))}updated(t){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),t.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(t)?this.revealCurrent("auto"):t.has("currentIndex")&&this.revealCurrent(this.motion),t.has("tracks")&&this.syncPage()}hasNewTracks(t){const e=t.get("tracks");return e?.length?e.length!==this.tracks.length||e.some((s,i)=>s.id!==this.tracks[i].id):!1}revealCurrent(t){const e=this.list,s=e?.querySelector("[aria-current]");if(!e||!s)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/X),e.classList.contains("paged")?t:"auto");return}const i=e.getBoundingClientRect(),r=s.getBoundingClientRect();r.top<i.top?e.scrollTop-=i.top-r.top:r.bottom>i.bottom&&(e.scrollTop+=r.bottom-i.bottom)}static get styles(){return[K,Zs,ei]}};z([l({attribute:!1})],F.prototype,"tracks",2);z([l({type:Number})],F.prototype,"currentIndex",2);z([l({type:String})],F.prototype,"unknownLength",2);z([w()],F.prototype,"page",2);z([S("ol")],F.prototype,"list",2);F=z([P("ia-av-player-playlist"),B()],F);var ti=Object.defineProperty,si=Object.getOwnPropertyDescriptor,ee=(t,e,s,i)=>{for(var r=i>1?void 0:i?si(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&ti(e,s,r),r};let Y=class extends N{constructor(){super(...arguments),this.mediaType="audio",this.loopAvailable=!0,this.returnTo=null}open(t=null){this.dialog.open||(this.returnTo=t,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return h`<dialog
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
          ${g(ze)}
        </button>
        <h2 id="title">${n("Keyboard shortcuts")}</h2>
        <dl>
          ${Ps.filter(({videoOnly:t,loopOnly:e})=>(!t||this.mediaType==="video")&&(!e||this.loopAvailable)).map(({key:t,label:e})=>h`<div>
                <dt>${e()}</dt>
                <dd><kbd>${t()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(t){t.target===this.dialog&&this.close()}static get styles(){return[K,b`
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
      `]}};ee([l({type:String,attribute:"media-type"})],Y.prototype,"mediaType",2);ee([l({type:Boolean})],Y.prototype,"loopAvailable",2);ee([S("dialog")],Y.prototype,"dialog",2);Y=ee([P("ia-av-player-shortcuts"),B()],Y);const Ce=String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`,ii=new RegExp(String.raw`^\s*${Ce}\s*-->\s*${Ce}(?:\s.*)?$`),ri=/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/,oi=/<\/?[a-z\d][^>]*>/gi,ft={amp:"&",lt:"<",gt:">",nbsp:" ",lrm:"‎",rlm:"‏"},ni=new RegExp(`&(${Object.keys(ft).join("|")});`,"g");function Me(t){return t.replace(",",".").split(":").reduce((e,s)=>e*60+Number(s),0)}const ai=t=>t.join(`
`).replace(oi,"").replace(ni,(e,s)=>ft[s]).trim();function li(t){const e=t.split(`
`);if(ri.test(e[0]))return null;const s=e.findIndex(m=>m.includes("-->")),i=s<0?null:ii.exec(e[s]);if(!i)return null;const r=Me(i[1]),o=Me(i[2]),a=ai(e.slice(s+1));return o>r&&a?{start:r,end:o,text:a}:null}function mt(t){return t.replace(/^\ufeff/,"").replace(/\r\n?/g,`
`).split(/\n(?:[ \t]*\n)+/).map(e=>li(e.replace(/^\n+/,""))).filter(e=>!!e).sort((e,s)=>e.start-s.start)}async function gt(t){const e=await fetch(t);if(!e.ok)throw new Error(`${e.status} for ${t}`);return e.text()}const hi=t=>JSON.stringify(t.map(e=>[e.url,e.label,e.lang]));function Le(t,e){const s=t.findIndex(i=>i.lang===e.lang&&i.label===e.label);return s>=0?s:t.findIndex(i=>i.lang===e.lang)}const ci=t=>t.replaceAll("&","&amp;").replaceAll("<","&lt;");class pi{constructor(e){this.captions=[],this.key="",this.shown=null,this.videoFullscreen=!1,this.pictureInPicture=!1,this.request=0,this.files=new Map,this.texts=new WeakMap,this.options=e;const{video:s}=e;for(const i of["seeked","emptied"])s.addEventListener(i,()=>this.refresh());this.followNativeDisplays(s)}followNativeDisplays(e){const s=o=>{this.videoFullscreen=o,this.updateMode()},i=o=>{this.pictureInPicture=o,this.updateMode()},r={webkitbeginfullscreen:()=>s(!0),webkitendfullscreen:()=>s(!1),enterpictureinpicture:()=>i(!0),leavepictureinpicture:()=>i(!1),webkitpresentationmodechanged:()=>i(e.webkitPresentationMode==="picture-in-picture")};for(const[o,a]of Object.entries(r))e.addEventListener(o,a)}get index(){return this.shown?this.captions.indexOf(this.shown):-1}sync(){const e=this.options.track(),s=e?.captions??[],i=s===this.captions;if(e?.id===this.trackId&&i)return;const r=hi(s),o=e?.id===this.trackId&&r===this.key,a=this.index;if(this.trackId=e?.id,this.captions=s,this.key=r,o){a>=0&&(this.shown=s[a]);return}this.apply(s[this.carried()]??null)}select(e){this.sync();const s=this.captions[e];!s&&e!==-1||(this.wanted=s??null,this.apply(s??null))}toggle(){if(this.sync(),this.shown){this.select(-1);return}const e=this.last?Le(this.captions,this.last):-1;this.select(Math.max(e,0))}carried(){return this.wanted===null?-1:this.wanted?Le(this.captions,this.wanted):this.captions.findIndex(e=>e.default)}apply(e){const s=this.shown;this.shown=e,e&&(this.last=e),s?.url!==e?.url&&(this.request+=1,this.clear(),this.options.onChange(e),e&&this.fill(e))}async fill(e){const{request:s}=this;let i=[];try{i=await this.read(e.url)}catch{}if(s===this.request){if(!i.length){this.files.delete(e.url),this.shown=null,this.options.onChange(null),this.options.onFail();return}this.addCues(i)}}read(e){let s=this.files.get(e);return s||(s=this.options.load(e).then(mt),this.files.set(e,s),s.catch(()=>this.files.delete(e))),s}addCues(e){const s=this.ensureTrack();for(const{start:i,end:r,text:o}of e){const a=new VTTCue(i,r,ci(o));this.texts.set(a,o),s.addCue(a)}}ensureTrack(){return this.textTrack||(this.textTrack=this.options.video.addTextTrack("subtitles"),this.textTrack.addEventListener("cuechange",()=>this.refresh()),this.updateMode()),this.textTrack}updateMode(){if(!this.textTrack)return;const e=this.videoFullscreen||this.pictureInPicture;this.textTrack.mode=e?"showing":"hidden"}clear(){const e=this.textTrack?.cues;for(;e?.length;)this.textTrack.removeCue(e[0]);this.options.onText("")}refresh(){const e=Array.from(this.textTrack?.activeCues??[]);this.options.onText(e.map(s=>this.texts.get(s)??"").join(`
`))}}var ui=Object.defineProperty,di=Object.getOwnPropertyDescriptor,E=(t,e,s,i)=>{for(var r=i>1?void 0:i?di(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&ui(e,s,r),r};function fi(t){const e=mt(t);if(!e.length)throw new Error("No cues in the transcript");return new Kt(e.map((s,i)=>new zt(i,s.start,s.end-fs,s.text,!1)))}let _=class extends N{constructor(){super(...arguments),this.label="",this.open=!1,this.currentTime=0,this.duration=0,this.load=gt,this.files=new Map,this.refocus=!1}async show(t){let e=this.files.get(t);e||(e=this.load(t).then(fi),this.files.set(t,e),e.catch(()=>this.files.delete(t)));let s=null;try{s=await e}catch{}t!==this.url||!this.open||this.result?.url===t||(this.result={url:t,transcript:s},s||this.dispatchEvent(new CustomEvent("transcripterror")))}willUpdate(t){if(!(!t.has("url")&&!t.has("open"))&&((t.has("url")||!this.result?.transcript)&&(this.result=void 0),t.has("url"))){const e=this.shadowRoot?.activeElement;this.refocus=!!e&&!!this.panel?.contains(e)}}updated(t){this.refocus&&(this.refocus=!1,this.toggle?.focus()),(t.has("url")||t.has("open"))&&this.open&&this.url&&!this.result&&this.show(this.url)}render(){return this.url?h`
      <div class="row">
        <button
          type="button"
          class="toggle"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="panel"
          @click=${()=>this.setOpen(!this.open)}
        >
          ${g(It)}
          <span>${this.label}</span>
          <span class=${k({caret:!0,closed:!this.open})}>
            ${g(Ht)}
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
    `:u}get bodyTemplate(){const{result:t}=this;if(!t||t.url!==this.url)return h`<div class="note" aria-hidden="true">
        <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
      </div>`;if(!t.transcript)return h`<div class="note">
        ${n("The transcript couldn't be loaded.")}
      </div>`;const e=Math.max(this.duration,this.currentTime);return Vt(t.url,h`<ia-transcript-view
        class=${k({hours:e>=ds})}
        .config=${t.transcript}
        .currentTime=${this.currentTime}
        .keyboardNavigation=${!0}
        @transcriptEntrySelected=${this.handlePick}
      ></ia-transcript-view>`)}setOpen(t){this.open=t,this.dispatchEvent(new CustomEvent("transcripttoggle",{detail:{open:t}}))}handleKeyDown(t){t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.toggle?.focus(),this.setOpen(!1))}handlePick(t){const e=t.currentTarget;this.dispatchEvent(new CustomEvent("transcriptpick",{detail:{seconds:t.detail.entry.start}})),queueMicrotask(()=>e.autoScroll=!0)}static get styles(){return[K,b`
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
      `]}};E([l({type:String})],_.prototype,"url",2);E([l({type:String})],_.prototype,"label",2);E([l({type:Boolean})],_.prototype,"open",2);E([l({type:Number})],_.prototype,"currentTime",2);E([l({type:Number})],_.prototype,"duration",2);E([l({attribute:!1})],_.prototype,"load",2);E([w()],_.prototype,"result",2);E([S(".toggle")],_.prototype,"toggle",2);E([S(".panel")],_.prototype,"panel",2);_=E([P("ia-av-player-transcript"),B()],_);var mi=Object.defineProperty,gi=Object.getOwnPropertyDescriptor,V=(t,e,s,i)=>{for(var r=i>1?void 0:i?gi(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&mi(e,s,r),r};function bi(t,e,s,i=pe){const r=(t-e.left-i/2)/(e.width-i);return{x:t-s.left,stageWidth:s.width,fraction:Math.min(Math.max(r,0),1)}}class yi{constructor(e,s){this.pointer=null,this.move=i=>{this.dragging||i.pointerType!=="mouse"||!this.hovers()||this.follow(i,i.currentTarget)},this.leave=()=>{this.dragging||this.set(null)},this.down=i=>{if(i.button!==0)return;const r=i.currentTarget;this.release(),this.dragging=new AbortController;const{signal:o}=this.dragging;window.addEventListener("pointermove",a=>this.follow(a,r),{signal:o});for(const a of["pointerup","pointercancel"])window.addEventListener(a,m=>this.drop(m,r),{signal:o});this.follow(i,r)},this.host=e,this.hovers=s,e.addController(this)}reset(){this.release(),this.pointer=null}hostDisconnected(){this.reset()}drop(e,s){this.release(),e.pointerType==="mouse"&&this.hovers()&&e.composedPath().includes(s)||this.set(null)}release(){this.dragging?.abort(),this.dragging=void 0}follow(e,s){this.set(bi(e.clientX,s.getBoundingClientRect(),this.host.getBoundingClientRect()))}set(e){!e&&!this.pointer||(this.pointer=e,this.host.requestUpdate())}}let I=class extends N{constructor(){super(...arguments),this.seconds=0,this.pointerX=0,this.stageWidth=0,this.compact=!1}render(){const{url:t}=this;return h`${t&&t!==this.failedUrl?h`<img src=${t} alt="" @error=${()=>this.failedUrl=t} />`:u}
      <div class="label">${R(this.seconds,H)}</div>
      <div class="caret"></div>`}updated(){const t=this.offsetWidth,e=Math.max(Math.min(this.pointerX-t/2,this.stageWidth-Te-t),Te);this.style.setProperty("left",`${e}px`),this.style.setProperty("--caret-x--",`${this.pointerX-e}px`)}static get styles(){return b`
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
    `}};V([l({type:Number})],I.prototype,"seconds",2);V([l({type:String})],I.prototype,"url",2);V([l({type:Number})],I.prototype,"pointerX",2);V([l({type:Number})],I.prototype,"stageWidth",2);V([l({type:Boolean,reflect:!0})],I.prototype,"compact",2);V([w()],I.prototype,"failedUrl",2);I=V([P("ia-av-player-preview")],I);const vi=/^(\d{6})\.jpg$/;function xr(t,e,s,i=bs){const r=`${t}.thumbs/${s}_`;return e.flatMap(o=>{if(!o.startsWith(r))return[];const a=vi.exec(o.slice(r.length));return a?[{name:o,seconds:Number(a[1])}]:[]}).sort((o,a)=>o.seconds-a.seconds).map(({name:o,seconds:a},m)=>({start:m===0?0:Math.max(a-i,0),url:jt(t,o)}))}function xi(t,e){let s;for(const i of t){if(i.start>e)break;s=i}return s}var wi=Object.defineProperty,Ti=Object.getOwnPropertyDescriptor,x=(t,e,s,i)=>{for(var r=i>1?void 0:i?Ti(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&wi(e,s,r),r};const ki="button, input, .bar, .endscreen",bt=t=>t.composedPath().some(e=>e instanceof Element&&e.matches(".endscreen")),Si=b`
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
`,_i=b`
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
    --ia-theme-scrubber-thumb-diameter: ${y(pe)}px;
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
`,$i=b`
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
`,Ei=b`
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
`,Pi=b`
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
`,Ai=b`
  .endscreen {
    position: absolute;
    inset: 0 0 44px 0;
    box-sizing: border-box;
    padding-bottom: 17px;
    overflow: auto;
    background: rgba(0, 0, 0, 0.7);
    color: var(--av-player-icon-active-color--, #fff);
  }
`,Oi=b`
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
`;let v=class extends d{constructor(){super(...arguments),this.fullscreenAvailable=!1,this.fullscreen=!1,this.pictureInPictureAvailable=!1,this.pictureInPicture=!1,this.captions=[],this.captionIndex=-1,this.captionText="",this.qualities=[],this.quality=-1,this.thumbnails=[],this.controlsHideDelay=Je,this.pressDismissed=()=>!1,this.hasEndScreen=!1,this.endScreenShown=!1,this.endScreenOpened=!1,this.endScreenLabel="",this.compact=!1,this.dismissed=!1,this.barFocused=!1,this.scrubAction="seekTo",this.orderButtonsFrom=gs,this.seekHover=new yi(this,()=>!this.compact),this.pointerOnBar=!1,this.press={type:"",onlyCloses:!1,barShown:!0},this.pointerFocused=null,this.resizes=new ResizeObserver(([t])=>{this.compact=t.contentRect.width<rs})}get keyRoot(){return this.shadowRoot?.querySelector(".surface")}get settingsIcon(){return Nt}get playGlyph(){return this.state.status==="loading"&&!this.compact?g(je):super.playGlyph}get menuButtons(){const t=this.shadowRoot?.querySelector(".cc"),e=super.menuButtons;return t?[...e,t]:e}get menuSections(){const t=super.menuSections;return this.qualities.length>1&&t.unshift(this.qualitySection),this.captions.length&&t.push(this.captionSection),t}get qualitySection(){return{id:"quality",label:n("Quality"),icon:Bt,options:this.qualities.map(({index:t,source:e})=>({value:t,label:e.label??`${e.height}p`})),selected:this.quality}}get captionSection(){return{id:"captions",label:n("Captions"),icon:we,options:[{value:-1,label:n("Off")},...this.captions.map(({label:t},e)=>({value:e,label:t}))],selected:this.captionIndex}}optionAction(t){const{section:e,value:s}=t;return e==="quality"?{type:"setQuality",value:s}:e==="captions"?{type:"setCaption",value:s}:super.optionAction(t)}keyAction(t,e){const s={seek:this.seekStep,volume:this.volumeStep};return ot(t,e,s,!0)}handleKeyDown(t){this.activity();const e=this.endScreenShown&&this.endScreenOpened;if(t.key==="Escape"&&!this.menuOpen&&e){t.preventDefault(),t.stopPropagation(),this.send({type:"toggleEndScreen"}),this.shadowRoot?.querySelector(".end-button")?.focus();return}t.key!=="Escape"&&bt(t)||super.handleKeyDown(t)}get barHidden(){return this.endScreenShown||this.casting?!1:this.state.status==="idle"?!this.barFocused:this.dismissed}render(){const{status:t}=this.state;return h`
      <div
        class=${k({surface:!0,compact:this.compact,idle:t==="idle"&&!this.endScreenShown&&!this.casting,hidden:this.barHidden,playing:t==="playing","has-end-screen":this.hasEndScreen,"has-cast":this.castAvailable})}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${t==="error"?this.errorTemplate:[this.castingTemplate,this.captionTemplate,this.endScreenTemplate,this.centerTemplate,this.barTemplate,this.previewTemplate,this.endScreenShown?u:this.sleepLeftTemplate,this.endScreenShown?u:this.loopChipTemplate]}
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
    </div>`}get castingTemplate(){const t=this.castDevice;if(!this.casting||!t||this.endScreenShown)return u;const e=this.state.status==="loading"&&!this.compact;return h`<div class=${k({casting:!0,busy:e})}>
      ${n(T`Playing on ${t}`)}
    </div>`}get endScreenTemplate(){return h`<div
      class="endscreen"
      part="endscreen"
      role="region"
      aria-label=${this.endScreenLabel}
      ?hidden=${!this.endScreenShown}
    >
      <slot name="endscreen"></slot>
    </div>`}get centerTemplate(){const{status:t,wantsToPlay:e}=this.state,s=t==="idle";return this.endScreenShown?u:this.compact?h`<div class=${k({center:!0,hideable:!s})}>
      ${s?u:this.backTemplate} ${this.bigPlayTemplate(e)}
    </div>`:t==="loading"?this.spinnerTemplate:s&&!this.casting?this.bigPlayTemplate(e):u}get spinnerTemplate(){return h`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`}bigPlayTemplate(t){return h`<button
      type="button"
      class=${k({play:!0,big:!0,pausable:t})}
      aria-label=${t?n("Pause"):n("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get barTemplate(){const t=this.state.duration>=os;return h`<div
      class=${k({bar:!0,long:t})}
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
    </div>`}get barStartTemplate(){const{compact:t,endScreenShown:e}=this;return[!t||e?this.playTemplate:u,t?u:this.backTemplate,this.volumeTemplate,!t||!e?this.timeTemplate:u]}get endButtonTemplate(){if(!this.hasEndScreen)return u;const t=this.endScreenShown&&!this.endScreenOpened;return h`<button
      type="button"
      class="end-button"
      aria-label=${this.endScreenLabel}
      aria-pressed=${this.endScreenShown?"true":"false"}
      aria-disabled=${t?"true":"false"}
      @click=${()=>{t||this.send({type:"toggleEndScreen"})}}
    >
      ${g(Dt)}
    </button>`}get captionsTemplate(){return this.captions.length?h`<button
      type="button"
      class="cc"
      aria-label=${n("Captions")}
      aria-pressed=${this.captionIndex>=0?"true":"false"}
      @click=${this.toggleCaptionMenu}
    >
      ${g(we)}
    </button>`:u}toggleCaptionMenu(t){this.menuOpen&&this.menuSection==="captions"?this.closeMenu():this.openMenu(t.currentTarget,"captions")}get captionTemplate(){return this.captionText?h`<div class="captions"><span>${this.captionText}</span></div>`:u}get previewTemplate(){const{pointer:t}=this.seekHover,{duration:e}=this.state;if(!t||!e)return u;const s=t.fraction*e;return h`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${s}
      .url=${xi(this.thumbnails,s)?.url}
      .pointerX=${t.x}
      .stageWidth=${t.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`}get pictureInPictureTemplate(){return!this.pictureInPictureAvailable||this.compact?u:h`<button
      type="button"
      class="pip"
      aria-label=${n("Picture in picture")}
      aria-pressed=${this.pictureInPicture?"true":"false"}
      @click=${()=>this.send({type:"togglePictureInPicture"})}
    >
      ${g(Ft)}
    </button>`}get fullscreenTemplate(){return this.fullscreenAvailable?h`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen?n("Exit full screen"):n("Full screen")}
      @click=${()=>this.send({type:"toggleFullscreen"})}
    >
      ${g(this.fullscreen?Ut:qt)}
    </button>`:u}handleBarBlur(t){const e=t.currentTarget;this.barFocused=e.contains(t.relatedTarget)}get held(){let t=this.shadowRoot?.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return this.menuOpen||this.scrubbing||this.scrubValue!==null||this.pointerOnBar||!!t&&!t.classList.contains("surface")&&!W(t)&&t.matches(":focus-visible")}activity(){this.dismissed=!1,this.armHide()}armHide(){clearTimeout(this.hideTimer),this.state.status==="playing"&&(this.hideTimer=setTimeout(()=>{this.held?this.armHide():this.dismissed=!0},this.controlsHideDelay))}handlePointerDown(t){this.press={type:t.pointerType,onlyCloses:this.dismissedBy===t||this.pressDismissed(t),barShown:!this.barHidden},t.pointerType!=="touch"&&this.activity()}handlePointerMove(t){t.pointerType==="mouse"&&this.activity()}handleClick(t){const{status:e}=this.state;if(e==="error")return;t.composedPath().some(i=>i instanceof Element&&i.matches(ki))||this.press.onlyCloses?this.activity():this.press.type==="touch"&&e!=="idle"?this.toggleBar(this.press.barShown):this.send({type:"togglePlay"})}toggleBar(t){if(!t){this.activity();return}clearTimeout(this.hideTimer),this.dismissed=!0}willUpdate(t){if(super.willUpdate(t),this.pointerFocused=this.pointerFocusedButton(),(t.has("compact")||t.has("fullscreen")||t.has("endScreenShown")||t.has("casting"))&&(this.focusedBefore=this.shadowRoot?.activeElement),!t.has("state"))return;const e=t.get("state"),{status:s}=this.state;s!==e?.status&&(this.keepPlayFocused(e?.status),s!=="playing"&&(this.dismissed=!1),s==="error"&&(this.pointerOnBar=!1,this.barFocused=!1,this.seekHover.reset()))}keepPlayFocused(t){const e=this.shadowRoot?.activeElement;t==="idle"&&e?.classList.contains("big")&&(this.restoreFocus=!this.compact),this.state.status==="idle"&&e?.matches(".bar .play")&&(this.restoreFocus=!0)}updated(t){super.updated(t);const e=t.get("state");t.has("state")&&e?.status!==this.state.status&&this.armHide(),this.handOnFocus();const s=this.shadowRoot?.activeElement;this.pointerFocused&&s!==this.pointerFocused&&de(s)}firstUpdated(){this.keyRoot?.addEventListener("click",fe,!0)}pointerFocusedButton(){const t=this.shadowRoot?.activeElement;return t&&W(t)?t:null}handOnFocus(){const t=this.focusedBefore;if(this.focusedBefore=void 0,!t||t.isConnected||t.matches(ct))return;const e=t.classList.contains("back")?".back":".play";(this.shadowRoot?.querySelector(e)??this.retryButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.resizes.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizes.disconnect(),clearTimeout(this.hideTimer),this.pointerOnBar=!1,this.barFocused=!1}static get styles(){return[K,Ei,_i,Si,pt,dt,ut,$i,Pi,Ai,Oi,b`
        .sleep-left {
          top: 8px;
          right: 8px;
        }

        .loop-chip {
          top: 8px;
          left: 8px;
        }

        .loop-marks {
          --loop-inset--: ${y(pe/2)}px;
        }

        .hidden.playing .sleep-left,
        .hidden.playing .loop-chip {
          opacity: 0;
          pointer-events: none;
        }

        .compact .long .total {
          display: none;
        }
      `]}};x([l({type:Boolean})],v.prototype,"fullscreenAvailable",2);x([l({type:Boolean})],v.prototype,"fullscreen",2);x([l({type:Boolean})],v.prototype,"pictureInPictureAvailable",2);x([l({type:Boolean})],v.prototype,"pictureInPicture",2);x([l({attribute:!1})],v.prototype,"captions",2);x([l({type:Number})],v.prototype,"captionIndex",2);x([l({type:String})],v.prototype,"captionText",2);x([l({attribute:!1})],v.prototype,"qualities",2);x([l({type:Number})],v.prototype,"quality",2);x([l({attribute:!1})],v.prototype,"thumbnails",2);x([l({type:Number,attribute:"controls-hide-delay"})],v.prototype,"controlsHideDelay",2);x([l({attribute:!1})],v.prototype,"pressDismissed",2);x([l({type:Boolean})],v.prototype,"hasEndScreen",2);x([l({type:Boolean})],v.prototype,"endScreenShown",2);x([l({type:Boolean})],v.prototype,"endScreenOpened",2);x([l({type:String})],v.prototype,"endScreenLabel",2);x([w()],v.prototype,"compact",2);x([w()],v.prototype,"dismissed",2);x([w()],v.prototype,"barFocused",2);v=x([P("ia-av-player-video-controls"),B()],v);function Ie(t,e){return t.webkitShowPlaybackTargetPicker?"airplay":t.remote?e?"adapter":"remote":null}function Ri(t,e,s){t.addEventListener("webkitplaybacktargetavailabilitychanged",i=>{const{availability:r}=i;e.available(r==="available")},{signal:s}),t.addEventListener("webkitcurrentplaybacktargetiswirelesschanged",()=>e.active(!!t.webkitCurrentPlaybackTargetIsWireless),{signal:s})}function Ci(t,e,s,i){const{remote:r}=t;r.addEventListener("connect",()=>s.active(!0),{signal:i}),r.addEventListener("disconnect",()=>s.active(!1),{signal:i}),r.watchAvailability(a=>{i.aborted||s.available(a)}).then(a=>{const m=()=>{r.cancelWatchAvailability(a).catch(()=>{})};i.aborted?m():i.addEventListener("abort",m)},()=>{i.aborted||s.available(e)})}function Mi(t,e,s,i){e==="airplay"?Ri(t,s,i):e&&Ci(t,e==="adapter",s,i)}const Li=/^((audio|video)\/mp4|audio\/(mpeg|mp3))\b/i,Ii={length:0,start:()=>0,end:()=>0};class Ni extends EventTarget{constructor(e,s){super(),this.preload="none",this.defaultPlaybackRate=1,this.url="",this.position=0,this.length=NaN,this.level=1,this.silent=!1,this.rate=1,this.stopped=!0,this.over=!1,this.ready=!1,this.spent=!1,this.queued=!1,this.request=0,this.rolling=!1,this.devicePaused=!0,this.errorSeen=!1,this.reports=0,this.closed=!1,this.session=e,this.describe=s,e.onState(i=>this.update(i))}get src(){return this.url}set src(e){this.url=e,this.position=0,this.length=NaN,this.over=!1,this.queueLoad()}get currentTime(){return this.position}set currentTime(e){const s=Math.abs(e-this.position)>Ze;this.position=e,this.over=!1,s&&this.ready&&!this.spent&&this.command(()=>this.session.seekTo(e)),this.emitSoon("seeked")}get duration(){return this.length}get paused(){return this.stopped}get ended(){return this.over}get readyState(){return this.ready?HTMLMediaElement.HAVE_METADATA:HTMLMediaElement.HAVE_NOTHING}get buffered(){return Ii}get volume(){return this.level}set volume(e){this.level=e,this.command(()=>this.session.setVolume(e)),this.emitSoon("volumechange")}get muted(){return this.silent}set muted(e){this.silent=e,this.command(()=>this.session.setMuted(e)),this.emitSoon("volumechange")}get playbackRate(){return this.rate}set playbackRate(e){this.rate=e,this.ready&&this.command(()=>this.session.setRate?.(e)),this.emitSoon("ratechange")}canPlayType(e){return Li.test(e)?"probably":""}hasAttribute(e){return e==="src"&&!!this.url}removeAttribute(e){e==="src"&&(this.url="",this.request+=1,this.ready=!1,this.position=0,this.length=NaN,this.over=!1,this.command(()=>this.session.pause()))}load(){}play(){return this.stopped=!1,this.over=!1,this.spent?this.queueLoad():this.ready&&this.command(()=>this.session.play()),Promise.resolve()}pause(){this.stopped=!0,this.rolling=!1,this.ready&&this.command(()=>this.session.pause())}close(){this.closed=!0,this.request+=1}command(e){this.closed||e()}emit(e){this.dispatchEvent(new Event(e))}emitSoon(e){queueMicrotask(()=>this.emit(e))}queueLoad(){this.ready=!1,this.spent=!1,this.rolling=!1,this.request+=1,!this.queued&&(this.queued=!0,queueMicrotask(()=>this.sendLoad()))}sendLoad(){if(this.queued=!1,this.closed||!this.url)return;const{request:e}=this,s=!this.stopped,i=this.describe(this.url);this.devicePaused=!0,this.errorSeen=!1,this.session.load(i,s).then(()=>{e===this.request&&this.loaded(s,i.startTime)},()=>{e===this.request&&this.emit("error")})}loaded(e,s){this.ready=!0,this.position=s,this.command(()=>this.session.setRate?.(this.rate)),e===this.stopped&&this.command(()=>this.stopped?this.session.pause():this.session.play()),this.emit("loadedmetadata")}update(e){if(!this.closed&&(this.updateVolume(e),!!this.ready)){if(this.updateDuration(e.duration),e.error)this.fail();else if(e.ended)this.finish();else if(!this.spent){this.reports+=1;const s=this.reports;this.updateTime(e.currentTime),s===this.reports&&this.updatePlaying(e)}}}updateVolume({volume:e,muted:s}){e===this.level&&s===this.silent||(this.level=e,this.silent=s,this.emit("volumechange"))}updateDuration(e){!(e>0)||e===this.length||(this.length=e,this.emit("durationchange"))}updateTime(e){e!==this.position&&(this.position=e,this.emit("timeupdate"))}fail(){this.errorSeen||(this.errorSeen=!0,this.emit("error"))}finish(){this.spent||(this.spent=!0,this.over=!0,this.stopped=!0,this.rolling=!1,this.length>0&&(this.position=this.length),this.emit("ended"))}updatePlaying({paused:e,buffering:s}){e!==this.devicePaused&&(this.devicePaused=e,this.stopped=e,e&&(this.rolling=!1),this.emit(e?"pause":"play"),!e&&s&&this.emit("waiting")),!(e||this.stopped||s!==this.rolling)&&(this.rolling=!s,this.emit(s?"waiting":"playing"))}}class Bi{constructor(e){this._kind=null,this.available=!1,this.native=!1,this.connecting=!1,this.generation=0,this.options=e}get kind(){return this._kind}get offered(){return this.available||this.active}get active(){return this.native||!!this.remote}get remoteControlled(){return!!this.remote}get deviceName(){return this.remote?.session.deviceName}get speedAvailable(){return!this.remote||!!this.remote.session.setRate}watch(){this.watcher?.abort();const e=this.options.media(),s=Ie(e,!!this.options.adapter());s!==this._kind&&(this.available=!1),this._kind=s,this.watcher=new AbortController,Mi(e,this._kind,{available:i=>{this.available=i,this.options.onUpdate()},active:i=>this.setNative(i)},this.watcher.signal),this.options.onUpdate()}unwatch(){this.watcher?.abort(),this.available=!1,this.setNative(!1)}setNative(e){e!==this.native&&(this.native=e,this.options.onActive(e))}toggle(){if(this.remote){this.stop();return}const e=this.options.media(),s=Ie(e,!!this.options.adapter());s==="airplay"?e.webkitShowPlaybackTargetPicker():s==="remote"?e.remote.prompt().catch(()=>{}):s==="adapter"&&this.connect(this.options.adapter())}async connect(e){if(this.connecting)return;this.connecting=!0;const{generation:s}=this;let i=null;try{i=await e.connect()}catch{s===this.generation&&this.options.onFail()}finally{this.connecting=!1}i&&(s!==this.generation?i.end():this.start(i))}start(e){const s=new Ni(e,this.options.describe);this.remote=s,this.watcher?.abort(),e.onEnd(()=>{this.remote===s&&this.stop({endSession:!1})}),this.options.onStart(s),this.options.onActive(!0,e.deviceName)}stop({endSession:e=!0}={}){this.generation+=1;const{remote:s}=this;s&&(this.remote=void 0,s.close(),e&&s.session.end(),this.options.onStop(),this.watch(),this.options.onActive(!1,s.session.deviceName))}cancel(){this.stop(),this.unwatch()}}class Di{constructor(e){this.videoActive=!1,this.lastActive=!1,this.options=e,this.video=e.video,this.video.addEventListener("webkitbeginfullscreen",()=>{this.videoActive=!0,this.sync()}),this.video.addEventListener("webkitendfullscreen",()=>{this.videoActive=!1,this.sync()}),this.video.addEventListener("pause",()=>{this.video.paused&&this.pending?.abort()})}get supported(){return!!(this.options.stage()??document.documentElement).requestFullscreen||!!this.video.webkitEnterFullscreen}get active(){if(this.videoActive)return!0;const e=this.options.stage(),s=e?.getRootNode();return!!e&&s?.fullscreenElement===e}sync(){const{active:e}=this;e!==this.lastActive&&(this.lastActive=e,this.options.onChange(e))}async toggle(){try{this.active?await this.exit():await this.enter()}catch{}}leaveVideo(){this.videoActive&&this.video.webkitExitFullscreen?.()}leave(){this.pending?.abort(),this.active?this.toggle():this.sync()}async exit(){if(this.videoActive){this.video.webkitExitFullscreen?.();return}try{await document.exitFullscreen()}finally{this.sync()}}async enter(){const e=this.options.stage();e?.requestFullscreen?await e.requestFullscreen():this.video.webkitEnterFullscreen&&this.enterVideo()}enterVideo(){if(this.pending?.abort(),this.video.readyState!==HTMLMediaElement.HAVE_NOTHING){this.video.webkitEnterFullscreen?.();return}this.pending=new AbortController,this.video.addEventListener("loadedmetadata",()=>{try{this.video.webkitEnterFullscreen?.()}catch{}},{once:!0,signal:this.pending.signal}),this.options.play()}}const Fi=2,Ui=.5,j=(t,e)=>Math.max(e?Math.min(t,e):t,0);class qi{constructor(){this.minSeconds=Fi,this._range=null,this._armed=!1}get range(){return this._range&&{...this._range}}get armed(){return this._armed&&this._range?.end!=null}markStart(e,s){const i=this._range?.end??null,r=j(e,s);i!==null&&r<i?this.fit(r,i,s,e):this.replace({start:r,end:null},!1)}markEnd(e,s){this.fit(this._range?.start??0,e,s,e)}set(e,s,i,r){this.fit(e,s,i,r)}clear(){this.replace(null,!1)}clampTo(e){const s=this._range;if(!s||!e)return!1;if(s.start>=e)return this.clear(),!0;if(s.end===null||s.end<=e)return!1;const i=this._armed;return this.fit(s.start,e,e,0),this._armed=i,!0}moved(e){const s=this._range?.end;this._armed=s!=null&&e<s}report(e){const s=this._range?.end;return s==null?null:(e<s&&(this._armed=!0),this._armed?s-e:null)}fit(e,s,i,r){let o=j(Math.min(e,s),i),a=j(Math.max(e,s),i);a-o<this.minSeconds&&(a=j(o+this.minSeconds,i),o=j(a-this.minSeconds,i)),this.replace({start:o,end:a},r<=a+Ui)}replace(e,s){this._range=e,this._armed=s}}const me="video/ogg",Vi=`${me}; codecs="theora"`,Ne=t=>t.mimetype.startsWith(me),Be=(t,e)=>Math.min(Math.max(t,0),e),De=t=>JSON.stringify(t.sources.map(e=>e.url)),Fe=(t,e)=>!!e&&t.id===e.id&&De(t)===De(e);class Hi{constructor(e,s){this.unmuteVolume=Yt,this.order=new Ms,this.sleep=new Ns,this.loop=new qi,this.listeners=new AbortController,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.failedSources=new Set,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this.resumedAt=null,this.moved=!1,this.loadReason="initial",this.requestedTime=0,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=e,this.options=s,e.volume=Ge,this.lastVolume=this.volumeKey,this.listen()}listen(){const e={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>{this.clampLoop(),this.changed()},progress:()=>this.changed(),timeupdate:()=>this.handleTimeUpdate(),seeking:()=>this.handleSeeking(),seeked:()=>{this.keepPlace(),this.timeChanged()},volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()},{signal:s}=this.listeners;for(const i of["playing","pause","waiting","timeupdate","ratechange","seeked"])this.media.addEventListener(i,()=>this.countListening(),{signal:s});for(const[i,r]of Object.entries(e))this.media.addEventListener(i,r,{signal:s})}setMedia(e,{keepVolume:s=!1}={}){const i=this.media;if(e===i)return;const r=this.currentTime;this.keepPlace(),this.listeners.abort(),i.pause(),this.resetPreload(),this.clearSource(),this.sleep.rebase(),this.media=e,this.listeners=new AbortController,s||(e.volume=i.volume,e.muted=i.muted),this.lastVolume=this.volumeKey,this.applyRate(),this.listen(),this.rolling=!1,this.failed=!1,this.index>=0&&this.moveSource(r),this.changed()}moveSource(e){this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=e||null,this.wantsToPlay&&this.startPlayback()}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:e}=this.media;return this.index<0?0:Number.isFinite(e)&&e>0?e:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:e}=this.media,s=this.currentTime;for(let i=0;i<e.length;i+=1)if(e.start(i)<=s&&s<=e.end(i))return e.end(i);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(e){Number.isFinite(e)&&(this.media.volume=Be(e,1),this.changed())}get muted(){return this.media.muted}set muted(e){this.media.muted=e,this.changed()}get playbackRate(){return this._rate}set playbackRate(e){e>0&&(this._rate=e,this.applyRate(),this.changed())}get shuffle(){return this.order.shuffle}set shuffle(e){e!==this.order.shuffle&&(this.order.shuffle=e,this.changed(),this.options.emit("shufflechange",{shuffle:e}))}get repeat(){return this.order.repeat}set repeat(e){e!==this.order.repeat&&(this.order.repeat=e,this.changed(),this.options.emit("repeatchange",{repeat:e}))}get sleepTimer(){return this.sleep.setting}get sleepTimerRemaining(){if(this.sleep.setting!=="track"){const s=this.sleep.remaining;return s===null?null:Math.max(s,0)}const{duration:e}=this;return e?Math.max(e-this.currentTime,0)/this.speed:null}setSleepTimer(e){e!==null&&!nt(e)||e===null&&this.sleep.setting===null||(this.sleep.set(e),this.countListening(),this.changed(),this.options.emit("sleeptimerchange",{sleepTimer:e,reason:e===null?"cancelled":"set"}))}get loopRange(){return this.loop.range}get loopMinSeconds(){return this.loop.minSeconds}set loopMinSeconds(e){e>0&&(this.loop.minSeconds=e)}markLoopStart(){this.index<0||(this.loop.markStart(this.currentTime,this.duration),this.loopChanged("set"))}markLoopEnd(){this.index<0||(this.loop.markEnd(this.currentTime,this.duration),this.loopChanged("set"))}setLoop(e,s){this.index<0||!Number.isFinite(e)||!Number.isFinite(s)||(this.loop.set(e,s,this.duration,this.currentTime),this.loopChanged("set"))}clearLoop(e="cleared"){this.loop.range&&(this.loop.clear(),e==="trackchange"?this.emitLoop(e):this.loopChanged(e))}clampLoop(){this.loop.clampTo(this.duration)&&this.emitLoop(this.loop.range?"set":"cleared")}loopChanged(e){this.changed(),this.emitLoop(e),this.runLoop()}emitLoop(e){this.options.emit("loopchange",{loop:this.loop.range,reason:e})}get looping(){return(this.options.canLoop?.()??!0)&&this.sleep.setting!=="track"}runLoop(){if(clearTimeout(this.loopTimer),this.between||this.media.paused||!this.wantsToPlay)return!1;if(!this.looping)return this.loop.moved(this.media.currentTime),!1;const e=this.loop.report(this.media.currentTime);if(e===null)return!1;if(e<=0)return this.wrapLoop(),!0;const s=e/this.speed;if(this.rolling&&s<ys){const i=Math.max(s*1e3,vs);this.loopTimer=setTimeout(()=>this.runLoop(),i)}return!1}wrapLoop(){const{start:e}=this.loop.range;this.sleep.count(this.media.currentTime,this.speed),this.sleep.rebase(),this.loop.moved(e),this.moveTo(e),this.options.onSeek?.(),this.timeChanged()}get speed(){return this.options.playingSpeed?.()??this._rate}get between(){return this.index<0||this.pendingSeek!==null||!!this.media.seeking}countListening(){if(this.media.ended)return;if(this.between){this.sleep.rebase();return}const e=this.sleep.count(this.media.currentTime,this.speed);this.media.paused&&this.sleep.rebase(),e&&(this.sleep.set(null),this.pause(),this.announceSleep())}announceSleep(){this.options.emit("sleeptimerchange",{sleepTimer:null,reason:"fired"})}get canGoNext(){return this.order.hasNext}get initialTrackId(){return this._initialTrackId}set initialTrackId(e){this._initialTrackId=e,this.placeStart()}get startTime(){return this._startTime}set startTime(e){this._startTime=e>0?e:0,this.placeStart()}placeStart(){this.untouched&&this.place("initial")}place(e,s=0){const i=e==="initial"?this.startingTrack(s):this.index;if(i!==this.index){this.load(i,"initial"),this.changed();return}const r=this.currentTime,o=this.startingPoint(e);this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=o:o!==null&&(this.pendingSeek=null,this.moveTo(o)),this.currentTime!==r&&this.timeChanged()}startingPoint(e){this.resumedAt=null;const s=e==="initial"&&!this.startSpent;if(s&&this._startTime)return this._startTime;if(e==="auto"||s&&this.startLinked)return null;const{id:i,duration:r}=this.currentTrack;return this.resumedAt=this.options.resume?.positionFor(i,r)??null,this.resumedAt}get startLinked(){return this.startSpent?!1:this._startTime>0||!!this.options.startLinked?.()}keepPlace(){this.between||this.options.resume?.keep(this.media.currentTime,this.media.duration)}followPlaces(e=!1){const s=e&&this.moved;this.options.resume?.load(s?void 0:this.currentTrack?.id),this.index>=0&&!this.moved&&!this.wantsToPlay&&this.place(this.loadReason,this.index)}handleTimeUpdate(){if(!this.runLoop()){if(!this.between&&this.rolling&&!this.media.paused){const{resume:e}=this.options;e?.playing(),e?.report(this.media.currentTime,this.media.duration)}this.timeChanged()}}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}startingTrack(e=0){if(this._initialTrackId==null&&!this.startLinked){const i=this._tracks.map(o=>o.id),r=this.options.resume?.lastTrack(i)??-1;return r>=0?r:e}const s=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(s,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,sourceIndex:this.sourceIndex,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(e){const s=this._tracks,i=this.currentTrack;if(this._tracks=e,this.order.setItems(e),!(e.length===s.length&&e.every((o,a)=>Fe(o,s[a])))){const o=e.findIndex(a=>a.id===i?.id);i&&o>=0&&Fe(i,e[o])?this.index=o:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.startingTrack(),"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.keepPlace(),this.options.resume?.load(void 0),this.clearLoop("trackchange"),this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.options.onMove?.(),this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.keepPlace(),this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(e){if(this.index<0||!Number.isFinite(e))return;const s=Be(e,this.duration||Number.MAX_SAFE_INTEGER);!this.between&&!this.media.paused&&this.sleep.count(this.media.currentTime,this.speed),this.sleep.rebase(),this.commands+=1,this.finished=!1,this.startSpent=!0,this.moved=!0,this.resumedAt=null,this.options.onMove?.(),this.loop.moved(s),this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=s:(this.pendingSeek=null,this.moveTo(s)),this.options.onSeek?.(),this.timeChanged()}seekBy(e){this.seekTo(this.currentTime+e)}select(e,s=!0){const i=this._tracks[e];i&&(!this.startSpent&&e!==this.index&&this.order.start(i.id),this.show(e,s))}show(e,s){if(this.startSpent=!0,this.commands+=1,e===this.index){s&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=s,s||this.media.pause(),this.load(e,"user"),s&&this.startPlayback(),this.changed()}next(){const e=this.order.next();e!==void 0&&this.goTo(e)}previous(){const e=this.order.previous();if(e!==void 0){this.goTo(e);return}this.seekTo(0),this.play()}goTo(e){const s=this.indexOf(e);if(s!==this.index){this.show(s,!0);return}this.seekTo(0),this.play()}indexOf(e){return this._tracks.findIndex(s=>s.id===e)}playable(e){const i=e.mimetype===me&&this.media instanceof HTMLVideoElement?Vi:e.mimetype;return this.media.canPlayType(i)!==""}firstPlayable(){return(this.currentTrack?.sources??[]).findIndex((s,i)=>!this.failedSources.has(i)&&this.playable(s))}startingSource(){const e=this.preferredHeight,s=e?this.currentTrack?.sources.findIndex(i=>i.height===e&&this.playable(i))??-1:-1;return s>=0?s:this.firstPlayable()}get qualities(){const e=(this.currentTrack?.sources??[]).map((r,o)=>({source:r,index:o})).filter(({source:r,index:o})=>!this.failedSources.has(o)&&this.playable(r)),s=e.every(({source:r})=>Ne(r)),i=new Map;for(const r of e){const{height:o}=r.source;!o||i.has(o)||(s||!Ne(r.source))&&i.set(o,r)}return[...i.values()].sort((r,o)=>r.source.height-o.source.height)}selectQuality(e){const s=this.currentTrack?.sources[e];return!s||!this.playable(s)||(this.preferredHeight=s.height,e===this.sourceIndex)?!1:(this.commands+=1,this.switchSource(e),!0)}switchSource(e){const s=this.currentTime,i=!this.wantsToPlay&&(this.status!=="idle"||s>0);this.sleep.rebase(),this.sourceIndex=e,this.failedSources.delete(e),this.failed=!1,this.rolling=!1,i&&(this.restorePreload??=this.media.preload,this.media.preload="metadata"),this.setSource(),this.pendingSeek=s||null,i&&this.media.load(),this.wantsToPlay&&this.startPlayback(),this.changed()}resetPreload(){this.restorePreload!==void 0&&(this.media.preload=this.restorePreload,this.restorePreload=void 0)}load(e,s){const{id:i}=this._tracks[e];this.keepPlace(),this.sleep.rebase(),s==="initial"&&!this.startSpent?this.order.start(i):this.order.jump(i),this.index=e,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.options.resume?.load(i),this.moved=!1,this.loadReason=s,this.pendingSeek=this.startingPoint(s),this.clearLoop("trackchange"),this.resetPreload(),this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0?this.setSource():this.clearSource(),this.options.onMove?.();const r=this._tracks[e];this.options.emit("trackchange",{track:r,index:e,reason:s})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){this.sleep.rebase();const e=this.pendingSeek;this.failed=!1,this.rolling=!1,this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=e}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0||!this.wantsToPlay)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(e=>{e?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const e=this.currentTrack;e&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:e}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.options.onMove?.(),this.changed())}moveTo(e){this.requestedTime=e,this.media.currentTime=e}handleSeeking(){Math.abs(this.media.currentTime-this.requestedTime)<=Ze||(this.finished=!1,this.moved=!0,this.sleep.rebase(),this.loop.moved(this.media.currentTime),this.options.onMove?.(),this.changed())}handlePlaying(){this.rolling=!0,this.moved=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.options.resume?.playing(),this.resumedAt!==null&&this.options.onResume?.(this.resumedAt),this.resumedAt=null,this.changed();const e=this.currentTrack;this.announcedStart||!e||(this.announcedStart=!0,this.options.emit("trackstarted",{track:e,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay&&this.keepPlace(),this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const e=this.currentTrack;if(!e||!this.wantsToPlay)return;const s=this.index;if(this.looping&&this.loop.armed){this.wrapLoop(),this.startPlayback();return}this.options.resume?.finished();const i=this.sleep.trackEnded(this.media.currentTime,this.speed);i&&this.sleep.set(null);const{commands:r}=this;if(this.options.emit("trackended",{track:e,index:s}),i){this.fallAsleep(e);return}if(r!==this.commands||this.currentTrack?.id!==e.id){this.settleAfterEnd();return}const o=this.order.advance();o.type==="replay"?this.replay():o.type==="play"?(this.load(this.indexOf(o.id),"auto"),this.startPlayback(),this.changed()):(this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),o.over&&this.options.emit("playlistended",void 0))}fallAsleep(e){const s=this.currentTrack?.id===e.id;this.pause(),this.rolling=!1,s&&this.media.ended&&(this.finished=!0),this.changed(),this.announceSleep(),s&&this.repeat==="off"&&!this.order.hasNext&&this.options.emit("playlistended",void 0)}replay(){this.sleep.rebase(),this.announcedStart=!1,this.options.onMove?.(),this.loop.moved(0),this.moveTo(0),this.options.onSeek?.(),this.startPlayback(),this.timeChanged()}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const e=this.currentTime;this.sleep.rebase(),this.failedSources.add(this.sourceIndex);const s=this.firstPlayable();if(s<0){this.pendingSeek=e||null,this.fail();return}this.sourceIndex=s,this.rolling=!1,this.setSource(),this.pendingSeek=e||null,this.wantsToPlay&&this.startPlayback(),this.changed()}get pictureMissing(){const e=this.currentTrack?.sources[this.sourceIndex];return this.media instanceof HTMLVideoElement&&this.media.videoWidth===0&&!!e?.mimetype.startsWith("video/")}handleMissingPicture(){this.handleError(),this.failed&&this.clearSource()}handleMetadata(){if(this.pictureMissing){this.handleMissingPicture();return}this.pendingSeek!==null&&(this.checkResumedPlace(),this.moveTo(this.pendingSeek),this.pendingSeek=null,this.sleep.rebase()),this.resetPreload(),this.clampLoop(),this.changed()}checkResumedPlace(){const{resume:e}=this.options;this.resumedAt===null||!e||e.worthResuming(this.resumedAt,this.media.duration)||(this.resumedAt=null,this.pendingSeek=0)}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:e,muted:s}=this.media;this.options.emit("volumechange",{volume:e,muted:s})}handleRateChange(){const{playbackRate:e}=this.media;e===this.lastRate||!(e>0)||(this.lastRate=e,this._rate=e,this.changed(),this.options.emit("ratechange",{playbackRate:e}))}timeChanged(){if(this.changed(),this.resumedAt!==null&&!this.wantsToPlay)return;const{currentTime:e,duration:s}=this;this.options.emit("timeupdate",{currentTime:e,duration:s})}changed(){this.options.onChange();const e=this.status;e!==this.lastStatus&&(this.lastStatus=e,this.options.emit("statuschange",{status:e}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(e){this.applyVolume(e,e>(this.muted?0:this.volume))}stepVolume(e){this.applyVolume(this.volume+e,e>0)}applyVolume(e,s){this.volume=Math.round(e*100)/100,s&&(this.muted=!1)}}function Ki(t=[]){return t.flatMap(e=>{if(!e.src)return[];try{return[{...e,src:new URL(e.src,document.baseURI).href}]}catch{return[]}})}const Ue=t=>t?[{src:t}]:[];function zi(t,e){const s=[t?.artwork,Ue(t?.posterUrl),e.artwork,Ue(e.artworkUrl)];return{title:t?.title??"",artist:t?.artist||e.artist||void 0,album:t?.album||e.album||void 0,artwork:s.map(Ki).find(i=>i.length)??[]}}function qe({sizes:t=""}){const e=[...t.matchAll(/(\d+)x(\d+)/gi)].map(([,s,i])=>Number(s)*Number(i));return Math.max(0,...e)}function ji(t=[]){return[...t].sort((e,s)=>qe(s)-qe(e))[0]}let Q=null;function O(t,e){try{navigator.mediaSession.setActionHandler(t,e)}catch{}}const Wi=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class Gi{constructor(e){this.id=Symbol("av-media-session"),this.handlers=e}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return Q===this.id}claim(e){if(!this.available)return;const s=Q!==null&&!this.isOwner;Q=this.id,s&&this.clearPosition(),this.update(e),navigator.mediaSession.playbackState="playing"}update(e){if(!this.isOwner)return;const{title:s,artist:i,album:r,artwork:o,multiTrack:a}=e;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:s,artist:i??"",album:r??"",artwork:o??[]})),this.setHandlers(a,e.seekSeconds)}setHandlers(e,s){const{play:i,pause:r,seekTo:o,seekBy:a,previous:m,next:$}=this.handlers;O("play",()=>i()),O("pause",()=>r()),O("seekto",ge=>{ge.seekTime!==void 0&&o(ge.seekTime)}),O("previoustrack",e?()=>m():null),O("nexttrack",e?()=>$():null),O("seekbackward",e?null:()=>a(-s)),O("seekforward",e?null:()=>a(s))}setPlaying(e){this.isOwner&&(navigator.mediaSession.playbackState=e?"playing":"paused")}setPosition(e,s,i){this.isOwner&&[e,s,i].every(Number.isFinite)&&(!(e>0)||!(i>0)||navigator.mediaSession.setPositionState?.({duration:e,position:Math.min(Math.max(s,0),e),playbackRate:i}))}clearPosition(){this.isOwner&&navigator.mediaSession.setPositionState?.()}release(){if(this.isOwner&&(this.clearPosition(),Q=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const e of Wi)O(e,null)}}}const se="picture-in-picture";class Yi{constructor(e,s){this._active=!1,this.video=e,this.onChange=s,e.addEventListener("enterpictureinpicture",()=>this.set(!0)),e.addEventListener("leavepictureinpicture",()=>this.set(!1)),e.addEventListener("webkitpresentationmodechanged",()=>this.set(this.video.webkitPresentationMode===se))}get supported(){return this.standard||this.webkit}get active(){return this._active}async toggle(){try{this.standard?await this.toggleStandard():this.webkit&&this.video.webkitSetPresentationMode?.(this.active?"inline":se)}catch{}}get standard(){return!!document.pictureInPictureEnabled&&!!this.video.requestPictureInPicture}get webkit(){return!!this.video.webkitSupportsPresentationMode?.(se)}async toggleStandard(){this.active?await document.exitPictureInPicture():await this.video.requestPictureInPicture()}set(e){e!==this._active&&(this._active=e,this.onChange(e))}}const Ve=1,Xi="-off",Qi=86400,He=/^[0-9a-z]{1,13}$/,Ji=BigInt("0xcbf29ce484222325"),Zi=BigInt("0x100000001b3");function yt(t){let e=Ji;for(const s of new TextEncoder().encode(t))e=BigInt.asUintN(64,(e^BigInt(s))*Zi);return e.toString(36)}const ie=(t,e)=>yt(JSON.stringify([t,e])),re=t=>yt(JSON.stringify([t])),oe=t=>!!t&&typeof t=="object"&&!Array.isArray(t),er=t=>Array.isArray(t)&&t.length===2&&t.every(e=>Number.isFinite(e)&&e>=0),Ke=t=>Math.max(...Object.values(t).map(([,e])=>e));function ne(t,e,s){return Object.fromEntries(Object.entries(t).sort(([,i],[,r])=>s(r)-s(i)).slice(0,Math.max(Math.floor(e)||0,0)))}class tr{constructor(e,s=()=>localStorage,i=Date.now){this.played=!1,this.held=!1,this.savedAt=0,this.declined=!1,this.settings=e,this.getStorage=s,this.now=i}get storage(){try{const e=this.getStorage();return e.getItem(this.settings().storageKey),e}catch{return}}get offKey(){return`${this.settings().storageKey}${Xi}`}get available(){const{itemId:e,off:s}=this.settings();return!s&&!!e&&!!this.storage}get enabled(){return this.declined?!1:this.storage?.getItem(this.offKey)===null}setEnabled(e){if(e&&this.enabled)return;this.savedPosition=void 0;const{storage:s}=this;this.declined=!1,e?this.held=!1:this.erase();try{e?s?.removeItem(this.offKey):s?.setItem(this.offKey,"1")}catch{this.declined=!e}}clear(){this.held=!0,this.erase()}hold(){this.held=!0}erase(){try{this.storage?.removeItem(this.settings().storageKey)}catch{}}worthResuming(e,s){const{nearStartSeconds:i,nearEndSeconds:r}=this.settings();return!(e>0)||e<i?!1:!s||!Number.isFinite(s)?!0:s-e>r}positionFor(e,s){const{itemId:i}=this.settings();if(!this.available||!this.enabled)return null;const o=this.read()[re(i)]?.[ie(i,e)]?.[0];return o===void 0?null:this.worthResuming(o,s)?o:null}lastTrack(e){const{itemId:s}=this.settings();if(!this.available||!this.enabled)return-1;const i=this.read()[re(s)];if(!i)return-1;let r=-1,o=-1;return e.forEach((a,m)=>{const $=i[ie(s,a)]?.[1]??-1;$>o&&([r,o]=[m,$])}),r}load(e){const{itemId:s}=this.settings();this.bound=s&&e!==void 0?{item:re(s),track:ie(s,e)}:void 0,this.played=!1,this.held=!1,this.savedAt=0,this.savedPosition=void 0}playing(){this.played=!0}report(e,s){const i=this.settings().saveSeconds*1e3;this.now()-this.savedAt>=i&&this.keep(e,s)}keep(e,s){if(!this.played||Math.floor(e)===this.savedPosition)return;this.savedPosition=Math.floor(e);const i=this.worthResuming(e,s)?Math.floor(e):null;this.write(i)}finished(){this.write(null),this.played=!1}prune(){const{off:e,storageKey:s}=this.settings();if(e)return;const i=this.storage?.getItem(s);if(i!=null)if(!this.enabled)this.erase();else{const r=this.read();this.encode(r)!==i&&this.store(r)}}write(e){const{bound:s}=this;if(!s||this.held||this.settings().off||!this.enabled)return;this.savedAt=this.now();const i=this.read(),r=i[s.item]??{};if(e===null){if(!r[s.track])return;delete r[s.track]}else r[s.track]=[e,Math.floor(this.savedAt/1e3)];i[s.item]=r,this.store(i)}read(){let e;try{const s=this.storage?.getItem(this.settings().storageKey);e=JSON.parse(s??"null")}catch{return{}}return!oe(e)||e.v!==Ve?{}:oe(e.items)?this.trim(e.items):{}}trim(e){const{maxItems:s,maxTracks:i}=this.settings(),r={};for(const[o,a]of Object.entries(e)){if(!He.test(o)||!oe(a))continue;const m=Object.entries(a).filter($=>He.test($[0])&&er($[1])&&this.fresh($[1]));m.length&&(r[o]=ne(Object.fromEntries(m),i,$=>$[1]),Object.keys(r[o]).length||delete r[o])}return ne(r,s,Ke)}fresh([,e]){const s=this.now()/1e3-e,i=this.settings().expireDays*Qi;return s<=i&&s>=-86400}encode(e){return JSON.stringify({v:Ve,items:e})}store(e){const{storageKey:s}=this.settings(),i=this.trim(e),r=ne(i,Object.keys(i).length/2,Ke);for(const o of[i,r])try{this.storage?.setItem(s,this.encode(o));return}catch{}this.erase()}}function sr(t,e){const s=new URL(t),i=s.search.slice(1).split("&").filter(r=>r&&r.split("=")[0]!=="start");return e!==void 0&&Number.isFinite(e)&&i.push(`start=${Math.max(0,Math.floor(e))}`),s.search=i.join("&"),s.href}var ir=Object.defineProperty,rr=Object.getOwnPropertyDescriptor,p=(t,e,s,i)=>{for(var r=i>1?void 0:i?rr(e,s):e,o=t.length-1,a;o>=0;o--)(a=t[o])&&(r=(i?a(e,s,r):a(r))||r);return i&&r&&ir(e,s,r),r};const or=[],nr=[],ar=["albumTitle","artist","artwork","artworkUrl","backSeconds"];let c=class extends N{constructor(){super(),this.autoplay=!1,this.backSeconds=ae,this.seekStep=Ye,this.volumeStep=Xe,this.playbackRates=Qe,this.controlsHideDelay=Je,this.transcriptOpen=!1,this._shuffle=!1,this._repeat="off",this._noShuffle=!1,this._noRepeat=!1,this.sleepTimerMinutes=et,this._noSleepTimer=!1,this._noLoop=!1,this._noResume=!1,this.resumeMaxItems=ws,this.resumeMaxTracks=Ts,this.resumeExpireDays=ks,this.resumeNearStartSeconds=Ss,this.resumeNearEndSeconds=_s,this.resumeSaveSeconds=$s,this.resumeStorageKey=Es,this._externalTracks=null,this.refocusRows=!1,this.endScreenFilled=!1,this.endScreenOpened=!1,this.endScreenReported=!1,this.loadTimedText=gt,this.loadTranscript=t=>this.loadTimedText(t),this.announcement="",this.captionText="",this.autoplayTried=!1,this.audio=Object.assign(document.createElement("audio"),{preload:"none"}),this.video=Object.assign(document.createElement("video"),{preload:"none",playsInline:!0}),this._mediaType="audio",this.fullscreenControl=new Di({video:this.video,stage:()=>this.stage,play:()=>this.play(),onChange:t=>{this.requestUpdate(),this.emit("fullscreenchange",{active:t})}}),this.pipControl=new Yi(this.video,t=>{this.requestUpdate(),this.emit("pictureinpicturechange",{active:t})}),this.captions=new pi({video:this.video,track:()=>this.mediaType==="video"?this.currentTrack:void 0,load:t=>this.loadTimedText(t),onText:t=>{this.captionText=t},onChange:t=>{this.requestUpdate(),this.emit("captionchange",{caption:t})},onFail:()=>{this.announcement=n("Captions couldn't be loaded.")}}),this.resume=new tr(()=>({itemId:this.itemId,off:this.noResume,maxItems:this.resumeMaxItems,maxTracks:this.resumeMaxTracks,expireDays:this.resumeExpireDays,nearStartSeconds:this.resumeNearStartSeconds,nearEndSeconds:this.resumeNearEndSeconds,saveSeconds:this.resumeSaveSeconds,storageKey:this.resumeStorageKey})),this.controller=new Hi(this.audio,{emit:(t,e)=>this.handleControllerEvent(t,e),onChange:()=>{this.captions.sync(),this.syncEndScreen(),this.requestUpdate()},onMove:()=>{this.endScreenOpened=!1},onSeek:()=>this.updatePosition(),playingSpeed:()=>this.casts.speedAvailable?this.playbackRate:1,canLoop:()=>!this.casts.remoteControlled,resume:this.resume,startLinked:()=>new URLSearchParams(location.search).has("start"),onResume:t=>{const e=C(t);this.announcement=n(T`Picking up at ${e}`)}}),this.casts=new Bi({adapter:()=>this.castAdapter,media:()=>this.localMedia,describe:t=>this.castMedia(t),onStart:t=>{this.pictureInPicture&&this.pipControl.toggle(),this.moveTo(t)},onStop:()=>{this.controller.pause(),this.moveTo(this.localMedia)},onActive:(t,e)=>{this.announceCast(t,e),this.requestUpdate(),this.emit("castchange",{active:t,deviceName:e})},onUpdate:()=>this.requestUpdate(),onFail:()=>{this.announcement=n("Couldn't connect to the device.")}}),this.mediaSession=new Gi({play:()=>this.play(),pause:()=>this.pause(),seekTo:t=>this.seekTo(t),seekBy:t=>this.seekBy(t),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:t=>this.seekBy(t),seekTo:t=>this.seekTo(t),scrubTo:t=>{this.seekTo(t),this.play()},seekToPercent:t=>{this.duration&&this.seekTo(this.duration*t/100)},setVolume:t=>this.controller.adjustVolume(t),changeVolume:t=>this.controller.stepVolume(t),setRate:t=>{this.playbackRate=t},toggleFullscreen:()=>{this.toggleFullscreen()},togglePictureInPicture:()=>{this.togglePictureInPicture()},toggleCaptions:()=>this.captions.toggle(),toggleEndScreen:()=>this.toggleEndScreen(),toggleCast:()=>this.casts.toggle(),setCaption:t=>this.selectCaption(t),setQuality:t=>this.selectQuality(t),setShuffle:t=>this.chooseShuffle(!!t),setRepeat:t=>this.chooseRepeat(D[t]),setSleepTimer:t=>this.chooseSleepTimer(t),markLoopStart:()=>this.markLoopStart(),markLoopEnd:()=>this.markLoopEnd(),clearLoop:()=>this.clearLoop(),setResume:t=>this.chooseResume(!!t),clearResumeHistory:()=>{this.clearResumeHistory(),this.announcement=n("Saved places cleared")}};for(const t of[this.audio,this.video])t.setAttribute("x-webkit-airplay","allow");this.attachMedia(this.audio);for(const t of["loadedmetadata","resize","emptied"])this.video.addEventListener(t,()=>this.requestUpdate())}get shuffle(){return this.controller.shuffle}set shuffle(t){this._shuffle=!!t,this.applyOrder()}get repeat(){return this.controller.repeat}set repeat(t){this._repeat=D.includes(t)?t:"off",this.applyOrder()}get noShuffle(){return this._noShuffle}set noShuffle(t){this._noShuffle=!!t,this.applyOrder()}get noRepeat(){return this._noRepeat}set noRepeat(t){this._noRepeat=!!t,this.applyOrder()}get noSleepTimer(){return this._noSleepTimer}set noSleepTimer(t){this._noSleepTimer=!!t,this._noSleepTimer&&this.controller.setSleepTimer(null)}get noLoop(){return this._noLoop}set noLoop(t){this._noLoop=!!t,this._noLoop&&this.controller.clearLoop()}get loopMinSeconds(){return this.controller.loopMinSeconds}set loopMinSeconds(t){this.controller.loopMinSeconds=t}get itemId(){return this._itemId}set itemId(t){if((t||void 0)===this._itemId)return;this.controller.keepPlace();const e=!!this._itemId&&!!t;this._itemId=t||void 0,this.controller.followPlaces(e)}get noResume(){return this._noResume}set noResume(t){!!t!==this._noResume&&(this._noResume=!!t,this.controller.followPlaces())}get externalTracks(){return this._externalTracks}set externalTracks(t){const e=this.external;this._externalTracks=t??null,e!==this.external&&(this.external?this.enterExternal():this.syncEndScreen())}applyOrder(){this.controller.shuffle=this._shuffle&&!this._noShuffle,this.controller.repeat=this._noRepeat?"off":this._repeat}chooseShuffle(t){this.shuffle=t,this.announcement=t?n("Shuffle on"):n("Shuffle off")}chooseRepeat(t){this.repeat=t,this.announcement={off:n("Repeat off"),all:n("Repeating all tracks"),one:n("Repeating this track")}[t]}chooseSleepTimer(t){t===he?this.setSleepTimer("track"):this.setSleepTimer(t===le?null:t)}chooseResume(t){this.setResumeEnabled(t),this.announcement=t?n("Remembering your place"):n("No longer remembering your place. Saved places cleared.")}get resumeEnabled(){return this.resume.enabled}setResumeEnabled(t){this.noResume||(this.resume.setEnabled(t),t&&this.controller.keepPlace(),this.requestUpdate())}clearResumeHistory(){this.resume.clear(),this.requestUpdate()}get resumeControls(){const t=this.tracks.length>0&&this.resume.available;return{resumeAvailable:t,resumeEnabled:t&&this.resume.enabled}}followPage(){this.pageListeners?.abort(),this.pageListeners=new AbortController;const{signal:t}=this.pageListeners,e=()=>this.controller.keepPlace();window.addEventListener("pagehide",e,{signal:t}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&e()},{signal:t}),window.addEventListener("storage",s=>this.handleStorage(s),{signal:t})}handleStorage({key:t,newValue:e}){t!==null&&!t.startsWith(this.resumeStorageKey)||((t===null||t===this.resumeStorageKey&&e===null)&&this.resume.hold(),this.requestUpdate())}get sleepTimer(){return this.controller.sleepTimer}get sleepTimerRemaining(){return this.controller.sleepTimerRemaining}setSleepTimer(t){this.noSleepTimer||this.external||this.controller.setSleepTimer(t)}noteHeldLoop(){if(this.sleepTimer!=="track"||this.loopRange?.end==null)return;const t=n("The loop won't run until that sleep timer is off.");this.announcement=`${this.announcement} ${t}`}announceSleepTimer({sleepTimer:t,reason:e}){e==="fired"?this.announcement=n("Sleep timer ended. Playback paused."):t===null?this.announcement=n("Sleep timer off"):t==="track"?this.announcement=n("Sleep timer set for the end of the track"):t===1?this.announcement=n("Sleep timer set for 1 minute"):this.announcement=n(T`Sleep timer set for ${t} minutes`),e==="set"&&this.noteHeldLoop()}get loopRange(){return this.controller.loopRange}setLoop(t,e){this.noLoop||this.external||this.controller.setLoop(t,e)}markLoopStart(){this.noLoop||this.external||this.controller.markLoopStart()}markLoopEnd(){this.noLoop||this.external||this.controller.markLoopEnd()}clearLoop(){this.controller.clearLoop()}announceLoop({loop:t,reason:e}){if(e!=="trackchange")if(!t)this.announcement=n("Loop cleared");else if(t.end===null){const s=C(t.start);this.announcement=n(T`Loop start set at ${s}`)}else{const s=C(t.start),i=C(t.end);this.announcement=n(T`Looping ${s} to ${i}`),this.noteHeldLoop()}}get loopControls(){return{loopAvailable:!this.noLoop&&this.tracks.length>0&&!this.casts.remoteControlled,loopRange:this.loopRange}}get orderControls(){return{shuffle:this.shuffle,shuffleAvailable:!this.noShuffle&&this.tracks.length>1,repeat:this.repeat,repeatAvailable:!this.noRepeat&&this.tracks.length>0}}get localMedia(){return this.mediaType==="video"?this.video:this.audio}moveTo(t){this.attachMedia(t),this.controller.setMedia(t,{keepVolume:!0})}castMedia(t){const{title:e,artist:s,album:i,artwork:r}=this.trackDescription;return{url:new URL(t,location.href).href,mimetype:this.currentTrack?.sources.find(o=>o.url===t)?.mimetype??"",title:e,artist:s,album:i,imageUrl:ji(r)?.src,startTime:this.currentTime}}announceCast(t,e){if(t){if(this.announcement=e?n(T`Connected to ${e}.`):n("Connected to another device."),this.loopRange&&this.casts.remoteControlled){const s=n("The loop won't run while playing there.");this.announcement=`${this.announcement} ${s}`}}else this.announcement=e?n(T`Stopped playing on ${e}.`):n("Stopped playing on another device.")}get casting(){return this.casts.active}attachMedia(t){this.mediaListeners?.abort(),this.mediaListeners=new AbortController;const{signal:e}=this.mediaListeners;t.addEventListener("play",()=>{this.external&&this.pause()},{signal:e}),t.addEventListener("playing",()=>{this.external||this.mediaSession.claim(this.sessionInfo)},{signal:e});for(const s of["playing","durationchange","seeking","seeked","ratechange"])t.addEventListener(s,()=>this.updatePosition(),{signal:e})}get mediaType(){return this._mediaType}set mediaType(t){const e=t==="video"?"video":"audio";e!==this._mediaType&&(this.leaveScreenModes(),this.casts.cancel(),this._mediaType=e,this.endScreenFilled=!1,this.endScreenOpened=!1,this.attachMedia(this.localMedia),this.controller.setMedia(this.localMedia),this.isConnected&&this.casts.watch())}get fullscreen(){return this.fullscreenControl.active}get pictureInPicture(){return this.pipControl.active}toggleFullscreen(){return this.mediaType!=="video"||this.external?Promise.resolve():this.fullscreenControl.toggle()}togglePictureInPicture(){return this.mediaType!=="video"||this.external||this.casts.remoteControlled?Promise.resolve():this.pipControl.toggle()}leaveScreenModes(){this.fullscreenControl.leave(),this.pictureInPicture&&this.pipControl.toggle()}get external(){return!!this._externalTracks}enterExternal(){this.refocusRows=!!(this.shadowRoot?.activeElement??this.querySelector(":focus")),this.announcement="",this.endScreenOpened=!1,this.transcriptOpen=!1,this.casts.stop(),this.controller.setSleepTimer(null),this.pause(),this.mediaSession.release(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.controls?.dismiss(),this.leaveScreenModes()}async focusRows(){const t=this.playlist;t&&(await t.updateComplete,t.shadowRoot.activeElement||t.focusFirstRow())}get tracks(){return this.controller.tracks}set tracks(t){this.controller.setTracks(t??[]),this.refreshMediaSession()}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(t){this.controller.initialTrackId=t}get startTime(){return this.controller.startTime}set startTime(t){this.controller.startTime=t}get volume(){return this.controller.volume}set volume(t){this.controller.volume=t}get muted(){return this.controller.muted}set muted(t){this.controller.muted=t}get playbackRate(){return this.controller.playbackRate}set playbackRate(t){this.controller.playbackRate=t}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(t){this.controller.unmuteVolume=t}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:t=!1}={}){const e=new URL(this.shareUrl||location.href,location.href);return sr(e.href,t?this.currentTime:void 0)}play(){this.external||(this.announcement="",this.controller.play())}pause(){this.controller.pause()}togglePlay(){this.external||(this.announcement="",this.controller.togglePlay())}seekTo(t){this.controller.seekTo(t)}seekBy(t){this.controller.seekBy(t)}selectTrack(t,{play:e=!0}={}){this.external||(this.announcement="",this.controller.select(this.tracks.findIndex(s=>s.id===t),e))}selectCaption(t){this.announcement="",this.captions.select(t)}selectQuality(t){if(this.announcement="",!this.controller.selectQuality(t))return;const e=this.currentTrack.sources[t];this.emit("qualitychange",{source:e})}next(){this.external||(this.announcement="",this.controller.next())}previous(){this.external||(this.announcement="",this.controller.previous())}render(){const t=this.controller.state,e=this.orderControls,s=this.loopControls,i=this.resumeControls,r=this.mediaType==="video",o=r?n("Video player"):n("Audio player"),a=this.externalTracks;return h`
      ${r?u:this.audio}
      <section role="region" aria-label=${this.label??o}>
        <div class="external" ?hidden=${!a}>
          <slot name="external"></slot>
        </div>
        ${r?this.stageTemplate(t,e,s,i):this.audioControlsTemplate(t,e,s,i)}
        ${this.transcriptTemplate(t)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${a??this.tracks}
          .currentIndex=${a?this.externalIndex:t.trackIndex}
          .unknownLength=${a?ss:""}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${r?u:this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `}audioControlsTemplate(t,e,s,i){return h`<ia-av-player-audio-controls
      ?hidden=${this.external}
      exportparts="pill, menu"
      .state=${t}
      .trackCount=${this.tracks.length}
      .canGoNext=${this.controller.canGoNext}
      .shuffle=${e.shuffle}
      .shuffleAvailable=${e.shuffleAvailable}
      .repeat=${e.repeat}
      .repeatAvailable=${e.repeatAvailable}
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
    ></ia-av-player-audio-controls>`}transcriptTemplate(t){return h`<ia-av-player-transcript
      part="transcript"
      ?hidden=${this.external}
      .url=${this.currentTrack?.transcriptUrl}
      .label=${this.transcriptLabel??n("Transcript")}
      .open=${this.transcriptOpen&&!this.external}
      .currentTime=${t.currentTime}
      .duration=${t.duration}
      .load=${this.loadTranscript}
      @transcripttoggle=${this.handleTranscriptToggle}
      @transcriptpick=${this.handleTranscriptPick}
      @transcripterror=${this.handleTranscriptError}
    ></ia-av-player-transcript>`}handleTranscriptToggle(t){this.announcement="",this.transcriptOpen=t.detail.open,this.emit("transcripttoggle",t.detail)}handleTranscriptPick(t){this.announcement="";const e=this.mediaType==="video"?"seekTo":"scrubTo";this.actions[e](t.detail.seconds)}handleTranscriptError(){this.announcement=n("The transcript couldn't be loaded.")}stageTemplate(t,e,s,i){const r=this.casts.remoteControlled;return h`<div
      class="stage"
      part="stage"
      ?hidden=${this.external}
      @fullscreenchange=${this.handleFullscreenChange}
    >
      ${this.video}
      <ia-av-player-video-controls
        exportparts="menu, endscreen"
        .state=${t}
        .trackCount=${this.tracks.length}
        .canGoNext=${this.controller.canGoNext}
        .shuffle=${e.shuffle}
        .shuffleAvailable=${e.shuffleAvailable}
        .repeat=${e.repeat}
        .repeatAvailable=${e.repeatAvailable}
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
        .captions=${(r?void 0:this.currentTrack?.captions)??or}
        .captionIndex=${this.captions.index}
        .captionText=${r?"":this.captionText}
        .speedAvailable=${this.casts.speedAvailable}
        .castAvailable=${this.casts.offered}
        .casting=${this.casting}
        .castDevice=${this.casts.deviceName}
        .airPlay=${this.casts.kind==="airplay"}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(t.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails??nr}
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
    </div>`}get externalIndex(){return(this.externalTracks??[]).findIndex(e=>e.id===this.externalTrackId)}get endScreenShown(){if(this.mediaType!=="video"||!this.endScreenFilled||this.external)return!1;const{status:t,canGoNext:e}=this.controller;if(t==="error")return!1;const s=t==="ended"&&!e;return this.endScreenOpened||s}syncEndScreen(){const t=this.endScreenShown;if(t===this.endScreenReported)return;this.endScreenReported=t;let e="closed";t&&(e=this.endScreenOpened?"button":"ended"),e==="ended"&&this.fullscreenControl.leaveVideo(),this.emit("endscreenchange",{shown:t,reason:e})}toggleEndScreen(){this.endScreenOpened||this.pause(),this.endScreenOpened=!this.endScreenOpened,this.syncEndScreen()}handleEndScreenSlot(t){const e=t.currentTarget;this.endScreenFilled=e.assignedElements({flatten:!0}).length>0,this.endScreenFilled||(this.endScreenOpened=!1),this.syncEndScreen()}qualityIndex(t){const e=this.currentTrack?.sources[t]?.height;return this.controller.qualities.find(({source:i})=>i.height===e)?.index??-1}get popupsTemplate(){return h`<ia-av-player-context-menu
        part="context-menu"
        .mediaType=${this.mediaType}
        .pictureInPictureAvailable=${this.mediaType==="video"&&this.pipControl.supported&&!this.casts.remoteControlled}
        .urlFor=${t=>this.getShareUrl({atCurrentTime:t})}
        @linkcopied=${this.handleLinkCopied}
        @copyfailed=${this.handleCopyFailed}
        @shortcutsrequest=${this.handleShortcutsRequest}
        @pictureinpicturerequest=${()=>this.togglePictureInPicture()}
      ></ia-av-player-context-menu>
      <ia-av-player-shortcuts
        .loopAvailable=${!this.noLoop}
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`}firstUpdated(){this.resume.prune()}updated(t){t.has("castAdapter")&&this.followAdapter(),ar.some(e=>t.has(e))&&this.mediaSession.update(this.sessionInfo),this.mediaType==="video"&&this.updateStage(),this.refocusRows&&(this.refocusRows=!1,this.focusRows()),this.tryAutoplay()}updateStage(){const t=this.currentTrack?.posterUrl;t?this.video.getAttribute("poster")!==t&&(this.video.poster=t):this.video.removeAttribute("poster"),this.stage?.style.setProperty("--av-player-video-ratio--",String(this.videoRatio))}get videoRatio(){const{videoWidth:t,videoHeight:e}=this.video;if(t&&e)return t/e;const s=this.currentTrack?.sources.find(i=>i.width&&i.height);return s?s.width/s.height:te}handleFullscreenChange(t){t.stopPropagation(),this.fullscreenControl.sync()}tryAutoplay(){this.external||!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}followAdapter(){this.castAdapter||this.casts.stop(),this.casts.watch()}connectedCallback(){super.connectedCallback(),this.casts.watch(),this.followPage()}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.leaveScreenModes(),this.casts.cancel(),this.pause(),this.pageListeners?.abort(),this.mediaSession.release()}handleAction(t){if(this.external)return;this.announcement="";const e=t.detail;this.actions[e.type]("value"in e?e.value:0)}handlePlayToggle(t){this.external||(t.preventDefault(),this.togglePlay())}handleTrackSelect(t){this.announcement="";const{index:e}=t.detail,s=this.externalTracks;if(s){this.emit("externaltrackselect",{track:s[e],index:e});return}this.controller.select(e)}handleContextMenu(t){this.announcement="",bt(t)||this.contextMenu?.handleContextMenu(t)}handlePageChange(t){this.emit("playlistpagechange",t.detail)}handleLinkCopied(t){this.announcement=n("Link copied"),this.emit("linkcopied",t.detail)}handleCopyFailed(){this.announcement=n("Couldn't copy the link.")}handleShortcutsRequest(t){this.shortcuts?.open(t.detail.returnTo)}emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e}))}get trackDescription(){return zi(this.currentTrack,{artist:this.artist,album:this.albumTitle,artwork:this.artwork,artworkUrl:this.artworkUrl})}get sessionInfo(){return{...this.trackDescription,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}refreshMediaSession(){this.mediaSession.update(this.sessionInfo),this.mediaSession.clearPosition(),this.updatePosition()}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.casts.speedAvailable?this.playbackRate:1)}handleControllerEvent(t,e){this.announce(t,e),t==="trackchange"&&this.refreshMediaSession(),t==="timeupdate"&&this.paused&&this.updatePosition(),t==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(t,e)}announce(t,e){if(t==="playbackerror"){this.announcement=this.mediaType==="video"?n("This video can't be played."):n("This track can't be played.");return}if(t==="sleeptimerchange"){this.announceSleepTimer(e);return}if(t==="loopchange"){this.announceLoop(e);return}if(t!=="trackchange")return;const{reason:s,track:i}=e;s==="auto"&&(this.announcement=n(T`Now playing: ${i.title}`))}static get styles(){return b`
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
              var(--av-player-video-ratio--, ${y(te)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${y(te)}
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
    `}};p([l({type:Boolean})],c.prototype,"autoplay",2);p([l({type:String,attribute:"album-title"})],c.prototype,"albumTitle",2);p([l({type:String})],c.prototype,"artist",2);p([l({attribute:!1})],c.prototype,"artwork",2);p([l({type:String,attribute:"artwork-url"})],c.prototype,"artworkUrl",2);p([l({type:String})],c.prototype,"label",2);p([l({type:String,attribute:"share-url"})],c.prototype,"shareUrl",2);p([l({type:Number,attribute:"back-seconds"})],c.prototype,"backSeconds",2);p([l({type:Number,attribute:"seek-step"})],c.prototype,"seekStep",2);p([l({type:Number,attribute:"volume-step"})],c.prototype,"volumeStep",2);p([l({attribute:!1})],c.prototype,"playbackRates",2);p([l({type:Number,attribute:"controls-hide-delay"})],c.prototype,"controlsHideDelay",2);p([l({type:String,attribute:"end-screen-label"})],c.prototype,"endScreenLabel",2);p([l({type:String,attribute:"transcript-label"})],c.prototype,"transcriptLabel",2);p([l({type:Boolean,attribute:"transcript-open"})],c.prototype,"transcriptOpen",2);p([l({type:Boolean})],c.prototype,"shuffle",1);p([l({type:String})],c.prototype,"repeat",1);p([l({type:Boolean,attribute:"no-shuffle"})],c.prototype,"noShuffle",1);p([l({type:Boolean,attribute:"no-repeat"})],c.prototype,"noRepeat",1);p([l({attribute:!1})],c.prototype,"sleepTimerMinutes",2);p([l({type:Boolean,attribute:"no-sleep-timer"})],c.prototype,"noSleepTimer",1);p([l({type:Boolean,attribute:"no-loop"})],c.prototype,"noLoop",1);p([l({type:Number,attribute:"loop-min-seconds"})],c.prototype,"loopMinSeconds",1);p([l({type:String,attribute:"item-id"})],c.prototype,"itemId",1);p([l({type:Boolean,attribute:"no-resume"})],c.prototype,"noResume",1);p([l({type:Number,attribute:"resume-max-items"})],c.prototype,"resumeMaxItems",2);p([l({type:Number,attribute:"resume-max-tracks"})],c.prototype,"resumeMaxTracks",2);p([l({type:Number,attribute:"resume-expire-days"})],c.prototype,"resumeExpireDays",2);p([l({type:Number,attribute:"resume-near-start-seconds"})],c.prototype,"resumeNearStartSeconds",2);p([l({type:Number,attribute:"resume-near-end-seconds"})],c.prototype,"resumeNearEndSeconds",2);p([l({type:Number,attribute:"resume-save-seconds"})],c.prototype,"resumeSaveSeconds",2);p([l({type:String,attribute:"resume-storage-key"})],c.prototype,"resumeStorageKey",2);p([l({attribute:!1})],c.prototype,"externalTracks",1);p([l({type:String,attribute:"external-track-id"})],c.prototype,"externalTrackId",2);p([S("ia-av-player-playlist")],c.prototype,"playlist",2);p([S("ia-av-player-audio-controls, ia-av-player-video-controls")],c.prototype,"controls",2);p([w()],c.prototype,"endScreenFilled",2);p([w()],c.prototype,"endScreenOpened",2);p([l({attribute:!1})],c.prototype,"loadTimedText",2);p([l({attribute:!1})],c.prototype,"castAdapter",2);p([w()],c.prototype,"announcement",2);p([w()],c.prototype,"captionText",2);p([S("ia-av-player-context-menu")],c.prototype,"contextMenu",2);p([S("ia-av-player-shortcuts")],c.prototype,"shortcuts",2);p([S(".stage")],c.prototype,"stage",2);p([l({type:String,attribute:"media-type"})],c.prototype,"mediaType",1);p([l({attribute:!1})],c.prototype,"tracks",1);p([l({type:String,attribute:"initial-track-id"})],c.prototype,"initialTrackId",1);p([l({type:Number,attribute:"start-time"})],c.prototype,"startTime",1);p([l({type:Number})],c.prototype,"volume",1);p([l({type:Boolean})],c.prototype,"muted",1);p([l({type:Number,attribute:"playback-rate"})],c.prototype,"playbackRate",1);p([l({type:Number,attribute:"unmute-volume"})],c.prototype,"unmuteVolume",1);c=p([P("ia-av-player"),B()],c);const wr=Object.freeze(Object.defineProperty({__proto__:null,get IAAVPlayer(){return c}},Symbol.toStringTag,{value:"Module"}));export{wr as i,xr as t};
