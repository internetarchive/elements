import{i as v,A as h,b as d,m as s,a as b,t as w,n as i,e as g,c as f}from"./index-DNduiF-n.js";import{l as y}from"./localized-decorator-CM96TQ1O.js";import{_ as m}from"./mediatype-web-DDOswMJI.js";import"./ia-clearable-text-input-CYJQVckA.js";import"./ia-dropdown-C93CSpw8.js";import"./ia-status-indicator-5NFExYji.js";import"./site-CvOA4jER.js";import"./query-assigned-elements-CbuvfRpW.js";import"./when-CI7b_ccM.js";var x=Object.defineProperty,C=Object.getOwnPropertyDescriptor,a=(o,e,l,n)=>{for(var t=n>1?void 0:n?C(e,l):e,c=o.length-1,p;c>=0;c--)(p=o[c])&&(t=(n?p(e,l,t):p(t))||t);return n&&t&&x(e,l,t),t};const u={CategoryChanged:"categoryChanged",SearchRequested:"searchRequested"};let r=class extends v{constructor(){super(...arguments),this.categories=[],this.useMobileView=!1,this.hideDropdown=!1,this.loading=!1}get resolvedCategory(){return this.selectedCategory??this.categories?.[0]?.id??""}render(){return d`
      <div id="container" part="container" role="search">
        <div
          id="main-bar"
          part="main-bar"
          class=${this.hideDropdown?"no-dropdown":h}
        >
          ${this.hideDropdown?h:this.dropdownTemplate}
          ${this.textBoxTemplate} ${this.searchButtonTemplate}
        </div>
      </div>
    `}willUpdate(o){if(o.has("selectedCategory")||o.has("categories")){const e=this.resolvedCategory;this.categoryDropdown&&this.categoryDropdown.selectedOption!==e&&(this.categoryDropdown.selectedOption=e)}}get dropdownTemplate(){return d`
      <ia-dropdown
        id="category-dropdown"
        part="category-dropdown"
        displayCaret
        includeSelectedOption
        closeOnSelect
        closeOnEscape
        closeOnBackdropClick
        openViaButton
        optionGroup=${s("search category")}
        .selectedOption=${this.resolvedCategory}
        .options=${this.categories}
        @optionSelected=${this.handleCategorySelected}
      >
        <span slot="dropdown-label" part="category-dropdown-label"
          >${this.selectedCategoryLabel}</span
        >
      </ia-dropdown>
    `}get textBoxTemplate(){return d`
      <ia-clearable-text-input
        id="search-input"
        part="search-input"
        .value=${this.spacedQuery}
        placeholder=${this.placeholder??s("Search")}
        clearButtonScreenReaderLabel=${s("Clear search query")}
        screenReaderLabel=${s("Search the Archive. Filters and Advanced Search available below.")}
        @clear=${this.searchFieldCleared}
        @submit=${this.handleSubmit}
      ></ia-clearable-text-input>
    `}get searchButtonTemplate(){return d`
      <button
        id="search-button"
        part="search-button"
        class=${this.loading?"loading":h}
        type="button"
        aria-label=${s("Search")}
        @click=${this.handleSubmit}
      >
        ${this.loading?d`<ia-status-indicator
              mode="loading"
              class="search-button-loading-icon"
            ></ia-status-indicator>`:m}
      </button>
    `}get selectedCategoryLabel(){return this.categories.find(e=>e.id===this.resolvedCategory)?.label??this.resolvedCategory}get spacedQuery(){return this.query?.replace(/\+/g," ")??""}searchFieldCleared(){this.query&&this.emitSearchRequested()}handleSubmit(){this.emitSearchRequested()}handleCategorySelected(o){const e=o.detail.option.id;e!==this.resolvedCategory&&(this.selectedCategory=e,setTimeout(()=>this.searchInput.focus()),this.dispatchEvent(new CustomEvent(u.CategoryChanged,{detail:e})))}emitSearchRequested(){this.dispatchEvent(new CustomEvent(u.SearchRequested,{detail:{query:this.searchInput.value,category:this.resolvedCategory}}))}static get styles(){const o=b`
      :host {
        --search-bar-height--: var(
          --search-bar-height,
          var(--ia-size-control-sm--)
        );
        --search-bar-width--: var(--search-bar-width, 300px);
        --search-bar-internal-padding--: var(--padding-sm, var(--ia-space-1--));
        --clear-button-offset--: var(--clear-button-offset, 0);
        /* While it would be nice to fall back to ia-dropdown's own default here by making this var
           fall back to "initial", older Safari versions don't support that keyword in a var() fallback.
           So instead we just restate ia-dropdown's current default 2 here as the fallback. */
        --dropdown-z-index--: var(--dropdown-z-index, 2);
      }

      #container {
        display: inline-block;
        width: var(--search-bar-width--);
      }

      #main-bar {
        display: flex;
        height: var(--search-bar-height--, var(--ia-size-control-sm--));
        flex: 1;
      }

      #category-dropdown {
        display: flex;
        flex-shrink: 0;
        height: 100%;
        box-sizing: border-box;

        background-color: var(--ia-color-surface-sunken--);
        border: var(--ia-size-border-width--) solid
          var(--ia-color-border-strong--);
        border-radius: var(--ia-radius-default--) 0 0 var(--ia-radius-default--);

        --dropdownMainButtonPadding: 0
          var(--search-bar-internal-padding--, var(--ia-space-1--));
        /* The trigger sits on the light sunken surface. */
        --dropdownFocusRingColor: var(--ia-color-border-focus--);
        --dropdownFocusBand: var(--ia-shadow-focus-band--);
        /* The open picker is the dark dropdown panel. */
        --dropdownBgColor: var(--ia-color-surface-inverse--);
        --dropdownTextColor: var(--ia-color-text-inverse--);
        --dropdownBorderColor: var(--ia-color-border-inverse--);
        --dropdownCaretColor: var(--ia-color-text-primary--);
        --dropdownHoverBgColor: var(--ia-color-hover-overlay-inverse--);
        --dropdownHoverTextColor: var(--ia-color-text-inverse--);
        --dropdownSelectedBgColor: var(--ia-color-selected-soft-fill-inverse--);
        --dropdownSelectedTextColor: var(--ia-color-text-inverse--);
        --dropdownWhiteSpace: nowrap;
        --dropdownOffsetTop: 2px;
        --caretHeight: var(--ia-size-icon-xs--);
        --caretWidth: var(--ia-size-icon-xs--);
        --caretPadding: 0 0 0 var(--ia-space-1--);
        --dropdownFontSize: inherit;
        --dropdownBorderRadius: var(--ia-radius-default--);
        --buttonSlotPaddingRight: 0;
        --dropdownTextAlign: left;
        --dropdownListZIndex: var(--dropdown-z-index--);
      }

      #category-dropdown:hover {
        background-color: var(--ia-color-border-subtle--);
      }

      #category-dropdown [slot='dropdown-label'] {
        color: var(--ia-color-text-primary--);
        font-size: var(--ia-font-size-md--);
        font-family: inherit;
        white-space: nowrap;
      }

      .no-dropdown #search-input {
        border-left: var(--ia-size-border-width--) solid
          var(--ia-color-border-strong--);
        border-radius: var(--ia-radius-default--) 0 0 var(--ia-radius-default--);
        overflow: hidden;
      }

      #search-input {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        border-top: var(--ia-size-border-width--) solid
          var(--ia-color-border-strong--);
        border-bottom: var(--ia-size-border-width--) solid
          var(--ia-color-border-strong--);
        font-size: inherit;

        --input-height: calc(var(--search-bar-height--) - 2px);
        --input-padding: 0
          var(--search-bar-internal-padding--, var(--ia-space-1--));
        --input-background-color: var(--ia-color-surface-raised--);
        /* Inside the border, so the picker and the submit don't hide it. */
        --input-focus-ring-offset: calc(-1 * var(--ia-size-focus-ring--));
        --input-border-radius: 0;
        --input-border-width: 0;
        --input-box-shadow: none;
        --input-font-size: auto;
        --clear-button-top: var(--clear-button-offset--, 0);
        --clear-button-right: 2px;
      }

      #search-button {
        appearance: none;
        box-sizing: border-box;
        border-radius: 0 var(--ia-radius-default--) var(--ia-radius-default--) 0;
        background-color: var(--ia-color-surface-raised--);
        border: var(--ia-size-border-width--) solid
          var(--ia-color-border-strong--);
        border-left: 0;
        padding: 0 var(--search-bar-internal-padding--, var(--ia-space-1--)) 0
          var(--ia-space-1--);
        min-width: var(--ia-size-control-sm--);
        height: 100%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      #search-button:hover {
        background-color: var(--ia-color-surface-sunken--);
      }

      #search-button:focus-visible {
        outline: var(--ia-size-focus-ring--) solid
          var(--ia-color-border-focus--);
        /* Inside the border, so the field beside it doesn't hide it. */
        outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        box-shadow: var(--ia-shadow-focus-band--);
      }

      #search-button svg {
        /* The live search icon's size, halfway between the 16px and 20px
           icon tokens, so neither one matches it. */
        width: 18px;
        height: 18px;
        color: var(--ia-color-text-primary--);
      }

      .search-button-loading-icon {
        --icon-width: var(--ia-size-icon-md--);
        margin-top: 2px;
      }
    `;return[w,o]}};a([i({type:String})],r.prototype,"query",2);a([i({type:Array})],r.prototype,"categories",2);a([i({type:String})],r.prototype,"selectedCategory",2);a([i({type:String})],r.prototype,"placeholder",2);a([i({type:Boolean})],r.prototype,"useMobileView",2);a([i({type:Boolean})],r.prototype,"hideDropdown",2);a([i({type:Boolean})],r.prototype,"loading",2);a([g("#search-input")],r.prototype,"searchInput",2);a([g("#category-dropdown")],r.prototype,"categoryDropdown",2);r=a([f("ia-dropdown-search-bar"),y()],r);export{r as IADropdownSearchBar};
