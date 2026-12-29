import{i as x,n as a,r as u,e as f,v as g,A as w,b as h,m as c,a as T,t as F,c as $}from"./index-DNduiF-n.js";import{o as m}from"./if-defined-A8sZEij6.js";import{l as E}from"./live-BGXej2H1.js";import{n as I}from"./when-CI7b_ccM.js";import{l as S}from"./localized-decorator-CM96TQ1O.js";import{_ as C,a as B,b as V}from"./clear-DUjBmZVX.js";import"./site-CvOA4jER.js";function k(t,e){return e.some(i=>t.has(i))}function A(t,e){const i=[...t],s=[...e],r=i.length,p=s.length;if(r===0)return!0;let l=0,d=0;for(;d<p;){if(s[d]===i[l]&&(l+=1),l>=r)return!0;d+=1}return!1}var P=Object.defineProperty,_=Object.getOwnPropertyDescriptor,n=(t,e,i,s)=>{for(var r=s>1?void 0:s?_(e,i):e,p=t.length-1,l;p>=0;p--)(l=t[p])&&(r=(s?l(e,i,r):l(r))||r);return s&&r&&P(e,i,r),r};const R={all:()=>!0,prefix:(t,e)=>e.startsWith(t),suffix:(t,e)=>e.endsWith(t),substring:(t,e)=>e.includes(t),subsequence:A},M="list",L="substring",D=t=>t,H=t=>t.toLocaleLowerCase();let o=class extends x{constructor(){super(),this.options=[],this.behavior=M,this.maxAutocompleteEntries=Number.POSITIVE_INFINITY,this.filter=L,this.caseSensitive=!1,this.sort=!1,this.wrapArrowKeys=!1,this.stayOpen=!1,this.clearable=!1,this.open=!1,this.disabled=!1,this.required=!1,this.value=null,this.hasFocus=!1,this.highlightedOption=null,this.enteredText="",this.filterText="",this.losingFocus=!1,this.optionsByID=new Map,this.optionFilteringValues=new Map,this.optionsRespectingSortFlag=[],this.filteredOptions=[],this.internals=this.attachInternals()}render(){const t=g({disabled:this.disabled,focused:this.hasFocus});return h`
      <div id="container" part="container">
        ${this.labelTemplate}
        <div id="main-widget-row" class=${t} part="combo-box">
          ${this.textInputTemplate}
          ${this.clearable?this.clearButtonTemplate:w}
          ${this.caretButtonTemplate}
        </div>
        ${this.optionsListTemplate}
      </div>
    `}willUpdate(t){(t.has("options")||t.has("caseSensitive"))&&this.rebuildOptionFilteringValues(),t.has("options")&&this.rebuildOptionIDMap(),(t.has("options")||t.has("sort"))&&this.rebuildSortedOptions(),k(t,["options","behavior","maxAutocompleteEntries","filter","filterText","caseSensitive","sort"])&&this.rebuildFilteredOptions(),t.has("open")&&(this.open?this.value&&this.setHighlightedOption(this.selectedOption):this.setHighlightedOption(null)),t.has("required")&&this.updateFormValidity()}updated(t){t.has("value")&&this.handleValueChanged(),t.has("options")&&this.behavior!=="freeform"&&!this.selectedOption&&this.clearSelectedOption(),t.has("open")&&(this.open?(this.positionOptionsMenu(),this.optionsList?.showPopover?.(),this.optionsList?.classList.add("visible")):(this.optionsList?.hidePopover?.(),this.optionsList?.classList.remove("visible")))}get labelTemplate(){return h`
      <label id="label" for="text-input" part="label">
        <slot name="label"></slot>
      </label>
    `}get textInputTemplate(){const t=g({"clear-padding":this.clearable&&!this.shouldShowClearButton});return h`
      <input
        type="text"
        id="text-input"
        class=${t}
        .value=${E(this.enteredText)}
        placeholder=${m(this.placeholder)}
        part="text-input"
        role="combobox"
        autocomplete="off"
        aria-autocomplete="list"
        aria-controls="options-list"
        aria-expanded=${this.open}
        aria-activedescendant=${m(this.highlightedOption?.id)}
        ?readonly=${this.behavior==="select-only"}
        ?disabled=${this.disabled}
        ?required=${this.required}
        @click=${this.handleComboBoxClick}
        @keydown=${this.handleComboBoxKeyDown}
        @input=${this.handleTextBoxInput}
        @focus=${this.handleFocus}
        @blur=${this.handleBlur}
      />
    `}get clearButtonTemplate(){return h`
      <button
        type="button"
        id="clear-button"
        part="clear-button"
        tabindex="-1"
        ?hidden=${!this.shouldShowClearButton}
        @click=${this.handleClearButtonClick}
      >
        <span class="sr-only">${c("Clear")}</span>
        <slot name="clear-button">
          <span
            class="icon clear-icon"
            part="icon clear-icon"
            aria-hidden="true"
            >${C}</span
          >
        </slot>
      </button>
    `}get caretTemplate(){return h`
      <slot name="caret-closed" ?hidden=${this.open}>
        <span class="icon caret-icon" part="icon caret-icon" aria-hidden="true"
          >${B}</span
        >
      </slot>
      <slot name="caret-open" ?hidden=${!this.open}>
        <span class="icon caret-icon" part="icon caret-icon" aria-hidden="true"
          >${V}</span
        >
      </slot>
    `}get caretButtonTemplate(){return h`
      <button
        type="button"
        id="caret-button"
        part="caret-button"
        tabindex="-1"
        aria-controls="options-list"
        aria-expanded=${this.open}
        ?disabled=${this.disabled}
        @click=${this.handleComboBoxClick}
        @keydown=${this.handleComboBoxKeyDown}
        @focus=${this.handleFocus}
        @blur=${this.handleBlur}
      >
        <span class="sr-only">${c("Toggle options")}</span>
        ${this.caretTemplate}
      </button>
    `}get optionsListTemplate(){return h`
      <ul
        id="options-list"
        part="options-list"
        role="listbox"
        tabindex="-1"
        popover
        ?hidden=${!this.open}
        @focus=${this.handleFocus}
        @blur=${this.handleBlur}
      >
        <slot name="options-list-top"></slot>
        ${I(this.open,()=>this.optionTemplates)}
        <slot name="options-list-bottom"></slot>
      </ul>
    `}get optionTemplates(){return this.filteredOptions.length===0&&this.maxAutocompleteEntries>0?[this.emptyOptionsTemplate]:this.filteredOptions.map(t=>{const e=t===this.highlightedOption,i=g({option:!0,highlight:e});return h`
        <li
          id=${t.id}
          class=${i}
          part="option ${e?"highlight":""}"
          role="option"
          tabindex="-1"
          @pointerenter=${this.handleOptionPointerEnter}
          @pointermove=${this.handleOptionPointerMove}
          @click=${this.handleOptionClick}
          @focus=${this.handleFocus}
          @blur=${this.handleBlur}
        >
          ${t.content??t.text}
        </li>
      `})}get emptyOptionsTemplate(){return h`
      <li id="empty-options" part="empty-options">
        <slot name="empty-options">${c("No matching options")}</slot>
      </li>
    `}handleOptionPointerEnter(t){this.handleOptionPointerMove(t)}handleOptionPointerMove(t){const e=t.currentTarget,i=this.getOptionFor(e.id);i&&this.setHighlightedOption(i)}handleOptionClick(t){const e=t.currentTarget,i=this.getOptionFor(e.id);i&&(this.setSelectedOption(i.id),this.stayOpen||this.closeOptionsMenu())}handleComboBoxKeyDown(t){switch(t.key){case"Enter":this.handleEnterPressed();break;case"Escape":this.handleEscapePressed();break;case"ArrowUp":t.altKey?this.handleAltUpArrowPressed():this.handleUpArrowPressed();break;case"ArrowDown":t.altKey?this.handleAltDownArrowPressed():this.handleDownArrowPressed();break;case"Tab":this.handleTabPressed();return;case" ":this.handleSpacePressed(t);return;default:return}t.stopPropagation(),t.preventDefault()}async handleTextBoxInput(){const t=this.textInput?.value??"";this.enteredText=t,this.setFilterText(t),this.openOptionsMenu(),await this.updateComplete,this.highlightFirstOption()}handleEnterPressed(){if(!this.open){this.openOptionsMenu();return}this.highlightedOption?this.setSelectedOption(this.highlightedOption.id):this.behavior==="freeform"&&this.setValue(this.enteredText),this.stayOpen||(this.open=!1)}handleEscapePressed(){if(this.open){this.closeOptionsMenu();return}this.clearSelectedOption()}handleUpArrowPressed(){this.open||this.openOptionsMenu(),this.highlightPreviousOption()}handleDownArrowPressed(){this.open||this.openOptionsMenu(),this.highlightNextOption()}handleAltUpArrowPressed(){this.closeOptionsMenu()}handleAltDownArrowPressed(){this.openOptionsMenu()}handleTabPressed(){this.highlightedOption&&(this.setSelectedOption(this.highlightedOption.id),this.stayOpen||(this.open=!1))}handleSpacePressed(t){this.behavior==="select-only"&&(this.open?this.highlightedOption&&(this.setSelectedOption(this.highlightedOption.id),this.stayOpen||(this.open=!1)):this.openOptionsMenu(),t.stopPropagation(),t.preventDefault())}handleComboBoxClick(){this.toggleOptionsMenu()}handleClearButtonClick(){this.clearSelectedOption(),this.textInput?.focus(),this.openOptionsMenu()}handleFocus(){this.behavior!=="select-only"&&this.textInput?.focus(),this.hasFocus=!0,this.losingFocus=!1}handleBlur(){this.hasFocus=!1,this.losingFocus=!0,setTimeout(()=>{this.losingFocus&&!this.shadowRoot?.activeElement&&(this.losingFocus=!1,this.closeOptionsMenu(),this.behavior==="list"?this.setTextValue(this.selectedOption?.text??"",!1):this.behavior==="freeform"&&(this.enteredText||this.value)&&this.setValue(this.enteredText))},0)}handleValueChanged(){if(this.value==null){this.enteredText&&this.setTextValue("",!1);return}const t=this.getOptionFor(this.value);if(this.behavior==="freeform"){const e=t?.text??this.value;e!==this.enteredText&&this.setTextValue(e);return}if(!t){this.clearSelectedOption();return}this.enteredText!==t.text&&(this.setTextValue(t.text,!1),this.setFilterText(""))}highlightFirstOption(){this.setHighlightedOption(this.firstFilteredOption)}highlightLastOption(){this.setHighlightedOption(this.lastFilteredOption)}highlightPreviousOption(){const{filteredOptions:t,lastFilteredIndex:e}=this;if(!this.highlightedOption){this.highlightLastOption();return}const{highlightedIndex:i}=this,s=this.wrapArrowKeys&&i===0?e:Math.max(i-1,0);this.setHighlightedOption(t[s])}highlightNextOption(){const{filteredOptions:t,lastFilteredIndex:e}=this;if(!this.highlightedOption){this.highlightFirstOption();return}const{highlightedIndex:i}=this,s=this.wrapArrowKeys&&i===e?0:Math.min(i+1,e);this.setHighlightedOption(t[s])}async setHighlightedOption(t){this.highlightedOption=t,await this.updateComplete;const{optionsList:e,highlightedElement:i}=this;if(!i||!e)return;const s=i.getBoundingClientRect(),r=e.getBoundingClientRect();(s.top<r.top||s.bottom>r.bottom)&&i.scrollIntoView({block:"nearest"})}setSelectedOption(t){const e=this.getOptionFor(t);if(!e)throw new RangeError("Unknown option ID");const i=this.value;this.value=e.id,this.internals.setFormValue(this.value),this.setTextValue(e.text,!1),this.setFilterText(""),this.value!==i&&this.emitChangeEvent(),e.onSelected?.(e)}clearSelectedOption(){const t=this.value;this.value=null,this.internals.setFormValue(this.value),this.setTextValue(""),this.value!==t&&this.emitChangeEvent()}setValue(t){if(this.behavior==="freeform"){const e=this.value;this.value=t,this.internals.setFormValue(this.value),this.setTextValue(t),this.value!==e&&this.emitChangeEvent()}else this.setSelectedOption(t)}setTextValue(t,e=!0){this.textInput&&(this.textInput.value=t),this.enteredText=t,e&&this.setFilterText(t)}setFilterText(t){const{caseTransform:e}=this;this.filterText=e(t)}openOptionsMenu(){this.open=!0,this.emitToggleEvent()}closeOptionsMenu(){this.open=!1,this.emitToggleEvent()}toggleOptionsMenu(){this.open=!this.open,this.emitToggleEvent()}updateFormValidity(){this.required&&!this.value?this.internals.setValidity({valueMissing:!0},c("A value is required")):this.internals.setValidity({})}emitChangeEvent(){this.dispatchEvent(new CustomEvent("change",{detail:this.value}))}emitToggleEvent(){this.dispatchEvent(new CustomEvent("toggle",{detail:this.open}))}get isEmpty(){return!this.selectedOption&&!this.enteredText}get shouldShowClearButton(){return this.clearable&&!this.disabled&&!this.isEmpty}positionOptionsMenu(){const{mainWidgetRow:t,optionsList:e}=this;if(!t||!e)return;const i=t.getBoundingClientRect(),{innerHeight:s,scrollX:r,scrollY:p}=window,l=i.top,d=s-i.bottom,b="var(--combo-box-list-max-height--)",v={top:`${i.bottom+p}px`,left:`${i.left+r}px`,width:`var(--combo-box-list-width--, ${i.width}px)`,maxHeight:`min(${b}, ${d}px)`};Object.assign(e.style,v),setTimeout(()=>{const y=e.getBoundingClientRect().bottom>=s,O=l>d;y&&O&&(e.style.top="auto",e.style.bottom=`${s-i.top-p}px`,e.style.maxHeight=`min(${b}, ${l}px)`)},0)}get caseTransform(){return this.caseSensitive?D:H}getOptionFor(t){return this.optionsByID.get(t)??null}rebuildOptionIDMap(){this.optionsByID.clear();for(const t of this.options)this.optionsByID.set(t.id,t)}rebuildSortedOptions(){this.sort?this.optionsRespectingSortFlag=[...this.options].sort((t,e)=>{const i=this.optionFilteringValues.get(t),s=this.optionFilteringValues.get(e);return i.localeCompare(s)}):this.optionsRespectingSortFlag=this.options}rebuildOptionFilteringValues(){this.optionFilteringValues.clear();const{caseTransform:t}=this;for(const e of this.options){const i=t(e.text);this.optionFilteringValues.set(e,i)}}rebuildFilteredOptions(){const t=this.behavior==="select-only"?"all":this.filter,e=typeof t=="string"?R[t]:t,i=this.optionsRespectingSortFlag.filter(s=>{const r=this.optionFilteringValues.get(s);return r?e(this.filterText,r,s):!1}).slice(0,this.maxAutocompleteEntries);this.filteredOptions=i}get firstFilteredOption(){return this.filteredOptions[0]??null}get lastFilteredOption(){return this.filteredOptions[this.lastFilteredIndex]??null}get lastFilteredIndex(){return this.filteredOptions.length-1}get selectedOption(){return this.value==null?null:this.getOptionFor(this.value)}get highlightedIndex(){return this.highlightedOption?this.filteredOptions.indexOf(this.highlightedOption):-1}get highlightedElement(){return this.highlightedOption?this.shadowRoot.getElementById(this.highlightedOption.id):null}static get styles(){const t=T`
      :host {
        --combo-box-width--: var(--combo-box-width);
        --combo-box-padding--: var(--padding-sm);
        --combo-box-list-width--: var(--combo-box-list-width, unset);
        --combo-box-list-max-height--: var(--combo-box-list-max-height, 250px);
        --combo-box-list-fade-duration--: var(
          --combo-box-list-fade-duration,
          125ms
        );
      }

      #container {
        display: inline-block;
        width: var(--combo-box-width--);
      }

      #label {
        display: block;
        width: fit-content;
      }

      #main-widget-row {
        display: inline-flex;
        align-items: stretch;
        flex-wrap: nowrap;
        background: var(--ia-color-surface-raised--);
        border: var(--ia-border-control--);
        border-radius: var(--ia-radius-default--);
        width: 100%;
      }

      #main-widget-row:not(.focused, .disabled):hover,
      #main-widget-row:not(.focused, .disabled):active {
        border-color: var(--ia-color-text-primary--);
      }

      /* Over the border, inside the edge, like every text field. */
      #main-widget-row.focused {
        outline: var(--ia-size-focus-ring--) solid
          var(--ia-color-border-focus--);
        outline-offset: calc(-1 * var(--ia-size-focus-ring--));
      }

      #main-widget-row.disabled {
        background: var(--ia-color-surface-sunken--);
        border-color: var(--ia-color-border-default--);
        color: var(--ia-color-text-disabled--);
      }

      #text-input {
        appearance: none;
        background: transparent;
        border: none;
        padding: var(--combo-box-padding--);
        padding-right: 0;
        width: 100%;
        font-size: inherit;
        font-family: inherit;
        font-weight: inherit;
        font-style: inherit;
        color: inherit;
        outline: none;
        text-overflow: ellipsis;
      }

      #text-input.clear-padding {
        padding-right: var(--ia-size-control-sm--);
      }

      #text-input:read-only {
        cursor: pointer;
      }

      #clear-button,
      #caret-button {
        display: inline-flex;
        align-items: center;
        appearance: none;
        background: transparent;
        border: none;
        padding: var(--combo-box-padding--) var(--ia-space-1--);
        font-size: inherit;
        font-family: inherit;
        font-weight: inherit;
        font-style: inherit;
        cursor: pointer;
      }

      #clear-button:focus-visible,
      #caret-button:focus-visible {
        outline: var(--ia-size-focus-ring--) solid
          var(--ia-color-border-focus--);
        outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        box-shadow: var(--ia-shadow-focus-band--);
      }

      #clear-button {
        flex: 0 0 var(--ia-size-control-sm--);
      }

      #clear-button[hidden] {
        display: none;
      }

      #caret-button {
        padding-right: var(--combo-box-padding--);
      }

      #options-list {
        position: absolute;
        list-style-type: none;
        margin: 1px 0 0;
        border: none;
        padding: 0;
        background: var(--ia-color-surface-raised--);
        border-radius: var(--ia-radius-default--);
        width: var(--combo-box-list-width--);
        /* Fixed: a cap on how long the open list grows, which no token
           covers. */
        max-height: 400px;
        box-shadow: var(--ia-shadow-overlay--);
        opacity: 0;
        transition: opacity var(--combo-box-list-fade-duration--) ease;
      }

      #options-list.visible {
        opacity: 1;
      }

      #empty-options {
        padding: var(--ia-space-1--);
        color: var(--ia-color-text-secondary--);
        font-style: italic;
        text-align: center;
      }

      /* The svg fills this box, so its width and height are the glyph's size. */
      .icon {
        display: inline-block;
        color: var(--ia-color-text-primary--);
      }

      .icon > svg {
        display: block;
        width: 100%;
        height: 100%;
      }

      .caret-icon {
        width: 0.875em;
        height: 0.875em;
      }

      .clear-icon {
        width: 1em;
        height: 1em;
      }

      .option {
        padding: var(--ia-space-1--) var(--ia-space-2--);
        width: 100%;
        box-sizing: border-box;
        line-height: var(--ia-font-line-height-tight--);
        text-overflow: ellipsis;
        overflow: hidden;
        cursor: pointer;
      }

      /* The option the keyboard is on: the soft selected tier, marked with
         the inset focus ring and its band, since the fill alone is 1.18:1 on
         white. */
      .highlight {
        background-color: var(--ia-color-selected-soft-fill--);
        outline: var(--ia-size-focus-ring--) solid
          var(--ia-color-border-focus--);
        outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        box-shadow: var(--ia-shadow-focus-band--);
      }

      .disabled,
      .disabled * {
        cursor: not-allowed !important;
      }

      .sr-only {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        margin: -1px !important;
        padding: 0 !important;
        border: 0 !important;
        overflow: hidden !important;
        white-space: nowrap !important;
        clip: rect(1px, 1px, 1px, 1px) !important;
        -webkit-clip-path: inset(50%) !important;
        clip-path: inset(50%) !important;
        user-select: none !important;
      }
    `;return[F,t]}};o.formAssociated=!0;o.shadowRootOptions={...x.shadowRootOptions,delegatesFocus:!0};n([a({type:Array})],o.prototype,"options",2);n([a({type:String})],o.prototype,"placeholder",2);n([a({type:String})],o.prototype,"behavior",2);n([a({type:Number,attribute:"max-autocomplete-entries"})],o.prototype,"maxAutocompleteEntries",2);n([a({type:String})],o.prototype,"filter",2);n([a({type:Boolean,reflect:!0,attribute:"case-sensitive"})],o.prototype,"caseSensitive",2);n([a({type:Boolean,reflect:!0})],o.prototype,"sort",2);n([a({type:Boolean,reflect:!0,attribute:"wrap-arrow-keys"})],o.prototype,"wrapArrowKeys",2);n([a({type:Boolean,reflect:!0,attribute:"stay-open"})],o.prototype,"stayOpen",2);n([a({type:Boolean,reflect:!0})],o.prototype,"clearable",2);n([a({type:Boolean,reflect:!0})],o.prototype,"open",2);n([a({type:Boolean,reflect:!0})],o.prototype,"disabled",2);n([a({type:Boolean,reflect:!0})],o.prototype,"required",2);n([a({type:String})],o.prototype,"value",2);n([u()],o.prototype,"hasFocus",2);n([u()],o.prototype,"highlightedOption",2);n([u()],o.prototype,"enteredText",2);n([u()],o.prototype,"filterText",2);n([f("#main-widget-row")],o.prototype,"mainWidgetRow",2);n([f("#text-input")],o.prototype,"textInput",2);n([f("#options-list")],o.prototype,"optionsList",2);o=n([$("ia-combo-box"),S()],o);export{o as IAComboBox};
