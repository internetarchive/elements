import{w,n as h,d as T,i as P,m as l,b as c,s as R,c as x,r as p,A as v,e as y}from"./index-BOWcGxcR.js";import{l as C}from"./localized-decorator-Dk678o-R.js";import{P as b}from"./ia-playback-controls-CoRNUmyO.js";import"./ia-audio-element-BLbWVTBt.js";import"./ia-expandable-search-bar-CSEyPaDM.js";import"./ia-scrubber-bar-CSA2LT_g.js";import"./ia-status-indicator-Dmr6_chR.js";import"./ia-transcript-view-CRy-H4mz.js";import"./ia-waveform-progress-BX5E1dMf.js";import"./scrubber-previous-section-BDZyf8qH.js";import"./mediatype-web-BJNTufJy.js";import"./if-defined-BN2hyfUM.js";import"./format-duration-ad6iqQX0.js";const k=w`
<svg
  height="13"
  viewBox="0 0 8 13"
  width="8"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <path
    d="m-1.5 8.5 5-5 5 5"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
    transform="matrix(0 -1 -1 0 10 9.7)"
  />
</svg>
`,E=w`
<svg
  height="13"
  viewBox="0 0 8 13"
  width="8"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <path
    d="m-1.5 8.5 5-5 5 5"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
    transform="matrix(0 -1 1 0 -2 9.7)"
  />
</svg>
`;var $=Object.defineProperty,I=Object.getOwnPropertyDescriptor,f=(e,t,i,o)=>{for(var n=o>1?void 0:o?I(t,i):t,d=e.length-1,u;d>=0;d--)(u=e[d])&&(n=(o?u(t,i,n):u(n))||n);return o&&n&&$(t,i,n),n};const B={SearchResultIndexChanged:"searchResultIndexChanged"};let g=class extends P{constructor(){super(...arguments),this.numberOfResults=0,this.currentResultIndex=0}render(){return c`
      <div class="container">
        <button
          id="previous-button"
          type="button"
          aria-label=${l("Previous search result")}
          @click=${this.goToPreviousResult}
        >
          ${E}
        </button>

        <span class="results-range">
          <span id="current-result">${this.currentResultIndex+1}</span> /
          <span id="number-of-results">${this.numberOfResults}</span>
        </span>

        <button
          id="next-button"
          type="button"
          aria-label=${l("Next search result")}
          @click=${this.goToNextResult}
        >
          ${k}
        </button>
      </div>

      <!--
        The counter above is two bare numbers, which say nothing on their own.
        This says what they mean, and being a live region it is announced each
        time the reader moves between results.
      -->
      <div class="sr-only" role="status">${this.positionLabel}</div>
    `}updated(e){e.has("numberOfResults")&&(this.currentResultIndex=0)}goToPreviousResult(){this.currentResultIndex=this.currentResultIndex<1?this.numberOfResults-1:this.currentResultIndex-1,this.emitSearchResultIndexChanged()}goToNextResult(){this.currentResultIndex=this.currentResultIndex===this.numberOfResults-1?0:this.currentResultIndex+1,this.emitSearchResultIndexChanged()}get positionLabel(){const e=this.currentResultIndex+1,t=this.numberOfResults;return l(R`Search result ${e} of ${t}`)}emitSearchResultIndexChanged(){this.dispatchEvent(new CustomEvent(B.SearchResultIndexChanged,{detail:{searchResultIndex:this.currentResultIndex}}))}static get styles(){return x`
      :host {
        --search-switcher-color--: var(--ia-theme-search-switcher-color, #fff);

        color: var(--search-switcher-color--);
      }

      .container {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5em;
      }

      button {
        background: none;
        border: 0;
        padding: 0;
        color: inherit;
        cursor: pointer;
      }

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `}};f([h({type:Number})],g.prototype,"numberOfResults",2);f([h({type:Number})],g.prototype,"currentResultIndex",2);g=f([T("ia-search-results-switcher"),C()],g);var O=Object.defineProperty,M=Object.getOwnPropertyDescriptor,s=(e,t,i,o)=>{for(var n=o>1?void 0:o?M(t,i):t,d=e.length-1,u;d>=0;d--)(u=e[d])&&(n=(o?u(t,i,n):u(n))||n);return o&&n&&O(t,i,n),n};const a={CanPlay:"canplay",CurrentTimeChanged:"currentTimeChanged",HighlightedSearchResultChanged:"highlightedSearchResultChanged",JumpBackButtonPressed:"jumpBackButtonPressed",JumpForwardButtonPressed:"jumpForwardButtonPressed",NextSectionButtonPressed:"nextSectionButtonPressed",PlaybackPaused:"playbackPaused",PlaybackRateChanged:"playbackRateChanged",PlaybackStarted:"playbackStarted",PlayPauseButtonPressed:"playPauseButtonPressed",PrevSectionButtonPressed:"prevSectionButtonPressed",SearchCleared:"searchCleared",SearchExecuted:"searchExecuted",SearchFailed:"searchFailed",SearchTermChanged:"searchTermChanged",TimeChangedFromScrub:"timeChangedFromScrub",TranscriptEntrySelected:"transcriptEntrySelected"},S=10,N=2,m=.1;let r=class extends P{constructor(){super(...arguments),this.currentTime=0,this.searchTerm="",this.skipMusicSections=!1,this.showMusicZones=!1,this.percentComplete=0,this.isPlaying=!1,this.duration=0,this.playbackRate=1,this.volume=1,this.isSearching=!1,this.latestSearchId=0}render(){return c`
      ${this.audioElementTemplate}
      <section role="main">
        ${this.titleDateTemplate} ${this.collectionLogoTemplate}
        ${this.playbackControlsTemplate}
        <div class="waveform-scrubber-container">
          ${this.waveformProgressTemplate} ${this.scrubberBarTemplate}
        </div>
        ${this.searchSectionTemplate} ${this.transcriptViewTemplate}
      </section>
    `}play(){this.audioElement?.play()}pause(){this.audioElement?.pause()}seekTo(e){this.audioElement?.seekTo(e)}get audioElementTemplate(){return c`
      <ia-audio-element
        .sources=${this.audioSources}
        .playbackRate=${this.playbackRate}
        .volume=${this.volume}
        @timeupdate=${this.handleTimeChange}
        @durationchange=${this.handleDurationChange}
        @playbackStarted=${this.playbackStarted}
        @playbackPaused=${this.playbackPaused}
        @canplay=${this.canPlay}
      ></ia-audio-element>
    `}get titleDateTemplate(){return c`
      <div class="title-date">
        <div class="title">${this.config?.title??""}</div>
        <div class="date">${this.config?.date??""}</div>
      </div>
    `}get collectionLogoTemplate(){const e=this.config?.logoUrl;return e?c`
      <img
        class="collection-logo"
        src=${e}
        alt=${l("Collection logo")}
      />
    `:v}get playbackControlsTemplate(){return c`
      <ia-playback-controls
        .playbackMode=${this.isPlaying?b.playing:b.paused}
        .playbackRate=${this.playbackRate}
        .volume=${this.volume}
        @back-button-pressed=${this.handleBackButton}
        @play-pause-button-pressed=${this.handlePlayPauseButton}
        @forward-button-pressed=${this.handleForwardButton}
        @volumeChange=${this.handleVolumeChange}
        @playbackRateChange=${this.handlePlaybackRateChange}
        @next-section-button-pressed=${this.handleNextSectionButton}
        @prev-section-button-pressed=${this.handlePrevSectionButton}
      ></ia-playback-controls>
    `}get waveformProgressTemplate(){const e=this.config?.waveformUrl;return e?c`
      <ia-waveform-progress
        interactive
        .waveformUrl=${e}
        .percentComplete=${this.percentComplete}
        .zonesOfSilence=${this.showMusicZones?this.zonesOfSilence:[]}
        @valuechange=${this.handleScrub}
      ></ia-waveform-progress>
    `:v}get scrubberBarTemplate(){return c`
      <ia-scrubber-bar
        .sectionMarkerPercentages=${this.sectionMarkerPercentages}
        .value=${this.percentComplete}
        @valuechange=${this.handleScrub}
      ></ia-scrubber-bar>
    `}get transcriptViewTemplate(){return c`
      <div class="transcript-container">
        <ia-transcript-view
          .config=${this.currentTranscript}
          .currentTime=${this.currentTime}
          @transcriptEntrySelected=${this.handleTranscriptEntrySelected}
        ></ia-transcript-view>
      </div>
    `}get searchSectionTemplate(){return c`
      <div class="search-section">
        <ia-expandable-search-bar
          .searchTerm=${this.searchTerm}
          .quickSearches=${this.quickSearches}
          ?showsDisclosure=${this.quickSearches.length>0}
          @inputchange=${this.handleSearchInput}
          @enterKeyPressed=${this.handleSearchSubmitted}
          @quickSearchSelected=${this.handleQuickSearchSelected}
          @searchCleared=${this.handleSearchCleared}
        ></ia-expandable-search-bar>

        <div class="search-results-info">
          <!--
            Always rendered, so a screen reader is already watching it by the
            time the text changes. A live region added to the page with its
            text already in place is not announced.
          -->
          <div class="sr-only" role="status">${this.searchStatusMessage}</div>

          ${this.isSearching?c`<ia-status-indicator
                mode="loading"
                loadingTitle=${l("Searching the transcript")}
              ></ia-status-indicator>`:this.searchOutcomeTemplate}
        </div>
      </div>
    `}get searchOutcomeTemplate(){if(this.searchTerm.length===0||!this.searchResultsTranscript)return v;const e=this.searchResults.length;return e===0?c`
        <div class="no-search-results-message" aria-hidden="true">
          ${l("No search results.")}
        </div>
      `:c`
      <ia-search-results-switcher
        .numberOfResults=${e}
        @searchResultIndexChanged=${this.handleSearchResultIndexChanged}
      ></ia-search-results-switcher>
    `}get searchStatusMessage(){if(this.isSearching)return l("Searching the transcript");if(this.searchTerm.length===0||!this.searchResultsTranscript)return"";const e=this.searchResults.length;return e===0?l("No search results."):l(R`${e} search results`)}get currentTranscript(){return this.searchResultsTranscript??this.transcriptConfig}get transcriptEntries(){return this.currentTranscript?.entries??[]}get searchResults(){return this.searchResultsTranscript?.searchResults??[]}get audioSources(){return this.config?.audioSources??[]}get quickSearches(){return(this.config?.quickSearches??[]).map(e=>({displayText:e}))}get musicEntries(){return this.transcriptEntries.filter(e=>e.isMusic)}get zonesOfSilence(){return this.duration===0?[]:this.musicEntries.map(e=>({startPercent:e.start/this.duration*100,endPercent:e.end/this.duration*100}))}get musicZones(){return this.musicEntries.map(e=>({start:e.start,end:e.end}))}get sectionMarkerPercentages(){const e=[0];return this.zonesOfSilence.forEach(t=>{e.push(t.startPercent,t.endPercent)}),e.push(100),e}updated(e){e.has("searchResultsTranscript")&&this.resetSearchResultPosition(),e.has("searchHandler")&&this.searchTerm&&this.executeSearch(this.searchTerm),e.has("currentTime")&&(this.dispatchEvent(new CustomEvent(a.CurrentTimeChanged,{detail:{currentTime:this.currentTime}})),this.skipMusicSections&&this.skipMusicZone())}handleTimeChange(e){const{currentTime:t}=e.detail;t!==void 0&&(this.currentTime=t,this.percentComplete=this.duration>0?t/this.duration*100:0)}handleDurationChange(e){const{duration:t}=e.detail;Number.isFinite(t)&&(this.duration=t)}handlePlaybackRateChange(e){const{playbackRate:t}=e.detail;t!==void 0&&(this.playbackRate=t,this.dispatchEvent(new CustomEvent(a.PlaybackRateChanged,{detail:{playbackRate:t}})))}handleVolumeChange(e){const{volume:t}=e.detail;t!==void 0&&(this.volume=t,this.dispatchEvent(new CustomEvent("volumeChanged",{detail:{volume:t}})))}handleBackButton(){this.audioElement?.seekBy(-S),this.dispatchEvent(new Event(a.JumpBackButtonPressed))}handleForwardButton(){this.audioElement?.seekBy(S),this.dispatchEvent(new Event(a.JumpForwardButtonPressed))}handlePlayPauseButton(){this.isPlaying=!this.isPlaying,this.isPlaying?this.audioElement?.play():this.audioElement?.pause(),this.dispatchEvent(new CustomEvent(a.PlayPauseButtonPressed,{detail:{isPlaying:this.isPlaying}}))}handleNextSectionButton(){const e=this.sectionMarkerPercentages.filter(t=>t>this.percentComplete+m);this.seekToSectionBoundary(e,Math.min,m),this.dispatchEvent(new Event(a.NextSectionButtonPressed))}handlePrevSectionButton(){const e=this.sectionMarkerPercentages.filter(t=>t<this.percentComplete-m);this.seekToSectionBoundary(e,Math.max,-m),this.dispatchEvent(new Event(a.PrevSectionButtonPressed))}seekToSectionBoundary(e,t,i){if(e.length===0)return;const o=t(...e);this.audioElement?.seekTo(this.duration*(o/100)+i)}handleScrub(e){const t=e.detail.value;if(t===void 0)return;const i=this.duration*(t/100);this.currentTime=i,this.percentComplete=t,this.audioElement?.seekTo(i),this.dispatchEvent(new CustomEvent(a.TimeChangedFromScrub,{detail:{newTime:i}}))}handleTranscriptEntrySelected(e){const{entry:t}=e.detail;t&&(this.currentTime=t.start,this.audioElement?.seekTo(t.start),this.audioElement?.play(),this.dispatchEvent(new CustomEvent(a.TranscriptEntrySelected,{detail:{newTime:t.start}})))}handleSearchInput(e){const{value:t}=e.detail;t!==void 0&&(this.searchTerm=t,t.length===0&&(this.searchResultsTranscript=void 0,this.latestSearchId+=1,this.isSearching=!1,this.resetSearchResultPosition()),this.emitSearchTermChanged(t))}handleSearchSubmitted(e){const{value:t}=e.detail;t&&this.executeSearch(t)}handleQuickSearchSelected(e){const t=e.detail.quickSearchEntry?.displayText;t&&(this.emitSearchTermChanged(t),this.executeSearch(t))}handleSearchCleared(){this.searchTerm="",this.searchResultsTranscript=void 0,this.latestSearchId+=1,this.isSearching=!1,this.dispatchEvent(new Event(a.SearchCleared)),this.emitSearchTermChanged(""),this.resetSearchResultPosition()}async executeSearch(e){if(!this.searchHandler||e.length<N){this.searchResultsTranscript=void 0;return}this.searchTerm=e,this.isSearching=!0,this.dispatchEvent(new Event(a.SearchExecuted)),this.latestSearchId+=1;const t=this.latestSearchId;try{const i=await this.searchHandler.search(e);if(t!==this.latestSearchId)return;this.searchResultsTranscript=i}catch{if(t!==this.latestSearchId)return;this.searchResultsTranscript=void 0,this.dispatchEvent(new Event(a.SearchFailed))}finally{t===this.latestSearchId&&(this.isSearching=!1)}}handleSearchResultIndexChanged(e){const{searchResultIndex:t}=e.detail;t===void 0||!this.transcriptView||(this.transcriptView.selectedSearchResultIndex=t,this.transcriptView.scrollToSelectedSearchResult(),this.dispatchEvent(new CustomEvent(a.HighlightedSearchResultChanged,{detail:{searchResultIndex:t}})))}resetSearchResultPosition(){this.transcriptView&&(this.transcriptView.selectedSearchResultIndex=0),this.searchResultsSwitcher&&(this.searchResultsSwitcher.currentResultIndex=0)}emitSearchTermChanged(e){this.dispatchEvent(new CustomEvent(a.SearchTermChanged,{detail:{searchTerm:e}}))}playbackPaused(){this.isPlaying=!1,this.dispatchEvent(new Event(a.PlaybackPaused))}playbackStarted(){this.isPlaying=!0,this.dispatchEvent(new Event(a.PlaybackStarted))}canPlay(){this.dispatchEvent(new Event(a.CanPlay))}skipMusicZone(){const e=this.musicZones.find(t=>this.currentTime>t.start&&this.currentTime<t.end);e&&this.audioElement?.seekTo(e.end+m)}static get styles(){return x`
      :host {
        --radio-player-title-color--: var(
          --ia-theme-radio-player-title-color,
          #fff
        );
        --radio-player-title-font--: var(
          --ia-theme-radio-player-title-font,
          1.5em sans-serif
        );
        --radio-player-date-color--: var(
          --ia-theme-radio-player-date-color,
          #fff
        );
        --radio-player-date-font--: var(
          --ia-theme-radio-player-date-font,
          1em sans-serif
        );
        --radio-player-logo-max-height--: var(
          --ia-theme-radio-player-logo-max-height,
          8rem
        );
        --radio-player-waveform-height--: var(
          --ia-theme-radio-player-waveform-height,
          5rem
        );
      }

      section[role='main'] {
        display: grid;
        grid-gap: 0.5rem;
      }

      ia-status-indicator {
        --ia-theme-icon-width: 1.5em;
        --ia-theme-primary-text-color: #999;

        display: block;
        margin: auto;
      }

      /* mobile view */
      @media (max-width: 770px) {
        section[role='main'] {
          grid-template-columns: 25% 1fr;
          grid-template-areas:
            'collection-logo title-date'
            'waveform-scrubber waveform-scrubber'
            'playback-controls playback-controls'
            'search-section search-section'
            'transcript-container transcript-container';
        }

        .date {
          text-align: left;
        }

        ia-transcript-view {
          --ia-theme-transcript-time-display: none;
        }

        ia-playback-controls {
          width: 75%;
          margin: auto;
        }

        .search-section {
          width: 75%;
          margin: auto;
        }
      }

      /* wide view */
      @media (min-width: 770px) {
        section[role='main'] {
          grid-template-columns: 192px 0 250px 1fr;
          grid-template-areas:
            'title-date title-date title-date title-date'
            'collection-logo . playback-controls waveform-scrubber'
            'search-section transcript-container transcript-container transcript-container';
        }

        .title-date {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }

        ia-transcript-view {
          --ia-theme-transcript-time-display: block;
        }
      }

      .title-date {
        grid-area: title-date;
      }

      .title {
        color: var(--radio-player-title-color--);
        font: var(--radio-player-title-font--);
      }

      .date {
        color: var(--radio-player-date-color--);
        font: var(--radio-player-date-font--);
      }

      ia-waveform-progress {
        width: 100%;
        height: var(--radio-player-waveform-height--);
      }

      ia-playback-controls {
        grid-area: playback-controls;
      }

      .transcript-container {
        grid-area: transcript-container;
      }

      ia-transcript-view {
        max-width: 600px;
        display: block;
      }

      .collection-logo {
        width: 100%;
        max-height: var(--radio-player-logo-max-height--);
        object-fit: contain;
        grid-area: collection-logo;
        align-self: center;
      }

      .waveform-scrubber-container {
        width: 100%;
        height: 100%;
        grid-area: waveform-scrubber;
      }

      .search-section {
        grid-area: search-section;
      }

      .search-results-info {
        margin-top: 0.5em;
      }

      ia-expandable-search-bar {
        display: block;
        margin: auto;
      }

      .no-search-results-message {
        text-align: center;
      }

      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `}};s([h({type:Object})],r.prototype,"config",2);s([h({type:Object})],r.prototype,"searchHandler",2);s([h({type:Object})],r.prototype,"transcriptConfig",2);s([h({type:Object})],r.prototype,"searchResultsTranscript",2);s([h({type:Number})],r.prototype,"currentTime",2);s([h({type:String})],r.prototype,"searchTerm",2);s([h({type:Boolean})],r.prototype,"skipMusicSections",2);s([h({type:Boolean})],r.prototype,"showMusicZones",2);s([p()],r.prototype,"percentComplete",2);s([p()],r.prototype,"isPlaying",2);s([p()],r.prototype,"duration",2);s([p()],r.prototype,"playbackRate",2);s([p()],r.prototype,"volume",2);s([p()],r.prototype,"isSearching",2);s([y("ia-audio-element")],r.prototype,"audioElement",2);s([y("ia-transcript-view")],r.prototype,"transcriptView",2);s([y("ia-search-results-switcher")],r.prototype,"searchResultsSwitcher",2);r=s([T("ia-radio-player"),C()],r);export{r as IARadioPlayer};
