import{n as l,d as b,i as g,b as d,r as f,A as m,m as x,c as S,e as E}from"./index-DKyOTqRp.js";import{o as w}from"./if-defined-CLM4JeJF.js";import{l as T}from"./localized-decorator-CBv39T5B.js";function C(t,{clock:e=!1}={}){const r=typeof t=="number"&&Number.isFinite(t);if(!r&&!e)return"";const i=r?Math.max(0,Math.floor(t)):0,o=Math.floor(i/3600),s=Math.floor(i/60)%60,n=y=>String(y).padStart(2,"0"),h=n(i%60);return o===0?`${e?n(s):s}:${h}`:`${e?n(o):o}:${n(s)}:${h}`}function $(t){return C(t)}var I=Object.defineProperty,A=Object.getOwnPropertyDescriptor,p=(t,e,r,i)=>{for(var o=i>1?void 0:i?A(e,r):e,s=t.length-1,n;s>=0;s--)(n=t[s])&&(o=(i?n(e,r,o):n(o))||o);return i&&o&&I(e,r,o),o};let u=class extends g{constructor(){super(...arguments),this.isActive=!1,this.isSelected=!1,this.isClickable=!1,this.isSearchResult=!1,this.isMusicEntry=!1}render(){return d`${this.entry?.displayText??""}`}};p([l({type:Object})],u.prototype,"entry",2);p([l({type:Boolean,reflect:!0})],u.prototype,"isActive",2);p([l({type:Boolean,reflect:!0})],u.prototype,"isSelected",2);p([l({type:Boolean,reflect:!0})],u.prototype,"isClickable",2);p([l({type:Boolean,reflect:!0})],u.prototype,"isSearchResult",2);p([l({type:Boolean,reflect:!0})],u.prototype,"isMusicEntry",2);u=p([b("ia-transcript-entry"),T()],u);var R=Object.defineProperty,k=Object.getOwnPropertyDescriptor,c=(t,e,r,i)=>{for(var o=i>1?void 0:i?k(e,r):e,s=t.length-1,n;s>=0;s--)(n=t[s])&&(o=(i?n(e,r,o):n(o))||o);return i&&o&&R(e,r,o),o};const v={TranscriptEntrySelected:"transcriptEntrySelected",CurrentEntriesUpdated:"currentEntriesUpdated",AutoScrollChanged:"autoScrollChanged"},B=1;let a=class extends g{constructor(){super(...arguments),this.currentTime=0,this.topContextHeight=50,this.bottomContextHeight=50,this.autoScroll=!0,this.selectedSearchResultIndex=0,this.showContextZones=!1,this.scrollTimerDelay=15e3,this.keyboardNavigation=!1,this.timeScrollTop=0,this.currentEntries=[]}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.scrollResumeTimerId),this.cancelScrollAnimation()}render(){return d`
      <div class="container">
        ${this.showContextZones?this.contextZoneTemplates:m}

        <div
          class="scroll-container"
          id="scroll-container"
          tabindex=${this.keyboardNavigation?"-1":m}
          @wheel=${this.didScroll}
          @touchmove=${this.didScroll}
        >
          <div class="col time">${this.timeDisplayTemplate}</div>

          <div class="col" @focusout=${this.handleEntryBlur}>
            ${this.autoScrollButtonTemplate} ${this.entryTemplates}
          </div>
        </div>
      </div>
    `}scrollToSelectedSearchResult(){const{selectedSearchResult:t}=this;t&&(this.autoScroll=!1,this.scrollToElement(t))}entryIdentifierClosestToTime(t){const e=this.transcriptEntries;if(e.length===0)return null;let r=e[0],i=Math.abs(t-r.start);for(const o of e){const s=Math.abs(t-o.start);s<i&&(i=s,r=o)}return r.id}get autoScrollButtonTemplate(){return d`
      <button
        type="button"
        class="auto-scroll-button ${this.autoScroll?"hidden":""}"
        @click=${this.enableAutoScroll}
      >
        ${x("Scroll text with audio")}
      </button>
    `}get timeDisplayTemplate(){return d`
      <div class="time-display">${$(this.currentTime)}</div>
    `}get entryTemplates(){const t=this.tabStopId;return this.transcriptEntries.map(e=>this.transcriptEntryTemplate(e,e.id===t))}get tabStopId(){const t=this.transcriptEntries;return[this.focusedEntryId,this.currentEntries[0]?.id].find(r=>t.some(i=>i.id===r))??t[0]?.id}transcriptEntryTemplate(t,e){const r=this.currentEntries.some(o=>o.id===t.id),i=this.keyboardNavigation;return d`
      <ia-transcript-entry
        .entry=${t}
        ?isActive=${r}
        ?isSelected=${t.searchMatchIndex===this.selectedSearchResultIndex}
        ?isSearchResult=${t.searchMatchIndex!==void 0}
        ?isMusicEntry=${t.isMusic}
        isClickable
        data-search-result-index=${w(t.searchMatchIndex)}
        data-identifier=${t.id}
        role=${i?"button":m}
        tabindex=${i?e?"0":"-1":m}
        aria-current=${i&&r?"true":m}
        @click=${this.transcriptEntrySelected}
        @keydown=${this.handleEntryKeyDown}
        @focus=${()=>this.focusedEntryId=t.id}
      ></ia-transcript-entry>
    `}handleEntryKeyDown(t){if(!this.keyboardNavigation||t.altKey||t.ctrlKey||t.metaKey)return;const e=t.currentTarget,r=t.key==="Enter"||t.key===" ",i=r?void 0:this.entryForKey(t.key,e);if(!(!r&&i===void 0)){if(t.preventDefault(),t.stopPropagation(),r){e.click();return}this.cancelScrollAnimation(),this.didScroll(t),i?.focus()}}entryForKey(t,e){const r=Array.from(this.shadowRoot.querySelectorAll("ia-transcript-entry")),i=r.indexOf(e),o={ArrowUp:i-1,ArrowDown:i+1,Home:0,End:r.length-1};return t in o?r[o[t]]??null:void 0}handleEntryBlur(t){t.relatedTarget?.localName!=="ia-transcript-entry"&&(this.focusedEntryId=void 0)}get contextZoneTemplates(){return d`
      <div
        class="top context-overlay"
        style="height: ${this.topContextHeight}px"
      ></div>
      <div
        class="bottom context-overlay"
        style="height: ${this.bottomContextHeight}px"
      ></div>
    `}get transcriptEntries(){return this.config?.entries??[]}updated(t){this.shadowRoot?.querySelector(".time-display")?.style.setProperty("top",`${this.timeScrollTop}px`),t.has("currentTime")&&this.handleCurrentTimeChange(),t.has("selectedSearchResultIndex")&&this.scrollToSelectedSearchResult(),t.has("currentEntries")&&(this.scrollToClosestEntry(),this.updateTimePosition()),t.has("autoScroll")&&this.dispatchEvent(new CustomEvent(v.AutoScrollChanged,{detail:{autoScroll:this.autoScroll}})),t.has("config")&&(this.selectedSearchResultIndex=0,this.scrollToSelectedSearchResult())}transcriptEntrySelected(t){const{entry:e}=t.currentTarget;e&&(this.dispatchEvent(new CustomEvent(v.TranscriptEntrySelected,{detail:{entry:e}})),e.searchMatchIndex!==void 0&&(this.selectedSearchResultIndex=e.searchMatchIndex),this.autoScroll=!1)}handleCurrentTimeChange(){const t=this.transcriptEntries;if(t.length===0)return;const e=t.filter(r=>this.currentTime>=r.start&&this.currentTime<=r.end);a.entryArraysMatch(e,this.currentEntries)||(this.dispatchEvent(new Event(v.CurrentEntriesUpdated)),this.currentEntries=e)}static entryArraysMatch(t,e){if(t.length!==e.length)return!1;const r=t.map(o=>o.id).sort((o,s)=>o-s),i=e.map(o=>o.id).sort((o,s)=>o-s);return r.every((o,s)=>i[s]===o)}elementClosestToTime(t){const e=this.entryIdentifierClosestToTime(t);return e===null?null:this.elementForIdentifier(e)}elementForIdentifier(t){return this.shadowRoot?.querySelector(`ia-transcript-entry[data-identifier="${t}"]`)??null}didScroll(t){t instanceof WheelEvent&&!this.canScrollBy(t.deltaY)||(this.autoScroll=!1,clearTimeout(this.scrollResumeTimerId),this.scrollResumeTimerId=setTimeout(()=>{this.autoScroll=!0},this.scrollTimerDelay))}canScrollBy(t){const{scrollView:e}=this;if(!e)return!1;const{scrollTop:r,scrollHeight:i,clientHeight:o}=e;return t<0?r>0:t>0?Math.ceil(r+o)<i:!1}enableAutoScroll(){this.autoScroll=!0,this.scrollToClosestEntry()}get activeTranscriptEntry(){return this.shadowRoot?.querySelector("ia-transcript-entry[isActive]")??null}get selectedSearchResult(){return this.shadowRoot?.querySelector(`ia-transcript-entry[data-search-result-index="${this.selectedSearchResultIndex}"]`)??null}get closestEntryToCurrentTime(){return this.activeTranscriptEntry??this.elementClosestToTime(this.currentTime)}scrollToClosestEntry(){if(!this.autoScroll)return;const t=this.closestEntryToCurrentTime;t&&this.scrollToElement(t)}scrollToElement(t){const{scrollView:e}=this;if(!e)return;const r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),o=r.height-this.bottomContextHeight,s=i.bottom>r.top+o,n=i.top<r.top;!s&&!n||this.scrollToOffset(i.top-r.top+e.scrollTop-this.topContextHeight)}updateTimePosition(){const t=this.closestEntryToCurrentTime;if(!t)return;const e=t.parentNode;e&&(this.timeScrollTop=t.getBoundingClientRect().top-e.getBoundingClientRect().top)}scrollToOffset(t){const{scrollView:e}=this;if(!e)return;this.cancelScrollAnimation();const r=e.scrollTop,i=t-r,o=performance.now(),s=h=>h<.5?2*h*h:-1+(4-2*h)*h,n=()=>{const h=(performance.now()-o)/1e3,y=Math.min(h/B,1);e.scrollTop=r+i*s(y),y<1?this.scrollAnimationId=requestAnimationFrame(n):this.scrollAnimationId=void 0};n()}cancelScrollAnimation(){this.scrollAnimationId!==void 0&&(cancelAnimationFrame(this.scrollAnimationId),this.scrollAnimationId=void 0)}static get styles(){return S`
      :host {
        --transcript-height--: var(--ia-theme-transcript-height, 200px);

        --transcript-normal-text-color--: var(
          --ia-theme-transcript-normal-text-color,
          gray
        );
        --transcript-active-text-color--: var(
          --ia-theme-transcript-active-text-color,
          white
        );
        --transcript-hover-text-color--: var(
          --ia-theme-transcript-hover-text-color,
          silver
        );

        --transcript-music-normal-text-color--: var(
          --ia-theme-transcript-music-normal-text-color,
          gray
        );
        --transcript-music-active-text-color--: var(
          --ia-theme-transcript-music-active-text-color,
          white
        );
        --transcript-music-hover-text-color--: var(
          --ia-theme-transcript-music-hover-text-color,
          silver
        );

        --transcript-search-result-inactive-border-color--: var(
          --ia-theme-transcript-search-result-inactive-border-color,
          gray
        );
        --transcript-search-result-active-border-color--: var(
          --ia-theme-transcript-search-result-active-border-color,
          green
        );

        --transcript-time-color--: var(--ia-theme-transcript-time-color, white);
        --transcript-time-column-width--: var(
          --ia-theme-transcript-time-column-width,
          3rem
        );
        --transcript-time-font-size--: var(
          --ia-theme-transcript-time-font-size,
          1em
        );
        --transcript-time-line-height--: var(
          --ia-theme-transcript-time-line-height,
          1em
        );
        --transcript-time-display--: var(
          --ia-theme-transcript-time-display,
          block
        );

        --transcript-auto-scroll-button-color--: var(
          --ia-theme-transcript-auto-scroll-button-color,
          black
        );
        --transcript-auto-scroll-button-background--: var(
          --ia-theme-transcript-auto-scroll-button-background,
          white
        );
        --transcript-auto-scroll-button-width--: var(
          --ia-theme-transcript-auto-scroll-button-width,
          12rem
        );
        --transcript-auto-scroll-button-font-size--: var(
          --ia-theme-transcript-auto-scroll-button-font-size,
          1em
        );

        color: var(--transcript-normal-text-color--);
      }

      .container {
        position: relative;
      }

      .auto-scroll-button {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 1rem;
        margin: auto;
        width: var(--transcript-auto-scroll-button-width--);
        border-radius: 1em;
        border: 0;
        display: inline-block;
        color: var(--transcript-auto-scroll-button-color--);
        background-color: var(--transcript-auto-scroll-button-background--);
        font-size: var(--transcript-auto-scroll-button-font-size--);
        cursor: pointer;
        z-index: 10;
      }

      .auto-scroll-button.hidden {
        display: none;
      }

      .context-overlay {
        position: absolute;
        left: 0;
        width: 100%;
        height: 0;
        /* Purely a guide. It sits over the top and bottom of the scroll area,
           so without this it would swallow the wheel and the entry clicks
           there, breaking the scrolling it exists to help you look at. */
        pointer-events: none;
      }

      .context-overlay.top {
        top: 0;
        border-bottom: 1px solid green;
      }

      .context-overlay.bottom {
        bottom: 0;
        border-top: 1px solid green;
      }

      .time {
        display: var(--transcript-time-display--);
        flex: 0 0 var(--transcript-time-column-width--);
        color: var(--transcript-time-color--);
        position: relative;
      }

      .time-display {
        position: absolute;
        top: 0;
        font-size: var(--transcript-time-font-size--);
        line-height: var(--transcript-time-line-height--);
        transition: top 1s;
      }

      .scroll-container {
        display: flex;
        overflow-y: auto;
        -ms-overflow-style: none;
        scrollbar-width: none;
        height: var(--transcript-height--);
      }

      .scroll-container::-webkit-scrollbar {
        display: none;
      }

      ia-transcript-entry {
        /* 'block' puts each entry on its own line. */
        display: var(--ia-theme-transcript-entry-display, inline);
        cursor: pointer;
      }

      ia-transcript-entry:hover {
        color: var(--transcript-hover-text-color--);
      }

      ia-transcript-entry[ismusicentry] {
        color: var(--transcript-music-normal-text-color--);
        display: block;
        font-style: italic;
      }

      ia-transcript-entry[ismusicentry]:hover {
        color: var(--transcript-music-hover-text-color--);
      }

      ia-transcript-entry[ismusicentry][isactive] {
        color: var(--transcript-music-active-text-color--);
      }

      ia-transcript-entry[isactive] {
        color: var(--transcript-active-text-color--);
      }

      ia-transcript-entry[issearchresult] {
        /* Inline-block, or the outline adds a space to the right of the text */
        display: inline-block;
        padding: 0 5px;
        position: relative;
      }

      ia-transcript-entry[issearchresult]:after {
        content: '';
        display: block;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        border: 2px solid
          var(--transcript-search-result-inactive-border-color--);
        border-radius: 5px;
      }

      ia-transcript-entry[issearchresult][isselected]:after {
        border: 2px solid var(--transcript-search-result-active-border-color--);
      }
    `}};c([l({type:Object})],a.prototype,"config",2);c([l({type:Number})],a.prototype,"currentTime",2);c([l({type:Number})],a.prototype,"topContextHeight",2);c([l({type:Number})],a.prototype,"bottomContextHeight",2);c([l({type:Boolean})],a.prototype,"autoScroll",2);c([l({type:Number})],a.prototype,"selectedSearchResultIndex",2);c([l({type:Boolean})],a.prototype,"showContextZones",2);c([l({type:Number})],a.prototype,"scrollTimerDelay",2);c([l({type:Boolean})],a.prototype,"keyboardNavigation",2);c([f()],a.prototype,"focusedEntryId",2);c([f()],a.prototype,"timeScrollTop",2);c([f()],a.prototype,"currentEntries",2);c([E("#scroll-container")],a.prototype,"scrollView",2);a=c([b("ia-transcript-view"),T()],a);const _=Object.freeze(Object.defineProperty({__proto__:null,get IATranscriptView(){return a}},Symbol.toStringTag,{value:"Module"}));export{C as a,$ as f,_ as i};
