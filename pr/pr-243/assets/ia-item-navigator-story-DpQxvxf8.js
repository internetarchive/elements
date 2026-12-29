import{n as s,c as x,i as $,b as r,A as u,x as z,t as _,a as S,r as h}from"./index-DpfjwzTc.js";import"./ia-item-navigator-DpgPRAGz.js";import{v as V,s as F,a as C,b as I,c as A,t as B,f as D,d as E,p as R,e as H,l as U,g as M}from"./viewable-files-oP_UbDac.js";import{i as d,a as k}from"./ia-status-indicator-B15lBL_f.js";import"./story-template-D0_K6ti6.js";import"./tokens-BOiRzzK8.js";import"./collapse-sidebar-B2dtt4W7.js";import"./if-defined-maG5sW1n.js";import"./download-url-CwtO5fl3.js";import"./localized-decorator-CeaCt6Ao.js";import"./mediatype-web-DFQOPzqZ.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-kyJBTSd-.js";import"./query-all-DwgkhRlc.js";var j=Object.defineProperty,N=Object.getOwnPropertyDescriptor,y=(e,t,a,o)=>{for(var i=o>1?void 0:o?N(t,a):t,n=e.length-1,l;n>=0;n--)(l=e[n])&&(i=(o?l(t,a,i):l(i))||i);return o&&i&&j(t,a,i),i};const T=d(V);let v=class extends ${constructor(){super(...arguments),this.baseHost="archive.org",this.sortOrderBy="default",this.subPrefix="",this.fileList=[],this.addSortToUrl=!1}updated(e){(e.has("fileList")||e.has("subPrefix"))&&this.revealActiveFile()}connectedCallback(){super.connectedCallback(),this.revealActiveFile()}async revealActiveFile(){await this.updateComplete,this.shadowRoot?.querySelector(".content.active")?.scrollIntoView({block:"nearest",inline:"nearest"})}fileUrl(e){const t=`//${this.baseHost}${e.url_path}`;return this.addSortToUrl&&this.sortOrderBy!=="default"?`${t}?sort=${this.sortOrderBy}`:t}get pdfLabel(){return r`<span class="pdf-label"
      ><span class="sr-only">view this</span> PDF</span
    >`}fileLi(e){const t=this.subPrefix===e.file_subprefix?" active":"",a=this.fileUrl(e),o=(e.file_source??"").match(/^[^+]+\.pdf$/i);return r`
      <li>
        <div class="separator"></div>
        <div class="content${t}">
          <a href=${a}>
            <p class="item-title">
              ${e.title}${o?this.pdfLabel:u}
            </p>
          </a>
        </div>
      </li>
    `}get fileListTemplate(){const e=z(this.fileList,t=>t?.file_prefix,this.fileLi.bind(this));return r`
      <ul>
        ${e}
        <div class="separator"></div>
      </ul>
    `}render(){return this.fileList.length?this.fileListTemplate:u}static get styles(){return[_,S`
        :host {
          --item-navigator-text-color--: var(
            --item-navigator-text-color,
            var(--true-white)
          );
          --item-navigator-border-color--: var(
            --item-navigator-border-color,
            #4b4b4b
          );
          --item-navigator-active-file-border-color--: var(
            --item-navigator-active-file-border-color,
            #538bc5
          );

          display: block;
          overflow-y: auto;
          box-sizing: border-box;
          color: var(--item-navigator-text-color--);
          margin-top: 14px;
          margin-bottom: 2em;
          --active-border-width--: 2px;
          /* 10px base (petabox scale); internal sizing is em against it. */
          --item-navigator-base-font-size--: var(
            --item-navigator-base-font-size,
            10px
          );
          font-size: var(--item-navigator-base-font-size--);
        }

        a {
          color: var(--item-navigator-text-color--);
          text-decoration: none;
        }

        ul {
          padding: 0;
          list-style: none;
          margin: var(--active-border-width--) 0.5em 1em 0;
        }

        ul > li:first-child .separator {
          display: none;
        }

        li {
          cursor: pointer;
          position: relative;
        }

        li .content {
          border: var(--active-border-width--) solid transparent;
          padding: 0.2em 0 0.4em 0.2em;
        }

        li .content.active {
          border: var(--active-border-width--) solid
            var(--item-navigator-active-file-border-color--);
        }

        li.content a {
          display: flex;
        }

        .item-title {
          margin-block-start: 0em;
          margin-block-end: 0em;
          font-size: 14px;
          font-weight: bold;
          word-wrap: break-word;
          padding-left: 5px;
        }

        .separator {
          background-color: var(--item-navigator-border-color--);
          width: 98%;
          margin: 1px auto;
          height: 1px;
        }

        .pdf-label {
          border: 1px solid;
          padding: 2px 5px;
          border-radius: 20px;
          display: inline-block;
          margin-left: 5px;
          font-size: 0.9em;
        }

        .pdf-label .sr-only {
          position: absolute;
          clip: rect(1px, 1px, 1px, 1px);
          padding: 0;
          border: 0;
          height: 1px;
          width: 1px;
          overflow: hidden;
        }
      `]}};y([s({type:String})],v.prototype,"baseHost",2);y([s({type:String})],v.prototype,"sortOrderBy",2);y([s({type:String})],v.prototype,"subPrefix",2);y([s({type:Array})],v.prototype,"fileList",2);y([s({type:Boolean,reflect:!0})],v.prototype,"addSortToUrl",2);v=y([x("ia-itemnav-viewable-files-panel")],v);var q=Object.defineProperty,K=Object.getOwnPropertyDescriptor,O=(e,t,a,o)=>{for(var i=o>1?void 0:o?K(t,a):t,n=e.length-1,l;n>=0;n--)(l=e[n])&&(i=(o?l(t,a,i):l(i))||i);return o&&i&&q(t,a,i),i};const G=d(F),W=d(C),J=d(I);let w=class extends ${constructor(){super(...arguments),this.fileListRaw=[],this.fileListSorted=[],this.sortOrderBy="default"}render(){return r`<div class="sort-multi-file-list">${this.sortButton}</div>`}get sortButton(){return{default:r`
        <button
          class="sort-by neutral-icon"
          aria-label="Sort volumes in initial order"
          @click=${()=>this.sortVolumes("title_asc")}
        >
          ${J}
        </button>
      `,title_asc:r`
        <button
          class="sort-by asc-icon"
          aria-label="Sort volumes in ascending order"
          @click=${()=>this.sortVolumes("title_desc")}
        >
          ${G}
        </button>
      `,title_desc:r`
        <button
          class="sort-by desc-icon"
          aria-label="Sort volumes in descending order"
          @click=${()=>this.sortVolumes("default")}
        >
          ${W}
        </button>
      `}[this.sortOrderBy]}sortVolumes(e){this.sortOrderBy=e;const t=[...this.fileListRaw].sort((a,o)=>e==="title_asc"?a.title.localeCompare(o.title):e==="title_desc"?o.title.localeCompare(a.title):(a.orig_sort??0)-(o.orig_sort??0));this.dispatchEvent(new CustomEvent("fileListSorted",{detail:{sortType:e,sortedFiles:t},bubbles:!0,composed:!0})),this.fileListSorted=t}static get styles(){return[_,k,S`
        :host {
          /* Every glyph is square, so one knob sizes both axes. Matches the
             panel header's close button, which sits beside this one. */
          --item-navigator-header-icon-size--: var(
            --item-navigator-header-icon-size,
            2em
          );
          --item-navigator-icon-color--: var(
            --item-navigator-icon-color,
            var(--item-navigator-text-color, var(--true-white))
          );

          /* 10px base (petabox scale); internal sizing is em against it. */
          --item-navigator-base-font-size--: var(
            --item-navigator-base-font-size,
            10px
          );
          font-size: var(--item-navigator-base-font-size--);
        }

        button.sort-by {
          padding: 0;
          background-color: transparent;
          border: 0;
          cursor: pointer;
          display: inline-flex;
          /* Buttons don't inherit font-size, and the UA default would make the
             em-sized glyph larger than the close button beside it. */
          font: inherit;
        }

        /* The glyph paints with currentColor, so this supplies the paint. */
        button.sort-by .ia-icon {
          width: var(--item-navigator-header-icon-size--);
          height: var(--item-navigator-header-icon-size--);
          color: var(--item-navigator-icon-color--);
        }
      `]}};O([s({type:Array})],w.prototype,"fileListRaw",2);O([s({type:Array})],w.prototype,"fileListSorted",2);O([s({type:String,reflect:!0})],w.prototype,"sortOrderBy",2);w=O([x("ia-itemnav-sort-files-button")],w);var Y=Object.defineProperty,Q=Object.getOwnPropertyDescriptor,g=(e,t,a,o)=>{for(var i=o>1?void 0:o?Q(t,a):t,n=e.length-1,l;n>=0;n--)(l=e[n])&&(i=(o?l(t,a,i):l(i))||i);return o&&i&&Y(t,a,i),i};const P=d(A);let p=class extends ${constructor(){super(...arguments),this.baseHost="archive.org",this.creator="",this.description="",this.embedOptionsVisible=!1,this.identifier="",this.sharingOptions=[],this.type="",this.renderHeader=!1,this.fileSubPrefix="",this.copyNoteTimeouts=new WeakMap}updated(e){e.has("sharingOptions")&&!this.sharingOptions.length&&this.loadProviders()}loadProviders(){let e=`https://${this.baseHost}/details/${this.identifier}`;this.fileSubPrefix&&(e+=`/${this.fileSubPrefix}`);const t=[this.description,this.creator,"Free Download, Borrow, and Streaming","Internet Archive"].filter(Boolean).join(" : ");this.sharingOptions=[{name:"Twitter",icon:d(B),url:`https://twitter.com/intent/tweet?${new URLSearchParams({url:e,text:t,via:"internetarchive"})}`},{name:"Facebook",icon:d(D),url:`https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({u:e})}`},{name:"Tumblr",icon:d(E),url:`https://www.tumblr.com/widgets/share/tool/preview?${new URLSearchParams({posttype:"link",canonicalUrl:e,title:t})}`},{name:"Pinterest",icon:d(R),url:`http://www.pinterest.com/pin/create/button/?${new URLSearchParams({url:e,description:t})}`},{name:"Email",icon:d(H),url:`mailto:?${new URLSearchParams({subject:t,body:e})}`}]}async copyToClipboard(e){const t=e.currentTarget,a=t.querySelector("textarea"),o=t.querySelector("small");if(!(!a||!o)){try{await navigator.clipboard.writeText(a.value)}catch{a.select(),document.execCommand("copy"),a.blur()}o.classList.add("visible"),clearTimeout(this.copyNoteTimeouts.get(o)),this.copyNoteTimeouts.set(o,setTimeout(()=>o.classList.remove("visible"),4e3))}}get iframeEmbed(){return`<iframe
      src="https://${this.baseHost}/embed/${this.identifier}"
      width="560" height="384" frameborder="0"
      webkitallowfullscreen="true" mozallowfullscreen="true" allowfullscreen
    ></iframe>`}get bbcodeEmbed(){return`[archiveorg ${this.identifier} width=560 height=384 frameborder=0 webkitallowfullscreen=true mozallowfullscreen=true]`}get helpURL(){return`https://${this.baseHost}/help/audio.php?identifier=${this.identifier}`}get header(){const e=r`<header><h3>Share this ${this.type}</h3></header>`;return this.renderHeader?e:u}render(){return r`
      ${this.header}
      <div>
        ${this.sharingOptions.map(e=>r`<a class="share-option" href=${e.url} target="_blank">
              ${e.icon} ${e.name}
            </a>`)}
        <details>
          <summary class="share-option">
            ${d(U)} Get an embeddable link
          </summary>
          <div class="embed">
            <h4>Embed</h4>
            <div class="code" @click=${this.copyToClipboard}>
              <textarea readonly>${this.iframeEmbed}</textarea>
              <small>Copied to clipboard</small>
            </div>
            <h4>
              Embed for wordpress.com hosted blogs and archive.org item
              &lt;description&gt; tags
            </h4>
            <div class="code" @click=${this.copyToClipboard}>
              <textarea readonly>${this.bbcodeEmbed}</textarea>
              <small>Copied to clipboard</small>
            </div>
            <p>
              Want more?
              <a href=${this.helpURL}
                >Advanced embedding details, examples, and help</a
              >!
            </p>
          </div>
        </details>
      </div>
    `}static get styles(){return[_,k,S`
        :host {
          --item-navigator-text-color--: var(
            --item-navigator-text-color,
            var(--true-white)
          );
          --item-navigator-border-color--: var(
            --item-navigator-border-color,
            #4b4b4b
          );
          /* Icons follow the adjustable text color by default. */
          --item-navigator-icon-color--: var(
            --item-navigator-icon-color,
            var(--item-navigator-text-color--)
          );
          --item-navigator-share-embed-bg--: var(
            --item-navigator-share-embed-bg,
            #151515
          );

          display: block;
          height: 100%;
          overflow-y: auto;
          /* 10px base (petabox scale); internal sizing is em against it. */
          --item-navigator-base-font-size--: var(
            --item-navigator-base-font-size,
            10px
          );
          font-size: var(--item-navigator-base-font-size--);
          color: var(--item-navigator-text-color--);
          box-sizing: border-box;
        }

        header {
          display: flex;
          align-items: baseline;
        }

        h3 {
          padding: 0;
          margin: 0 1em 0 0;
          font-size: 1.6em;
        }

        h4 {
          font-size: 1.4em;
        }

        :host > div {
          padding: 1em 0;
        }

        .share-option {
          display: block;
          padding: 0.5em 0;
          font-size: 1.6em;
          text-decoration: none;
          color: var(--item-navigator-text-color--);
          cursor: pointer;
          transition: background-color 0.2s;
          border-radius: 6px;
        }

        .share-option:hover {
          background-color: rgba(255, 255, 255, 0.05);
        }

        .share-option > * {
          display: inline-block;
          padding: 0.2em;
          margin-right: 1em;
          vertical-align: middle;
          /* The border only reserves geometry. It isn't drawn. */
          border: 1px solid transparent;
          border-radius: 7px;
        }

        .share-option .ia-icon {
          /* Reset to the base so the icon (em) doesn't compound against the
             share-option's enlarged font-size. */
          font-size: var(--item-navigator-base-font-size--);
          width: 2em;
          height: 2em;
          position: relative;
          /* The glyph fills the border box (the padding box plus the 1px
             border) and is clipped to its rounded corners. */
          clip-path: inset(0 round 7px);
        }

        .share-option .ia-icon > svg {
          position: absolute;
          inset: -1px;
          width: calc(100% + 2px);
          height: calc(100% + 2px);
        }

        /* Our glyphs paint with currentColor, so this supplies the paint. */
        .ia-icon {
          color: var(--item-navigator-icon-color--);
        }

        /* Host-supplied icons may still be inline svg, so keep theming those
           the original way. */
        .ia-icon .fill-color {
          fill: var(--item-navigator-icon-color--);
        }

        /* Hide the triangle that appears on details tags */
        summary::marker {
          content: '';
        }

        summary::-webkit-details-marker {
          display: none;
        }

        .embed {
          padding-right: 5px;
        }

        .embed a {
          color: var(--item-navigator-text-color--);
        }

        .code {
          position: relative;
        }

        textarea {
          display: block;
          width: 100%;
          height: 120px;
          padding: 0.8em 1em;
          box-sizing: border-box;
          resize: none;
          cursor: pointer;
          font: normal 1.4em var(--base-font-family);
          color: var(--item-navigator-text-color--);
          background: var(--item-navigator-share-embed-bg--);
        }

        small {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3em;
          padding: 0.5em 1em;
          box-sizing: border-box;
          font: normal 1.2em/2em var(--base-font-family);
          color: var(--item-navigator-share-embed-bg--);
          background: var(--item-navigator-text-color--);
          opacity: 0;
          transition: opacity 300ms linear;
        }

        small.visible {
          opacity: 1;
        }
      `]}};g([s({type:String})],p.prototype,"baseHost",2);g([s({type:String})],p.prototype,"creator",2);g([s({type:String})],p.prototype,"description",2);g([s({type:Boolean})],p.prototype,"embedOptionsVisible",2);g([s({type:String})],p.prototype,"identifier",2);g([s({type:Array})],p.prototype,"sharingOptions",2);g([s({type:String})],p.prototype,"type",2);g([s({type:Boolean})],p.prototype,"renderHeader",2);g([s({type:String})],p.prototype,"fileSubPrefix",2);p=g([x("ia-itemnav-share-panel")],p);var X=Object.defineProperty,Z=Object.getOwnPropertyDescriptor,m=(e,t,a,o)=>{for(var i=o>1?void 0:o?Z(t,a):t,n=e.length-1,l;n>=0;n--)(l=e[n])&&(i=(o?l(t,a,i):l(i))||i);return o&&i&&X(t,a,i),i};const ee=d(M),te=[{name:"Midnight",values:{"--item-navigator-theater-bg-color":"#0d1b2a","--item-navigator-share-embed-bg":"#12233a","--item-navigator-menu-slider-bg":"#1b263b","--item-navigator-active-button-bg":"#2c3e50","--item-navigator-text-color":"#e0e6ed","--item-navigator-icon-color":"#e0e6ed","--item-navigator-icon-active-color":"#7fd8ff","--item-navigator-icon-inactive-color":"#9fb3c8","--item-navigator-border-color":"#5c7799","--item-navigator-active-file-border-color":"#4cc9f0"}},{name:"Forest",values:{"--item-navigator-theater-bg-color":"#08160c","--item-navigator-share-embed-bg":"#0e2413","--item-navigator-menu-slider-bg":"#14301a","--item-navigator-active-button-bg":"#1f4a29","--item-navigator-text-color":"#e8f5e9","--item-navigator-icon-color":"#e8f5e9","--item-navigator-icon-active-color":"#7bd88f","--item-navigator-icon-inactive-color":"#9dbca4","--item-navigator-border-color":"#4d8259","--item-navigator-active-file-border-color":"#7bd88f"}},{name:"Plum",values:{"--item-navigator-theater-bg-color":"#150c1a","--item-navigator-share-embed-bg":"#1f1226","--item-navigator-menu-slider-bg":"#2b1733","--item-navigator-active-button-bg":"#3d2147","--item-navigator-text-color":"#f3e8f7","--item-navigator-icon-color":"#f3e8f7","--item-navigator-icon-active-color":"#d9a6ff","--item-navigator-icon-inactive-color":"#b39ec0","--item-navigator-border-color":"#8a6398","--item-navigator-active-file-border-color":"#d09bff"}},{name:"Solarized",values:{"--item-navigator-theater-bg-color":"#00212b","--item-navigator-share-embed-bg":"#002b36","--item-navigator-menu-slider-bg":"#073642","--item-navigator-active-button-bg":"#0b4553","--item-navigator-text-color":"#eee8d5","--item-navigator-icon-color":"#eee8d5","--item-navigator-icon-active-color":"#5fd3c8","--item-navigator-icon-inactive-color":"#93a1a1","--item-navigator-border-color":"#4d8fa1","--item-navigator-active-file-border-color":"#5fd3c8"}},{name:"High Contrast",values:{"--item-navigator-theater-bg-color":"#000000","--item-navigator-share-embed-bg":"#000000","--item-navigator-menu-slider-bg":"#000000","--item-navigator-active-button-bg":"#1a1a1a","--item-navigator-text-color":"#ffffff","--item-navigator-icon-color":"#ffffff","--item-navigator-icon-active-color":"#ffff00","--item-navigator-icon-inactive-color":"#c0c0c0","--item-navigator-border-color":"#ffffff","--item-navigator-active-file-border-color":"#ffff00"}}],ie="https://archive.org/embed",oe="https://archive.org/download";function f(e,t,a,o,i){return{identifier:e,mediatype:a,pdfFile:i,title:t,file_prefix:e,file_subprefix:e,file_source:a==="pdf"?`${e}.pdf`:e,url_path:`/details/${e}`,image:"",author:"",orig_sort:o}}const b=[f("Dolly-Parton-Coat-Of-Many-Colors","Coat of Many Colors (album cover)","image",0),f("9to-5and-odd-jobs","9 to 5 and Odd Jobs","image",1),f("musikladen-77","Musikladen Concert, 1977","video",2),f("lp_rhinestone-original-soundtrack-record_various-dolly-parton-floyd-parton-kin-v","Rhinestone: Original Soundtrack Recording","audio",3),f("isbn_9780590899352","Coat of Many Colors","book",4),f("sounds-78-03","Sounds, 3/78","pdf",5,"sounds-78-03.pdf")],L={image:"images",pdf:"texts",video:"video",audio:"audio",book:"texts"};let c=class extends ${constructor(){super(...arguments),this.loaded=!0,this.viewAvailable=!0,this.mediatypeKnown=!1,this.customLoading=!1,this.headerOn=!0,this.fullscreen=!1,this.animationsOn=!0,this.sortOrderBy="default",this.sortedFiles=[...b],this.selectedSubPrefix=b[0].file_subprefix}handleFileListSorted(e){const{sortType:t,sortedFiles:a}=e.detail;this.sortOrderBy=t,this.sortedFiles=a}get selectedFile(){return b.find(e=>e.file_subprefix===this.selectedSubPrefix)??b[0]}get theaterSrc(){const e=this.selectedFile;return e.mediatype==="pdf"&&e.pdfFile?`${oe}/${e.identifier}/${encodeURIComponent(e.pdfFile)}`:`${ie}/${e.identifier}`}handleFileClick(e){const t=e.composedPath().find(i=>i instanceof HTMLAnchorElement);if(!t)return;e.preventDefault();const a=t.getAttribute("href"),o=b.find(i=>`//archive.org${i.url_path}`===a);o&&(this.selectedSubPrefix=o.file_subprefix)}get demoIdentifier(){return this.selectedFile.identifier}get menuContents(){const e={identifier:this.demoIdentifier,baseHost:"archive.org",subPrefix:""};return[{...e,id:"viewable-files",label:`Viewable Files (${b.length})`,icon:T,actionButton:r`
          <ia-itemnav-sort-files-button
            .fileListRaw=${b}
            .sortOrderBy=${this.sortOrderBy}
          ></ia-itemnav-sort-files-button>
        `,component:r`
          <ia-itemnav-viewable-files-panel
            baseHost="archive.org"
            subPrefix=${this.selectedSubPrefix}
            .fileList=${this.sortedFiles}
            .sortOrderBy=${this.sortOrderBy}
            @click=${t=>this.handleFileClick(t)}
          ></ia-itemnav-viewable-files-panel>
        `},{...e,id:"share",label:"Share this item",icon:P,component:r`
          <ia-itemnav-share-panel
            identifier=${this.selectedFile.identifier}
            baseHost="archive.org"
            type="item"
            .description=${this.selectedFile.title}
          ></ia-itemnav-share-panel>
        `},{...e,id:"about",label:"About This Item",icon:ee,component:r`
          <p>
            The item navigator is a shell: each menu entry here is a "provider"
            supplying its own panel body. The theater on the right is slotted in
            by the host.
          </p>
        `}]}get menuShortcuts(){return[{id:"viewable-files",label:"Viewable Files",icon:T},{id:"share",label:"Share this item",icon:P}]}get styleInputData(){return{settings:[{label:"Base font size",cssVariable:"--item-navigator-base-font-size",defaultValue:10,inputType:"range",min:8,max:16,step:1,unit:"px"},{label:"Menu width",cssVariable:"--item-navigator-menu-width",defaultValue:320,inputType:"range",min:200,max:480,step:10,unit:"px"},{label:"Shortcut rail width",cssVariable:"--item-navigator-menu-margin",defaultValue:42,inputType:"range",min:30,max:64,step:2,unit:"px"},{label:"Loading indicator width",cssVariable:"--item-navigator-loading-indicator-width",defaultValue:5,inputType:"range",min:3,max:12,step:.5,unit:"em"},{label:"Animation timing",cssVariable:"--item-navigator-animation-timing",defaultValue:200,inputType:"range",min:0,max:800,step:50,unit:"ms"},{label:"Text color",cssVariable:"--item-navigator-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Icon color",cssVariable:"--item-navigator-icon-color",defaultValue:"#ffffff",inputType:"color"},{label:"Icon color · active",cssVariable:"--item-navigator-icon-active-color",defaultValue:"#ffffff",inputType:"color"},{label:"Icon color · inactive",cssVariable:"--item-navigator-icon-inactive-color",defaultValue:"#999999",inputType:"color"},{label:"Border color",cssVariable:"--item-navigator-border-color",defaultValue:"#4b4b4b",inputType:"color"},{label:"Active file border",cssVariable:"--item-navigator-active-file-border-color",defaultValue:"#538bc5",inputType:"color"},{label:"Theater background",cssVariable:"--item-navigator-theater-bg-color",defaultValue:"#000000",inputType:"color"},{label:"Menu drawer background",cssVariable:"--item-navigator-menu-slider-bg",defaultValue:"#212121",inputType:"color"},{label:"Active panel background",cssVariable:"--item-navigator-active-button-bg",defaultValue:"#333333",inputType:"color"},{label:"Embed field background",cssVariable:"--item-navigator-share-embed-bg",defaultValue:"#151515",inputType:"color"}],palettes:te,revertable:!0,showCssVariables:!0}}render(){return r`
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
              style=${this.animationsOn?u:"--item-navigator-animation-timing: 0ms"}
              identifier=${this.demoIdentifier}
              .menuContents=${this.menuContents}
              .menuShortcuts=${this.menuShortcuts}
              .viewportInFullscreen=${this.fullscreen||null}
              ?loaded=${this.loaded}
              ?viewAvailable=${this.viewAvailable}
              .mediatype=${this.mediatypeKnown?L[this.selectedFile.mediatype]:void 0}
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
    `}toggleRow(e,t){return r`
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
    `}get headerTemplate(){return!this.headerOn&&!this.fullscreen?u:r`
      <div slot="header" class="demo-header">
        <span class="brand">Internet Archive</span>
        <a
          class="title"
          href="https://archive.org/details/${this.selectedFile.identifier}"
          target="_blank"
          >${this.selectedFile.title}</a
        >
        ${this.fullscreen?r`<button
              class="exit-fs"
              @click=${()=>{this.fullscreen=!1}}
            >
              Exit fullscreen
            </button>`:u}
      </div>
    `}get theaterTemplate(){const e=this.selectedFile;return r`
      <div slot="main" class="demo-theater">
        <iframe
          class="theater-embed"
          src=${this.theaterSrc}
          title=${e.title}
          allow="fullscreen"
          allowfullscreen
        ></iframe>
      </div>
    `}get loadingTemplate(){if(!this.customLoading)return u;const e=this.selectedFile;return r`
      <div slot="loading" class="demo-loading">
        <ia-status-indicator
          mode="loading"
          mediatype=${L[e.mediatype]}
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
</ia-item-navigator>`}static get styles(){return S`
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
    `}};m([h()],c.prototype,"loaded",2);m([h()],c.prototype,"viewAvailable",2);m([h()],c.prototype,"mediatypeKnown",2);m([h()],c.prototype,"customLoading",2);m([h()],c.prototype,"headerOn",2);m([h()],c.prototype,"fullscreen",2);m([h()],c.prototype,"animationsOn",2);m([h()],c.prototype,"sortOrderBy",2);m([h()],c.prototype,"sortedFiles",2);m([h()],c.prototype,"selectedSubPrefix",2);c=m([x("ia-item-navigator-story")],c);export{c as IAItemNavigatorStory};
