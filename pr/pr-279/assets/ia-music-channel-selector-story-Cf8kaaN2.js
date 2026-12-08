import{f as j,g as A,D as V,A as f,a as $,b as a,m as p,d as v,n as y,e as M,i as P,c as I,r as g}from"./index-wY6G_nKr.js";import{l as O}from"./localized-decorator-DYIM-Ckf.js";import"./story-template-CcOaAo3w.js";import{l as C,M as S,p as k,v as D,j as U,d as W}from"./directive-helpers-CfCdNKuE.js";import"./ia-dropdown-BHNt2WxK.js";import"./ia-icon-label-Bm9rBpgo.js";import{o as x}from"./style-map-Cxh1GNkF.js";import"./syntax-highlighter-D3LkhYRr.js";import"./theme-styles-BettqAHE.js";import"./query-assigned-elements-CBI5ElQd.js";const _=e=>W(e)?e._$litType$.h:e.strings,Y=j(class extends A{constructor(e){super(e),this.et=new WeakMap}render(e){return[e]}update(e,[t]){const i=C(this.it)?_(this.it):null,s=C(t)?_(t):null;if(i!==null&&(s===null||i!==s)){const o=S(e).pop();let n=this.et.get(i);if(n===void 0){const d=document.createDocumentFragment();n=V(f,d),n.setConnected(!1),this.et.set(i,n)}k(n,[o]),D(n,void 0,o)}if(s!==null){if(i===null||i!==s){const o=this.et.get(s);if(o!==void 0){const n=S(o).pop();U(e),D(e,void 0,n),k(e,[n])}}this.it=t}else this.it=void 0;return this.render(t)}}),z=$`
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
`,l={ia:"ia",beta:"beta",youtube:"youtube",spotify:"spotify",webamp:"webamp"},r={get iaSamples(){return p("Samples")},get iaPlayer(){return p("Player")},get beta(){return p("Beta")},get spotify(){return p("Spotify")},get webamp(){return p("Webamp")},get youtube(){return p("YouTube")}},u={get ia(){return a`<img
      class="ia"
      src="https://archive.org/images/music-theater/internet-archive.svg"
      alt=${p("Internet Archive logo")}
      style="height: 20px; width: 20px;"
    />`},get beta(){return a`<img
      class="ia-beta"
      src="https://archive.org/images/music-theater/streaming.svg"
      alt=${p("Internet Archive beta player logo")}
      style="height: 20px; width: 20px;"
    />`},get spotify(){return a`<img
      class="spotify"
      src="https://archive.org/images/music-theater/spotify.svg"
      alt=${p("Spotify logo")}
      style="display: block;"
    />`},get webamp(){return a`<img
      class="webamp"
      src="https://archive.org/images/music-theater/webamp.svg"
      alt=${p("Webamp logo")}
      style="height: 20px;"
    />`},get youtube(){return a`<img
      class="youtube"
      src="https://archive.org/images/music-theater/youtube.svg"
      alt=${p("YouTube logo")}
      style="height: 20px; width: 20px; display: block;"
    />`}},w=({label:e=r.iaPlayer,selected:t})=>{const s=x({filter:t?"invert(1)":"invert(0)",height:"20px",width:"20px"}),o=v({selected:t,"invert-icon-at-hover-selected":t});return a`
    <ia-icon-label class=${o}>
      <span slot="icon" style=${s}>${u.ia}</span>
      <span>${e}</span>
    </ia-icon-label>
  `},L=e=>{const i=x({filter:e?"invert(1)":"invert(0)",height:"20px",width:"20px"}),s=v({selected:e,"invert-icon-at-hover-selected":e});return a`
    <ia-icon-label class=${s}>
      <span slot="icon" style=${i}>${u.beta}</span>
      <span>${r.beta}</span>
    </ia-icon-label>
  `},T=e=>a`
  <ia-icon-label class="${e?"selected":""}">
    <span slot="icon">${u.spotify}</span>
    <span>${r.spotify}</span>
  </ia-icon-label>
`,H=e=>{const i=x({filter:e?"invert(1)":"invert(0)",height:"20px",width:"20px"}),s=v({selected:e,"invert-icon-at-hover-selected":e});return a`
    <ia-icon-label class=${s}>
      <span slot="icon" style=${i}>${u.webamp}</span>
      <span>${r.webamp}</span>
    </ia-icon-label>
  `},E=e=>a`
  <ia-icon-label class="${e?"selected":""}">
    <span slot="icon">${u.youtube}</span>
    <span>${r.youtube}</span>
  </ia-icon-label>
`,F=({samples:e,onClick:t,href:i,selected:s})=>{const o=e?r.iaSamples:r.iaPlayer;return a`
    <a href=${i} @click=${()=>t()}>${w({label:o,selected:s})}</button>
  `},G=({samples:e,onClick:t,selected:i})=>{const s=e?r.iaSamples:r.iaPlayer;return a`
    <button @click=${o=>t(o)} class="ia">
      ${w({label:s,selected:i})}
    </button>
  `},N=({onClick:e,selected:t})=>a`<button
    @click=${i=>e(i)}
    class="ia-beta"
  >
    ${L(t)}
  </button>`,R=({onClick:e,selected:t})=>a`<button @click=${i=>e(i)} class="sp">
    ${T(t)}
  </button>`,q=({onClick:e,href:t,selected:i})=>{const s=`${t}?webamp=default`;return a`
    <a href=${s} @click=${o=>e(o)} class="wa">${H(i)}</button>
  `},J=({onClick:e,selected:t})=>a`<button @click=${i=>e(i)} class="yt">
    ${E(t)}
  </button>`,K=({samples:e,onClick:t,href:i,selectedOption:s})=>({url:i,selectedHandler:n=>{t(n)},label:w({label:e?r.iaSamples:r.iaPlayer,selected:s===l.ia}),id:l.ia}),Q=({samples:e,onClick:t,selectedOption:i})=>({selectedHandler:o=>{t(o)},label:w({label:e?r.iaSamples:r.iaPlayer,selected:i===l.ia}),id:l.ia}),X=({onClick:e,selectedOption:t})=>({selectedHandler:s=>{e(s)},label:L(t===l.beta),id:l.beta}),Z=({onClick:e,selectedOption:t})=>({selectedHandler:s=>{e(s)},label:T(t===l.spotify),id:l.spotify}),ee=({href:e,onClick:t,selectedOption:i})=>{const s=o=>{t(o)};return{url:`${e}?webamp=default`,selectedHandler:s,label:H(i===l.webamp),id:l.webamp}},te=({onClick:e,selectedOption:t})=>({selectedHandler:s=>{e(s)},label:E(t===l.youtube),id:l.youtube}),ie=e=>{const{spotify:t,beta:i,youtube:s,selectedOption:o}=e;return[o===l.webamp?K(e):Q(e),i?X(e):null,t?Z(e):null,s?te(e):null,ee(e)].filter(Boolean)};var se=Object.defineProperty,le=Object.getOwnPropertyDescriptor,h=(e,t,i,s)=>{for(var o=s>1?void 0:s?le(t,i):t,n=e.length-1,d;n>=0;n--)(d=e[n])&&(o=(s?d(t,i,o):d(o))||o);return s&&o&&se(t,i,o),o};const B={postInit:"postInit",channelChange:"channelChange"};let c=class extends P{constructor(){super(...arguments),this.youtube=!1,this.spotify=!1,this.beta=!1,this.webamp=!0,this.samples=!1,this.backgroundTheme="dark",this.selected=l.ia,this.displayStyle="radio",this.url=""}firstUpdated(){this.dispatchEvent(new CustomEvent(B.postInit,{detail:{channel:this.selected},composed:!0,bubbles:!0}))}emitChannelChanged(){this.dispatchEvent(new CustomEvent(B.channelChange,{detail:{channel:this.selected},composed:!0,bubbles:!0}))}iaClicked(){this.selected!==l.ia&&(this.selected=l.ia,this.emitChannelChanged())}betaClicked(){this.selected!==l.beta&&(this.selected=l.beta,this.emitChannelChanged())}spotifyClicked(){this.selected!==l.spotify&&(this.selected=l.spotify,this.emitChannelChanged())}webampClicked(){this.selected!==l.webamp&&(this.selected=l.webamp,this.emitChannelChanged())}youtubeClicked(){this.selected!==l.youtube&&(this.selected=l.youtube,this.emitChannelChanged())}dropdownOptionSelected(e){this.selected=e.id,this.emitChannelChanged(),this.iaDropdown.open=!1}get iaLinkSelector(){const e=this.selected===l.ia?"selected":"";return a`
      <li class=${e}>
        ${F({samples:this.samples,selected:this.selected===l.ia,onClick:()=>this.iaClicked(),href:this.url})}
      </li>
    `}get iaButtonSelector(){const e=this.selected===l.ia?"selected":"";return a`
      <li class=${e}>
        ${G({samples:this.samples,selected:this.selected===l.ia,onClick:()=>this.iaClicked()})}
      </li>
    `}get iaBetaSelector(){const e=this.selected===l.beta?"selected":"";return a`
      <li class=${e}>
        ${N({selected:this.selected===l.beta,onClick:()=>this.betaClicked()})}
      </li>
    `}get spotifySelector(){const e=this.selected===l.spotify?"selected":"";return a`
      <li class=${e}>
        ${R({selected:this.selected===l.spotify,onClick:()=>this.spotifyClicked()})}
      </li>
    `}get webampSelector(){const e=this.selected===l.webamp?"selected":"";return a`
      <li class=${e}>
        ${q({href:this.url||window.location.href,selected:this.selected===l.webamp,onClick:()=>this.webampClicked()})}
      </li>
    `}get youtubeSelector(){const e=this.selected===l.youtube?"selected":"";return a`
      <li class=${e}>
        ${J({selected:this.selected===l.youtube,onClick:()=>this.youtubeClicked()})}
      </li>
    `}get properIaSelector(){return this.selected===l.webamp?this.iaLinkSelector:this.iaButtonSelector}toggleDisplayStyle(){const e=this.displayStyle==="dropdown"?"radio":"dropdown";this.displayStyle=e}shouldShowChannelType(e){const t=this.selected===e;return this.displayStyle==="radio"?!0:!(this.displayStyle==="dropdown"&&t)}get dropdownOptions(){const{samples:e,beta:t,spotify:i,webamp:s,youtube:o,url:n,selected:d}=this;return ie({selectedOption:d,samples:!!e,beta:t,spotify:i,youtube:o,href:n,onClick:this.dropdownOptionSelected.bind(this)})}get currentlySelectedIcon(){switch(this.selected){case l.beta:return u.beta;case l.spotify:return u.spotify;case l.youtube:return u.youtube;case l.webamp:return u.webamp;default:return u.ia}}get dropdown(){return a`
      <ia-dropdown
        displayCaret
        .options=${this.dropdownOptions}
        .selectedOption=${this.selected}
        class=${this.backgroundTheme}
      >
        <span slot="dropdown-label">${this.currentlySelectedIcon}</span>
      </ia-dropdown>
    `}get radioView(){return a`
      <div id="selector-title"><h4>${p("Play from:")}</h4></div>
      <div>
        <ul>
          ${this.properIaSelector} ${this.beta?this.iaBetaSelector:f}
          ${this.youtube?this.youtubeSelector:f}
          ${this.spotify?this.spotifySelector:f}
          ${this.webamp?this.webampSelector:f}
        </ul>
      </div>
    `}render(){return a`
      <section
        id=${this.displayStyle}
        class="${this.displayStyle} ${this.backgroundTheme}"
      >
        ${Y(this.displayStyle==="radio"?this.radioView:this.dropdown)}
      </section>
    `}};c.styles=[$`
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
    `,z];h([y({attribute:!0,type:Boolean,reflect:!0})],c.prototype,"youtube",2);h([y({attribute:!0,type:Boolean,reflect:!0})],c.prototype,"spotify",2);h([y({attribute:!0,type:Boolean,reflect:!0})],c.prototype,"beta",2);h([y({attribute:!0,type:Boolean,reflect:!0})],c.prototype,"webamp",2);h([y({attribute:!0,type:Boolean,reflect:!0})],c.prototype,"samples",2);h([y({attribute:!0,type:String,reflect:!0})],c.prototype,"backgroundTheme",2);h([y({type:String,reflect:!0})],c.prototype,"selected",2);h([y({type:String,reflect:!0})],c.prototype,"displayStyle",2);h([y({type:String})],c.prototype,"url",2);h([M("ia-dropdown")],c.prototype,"iaDropdown",2);c=h([I("ia-music-channel-selector"),O()],c);var oe=Object.defineProperty,ae=Object.getOwnPropertyDescriptor,m=(e,t,i,s)=>{for(var o=s>1?void 0:s?ae(t,i):t,n=e.length-1,d;n>=0;n--)(d=e[n])&&(o=(s?d(t,i,o):d(o))||o);return s&&o&&oe(t,i,o),o};const ne=[{label:"Dropdown text color",cssVariable:"--channel-selector-dropdown-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Hover background (radio style only)",cssVariable:"--channel-selector-hover-bg-color",defaultValue:"#ffffff",inputType:"color"}],re=[{prop:"youtube",label:"YouTube"},{prop:"spotify",label:"Spotify"},{prop:"beta",label:"Beta player"},{prop:"webamp",label:"Webamp"},{prop:"samples",label:"Samples only"}];let b=class extends P{constructor(){super(...arguments),this.displayStyle="radio",this.youtube=!0,this.spotify=!0,this.beta=!1,this.webamp=!0,this.samples=!1,this.lastChannel="(none yet)"}render(){return a`
      <story-template
        elementTag="ia-music-channel-selector"
        elementClassName="IAMusicChannelSelector"
        importPath="ia-music-player/ia-music-channel-selector"
        .customExampleUsage=${this.exampleUsage}
        .styleInputData=${{settings:ne}}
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
            ${re.map(({prop:e,label:t})=>a`
                <tr>
                  <td><label for="settings__${e}">${t}</label></td>
                  <td>
                    <input
                      type="checkbox"
                      id="settings__${e}"
                      .checked=${this[e]}
                      @change=${i=>{this[e]=i.target.checked}}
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
></ia-music-channel-selector>`}handleChannelChange(e){this.lastChannel=e.detail.channel}static get styles(){return $`
      .demo-box {
        padding: 10px;
        background: #2c2c2c;
        border-radius: 4px;
      }
    `}};m([g()],b.prototype,"displayStyle",2);m([g()],b.prototype,"youtube",2);m([g()],b.prototype,"spotify",2);m([g()],b.prototype,"beta",2);m([g()],b.prototype,"webamp",2);m([g()],b.prototype,"samples",2);m([g()],b.prototype,"lastChannel",2);b=m([I("ia-music-channel-selector-story"),O()],b);export{b as IAMusicChannelSelectorStory};
