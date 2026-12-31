import{n as l,c as S,i as O,b as a,A as b,x as F,t as T,a as _,r as m}from"./index-DebA8oHe.js";import"./ia-item-navigator-DpEgjFvM.js";import{v as C,s as A,a as B,b as D,c as E,t as R,f as H,d as U,p as M,e as V,l as j,g as N}from"./viewable-files-C4_M22ru.js";import{i as c,a as z}from"./ia-status-indicator-B76r6j7l.js";import{c as q}from"./collapse-sidebar-CvUiLPBW.js";import"./story-template-BOg8QX3R.js";import"./if-defined-Btkoj3o_.js";import"./download-url-CwtO5fl3.js";import"./localized-decorator-CuakET3v.js";import"./mediatype-web-DRzcd563.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-0wepk9cX.js";import"./query-all-BMBwWe1l.js";var K=Object.defineProperty,G=Object.getOwnPropertyDescriptor,x=(e,t,i,r)=>{for(var o=r>1?void 0:r?G(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(o=(r?n(t,i,o):n(o))||o);return r&&o&&K(t,i,o),o};const k=c(C);let u=class extends O{constructor(){super(...arguments),this.baseHost="archive.org",this.sortOrderBy="default",this.subPrefix="",this.fileList=[],this.addSortToUrl=!1}updated(e){(e.has("fileList")||e.has("subPrefix"))&&this.revealActiveFile()}connectedCallback(){super.connectedCallback(),this.revealActiveFile()}async revealActiveFile(){await this.updateComplete,this.shadowRoot?.querySelector(".content.active")?.scrollIntoView({block:"nearest",inline:"nearest"})}fileUrl(e){const t=`//${this.baseHost}${e.url_path}`;return this.addSortToUrl&&this.sortOrderBy!=="default"?`${t}?sort=${this.sortOrderBy}`:t}get pdfLabel(){return a`<span class="pdf-label"
      ><span class="sr-only">view this</span> PDF</span
    >`}fileLi(e){const t=this.subPrefix===e.file_subprefix?" active":"",i=this.fileUrl(e),r=(e.file_source??"").match(/^[^+]+\.pdf$/i);return a`
      <li>
        <div class="separator"></div>
        <div class="content${t}">
          <a href=${i}>
            <p class="item-title">
              ${e.title}${r?this.pdfLabel:b}
            </p>
          </a>
        </div>
      </li>
    `}get fileListTemplate(){const e=F(this.fileList,t=>t?.file_prefix,this.fileLi.bind(this));return a`
      <ul>
        ${e}
        <div class="separator"></div>
      </ul>
    `}render(){return this.fileList.length?this.fileListTemplate:b}static get styles(){return[T,_`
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
      `]}};x([l({type:String})],u.prototype,"baseHost",2);x([l({type:String})],u.prototype,"sortOrderBy",2);x([l({type:String})],u.prototype,"subPrefix",2);x([l({type:Array})],u.prototype,"fileList",2);x([l({type:Boolean,reflect:!0})],u.prototype,"addSortToUrl",2);u=x([S("ia-itemnav-viewable-files-panel")],u);var W=Object.defineProperty,J=Object.getOwnPropertyDescriptor,P=(e,t,i,r)=>{for(var o=r>1?void 0:r?J(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(o=(r?n(t,i,o):n(o))||o);return r&&o&&W(t,i,o),o};const X=c(A),Y=c(B),Q=c(D);let $=class extends O{constructor(){super(...arguments),this.fileListRaw=[],this.fileListSorted=[],this.sortOrderBy="default"}render(){return a`<div class="sort-multi-file-list">${this.sortButton}</div>`}get sortButton(){return{default:a`
        <button
          class="sort-by neutral-icon"
          aria-label="Sort volumes in initial order"
          @click=${()=>this.sortVolumes("title_asc")}
        >
          ${Q}
        </button>
      `,title_asc:a`
        <button
          class="sort-by asc-icon"
          aria-label="Sort volumes in ascending order"
          @click=${()=>this.sortVolumes("title_desc")}
        >
          ${X}
        </button>
      `,title_desc:a`
        <button
          class="sort-by desc-icon"
          aria-label="Sort volumes in descending order"
          @click=${()=>this.sortVolumes("default")}
        >
          ${Y}
        </button>
      `}[this.sortOrderBy]}sortVolumes(e){this.sortOrderBy=e;const t=[...this.fileListRaw].sort((i,r)=>e==="title_asc"?i.title.localeCompare(r.title):e==="title_desc"?r.title.localeCompare(i.title):(i.orig_sort??0)-(r.orig_sort??0));this.dispatchEvent(new CustomEvent("fileListSorted",{detail:{sortType:e,sortedFiles:t},bubbles:!0,composed:!0})),this.fileListSorted=t}static get styles(){return[T,z,_`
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
      `]}};P([l({type:Array})],$.prototype,"fileListRaw",2);P([l({type:Array})],$.prototype,"fileListSorted",2);P([l({type:String,reflect:!0})],$.prototype,"sortOrderBy",2);$=P([S("ia-itemnav-sort-files-button")],$);var Z=Object.defineProperty,ee=Object.getOwnPropertyDescriptor,v=(e,t,i,r)=>{for(var o=r>1?void 0:r?ee(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(o=(r?n(t,i,o):n(o))||o);return r&&o&&Z(t,i,o),o};const I=c(E);let p=class extends O{constructor(){super(...arguments),this.baseHost="archive.org",this.creator="",this.description="",this.embedOptionsVisible=!1,this.identifier="",this.sharingOptions=[],this.type="",this.renderHeader=!1,this.fileSubPrefix="",this.copyNoteTimeouts=new WeakMap}updated(e){e.has("sharingOptions")&&!this.sharingOptions.length&&this.loadProviders()}loadProviders(){let e=`https://${this.baseHost}/details/${this.identifier}`;this.fileSubPrefix&&(e+=`/${this.fileSubPrefix}`);const t=[this.description,this.creator,"Free Download, Borrow, and Streaming","Internet Archive"].filter(Boolean).join(" : ");this.sharingOptions=[{name:"Twitter",icon:c(R),url:`https://twitter.com/intent/tweet?${new URLSearchParams({url:e,text:t,via:"internetarchive"})}`},{name:"Facebook",icon:c(H),url:`https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({u:e})}`},{name:"Tumblr",icon:c(U),url:`https://www.tumblr.com/widgets/share/tool/preview?${new URLSearchParams({posttype:"link",canonicalUrl:e,title:t})}`},{name:"Pinterest",icon:c(M),url:`http://www.pinterest.com/pin/create/button/?${new URLSearchParams({url:e,description:t})}`},{name:"Email",icon:c(V),url:`mailto:?${new URLSearchParams({subject:t,body:e})}`}]}async copyToClipboard(e){const t=e.currentTarget,i=t.querySelector("textarea"),r=t.querySelector("small");if(!(!i||!r)){try{await navigator.clipboard.writeText(i.value)}catch{i.select(),document.execCommand("copy"),i.blur()}r.classList.add("visible"),clearTimeout(this.copyNoteTimeouts.get(r)),this.copyNoteTimeouts.set(r,setTimeout(()=>r.classList.remove("visible"),4e3))}}get iframeEmbed(){return`<iframe
      src="https://${this.baseHost}/embed/${this.identifier}"
      width="560" height="384" frameborder="0"
      webkitallowfullscreen="true" mozallowfullscreen="true" allowfullscreen
    ></iframe>`}get bbcodeEmbed(){return`[archiveorg ${this.identifier} width=560 height=384 frameborder=0 webkitallowfullscreen=true mozallowfullscreen=true]`}get helpURL(){return`https://${this.baseHost}/help/audio.php?identifier=${this.identifier}`}get header(){const e=a`<header><h3>Share this ${this.type}</h3></header>`;return this.renderHeader?e:b}render(){return a`
      ${this.header}
      <div>
        ${this.sharingOptions.map(e=>a`<a class="share-option" href=${e.url} target="_blank">
              ${e.icon} ${e.name}
            </a>`)}
        <details>
          <summary class="share-option">
            ${c(j)} Get an embeddable link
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
    `}static get styles(){return[T,z,_`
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
      `]}};v([l({type:String})],p.prototype,"baseHost",2);v([l({type:String})],p.prototype,"creator",2);v([l({type:String})],p.prototype,"description",2);v([l({type:Boolean})],p.prototype,"embedOptionsVisible",2);v([l({type:String})],p.prototype,"identifier",2);v([l({type:Array})],p.prototype,"sharingOptions",2);v([l({type:String})],p.prototype,"type",2);v([l({type:Boolean})],p.prototype,"renderHeader",2);v([l({type:String})],p.prototype,"fileSubPrefix",2);p=v([S("ia-itemnav-share-panel")],p);var te=Object.defineProperty,ie=Object.getOwnPropertyDescriptor,h=(e,t,i,r)=>{for(var o=r>1?void 0:r?ie(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(o=(r?n(t,i,o):n(o))||o);return r&&o&&te(t,i,o),o};const y=(e,t,i,[r,o,s],n)=>({label:e,cssVariable:`--item-navigator-${t}`,defaultValue:i,inputType:"range",min:r,max:o,step:s,unit:n}),g=(e,t,i)=>({label:e,cssVariable:`--item-navigator-${t}`,defaultValue:i,inputType:"color"}),oe=c(N),re=[{name:"Midnight",values:{"--item-navigator-theater-bg-color":"#0d1b2a","--item-navigator-share-embed-bg":"#12233a","--item-navigator-menu-slider-bg":"#1b263b","--item-navigator-active-button-bg":"#2c3e50","--item-navigator-text-color":"#e0e6ed","--item-navigator-icon-color":"#e0e6ed","--item-navigator-icon-active-color":"#7fd8ff","--item-navigator-icon-inactive-color":"#9fb3c8","--item-navigator-border-color":"#5c7799","--item-navigator-active-file-border-color":"#4cc9f0"}},{name:"Forest",values:{"--item-navigator-theater-bg-color":"#08160c","--item-navigator-share-embed-bg":"#0e2413","--item-navigator-menu-slider-bg":"#14301a","--item-navigator-active-button-bg":"#1f4a29","--item-navigator-text-color":"#e8f5e9","--item-navigator-icon-color":"#e8f5e9","--item-navigator-icon-active-color":"#7bd88f","--item-navigator-icon-inactive-color":"#9dbca4","--item-navigator-border-color":"#4d8259","--item-navigator-active-file-border-color":"#7bd88f"}},{name:"Plum",values:{"--item-navigator-theater-bg-color":"#150c1a","--item-navigator-share-embed-bg":"#1f1226","--item-navigator-menu-slider-bg":"#2b1733","--item-navigator-active-button-bg":"#3d2147","--item-navigator-text-color":"#f3e8f7","--item-navigator-icon-color":"#f3e8f7","--item-navigator-icon-active-color":"#d9a6ff","--item-navigator-icon-inactive-color":"#b39ec0","--item-navigator-border-color":"#8a6398","--item-navigator-active-file-border-color":"#d09bff"}},{name:"Solarized",values:{"--item-navigator-theater-bg-color":"#00212b","--item-navigator-share-embed-bg":"#002b36","--item-navigator-menu-slider-bg":"#073642","--item-navigator-active-button-bg":"#0b4553","--item-navigator-text-color":"#eee8d5","--item-navigator-icon-color":"#eee8d5","--item-navigator-icon-active-color":"#5fd3c8","--item-navigator-icon-inactive-color":"#93a1a1","--item-navigator-border-color":"#4d8fa1","--item-navigator-active-file-border-color":"#5fd3c8"}},{name:"High Contrast",values:{"--item-navigator-theater-bg-color":"#000000","--item-navigator-share-embed-bg":"#000000","--item-navigator-menu-slider-bg":"#000000","--item-navigator-active-button-bg":"#1a1a1a","--item-navigator-text-color":"#ffffff","--item-navigator-icon-color":"#ffffff","--item-navigator-icon-active-color":"#ffff00","--item-navigator-icon-inactive-color":"#c0c0c0","--item-navigator-border-color":"#ffffff","--item-navigator-active-file-border-color":"#ffff00"}}],ae="https://archive.org/embed",se="https://archive.org/download";function w(e,t,i,r,o){return{identifier:e,mediatype:i,pdfFile:o,title:t,file_prefix:e,file_subprefix:e,file_source:i==="pdf"?`${e}.pdf`:e,url_path:`/details/${e}`,image:"",author:"",orig_sort:r}}const f=[w("Dolly-Parton-Coat-Of-Many-Colors","Coat of Many Colors (album cover)","image",0),w("9to-5and-odd-jobs","9 to 5 and Odd Jobs","image",1),w("musikladen-77","Musikladen Concert, 1977","video",2),w("lp_rhinestone-original-soundtrack-record_various-dolly-parton-floyd-parton-kin-v","Rhinestone: Original Soundtrack Recording","audio",3),w("isbn_9780590899352","Coat of Many Colors","book",4),w("sounds-78-03","Sounds, 3/78","pdf",5,"sounds-78-03.pdf")],L={image:"images",pdf:"texts",video:"video",audio:"audio",book:"texts"};let d=class extends O{constructor(){super(...arguments),this.loaded=!0,this.viewAvailable=!0,this.mediatypeKnown=!1,this.customLoading=!1,this.headerOn=!0,this.fullscreen=!1,this.theaterInset=!1,this.animationsOn=!0,this.sortOrderBy="default",this.sortedFiles=[...f],this.selectedSubPrefix=f[0].file_subprefix}handleFileListSorted(e){const{sortType:t,sortedFiles:i}=e.detail;this.sortOrderBy=t,this.sortedFiles=i}get selectedFile(){return f.find(e=>e.file_subprefix===this.selectedSubPrefix)??f[0]}get theaterSrc(){const e=this.selectedFile;return e.mediatype==="pdf"&&e.pdfFile?`${se}/${e.identifier}/${encodeURIComponent(e.pdfFile)}`:`${ae}/${e.identifier}`}handleFileClick(e){const t=e.composedPath().find(o=>o instanceof HTMLAnchorElement);if(!t)return;e.preventDefault();const i=t.getAttribute("href"),r=f.find(o=>`//archive.org${o.url_path}`===i);r&&(this.selectedSubPrefix=r.file_subprefix)}get demoIdentifier(){return this.selectedFile.identifier}get menuContents(){const e={identifier:this.demoIdentifier,baseHost:"archive.org",subPrefix:""};return[{...e,id:"viewable-files",label:`Viewable Files (${f.length})`,icon:k,actionButton:a`
          <ia-itemnav-sort-files-button
            .fileListRaw=${f}
            .sortOrderBy=${this.sortOrderBy}
          ></ia-itemnav-sort-files-button>
        `,component:a`
          <ia-itemnav-viewable-files-panel
            baseHost="archive.org"
            subPrefix=${this.selectedSubPrefix}
            .fileList=${this.sortedFiles}
            .sortOrderBy=${this.sortOrderBy}
            @click=${t=>this.handleFileClick(t)}
          ></ia-itemnav-viewable-files-panel>
        `},{...e,id:"share",label:"Share this item",icon:I,component:a`
          <ia-itemnav-share-panel
            identifier=${this.selectedFile.identifier}
            baseHost="archive.org"
            type="item"
            .description=${this.selectedFile.title}
          ></ia-itemnav-share-panel>
        `},{...e,id:"about",label:"About This Item",icon:oe,component:a`
          <p>
            The item navigator is a shell: each menu entry here is a "provider"
            supplying its own panel body. The theater on the right is slotted in
            by the host.
          </p>
        `}]}get menuShortcuts(){return[{id:"viewable-files",label:"Viewable Files",icon:k},{id:"share",label:"Share this item",icon:I},{id:"fullscreen",label:"Toggle theater inset",icon:this.insetToggle}]}get insetToggle(){return a`<li>
      <button
        class="shortcut inset-toggle"
        title="Toggle theater inset"
        aria-label="Toggle theater inset"
        aria-pressed=${this.theaterInset?"false":"true"}
        @click=${()=>this.theaterInset=!this.theaterInset}
      >
        <span
          class="ia-icon"
          style=${this.theaterInset?b:"transform: scaleX(-1)"}
          >${q}</span
        >
      </button>
    </li>`}get navigatorStyle(){return[this.animationsOn?"":"--item-navigator-animation-timing: 0ms;",this.theaterInset?"":"--item-navigator-theater-inset: 0px;"].join(" ")}get styleInputData(){return{settings:[y("Base font size","base-font-size",10,[8,16,1],"px"),y("Menu width","menu-width",320,[200,480,10],"px"),y("Shortcut rail width","menu-margin",42,[30,64,2],"px"),y("Theater inset","theater-inset",42,[0,64,2],"px"),y("Loading indicator width","loading-indicator-width",5,[3,12,.5],"em"),y("Animation timing","animation-timing",200,[0,800,50],"ms"),g("Text color","text-color","#ffffff"),g("Icon color","icon-color","#ffffff"),g("Icon color · active","icon-active-color","#ffffff"),g("Icon color · inactive","icon-inactive-color","#999999"),g("Border color","border-color","#4b4b4b"),g("Active file border","active-file-border-color","#538bc5"),g("Theater background","theater-bg-color","#000000"),g("Menu drawer background","menu-slider-bg","#212121"),g("Active panel background","active-button-bg","#333333"),g("Embed field background","share-embed-bg","#151515")],palettes:re,revertable:!0,showCssVariables:!0}}render(){return a`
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
              style=${this.navigatorStyle||b}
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
    `}toggleRow(e,t){return a`
      <tr>
        <td>${e}</td>
        <td>
          <input
            type="checkbox"
            .checked=${this[t]}
            @change=${i=>{this[t]=i.target.checked}}
          />
        </td>
      </tr>
    `}get headerTemplate(){return!this.headerOn&&!this.fullscreen?b:a`
      <div slot="header" class="demo-header">
        <span class="brand">Internet Archive</span>
        <a
          class="title"
          href="https://archive.org/details/${this.selectedFile.identifier}"
          target="_blank"
          >${this.selectedFile.title}</a
        >
        ${this.fullscreen?a`<button
              class="exit-fs"
              @click=${()=>{this.fullscreen=!1}}
            >
              Exit fullscreen
            </button>`:b}
      </div>
    `}get theaterTemplate(){const e=this.selectedFile;return a`
      <div slot="main" class="demo-theater">
        <iframe
          class="theater-embed"
          src=${this.theaterSrc}
          title=${e.title}
          allow="fullscreen"
          allowfullscreen
        ></iframe>
      </div>
    `}get loadingTemplate(){if(!this.customLoading)return b;const e=this.selectedFile;return a`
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
</ia-item-navigator>`}static get styles(){return _`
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
    `}};h([m()],d.prototype,"loaded",2);h([m()],d.prototype,"viewAvailable",2);h([m()],d.prototype,"mediatypeKnown",2);h([m()],d.prototype,"customLoading",2);h([m()],d.prototype,"headerOn",2);h([m()],d.prototype,"fullscreen",2);h([m()],d.prototype,"theaterInset",2);h([m()],d.prototype,"animationsOn",2);h([m()],d.prototype,"sortOrderBy",2);h([m()],d.prototype,"sortedFiles",2);h([m()],d.prototype,"selectedSubPrefix",2);d=h([S("ia-item-navigator-story")],d);export{d as IAItemNavigatorStory};
