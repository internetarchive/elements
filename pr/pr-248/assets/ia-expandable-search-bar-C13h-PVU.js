import{w as b,n as h,c as v,i as g,b as u,l as f,a as m,m as l,e as y}from"./index-DNduiF-n.js";import{l as w}from"./localized-decorator-CM96TQ1O.js";import"./site-CvOA4jER.js";const x=b`
<svg
  height="12"
  viewBox="0 0 12 12"
  width="12"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <g fill="none" fill-rule="evenodd">
    <circle cx="6" cy="6" r="6" class="clear-disc" />
    <g class="clear-cross" stroke-linecap="round">
      <path d="m3.375 3.375 5.18412641 5.18412641" />
      <path
        d="m3.375 3.375 5.18412641 5.18412641"
        transform="matrix(-1 0 0 1 12 0)"
      />
    </g>
  </g>
</svg>
`,S=b`
<svg
  height="9"
  viewBox="0 0 19 9"
  width="19"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <path
    d="m1 1 9 7 8-7"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
  />
</svg>
`,q=b`
<svg
  height="14"
  viewBox="0 0 14 14"
  width="14"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <path
    d="m5.17668106 0c-2.859002 0-5.17668106 2.31767906-5.17668106 5.17668106 0 2.85900201 2.31767906 5.17668104 5.17668106 5.17668104.98756168.0210349 1.96052598-.240917 2.80403558-.75493263l4.09820586 4.20605333 1.7255603-1.7255603-4.20605333-4.09820586c.51401563-.8435096.77596753-1.8164739.75493263-2.80403558 0-2.859002-2.31767903-5.17668106-5.17668104-5.17668106m0 1.72556035c1.90600134 0 3.45112071 1.54511938 3.45112071 3.45112071 0 1.90600134-1.54511937 3.45112071-3.45112071 3.45112071-1.90600133 0-3.45112071-1.54511937-3.45112071-3.45112071 0-1.90600133 1.54511938-3.45112071 3.45112071-3.45112071"
    fill="currentColor"
  />
</svg>
`;var $=Object.defineProperty,z=Object.getOwnPropertyDescriptor,k=(e,r,s,t)=>{for(var a=t>1?void 0:t?z(r,s):r,n=e.length-1,o;n>=0;n--)(o=e[n])&&(a=(t?o(r,s,a):o(a))||a);return t&&a&&$(r,s,a),a};const I={SearchTermSelected:"searchTermSelected"};let p=class extends g{constructor(){super(...arguments),this.quickSearches=[]}render(){return u`
      <ul>
        ${this.quickSearches.map((e,r)=>u`
            <li>
              <button
                type="button"
                data-quick-search-index=${r}
                @click=${this.selectQuickSearch}
              >
                ${e.displayText}
              </button>
            </li>
          `)}
      </ul>
    `}selectQuickSearch(e){const{quickSearchIndex:r}=e.currentTarget.dataset;if(r===void 0)return;const s=this.quickSearches[parseInt(r,10)];s&&this.dispatchEvent(new CustomEvent(I.SearchTermSelected,{detail:{searchEntry:s},bubbles:!0,composed:!0}))}static get styles(){return[f,m`
        :host {
          --quick-search-list-padding--: var(
            --ia-theme-quick-search-list-padding,
            0 0 0.5em 0
          );
          --quick-search-list-item-padding--: var(
            --ia-theme-quick-search-list-item-padding,
            0.5em 0 0 0
          );
          --quick-search-link-color--: var(
            --ia-theme-quick-search-link-color,
            var(--ia-color-text-inverse-link--)
          );
          --quick-search-link-decoration--: var(
            --ia-theme-quick-search-link-decoration,
            none
          );
        }

        ul {
          padding: var(--quick-search-list-padding--);
          margin: 0;
          list-style: none;
        }

        ul li {
          padding: var(--quick-search-list-item-padding--);
          margin: 0;
          display: block;
        }

        /*
        A button rather than a link, since picking an entry runs a search in
        place rather than navigating. Stripped back so it reads as plain text
        while staying focusable and keyboard-operable.
      */
        ul li button {
          display: block;
          width: 100%;
          padding: 0;
          border: none;
          background: none;
          font: inherit;
          text-align: left;
          color: var(--quick-search-link-color--);
          text-decoration: var(--quick-search-link-decoration--);
          cursor: pointer;
        }
      `]}};k([h({type:Array})],p.prototype,"quickSearches",2);p=k([v("ia-quick-search")],p);var E=Object.defineProperty,O=Object.getOwnPropertyDescriptor,c=(e,r,s,t)=>{for(var a=t>1?void 0:t?O(r,s):r,n=e.length-1,o;n>=0;n--)(o=e[n])&&(a=(t?o(r,s,a):o(a))||a);return t&&a&&E(r,s,a),a};const d={InputChange:"inputchange",EnterKeyPressed:"enterKeyPressed",SearchCleared:"searchCleared",QuickSearchSelected:"quickSearchSelected"};let i=class extends g{constructor(){super(...arguments),this.isOpen=!1,this.showsDisclosure=!1,this.searchTerm="",this.quickSearches=[],this.enterWentDownOnInput=!1}render(){return u`
      <div
        class="container ${this.isOpen?"is-open":""} ${this.showsDisclosure?"shows-disclosure":""}"
      >
        <div class="search-bar ${this.searchTerm===""?"":"is-searching"}">
          <div class="magnifier-container endcap">${q}</div>

          <input
            id="search-input"
            type="text"
            aria-label=${this.label??l("Search")}
            placeholder=${this.placeholder??l("Search")}
            .value=${this.searchTerm}
            @input=${this.handleInput}
            @keydown=${this.handleKeyDown}
            @keyup=${this.handleKeyUp}
          />

          <div class="clear-search-container endcap">
            <button
              id="clear-search-button"
              type="button"
              aria-label=${l("Clear search")}
              @click=${this.clearSearch}
            >
              ${x}
            </button>
          </div>

          <div class="disclosure-container endcap">
            <button
              id="disclosure-button"
              type="button"
              aria-label=${l("Toggle quick search")}
              aria-expanded=${this.isOpen}
              @click=${this.toggleDisclosure}
            >
              ${S}
            </button>
          </div>
        </div>

        <div class="quick-search">
          <ia-quick-search
            .quickSearches=${this.quickSearches}
            @searchTermSelected=${this.quickSearchSelected}
          ></ia-quick-search>
        </div>
      </div>
    `}updated(e){!e.has("searchTerm")||!this.searchInput||(this.searchInput.value=this.searchTerm)}handleInput(){this.searchInput&&(this.searchTerm=this.searchInput.value,this.dispatchEvent(new CustomEvent(d.InputChange,{detail:{value:this.searchTerm}})))}handleKeyDown(e){e.key==="Enter"&&(this.enterWentDownOnInput=!0)}handleKeyUp(e){e.key==="Enter"&&this.enterWentDownOnInput&&(this.enterWentDownOnInput=!1,this.dispatchEvent(new CustomEvent(d.EnterKeyPressed,{detail:{value:this.searchTerm}})))}clearSearch(){this.searchTerm="",this.searchInput?.focus(),this.dispatchEvent(new Event(d.SearchCleared))}quickSearchSelected(e){const r=e.detail.searchEntry;this.searchTerm=r.displayText,this.dispatchEvent(new CustomEvent(d.QuickSearchSelected,{detail:{quickSearchEntry:r}})),this.enterWentDownOnInput=!1,this.searchInput?.focus(),this.isOpen=!1}toggleDisclosure(){this.isOpen=!this.isOpen}static get styles(){return[f,m`
        :host {
          --search-bar-background-color--: var(
            --ia-theme-search-bar-background-color,
            var(--ia-color-surface-theater--)
          );
          --search-bar-text-color--: var(
            --ia-theme-search-bar-text-color,
            var(--ia-color-text-inverse--)
          );
          --search-bar-font-size--: var(--ia-theme-search-bar-font-size, 1em);
          --search-bar-border--: var(
            --ia-theme-search-bar-border,
            var(--ia-size-border-width--) solid var(--ia-color-text-inverse--)
          );
          --search-bar-min-width--: var(--ia-theme-search-bar-min-width, 5em);
          --search-bar-max-expansion-height--: var(
            --ia-theme-search-bar-max-expansion-height,
            150px
          );
          --search-bar-clear-disc-color--: var(
            --ia-theme-search-bar-clear-disc-color,
            var(--ia-color-text-inverse--)
          );
          --search-bar-clear-cross-color--: var(
            --ia-theme-search-bar-clear-cross-color,
            var(--ia-color-surface-theater--)
          );

          color: var(--search-bar-text-color--);
        }

        .container {
          position: relative;
        }

        .search-bar {
          display: flex;
          justify-content: flex-start;
        }

        .endcap {
          display: flex;
          justify-content: center;
          align-items: center;
          height: calc(var(--search-bar-font-size--) * 2);
          border: var(--search-bar-border--);
          padding: 0 calc(var(--search-bar-font-size--) / 2);
        }

        .endcap svg {
          height: var(--search-bar-font-size--);
          width: var(--search-bar-font-size--);
        }

        .clear-disc {
          fill: var(--search-bar-clear-disc-color--);
        }

        .clear-cross {
          stroke: var(--search-bar-clear-cross-color--);
        }

        .clear-search-container {
          border-left: 0;
          border-radius: 0 var(--search-bar-font-size--)
            var(--search-bar-font-size--) 0;
        }

        .search-bar.is-searching .clear-search-container {
          padding: 0 calc(var(--search-bar-font-size--) / 2) 0 0;
        }

        .search-bar.is-searching .clear-search-container button {
          display: block;
        }

        .clear-search-container button {
          display: none;
        }

        .magnifier-container {
          border-radius: var(--search-bar-font-size--) 0 0
            var(--search-bar-font-size--);
          border-right: 0;
        }

        .container.is-open .magnifier-container {
          border-radius: var(--search-bar-font-size--) 0 0 0;
        }

        .container.shows-disclosure .clear-search-container {
          border-radius: 0;
          border-right: 0;
        }

        .disclosure-container {
          border-radius: 0 var(--search-bar-font-size--)
            var(--search-bar-font-size--) 0;
          display: none;
        }

        .container.shows-disclosure .disclosure-container {
          display: flex;
        }

        .container.is-open .disclosure-container {
          border-radius: 0 var(--search-bar-font-size--) 0 0;
        }

        .disclosure-container button {
          border: 0;
          background: none;
        }

        #search-input {
          border-top: var(--search-bar-border--);
          border-bottom: var(--search-bar-border--);
          border-left: 0;
          border-right: 0;
          border-radius: 0;
          background-color: var(--search-bar-background-color--);
          color: var(--search-bar-text-color--);
          padding: 0;
          margin: 0;
          font-size: var(--search-bar-font-size--);
          flex: 1 1 auto;
          min-width: var(--search-bar-min-width--);
        }

        #search-input:focus {
          outline: none;
        }

        /* The ring in its dark-surface color, over the border and inside the
           edge, like every text field. */
        #search-input:focus-visible {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus-inverse--);
          outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        }

        .quick-search {
          border-radius: 0 0 var(--search-bar-font-size--)
            var(--search-bar-font-size--);
          display: none;
          position: absolute;
          left: 0;
          right: 0;
          background-color: var(--search-bar-background-color--);
          z-index: 1;
          max-height: var(--search-bar-max-expansion-height--);
          overflow-y: auto;
          scrollbar-width: none;
          padding: 0 calc(var(--search-bar-font-size--) / 2);
        }

        .quick-search::-webkit-scrollbar {
          display: none;
        }

        .container.is-open.shows-disclosure .quick-search {
          border: var(--search-bar-border--);
          border-top: 0;
          display: block;
        }

        button {
          background: none;
          border: none;
          margin: 0;
          padding: 0;
          color: inherit;
          cursor: pointer;
        }
      `]}};c([h({type:Boolean})],i.prototype,"isOpen",2);c([h({type:Boolean})],i.prototype,"showsDisclosure",2);c([h({type:String})],i.prototype,"searchTerm",2);c([h({type:Array})],i.prototype,"quickSearches",2);c([h({type:String})],i.prototype,"placeholder",2);c([h({type:String})],i.prototype,"label",2);c([y("#search-input")],i.prototype,"searchInput",2);i=c([v("ia-expandable-search-bar"),w()],i);export{i as IAExpandableSearchBar};
