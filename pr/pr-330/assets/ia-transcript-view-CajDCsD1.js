import{n as l,d as y,i as f,b as d,r as b,A as g,m as x,c as S,e as E}from"./index-Mc4OxM0g.js";import{o as w}from"./if-defined-Cj6Q1f4R.js";import{l as T}from"./localized-decorator-BhNs384U.js";import{f as C}from"./format-duration-ad6iqQX0.js";function I(t){return C(t)}var A=Object.defineProperty,R=Object.getOwnPropertyDescriptor,u=(t,e,o,i)=>{for(var r=i>1?void 0:i?R(e,o):e,s=t.length-1,c;s>=0;s--)(c=t[s])&&(r=(i?c(e,o,r):c(r))||r);return i&&r&&A(e,o,r),r};let h=class extends f{constructor(){super(...arguments),this.isActive=!1,this.isSelected=!1,this.isClickable=!1,this.isSearchResult=!1,this.isMusicEntry=!1}render(){return d`${this.entry?.displayText??""}`}};u([l({type:Object})],h.prototype,"entry",2);u([l({type:Boolean,reflect:!0})],h.prototype,"isActive",2);u([l({type:Boolean,reflect:!0})],h.prototype,"isSelected",2);u([l({type:Boolean,reflect:!0})],h.prototype,"isClickable",2);u([l({type:Boolean,reflect:!0})],h.prototype,"isSearchResult",2);u([l({type:Boolean,reflect:!0})],h.prototype,"isMusicEntry",2);h=u([y("ia-transcript-entry"),T()],h);var $=Object.defineProperty,O=Object.getOwnPropertyDescriptor,a=(t,e,o,i)=>{for(var r=i>1?void 0:i?O(e,o):e,s=t.length-1,c;s>=0;s--)(c=t[s])&&(r=(i?c(e,o,r):c(r))||r);return i&&r&&$(e,o,r),r};const m={TranscriptEntrySelected:"transcriptEntrySelected",CurrentEntriesUpdated:"currentEntriesUpdated",AutoScrollChanged:"autoScrollChanged"},_=1;let n=class extends f{constructor(){super(...arguments),this.currentTime=0,this.topContextHeight=50,this.bottomContextHeight=50,this.autoScroll=!0,this.selectedSearchResultIndex=0,this.showContextZones=!1,this.scrollTimerDelay=15e3,this.timeScrollTop=0,this.currentEntries=[]}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.scrollResumeTimerId),this.cancelScrollAnimation()}render(){return d`
      <div class="container">
        ${this.showContextZones?this.contextZoneTemplates:g}

        <div
          class="scroll-container"
          id="scroll-container"
          @wheel=${this.didScroll}
          @touchmove=${this.didScroll}
        >
          <div class="col time">${this.timeDisplayTemplate}</div>

          <div class="col">
            ${this.autoScrollButtonTemplate}
            ${this.transcriptEntries.map(t=>this.transcriptEntryTemplate(t))}
          </div>
        </div>
      </div>
    `}scrollToSelectedSearchResult(){const{selectedSearchResult:t}=this;t&&(this.autoScroll=!1,this.scrollToElement(t))}entryIdentifierClosestToTime(t){const e=this.transcriptEntries;if(e.length===0)return null;let o=e[0],i=Math.abs(t-o.start);for(const r of e){const s=Math.abs(t-r.start);s<i&&(i=s,o=r)}return o.id}get autoScrollButtonTemplate(){return d`
      <button
        type="button"
        class="auto-scroll-button ${this.autoScroll?"hidden":""}"
        @click=${this.enableAutoScroll}
      >
        ${x("Scroll text with audio")}
      </button>
    `}get timeDisplayTemplate(){return d`
      <div class="time-display" style="top: ${this.timeScrollTop}px">
        ${I(this.currentTime)}
      </div>
    `}transcriptEntryTemplate(t){const e=this.currentEntries.some(o=>o.id===t.id);return d`
      <ia-transcript-entry
        .entry=${t}
        ?isActive=${e}
        ?isSelected=${t.searchMatchIndex===this.selectedSearchResultIndex}
        ?isSearchResult=${t.searchMatchIndex!==void 0}
        ?isMusicEntry=${t.isMusic}
        isClickable
        data-search-result-index=${w(t.searchMatchIndex)}
        data-identifier=${t.id}
        @click=${this.transcriptEntrySelected}
      ></ia-transcript-entry>
    `}get contextZoneTemplates(){return d`
      <div
        class="top context-overlay"
        style="height: ${this.topContextHeight}px"
      ></div>
      <div
        class="bottom context-overlay"
        style="height: ${this.bottomContextHeight}px"
      ></div>
    `}get transcriptEntries(){return this.config?.entries??[]}updated(t){t.has("currentTime")&&this.handleCurrentTimeChange(),t.has("selectedSearchResultIndex")&&this.scrollToSelectedSearchResult(),t.has("currentEntries")&&(this.scrollToClosestEntry(),this.updateTimePosition()),t.has("autoScroll")&&this.dispatchEvent(new CustomEvent(m.AutoScrollChanged,{detail:{autoScroll:this.autoScroll}})),t.has("config")&&(this.selectedSearchResultIndex=0,this.scrollToSelectedSearchResult())}transcriptEntrySelected(t){const{entry:e}=t.currentTarget;e&&(this.dispatchEvent(new CustomEvent(m.TranscriptEntrySelected,{detail:{entry:e}})),e.searchMatchIndex!==void 0&&(this.selectedSearchResultIndex=e.searchMatchIndex),this.autoScroll=!1)}handleCurrentTimeChange(){const t=this.transcriptEntries;if(t.length===0)return;const e=t.filter(o=>this.currentTime>=o.start&&this.currentTime<=o.end);n.entryArraysMatch(e,this.currentEntries)||(this.dispatchEvent(new Event(m.CurrentEntriesUpdated)),this.currentEntries=e)}static entryArraysMatch(t,e){if(t.length!==e.length)return!1;const o=t.map(r=>r.id).sort((r,s)=>r-s),i=e.map(r=>r.id).sort((r,s)=>r-s);return o.every((r,s)=>i[s]===r)}elementClosestToTime(t){const e=this.entryIdentifierClosestToTime(t);return e===null?null:this.elementForIdentifier(e)}elementForIdentifier(t){return this.shadowRoot?.querySelector(`ia-transcript-entry[data-identifier="${t}"]`)??null}didScroll(t){t instanceof WheelEvent&&!this.canScrollBy(t.deltaY)||(this.autoScroll=!1,clearTimeout(this.scrollResumeTimerId),this.scrollResumeTimerId=setTimeout(()=>{this.autoScroll=!0},this.scrollTimerDelay))}canScrollBy(t){const{scrollView:e}=this;if(!e)return!1;const{scrollTop:o,scrollHeight:i,clientHeight:r}=e;return t<0?o>0:t>0?Math.ceil(o+r)<i:!1}enableAutoScroll(){this.autoScroll=!0,this.scrollToClosestEntry()}get activeTranscriptEntry(){return this.shadowRoot?.querySelector("ia-transcript-entry[isActive]")??null}get selectedSearchResult(){return this.shadowRoot?.querySelector(`ia-transcript-entry[data-search-result-index="${this.selectedSearchResultIndex}"]`)??null}get closestEntryToCurrentTime(){return this.activeTranscriptEntry??this.elementClosestToTime(this.currentTime)}scrollToClosestEntry(){if(!this.autoScroll)return;const t=this.closestEntryToCurrentTime;t&&this.scrollToElement(t)}scrollToElement(t){const{scrollView:e}=this;if(!e)return;const o=e.getBoundingClientRect(),i=t.getBoundingClientRect(),r=o.height-this.bottomContextHeight,s=i.bottom>o.top+r,c=i.top<o.top;!s&&!c||this.scrollToOffset(i.top-o.top+e.scrollTop-this.topContextHeight)}updateTimePosition(){const t=this.closestEntryToCurrentTime;if(!t)return;const e=t.parentNode;e&&(this.timeScrollTop=t.getBoundingClientRect().top-e.getBoundingClientRect().top)}scrollToOffset(t){const{scrollView:e}=this;if(!e)return;this.cancelScrollAnimation();const o=e.scrollTop,i=t-o,r=performance.now(),s=p=>p<.5?2*p*p:-1+(4-2*p)*p,c=()=>{const p=(performance.now()-r)/1e3,v=Math.min(p/_,1);e.scrollTop=o+i*s(v),v<1?this.scrollAnimationId=requestAnimationFrame(c):this.scrollAnimationId=void 0};c()}cancelScrollAnimation(){this.scrollAnimationId!==void 0&&(cancelAnimationFrame(this.scrollAnimationId),this.scrollAnimationId=void 0)}static get styles(){return S`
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
    `}};a([l({type:Object})],n.prototype,"config",2);a([l({type:Number})],n.prototype,"currentTime",2);a([l({type:Number})],n.prototype,"topContextHeight",2);a([l({type:Number})],n.prototype,"bottomContextHeight",2);a([l({type:Boolean})],n.prototype,"autoScroll",2);a([l({type:Number})],n.prototype,"selectedSearchResultIndex",2);a([l({type:Boolean})],n.prototype,"showContextZones",2);a([l({type:Number})],n.prototype,"scrollTimerDelay",2);a([b()],n.prototype,"timeScrollTop",2);a([b()],n.prototype,"currentEntries",2);a([E("#scroll-container")],n.prototype,"scrollView",2);n=a([y("ia-transcript-view"),T()],n);const z=Object.freeze(Object.defineProperty({__proto__:null,get IATranscriptView(){return n}},Symbol.toStringTag,{value:"Module"}));export{I as f,z as i};
