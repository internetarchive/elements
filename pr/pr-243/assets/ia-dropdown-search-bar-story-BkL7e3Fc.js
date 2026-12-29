import{i as y,b as u,a as m,r as d,e as c,c as x}from"./index-DpfjwzTc.js";import{o as _}from"./map-Bv-shLAs.js";import"./story-template-D0_K6ti6.js";import"./ia-dropdown-search-bar-DJXEBDW3.js";import"./tokens-BOiRzzK8.js";import"./when-CI7b_ccM.js";import"./if-defined-maG5sW1n.js";import"./syntax-highlighter-kyJBTSd-.js";import"./query-all-DwgkhRlc.js";import"./localized-decorator-CeaCt6Ao.js";import"./mediatype-web-DFQOPzqZ.js";import"./ia-clearable-text-input-DeKd3P2P.js";import"./ia-dropdown-y-AO9W56.js";import"./query-assigned-elements-rXfeMbn2.js";import"./ia-status-indicator-B15lBL_f.js";var w=Object.defineProperty,f=Object.getOwnPropertyDescriptor,r=(t,i,n,l)=>{for(var o=l>1?void 0:l?f(i,n):i,a=t.length-1,p;a>=0;a--)(p=t[a])&&(o=(l?p(i,n,o):p(o))||o);return l&&o&&w(i,n,o),o};const D=[{label:"Bar height",cssVariable:"--ia-theme-search-bar-height",defaultValue:"30px",inputType:"text"},{label:"Bar width",cssVariable:"--ia-theme-search-bar-width",defaultValue:"300px",inputType:"text"},{label:"Internal padding",cssVariable:"--ia-theme-padding-sm",defaultValue:"5px",inputType:"text"},{label:"Dropdown z-index",cssVariable:"--dropdown-z-index",defaultValue:2,inputType:"number",min:0,step:1}],g=[{id:"all",label:"All"},{id:"texts",label:"Books/Documents"},{id:"fulltext",label:"Text Contents"},{id:"radio",label:"Radio"},{id:"tv",label:"TV"},{id:"movies",label:"Video"},{id:"audio",label:"Audio"},{id:"software",label:"Software"},{id:"image",label:"Images"},{id:"etree",label:"Live Music"},{id:"collection",label:"Collections"},{id:"data",label:"Data"},{id:"web",label:"Web Sites"}],$="all",b="Search";let e=class extends y{constructor(){super(...arguments),this.query="",this.selectedCategory=$,this.placeholder=b,this.hideDropdown=!1,this.loading=!1,this.announcerText=""}render(){return u`
      <story-template
        elementTag="ia-dropdown-search-bar"
        elementClassName="IADropdownSearchBar"
        .customExampleUsage=${this.exampleUsage}
        .styleInputData=${{settings:D}}
      >
        <div slot="demo">
          <ia-dropdown-search-bar
            .query=${this.query}
            .categories=${g}
            .selectedCategory=${this.selectedCategory}
            .placeholder=${this.placeholder}
            ?hideDropdown=${this.hideDropdown}
            ?loading=${this.loading}
            @searchRequested=${this.handleSearchRequested}
          ></ia-dropdown-search-bar>
          <span id="announcer">${this.announcerText}</span>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__query">Pre-filled query</label></td>
              <td>
                <input type="text" id="settings__query" />
              </td>
            </tr>
            <tr>
              <td>
                <label for="settings__selected-category"
                  >Pre-selected category</label
                >
              </td>
              <td>
                <select id="settings__selected-category">
                  ${_(g,t=>u`<option value=${t.id}>
                        ${t.label}
                      </option>`)}
                </select>
              </td>
            </tr>
            <tr>
              <td>
                <label for="settings__placeholder">Placeholder text</label>
              </td>
              <td>
                <input
                  type="text"
                  value=${b}
                  id="settings__placeholder"
                />
              </td>
            </tr>
            <tr>
              <td>
                <label for="settings__hide-dropdown">Hide dropdown</label>
              </td>
              <td><input type="checkbox" id="settings__hide-dropdown" /></td>
            </tr>
            <tr>
              <td><label for="settings__loading">Loading</label></td>
              <td><input type="checkbox" id="settings__loading" /></td>
            </tr>
          </table>
          <button type="submit" @click=${this.applySettings}>Apply</button>
        </form>
      </story-template>
    `}get exampleUsage(){const{query:t,selectedCategory:i,placeholder:n,hideDropdown:l,loading:o}=this,a=s=>s?`"${s}"`:"",p={query:a(t),selectedCategory:a(i),placeholder:a(n),hideDropdown:l,loading:o};return`
      <ia-dropdown-search-bar
        .categories=\${[
          { id: 'foo', label: 'Foo Option' },
          { id: 'bar', label: 'Bar Option' },
          // ...
        ]}
        ${Object.entries(p).map(([s,h])=>h?h===!0?s:`${s}=${h}`:"").join(`
  `)}
      >
      </ia-dropdown-search-bar>
    `.replace(/\n\s*\n/g,`
`).replace(/\n {6}/g,`
`)}applySettings(t){t.preventDefault(),this.query=this.queryInput.value,this.selectedCategory=this.selectedCategorySelect.value,this.placeholder=this.placeholderInput.value,this.hideDropdown=this.hideDropdownCheck.checked,this.loading=this.loadingCheck.checked}handleSearchRequested(t){this.announcerText=`Category ID "${t.detail.category}" / Query "${t.detail.query}"`}static get styles(){return m`
      ia-dropdown-search-bar {
        --dropdownFontSize: 14px;
        --dropdownItemButtonPadding: 0 10px;
      }

      ia-dropdown-search-bar::part(category-dropdown-label) {
        font-size: 14px;
      }

      #announcer {
        margin-left: 20px;
      }

      table {
        margin-bottom: 5px;
      }

      tr:nth-child(even) {
        background-color: rgba(0, 0, 0, 0.02);
      }

      label {
        display: block;
      }

      select {
        width: calc(100% - 5px);
        padding: 2px 0;
      }

      input[type='checkbox'] {
        width: 18px;
        height: 18px;
      }

      input[type='text'],
      input[type='number'] {
        box-sizing: border-box;
        width: calc(100% - 5px);
        padding: 2px 3px;
      }

      select,
      input[type='text'],
      input[type='number'],
      input[type='checkbox'] {
        margin-left: 5px;
      }

      button[type='submit'] {
        padding: 6px 8px;
      }
    `}};r([d()],e.prototype,"query",2);r([d()],e.prototype,"selectedCategory",2);r([d()],e.prototype,"placeholder",2);r([d()],e.prototype,"hideDropdown",2);r([d()],e.prototype,"loading",2);r([d()],e.prototype,"announcerText",2);r([c("#settings__query")],e.prototype,"queryInput",2);r([c("#settings__selected-category")],e.prototype,"selectedCategorySelect",2);r([c("#settings__placeholder")],e.prototype,"placeholderInput",2);r([c("#settings__hide-dropdown")],e.prototype,"hideDropdownCheck",2);r([c("#settings__loading")],e.prototype,"loadingCheck",2);e=r([x("ia-dropdown-search-bar-story")],e);export{e as IADropdownSearchBarStory};
