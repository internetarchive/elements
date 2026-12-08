import{i as u,b as r,a as h,r as l,e as p,c as b}from"./index-DgCIre1J.js";import{l as m}from"./localized-decorator-jcVA-6g2.js";import"./story-template-BHJh11oo.js";import"./ia-dropdown-C1tpKkSh.js";import"./ia-icon-label-CCg7Yoqc.js";import"./syntax-highlighter-CIUakjXU.js";import"./theme-styles-DKJTT3QU.js";import"./query-assigned-elements-BE1nryyh.js";var w=Object.defineProperty,g=Object.getOwnPropertyDescriptor,o=(t,s,a,n)=>{for(var i=n>1?void 0:n?g(s,a):s,d=t.length-1,c;d>=0;d--)(c=t[d])&&(i=(n?c(s,a,i):c(i))||i);return n&&i&&w(s,a,i),i};const f=[{label:"Menu background",cssVariable:"--dropdownBgColor",defaultValue:"#333333",inputType:"color"},{label:"Text color",cssVariable:"--dropdownTextColor",defaultValue:"#ffffff",inputType:"color"},{label:"Caret color",cssVariable:"--dropdownCaretColor",defaultValue:"#ffffff",inputType:"color"},{label:"Border color",cssVariable:"--dropdownBorderColor",defaultValue:"#ffffff",inputType:"color"},{label:"Selected option background",cssVariable:"--dropdownSelectedBgColor",defaultValue:"#ffffff",inputType:"color"},{label:"Selected option text",cssVariable:"--dropdownSelectedTextColor",defaultValue:"#2c2c2c",inputType:"color"},{label:"Border radius",cssVariable:"--dropdownBorderRadius",defaultValue:4,inputType:"range",min:0,max:20,step:1,unit:"px"},{label:"Menu offset from button",cssVariable:"--dropdownOffsetTop",defaultValue:5,inputType:"range",min:0,max:40,step:1,unit:"px"}],y=[{id:"all",label:"All media types"},{id:"texts",label:"Books & Documents"},{id:"movies",label:"Video"},{id:"audio",label:"Audio"},{id:"software",label:"Software"}],O=[{id:"inlibrary",url:"#elem-ia-dropdown",label:"Books to Borrow"},{id:"texts",url:"#elem-ia-dropdown",label:"Texts Collection"},{id:"web",url:"#elem-ia-dropdown",label:"Wayback Machine"}];let e=class extends u{constructor(){super(...arguments),this.displayCaret=!0,this.isDisabled=!1,this.openViaButton=!0,this.closeOnSelect=!1,this.includeSelectedOption=!1,this.closeOnEscape=!0,this.closeOnBackdropClick=!0,this.useLinkOptions=!1,this.selectedOption="all",this.lastSelectedLabel="(none yet)",this.toggleLabel=""}async updated(){await this.basicDropdown?.updateComplete;const t=this.basicDropdown?.shadowRoot?.querySelector("#caret-label")?.textContent?.trim()??"";t!==this.toggleLabel&&(this.toggleLabel=t)}get options(){return this.useLinkOptions?O:y}get selectedLabel(){return this.options.find(s=>s.id===this.selectedOption)?.label??"Select one"}render(){return r`
      <story-template
        elementTag="ia-dropdown"
        elementClassName="IADropdown"
        .customExampleUsage=${this.exampleUsage}
        .styleInputData=${{settings:f}}
      >
        <div slot="demo">
          <div class="demo-row">
            <ia-dropdown
              id="basic-dropdown"
              ?displayCaret=${this.displayCaret}
              ?isDisabled=${this.isDisabled}
              ?openViaButton=${this.openViaButton}
              ?closeOnSelect=${this.closeOnSelect}
              ?includeSelectedOption=${this.includeSelectedOption}
              ?closeOnEscape=${this.closeOnEscape}
              ?closeOnBackdropClick=${this.closeOnBackdropClick}
              .selectedOption=${this.selectedOption}
              .options=${this.options}
              @optionSelected=${this.handleOptionSelected}
            >
              <span slot="dropdown-label">${this.selectedLabel}</span>
            </ia-dropdown>
          </div>

          <p class="demo-readout">
            Last selected: <strong>${this.lastSelectedLabel}</strong>
          </p>
          <p class="demo-readout">
            Screen reader toggle label: <strong>${this.toggleLabel}</strong>
          </p>

          <hr />

          <p class="demo-caption">
            A custom list passed in via <code>slot="list"</code>, opened by an
            external handler. Uses <code>ia-icon-label</code> for the button
            content.
          </p>
          <div class="demo-row">
            <ia-dropdown
              id="custom-list-dropdown"
              isCustomList
              hasCustomClickHandler
              displayCaret
              closeOnBackdropClick
              @click=${this.toggleCustomDropdown}
            >
              <ia-icon-label slot="dropdown-label">
                <div slot="icon">${this.plusIcon}</div>
                My Lists
              </ia-icon-label>
              <ul slot="list" class="custom-list">
                <li>Listen Later</li>
                <li>Favorites</li>
                <li>Read in 2026</li>
              </ul>
            </ia-dropdown>
          </div>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__options">Option set</label></td>
              <td>
                <select
                  id="settings__options"
                  @change=${this.handleOptionSetChanged}
                >
                  <option value="media" selected>Media types (buttons)</option>
                  <option value="links">Archive.org links (anchors)</option>
                </select>
              </td>
            </tr>
            <tr>
              <td colspan="2"><hr /></td>
            </tr>
            ${this.checkboxRow("display-caret","Display caret","displayCaret")}
            ${this.checkboxRow("disabled","Disabled","isDisabled")}
            ${this.checkboxRow("open-via-button","Open via button","openViaButton")}
            ${this.checkboxRow("close-on-select","Close on select","closeOnSelect")}
            ${this.checkboxRow("include-selected","Include selected option in menu","includeSelectedOption")}
            ${this.checkboxRow("close-on-escape","Close on Escape","closeOnEscape")}
            ${this.checkboxRow("close-on-backdrop","Close on backdrop click","closeOnBackdropClick")}
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Options are supplied as an array of
            <code>OptionInterface</code> objects. An option with a
            <code>url</code> renders as an anchor; otherwise it renders as a
            button. Selecting one emits an <code>optionSelected</code> event and
            calls the option's own <code>selectedHandler</code>, if it has one.
          </p>
          <p>
            With <code>openViaButton</code> off, the main button no longer
            toggles the menu and the caret becomes a separate button, so
            <code>displayCaret</code> needs to be on for the menu to be
            reachable.
          </p>
          <p>
            Set <code>isCustomList</code> to replace the generated option list
            with your own markup in <code>slot="list"</code>. Pair it with
            <code>hasCustomClickHandler</code> when the host wants to own the
            open/close behavior, as in the second example above.
          </p>
        </div>
      </story-template>
    `}get plusIcon(){return r`<svg viewBox="0 0 100 100" style="width: 15px; height: 15px;">
      <path
        fill="currentColor"
        d="m56 23v22h22v11h-22v22h-11l-.001-22h-21.999v-11h21.999l.001-22z"
      />
    </svg>`}checkboxRow(t,s,a){return r`
      <tr>
        <td><label for="settings__${t}">${s}</label></td>
        <td>
          <input
            type="checkbox"
            id="settings__${t}"
            .checked=${this[a]}
            @change=${n=>{this[a]=n.target.checked}}
          />
        </td>
      </tr>
    `}get exampleUsage(){return`<ia-dropdown
  displayCaret
  closeOnSelect
  .selectedOption=\${this.selectedId}
  .options=\${[
    { id: 'all', label: 'All media types' },
    { id: 'texts', label: 'Books & Documents' },
  ]}
  @optionSelected=\${this.handleSelection}
>
  <span slot="dropdown-label">\${this.selectedLabel}</span>
</ia-dropdown>`}handleOptionSelected(t){this.selectedOption=t.detail.option.id,this.lastSelectedLabel=t.detail.option.label}handleOptionSetChanged(t){this.useLinkOptions=t.target.value==="links",this.selectedOption=this.options[0].id,this.lastSelectedLabel="(none yet)"}toggleCustomDropdown(){this.customDropdown&&(this.customDropdown.open=!this.customDropdown.open)}static get styles(){return h`
      .demo-row {
        display: flex;
        align-items: center;
        gap: 20px;
        min-height: 40px;
        padding: 10px;
        background: #2c2c2c;
        border-radius: 4px;
      }

      #basic-dropdown {
        --dropdownWhiteSpace: nowrap;
      }

      .demo-readout {
        font-size: 1.4rem;
      }

      .demo-caption {
        font-size: 1.4rem;
      }

      .custom-list {
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .custom-list li {
        padding: 5px 10px;
        white-space: nowrap;
        cursor: pointer;
      }

      .custom-list li:hover {
        background-color: rgba(255, 255, 255, 0.3);
      }
    `}};o([l()],e.prototype,"displayCaret",2);o([l()],e.prototype,"isDisabled",2);o([l()],e.prototype,"openViaButton",2);o([l()],e.prototype,"closeOnSelect",2);o([l()],e.prototype,"includeSelectedOption",2);o([l()],e.prototype,"closeOnEscape",2);o([l()],e.prototype,"closeOnBackdropClick",2);o([l()],e.prototype,"useLinkOptions",2);o([l()],e.prototype,"selectedOption",2);o([l()],e.prototype,"lastSelectedLabel",2);o([l()],e.prototype,"toggleLabel",2);o([p("#custom-list-dropdown")],e.prototype,"customDropdown",2);o([p("#basic-dropdown")],e.prototype,"basicDropdown",2);e=o([b("ia-dropdown-story"),m()],e);export{e as IADropdownStory};
