import{g as T,A as d,r as u,n as c,c as v,i as $,b as i,a as x,l as I}from"./index-_vHz3aI3.js";import"./syntax-highlighter-DFtH_Wtp.js";import{a as w}from"./theme-styles-BW748eFB.js";let D;function C(e){return(t,s)=>T(t,s,{get(){return(this.renderRoot??(D??=document.createDocumentFragment())).querySelectorAll(e)}})}function h(e,t,s){return e?t(e):s?.(e)}const m=e=>e??d,N={"ia-button":{section:"button",doc:"components/button.md"},"ia-clearable-text-input":{section:"input",doc:"components/input.md"},"ia-dropdown":{section:"dropdown",doc:"components/dropdown.md"},"ia-donation-section":{doc:"components/donation.md"},"ia-donation-thermometer":{doc:"components/donation.md"},"ia-dropdown-search-bar":{section:"search",doc:"components/search-bar.md"},"ia-expandable-search-bar":{section:"search",doc:"components/search-bar.md"},"ia-histogram-date-range":{section:"facets",doc:"components/facet-filter.md"},"ia-status-indicator":{section:"loading",doc:"patterns/empty-loading-error.md"},"ia-topnav":{section:"topnav",doc:"components/navigation.md"},"modal-manager":{section:"modal",doc:"components/modal.md"}},k="https://github.com/internetarchive/elements/blob/WEBDEV-9043-10-design-system-artifact/docs/",E="data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='36pt'%20height='36pt'%20viewBox='0%200%2036%2036'%20version='1.1'%3e%3cg%20id='surface35'%3e%3cpath%20style='%20stroke:none;fill-rule:nonzero;fill:rgb(0%25,0%25,0%25);fill-opacity:1;'%20d='M%2013.5%206.1875%20C%2012.878906%206.1875%2012.375%206.691406%2012.375%207.3125%20C%2012.375%207.933594%2012.878906%208.4375%2013.5%208.4375%20L%2014.0625%208.4375%20L%2014.0625%2013.523438%20C%2014.0625%2014.453125%2013.78125%2015.34375%2013.246094%2016.105469%20L%206.84375%2025.238281%20C%206.140625%2026.238281%206.054688%2027.535156%206.621094%2028.617188%20C%207.183594%2029.703125%208.292969%2030.375%209.515625%2030.375%20L%2026.484375%2030.375%20C%2027.707031%2030.375%2028.816406%2029.703125%2029.378906%2028.617188%20C%2029.941406%2027.535156%2029.859375%2026.238281%2029.15625%2025.238281%20L%2022.753906%2016.105469%20C%2022.21875%2015.34375%2021.9375%2014.453125%2021.9375%2013.523438%20L%2021.9375%208.4375%20L%2022.5%208.4375%20C%2023.121094%208.4375%2023.625%207.933594%2023.625%207.3125%20C%2023.625%206.691406%2023.121094%206.1875%2022.5%206.1875%20Z%20M%2016.3125%208.4375%20L%2019.6875%208.4375%20L%2019.6875%2013.523438%20C%2019.6875%2014.914062%2020.109375%2016.257812%2020.910156%2017.398438%20L%2020.941406%2017.4375%20L%2015.0625%2017.4375%20L%2015.089844%2017.398438%20C%2015.890625%2016.257812%2016.3125%2014.914062%2016.3125%2013.523438%20Z%20M%2015.1875%2020.8125%20C%2015.808594%2020.8125%2016.3125%2021.316406%2016.3125%2021.9375%20C%2016.3125%2022.558594%2015.808594%2023.0625%2015.1875%2023.0625%20C%2014.566406%2023.0625%2014.0625%2022.558594%2014.0625%2021.9375%20C%2014.0625%2021.316406%2014.566406%2020.8125%2015.1875%2020.8125%20Z%20M%2020.53125%2023.0625%20C%2021.617188%2023.0625%2022.5%2023.945312%2022.5%2025.03125%20C%2022.5%2026.117188%2021.617188%2027%2020.53125%2027%20C%2019.445312%2027%2018.5625%2026.117188%2018.5625%2025.03125%20C%2018.5625%2023.945312%2019.445312%2023.0625%2020.53125%2023.0625%20Z%20M%2020.53125%2023.0625%20'/%3e%3c/g%3e%3c/svg%3e";function b(e){return e.toLowerCase().split(" ").join("-")}var O=Object.defineProperty,R=Object.getOwnPropertyDescriptor,y=(e,t,s,a)=>{for(var o=a>1?void 0:a?R(t,s):t,l=e.length-1,p;l>=0;l--)(p=e[l])&&(o=(a?p(t,s,o):p(o))||o);return a&&o&&O(t,s,o),o};let g=class extends ${constructor(){super(...arguments),this.rangeReadouts={}}render(){return this.styleInputData?i`
      <div class="settings-options">
        <table>
          <!-- The tbody is explicit on purpose: rows interpolated straight
               into <table> get hoisted into an implicit tbody by the parser,
               which ejects Lit's marker nodes and breaks later re-renders. -->
          <tbody>
            ${this.styleInputData.settings.map((e,t)=>{const s=this.styleInputData?.settings[t-1],a=!!e.section&&e.section!==s?.section;return i`
                ${a?i`<tr>
                      <th class="style-section" colspan="2">
                        ${e.section}
                      </th>
                    </tr>`:d}
                ${this.renderStyleRow(e)}
              `})}
          </tbody>
        </table>
        <button @click=${this.applyStyles}>Apply</button>
        ${h(this.styleInputData.palettes?.length,()=>i`
            <button @click=${this.randomizeColors}>🎲 Randomize colors</button>
          `)}
        ${h(this.styleInputData.revertable,()=>i`<button @click=${this.resetStyles}>Revert</button>`)}
        ${h(this.appliedPaletteName,()=>i`<span class="applied-palette"
              >Theme: ${this.appliedPaletteName}</span
            >`)}
      </div>
    `:d}randomizeColors(){const e=this.nextPalette();e&&(this.appliedPaletteName=e.name,this.styleInputs?.forEach(t=>{const s=e.values[t.dataset.variable??""];s&&(t.value=s)}),this.applyStyles())}nextPalette(){const e=this.styleInputData?.palettes??[];if(!e.length)return;const t=e.length>1?e.filter(s=>s.name!==this.appliedPaletteName):e;return t[Math.floor(Math.random()*t.length)]}resetStyles(){this.appliedPaletteName=void 0;const e=new Map((this.styleInputData?.settings??[]).map(t=>[t.cssVariable,t]));this.rangeReadouts={},this.styleInputs?.forEach(t=>{const s=e.get(t.dataset.variable??"");s&&(t.value=String(s.defaultValue))}),this.dispatchEvent(new CustomEvent("stylesApplied",{detail:{styles:""},bubbles:!0,composed:!0}))}renderStyleRow(e){const t=b(e.label),s=e.inputType==="number"||e.inputType==="range";return i`
      <tr>
        <td class="style-row-cell" colspan="2">
          <label for=${t}>${e.label}</label>
          ${h(this.styleInputData?.showCssVariables,()=>i`<code class="style-var" title=${e.cssVariable}
                >${e.cssVariable}</code
              >`)}
          <div
            class="style-input-cell ${e.presetsInline?"presets-inline":""}"
          >
            <div class="style-input-row">
              <input
                id=${t}
                class="style-input"
                type=${e.inputType??"text"}
                min=${m(s?e.min:void 0)}
                max=${m(s?e.max:void 0)}
                step=${m(s?e.step:void 0)}
                value=${e.defaultValue}
                data-variable=${e.cssVariable}
                data-unit=${m(e.unit)}
                @input=${e.inputType==="range"?this.updateRangeReadout:void 0}
              />
              ${e.inputType==="range"?i`<output class="style-readout" for=${t}
                    >${this.readoutFor(e)}</output
                  >`:d}
            </div>
            ${e.presets?this.renderPresets(t,e.presets):d}
          </div>
        </td>
      </tr>
    `}updateRangeReadout(e){const t=e.currentTarget,s=t.dataset.variable;if(!s)return;const a=t.dataset.unit??"";this.rangeReadouts={...this.rangeReadouts,[s]:`${t.value}${a}`}}renderPresets(e,t){return i`
      <div class="style-presets">
        ${t.map(s=>i`
            <button
              type="button"
              class="style-preset"
              title=${s.note?`${s.note} — ${s.value}`:String(s.value)}
              @click=${()=>this.applyPreset(e,s)}
            >
              ${s.label}
            </button>
          `)}
      </div>
    `}applyPreset(e,t){const s=this.renderRoot.querySelector(`#${CSS.escape(e)}`);s&&(s.value=`${t.value}`,s.type==="range"&&s.dispatchEvent(new Event("input")),this.applyStyles())}readoutFor(e){return this.rangeReadouts[e.cssVariable]??`${e.defaultValue}${e.unit??""}`}applyStyles(){const e=[];this.styleInputs?.forEach(t=>{if(!t.dataset.variable||!t.value)return;const s=t.dataset.unit??"";e.push(`${t.dataset.variable}: ${t.value}${s};`)}),this.dispatchEvent(new CustomEvent("stylesApplied",{detail:{styles:e.join(`
 `)},bubbles:!0,composed:!0}))}static get styles(){return[w,x`
        .settings-options {
          background-color: var(--primary-background-color);
          padding: 1em;
        }

        /* One control per row, stacked: label, the property it sets, the
           input, then any presets. Side by side, the longest of the three
           decides whether the others get clipped. */
        .style-row-cell {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.32rem;
          padding-bottom: 0.6em;
        }

        .style-input-cell {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .style-input-cell.presets-inline {
          flex-direction: row;
          align-items: center;
          gap: 0.8rem;
        }

        .style-input-cell.presets-inline .style-presets {
          margin-top: 0;
        }

        .style-section {
          text-align: left;
          padding-top: 0.75em;
          font-size: var(--font-size-standard--, 1em);
        }

        .style-input-row {
          display: flex;
          align-items: center;
        }

        .style-presets {
          display: flex;
          flex-wrap: wrap;
          gap: 0.48rem;
          margin-top: 0.56rem;
        }

        /*
         * A square chip carrying the name of the value, not the value itself.
         * The values are CSS declarations and run to forty characters, so
         * printing them turned each button into a paragraph and the row into
         * a wall. The declaration is still one hover away, in the title.
         */
        .style-preset {
          display: inline-flex;
          align-items: center;
          padding: 0.24rem 0.96rem;
          border: 1px solid var(--ia-color-border-default--);
          border-radius: 0;
          background: var(--ia-color-surface-raised--);
          font: inherit;
          font-size: 1.248rem;
          line-height: 1.7;
          color: var(--ia-color-text-primary--);
          white-space: nowrap;
          cursor: pointer;
        }

        .style-preset:hover {
          border-color: var(--ia-color-text-primary--);
          background: var(--ia-color-surface-sunken--);
        }

        .style-preset:focus-visible {
          outline: 2px solid var(--ia-color-border-focus--);
          outline-offset: 1px;
        }

        .style-readout {
          min-width: 3.5em;
          text-align: right;
        }

        /* The CSS custom property each control sets, shown to its right. */
        /* Above its input rather than beside it, so a long property name
           wraps instead of pushing the controls off the edge. */
        .style-var {
          font-family: monospace;
          font-size: 1.152rem;
          color: var(--ia-color-text-secondary--);
          overflow-wrap: anywhere;
          max-width: 100%;
        }

        input[type='range'] {
          margin: 5px;
        }

        /* Names the theme the randomize control just applied. */
        .applied-palette {
          margin-left: 0.75em;
          font-size: 1.248rem;
          color: var(--ia-color-text-secondary--);
        }
      `]}};y([c({type:Object})],g.prototype,"styleInputData",2);y([u()],g.prototype,"appliedPaletteName",2);y([u()],g.prototype,"rangeReadouts",2);y([C(".style-input")],g.prototype,"styleInputs",2);g=y([v("story-styles-settings")],g);const V=(e,t,s)=>{for(const a of t)if(a[0]===e)return(0,a[1])();return s?.()};var _=Object.defineProperty,z=Object.getOwnPropertyDescriptor,S=(e,t,s,a)=>{for(var o=a>1?void 0:a?z(t,s):t,l=e.length-1,p;l>=0;l--)(p=e[l])&&(o=(a?p(t,s,o):p(o))||o);return a&&o&&_(t,s,o),o};let f=class extends ${render(){return this.propInputData?i`
      <div class="settings-options">
        <table>
          ${this.propInputData.settings.map((e,t)=>{const s=this.propInputData?.settings[t-1],a=!!e.section&&e.section!==s?.section;return i`
              ${a?i`<tr>
                    <th class="prop-section" colspan="2">${e.section}</th>
                  </tr>`:d}
              ${V(e.inputType,[["radio",()=>this.createRadioPropInput(e)]],()=>this.createDefaultPropInput(e))??d}
            `})}
        </table>
        <button @click=${this.applyProps}>Apply</button>
      </div>
    `:d}createDefaultPropInput(e){const t=b(e.label);return i`
      <tr>
        <td><label for=${t}>${e.label}</label></td>
        <td>
          <input
            class="prop-input"
            type=${e.inputType??"text"}
            id=${t}
            data-prop=${e.propertyName}
            data-format=${typeof e.defaultValue}
            placeholder=${e.defaultValue}
          />
        </td>
      </tr>
    `}createRadioPropInput(e){if(e.inputType!=="radio"||!e.radioOptions)return d;const t=b(e.label);return i`
      <tr>
        <td><legend>${e.label}</legend></td>
        <td>
          ${e.radioOptions.map(s=>i`<input
                  type="radio"
                  class="prop-input"
                  name=${t}
                  id="${t}-${s}"
                  value=${s}
                  data-prop=${e.propertyName}
                  data-format=${typeof e.defaultValue}
                  ?checked=${e.defaultValue===s}
                  @change=${this.applyProps}
                /><label for="${t}-${s}"> ${s} </label>`)}
        </td>
      </tr>
    `}applyProps(){const e=[],t=[];this.propInputs?.forEach(s=>{if(!s.dataset.prop||!s.value||s.type==="radio"&&!s.checked)return;const a=s.dataset.prop;let o=s.value;switch(s.dataset.format){case"number":o=parseInt(o);break;case"boolean":o==="true"&&(o=!0),o==="false"&&(o=!1);break}t.push({propName:a,value:o});const l=this.propInputData?.settings.find(P=>P.propertyName===a);if(l&&o===l.defaultValue)return;const p=typeof o=="string"?`'${o}'`:o.toString();e.push(`.${a}=\${${p}}`)}),this.dispatchEvent(new CustomEvent("propsApplied",{detail:{stringifiedProps:e.join(`
  `),appliedProps:t}}))}static get styles(){return[w,x`
        .settings-options {
          background-color: var(--primary-background-color);
          padding: 1em;
        }

        .prop-section {
          text-align: left;
          padding-top: 0.75em;
          font-size: var(--font-size-standard--, 1em);
        }
      `]}};S([c({type:Object})],f.prototype,"propInputData",2);S([C(".prop-input")],f.prototype,"propInputs",2);f=S([v("story-props-settings")],f);var U=Object.defineProperty,j=Object.getOwnPropertyDescriptor,n=(e,t,s,a)=>{for(var o=a>1?void 0:a?j(t,s):t,l=e.length-1,p;l>=0;l--)(p=e[l])&&(o=(a?p(t,s,o):p(o))||o);return a&&o&&U(t,s,o),o};let r=class extends ${constructor(){super(...arguments),this.elementTag="",this.elementClassName="",this.labs=!1,this.focused=!1,this.detailsVisible=!1,this.shouldShowPropertySettings=!1,this.shouldShowUsageNotes=!1,this.copiedKey=null}willUpdate(e){e.has("elementTag")&&(this.focused=this.elementTag===I(window.location.hash),this.detailsVisible=this.focused)}render(){return i`
      <div id="container">
        <h2>
          <code>&lt;${this.elementTag}&gt;</code>
          ${h(this.labs,()=>i`<img
                src=${E}
                alt="Labs icon"
                title="Labs"
                class="labs-icon"
              />`)}
        </h2>
        ${this.specTemplate}
        <h3>Demo</h3>
        <div class="slot-container" style=${m(this.stringifiedStyles)}>
          <slot
            name="demo"
            @slotchange=${this.handleDemoComponentSlotted}
          ></slot>
        </div>
        <button
          class="details-toggle ${this.detailsVisible?"expanded":"collapsed"}"
          @click=${()=>this.detailsVisible=!this.detailsVisible}
        >
          Import, Usage &amp; Settings
        </button>
        <div
          id="details"
          class="${this.detailsVisible?"expanded":"collapsed"}"
        >
          <div class="details-inner ${this.focused?"focused":""}">
            ${this.detailsTemplate}
          </div>
        </div>
      </div>
    `}get specTemplate(){const e=N[this.elementTag];return e?i`<p class="spec-links">
      Spec:
      ${e.section?i`<a href="specs.html#${e.section}">reference</a> ·`:d}
      <a href="${k}${e.doc}">docs/${e.doc}</a>
    </p>`:d}get detailsTemplate(){return i`
      <h3>
        Import
        <button
          class="copy-btn ${this.copiedKey==="import"?"copied":""}"
          @click=${()=>this.copyToClipboard(this.importCode,"import")}
        >
          ${this.copiedKey==="import"?"Copied!":"Copy"}
        </button>
      </h3>
      <syntax-highlighter
        language="typescript"
        .code=${this.importCode}
      ></syntax-highlighter>
      <h3>
        Usage
        <button
          class="copy-btn ${this.copiedKey==="usage"?"copied":""}"
          @click=${()=>this.copyToClipboard(this.customExampleUsage??this.exampleUsage,"usage")}
        >
          ${this.copiedKey==="usage"?"Copied!":"Copy"}
        </button>
      </h3>
      <syntax-highlighter
        language="auto"
        .code=${this.customExampleUsage??this.exampleUsage}
      ></syntax-highlighter>
      ${h(this.cssCode,()=>i`
          <h3>
            Styling
            <button
              class="copy-btn ${this.copiedKey==="styling"?"copied":""}"
              @click=${()=>this.copyToClipboard(this.cssCode,"styling")}
            >
              ${this.copiedKey==="styling"?"Copied!":"Copy"}
            </button>
          </h3>
          <syntax-highlighter
            language="css"
            .code=${this.cssCode}
          ></syntax-highlighter>
        `)}
      <div class="two-col">
        <div class="left-col">
          <h3>Settings</h3>
          ${h(!!this.propInputData,()=>i`
              <story-props-settings
                .propInputData=${this.propInputData}
                @propsApplied=${this.handlePropsApplied}
              ></story-props-settings>
            `)}
          ${h(!this.propInputData&&!this.shouldShowPropertySettings,()=>i`<p class="section-placeholder">No settings to adjust</p>`)}
          <div
            class="slot-container ${this.shouldShowPropertySettings?"":"hidden"}"
            @slotchange=${this.handleSettingsSlotChange}
          >
            <slot name="settings"></slot>
          </div>
        </div>
        <div class="right-col">
          <h3>Styles</h3>
          ${h(!!this.styleInputData,()=>i`
              <story-styles-settings
                .styleInputData=${this.styleInputData}
                @stylesApplied=${this.handleStylesApplied}
              ></story-styles-settings>
            `,()=>i`<p class="section-placeholder">No styles to adjust</p>`)}
        </div>
      </div>
      ${h(this.shouldShowUsageNotes,()=>i` <h3>Usage Notes</h3>`)}
      <div class="slot-container">
        <slot
          name="usage-notes"
          @slotchange=${this.handleUsageNotesSlotChange}
        ></slot>
      </div>
    `}async copyToClipboard(e,t){try{await navigator.clipboard.writeText(e),this.copiedKey=t,clearTimeout(this._copyTimeout),this._copyTimeout=setTimeout(()=>this.copiedKey=null,2e3)}catch(s){console.warn("Clipboard write failed:",s)}}get importCode(){return this.elementClassName?`import '${this.modulePath}';
import { ${this.elementClassName} } from '${this.modulePath}';`:`import '${this.modulePath}';`}get exampleUsage(){const e=this.defaultUsageProps?"  "+this.defaultUsageProps+`
`:"",t=this.stringifiedProps?"  "+this.stringifiedProps+`
`:"",s=!!e||!!t,a=this.defaultSlottedContent&&s?`
 `+this.defaultSlottedContent+`
`:this.defaultSlottedContent;return`<${this.elementTag}${s?`
`:""}${e}${t}>${a??""}</${this.elementTag}>`}get cssCode(){return this.stringifiedStyles?`${this.elementTag} {
 ${this.stringifiedStyles}
}`:""}get modulePath(){const e=this.importPath??`${this.elementTag}/${this.elementTag}`;return this.labs?`@internetarchive/elements/labs/${e}`:`@internetarchive/elements/${e}`}handleSettingsSlotChange(e){const t=e.target.assignedElements();this.shouldShowPropertySettings=t.length>0}handleUsageNotesSlotChange(e){const t=e.target.assignedElements();this.shouldShowUsageNotes=t.length>0}handleDemoComponentSlotted(e){const t=e.target.assignedElements()[0];t&&(this.slottedDemoComponent=t)}handleStylesApplied(e){this.stringifiedStyles=e.detail.styles||void 0}handlePropsApplied(e){const t=e.detail.stringifiedProps,s=e.detail.appliedProps;if(typeof t!="string"||!s)return;this.stringifiedProps=t;const a=this.slottedDemoComponent;a&&s.forEach(o=>{Reflect.set(a,o.propName,o.value)})}static get styles(){return[w,x`
        #container {
          background: var(--ia-color-surface-raised--);
          padding: 0 var(--ia-space-3--) var(--ia-space-3--);
          margin-bottom: 1.6rem;
          border: var(--ia-border-card--);
          border-radius: var(--ia-radius-default--);
          box-shadow: var(--ia-shadow-raised--);
        }

        #details {
          display: grid;
          grid-template-rows: 1fr;
          transition: grid-template-rows 0.2s ease;
        }

        #details.collapsed {
          grid-template-rows: 0fr;
        }

        .details-inner {
          font-size: 14px;
          overflow: hidden;
          min-height: 0;
        }

        h2 {
          font-size: 1.36rem;
          font-weight: 600;
          margin: 10px 0 8px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        h3 {
          font-size: 1.12rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--ia-color-text-secondary--);
          display: flex;
          align-items: center;
          gap: 5px;
          margin: 8px 0 4px;
          position: relative;
          z-index: 1;
        }

        .details-toggle {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-top: 6px;
          font-size: 1.12rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--ia-color-text-secondary--);
          cursor: pointer;
          user-select: none;
          border: none;
          background: none;
          padding: 0;
        }

        .details-toggle::before {
          content: '▾';
          font-size: 1.04rem;
          display: inline-block;
          transition: transform 0.15s;
        }

        .details-toggle.collapsed::before {
          transform: rotate(-90deg);
        }

        .copy-btn {
          background: none;
          border: var(--ia-border-control--);
          border-radius: var(--ia-radius-sm--);
          padding: 1px 7px;
          font-size: 1.12rem;
          cursor: pointer;
          color: var(--ia-color-text-secondary--);
          line-height: 1.4;
        }

        .copy-btn:hover {
          background: var(--ia-color-action-primary-fill--);
          color: var(--ia-color-action-primary-text--);
          border-color: var(--ia-color-action-primary-fill--);
        }

        .copy-btn.copied {
          background: var(--ia-color-status-success--);
          color: var(--ia-color-text-inverse--);
          border-color: var(--ia-color-status-success--);
        }

        .spec-links {
          margin: -4px 0 8px;
          font-size: 1.2rem;
          color: var(--ia-color-text-secondary--);
        }

        .spec-links a {
          color: var(--ia-color-text-link--);
        }

        .slot-container {
          background-color: var(--primary-background-color);
          padding: 0.5em;
        }

        .slot-container.hidden {
          display: none;
        }

        .two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 12px;
        }

        /* Side by side on a phone, Settings and Styles get half the width
           each, which wraps every radio group and clips the style inputs.
           Matches NARROW_VIEWPORT in app-root.ts. */
        @media (max-width: 640px) {
          .two-col {
            grid-template-columns: 1fr;
          }
        }

        .left-col,
        .right-col {
          min-width: 0;
        }

        .section-placeholder {
          font-size: 1.248rem;
          color: var(--ia-color-text-secondary--);
          margin: 4px 0;
          font-style: italic;
        }

        .details-inner syntax-highlighter {
          display: block;
          --syntax-max-height: 8.8rem;
        }

        /* One element on the page means nothing else is competing for the
           height, so let the snippets run their full length rather than
           scroll inside a short box. */
        .details-inner.focused syntax-highlighter {
          --syntax-max-height: none;
        }

        .labs-icon {
          width: 20px;
          height: 20px;
          vertical-align: middle;
        }
      `]}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._copyTimeout)}};n([c({type:String})],r.prototype,"elementTag",2);n([c({type:String})],r.prototype,"elementClassName",2);n([c({type:String})],r.prototype,"customExampleUsage",2);n([c({type:String})],r.prototype,"defaultUsageProps",2);n([c({type:String})],r.prototype,"defaultSlottedContent",2);n([c({type:Object})],r.prototype,"styleInputData",2);n([c({type:Object})],r.prototype,"propInputData",2);n([c({type:Boolean})],r.prototype,"labs",2);n([c({type:String})],r.prototype,"importPath",2);n([u()],r.prototype,"focused",2);n([u()],r.prototype,"detailsVisible",2);n([u()],r.prototype,"stringifiedStyles",2);n([u()],r.prototype,"stringifiedProps",2);n([u()],r.prototype,"shouldShowPropertySettings",2);n([u()],r.prototype,"shouldShowUsageNotes",2);n([u()],r.prototype,"slottedDemoComponent",2);n([u()],r.prototype,"copiedKey",2);r=n([v("story-template")],r);export{h as n,m as o,C as r};
