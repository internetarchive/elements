import{d as B,f as D,D as O,A as f,a as m,n as h,e as I,i as S,b as d,m as T,c as k,r as y}from"./index-DgCIre1J.js";import{l as _}from"./localized-decorator-jcVA-6g2.js";import"./story-template-BHJh11oo.js";import{l as g,M as w,p as C,v as x,j as P,d as E}from"./directive-helpers-6hhazi2l.js";import"./ia-dropdown-C1tpKkSh.js";import{c as t,i as j,a as L,b as V,s as A,w as M,y as U,d as z,e as b}from"./channels-DT1qZ8sI.js";import"./syntax-highlighter-CIUakjXU.js";import"./theme-styles-DKJTT3QU.js";import"./query-assigned-elements-BE1nryyh.js";import"./ia-icon-label-CCg7Yoqc.js";import"./style-map-DSCRtTuz.js";const $=e=>E(e)?e._$litType$.h:e.strings,F=B(class extends D{constructor(e){super(e),this.et=new WeakMap}render(e){return[e]}update(e,[o]){const l=g(this.it)?$(this.it):null,a=g(o)?$(o):null;if(l!==null&&(a===null||l!==a)){const i=w(e).pop();let s=this.et.get(l);if(s===void 0){const n=document.createDocumentFragment();s=O(f,n),s.setConnected(!1),this.et.set(l,s)}C(s,[i]),x(s,void 0,i)}if(a!==null){if(l===null||l!==a){const i=this.et.get(a);if(i!==void 0){const s=w(i).pop();P(e),x(e,void 0,s),C(e,[s])}}this.it=o}else this.it=void 0;return this.render(o)}}),H=m`
  section#radio {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  #radio #selector-title {
    margin-right: 5px;
  }

  #radio ul {
    display: inline-block;
  }

  #radio ul {
    border-radius: 50px;
    display: inline-flex;
    align-content: flex-start;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
  }

  #radio li {
    border: 1px solid #fff;
  }

  #radio li:first-child {
    border-top-left-radius: 50px;
    border-bottom-left-radius: 50px;
    padding-left: 5px;
  }
  #radio li:first-child ia-icon-label {
    margin-left: 5px;
  }

  #radio li:last-child {
    border-top-right-radius: 50px;
    border-bottom-right-radius: 50px;
    padding-right: 10px;
    padding-left: 5px;
  }

  #radio li:last-child ia-icon-label {
    margin-right: 5px;
  }

  #radio li:not(:last-child) {
    border-right: none;
    padding-right: 5px;
    padding-left: 5px;
  }

  /* Demarcate when hovering next to selected channel */
  #radio li > ia-icon-label {
    height: 30px;
    padding: 5px;
    box-sizing: border-box;
  }
  /* End demarcation */
`;var W=Object.defineProperty,G=Object.getOwnPropertyDescriptor,c=(e,o,l,a)=>{for(var i=a>1?void 0:a?G(o,l):o,s=e.length-1,n;s>=0;s--)(n=e[s])&&(i=(a?n(o,l,i):n(i))||i);return a&&i&&W(o,l,i),i};const v={postInit:"postInit",channelChange:"channelChange"};let r=class extends S{constructor(){super(...arguments),this.youtube=!1,this.spotify=!1,this.beta=!1,this.webamp=!0,this.samples=!1,this.backgroundTheme="dark",this.selected=t.ia,this.displayStyle="radio",this.url=""}firstUpdated(){this.dispatchEvent(new CustomEvent(v.postInit,{detail:{channel:this.selected},composed:!0,bubbles:!0}))}emitChannelChanged(){this.dispatchEvent(new CustomEvent(v.channelChange,{detail:{channel:this.selected},composed:!0,bubbles:!0}))}iaClicked(){this.selected!==t.ia&&(this.selected=t.ia,this.emitChannelChanged())}betaClicked(){this.selected!==t.beta&&(this.selected=t.beta,this.emitChannelChanged())}spotifyClicked(){this.selected!==t.spotify&&(this.selected=t.spotify,this.emitChannelChanged())}webampClicked(){this.selected!==t.webamp&&(this.selected=t.webamp,this.emitChannelChanged())}youtubeClicked(){this.selected!==t.youtube&&(this.selected=t.youtube,this.emitChannelChanged())}dropdownOptionSelected(e){this.selected=e.id,this.emitChannelChanged(),this.iaDropdown.open=!1}get iaLinkSelector(){const e=this.selected===t.ia?"selected":"";return d`
      <li class=${e}>
        ${j({samples:this.samples,selected:this.selected===t.ia,onClick:()=>this.iaClicked(),href:this.url})}
      </li>
    `}get iaButtonSelector(){const e=this.selected===t.ia?"selected":"";return d`
      <li class=${e}>
        ${L({samples:this.samples,selected:this.selected===t.ia,onClick:()=>this.iaClicked()})}
      </li>
    `}get iaBetaSelector(){const e=this.selected===t.beta?"selected":"";return d`
      <li class=${e}>
        ${V({selected:this.selected===t.beta,onClick:()=>this.betaClicked()})}
      </li>
    `}get spotifySelector(){const e=this.selected===t.spotify?"selected":"";return d`
      <li class=${e}>
        ${A({selected:this.selected===t.spotify,onClick:()=>this.spotifyClicked()})}
      </li>
    `}get webampSelector(){const e=this.selected===t.webamp?"selected":"";return d`
      <li class=${e}>
        ${M({href:this.url||window.location.href,selected:this.selected===t.webamp,onClick:()=>this.webampClicked()})}
      </li>
    `}get youtubeSelector(){const e=this.selected===t.youtube?"selected":"";return d`
      <li class=${e}>
        ${U({selected:this.selected===t.youtube,onClick:()=>this.youtubeClicked()})}
      </li>
    `}get properIaSelector(){return this.selected===t.webamp?this.iaLinkSelector:this.iaButtonSelector}toggleDisplayStyle(){const e=this.displayStyle==="dropdown"?"radio":"dropdown";this.displayStyle=e}shouldShowChannelType(e){const o=this.selected===e;return this.displayStyle==="radio"?!0:!(this.displayStyle==="dropdown"&&o)}get dropdownOptions(){const{samples:e,beta:o,spotify:l,webamp:a,youtube:i,url:s,selected:n}=this;return z({selectedOption:n,samples:!!e,beta:o,spotify:l,youtube:i,href:s,onClick:this.dropdownOptionSelected.bind(this)})}get currentlySelectedIcon(){switch(this.selected){case t.beta:return b.beta;case t.spotify:return b.spotify;case t.youtube:return b.youtube;case t.webamp:return b.webamp;default:return b.ia}}get dropdown(){return d`
      <ia-dropdown
        displayCaret
        .options=${this.dropdownOptions}
        .selectedOption=${this.selected}
        class=${this.backgroundTheme}
      >
        <span slot="dropdown-label">${this.currentlySelectedIcon}</span>
      </ia-dropdown>
    `}get radioView(){return d`
      <div id="selector-title"><h4>${T("Play from:")}</h4></div>
      <div>
        <ul>
          ${this.properIaSelector} ${this.beta?this.iaBetaSelector:f}
          ${this.youtube?this.youtubeSelector:f}
          ${this.spotify?this.spotifySelector:f}
          ${this.webamp?this.webampSelector:f}
        </ul>
      </div>
    `}render(){return d`
      <section
        id=${this.displayStyle}
        class="${this.displayStyle} ${this.backgroundTheme}"
      >
        ${F(this.displayStyle==="radio"?this.radioView:this.dropdown)}
      </section>
    `}};r.styles=[m`
      :host {
        display: block;
      }

      :host(:focus) {
        outline: none;
      }

      section.radio ul,
      section.radio h4 {
        color: #fff;
      }

      section.radio.light h4 {
        color: #222;
      }

      ia-dropdown.light {
        --channel-selector-dropdown-text-color: #222;
        color: var(--channel-selector-dropdown-text-color, #222);
        --dropdownCaretColor: var(--channel-selector-dropdown-text-color, #222);
      }

      ia-dropdown {
        --dropdownBgColor: #333;
        --dropdownHoverBgColor: #474747;
        color: var(--channel-selector-dropdown-text-color, #fff);
        --dropdownCaretColor: var(--channel-selector-dropdown-text-color, #fff);
      }

      ia-dropdown.light img.ia,
      ia-dropdown.light img.ia-beta,
      ia-dropdown.light img.webamp {
        filter: invert(1);
      }

      h4 {
        margin: 0;
      }

      a:link,
      a:visited,
      a:active,
      a {
        color: inherit;
        text-decoration: none;
      }

      button {
        color: inherit;
        background: none;
        border: none;
        padding: 0;
        font: inherit;
        cursor: pointer;
        outline: inherit;
        margin: 0;
      }

      li > *,
      #dropdown .selected-option {
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        align-content: center;
        justify-content: center;
        align-items: center;
        width: 100%;
      }

      li:hover {
        background-color: var(--channel-selector-hover-bg-color, #474747);
      }

      li.selected {
        background-color: #fff;
        color: #2c2c2c;
      }

      ul,
      li {
        list-style-type: none;
        padding: 0;
        margin: 0;
      }

      li {
        display: flex;
        height: 30px;
        background-color: #333;
      }

      #dropdown .close,
      .sr-only {
        width: 1px;
        height: 1px;
        padding: 0px;
        margin: -1px;
        overflow: hidden;
        clip: rect(0px, 0px, 0px, 0px);
        border: 0px;
        display: block;
      }

      #radio .selected-option {
        display: none;
      }

      li a.ia {
        display: flex;
      }

      *[slot='dropdown-label'] img {
        height: 30px !important;
        width: 30px !important;
        display: block;
      }
    `,H];c([h({attribute:!0,type:Boolean,reflect:!0})],r.prototype,"youtube",2);c([h({attribute:!0,type:Boolean,reflect:!0})],r.prototype,"spotify",2);c([h({attribute:!0,type:Boolean,reflect:!0})],r.prototype,"beta",2);c([h({attribute:!0,type:Boolean,reflect:!0})],r.prototype,"webamp",2);c([h({attribute:!0,type:Boolean,reflect:!0})],r.prototype,"samples",2);c([h({attribute:!0,type:String,reflect:!0})],r.prototype,"backgroundTheme",2);c([h({type:String,reflect:!0})],r.prototype,"selected",2);c([h({type:String,reflect:!0})],r.prototype,"displayStyle",2);c([h({type:String})],r.prototype,"url",2);c([I("ia-dropdown")],r.prototype,"iaDropdown",2);r=c([k("ia-music-channel-selector"),_()],r);var N=Object.defineProperty,R=Object.getOwnPropertyDescriptor,u=(e,o,l,a)=>{for(var i=a>1?void 0:a?R(o,l):o,s=e.length-1,n;s>=0;s--)(n=e[s])&&(i=(a?n(o,l,i):n(i))||i);return a&&i&&N(o,l,i),i};const Y=[{label:"Dropdown text color",cssVariable:"--channel-selector-dropdown-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Hover background (radio style only)",cssVariable:"--channel-selector-hover-bg-color",defaultValue:"#ffffff",inputType:"color"}],q=[{prop:"youtube",label:"YouTube"},{prop:"spotify",label:"Spotify"},{prop:"beta",label:"Beta player"},{prop:"webamp",label:"Webamp"},{prop:"samples",label:"Samples only"}];let p=class extends S{constructor(){super(...arguments),this.displayStyle="radio",this.youtube=!0,this.spotify=!0,this.beta=!1,this.webamp=!0,this.samples=!1,this.lastChannel="(none yet)"}render(){return d`
      <story-template
        elementTag="ia-music-channel-selector"
        elementClassName="IAMusicChannelSelector"
        importPath="ia-music-player/ia-music-channel-selector"
        .customExampleUsage=${this.exampleUsage}
        .styleInputData=${{settings:Y}}
      >
        <div slot="demo">
          <div class="demo-box">
            <ia-music-channel-selector
              displayStyle=${this.displayStyle}
              ?youtube=${this.youtube}
              ?spotify=${this.spotify}
              ?beta=${this.beta}
              ?webamp=${this.webamp}
              ?samples=${this.samples}
              @channelChange=${this.handleChannelChange}
            ></ia-music-channel-selector>
          </div>
          <p>Last channel: <strong>${this.lastChannel}</strong></p>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__display">Display style</label></td>
              <td>
                <select
                  id="settings__display"
                  @change=${e=>{this.displayStyle=e.target.value}}
                >
                  <option value="radio" selected>radio</option>
                  <option value="dropdown">dropdown</option>
                </select>
              </td>
            </tr>
            ${q.map(({prop:e,label:o})=>d`
                <tr>
                  <td><label for="settings__${e}">${o}</label></td>
                  <td>
                    <input
                      type="checkbox"
                      id="settings__${e}"
                      .checked=${this[e]}
                      @change=${l=>{this[e]=l.target.checked}}
                    />
                  </td>
                </tr>
              `)}
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Lets the listener pick where to play an item from. Each channel is
            switched on with a boolean attribute. The element fires
            <code>postInit</code> once when it first renders and
            <code>channelChange</code> whenever the selection changes, both with
            the channel in <code>detail.channel</code>.
          </p>
        </div>
      </story-template>
    `}get exampleUsage(){return`<ia-music-channel-selector
  displayStyle="radio"
  youtube
  spotify
  @channelChange=\${this.handleChannelChange}
></ia-music-channel-selector>`}handleChannelChange(e){this.lastChannel=e.detail.channel}static get styles(){return m`
      .demo-box {
        padding: 10px;
        background: #2c2c2c;
        border-radius: 4px;
      }
    `}};u([y()],p.prototype,"displayStyle",2);u([y()],p.prototype,"youtube",2);u([y()],p.prototype,"spotify",2);u([y()],p.prototype,"beta",2);u([y()],p.prototype,"webamp",2);u([y()],p.prototype,"samples",2);u([y()],p.prototype,"lastChannel",2);p=u([k("ia-music-channel-selector-story"),_()],p);export{p as IAMusicChannelSelectorStory};
