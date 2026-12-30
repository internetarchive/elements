import{i as v,b as n,A as m,a as b,r as l,c as y}from"./index-C2L1yZZj.js";import"./ia-item-navigator-DnSAoAIb.js";import{v as f,s as u}from"./ia-itemnav-share-panel-DxrqGVNr.js";import{l as w}from"./list-CDvbnNMC.js";import{i as $}from"./ia-status-indicator-B6lGmFu_.js";import"./story-template-BItbzA7M.js";import"./collapse-sidebar-BBTuZOOE.js";import"./if-defined-PeHfFaXH.js";import"./download-url-CwtO5fl3.js";import"./viewable-files-CyKoTjbr.js";import"./localized-decorator-AhYHXZZl.js";import"./mediatype-web-Dv0m4Ne4.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-NJix2Dgb.js";import"./query-all-B0Xoq4Ix.js";var x=Object.defineProperty,T=Object.getOwnPropertyDescriptor,r=(e,t,a,s)=>{for(var i=s>1?void 0:s?T(t,a):t,h=e.length-1,g;h>=0;h--)(g=e[h])&&(i=(s?g(t,a,i):g(i))||i);return s&&i&&x(t,a,i),i};const V=$(w),O=[{name:"Midnight",values:{"--item-navigator-theater-bg-color":"#0d1b2a","--item-navigator-share-embed-bg":"#12233a","--item-navigator-menu-slider-bg":"#1b263b","--item-navigator-active-button-bg":"#2c3e50","--item-navigator-text-color":"#e0e6ed","--item-navigator-icon-color":"#e0e6ed","--item-navigator-icon-active-color":"#7fd8ff","--item-navigator-icon-inactive-color":"#9fb3c8","--item-navigator-border-color":"#5c7799","--item-navigator-active-file-border-color":"#4cc9f0"}},{name:"Forest",values:{"--item-navigator-theater-bg-color":"#08160c","--item-navigator-share-embed-bg":"#0e2413","--item-navigator-menu-slider-bg":"#14301a","--item-navigator-active-button-bg":"#1f4a29","--item-navigator-text-color":"#e8f5e9","--item-navigator-icon-color":"#e8f5e9","--item-navigator-icon-active-color":"#7bd88f","--item-navigator-icon-inactive-color":"#9dbca4","--item-navigator-border-color":"#4d8259","--item-navigator-active-file-border-color":"#7bd88f"}},{name:"Plum",values:{"--item-navigator-theater-bg-color":"#150c1a","--item-navigator-share-embed-bg":"#1f1226","--item-navigator-menu-slider-bg":"#2b1733","--item-navigator-active-button-bg":"#3d2147","--item-navigator-text-color":"#f3e8f7","--item-navigator-icon-color":"#f3e8f7","--item-navigator-icon-active-color":"#d9a6ff","--item-navigator-icon-inactive-color":"#b39ec0","--item-navigator-border-color":"#8a6398","--item-navigator-active-file-border-color":"#d09bff"}},{name:"Solarized",values:{"--item-navigator-theater-bg-color":"#00212b","--item-navigator-share-embed-bg":"#002b36","--item-navigator-menu-slider-bg":"#073642","--item-navigator-active-button-bg":"#0b4553","--item-navigator-text-color":"#eee8d5","--item-navigator-icon-color":"#eee8d5","--item-navigator-icon-active-color":"#5fd3c8","--item-navigator-icon-inactive-color":"#93a1a1","--item-navigator-border-color":"#4d8fa1","--item-navigator-active-file-border-color":"#5fd3c8"}},{name:"High Contrast",values:{"--item-navigator-theater-bg-color":"#000000","--item-navigator-share-embed-bg":"#000000","--item-navigator-menu-slider-bg":"#000000","--item-navigator-active-button-bg":"#1a1a1a","--item-navigator-text-color":"#ffffff","--item-navigator-icon-color":"#ffffff","--item-navigator-icon-active-color":"#ffff00","--item-navigator-icon-inactive-color":"#c0c0c0","--item-navigator-border-color":"#ffffff","--item-navigator-active-file-border-color":"#ffff00"}}],F="https://archive.org/embed",S="https://archive.org/download";function c(e,t,a,s,i){return{identifier:e,mediatype:a,pdfFile:i,title:t,file_prefix:e,file_subprefix:e,file_source:a==="pdf"?`${e}.pdf`:e,url_path:`/details/${e}`,image:"",author:"",orig_sort:s}}const d=[c("Dolly-Parton-Coat-Of-Many-Colors","Coat of Many Colors (album cover)","image",0),c("9to-5and-odd-jobs","9 to 5 and Odd Jobs","image",1),c("musikladen-77","Musikladen Concert, 1977","video",2),c("lp_rhinestone-original-soundtrack-record_various-dolly-parton-floyd-parton-kin-v","Rhinestone: Original Soundtrack Recording","audio",3),c("isbn_9780590899352","Coat of Many Colors","book",4),c("sounds-78-03","Sounds, 3/78","pdf",5,"sounds-78-03.pdf")],p={image:"images",pdf:"texts",video:"video",audio:"audio",book:"texts"};let o=class extends v{constructor(){super(...arguments),this.loaded=!0,this.viewAvailable=!0,this.mediatypeKnown=!1,this.customLoading=!1,this.headerOn=!0,this.fullscreen=!1,this.animationsOn=!0,this.sortOrderBy="default",this.sortedFiles=[...d],this.selectedSubPrefix=d[0].file_subprefix}handleFileListSorted(e){const{sortType:t,sortedFiles:a}=e.detail;this.sortOrderBy=t,this.sortedFiles=a}get selectedFile(){return d.find(e=>e.file_subprefix===this.selectedSubPrefix)??d[0]}get theaterSrc(){const e=this.selectedFile;return e.mediatype==="pdf"&&e.pdfFile?`${S}/${e.identifier}/${encodeURIComponent(e.pdfFile)}`:`${F}/${e.identifier}`}handleFileClick(e){const t=e.composedPath().find(i=>i instanceof HTMLAnchorElement);if(!t)return;e.preventDefault();const a=t.getAttribute("href"),s=d.find(i=>`//archive.org${i.url_path}`===a);s&&(this.selectedSubPrefix=s.file_subprefix)}get demoIdentifier(){return this.selectedFile.identifier}get menuContents(){const e={identifier:this.demoIdentifier,baseHost:"archive.org",subPrefix:""};return[{...e,id:"viewable-files",label:`Viewable Files (${d.length})`,icon:f,actionButton:n`
          <ia-itemnav-sort-files-button
            .fileListRaw=${d}
            .sortOrderBy=${this.sortOrderBy}
          ></ia-itemnav-sort-files-button>
        `,component:n`
          <ia-itemnav-viewable-files-panel
            baseHost="archive.org"
            subPrefix=${this.selectedSubPrefix}
            .fileList=${this.sortedFiles}
            .sortOrderBy=${this.sortOrderBy}
            @click=${t=>this.handleFileClick(t)}
          ></ia-itemnav-viewable-files-panel>
        `},{...e,id:"share",label:"Share this item",icon:u,component:n`
          <ia-itemnav-share-panel
            identifier=${this.selectedFile.identifier}
            baseHost="archive.org"
            type="item"
            .description=${this.selectedFile.title}
          ></ia-itemnav-share-panel>
        `},{...e,id:"about",label:"About This Item",icon:V,component:n`
          <p>
            The item navigator is a shell: each menu entry here is a "provider"
            supplying its own panel body. The theater on the right is slotted in
            by the host.
          </p>
        `}]}get menuShortcuts(){return[{id:"viewable-files",label:"Viewable Files",icon:f},{id:"share",label:"Share this item",icon:u}]}get styleInputData(){return{settings:[{label:"Base font size",cssVariable:"--item-navigator-base-font-size",defaultValue:10,inputType:"range",min:8,max:16,step:1,unit:"px"},{label:"Menu width",cssVariable:"--item-navigator-menu-width",defaultValue:320,inputType:"range",min:200,max:480,step:10,unit:"px"},{label:"Shortcut rail width",cssVariable:"--item-navigator-menu-margin",defaultValue:42,inputType:"range",min:30,max:64,step:2,unit:"px"},{label:"Loading indicator width",cssVariable:"--item-navigator-loading-indicator-width",defaultValue:5,inputType:"range",min:3,max:12,step:.5,unit:"em"},{label:"Animation timing",cssVariable:"--item-navigator-animation-timing",defaultValue:200,inputType:"range",min:0,max:800,step:50,unit:"ms"},{label:"Text color",cssVariable:"--item-navigator-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Icon color",cssVariable:"--item-navigator-icon-color",defaultValue:"#ffffff",inputType:"color"},{label:"Icon color · active",cssVariable:"--item-navigator-icon-active-color",defaultValue:"#ffffff",inputType:"color"},{label:"Icon color · inactive",cssVariable:"--item-navigator-icon-inactive-color",defaultValue:"#999999",inputType:"color"},{label:"Border color",cssVariable:"--item-navigator-border-color",defaultValue:"#4b4b4b",inputType:"color"},{label:"Active file border",cssVariable:"--item-navigator-active-file-border-color",defaultValue:"#538bc5",inputType:"color"},{label:"Theater background",cssVariable:"--item-navigator-theater-bg-color",defaultValue:"#000000",inputType:"color"},{label:"Menu drawer background",cssVariable:"--item-navigator-menu-slider-bg",defaultValue:"#212121",inputType:"color"},{label:"Active panel background",cssVariable:"--item-navigator-active-button-bg",defaultValue:"#333333",inputType:"color"},{label:"Embed field background",cssVariable:"--item-navigator-share-embed-bg",defaultValue:"#151515",inputType:"color"}],palettes:O,revertable:!0,showCssVariables:!0}}render(){return n`
      <story-template
        elementTag="ia-item-navigator"
        elementClassName="IAItemNavigator"
        .styleInputData=${this.styleInputData}
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <div class="frame-wrapper ${this.fullscreen?"fullscreen":""}">
            <ia-item-navigator
              baseHost="archive.org"
              style=${this.animationsOn?m:"--item-navigator-animation-timing: 0ms"}
              identifier=${this.demoIdentifier}
              .menuContents=${this.menuContents}
              .menuShortcuts=${this.menuShortcuts}
              .viewportInFullscreen=${this.fullscreen||null}
              ?loaded=${this.loaded}
              ?viewAvailable=${this.viewAvailable}
              .mediatype=${this.mediatypeKnown?p[this.selectedFile.mediatype]:void 0}
              @fileListSorted=${this.handleFileListSorted}
            >
              ${this.headerTemplate} ${this.theaterTemplate}
              ${this.loadingTemplate}
            </ia-item-navigator>
          </div>
        </div>

        <div slot="settings">
          <table>
            ${this.toggleRow("Loaded","loaded")}
            ${this.toggleRow("Mediatype known","mediatypeKnown")}
            ${this.toggleRow("Custom loading view","customLoading")}
            ${this.toggleRow("View available (theater)","viewAvailable")}
            ${this.toggleRow("Header","headerOn")}
            ${this.toggleRow("Fullscreen","fullscreen")}
            ${this.toggleRow("Animate","animationsOn")}
          </table>
          <ul class="hint">
            <li>Turn "Loaded" off to see the loading view.</li>
            <li>
              "Mediatype known" swaps the loading view's dots for the selected
              file's glyph.
            </li>
            <li>
              "Custom loading view" slots a consumer's own indicator in place of
              the default.
            </li>
            <li>
              Turn "View available" off to show the no-theater placeholder.
            </li>
            <li>
              Open "Viewable Files" and use the sort button in its header.
            </li>
            <li>
              Narrow the demo below 600px to see the drawer switch from shift to
              overlay.
            </li>
          </ul>
        </div>

        <div slot="usage-notes">
          <p>
            The navigator is a shell: project a theater into
            <code>slot="main"</code> and an optional bar into
            <code>slot="header"</code>, then drive the drawer with the
            <code>menuContents</code> provider array (and the minimized rail
            with <code>menuShortcuts</code>). It never renders a viewer itself.
          </p>
          <p>
            Until <code>loaded</code> is set, the navigator shows a loading
            indicator with a "Loading viewer" caption. Set
            <code>mediatype</code> once you know it to put the item's glyph in
            the ring. To replace the whole view, project your own content into
            <code>slot="loading"</code>, for example an
            <code>ia-status-indicator</code> with its own
            <code>slot="icon"</code> glyph.
          </p>
        </div>
      </story-template>
    `}toggleRow(e,t){return n`
      <tr>
        <td>${e}</td>
        <td>
          <input
            type="checkbox"
            .checked=${this[t]}
            @change=${a=>{this[t]=a.target.checked}}
          />
        </td>
      </tr>
    `}get headerTemplate(){return!this.headerOn&&!this.fullscreen?m:n`
      <div slot="header" class="demo-header">
        <span class="brand">Internet Archive</span>
        <a
          class="title"
          href="https://archive.org/details/${this.selectedFile.identifier}"
          target="_blank"
          >${this.selectedFile.title}</a
        >
        ${this.fullscreen?n`<button
              class="exit-fs"
              @click=${()=>{this.fullscreen=!1}}
            >
              Exit fullscreen
            </button>`:m}
      </div>
    `}get theaterTemplate(){const e=this.selectedFile;return n`
      <div slot="main" class="demo-theater">
        <iframe
          class="theater-embed"
          src=${this.theaterSrc}
          title=${e.title}
          allow="fullscreen"
          allowfullscreen
        ></iframe>
      </div>
    `}get loadingTemplate(){if(!this.customLoading)return m;const e=this.selectedFile;return n`
      <div slot="loading" class="demo-loading">
        <ia-status-indicator
          mode="loading"
          mediatype=${p[e.mediatype]}
          loadingTitle="Opening ${e.title}"
        ></ia-status-indicator>
        <p aria-hidden="true">Opening ${e.title}</p>
      </div>
    `}get exampleUsage(){return`<ia-item-navigator
  baseHost="archive.org"
  identifier="\${this.identifier}"
  .menuContents=\${this.menuProviders}
  .menuShortcuts=\${this.menuShortcuts}
  ?loaded=\${this.loaded}
  .mediatype=\${this.mediatypeIcon}
>
  <div slot="header">…your header…</div>
  <div slot="main">…your theater…</div>
  <!-- Optional: replaces the default loading view -->
  <div slot="loading">…your loading view…</div>
</ia-item-navigator>`}static get styles(){return b`
      .frame-wrapper {
        height: 460px;
        border: 1px solid #ccc;
      }

      /* Opt into menu-button labels (the component ships icon-only by
         default), matching the upstream demo. */
      ia-item-navigator {
        --item-navigator-menu-button-label-display: block;
      }

      .demo-header {
        display: flex;
        align-items: center;
        gap: 12px;
        background: #1a1a1a;
        color: #fff;
        padding: 8px 12px;
        font-size: 0.9rem;
      }

      .demo-header .brand {
        font-weight: 600;
        white-space: nowrap;
      }

      .demo-header .title {
        color: #6cb2ff;
        text-decoration: none;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .demo-header .exit-fs {
        margin-left: auto;
        cursor: pointer;
      }

      .demo-theater {
        height: 100%;
        width: 100%;
      }

      .theater-embed {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
      }

      .demo-loading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        color: #fff;
      }

      .demo-loading ia-status-indicator {
        --ia-theme-primary-text-color: #6cb2ff;
        width: 64px;
      }

      .demo-loading p {
        margin: 0;
        font-size: 0.9rem;
      }

      .hint {
        font-size: 0.78rem;
        color: #555;
        margin: 0.5rem 0;
        padding-left: 1.25rem;
      }

      table {
        margin-bottom: 0.5rem;
      }
    `}};r([l()],o.prototype,"loaded",2);r([l()],o.prototype,"viewAvailable",2);r([l()],o.prototype,"mediatypeKnown",2);r([l()],o.prototype,"customLoading",2);r([l()],o.prototype,"headerOn",2);r([l()],o.prototype,"fullscreen",2);r([l()],o.prototype,"animationsOn",2);r([l()],o.prototype,"sortOrderBy",2);r([l()],o.prototype,"sortedFiles",2);r([l()],o.prototype,"selectedSubPrefix",2);o=r([y("ia-item-navigator-story")],o);export{o as IAItemNavigatorStory};
