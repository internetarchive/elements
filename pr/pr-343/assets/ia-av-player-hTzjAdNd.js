import{r as b,n as l,e as T,d as P,i as I,v as k,b as h,m as o,c as v,s as _,A as p,u as w,x as Ht}from"./index-DJd8PD7c.js";import{l as M}from"./localized-decorator-DOZPVCbo.js";import{i as m,a as U}from"./ia-status-indicator-DDAankzi.js";import"./ia-waveform-progress-CdelyE4q.js";import{_ as kt,a as zt,b as Tt,c as Wt,d as jt,e as Kt,f as Gt,g as Yt,h as Qt,i as Xt,j as ot,k as Jt,l as lt,m as Zt,n as te,o as ee,p as ie,q as se,r as re,s as ae,t as ne,u as ht,v as oe,w as le,x as he,y as ce}from"./thumbnails-D-ZmFS6p.js";import{a as q}from"./ia-transcript-view--qjAokQA.js";import"./ia-scrubber-bar-CIanpMQx.js";import{r as St}from"./query-all-C0DbwQFg.js";import{i as ue}from"./keyed-BfMM0p1x.js";import{_ as pe}from"./caret-open-B1r0E8tv.js";import{TranscriptConfig as de,TranscriptEntryConfig as fe}from"./models-0jy76UoY.js";import{d as me}from"./download-url-CwtO5fl3.js";var ge=Object.defineProperty,ve=Object.getOwnPropertyDescriptor,L=(e,t,i,s)=>{for(var r=s>1?void 0:s?ve(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&ge(t,i,r),r};let C=class extends I{constructor(){super(...arguments),this.sections=[]}get section(){return this.sections.find(e=>e.id===this.active)??this.sections[0]}willUpdate(e){e.has("openSection")&&(this.active=this.openSection)}render(){const{section:e}=this,t=this.sections.length>1;return h`
      <div class="menu" @keydown=${this.handleKeyDown}>
        <div class=${k({top:!0,tabbed:t})}>
          ${t?this.tabsTemplate:h`<span class="section">${e?.icon}</span>`}
          <button
            type="button"
            class="close"
            aria-label=${o("Close")}
            @click=${this.requestClose}
          >
            ${m(kt)}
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
      aria-label=${o("Playback settings")}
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
    </div>`}optionsTemplate(e){const{options:t,selected:i}=e,s=t.some(r=>r.value===i)?i:t[0]?.value;return h`<div class="options" role="menu" aria-label=${e.label}>
      ${t.map(({value:r,label:a})=>h`<button
            type="button"
            role="menuitemradio"
            aria-checked=${r===i?"true":"false"}
            tabindex=${r===s?"0":"-1"}
            @click=${()=>this.select(e.id,r)}
          >
            ${a}
          </button>`)}
    </div>`}firstUpdated(){this.focusCurrent()}focusCurrent(){(this.checked??this.items[0])?.focus({preventScroll:!0})}async openTab(e){this.active=e,await this.updateComplete,this.activeTab?.focus({preventScroll:!0})}select(e,t){this.dispatchEvent(new CustomEvent("optionselect",{detail:{section:e,value:t}}))}requestClose(){this.dispatchEvent(new CustomEvent("menuclose"))}handleKeyDown(e){if(e.key==="Escape"){e.preventDefault(),e.stopPropagation(),this.requestClose();return}const t=e.composedPath()[0];t.getAttribute("role")==="tab"?this.handleTabKey(e):this.handleItemKey(e,t)}handleTabKey(e){const t=this.sections.map(r=>r.id),i=t.indexOf(this.section?.id??""),s={ArrowLeft:(i-1+t.length)%t.length,ArrowRight:(i+1)%t.length,Home:0,End:t.length-1};!e.key.startsWith("Arrow")&&!(e.key in s)||(e.preventDefault(),e.stopPropagation(),e.key==="ArrowDown"?this.focusCurrent():e.key in s&&this.openTab(t[s[e.key]]))}handleItemKey(e,t){const i=[...this.items],s=i.indexOf(t);if(s<0)return;const r={ArrowUp:(s-1+i.length)%i.length,ArrowDown:(s+1)%i.length,Home:0,End:i.length-1};(e.key.startsWith("Arrow")||e.key in r)&&(e.preventDefault(),e.stopPropagation(),i[r[e.key]??s].focus())}static get styles(){return[U,v`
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
      `]}};L([l({attribute:!1})],C.prototype,"sections",2);L([l({type:String})],C.prototype,"openSection",2);L([b()],C.prototype,"active",2);L([T('[aria-checked="true"]')],C.prototype,"checked",2);L([T('[aria-selected="true"]')],C.prototype,"activeTab",2);L([St('[role="menuitemradio"]')],C.prototype,"items",2);C=L([P("ia-av-player-menu"),M()],C);const ye=[{key:()=>o("Space"),label:()=>o("Play or pause")},{key:()=>"↑",label:()=>o("Increase volume")},{key:()=>"↓",label:()=>o("Decrease volume")},{key:()=>"→",label:()=>o("Seek forward")},{key:()=>"←",label:()=>o("Seek backward")},{key:()=>"M",label:()=>o("Mute or unmute")},{key:()=>"0-9",label:()=>o("Jump to 0% to 90%")},{key:()=>"F",label:()=>o("Full screen"),videoOnly:!0},{key:()=>"C",label:()=>o("Captions on or off"),videoOnly:!0}];function be(e){return e==="ArrowLeft"||e==="ArrowDown"?-1:e==="ArrowRight"||e==="ArrowUp"?1:0}function xe(e,t,i){const s=be(e);return s?e==="ArrowUp"||e==="ArrowDown"||t==="volume"?{type:"changeVolume",value:s*i.volume}:{type:"seekBy",value:s*i.seek}:null}function $t(e,t,i,s=!1){return s&&(e==="f"||e==="F")?{type:"toggleFullscreen"}:s&&(e==="c"||e==="C")?{type:"toggleCaptions"}:e===" "||e==="Enter"?t==="button"?null:{type:"togglePlay"}:e==="m"||e==="M"?{type:"toggleMute"}:/^[0-9]$/.test(e)?{type:"seekToPercent",value:Number(e)*10}:xe(e,t,i)}const B=["off","all","one"],we=500,E=e=>!!e&&e.autoplay!==!1;class ke{constructor(t=Math.random){this.repeat="off",this.items=[],this.shuffled=!1,this.history=[],this.cursor=-1,this.queue=[],this.random=t}get shuffle(){return this.shuffled}set shuffle(t){t!==this.shuffled&&(this.shuffled=t,this.start(this.current))}start(t){this.current=t,this.history=this.shuffled&&t!==void 0?[t]:[],this.cursor=this.history.length-1,this.queue=this.shuffled?this.deal().filter(i=>i!==t):[]}jump(t){t!==this.current&&(this.current=t,this.shuffled&&(this.queue.length||(this.queue=this.deal()),this.queue=this.queue.filter(i=>i!==t),this.record(t)))}setItems(t){const i=new Set(this.items.map(n=>n.id));this.items=t.map(({id:n,autoplay:x})=>({id:n,autoplay:x}));const s=new Set(this.items.map(n=>n.id));if(this.current!==void 0&&!s.has(this.current)&&(this.current=void 0),!this.shuffled)return;const r=n=>s.has(n),a=this.history.slice(0,this.cursor+1).filter(r).length;this.history=this.history.filter(r),this.cursor=this.current===void 0?this.history.length-1:a-1,this.queue=this.queue.filter(r);for(const{id:n}of this.items){if(i.has(n)||n===this.current)continue;const x=Math.floor(this.random()*(this.queue.length+1));this.queue.splice(x,0,n)}this.queue=this.autoplayFirst(this.queue)}get hasNext(){return this.repeat==="all"&&this.items.length?!0:this.shuffled?this.cursor<this.history.length-1||!!this.queue.length:this.listNext!==void 0}next(){if(!this.shuffled){const t=this.listNext??(this.repeat==="all"?this.items[0]?.id:void 0);return t!==void 0&&(this.current=t),t}if(this.cursor<this.history.length-1)return this.cursor+=1,this.current=this.history[this.cursor],this.current;if(!this.queue.length){if(this.repeat!=="all"||!this.items.length)return;this.newRound()}return this.takeQueued()}previous(){let t;if(this.shuffled)this.cursor>0&&(this.cursor-=1,t=this.history[this.cursor]);else{const i=this.indexOf(this.current);i>0?t=this.items[i-1].id:this.repeat==="all"&&(t=this.items[this.items.length-1]?.id)}return t!==void 0&&(this.current=t),t}advance(){if(this.repeat==="one")return{type:"replay"};if(this.repeat==="off")return this.advanceOnce();const t=this.current,i=this.shuffled?this.loopShuffled():this.loopList();return i===void 0?{type:"stop",over:!1}:i===t?{type:"replay"}:{type:"play",id:i}}advanceOnce(){if(!this.hasNext)return{type:"stop",over:!0};const t=this.shuffled?this.history[this.cursor+1]??this.queue[0]:this.listNext;return E(this.item(t))?{type:"play",id:this.next()}:{type:"stop",over:!1}}loopList(){const{length:t}=this.items,i=this.indexOf(this.current);for(let s=1;s<=t;s+=1){const r=this.items[(i+s)%t];if(E(r))return this.current=r.id,r.id}}loopShuffled(){for(;this.cursor<this.history.length-1;){this.cursor+=1;const t=this.history[this.cursor];if(E(this.item(t)))return this.current=t,t}if(this.items.some(E))return E(this.item(this.queue[0]))||this.newRound(),this.takeQueued()}takeQueued(){const t=this.queue.shift();if(t!==void 0)return this.current=t,this.record(t),t}record(t){this.cursor>=0&&this.cursor<this.history.length-1&&this.history.push(...this.history.splice(this.cursor,1)),this.history.push(t),this.history.splice(0,this.history.length-we),this.cursor=this.history.length-1}newRound(){const t=this.deal();if(t[0]===this.current){const i=E(this.item(t[0])),s=t.findIndex((r,a)=>a>0&&E(this.item(r))===i);s>0&&([t[0],t[s]]=[t[s],t[0]])}this.queue=t}deal(){const t=this.items.map(i=>i.id);for(let i=t.length-1;i>0;i-=1){const s=Math.floor(this.random()*(i+1));[t[i],t[s]]=[t[s],t[i]]}return this.autoplayFirst(t)}autoplayFirst(t){const i=s=>E(this.item(s));return[...t.filter(i),...t.filter(s=>!i(s))]}item(t){return this.items[this.indexOf(t)]}indexOf(t){return this.items.findIndex(i=>i.id===t)}get listNext(){return this.items[this.indexOf(this.current)+1]?.id}}const tt="data-pointer-focus",_t=e=>e.getRootNode().activeElement===e;function Pt(e){const t=e.currentTarget;_t(t)||(t.removeAttribute(tt),t.removeEventListener("blur",Pt))}function et(e){!e||!_t(e)||(e.setAttribute(tt,""),e.addEventListener("blur",Pt))}function it(e){if(!e.detail)return;const t=e.composedPath().find(i=>i instanceof HTMLButtonElement);et(t)}const z=e=>e instanceof Element&&e.hasAttribute(tt);function Et(e){e.key===" "&&e.composedPath()[0].addEventListener("keyup",t=>t.preventDefault(),{once:!0})}const At=.9,Te=.5,Z=10,Ct=5,Ot=.1,Rt=[.25,.5,.75,1,1.25,1.5,1.75,2,3],Se=200,$e=545,_e=490,Pe=725,G=8,st=2,Ee=12,Ae="-:--",Ce=1200,It=2e3,Oe=480,X=4/3,Re=3600,Ie=540,Me=590,Be=640,Ne=560,Le=540,Fe=400,Mt=.25,Bt=13,ct=12,De=490,qe=3600,Ue=.001,Ve=600,He=720,ze=5;var We=Object.defineProperty,f=(e,t,i,s)=>{for(var r=void 0,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=n(t,i,r)||r);return r&&We(t,i,r),r};function je(){const e=document.createElement("audio");return e.volume=.5,e.volume===.5}const Ke={status:"idle",wantsToPlay:!1,trackIndex:-1,sourceIndex:-1,currentTime:0,duration:0,bufferedEnd:0,volume:At,muted:!1,playbackRate:1};function Ge(e){return e instanceof HTMLButtonElement?z(e)?"pill":"button":e instanceof HTMLInputElement&&e.type==="range"?e.classList.contains("volume-range")?"volume":"seek":"pill"}const H={clock:!0},Nt=".shuffle, .repeat",Lt=v`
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
`;class d extends I{constructor(){super(...arguments),this.state=Ke,this.trackCount=0,this.canGoNext=!1,this.shuffleAvailable=!1,this.shuffle=!1,this.repeatAvailable=!1,this.repeat="off",this.backSeconds=Z,this.seekStep=Ct,this.volumeStep=Ot,this.playbackRates=Rt,this.speedAvailable=!0,this.castAvailable=!1,this.casting=!1,this.airPlay=!1,this.volumeAdjustable=je(),this.volumeOpen=!1,this.orderResizes=new ResizeObserver(([t])=>{this.fitOrderButtons(t.contentRect.width>=this.orderButtonsFrom)}),this.menuOpen=!1,this.scrubValue=null,this.scrubbing=!1,this.committedScrub=null,this.restoreFocus=!1,this.menuByPointer=!1,this.menuClick={handleEvent:t=>this.menuByPointer=t.detail>0,capture:!0},this.menuKey={handleEvent:()=>this.menuByPointer=!1,capture:!0},this.keyListener={handleEvent:t=>this.handleKeyDown(t),capture:!0},this.outsidePress=t=>{const i=t.composedPath(),s=this.shadowRoot?.querySelector("ia-av-player-menu");s&&i.includes(s)||this.menuButtons.some(r=>i.includes(r))||(this.dismissedBy=t,this.menuOpen=!1)}}send(t){this.dispatchEvent(new CustomEvent("avaction",{detail:t}))}get menuClass(){return""}get settingsIcon(){return zt}get playGlyph(){const{wantsToPlay:t,status:i}=this.state;return i==="loading"?h`<span class="spinner" aria-hidden="true">
          <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
        </span>`:m(t?Tt:Wt)}get playTemplate(){const{wantsToPlay:t}=this.state;return h`<button
      type="button"
      class=${k({play:!0,pausable:t})}
      aria-label=${t?o("Pause"):o("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get backTemplate(){const t=this.backSeconds;return h`<button
      type="button"
      class="back"
      aria-label=${o(_`Back ${t} seconds`)}
      @click=${()=>this.send({type:"seekBy",value:-t})}
    >
      ${t===Z?m(jt):h`${m(Kt)}<span class="seconds">${t}</span>`}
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
        aria-label=${s?o("Unmute"):o("Mute")}
        @click=${()=>this.send({type:"toggleMute"})}
      >
        ${m(s?Gt:Yt)}
      </button>
      ${this.volumeAdjustable?h`<div class="slider">
            <input
              type="range"
              class="volume-range"
              min="0"
              max="1"
              step="0.01"
              aria-label=${o("Volume")}
              aria-valuetext=${o(_`${Math.round(r*100)} percent`)}
              .value=${String(r)}
              @input=${this.handleVolumeInput}
            />
          </div>`:p}
    </div>`}get trackButtonsTemplate(){return h`<button
        type="button"
        class="previous"
        aria-label=${o("Previous track")}
        @click=${()=>this.send({type:"previous"})}
      >
        ${m(Qt)}
      </button>
      <button
        type="button"
        class="next"
        aria-label=${o("Next track")}
        aria-disabled=${this.canGoNext?"false":"true"}
        @click=${this.handleNext}
      >
        ${m(Xt)}
      </button>`}fitOrderButtons(t){if(t===this.orderButtonsFit)return;const i=this.shuffleAvailable||this.repeatAvailable,s=this.shadowRoot?.querySelector("ia-av-player-menu");this.menuOpen&&i&&this.orderButtonsFit!==void 0&&(s&&this.shadowRoot?.activeElement===s?this.closeMenu():this.menuOpen=!1),this.orderButtonsFit=t}get shuffleTemplate(){return!this.shuffleAvailable||!this.orderButtonsFit?p:h`<button
      type="button"
      class="shuffle"
      aria-label=${o("Shuffle")}
      aria-pressed=${this.shuffle?"true":"false"}
      @click=${()=>this.send({type:"setShuffle",value:this.shuffle?0:1})}
    >
      ${m(ot)}
    </button>`}get repeatTemplate(){if(!this.repeatAvailable||!this.orderButtonsFit)return p;const t={off:o("Repeat"),all:o("Repeat all"),one:o("Repeat one")};return h`<button
      type="button"
      class="repeat"
      aria-label=${t[this.repeat]}
      aria-pressed=${this.repeat==="off"?"false":"true"}
      @click=${this.cycleRepeat}
    >
      ${m(this.repeat==="one"?Jt:lt)}
    </button>`}get repeatModes(){return this.trackCount>1?B:B.filter(t=>t!=="all")}cycleRepeat(){const t=this.repeatModes,i=t[(t.indexOf(this.repeat)+1)%t.length];this.send({type:"setRepeat",value:B.indexOf(i)})}handleNext(){this.canGoNext&&this.send({type:"next"})}get shownTime(){return this.scrubValue??this.state.currentTime}get timeTemplate(){return h`<div class="time">
      <span class="elapsed">${q(this.shownTime,H)}</span>
      <span class="total">/ ${q(this.state.duration,H)}</span>
    </div>`}get scrubberTemplate(){const{duration:t,bufferedEnd:i}=this.state,s=this.shownTime,r=o(_`${q(s,H)} of ${q(t,H)}`);return h`<ia-scrubber-bar
      .min=${0}
      .max=${t||1}
      .step=${.1}
      .value=${s}
      .buffered=${i}
      .valueText=${r}
      @valuechange=${this.handleScrub}
      @userInteractionStarted=${this.handleScrubStart}
      @userInteractionEnded=${this.handleScrubEnd}
    ></ia-scrubber-bar>`}get castTemplate(){if(!this.castAvailable)return p;const t=this.castDevice;return h`<button
      type="button"
      class="cast"
      aria-label=${this.casting&&t?o(_`Stop playing on ${t}`):o("Play on another device")}
      aria-pressed=${this.casting?"true":"false"}
      @click=${()=>this.send({type:"toggleCast"})}
    >
      ${m(this.airPlay?Zt:te)}
    </button>`}get settingsTemplate(){return this.menuSections.length?h`<button
      type="button"
      class="settings"
      aria-label=${o("Playback settings")}
      aria-haspopup="menu"
      aria-expanded=${this.menuOpen?"true":"false"}
      @click=${this.toggleMenu}
    >
      ${m(this.settingsIcon)}
    </button>`:p}get menuButtons(){return this.settingsButton?[this.settingsButton]:[]}get menuSections(){const t=this.speedAvailable?[this.speedSection]:[];return this.orderButtonsFit===!1?[...t,...this.orderSections]:t}get speedSection(){return{id:"speed",label:o("Playback speed"),icon:ee,options:this.playbackRates.map(t=>({value:t,label:`${t}x`})),selected:this.state.playbackRate}}get orderSections(){const t=[];if(this.shuffleAvailable&&t.push({id:"shuffle",label:o("Shuffle"),icon:ot,options:[{value:0,label:o("Off")},{value:1,label:o("On")}],selected:this.shuffle?1:0}),this.repeatAvailable){const i={off:o("Off"),all:o("All"),one:o("One")};t.push({id:"repeat",label:o("Repeat"),icon:lt,options:this.repeatModes.map(s=>({value:B.indexOf(s),label:i[s]})),selected:B.indexOf(this.repeat)})}return t}optionAction(t){const s={speed:"setRate",shuffle:"setShuffle",repeat:"setRepeat"}[t.section];return s&&{type:s,value:t.value}}get menuTemplate(){return h`<ia-av-player-menu
      part="menu"
      class=${this.menuClass}
      .sections=${this.menuSections}
      .openSection=${this.menuSection}
      @optionselect=${t=>{const i=this.optionAction(t.detail);i&&this.send(i),this.closeMenu()}}
      @menuclose=${this.closeMenu}
      @click=${this.menuClick}
      @keydown=${this.menuKey}
      @focusout=${this.handleMenuBlur}
    ></ia-av-player-menu>`}dismiss(){this.menuOpen=!1,this.volumeOpen=!1,clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1}toggleMenu(){this.menuOpen?this.closeMenu():this.openMenu(this.settingsButton)}openMenu(t,i){this.menuByPointer=!1,this.menuOpener=t,this.menuSection=i,this.menuOpen=!0}closeMenu(){this.menuOpen=!1;const t=this.menuOpener,i=t?.isConnected?t:this.settingsButton;i?.focus(),this.menuByPointer&&et(i)}handleMenuBlur(t){const i=t.relatedTarget;!i||i===this.keyRoot||this.menuButtons.includes(i)||t.currentTarget.shadowRoot?.contains(i)||(this.menuOpen=!1)}handlePointerEnter(t){t.pointerType==="mouse"&&this.volumeAdjustable&&(this.volumeOpen=!0)}closeVolume(){this.volumeOpen=!1}handleVolumeFocus(t){const i=t.target;this.volumeAdjustable&&i.matches(":focus-visible")&&(this.volumeOpen=!0)}handleVolumeBlur(t){t.currentTarget.contains(t.relatedTarget)||this.closeVolume()}handleVolumeInput(t){const i=Number(t.target.value);this.send({type:"setVolume",value:i})}handleScrubStart(){this.scrubbing=!0,this.committedScrub=null}handleScrub(t){const{value:i}=t.detail;!this.state.duration||i===this.committedScrub||(this.scrubValue=i,clearTimeout(this.scrubTimer),this.scrubbing||(this.scrubTimer=setTimeout(()=>this.commitScrub(),Se)))}handleScrubEnd(){this.scrubbing=!1,this.commitScrub()}commitScrub(){clearTimeout(this.scrubTimer);const t=this.scrubValue;t!==null&&(this.committedScrub=t,this.send({type:this.scrubAction,value:t}),this.scrubValue=null)}handleKeyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return;if(t.key==="Escape"&&this.menuOpen){t.preventDefault(),t.stopPropagation(),this.closeMenu();return}const i=this.keyAction(t.key,Ge(t.composedPath()[0]));i&&(t.preventDefault(),t.stopPropagation(),z(t.composedPath()[0])&&Et(t),this.send(i))}keyAction(t,i){return $t(t,i,{seek:this.seekStep,volume:this.volumeStep})}willUpdate(t){t.has("casting")&&(this.menuOpen=!1);const i=this.shadowRoot?.activeElement;if(this.focusedOrderButton=i?.matches(Nt)?i:null,t.has("state")){const s=t.get("state");s&&s.trackIndex!==this.state.trackIndex&&(clearTimeout(this.scrubTimer),this.scrubValue=null,this.scrubbing=!1);const r=s?.status==="error";s&&r!==(this.state.status==="error")&&(this.restoreFocus=!!this.shadowRoot?.activeElement)}}updated(t){t.has("menuOpen")&&this.watchOutsidePresses(this.menuOpen),this.restoreFocus&&(this.restoreFocus=!1,(this.retryButton??this.playButton)?.focus());const i=this.focusedOrderButton;i&&!i.isConnected&&(this.settingsButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.orderResizes.observe(this)}watchOutsidePresses(t){document[t?"addEventListener":"removeEventListener"]("pointerdown",this.outsidePress,!0)}disconnectedCallback(){super.disconnectedCallback(),this.orderResizes.disconnect(),clearTimeout(this.scrubTimer),this.watchOutsidePresses(!1),this.menuOpen=!1,this.volumeOpen=!1}}f([l({attribute:!1})],d.prototype,"state");f([l({type:Number})],d.prototype,"trackCount");f([l({type:Boolean})],d.prototype,"canGoNext");f([l({type:Boolean})],d.prototype,"shuffleAvailable");f([l({type:Boolean})],d.prototype,"shuffle");f([l({type:Boolean})],d.prototype,"repeatAvailable");f([l({type:String})],d.prototype,"repeat");f([l({type:Number})],d.prototype,"backSeconds");f([l({type:Number})],d.prototype,"seekStep");f([l({type:Number})],d.prototype,"volumeStep");f([l({attribute:!1})],d.prototype,"playbackRates");f([l({type:Boolean})],d.prototype,"speedAvailable");f([l({type:Boolean})],d.prototype,"castAvailable");f([l({type:Boolean})],d.prototype,"casting");f([l({type:String})],d.prototype,"castDevice");f([l({type:Boolean})],d.prototype,"airPlay");f([l({type:Boolean})],d.prototype,"volumeAdjustable");f([b()],d.prototype,"volumeOpen");f([b()],d.prototype,"orderButtonsFit");f([b()],d.prototype,"menuOpen");f([b()],d.prototype,"menuSection");f([b()],d.prototype,"scrubValue");f([T(".settings")],d.prototype,"settingsButton");f([T(".play")],d.prototype,"playButton");f([T(".retry")],d.prototype,"retryButton");var Ye=Object.defineProperty,Qe=Object.getOwnPropertyDescriptor,Q=(e,t,i,s)=>{for(var r=s>1?void 0:s?Qe(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&Ye(t,i,r),r};const Xe=v`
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
`,Je=v`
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
`,Ze=v`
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

  @container (max-width: ${w($e-.02)}px) {
    .total {
      display: none;
    }

    .time {
      min-width: 0;
    }
  }

  @container (max-width: ${w(_e-.02)}px) {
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
`;let W=class extends d{constructor(){super(...arguments),this.scrubAction="scrubTo",this.orderButtonsFrom=Ve}get keyRoot(){return this.pill}get menuClass(){const e=this.trackCount<=1?"single":"";return this.castAvailable?`${e} with-cast`:e}render(){const e=this.state.status==="error";return h`
      <div
        class=${k({pill:!0,failed:e})}
        part="pill"
        tabindex="-1"
        @keydown=${this.keyListener}
        @click=${it}
      >
        ${e?this.errorTemplate:[this.transportTemplate,this.waveTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:p}
    `}get errorTemplate(){return h`<div class="error">
      <span>${o("This track can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${o("Try again")}
      </button>
      ${this.casting?this.castTemplate:p}
    </div>`}get transportTemplate(){const e=this.trackCount>1;return h`<div
      class=${k({transport:!0,"volume-open":this.volumeOpen})}
    >
      ${this.playTemplate} ${this.backTemplate} ${this.volumeTemplate}
      <div class="after-volume">
        ${e?this.trackButtonsTemplate:p} ${this.castTemplate}
        ${this.settingsTemplate} ${this.shuffleTemplate} ${this.repeatTemplate}
      </div>
      ${this.timeTemplate}
    </div>`}get waveTemplate(){const{duration:e}=this.state,t=this.shownTime,i=this.waveformUrl;return h`<div class="wave">
      ${i&&i!==this.failedWaveformUrl?h`<ia-waveform-progress
            aria-hidden="true"
            .waveformUrl=${i}
            .percentComplete=${e?t/e*100:0}
            @waveformerror=${()=>this.failedWaveformUrl=i}
          ></ia-waveform-progress>`:p}
      ${this.scrubberTemplate}
    </div>`}static get styles(){return[U,Xe,Lt,Je,Ze]}};Q([l({type:String})],W.prototype,"waveformUrl",2);Q([b()],W.prototype,"failedWaveformUrl",2);Q([T(".pill")],W.prototype,"pill",2);W=Q([P("ia-av-player-audio-controls"),M()],W);var ti=Object.defineProperty,ei=Object.getOwnPropertyDescriptor,F=(e,t,i,s)=>{for(var r=s>1?void 0:s?ei(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&ti(t,i,r),r};const ut=229,ii=["pill","surface"];function si(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e instanceof HTMLElement&&e!==document.body?e:null}let O=class extends I{constructor(){super(...arguments),this.urlFor=()=>location.href,this.mediaType="audio",this.pictureInPictureAvailable=!1,this.open=!1,this.returnTo=null,this.scrollRoots=[],this.opening=0,this.outsidePress=e=>{e.composedPath().includes(this)||(this.dismissedBy=e,this.close(!1))},this.scrolled=()=>this.close()}handleContextMenu(e){const t=e.composedPath();if(!t.some(n=>n instanceof HTMLElement&&ii.some(x=>n.classList.contains(x)))||e.shiftKey&&e.button===2)return;e.preventDefault();const s=t[0],r=!e.clientX&&!e.clientY||s.matches("button:focus-visible"),a=s.getBoundingClientRect();this.openAt(r?a.left:e.clientX,r?a.bottom:e.clientY)}openAt(e,t){this.open||(this.returnTo=si()),this.reset(),this.open=!0;const s=(this.parentElement??this.getRootNode().host).getBoundingClientRect(),r=Math.min(e-s.left,s.width-ut);this.style.setProperty("left",`${Math.max(r,0)}px`),this.style.setProperty("top",`${t-s.top}px`),document.addEventListener("pointerdown",this.outsidePress,!0),this.watchScrolls(),this.updateComplete.then(()=>{if(this.mediaType==="video"){const a=s.height-this.offsetHeight,n=Math.min(t-s.top,a);this.style.setProperty("top",`${Math.max(n,0)}px`)}this.focusItem(0)})}close(e=!0){if(!this.open)return;const t=!!this.shadowRoot?.activeElement;this.reset(),this.open=!1,document.removeEventListener("pointerdown",this.outsidePress,!0),this.unwatchScrolls(),e&&t&&this.returnTo?.focus({preventScroll:!0})}watchScrolls(){this.unwatchScrolls();const e=this.getRootNode(),t=[...e.querySelectorAll("*")].flatMap(s=>s.shadowRoot??[]);let i=e;for(;i instanceof ShadowRoot;)t.push(i),i=i.host.getRootNode();this.scrollRoots=[...t,document],this.scrollRoots.forEach(s=>s.addEventListener("scroll",this.scrolled,!0))}unwatchScrolls(){this.scrollRoots.forEach(e=>e.removeEventListener("scroll",this.scrolled,!0)),this.scrollRoots=[]}reset(){this.opening+=1,this.result=void 0,clearTimeout(this.closeTimer)}disconnectedCallback(){super.disconnectedCallback(),this.close(!1)}render(){return this.open?h`<div
      role="menu"
      aria-label=${o("Player menu")}
      @keydown=${this.handleKeyDown}
      @contextmenu=${e=>e.preventDefault()}
    >
      ${this.copyItemsTemplate}
      ${this.itemTemplate("shortcuts",o("Keyboard shortcuts"),()=>this.requestShortcuts())}
      ${this.pictureInPictureAvailable?this.itemTemplate("pip",o("Picture in picture"),()=>this.requestPictureInPicture()):p}
    </div>`:p}get copyItemsTemplate(){const e=this.mediaType==="video";return[this.itemTemplate("copy",e?o("Copy video link"):o("Copy audio link"),()=>this.copy("copy",!1)),this.itemTemplate("copyAtTime",e?o("Copy video link at current time"):o("Copy audio link at current time"),()=>this.copy("copyAtTime",!0))]}requestPictureInPicture(){this.dispatchEvent(new CustomEvent("pictureinpicturerequest")),this.close()}itemTemplate(e,t,i){let s=t;return this.result?.item===e&&(s=this.result.copied?o("Link copied"):o("Couldn't copy the link.")),h`<button
      type="button"
      role="menuitem"
      tabindex="-1"
      @click=${i}
    >
      ${s}
    </button>`}async copy(e,t){const i=this.urlFor(t),{opening:s}=this;let r=!0;try{await navigator.clipboard.writeText(i)}catch{r=!1}this.dispatchEvent(r?new CustomEvent("linkcopied",{detail:{url:i,atCurrentTime:t}}):new CustomEvent("copyfailed")),s===this.opening&&(this.result={item:e,copied:r},clearTimeout(this.closeTimer),r&&(this.closeTimer=setTimeout(()=>this.close(),Ce)))}requestShortcuts(){const{returnTo:e}=this;this.close(!1),this.dispatchEvent(new CustomEvent("shortcutsrequest",{detail:{returnTo:e}}))}focusItem(e){const{items:t}=this;t[(e+t.length)%t.length]?.focus({preventScroll:!0})}handleKeyDown(e){if(e.key==="Tab"){this.close();return}const t=[...this.items].indexOf(this.shadowRoot?.activeElement),s={Escape:()=>this.close(),ArrowUp:()=>this.focusItem(t-1),ArrowDown:()=>this.focusItem(t+1),Home:()=>this.focusItem(0),End:()=>this.focusItem(-1)}[e.key];s&&(e.preventDefault(),e.stopPropagation(),s())}static get styles(){return v`
      :host {
        position: absolute;
        z-index: 2;
        max-width: 100%;
      }

      [role='menu'] {
        width: ${w(ut)}px;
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
    `}};F([l({attribute:!1})],O.prototype,"urlFor",2);F([l({type:String,attribute:"media-type"})],O.prototype,"mediaType",2);F([l({type:Boolean})],O.prototype,"pictureInPictureAvailable",2);F([b()],O.prototype,"open",2);F([b()],O.prototype,"result",2);F([St("button")],O.prototype,"items",2);O=F([P("ia-av-player-context-menu"),M()],O);var ri=Object.defineProperty,ai=Object.getOwnPropertyDescriptor,V=(e,t,i,s)=>{for(var r=s>1?void 0:s?ai(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&ri(t,i,r),r};const ni={clock:!0},j=G*st,oi=v`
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
`,li=v`
  .arrow,
  .pages {
    display: none;
  }

  @container (min-width: ${w(Pe)}px) {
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
      grid-template-rows: repeat(${w(G)}, 40px);
      grid-auto-flow: column;
      grid-auto-columns: ${w(100/st)}%;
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
`;let N=class extends I{constructor(){super(...arguments),this.tracks=[],this.currentIndex=-1,this.unknownLength="",this.page=0,this.target=null,this.focusedArrow=null,this.width=0,this.resizeFrame=0}get paged(){return this.tracks.length>G}get pages(){return Math.max(1,Math.ceil(this.tracks.length/j))}get columns(){return Math.ceil(this.tracks.length/G)}render(){const e=this.pages>1&&this.columns%st!==0;return h`
      <div class="list">
        ${this.pages>1?this.arrowsTemplate:p}
        <ol
          class=${k({paged:this.paged,"short-end":e})}
          @scroll=${this.syncPage}
          @wheel=${this.dropTarget}
          @keydown=${this.dropTarget}
          @pointerdown=${this.dropTarget}
        >
          ${Ht(this.tracks,t=>t.id,(t,i)=>this.rowTemplate(t,i))}
        </ol>
      </div>
      ${this.pages>1?this.pagesTemplate:p}
    `}rowTemplate(e,t){const i=t===this.currentIndex;return h`
      <li class=${k({"page-start":t%j===0})}>
        <button
          type="button"
          class=${k({"with-artist":!!e.artist})}
          aria-current=${i?"true":p}
          @click=${s=>{it(s),this.select(t)}}
          @focus=${()=>this.showPageOf(t)}
          @keydown=${this.handleRowKey}
        >
          <span class="number">${t+1}</span>
          <span class="title" title=${this.paged?e.title:p}>
            <span class="title-text">${e.title}</span>
            ${e.artist?h`<span class="artist">${e.artist}</span>`:p}
          </span>
          <span class="length">
            ${e.duration?q(e.duration,ni):this.unknownLength}
          </span>
        </button>
      </li>
    `}get arrowsTemplate(){return h`<button
        type="button"
        class="arrow previous"
        aria-label=${o("Previous page of tracks")}
        ?hidden=${this.page===0}
        @click=${()=>this.press(this.headedFor-1,"arrow")}
      >
        ${m(ie)}
      </button>
      <button
        type="button"
        class="arrow next"
        aria-label=${o("Next page of tracks")}
        ?hidden=${this.page>=this.pages-1}
        @click=${()=>this.press(this.headedFor+1,"arrow")}
      >
        ${m(se)}
      </button>`}get pagesTemplate(){const{pages:e}=this;return e>Ee?h`<div class="pages">${this.page+1} / ${e}</div>`:h`<div class="pages">
      ${Array.from({length:e},(t,i)=>{const s=i+1;return h`<button
          type="button"
          class="dot"
          aria-label=${o(_`Page ${s} of ${e}`)}
          aria-current=${i===this.page?"true":p}
          @click=${()=>this.press(i,"dot")}
        >
          <span></span>
        </button>`})}
    </div>`}focusFirstRow(){const e=this.list,t=e?.querySelector("button");!e||!t||(e.scrollTop=0,t.focus({preventScroll:!0}))}select(e){this.dispatchEvent(new CustomEvent("trackselect",{detail:{index:e}}))}press(e,t){e===this.headedFor||e<0||e>=this.pages||(this.scrollToPage(e,this.motion),this.dispatchEvent(new CustomEvent("pagechange",{detail:{page:e+1,pages:this.pages,control:t}})))}get motion(){return matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}showPageOf(e){this.isSideways&&this.scrollToPage(Math.floor(e/j),"auto")}scrollToPage(e,t){const i=this.list;if(!i)return;const s=e*i.clientWidth;this.target=Math.abs(i.scrollLeft-s)<1?null:e,i.scrollTo({left:s,behavior:t})}get headedFor(){return this.target??this.page}dropTarget(){this.target=null}syncPage(){const e=this.list;e?.clientWidth&&(this.sideways&&e.clientWidth!==this.width||(this.page=Math.min(Math.round(e.scrollLeft/e.clientWidth),this.pages-1),this.page===this.target&&(this.target=null)))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watchSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.resizeFrame)}firstUpdated(){this.watchSize()}watchSize(){const e=this.list;e&&(this.sideways=void 0,this.resizeObserver??=new ResizeObserver(()=>{cancelAnimationFrame(this.resizeFrame),this.resizeFrame=requestAnimationFrame(()=>this.handleResize())}),this.resizeObserver.observe(e))}handleResize(){const e=this.list?.clientWidth;if(!e){this.sideways=void 0;return}const t=this.isSideways,i=t!==this.sideways,s=e!==this.width;if(this.sideways=t,this.width=e,i)this.revealCurrent("auto");else if(t&&s)this.scrollToPage(this.headedFor,"auto");else return;this.syncPage()}get isSideways(){return!!this.list&&getComputedStyle(this.list).gridAutoFlow==="column"}willUpdate(e){e.has("tracks")&&(this.page=Math.min(this.page,this.pages-1),this.target=null);const t=this.shadowRoot?.activeElement;this.focusedArrow=t?.matches(".arrow")?t:null}handleRowKey(e){if(e.ctrlKey||e.metaKey||e.altKey||e.key!==" "&&e.key!=="Enter"||!z(e.currentTarget??void 0))return;const t=new CustomEvent("playtoggle",{cancelable:!0});this.dispatchEvent(t)||(e.preventDefault(),e.stopPropagation(),Et(e))}updated(e){this.focusedArrow?.matches("[hidden]")&&this.shadowRoot?.querySelector(".arrow:not([hidden])")?.focus({preventScroll:!0}),e.has("tracks")&&this.list?.style.setProperty("--last-column--",String(this.columns+1)),this.hasNewTracks(e)?this.revealCurrent("auto"):e.has("currentIndex")&&this.revealCurrent(this.motion),e.has("tracks")&&this.syncPage()}hasNewTracks(e){const t=e.get("tracks");return t?.length?t.length!==this.tracks.length||t.some((i,s)=>i.id!==this.tracks[s].id):!1}revealCurrent(e){const t=this.list,i=t?.querySelector("[aria-current]");if(!t||!i)return;if(this.isSideways){this.scrollToPage(Math.floor(this.currentIndex/j),t.classList.contains("paged")?e:"auto");return}const s=t.getBoundingClientRect(),r=i.getBoundingClientRect();r.top<s.top?t.scrollTop-=s.top-r.top:r.bottom>s.bottom&&(t.scrollTop+=r.bottom-s.bottom)}static get styles(){return[U,oi,li]}};V([l({attribute:!1})],N.prototype,"tracks",2);V([l({type:Number})],N.prototype,"currentIndex",2);V([l({type:String})],N.prototype,"unknownLength",2);V([b()],N.prototype,"page",2);V([T("ol")],N.prototype,"list",2);N=V([P("ia-av-player-playlist"),M()],N);var hi=Object.defineProperty,ci=Object.getOwnPropertyDescriptor,rt=(e,t,i,s)=>{for(var r=s>1?void 0:s?ci(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&hi(t,i,r),r};let Y=class extends I{constructor(){super(...arguments),this.mediaType="audio",this.returnTo=null}open(e=null){this.dialog.open||(this.returnTo=e,this.dialog.showModal())}close(){this.dialog?.close()}disconnectedCallback(){super.disconnectedCallback(),this.returnTo=null,this.close()}render(){return h`<dialog
      aria-labelledby="title"
      @click=${this.handleClick}
      @close=${()=>this.returnTo?.focus({preventScroll:!0})}
    >
      <div class="content">
        <button
          type="button"
          class="close"
          aria-label=${o("Close")}
          @click=${this.close}
        >
          ${m(kt)}
        </button>
        <h2 id="title">${o("Keyboard shortcuts")}</h2>
        <dl>
          ${ye.filter(({videoOnly:e})=>!e||this.mediaType==="video").map(({key:e,label:t})=>h`<div>
                <dt>${t()}</dt>
                <dd><kbd>${e()}</kbd></dd>
              </div>`)}
        </dl>
      </div>
    </dialog>`}handleClick(e){e.target===this.dialog&&this.close()}static get styles(){return[U,v`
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
      `]}};rt([l({type:String,attribute:"media-type"})],Y.prototype,"mediaType",2);rt([T("dialog")],Y.prototype,"dialog",2);Y=rt([P("ia-av-player-shortcuts"),M()],Y);const pt=String.raw`((?:\d+:)?\d{1,2}:\d{2}[.,]\d{1,3})`,ui=new RegExp(String.raw`^\s*${pt}\s*-->\s*${pt}(?:\s.*)?$`),pi=/^(WEBVTT|NOTE|STYLE|REGION)(\s|$)/,di=/<\/?[a-z\d][^>]*>/gi,Ft={amp:"&",lt:"<",gt:">",nbsp:" ",lrm:"‎",rlm:"‏"},fi=new RegExp(`&(${Object.keys(Ft).join("|")});`,"g");function dt(e){return e.replace(",",".").split(":").reduce((t,i)=>t*60+Number(i),0)}const mi=e=>e.join(`
`).replace(di,"").replace(fi,(t,i)=>Ft[i]).trim();function gi(e){const t=e.split(`
`);if(pi.test(t[0]))return null;const i=t.findIndex(x=>x.includes("-->")),s=i<0?null:ui.exec(t[i]);if(!s)return null;const r=dt(s[1]),a=dt(s[2]),n=mi(t.slice(i+1));return a>r&&n?{start:r,end:a,text:n}:null}function Dt(e){return e.replace(/^\ufeff/,"").replace(/\r\n?/g,`
`).split(/\n(?:[ \t]*\n)+/).map(t=>gi(t.replace(/^\n+/,""))).filter(t=>!!t).sort((t,i)=>t.start-i.start)}async function qt(e){const t=await fetch(e);if(!t.ok)throw new Error(`${t.status} for ${e}`);return t.text()}const vi=e=>JSON.stringify(e.map(t=>[t.url,t.label,t.lang]));function ft(e,t){const i=e.findIndex(s=>s.lang===t.lang&&s.label===t.label);return i>=0?i:e.findIndex(s=>s.lang===t.lang)}const yi=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;");class bi{constructor(t){this.captions=[],this.key="",this.shown=null,this.videoFullscreen=!1,this.pictureInPicture=!1,this.request=0,this.files=new Map,this.texts=new WeakMap,this.options=t;const{video:i}=t;for(const s of["seeked","emptied"])i.addEventListener(s,()=>this.refresh());this.followNativeDisplays(i)}followNativeDisplays(t){const i=a=>{this.videoFullscreen=a,this.updateMode()},s=a=>{this.pictureInPicture=a,this.updateMode()},r={webkitbeginfullscreen:()=>i(!0),webkitendfullscreen:()=>i(!1),enterpictureinpicture:()=>s(!0),leavepictureinpicture:()=>s(!1),webkitpresentationmodechanged:()=>s(t.webkitPresentationMode==="picture-in-picture")};for(const[a,n]of Object.entries(r))t.addEventListener(a,n)}get index(){return this.shown?this.captions.indexOf(this.shown):-1}sync(){const t=this.options.track(),i=t?.captions??[],s=i===this.captions;if(t?.id===this.trackId&&s)return;const r=vi(i),a=t?.id===this.trackId&&r===this.key,n=this.index;if(this.trackId=t?.id,this.captions=i,this.key=r,a){n>=0&&(this.shown=i[n]);return}this.apply(i[this.carried()]??null)}select(t){this.sync();const i=this.captions[t];!i&&t!==-1||(this.wanted=i??null,this.apply(i??null))}toggle(){if(this.sync(),this.shown){this.select(-1);return}const t=this.last?ft(this.captions,this.last):-1;this.select(Math.max(t,0))}carried(){return this.wanted===null?-1:this.wanted?ft(this.captions,this.wanted):this.captions.findIndex(t=>t.default)}apply(t){const i=this.shown;this.shown=t,t&&(this.last=t),i?.url!==t?.url&&(this.request+=1,this.clear(),this.options.onChange(t),t&&this.fill(t))}async fill(t){const{request:i}=this;let s=[];try{s=await this.read(t.url)}catch{}if(i===this.request){if(!s.length){this.files.delete(t.url),this.shown=null,this.options.onChange(null),this.options.onFail();return}this.addCues(s)}}read(t){let i=this.files.get(t);return i||(i=this.options.load(t).then(Dt),this.files.set(t,i),i.catch(()=>this.files.delete(t))),i}addCues(t){const i=this.ensureTrack();for(const{start:s,end:r,text:a}of t){const n=new VTTCue(s,r,yi(a));this.texts.set(n,a),i.addCue(n)}}ensureTrack(){return this.textTrack||(this.textTrack=this.options.video.addTextTrack("subtitles"),this.textTrack.addEventListener("cuechange",()=>this.refresh()),this.updateMode()),this.textTrack}updateMode(){if(!this.textTrack)return;const t=this.videoFullscreen||this.pictureInPicture;this.textTrack.mode=t?"showing":"hidden"}clear(){const t=this.textTrack?.cues;for(;t?.length;)this.textTrack.removeCue(t[0]);this.options.onText("")}refresh(){const t=Array.from(this.textTrack?.activeCues??[]);this.options.onText(t.map(i=>this.texts.get(i)??"").join(`
`))}}var xi=Object.defineProperty,wi=Object.getOwnPropertyDescriptor,$=(e,t,i,s)=>{for(var r=s>1?void 0:s?wi(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&xi(t,i,r),r};function ki(e){const t=Dt(e);if(!t.length)throw new Error("No cues in the transcript");return new de(t.map((i,s)=>new fe(s,i.start,i.end-Ue,i.text,!1)))}let S=class extends I{constructor(){super(...arguments),this.label="",this.open=!1,this.currentTime=0,this.duration=0,this.load=qt,this.files=new Map,this.refocus=!1}async show(e){let t=this.files.get(e);t||(t=this.load(e).then(ki),this.files.set(e,t),t.catch(()=>this.files.delete(e)));let i=null;try{i=await t}catch{}e!==this.url||!this.open||this.result?.url===e||(this.result={url:e,transcript:i},i||this.dispatchEvent(new CustomEvent("transcripterror")))}willUpdate(e){if(!(!e.has("url")&&!e.has("open"))&&((e.has("url")||!this.result?.transcript)&&(this.result=void 0),e.has("url"))){const t=this.shadowRoot?.activeElement;this.refocus=!!t&&!!this.panel?.contains(t)}}updated(e){this.refocus&&(this.refocus=!1,this.toggle?.focus()),(e.has("url")||e.has("open"))&&this.open&&this.url&&!this.result&&this.show(this.url)}render(){return this.url?h`
      <div class="row">
        <button
          type="button"
          class="toggle"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="panel"
          @click=${()=>this.setOpen(!this.open)}
        >
          ${m(re)}
          <span>${this.label}</span>
          <span class=${k({caret:!0,closed:!this.open})}>
            ${m(pe)}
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
        ${this.open?this.bodyTemplate:p}
      </div>
    `:p}get bodyTemplate(){const{result:e}=this;if(!e||e.url!==this.url)return h`<div class="note" aria-hidden="true">
        <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
      </div>`;if(!e.transcript)return h`<div class="note">
        ${o("The transcript couldn't be loaded.")}
      </div>`;const t=Math.max(this.duration,this.currentTime);return ue(e.url,h`<ia-transcript-view
        class=${k({hours:t>=qe})}
        .config=${e.transcript}
        .currentTime=${this.currentTime}
        .keyboardNavigation=${!0}
        @transcriptEntrySelected=${this.handlePick}
      ></ia-transcript-view>`)}setOpen(e){this.open=e,this.dispatchEvent(new CustomEvent("transcripttoggle",{detail:{open:e}}))}handleKeyDown(e){e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.toggle?.focus(),this.setOpen(!1))}handlePick(e){const t=e.currentTarget;this.dispatchEvent(new CustomEvent("transcriptpick",{detail:{seconds:e.detail.entry.start}})),queueMicrotask(()=>t.autoScroll=!0)}static get styles(){return[U,v`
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

        @container (min-width: ${w(De)}px) {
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
      `]}};$([l({type:String})],S.prototype,"url",2);$([l({type:String})],S.prototype,"label",2);$([l({type:Boolean})],S.prototype,"open",2);$([l({type:Number})],S.prototype,"currentTime",2);$([l({type:Number})],S.prototype,"duration",2);$([l({attribute:!1})],S.prototype,"load",2);$([b()],S.prototype,"result",2);$([T(".toggle")],S.prototype,"toggle",2);$([T(".panel")],S.prototype,"panel",2);S=$([P("ia-av-player-transcript"),M()],S);var Ti=Object.defineProperty,Si=Object.getOwnPropertyDescriptor,D=(e,t,i,s)=>{for(var r=s>1?void 0:s?Si(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&Ti(t,i,r),r};function $i(e,t,i,s=Bt){const r=(e-t.left-s/2)/(t.width-s);return{x:e-i.left,stageWidth:i.width,fraction:Math.min(Math.max(r,0),1)}}class _i{constructor(t,i){this.pointer=null,this.move=s=>{this.dragging||s.pointerType!=="mouse"||!this.hovers()||this.follow(s,s.currentTarget)},this.leave=()=>{this.dragging||this.set(null)},this.down=s=>{if(s.button!==0)return;const r=s.currentTarget;this.release(),this.dragging=new AbortController;const{signal:a}=this.dragging;window.addEventListener("pointermove",n=>this.follow(n,r),{signal:a});for(const n of["pointerup","pointercancel"])window.addEventListener(n,x=>this.drop(x,r),{signal:a});this.follow(s,r)},this.host=t,this.hovers=i,t.addController(this)}reset(){this.release(),this.pointer=null}hostDisconnected(){this.reset()}drop(t,i){this.release(),t.pointerType==="mouse"&&this.hovers()&&t.composedPath().includes(i)||this.set(null)}release(){this.dragging?.abort(),this.dragging=void 0}follow(t,i){this.set($i(t.clientX,i.getBoundingClientRect(),this.host.getBoundingClientRect()))}set(t){!t&&!this.pointer||(this.pointer=t,this.host.requestUpdate())}}let R=class extends I{constructor(){super(...arguments),this.seconds=0,this.pointerX=0,this.stageWidth=0,this.compact=!1}render(){const{url:e}=this;return h`${e&&e!==this.failedUrl?h`<img src=${e} alt="" @error=${()=>this.failedUrl=e} />`:p}
      <div class="label">${q(this.seconds,H)}</div>
      <div class="caret"></div>`}updated(){const e=this.offsetWidth,t=Math.max(Math.min(this.pointerX-e/2,this.stageWidth-ct-e),ct);this.style.setProperty("left",`${t}px`),this.style.setProperty("--caret-x--",`${this.pointerX-t}px`)}static get styles(){return v`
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
    `}};D([l({type:Number})],R.prototype,"seconds",2);D([l({type:String})],R.prototype,"url",2);D([l({type:Number})],R.prototype,"pointerX",2);D([l({type:Number})],R.prototype,"stageWidth",2);D([l({type:Boolean,reflect:!0})],R.prototype,"compact",2);D([b()],R.prototype,"failedUrl",2);R=D([P("ia-av-player-preview")],R);const Pi=/^(\d{6})\.jpg$/;function bs(e,t,i,s=ze){const r=`${e}.thumbs/${i}_`;return t.flatMap(a=>{if(!a.startsWith(r))return[];const n=Pi.exec(a.slice(r.length));return n?[{name:a,seconds:Number(n[1])}]:[]}).sort((a,n)=>a.seconds-n.seconds).map(({name:a,seconds:n},x)=>({start:x===0?0:Math.max(n-s,0),url:me(e,a)}))}function Ei(e,t){let i;for(const s of e){if(s.start>t)break;i=s}return i}var Ai=Object.defineProperty,Ci=Object.getOwnPropertyDescriptor,y=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ci(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&Ai(t,i,r),r};const Oi="button, input, .bar, .endscreen",Ut=e=>e.composedPath().some(t=>t instanceof Element&&t.matches(".endscreen")),Ri=v`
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
`,Ii=v`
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
    --ia-theme-scrubber-thumb-diameter: ${w(Bt)}px;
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
`,Mi=v`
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
`,Bi=v`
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
`,Ni=v`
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

  @container (max-width: ${w(Ie-.02)}px) {
    .surface:not(.compact) .buttons button {
      width: 40px;
    }

    .surface.has-end-screen:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${w(Me-.02)}px) {
    .surface.has-end-screen:not(.compact) .buttons button {
      width: 40px;
    }
  }

  /*
    With the cast button, the full bar has to give up room sooner. These come
    after the rules above, to win over them.
  */
  @container (max-width: ${w(Be-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 40px;
    }
  }

  @container (max-width: ${w(Ne-.02)}px) {
    .surface.has-cast:not(.compact) .total {
      display: none;
    }
  }

  @container (max-width: ${w(Le-.02)}px) {
    .surface.has-cast:not(.compact) .buttons button {
      width: 36px;
    }
  }

  @container (max-width: ${w(Fe-.02)}px) {
    .surface.has-cast.compact .total {
      display: none;
    }
  }
`,Li=v`
  .endscreen {
    position: absolute;
    inset: 0 0 44px 0;
    box-sizing: border-box;
    padding-bottom: 17px;
    overflow: auto;
    background: rgba(0, 0, 0, 0.7);
    color: var(--av-player-icon-active-color--, #fff);
  }
`,Fi=v`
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
`;let g=class extends d{constructor(){super(...arguments),this.fullscreenAvailable=!1,this.fullscreen=!1,this.pictureInPictureAvailable=!1,this.pictureInPicture=!1,this.captions=[],this.captionIndex=-1,this.captionText="",this.qualities=[],this.quality=-1,this.thumbnails=[],this.controlsHideDelay=It,this.pressDismissed=()=>!1,this.hasEndScreen=!1,this.endScreenShown=!1,this.endScreenOpened=!1,this.endScreenLabel="",this.compact=!1,this.dismissed=!1,this.barFocused=!1,this.scrubAction="seekTo",this.orderButtonsFrom=He,this.seekHover=new _i(this,()=>!this.compact),this.pointerOnBar=!1,this.press={type:"",onlyCloses:!1,barShown:!0},this.pointerFocused=null,this.resizes=new ResizeObserver(([e])=>{this.compact=e.contentRect.width<Oe})}get keyRoot(){return this.shadowRoot?.querySelector(".surface")}get settingsIcon(){return ae}get playGlyph(){return this.state.status==="loading"&&!this.compact?m(Tt):super.playGlyph}get menuButtons(){const e=this.shadowRoot?.querySelector(".cc"),t=super.menuButtons;return e?[...t,e]:t}get menuSections(){const e=super.menuSections;return this.qualities.length>1&&e.unshift(this.qualitySection),this.captions.length&&e.push(this.captionSection),e}get qualitySection(){return{id:"quality",label:o("Quality"),icon:ne,options:this.qualities.map(({index:e,source:t})=>({value:e,label:t.label??`${t.height}p`})),selected:this.quality}}get captionSection(){return{id:"captions",label:o("Captions"),icon:ht,options:[{value:-1,label:o("Off")},...this.captions.map(({label:e},t)=>({value:t,label:e}))],selected:this.captionIndex}}optionAction(e){const{section:t,value:i}=e;return t==="quality"?{type:"setQuality",value:i}:t==="captions"?{type:"setCaption",value:i}:super.optionAction(e)}keyAction(e,t){const i={seek:this.seekStep,volume:this.volumeStep};return $t(e,t,i,!0)}handleKeyDown(e){this.activity();const t=this.endScreenShown&&this.endScreenOpened;if(e.key==="Escape"&&!this.menuOpen&&t){e.preventDefault(),e.stopPropagation(),this.send({type:"toggleEndScreen"}),this.shadowRoot?.querySelector(".end-button")?.focus();return}e.key!=="Escape"&&Ut(e)||super.handleKeyDown(e)}get barHidden(){return this.endScreenShown||this.casting?!1:this.state.status==="idle"?!this.barFocused:this.dismissed}render(){const{status:e}=this.state;return h`
      <div
        class=${k({surface:!0,compact:this.compact,idle:e==="idle"&&!this.endScreenShown&&!this.casting,hidden:this.barHidden,playing:e==="playing","has-end-screen":this.hasEndScreen,"has-cast":this.castAvailable})}
        tabindex="-1"
        @keydown=${this.keyListener}
        @focusin=${this.activity}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @click=${this.handleClick}
      >
        ${e==="error"?this.errorTemplate:[this.castingTemplate,this.captionTemplate,this.endScreenTemplate,this.centerTemplate,this.barTemplate,this.previewTemplate]}
      </div>
      ${this.menuOpen?this.menuTemplate:p}
    `}get errorTemplate(){return h`<div class="error">
      <span>${o("This video can't be played.")}</span>
      <button
        type="button"
        class="retry"
        @click=${()=>this.send({type:"togglePlay"})}
      >
        ${o("Try again")}
      </button>
      ${this.casting?this.castTemplate:p}
      ${this.fullscreen?this.fullscreenTemplate:p}
    </div>`}get castingTemplate(){const e=this.castDevice;if(!this.casting||!e||this.endScreenShown)return p;const t=this.state.status==="loading"&&!this.compact;return h`<div class=${k({casting:!0,busy:t})}>
      ${o(_`Playing on ${e}`)}
    </div>`}get endScreenTemplate(){return h`<div
      class="endscreen"
      part="endscreen"
      role="region"
      aria-label=${this.endScreenLabel}
      ?hidden=${!this.endScreenShown}
    >
      <slot name="endscreen"></slot>
    </div>`}get centerTemplate(){const{status:e,wantsToPlay:t}=this.state,i=e==="idle";return this.endScreenShown?p:this.compact?h`<div class=${k({center:!0,hideable:!i})}>
      ${i?p:this.backTemplate} ${this.bigPlayTemplate(t)}
    </div>`:e==="loading"?this.spinnerTemplate:i&&!this.casting?this.bigPlayTemplate(t):p}get spinnerTemplate(){return h`<div class="spinner-box" aria-hidden="true">
      <ia-status-indicator mode="loading" hideDots></ia-status-indicator>
    </div>`}bigPlayTemplate(e){return h`<button
      type="button"
      class=${k({play:!0,big:!0,pausable:e})}
      aria-label=${e?o("Pause"):o("Play")}
      @click=${()=>this.send({type:"togglePlay"})}
    >
      ${this.playGlyph}
    </button>`}get barTemplate(){const e=this.state.duration>=Re;return h`<div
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
        ${this.scrubberTemplate}
      </div>
      <div class=${k({buttons:!0,"volume-open":this.volumeOpen})}>
        ${this.barStartTemplate}
        <span class="gap"></span>
        ${this.shuffleTemplate} ${this.repeatTemplate}
        ${this.trackCount>1?this.trackButtonsTemplate:p}
        ${this.endButtonTemplate} ${this.castTemplate} ${this.captionsTemplate}
        ${this.settingsTemplate} ${this.pictureInPictureTemplate}
        ${this.fullscreenTemplate}
      </div>
    </div>`}get barStartTemplate(){const{compact:e,endScreenShown:t}=this;return[!e||t?this.playTemplate:p,e?p:this.backTemplate,this.volumeTemplate,!e||!t?this.timeTemplate:p]}get endButtonTemplate(){if(!this.hasEndScreen)return p;const e=this.endScreenShown&&!this.endScreenOpened;return h`<button
      type="button"
      class="end-button"
      aria-label=${this.endScreenLabel}
      aria-pressed=${this.endScreenShown?"true":"false"}
      aria-disabled=${e?"true":"false"}
      @click=${()=>{e||this.send({type:"toggleEndScreen"})}}
    >
      ${m(oe)}
    </button>`}get captionsTemplate(){return this.captions.length?h`<button
      type="button"
      class="cc"
      aria-label=${o("Captions")}
      aria-pressed=${this.captionIndex>=0?"true":"false"}
      @click=${this.toggleCaptionMenu}
    >
      ${m(ht)}
    </button>`:p}toggleCaptionMenu(e){this.menuOpen&&this.menuSection==="captions"?this.closeMenu():this.openMenu(e.currentTarget,"captions")}get captionTemplate(){return this.captionText?h`<div class="captions"><span>${this.captionText}</span></div>`:p}get previewTemplate(){const{pointer:e}=this.seekHover,{duration:t}=this.state;if(!e||!t)return p;const i=e.fraction*t;return h`<ia-av-player-preview
      aria-hidden="true"
      .seconds=${i}
      .url=${Ei(this.thumbnails,i)?.url}
      .pointerX=${e.x}
      .stageWidth=${e.stageWidth}
      .compact=${this.compact}
    ></ia-av-player-preview>`}get pictureInPictureTemplate(){return!this.pictureInPictureAvailable||this.compact?p:h`<button
      type="button"
      class="pip"
      aria-label=${o("Picture in picture")}
      aria-pressed=${this.pictureInPicture?"true":"false"}
      @click=${()=>this.send({type:"togglePictureInPicture"})}
    >
      ${m(le)}
    </button>`}get fullscreenTemplate(){return this.fullscreenAvailable?h`<button
      type="button"
      class="fullscreen"
      aria-label=${this.fullscreen?o("Exit full screen"):o("Full screen")}
      @click=${()=>this.send({type:"toggleFullscreen"})}
    >
      ${m(this.fullscreen?he:ce)}
    </button>`:p}handleBarBlur(e){const t=e.currentTarget;this.barFocused=t.contains(e.relatedTarget)}get held(){let e=this.shadowRoot?.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return this.menuOpen||this.scrubbing||this.scrubValue!==null||this.pointerOnBar||!!e&&!e.classList.contains("surface")&&!z(e)&&e.matches(":focus-visible")}activity(){this.dismissed=!1,this.armHide()}armHide(){clearTimeout(this.hideTimer),this.state.status==="playing"&&(this.hideTimer=setTimeout(()=>{this.held?this.armHide():this.dismissed=!0},this.controlsHideDelay))}handlePointerDown(e){this.press={type:e.pointerType,onlyCloses:this.dismissedBy===e||this.pressDismissed(e),barShown:!this.barHidden},e.pointerType!=="touch"&&this.activity()}handlePointerMove(e){e.pointerType==="mouse"&&this.activity()}handleClick(e){const{status:t}=this.state;if(t==="error")return;e.composedPath().some(s=>s instanceof Element&&s.matches(Oi))||this.press.onlyCloses?this.activity():this.press.type==="touch"&&t!=="idle"?this.toggleBar(this.press.barShown):this.send({type:"togglePlay"})}toggleBar(e){if(!e){this.activity();return}clearTimeout(this.hideTimer),this.dismissed=!0}willUpdate(e){if(super.willUpdate(e),this.pointerFocused=this.pointerFocusedButton(),(e.has("compact")||e.has("fullscreen")||e.has("endScreenShown")||e.has("casting"))&&(this.focusedBefore=this.shadowRoot?.activeElement),!e.has("state"))return;const t=e.get("state"),{status:i}=this.state;i!==t?.status&&(this.keepPlayFocused(t?.status),i!=="playing"&&(this.dismissed=!1),i==="error"&&(this.pointerOnBar=!1,this.barFocused=!1,this.seekHover.reset()))}keepPlayFocused(e){const t=this.shadowRoot?.activeElement;e==="idle"&&t?.classList.contains("big")&&(this.restoreFocus=!this.compact),this.state.status==="idle"&&t?.matches(".bar .play")&&(this.restoreFocus=!0)}updated(e){super.updated(e);const t=e.get("state");e.has("state")&&t?.status!==this.state.status&&this.armHide(),this.handOnFocus();const i=this.shadowRoot?.activeElement;this.pointerFocused&&i!==this.pointerFocused&&et(i)}firstUpdated(){this.keyRoot?.addEventListener("click",it,!0)}pointerFocusedButton(){const e=this.shadowRoot?.activeElement;return e&&z(e)?e:null}handOnFocus(){const e=this.focusedBefore;if(this.focusedBefore=void 0,!e||e.isConnected||e.matches(Nt))return;const t=e.classList.contains("back")?".back":".play";(this.shadowRoot?.querySelector(t)??this.retryButton??this.playButton)?.focus()}connectedCallback(){super.connectedCallback(),this.resizes.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizes.disconnect(),clearTimeout(this.hideTimer),this.pointerOnBar=!1,this.barFocused=!1}static get styles(){return[U,Bi,Ii,Ri,Lt,Mi,Ni,Li,Fi,v`
        .compact .long .total {
          display: none;
        }
      `]}};y([l({type:Boolean})],g.prototype,"fullscreenAvailable",2);y([l({type:Boolean})],g.prototype,"fullscreen",2);y([l({type:Boolean})],g.prototype,"pictureInPictureAvailable",2);y([l({type:Boolean})],g.prototype,"pictureInPicture",2);y([l({attribute:!1})],g.prototype,"captions",2);y([l({type:Number})],g.prototype,"captionIndex",2);y([l({type:String})],g.prototype,"captionText",2);y([l({attribute:!1})],g.prototype,"qualities",2);y([l({type:Number})],g.prototype,"quality",2);y([l({attribute:!1})],g.prototype,"thumbnails",2);y([l({type:Number,attribute:"controls-hide-delay"})],g.prototype,"controlsHideDelay",2);y([l({attribute:!1})],g.prototype,"pressDismissed",2);y([l({type:Boolean})],g.prototype,"hasEndScreen",2);y([l({type:Boolean})],g.prototype,"endScreenShown",2);y([l({type:Boolean})],g.prototype,"endScreenOpened",2);y([l({type:String})],g.prototype,"endScreenLabel",2);y([b()],g.prototype,"compact",2);y([b()],g.prototype,"dismissed",2);y([b()],g.prototype,"barFocused",2);g=y([P("ia-av-player-video-controls"),M()],g);function mt(e,t){return e.webkitShowPlaybackTargetPicker?"airplay":e.remote?t?"adapter":"remote":null}function Di(e,t,i){e.addEventListener("webkitplaybacktargetavailabilitychanged",s=>{const{availability:r}=s;t.available(r==="available")},{signal:i}),e.addEventListener("webkitcurrentplaybacktargetiswirelesschanged",()=>t.active(!!e.webkitCurrentPlaybackTargetIsWireless),{signal:i})}function qi(e,t,i,s){const{remote:r}=e;r.addEventListener("connect",()=>i.active(!0),{signal:s}),r.addEventListener("disconnect",()=>i.active(!1),{signal:s}),r.watchAvailability(n=>{s.aborted||i.available(n)}).then(n=>{const x=()=>{r.cancelWatchAvailability(n).catch(()=>{})};s.aborted?x():s.addEventListener("abort",x)},()=>{s.aborted||i.available(t)})}function Ui(e,t,i,s){t==="airplay"?Di(e,i,s):t&&qi(e,t==="adapter",i,s)}const Vi=/^((audio|video)\/mp4|audio\/(mpeg|mp3))\b/i,Hi={length:0,start:()=>0,end:()=>0};class zi extends EventTarget{constructor(t,i){super(),this.preload="none",this.defaultPlaybackRate=1,this.url="",this.position=0,this.length=NaN,this.level=1,this.silent=!1,this.rate=1,this.stopped=!0,this.over=!1,this.ready=!1,this.spent=!1,this.queued=!1,this.request=0,this.rolling=!1,this.devicePaused=!0,this.errorSeen=!1,this.closed=!1,this.session=t,this.describe=i,t.onState(s=>this.update(s))}get src(){return this.url}set src(t){this.url=t,this.position=0,this.length=NaN,this.over=!1,this.queueLoad()}get currentTime(){return this.position}set currentTime(t){const i=Math.abs(t-this.position)>Mt;this.position=t,this.over=!1,i&&this.ready&&!this.spent&&this.command(()=>this.session.seekTo(t)),this.emitSoon("seeked")}get duration(){return this.length}get paused(){return this.stopped}get ended(){return this.over}get readyState(){return this.ready?HTMLMediaElement.HAVE_METADATA:HTMLMediaElement.HAVE_NOTHING}get buffered(){return Hi}get volume(){return this.level}set volume(t){this.level=t,this.command(()=>this.session.setVolume(t)),this.emitSoon("volumechange")}get muted(){return this.silent}set muted(t){this.silent=t,this.command(()=>this.session.setMuted(t)),this.emitSoon("volumechange")}get playbackRate(){return this.rate}set playbackRate(t){this.rate=t,this.ready&&this.command(()=>this.session.setRate?.(t)),this.emitSoon("ratechange")}canPlayType(t){return Vi.test(t)?"probably":""}hasAttribute(t){return t==="src"&&!!this.url}removeAttribute(t){t==="src"&&(this.url="",this.request+=1,this.ready=!1,this.position=0,this.length=NaN,this.over=!1,this.command(()=>this.session.pause()))}load(){}play(){return this.stopped=!1,this.over=!1,this.spent?this.queueLoad():this.ready&&this.command(()=>this.session.play()),Promise.resolve()}pause(){this.stopped=!0,this.rolling=!1,this.ready&&this.command(()=>this.session.pause())}close(){this.closed=!0,this.request+=1}command(t){this.closed||t()}emit(t){this.dispatchEvent(new Event(t))}emitSoon(t){queueMicrotask(()=>this.emit(t))}queueLoad(){this.ready=!1,this.spent=!1,this.rolling=!1,this.request+=1,!this.queued&&(this.queued=!0,queueMicrotask(()=>this.sendLoad()))}sendLoad(){if(this.queued=!1,this.closed||!this.url)return;const{request:t}=this,i=!this.stopped,s=this.describe(this.url);this.devicePaused=!0,this.errorSeen=!1,this.session.load(s,i).then(()=>{t===this.request&&this.loaded(i,s.startTime)},()=>{t===this.request&&this.emit("error")})}loaded(t,i){this.ready=!0,this.position=i,this.command(()=>this.session.setRate?.(this.rate)),t===this.stopped&&this.command(()=>this.stopped?this.session.pause():this.session.play()),this.emit("loadedmetadata")}update(t){this.closed||(this.updateVolume(t),this.ready&&(this.updateDuration(t.duration),t.error?this.fail():t.ended?this.finish():this.spent||(this.updateTime(t.currentTime),this.updatePlaying(t))))}updateVolume({volume:t,muted:i}){t===this.level&&i===this.silent||(this.level=t,this.silent=i,this.emit("volumechange"))}updateDuration(t){!(t>0)||t===this.length||(this.length=t,this.emit("durationchange"))}updateTime(t){t!==this.position&&(this.position=t,this.emit("timeupdate"))}fail(){this.errorSeen||(this.errorSeen=!0,this.emit("error"))}finish(){this.spent||(this.spent=!0,this.over=!0,this.stopped=!0,this.rolling=!1,this.length>0&&(this.position=this.length),this.emit("ended"))}updatePlaying({paused:t,buffering:i}){t!==this.devicePaused&&(this.devicePaused=t,this.stopped=t,t&&(this.rolling=!1),this.emit(t?"pause":"play"),!t&&i&&this.emit("waiting")),!(t||this.stopped||i!==this.rolling)&&(this.rolling=!i,this.emit(i?"waiting":"playing"))}}class Wi{constructor(t){this._kind=null,this.available=!1,this.native=!1,this.connecting=!1,this.generation=0,this.options=t}get kind(){return this._kind}get offered(){return this.available||this.active}get active(){return this.native||!!this.remote}get remoteControlled(){return!!this.remote}get deviceName(){return this.remote?.session.deviceName}get speedAvailable(){return!this.remote||!!this.remote.session.setRate}watch(){this.watcher?.abort();const t=this.options.media(),i=mt(t,!!this.options.adapter());i!==this._kind&&(this.available=!1),this._kind=i,this.watcher=new AbortController,Ui(t,this._kind,{available:s=>{this.available=s,this.options.onUpdate()},active:s=>this.setNative(s)},this.watcher.signal),this.options.onUpdate()}unwatch(){this.watcher?.abort(),this.available=!1,this.setNative(!1)}setNative(t){t!==this.native&&(this.native=t,this.options.onActive(t))}toggle(){if(this.remote){this.stop();return}const t=this.options.media(),i=mt(t,!!this.options.adapter());i==="airplay"?t.webkitShowPlaybackTargetPicker():i==="remote"?t.remote.prompt().catch(()=>{}):i==="adapter"&&this.connect(this.options.adapter())}async connect(t){if(this.connecting)return;this.connecting=!0;const{generation:i}=this;let s=null;try{s=await t.connect()}catch{i===this.generation&&this.options.onFail()}finally{this.connecting=!1}s&&(i!==this.generation?s.end():this.start(s))}start(t){const i=new zi(t,this.options.describe);this.remote=i,this.watcher?.abort(),t.onEnd(()=>{this.remote===i&&this.stop({endSession:!1})}),this.options.onStart(i),this.options.onActive(!0,t.deviceName)}stop({endSession:t=!0}={}){this.generation+=1;const{remote:i}=this;i&&(this.remote=void 0,i.close(),t&&i.session.end(),this.options.onStop(),this.watch(),this.options.onActive(!1,i.session.deviceName))}cancel(){this.stop(),this.unwatch()}}class ji{constructor(t){this.videoActive=!1,this.lastActive=!1,this.options=t,this.video=t.video,this.video.addEventListener("webkitbeginfullscreen",()=>{this.videoActive=!0,this.sync()}),this.video.addEventListener("webkitendfullscreen",()=>{this.videoActive=!1,this.sync()}),this.video.addEventListener("pause",()=>{this.video.paused&&this.pending?.abort()})}get supported(){return!!(this.options.stage()??document.documentElement).requestFullscreen||!!this.video.webkitEnterFullscreen}get active(){if(this.videoActive)return!0;const t=this.options.stage(),i=t?.getRootNode();return!!t&&i?.fullscreenElement===t}sync(){const{active:t}=this;t!==this.lastActive&&(this.lastActive=t,this.options.onChange(t))}async toggle(){try{this.active?await this.exit():await this.enter()}catch{}}leaveVideo(){this.videoActive&&this.video.webkitExitFullscreen?.()}leave(){this.pending?.abort(),this.active?this.toggle():this.sync()}async exit(){if(this.videoActive){this.video.webkitExitFullscreen?.();return}try{await document.exitFullscreen()}finally{this.sync()}}async enter(){const t=this.options.stage();t?.requestFullscreen?await t.requestFullscreen():this.video.webkitEnterFullscreen&&this.enterVideo()}enterVideo(){if(this.pending?.abort(),this.video.readyState!==HTMLMediaElement.HAVE_NOTHING){this.video.webkitEnterFullscreen?.();return}this.pending=new AbortController,this.video.addEventListener("loadedmetadata",()=>{try{this.video.webkitEnterFullscreen?.()}catch{}},{once:!0,signal:this.pending.signal}),this.options.play()}}const at="video/ogg",Ki=`${at}; codecs="theora"`,gt=e=>e.mimetype.startsWith(at),vt=(e,t)=>Math.min(Math.max(e,0),t),yt=e=>JSON.stringify(e.sources.map(t=>t.url)),bt=(e,t)=>!!t&&e.id===t.id&&yt(e)===yt(t);class Gi{constructor(t,i){this.unmuteVolume=Te,this.order=new ke,this.listeners=new AbortController,this._tracks=[],this.index=-1,this.sourceIndex=-1,this.failedSources=new Set,this.wantsToPlay=!1,this.rolling=!1,this.hasPlayed=!1,this.failed=!1,this.finished=!1,this.announcedStart=!1,this.commands=0,this.pendingSeek=null,this.requestedTime=0,this._startTime=0,this.startSpent=!1,this._rate=1,this.lastStatus="idle",this.lastVolume="",this.lastRate=1,this.media=t,this.options=i,t.volume=At,this.lastVolume=this.volumeKey,this.listen()}listen(){const t={play:()=>this.handlePlay(),playing:()=>this.handlePlaying(),pause:()=>this.handlePause(),waiting:()=>this.handleWaiting(),ended:()=>this.handleEnded(),error:()=>this.handleError(),loadedmetadata:()=>this.handleMetadata(),durationchange:()=>this.changed(),progress:()=>this.changed(),timeupdate:()=>this.timeChanged(),seeking:()=>this.handleSeeking(),seeked:()=>this.timeChanged(),volumechange:()=>this.handleVolumeChange(),ratechange:()=>this.handleRateChange()},{signal:i}=this.listeners;for(const[s,r]of Object.entries(t))this.media.addEventListener(s,r,{signal:i})}setMedia(t,{keepVolume:i=!1}={}){const s=this.media;if(t===s)return;const r=this.currentTime;this.listeners.abort(),s.pause(),this.resetPreload(),this.clearSource(),this.media=t,this.listeners=new AbortController,i||(t.volume=s.volume,t.muted=s.muted),this.lastVolume=this.volumeKey,this.applyRate(),this.listen(),this.rolling=!1,this.failed=!1,this.index>=0&&this.moveSource(r),this.changed()}moveSource(t){this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback()}get tracks(){return this._tracks}get currentTrack(){return this._tracks[this.index]}get currentTrackIndex(){return this.index}get currentTime(){return this.index<0?0:this.pendingSeek??this.media.currentTime}get duration(){const{duration:t}=this.media;return this.index<0?0:Number.isFinite(t)&&t>0?t:this.currentTrack?.duration??0}get bufferedEnd(){if(this.index<0)return 0;const{buffered:t}=this.media,i=this.currentTime;for(let s=0;s<t.length;s+=1)if(t.start(s)<=i&&i<=t.end(s))return t.end(s);return 0}get status(){return this.failed?"error":this.finished?"ended":this.wantsToPlay?this.rolling?"playing":"loading":this.hasPlayed?"paused":"idle"}get paused(){return!this.wantsToPlay}get volume(){return this.media.volume}set volume(t){Number.isFinite(t)&&(this.media.volume=vt(t,1),this.changed())}get muted(){return this.media.muted}set muted(t){this.media.muted=t,this.changed()}get playbackRate(){return this._rate}set playbackRate(t){t>0&&(this._rate=t,this.applyRate(),this.changed())}get shuffle(){return this.order.shuffle}set shuffle(t){t!==this.order.shuffle&&(this.order.shuffle=t,this.changed(),this.options.emit("shufflechange",{shuffle:t}))}get repeat(){return this.order.repeat}set repeat(t){t!==this.order.repeat&&(this.order.repeat=t,this.changed(),this.options.emit("repeatchange",{repeat:t}))}get canGoNext(){return this.order.hasNext}get initialTrackId(){return this._initialTrackId}set initialTrackId(t){this._initialTrackId=t,this.untouched&&this.initialIndex!==this.index&&(this.load(this.initialIndex,"initial"),this.changed())}get startTime(){return this._startTime}set startTime(t){this._startTime=t>0?t:0,this.untouched&&(this.pendingSeek=this._startTime||null,this.timeChanged())}get untouched(){return this.index>=0&&!this.wantsToPlay&&!this.startSpent}get initialIndex(){const t=this._tracks.findIndex(i=>i.id===this._initialTrackId);return Math.max(t,0)}get state(){return{status:this.status,wantsToPlay:this.wantsToPlay,trackIndex:this.index,sourceIndex:this.sourceIndex,currentTime:this.currentTime,duration:this.duration,bufferedEnd:this.bufferedEnd,volume:this.volume,muted:this.muted,playbackRate:this.playbackRate}}setTracks(t){const i=this._tracks,s=this.currentTrack;if(this._tracks=t,this.order.setItems(t),!(t.length===i.length&&t.every((a,n)=>bt(a,i[n])))){const a=t.findIndex(n=>n.id===s?.id);s&&a>=0&&bt(s,t[a])?this.index=a:this.replaceCurrent()}this.changed()}replaceCurrent(){if(!this._tracks.length){this.unload();return}this.load(this.initialIndex,"initial"),this.wantsToPlay&&this.startPlayback()}unload(){this.index<0||(this.index=-1,this.sourceIndex=-1,this.pendingSeek=null,this.rolling=!1,this.failed=!1,this.finished=!1,this.clearSource())}play(){if(this.commands+=1,this.wantsToPlay=!0,this.options.onMove?.(),this.index<0){this.media.load(),this.changed();return}this.failed&&this.reload(),this.finished&&this.restart(),this.startPlayback(),this.changed()}pause(){this.commands+=1,this.wantsToPlay=!1,this.media.pause(),this.changed()}togglePlay(){this.wantsToPlay?this.pause():this.play()}seekTo(t){if(this.index<0||!Number.isFinite(t))return;const i=vt(t,this.duration||Number.MAX_SAFE_INTEGER);this.commands+=1,this.finished=!1,this.startSpent=!0,this.options.onMove?.(),this.media.readyState===HTMLMediaElement.HAVE_NOTHING?this.pendingSeek=i:(this.pendingSeek=null,this.moveTo(i)),this.options.onSeek?.(),this.timeChanged()}seekBy(t){this.seekTo(this.currentTime+t)}select(t,i=!0){const s=this._tracks[t];s&&(!this.startSpent&&t!==this.index&&this.order.start(s.id),this.show(t,i))}show(t,i){if(this.startSpent=!0,this.commands+=1,t===this.index){i&&(!this.wantsToPlay||this.media.ended)&&this.play();return}this.wantsToPlay=i,i||this.media.pause(),this.load(t,"user"),i&&this.startPlayback(),this.changed()}next(){const t=this.order.next();t!==void 0&&this.goTo(t)}previous(){const t=this.order.previous();if(t!==void 0){this.goTo(t);return}this.seekTo(0),this.play()}goTo(t){const i=this.indexOf(t);if(i!==this.index){this.show(i,!0);return}this.seekTo(0),this.play()}indexOf(t){return this._tracks.findIndex(i=>i.id===t)}playable(t){const s=t.mimetype===at&&this.media instanceof HTMLVideoElement?Ki:t.mimetype;return this.media.canPlayType(s)!==""}firstPlayable(){return(this.currentTrack?.sources??[]).findIndex((i,s)=>!this.failedSources.has(s)&&this.playable(i))}startingSource(){const t=this.preferredHeight,i=t?this.currentTrack?.sources.findIndex(s=>s.height===t&&this.playable(s))??-1:-1;return i>=0?i:this.firstPlayable()}get qualities(){const t=(this.currentTrack?.sources??[]).map((r,a)=>({source:r,index:a})).filter(({source:r,index:a})=>!this.failedSources.has(a)&&this.playable(r)),i=t.every(({source:r})=>gt(r)),s=new Map;for(const r of t){const{height:a}=r.source;!a||s.has(a)||(i||!gt(r.source))&&s.set(a,r)}return[...s.values()].sort((r,a)=>r.source.height-a.source.height)}selectQuality(t){const i=this.currentTrack?.sources[t];return!i||!this.playable(i)||(this.preferredHeight=i.height,t===this.sourceIndex)?!1:(this.commands+=1,this.switchSource(t),!0)}switchSource(t){const i=this.currentTime,s=!this.wantsToPlay&&(this.status!=="idle"||i>0);this.sourceIndex=t,this.failedSources.delete(t),this.failed=!1,this.rolling=!1,s&&(this.restorePreload??=this.media.preload,this.media.preload="metadata"),this.setSource(),this.pendingSeek=i||null,s&&this.media.load(),this.wantsToPlay&&this.startPlayback(),this.changed()}resetPreload(){this.restorePreload!==void 0&&(this.media.preload=this.restorePreload,this.restorePreload=void 0)}load(t,i){const{id:s}=this._tracks[t];i==="initial"&&!this.startSpent?this.order.start(s):this.order.jump(s),this.index=t,this.failed=!1,this.finished=!1,this.rolling=!1,this.announcedStart=!1,this.pendingSeek=i==="initial"&&!this.startSpent&&this._startTime||null,this.resetPreload(),this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0?this.setSource():this.clearSource(),this.options.onMove?.();const r=this._tracks[t];this.options.emit("trackchange",{track:r,index:t,reason:i})}applyRate(){this.media.defaultPlaybackRate=this._rate,this.media.playbackRate=this._rate}setSource(){this.applyRate(),this.media.src=this._tracks[this.index].sources[this.sourceIndex].url}clearSource(){this.media.hasAttribute("src")&&(this.media.removeAttribute("src"),this.media.load())}reload(){const t=this.pendingSeek;this.failed=!1,this.rolling=!1,this.failedSources.clear(),this.sourceIndex=this.startingSource(),this.sourceIndex>=0&&this.setSource(),this.pendingSeek=t}restart(){this.finished=!1,this.seekTo(0)}startPlayback(){if(!(this.index<0||!this.wantsToPlay)){if(this.sourceIndex<0){this.fail();return}this.media.play()?.catch(t=>{t?.name==="NotAllowedError"&&(this.wantsToPlay=!1,this.changed(),this.options.emit("playbackblocked",void 0))})}}fail(){const t=this.currentTrack;t&&(this.failed=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),this.options.emit("playbackerror",{track:t}))}handlePlay(){this.media.paused||(this.wantsToPlay=!0,this.options.onMove?.(),this.changed())}moveTo(t){this.requestedTime=t,this.media.currentTime=t}handleSeeking(){Math.abs(this.media.currentTime-this.requestedTime)<=Mt||(this.finished=!1,this.options.onMove?.(),this.changed())}handlePlaying(){this.rolling=!0,this.hasPlayed=!0,this.startSpent=!0,this.finished=!1,this.changed();const t=this.currentTrack;this.announcedStart||!t||(this.announcedStart=!0,this.options.emit("trackstarted",{track:t,index:this.index}))}handlePause(){this.media.ended||!this.media.paused||(this.wantsToPlay=!1,this.changed())}handleWaiting(){this.rolling=!1,this.changed()}handleEnded(){const t=this.currentTrack;if(!t||!this.wantsToPlay)return;const i=this.index,{commands:s}=this;if(this.options.emit("trackended",{track:t,index:i}),s!==this.commands||this.currentTrack?.id!==t.id){this.settleAfterEnd();return}const r=this.order.advance();r.type==="replay"?this.replay():r.type==="play"?(this.load(this.indexOf(r.id),"auto"),this.startPlayback(),this.changed()):(this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed(),r.over&&this.options.emit("playlistended",void 0))}replay(){this.announcedStart=!1,this.options.onMove?.(),this.moveTo(0),this.options.onSeek?.(),this.startPlayback(),this.timeChanged()}settleAfterEnd(){if(!(!this.wantsToPlay||!this.media.paused)){if(!this.media.ended){this.startPlayback();return}this.finished=!0,this.wantsToPlay=!1,this.rolling=!1,this.changed()}}handleError(){if(this.index<0||!this.media.hasAttribute("src"))return;const t=this.currentTime;this.failedSources.add(this.sourceIndex);const i=this.firstPlayable();if(i<0){this.pendingSeek=t||null,this.fail();return}this.sourceIndex=i,this.rolling=!1,this.setSource(),this.pendingSeek=t||null,this.wantsToPlay&&this.startPlayback(),this.changed()}get pictureMissing(){const t=this.currentTrack?.sources[this.sourceIndex];return this.media instanceof HTMLVideoElement&&this.media.videoWidth===0&&!!t?.mimetype.startsWith("video/")}handleMissingPicture(){this.handleError(),this.failed&&this.clearSource()}handleMetadata(){if(this.pictureMissing){this.handleMissingPicture();return}this.pendingSeek!==null&&(this.moveTo(this.pendingSeek),this.pendingSeek=null),this.resetPreload(),this.changed()}get volumeKey(){return`${this.media.volume}:${this.media.muted}`}handleVolumeChange(){if(this.volumeKey===this.lastVolume)return;this.lastVolume=this.volumeKey,this.changed();const{volume:t,muted:i}=this.media;this.options.emit("volumechange",{volume:t,muted:i})}handleRateChange(){const{playbackRate:t}=this.media;t===this.lastRate||!(t>0)||(this.lastRate=t,this._rate=t,this.changed(),this.options.emit("ratechange",{playbackRate:t}))}timeChanged(){this.changed();const{currentTime:t,duration:i}=this;this.options.emit("timeupdate",{currentTime:t,duration:i})}changed(){this.options.onChange();const t=this.status;t!==this.lastStatus&&(this.lastStatus=t,this.options.emit("statuschange",{status:t}))}toggleMute(){if(!(this.muted||this.volume===0)){this.muted=!0;return}this.volume===0&&(this.volume=this.unmuteVolume),this.muted=!1}adjustVolume(t){this.applyVolume(t,t>(this.muted?0:this.volume))}stepVolume(t){this.applyVolume(this.volume+t,t>0)}applyVolume(t,i){this.volume=Math.round(t*100)/100,i&&(this.muted=!1)}}function Yi(e=[]){return e.flatMap(t=>{if(!t.src)return[];try{return[{...t,src:new URL(t.src,document.baseURI).href}]}catch{return[]}})}const xt=e=>e?[{src:e}]:[];function Qi(e,t){const i=[e?.artwork,xt(e?.posterUrl),t.artwork,xt(t.artworkUrl)];return{title:e?.title??"",artist:e?.artist||t.artist||void 0,album:e?.album||t.album||void 0,artwork:i.map(Yi).find(s=>s.length)??[]}}function wt({sizes:e=""}){const t=[...e.matchAll(/(\d+)x(\d+)/gi)].map(([,i,s])=>Number(i)*Number(s));return Math.max(0,...t)}function Xi(e=[]){return[...e].sort((t,i)=>wt(i)-wt(t))[0]}let K=null;function A(e,t){try{navigator.mediaSession.setActionHandler(e,t)}catch{}}const Ji=["play","pause","seekto","previoustrack","nexttrack","seekbackward","seekforward"];class Zi{constructor(t){this.id=Symbol("av-media-session"),this.handlers=t}get available(){return"mediaSession"in navigator&&!!navigator.mediaSession}get isOwner(){return K===this.id}claim(t){if(!this.available)return;const i=K!==null&&!this.isOwner;K=this.id,i&&this.clearPosition(),this.update(t),navigator.mediaSession.playbackState="playing"}update(t){if(!this.isOwner)return;const{title:i,artist:s,album:r,artwork:a,multiTrack:n}=t;typeof MediaMetadata<"u"&&(navigator.mediaSession.metadata=new MediaMetadata({title:i,artist:s??"",album:r??"",artwork:a??[]})),this.setHandlers(n,t.seekSeconds)}setHandlers(t,i){const{play:s,pause:r,seekTo:a,seekBy:n,previous:x,next:Vt}=this.handlers;A("play",()=>s()),A("pause",()=>r()),A("seekto",nt=>{nt.seekTime!==void 0&&a(nt.seekTime)}),A("previoustrack",t?()=>x():null),A("nexttrack",t?()=>Vt():null),A("seekbackward",t?null:()=>n(-i)),A("seekforward",t?null:()=>n(i))}setPlaying(t){this.isOwner&&(navigator.mediaSession.playbackState=t?"playing":"paused")}setPosition(t,i,s){this.isOwner&&[t,i,s].every(Number.isFinite)&&(!(t>0)||!(s>0)||navigator.mediaSession.setPositionState?.({duration:t,position:Math.min(Math.max(i,0),t),playbackRate:s}))}clearPosition(){this.isOwner&&navigator.mediaSession.setPositionState?.()}release(){if(this.isOwner&&(this.clearPosition(),K=null,!!this.available)){navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none";for(const t of Ji)A(t,null)}}}const J="picture-in-picture";class ts{constructor(t,i){this._active=!1,this.video=t,this.onChange=i,t.addEventListener("enterpictureinpicture",()=>this.set(!0)),t.addEventListener("leavepictureinpicture",()=>this.set(!1)),t.addEventListener("webkitpresentationmodechanged",()=>this.set(this.video.webkitPresentationMode===J))}get supported(){return this.standard||this.webkit}get active(){return this._active}async toggle(){try{this.standard?await this.toggleStandard():this.webkit&&this.video.webkitSetPresentationMode?.(this.active?"inline":J)}catch{}}get standard(){return!!document.pictureInPictureEnabled&&!!this.video.requestPictureInPicture}get webkit(){return!!this.video.webkitSupportsPresentationMode?.(J)}async toggleStandard(){this.active?await document.exitPictureInPicture():await this.video.requestPictureInPicture()}set(t){t!==this._active&&(this._active=t,this.onChange(t))}}function es(e,t){const i=new URL(e),s=i.search.slice(1).split("&").filter(r=>r&&r.split("=")[0]!=="start");return t!==void 0&&Number.isFinite(t)&&s.push(`start=${Math.max(0,Math.floor(t))}`),i.search=s.join("&"),i.href}var is=Object.defineProperty,ss=Object.getOwnPropertyDescriptor,u=(e,t,i,s)=>{for(var r=s>1?void 0:s?ss(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&is(t,i,r),r};const rs=[],as=[],ns=["albumTitle","artist","artwork","artworkUrl","backSeconds"];let c=class extends I{constructor(){super(),this.autoplay=!1,this.backSeconds=Z,this.seekStep=Ct,this.volumeStep=Ot,this.playbackRates=Rt,this.controlsHideDelay=It,this.transcriptOpen=!1,this._shuffle=!1,this._repeat="off",this._noShuffle=!1,this._noRepeat=!1,this._externalTracks=null,this.refocusRows=!1,this.endScreenFilled=!1,this.endScreenOpened=!1,this.endScreenReported=!1,this.loadTimedText=qt,this.loadTranscript=e=>this.loadTimedText(e),this.announcement="",this.captionText="",this.autoplayTried=!1,this.audio=Object.assign(document.createElement("audio"),{preload:"none"}),this.video=Object.assign(document.createElement("video"),{preload:"none",playsInline:!0}),this._mediaType="audio",this.fullscreenControl=new ji({video:this.video,stage:()=>this.stage,play:()=>this.play(),onChange:e=>{this.requestUpdate(),this.emit("fullscreenchange",{active:e})}}),this.pipControl=new ts(this.video,e=>{this.requestUpdate(),this.emit("pictureinpicturechange",{active:e})}),this.captions=new bi({video:this.video,track:()=>this.mediaType==="video"?this.currentTrack:void 0,load:e=>this.loadTimedText(e),onText:e=>{this.captionText=e},onChange:e=>{this.requestUpdate(),this.emit("captionchange",{caption:e})},onFail:()=>{this.announcement=o("Captions couldn't be loaded.")}}),this.controller=new Gi(this.audio,{emit:(e,t)=>this.handleControllerEvent(e,t),onChange:()=>{this.captions.sync(),this.syncEndScreen(),this.requestUpdate()},onMove:()=>{this.endScreenOpened=!1},onSeek:()=>this.updatePosition()}),this.casts=new Wi({adapter:()=>this.castAdapter,media:()=>this.localMedia,describe:e=>this.castMedia(e),onStart:e=>{this.pictureInPicture&&this.pipControl.toggle(),this.moveTo(e)},onStop:()=>{this.controller.pause(),this.moveTo(this.localMedia)},onActive:(e,t)=>{this.announceCast(e,t),this.requestUpdate(),this.emit("castchange",{active:e,deviceName:t})},onUpdate:()=>this.requestUpdate(),onFail:()=>{this.announcement=o("Couldn't connect to the device.")}}),this.mediaSession=new Zi({play:()=>this.play(),pause:()=>this.pause(),seekTo:e=>this.seekTo(e),seekBy:e=>this.seekBy(e),previous:()=>this.previous(),next:()=>this.next()}),this.actions={togglePlay:()=>this.togglePlay(),toggleMute:()=>this.controller.toggleMute(),next:()=>this.next(),previous:()=>this.previous(),seekBy:e=>this.seekBy(e),seekTo:e=>this.seekTo(e),scrubTo:e=>{this.seekTo(e),this.play()},seekToPercent:e=>{this.duration&&this.seekTo(this.duration*e/100)},setVolume:e=>this.controller.adjustVolume(e),changeVolume:e=>this.controller.stepVolume(e),setRate:e=>{this.playbackRate=e},toggleFullscreen:()=>{this.toggleFullscreen()},togglePictureInPicture:()=>{this.togglePictureInPicture()},toggleCaptions:()=>this.captions.toggle(),toggleEndScreen:()=>this.toggleEndScreen(),toggleCast:()=>this.casts.toggle(),setCaption:e=>this.selectCaption(e),setQuality:e=>this.selectQuality(e),setShuffle:e=>this.chooseShuffle(!!e),setRepeat:e=>this.chooseRepeat(B[e])};for(const e of[this.audio,this.video])e.setAttribute("x-webkit-airplay","allow");this.attachMedia(this.audio);for(const e of["loadedmetadata","resize","emptied"])this.video.addEventListener(e,()=>this.requestUpdate())}get shuffle(){return this.controller.shuffle}set shuffle(e){this._shuffle=!!e,this.applyOrder()}get repeat(){return this.controller.repeat}set repeat(e){this._repeat=B.includes(e)?e:"off",this.applyOrder()}get noShuffle(){return this._noShuffle}set noShuffle(e){this._noShuffle=!!e,this.applyOrder()}get noRepeat(){return this._noRepeat}set noRepeat(e){this._noRepeat=!!e,this.applyOrder()}get externalTracks(){return this._externalTracks}set externalTracks(e){const t=this.external;this._externalTracks=e??null,t!==this.external&&(this.external?this.enterExternal():this.syncEndScreen())}applyOrder(){this.controller.shuffle=this._shuffle&&!this._noShuffle,this.controller.repeat=this._noRepeat?"off":this._repeat}chooseShuffle(e){this.shuffle=e,this.announcement=e?o("Shuffle on"):o("Shuffle off")}chooseRepeat(e){this.repeat=e,this.announcement={off:o("Repeat off"),all:o("Repeating all tracks"),one:o("Repeating this track")}[e]}get orderControls(){return{shuffle:this.shuffle,shuffleAvailable:!this.noShuffle&&this.tracks.length>1,repeat:this.repeat,repeatAvailable:!this.noRepeat&&this.tracks.length>0}}get localMedia(){return this.mediaType==="video"?this.video:this.audio}moveTo(e){this.attachMedia(e),this.controller.setMedia(e,{keepVolume:!0})}castMedia(e){const{title:t,artist:i,album:s,artwork:r}=this.trackDescription;return{url:new URL(e,location.href).href,mimetype:this.currentTrack?.sources.find(a=>a.url===e)?.mimetype??"",title:t,artist:i,album:s,imageUrl:Xi(r)?.src,startTime:this.currentTime}}announceCast(e,t){e?this.announcement=t?o(_`Connected to ${t}.`):o("Connected to another device."):this.announcement=t?o(_`Stopped playing on ${t}.`):o("Stopped playing on another device.")}get casting(){return this.casts.active}attachMedia(e){this.mediaListeners?.abort(),this.mediaListeners=new AbortController;const{signal:t}=this.mediaListeners;e.addEventListener("play",()=>{this.external&&this.pause()},{signal:t}),e.addEventListener("playing",()=>{this.external||this.mediaSession.claim(this.sessionInfo)},{signal:t});for(const i of["playing","durationchange","seeking","seeked","ratechange"])e.addEventListener(i,()=>this.updatePosition(),{signal:t})}get mediaType(){return this._mediaType}set mediaType(e){const t=e==="video"?"video":"audio";t!==this._mediaType&&(this.leaveScreenModes(),this.casts.cancel(),this._mediaType=t,this.endScreenFilled=!1,this.endScreenOpened=!1,this.attachMedia(this.localMedia),this.controller.setMedia(this.localMedia),this.isConnected&&this.casts.watch())}get fullscreen(){return this.fullscreenControl.active}get pictureInPicture(){return this.pipControl.active}toggleFullscreen(){return this.mediaType!=="video"||this.external?Promise.resolve():this.fullscreenControl.toggle()}togglePictureInPicture(){return this.mediaType!=="video"||this.external||this.casts.remoteControlled?Promise.resolve():this.pipControl.toggle()}leaveScreenModes(){this.fullscreenControl.leave(),this.pictureInPicture&&this.pipControl.toggle()}get external(){return!!this._externalTracks}enterExternal(){this.refocusRows=!!(this.shadowRoot?.activeElement??this.querySelector(":focus")),this.announcement="",this.endScreenOpened=!1,this.transcriptOpen=!1,this.casts.stop(),this.pause(),this.mediaSession.release(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.controls?.dismiss(),this.leaveScreenModes()}async focusRows(){const e=this.playlist;e&&(await e.updateComplete,e.shadowRoot.activeElement||e.focusFirstRow())}get tracks(){return this.controller.tracks}set tracks(e){this.controller.setTracks(e??[]),this.refreshMediaSession()}get initialTrackId(){return this.controller.initialTrackId}set initialTrackId(e){this.controller.initialTrackId=e}get startTime(){return this.controller.startTime}set startTime(e){this.controller.startTime=e}get volume(){return this.controller.volume}set volume(e){this.controller.volume=e}get muted(){return this.controller.muted}set muted(e){this.controller.muted=e}get playbackRate(){return this.controller.playbackRate}set playbackRate(e){this.controller.playbackRate=e}get unmuteVolume(){return this.controller.unmuteVolume}set unmuteVolume(e){this.controller.unmuteVolume=e}get currentTime(){return this.controller.currentTime}get duration(){return this.controller.duration}get currentTrack(){return this.controller.currentTrack}get currentTrackIndex(){return this.controller.currentTrackIndex}get status(){return this.controller.status}get paused(){return this.controller.paused}getShareUrl({atCurrentTime:e=!1}={}){const t=new URL(this.shareUrl||location.href,location.href);return es(t.href,e?this.currentTime:void 0)}play(){this.external||(this.announcement="",this.controller.play())}pause(){this.controller.pause()}togglePlay(){this.external||(this.announcement="",this.controller.togglePlay())}seekTo(e){this.controller.seekTo(e)}seekBy(e){this.controller.seekBy(e)}selectTrack(e,{play:t=!0}={}){this.external||(this.announcement="",this.controller.select(this.tracks.findIndex(i=>i.id===e),t))}selectCaption(e){this.announcement="",this.captions.select(e)}selectQuality(e){if(this.announcement="",!this.controller.selectQuality(e))return;const t=this.currentTrack.sources[e];this.emit("qualitychange",{source:t})}next(){this.external||(this.announcement="",this.controller.next())}previous(){this.external||(this.announcement="",this.controller.previous())}render(){const e=this.controller.state,t=this.orderControls,i=this.mediaType==="video",s=i?o("Video player"):o("Audio player"),r=this.externalTracks;return h`
      ${i?p:this.audio}
      <section role="region" aria-label=${this.label??s}>
        <div class="external" ?hidden=${!r}>
          <slot name="external"></slot>
        </div>
        ${i?this.stageTemplate(e,t):this.audioControlsTemplate(e,t)}
        ${this.transcriptTemplate(e)}
        <ia-av-player-playlist
          part="playlist"
          .tracks=${r??this.tracks}
          .currentIndex=${r?this.externalIndex:e.trackIndex}
          .unknownLength=${r?Ae:""}
          @trackselect=${this.handleTrackSelect}
          @pagechange=${this.handlePageChange}
          @playtoggle=${this.handlePlayToggle}
        ></ia-av-player-playlist>
      </section>
      ${i?p:this.popupsTemplate}
      <div class="sr-only" role="status">${this.announcement}</div>
    `}audioControlsTemplate(e,t){return h`<ia-av-player-audio-controls
      ?hidden=${this.external}
      exportparts="pill, menu"
      .state=${e}
      .trackCount=${this.tracks.length}
      .canGoNext=${this.controller.canGoNext}
      .shuffle=${t.shuffle}
      .shuffleAvailable=${t.shuffleAvailable}
      .repeat=${t.repeat}
      .repeatAvailable=${t.repeatAvailable}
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
      .label=${this.transcriptLabel??o("Transcript")}
      .open=${this.transcriptOpen&&!this.external}
      .currentTime=${e.currentTime}
      .duration=${e.duration}
      .load=${this.loadTranscript}
      @transcripttoggle=${this.handleTranscriptToggle}
      @transcriptpick=${this.handleTranscriptPick}
      @transcripterror=${this.handleTranscriptError}
    ></ia-av-player-transcript>`}handleTranscriptToggle(e){this.announcement="",this.transcriptOpen=e.detail.open,this.emit("transcripttoggle",e.detail)}handleTranscriptPick(e){this.announcement="";const t=this.mediaType==="video"?"seekTo":"scrubTo";this.actions[t](e.detail.seconds)}handleTranscriptError(){this.announcement=o("The transcript couldn't be loaded.")}stageTemplate(e,t){const i=this.casts.remoteControlled;return h`<div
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
        .backSeconds=${this.backSeconds}
        .seekStep=${this.seekStep}
        .volumeStep=${this.volumeStep}
        .playbackRates=${this.playbackRates}
        .controlsHideDelay=${this.controlsHideDelay}
        .fullscreenAvailable=${this.fullscreenControl.supported}
        .fullscreen=${this.fullscreen}
        .pictureInPictureAvailable=${this.pipControl.supported&&!i}
        .pictureInPicture=${this.pictureInPicture}
        .captions=${(i?void 0:this.currentTrack?.captions)??rs}
        .captionIndex=${this.captions.index}
        .captionText=${i?"":this.captionText}
        .speedAvailable=${this.casts.speedAvailable}
        .castAvailable=${this.casts.offered}
        .casting=${this.casting}
        .castDevice=${this.casts.deviceName}
        .airPlay=${this.casts.kind==="airplay"}
        .qualities=${this.controller.qualities}
        .quality=${this.qualityIndex(e.sourceIndex)}
        .thumbnails=${this.currentTrack?.thumbnails??as}
        .pressDismissed=${s=>this.contextMenu?.dismissedBy===s}
        .hasEndScreen=${this.endScreenFilled}
        .endScreenShown=${this.endScreenShown}
        .endScreenOpened=${this.endScreenOpened}
        .endScreenLabel=${this.endScreenLabel??o("Related videos")}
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
        .mediaType=${this.mediaType}
      ></ia-av-player-shortcuts>`}updated(e){e.has("castAdapter")&&this.followAdapter(),ns.some(t=>e.has(t))&&this.mediaSession.update(this.sessionInfo),this.mediaType==="video"&&this.updateStage(),this.refocusRows&&(this.refocusRows=!1,this.focusRows()),this.tryAutoplay()}updateStage(){const e=this.currentTrack?.posterUrl;e?this.video.getAttribute("poster")!==e&&(this.video.poster=e):this.video.removeAttribute("poster"),this.stage?.style.setProperty("--av-player-video-ratio--",String(this.videoRatio))}get videoRatio(){const{videoWidth:e,videoHeight:t}=this.video;if(e&&t)return e/t;const i=this.currentTrack?.sources.find(s=>s.width&&s.height);return i?i.width/i.height:X}handleFullscreenChange(e){e.stopPropagation(),this.fullscreenControl.sync()}tryAutoplay(){this.external||!this.autoplay||this.autoplayTried||!this.tracks.length||(this.autoplayTried=!0,this.isConnected&&this.play())}followAdapter(){this.castAdapter||this.casts.stop(),this.casts.watch()}connectedCallback(){super.connectedCallback(),this.casts.watch()}disconnectedCallback(){super.disconnectedCallback(),this.contextMenu?.close(!1),this.shortcuts?.close(),this.leaveScreenModes(),this.casts.cancel(),this.pause(),this.mediaSession.release()}handleAction(e){if(this.external)return;this.announcement="";const t=e.detail;this.actions[t.type]("value"in t?t.value:0)}handlePlayToggle(e){this.external||(e.preventDefault(),this.togglePlay())}handleTrackSelect(e){this.announcement="";const{index:t}=e.detail,i=this.externalTracks;if(i){this.emit("externaltrackselect",{track:i[t],index:t});return}this.controller.select(t)}handleContextMenu(e){this.announcement="",Ut(e)||this.contextMenu?.handleContextMenu(e)}handlePageChange(e){this.emit("playlistpagechange",e.detail)}handleLinkCopied(e){this.announcement=o("Link copied"),this.emit("linkcopied",e.detail)}handleCopyFailed(){this.announcement=o("Couldn't copy the link.")}handleShortcutsRequest(e){this.shortcuts?.open(e.detail.returnTo)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}get trackDescription(){return Qi(this.currentTrack,{artist:this.artist,album:this.albumTitle,artwork:this.artwork,artworkUrl:this.artworkUrl})}get sessionInfo(){return{...this.trackDescription,multiTrack:this.tracks.length>1,seekSeconds:this.backSeconds}}refreshMediaSession(){this.mediaSession.update(this.sessionInfo),this.mediaSession.clearPosition(),this.updatePosition()}updatePosition(){this.mediaSession.setPosition(this.duration,this.currentTime,this.casts.speedAvailable?this.playbackRate:1)}handleControllerEvent(e,t){this.announce(e,t),e==="trackchange"&&this.refreshMediaSession(),e==="timeupdate"&&this.paused&&this.updatePosition(),e==="statuschange"&&this.mediaSession.setPlaying(!this.paused),this.emit(e,t)}announce(e,t){if(e==="playbackerror"){this.announcement=this.mediaType==="video"?o("This video can't be played."):o("This track can't be played.");return}if(e!=="trackchange")return;const{reason:i,track:s}=t;i==="auto"&&(this.announcement=o(_`Now playing: ${s.title}`))}static get styles(){return v`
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
              var(--av-player-video-ratio--, ${w(X)})
          )
        );
        aspect-ratio: var(
          --av-player-video-ratio--,
          ${w(X)}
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
    `}};u([l({type:Boolean})],c.prototype,"autoplay",2);u([l({type:String,attribute:"album-title"})],c.prototype,"albumTitle",2);u([l({type:String})],c.prototype,"artist",2);u([l({attribute:!1})],c.prototype,"artwork",2);u([l({type:String,attribute:"artwork-url"})],c.prototype,"artworkUrl",2);u([l({type:String})],c.prototype,"label",2);u([l({type:String,attribute:"share-url"})],c.prototype,"shareUrl",2);u([l({type:Number,attribute:"back-seconds"})],c.prototype,"backSeconds",2);u([l({type:Number,attribute:"seek-step"})],c.prototype,"seekStep",2);u([l({type:Number,attribute:"volume-step"})],c.prototype,"volumeStep",2);u([l({attribute:!1})],c.prototype,"playbackRates",2);u([l({type:Number,attribute:"controls-hide-delay"})],c.prototype,"controlsHideDelay",2);u([l({type:String,attribute:"end-screen-label"})],c.prototype,"endScreenLabel",2);u([l({type:String,attribute:"transcript-label"})],c.prototype,"transcriptLabel",2);u([l({type:Boolean,attribute:"transcript-open"})],c.prototype,"transcriptOpen",2);u([l({type:Boolean})],c.prototype,"shuffle",1);u([l({type:String})],c.prototype,"repeat",1);u([l({type:Boolean,attribute:"no-shuffle"})],c.prototype,"noShuffle",1);u([l({type:Boolean,attribute:"no-repeat"})],c.prototype,"noRepeat",1);u([l({attribute:!1})],c.prototype,"externalTracks",1);u([l({type:String,attribute:"external-track-id"})],c.prototype,"externalTrackId",2);u([T("ia-av-player-playlist")],c.prototype,"playlist",2);u([T("ia-av-player-audio-controls, ia-av-player-video-controls")],c.prototype,"controls",2);u([b()],c.prototype,"endScreenFilled",2);u([b()],c.prototype,"endScreenOpened",2);u([l({attribute:!1})],c.prototype,"loadTimedText",2);u([l({attribute:!1})],c.prototype,"castAdapter",2);u([b()],c.prototype,"announcement",2);u([b()],c.prototype,"captionText",2);u([T("ia-av-player-context-menu")],c.prototype,"contextMenu",2);u([T("ia-av-player-shortcuts")],c.prototype,"shortcuts",2);u([T(".stage")],c.prototype,"stage",2);u([l({type:String,attribute:"media-type"})],c.prototype,"mediaType",1);u([l({attribute:!1})],c.prototype,"tracks",1);u([l({type:String,attribute:"initial-track-id"})],c.prototype,"initialTrackId",1);u([l({type:Number,attribute:"start-time"})],c.prototype,"startTime",1);u([l({type:Number})],c.prototype,"volume",1);u([l({type:Boolean})],c.prototype,"muted",1);u([l({type:Number,attribute:"playback-rate"})],c.prototype,"playbackRate",1);u([l({type:Number,attribute:"unmute-volume"})],c.prototype,"unmuteVolume",1);c=u([P("ia-av-player"),M()],c);const xs=Object.freeze(Object.defineProperty({__proto__:null,get IAAvPlayer(){return c}},Symbol.toStringTag,{value:"Module"}));export{xs as i,bs as t};
