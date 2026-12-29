import{w,n as h,c as T,i as x,m as l,b as c,s as P,l as R,a as k,r as p,A as v,e as y}from"./index-DkCRJfCU.js";import{l as C}from"./localized-decorator-Dow6W2Yn.js";import{P as f}from"./ia-playback-controls-BHStrAAR.js";import"./ia-audio-element-CKC9CvTM.js";import"./ia-expandable-search-bar-B2CugdCe.js";import"./ia-scrubber-bar-BciKWFL8.js";import"./ia-status-indicator-DHhCzlxr.js";import"./ia-transcript-view-RBpZwUL0.js";import"./ia-waveform-progress-0sxPMfpE.js";import"./site-CvOA4jER.js";import"./scrubber-previous-section-5RsykoDb.js";import"./mediatype-web-B0wwysdj.js";import"./if-defined-C8HGGxie.js";const E=w`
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
`,$=w`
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
`;var I=Object.defineProperty,B=Object.getOwnPropertyDescriptor,b=(e,t,i,o)=>{for(var n=o>1?void 0:o?B(t,i):t,u=e.length-1,d;u>=0;u--)(d=e[u])&&(n=(o?d(t,i,n):d(n))||n);return o&&n&&I(t,i,n),n};const O={SearchResultIndexChanged:"searchResultIndexChanged"};let g=class extends x{constructor(){super(...arguments),this.numberOfResults=0,this.currentResultIndex=0}render(){return c`
      <div class="container">
        <button
          id="previous-button"
          type="button"
          aria-label=${l("Previous search result")}
          @click=${this.goToPreviousResult}
        >
          ${$}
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
          ${E}
        </button>
      </div>

      <!--
        The counter above is two bare numbers, which say nothing on their own.
        This says what they mean, and being a live region it is announced each
        time the reader moves between results.
      -->
      <div class="sr-only" role="status">${this.positionLabel}</div>
    `}updated(e){e.has("numberOfResults")&&(this.currentResultIndex=0)}goToPreviousResult(){this.currentResultIndex=this.currentResultIndex<1?this.numberOfResults-1:this.currentResultIndex-1,this.emitSearchResultIndexChanged()}goToNextResult(){this.currentResultIndex=this.currentResultIndex===this.numberOfResults-1?0:this.currentResultIndex+1,this.emitSearchResultIndexChanged()}get positionLabel(){const e=this.currentResultIndex+1,t=this.numberOfResults;return l(P`Search result ${e} of ${t}`)}emitSearchResultIndexChanged(){this.dispatchEvent(new CustomEvent(O.SearchResultIndexChanged,{detail:{searchResultIndex:this.currentResultIndex}}))}static get styles(){return[R,k`
        :host {
          --search-switcher-color--: var(
            --ia-theme-search-switcher-color,
            var(--ia-color-text-inverse--)
          );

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
      `]}};b([h({type:Number})],g.prototype,"numberOfResults",2);b([h({type:Number})],g.prototype,"currentResultIndex",2);g=b([T("ia-search-results-switcher"),C()],g);var M=Object.defineProperty,N=Object.getOwnPropertyDescriptor,a=(e,t,i,o)=>{for(var n=o>1?void 0:o?N(t,i):t,u=e.length-1,d;u>=0;u--)(d=e[u])&&(n=(o?d(t,i,n):d(n))||n);return o&&n&&M(t,i,n),n};const s={CanPlay:"canplay",CurrentTimeChanged:"currentTimeChanged",HighlightedSearchResultChanged:"highlightedSearchResultChanged",JumpBackButtonPressed:"jumpBackButtonPressed",JumpForwardButtonPressed:"jumpForwardButtonPressed",NextSectionButtonPressed:"nextSectionButtonPressed",PlaybackPaused:"playbackPaused",PlaybackRateChanged:"playbackRateChanged",PlaybackStarted:"playbackStarted",PlayPauseButtonPressed:"playPauseButtonPressed",PrevSectionButtonPressed:"prevSectionButtonPressed",SearchCleared:"searchCleared",SearchExecuted:"searchExecuted",SearchFailed:"searchFailed",SearchTermChanged:"searchTermChanged",TimeChangedFromScrub:"timeChangedFromScrub",TranscriptEntrySelected:"transcriptEntrySelected"},S=10,_=2,m=.1;let r=class extends x{constructor(){super(...arguments),this.currentTime=0,this.searchTerm="",this.skipMusicSections=!1,this.showMusicZones=!1,this.percentComplete=0,this.isPlaying=!1,this.duration=0,this.playbackRate=1,this.volume=1,this.isSearching=!1,this.latestSearchId=0}render(){return c`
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
        .playbackMode=${this.isPlaying?f.playing:f.paused}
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
    `}get searchStatusMessage(){if(this.isSearching)return l("Searching the transcript");if(this.searchTerm.length===0||!this.searchResultsTranscript)return"";const e=this.searchResults.length;return e===0?l("No search results."):l(P`${e} search results`)}get currentTranscript(){return this.searchResultsTranscript??this.transcriptConfig}get transcriptEntries(){return this.currentTranscript?.entries??[]}get searchResults(){return this.searchResultsTranscript?.searchResults??[]}get audioSources(){return this.config?.audioSources??[]}get quickSearches(){return(this.config?.quickSearches??[]).map(e=>({displayText:e}))}get musicEntries(){return this.transcriptEntries.filter(e=>e.isMusic)}get zonesOfSilence(){return this.duration===0?[]:this.musicEntries.map(e=>({startPercent:e.start/this.duration*100,endPercent:e.end/this.duration*100}))}get musicZones(){return this.musicEntries.map(e=>({start:e.start,end:e.end}))}get sectionMarkerPercentages(){const e=[0];return this.zonesOfSilence.forEach(t=>{e.push(t.startPercent,t.endPercent)}),e.push(100),e}updated(e){e.has("searchResultsTranscript")&&this.resetSearchResultPosition(),e.has("searchHandler")&&this.searchTerm&&this.executeSearch(this.searchTerm),e.has("currentTime")&&(this.dispatchEvent(new CustomEvent(s.CurrentTimeChanged,{detail:{currentTime:this.currentTime}})),this.skipMusicSections&&this.skipMusicZone())}handleTimeChange(e){const{currentTime:t}=e.detail;t!==void 0&&(this.currentTime=t,this.percentComplete=this.duration>0?t/this.duration*100:0)}handleDurationChange(e){const{duration:t}=e.detail;Number.isFinite(t)&&(this.duration=t)}handlePlaybackRateChange(e){const{playbackRate:t}=e.detail;t!==void 0&&(this.playbackRate=t,this.dispatchEvent(new CustomEvent(s.PlaybackRateChanged,{detail:{playbackRate:t}})))}handleVolumeChange(e){const{volume:t}=e.detail;t!==void 0&&(this.volume=t,this.dispatchEvent(new CustomEvent("volumeChanged",{detail:{volume:t}})))}handleBackButton(){this.audioElement?.seekBy(-S),this.dispatchEvent(new Event(s.JumpBackButtonPressed))}handleForwardButton(){this.audioElement?.seekBy(S),this.dispatchEvent(new Event(s.JumpForwardButtonPressed))}handlePlayPauseButton(){this.isPlaying=!this.isPlaying,this.isPlaying?this.audioElement?.play():this.audioElement?.pause(),this.dispatchEvent(new CustomEvent(s.PlayPauseButtonPressed,{detail:{isPlaying:this.isPlaying}}))}handleNextSectionButton(){const e=this.sectionMarkerPercentages.filter(t=>t>this.percentComplete+m);this.seekToSectionBoundary(e,Math.min,m),this.dispatchEvent(new Event(s.NextSectionButtonPressed))}handlePrevSectionButton(){const e=this.sectionMarkerPercentages.filter(t=>t<this.percentComplete-m);this.seekToSectionBoundary(e,Math.max,-m),this.dispatchEvent(new Event(s.PrevSectionButtonPressed))}seekToSectionBoundary(e,t,i){if(e.length===0)return;const o=t(...e);this.audioElement?.seekTo(this.duration*(o/100)+i)}handleScrub(e){const t=e.detail.value;if(t===void 0)return;const i=this.duration*(t/100);this.currentTime=i,this.percentComplete=t,this.audioElement?.seekTo(i),this.dispatchEvent(new CustomEvent(s.TimeChangedFromScrub,{detail:{newTime:i}}))}handleTranscriptEntrySelected(e){const{entry:t}=e.detail;t&&(this.currentTime=t.start,this.audioElement?.seekTo(t.start),this.audioElement?.play(),this.dispatchEvent(new CustomEvent(s.TranscriptEntrySelected,{detail:{newTime:t.start}})))}handleSearchInput(e){const{value:t}=e.detail;t!==void 0&&(this.searchTerm=t,t.length===0&&(this.searchResultsTranscript=void 0,this.latestSearchId+=1,this.isSearching=!1,this.resetSearchResultPosition()),this.emitSearchTermChanged(t))}handleSearchSubmitted(e){const{value:t}=e.detail;t&&this.executeSearch(t)}handleQuickSearchSelected(e){const t=e.detail.quickSearchEntry?.displayText;t&&(this.emitSearchTermChanged(t),this.executeSearch(t))}handleSearchCleared(){this.searchTerm="",this.searchResultsTranscript=void 0,this.latestSearchId+=1,this.isSearching=!1,this.dispatchEvent(new Event(s.SearchCleared)),this.emitSearchTermChanged(""),this.resetSearchResultPosition()}async executeSearch(e){if(!this.searchHandler||e.length<_){this.searchResultsTranscript=void 0;return}this.searchTerm=e,this.isSearching=!0,this.dispatchEvent(new Event(s.SearchExecuted)),this.latestSearchId+=1;const t=this.latestSearchId;try{const i=await this.searchHandler.search(e);if(t!==this.latestSearchId)return;this.searchResultsTranscript=i}catch{if(t!==this.latestSearchId)return;this.searchResultsTranscript=void 0,this.dispatchEvent(new Event(s.SearchFailed))}finally{t===this.latestSearchId&&(this.isSearching=!1)}}handleSearchResultIndexChanged(e){const{searchResultIndex:t}=e.detail;t===void 0||!this.transcriptView||(this.transcriptView.selectedSearchResultIndex=t,this.transcriptView.scrollToSelectedSearchResult(),this.dispatchEvent(new CustomEvent(s.HighlightedSearchResultChanged,{detail:{searchResultIndex:t}})))}resetSearchResultPosition(){this.transcriptView&&(this.transcriptView.selectedSearchResultIndex=0),this.searchResultsSwitcher&&(this.searchResultsSwitcher.currentResultIndex=0)}emitSearchTermChanged(e){this.dispatchEvent(new CustomEvent(s.SearchTermChanged,{detail:{searchTerm:e}}))}playbackPaused(){this.isPlaying=!1,this.dispatchEvent(new Event(s.PlaybackPaused))}playbackStarted(){this.isPlaying=!0,this.dispatchEvent(new Event(s.PlaybackStarted))}canPlay(){this.dispatchEvent(new Event(s.CanPlay))}skipMusicZone(){const e=this.musicZones.find(t=>this.currentTime>t.start&&this.currentTime<t.end);e&&this.audioElement?.seekTo(e.end+m)}static get styles(){return[R,k`
        :host {
          --radio-player-title-color--: var(
            --ia-theme-radio-player-title-color,
            var(--ia-color-text-inverse--)
          );
          --radio-player-title-font--: var(
            --ia-theme-radio-player-title-font,
            1.5em var(--ia-font-family-base--)
          );
          --radio-player-date-color--: var(
            --ia-theme-radio-player-date-color,
            var(--ia-color-text-inverse--)
          );
          --radio-player-date-font--: var(
            --ia-theme-radio-player-date-font,
            1em var(--ia-font-family-base--)
          );
          --radio-player-logo-max-height--: var(
            --ia-theme-radio-player-logo-max-height,
            calc(80 * var(--ia-unit, 1px))
          );
          --radio-player-waveform-height--: var(
            --ia-theme-radio-player-waveform-height,
            calc(50 * var(--ia-unit, 1px))
          );
        }

        section[role='main'] {
          display: grid;
          grid-gap: var(--ia-space-1--);
        }

        ia-status-indicator {
          --ia-theme-icon-width: 1.5em;
          --ia-color-text-primary: var(--ia-color-text-inverse-tertiary--);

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
      `]}};a([h({type:Object})],r.prototype,"config",2);a([h({type:Object})],r.prototype,"searchHandler",2);a([h({type:Object})],r.prototype,"transcriptConfig",2);a([h({type:Object})],r.prototype,"searchResultsTranscript",2);a([h({type:Number})],r.prototype,"currentTime",2);a([h({type:String})],r.prototype,"searchTerm",2);a([h({type:Boolean})],r.prototype,"skipMusicSections",2);a([h({type:Boolean})],r.prototype,"showMusicZones",2);a([p()],r.prototype,"percentComplete",2);a([p()],r.prototype,"isPlaying",2);a([p()],r.prototype,"duration",2);a([p()],r.prototype,"playbackRate",2);a([p()],r.prototype,"volume",2);a([p()],r.prototype,"isSearching",2);a([y("ia-audio-element")],r.prototype,"audioElement",2);a([y("ia-transcript-view")],r.prototype,"transcriptView",2);a([y("ia-search-results-switcher")],r.prototype,"searchResultsSwitcher",2);r=a([T("ia-radio-player"),C()],r);export{r as IARadioPlayer};
