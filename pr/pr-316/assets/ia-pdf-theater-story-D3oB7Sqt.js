import{r as b,n as h,e as v,c as u,i as m,A as y,b as c,a as g}from"./index-CowXw5e8.js";import"./story-template-CWJE8eFV.js";import{d as w}from"./download-url-CwtO5fl3.js";import{s as F,v as $}from"./ia-itemnav-share-panel-DeFLbijv.js";import"./ia-button-LQTv3lpr.js";import"./syntax-highlighter-BBgcA0JA.js";import"./theme-styles-kF6jXFTm.js";import"./viewable-files-C5PWAsjP.js";import"./ia-status-indicator-BAuzHyR8.js";import"./localized-decorator-DznxZKUR.js";import"./mediatype-web-DxquJ7IC.js";function S(t){return t.filter(e=>{const s=e.format?.toLowerCase()??"",a=e.name?.toLowerCase()??"";return s==="pdf"||a.endsWith(".pdf")})}var P=Object.defineProperty,_=Object.getOwnPropertyDescriptor,l=(t,e,s,a)=>{for(var i=a>1?void 0:a?_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(a?o(e,s,i):o(i))||i);return a&&i&&P(e,s,i),i};let n=class extends m{constructor(){super(...arguments),this.files=[],this.baseHost="archive.org",this.identifier="",this.menuContents=[],this.menuShortcuts=[],this.viewableFiles=[],this.displayFile=!1,this.filesRaw=[]}connectedCallback(){super.connectedCallback();const t=document.querySelector("#theatre-ia");t&&(t.style.padding="0",t.style.margin="0",t.style.maxWidth="100%"),this.addEventListener("click",this.handleFileClick.bind(this),{capture:!0})}async handleFileClick(t){const e=t.composedPath(),s=e.find(i=>i instanceof HTMLAnchorElement);if(!s||!s.href)return;if(e.some(i=>i instanceof HTMLElement&&i.tagName==="IA-ITEMNAV-VIEWABLE-FILES-PANEL")){t.preventDefault(),t.stopPropagation();const r=new URL(s.href).pathname.split("/"),o=r[r.length-1],p=await this.browserHistoryHandler?.get(),f=`/details/${this.identifier}/${o}`;p?.pushState({},"",f),this.drawMenus(),this.requestUpdate()}}willUpdate(t){(t.has("itemDetails")||t.has("files"))&&this.itemDetails&&this.files.length>0&&this.convertOffshootData()}convertOffshootData(){if(!this.itemDetails)return;const t=S(this.files);this.filesRaw=t.map((e,s)=>({title:e.title??e.name,url_path:`/details/${this.identifier}/${e.name}`,file_source:e.name,file_subprefix:e.name,file_prefix:e.name,file_origin:e.source??"original",file_format:e.format??"PDF",orig_sort:s,image:"",author:"",raw:{name:e.name,source:e.source??"original",size:String(e.size??"0")}})),this.viewableFiles=[...this.filesRaw]}updated(t){t.has("viewableFiles")&&this.viewableFiles.length>0&&(this.displayFile=this.canDisplayFile(),this.drawMenus(),this.openMultiFileMenu(),this.dispatchEvent(new CustomEvent("player-ready",{bubbles:!0,composed:!0})))}render(){return c`
      <ia-item-navigator
        .identifier=${this.identifier}
        .menuContents=${this.menuContents}
        .menuShortcuts=${this.menuShortcuts}
        .baseHost=${this.baseHost}
        loaded
        viewAvailable
        class=${this.displayFile?"display-file":"no-display-file"}
      >
        ${this.displayFile?y:this.selfLoadButton} ${this.iframePdf}
      </ia-item-navigator>
    `}async openMultiFileMenu(){this.viewableFiles.length>1&&this.itemNavigator&&(this.itemNavigator.openShortcut("viewable-files"),await this.itemNavigator.updateComplete)}drawMenus(){const t=this.activePdf?.file_subprefix||"",{identifier:e,baseHost:s}=this,a={icon:F,label:"Share this item",id:"share",identifier:e,baseHost:s,subPrefix:t,component:c`<ia-itemnav-share-panel
        identifier=${e}
        type="pdf"
        .creator=${this.itemDetails?.public_metadata?.creator||this.itemDetails?.public_metadata?.uploader||"unknown"}
        description="list of test books"
        .baseHost=${s}
        .fileSubPrefix=${t}
      ></ia-itemnav-share-panel>`},i={id:"viewable-files",icon:$,label:`Viewable Files (${this.viewableFiles.length})`,identifier:e,baseHost:s,subPrefix:t,actionButton:c`<ia-itemnav-sort-files-button
        @fileListSorted=${r=>this.sortFilesCallback(r)}
        .fileListRaw=${this.viewableFiles}
      ></ia-itemnav-sort-files-button>`,component:c`<ia-itemnav-viewable-files-panel
        .baseHost=${s}
        .fileList=${[...this.viewableFiles]}
        .subPrefix=${t}
      ></ia-itemnav-viewable-files-panel>`};this.menuContents=[a],this.menuShortcuts=[],this.viewableFiles.length>1&&(this.menuContents.unshift(i),this.menuShortcuts.unshift(i))}async sortFilesCallback(t){const{sortedFiles:e}=t.detail;this.viewableFiles=e,await this.updateComplete,this.drawMenus()}bytesToMB(t){const e=t||this.activePdf?.raw.size;return e?Number(e)/1e6:0}canDisplayFile(){const e=this.activePdf;if(!e)return!1;const s=e.raw.size;return this.bytesToMB(s)<9}get activePdf(){if(this.viewableFiles.length===0)return;const t=this.viewableFiles[0],e=location.pathname;if(e===`/details/${this.identifier}`)return t;let a=e.replace(`/details/${this.identifier}/`,"");a&&a.slice(-1)==="/"&&(a=a.slice(0,-1));const i=decodeURIComponent(a);return i&&this.viewableFiles.find(o=>{const p=o.file_source===i,f=o.file_subprefix===i;return p||f})||t}get iframePdf(){const t=this.displayFile&&this.activePdf?w(this.identifier,this.activePdf.file_source,`https://${this.baseHost}`):"";return c`
      <div class="iframe-container" slot="main">
        <iframe src=${t}></iframe>
      </div>
    `}get selfLoadButton(){const t=Math.floor(this.bytesToMB());return c`
      <section class="self-load-pdf" slot="main">
        <div class="too-large-msg">
          <h4>This file is large (${t}MB).</h4>
          <ia-button
            mode="primary"
            @click=${e=>{const s=e.target;s.disabled=!0,this.displayFile=!0}}
          >
            Display anyway
          </ia-button>
        </div>
      </section>
    `}static get styles(){return g`
      /*
       * ia-item-navigator sizes itself from its ancestor (height: inherit), so
       * this host still has to supply the explicit height; everything else —
       * theater background, menu sizing/colors, icon theming, the minimized
       * rail's layout compensation — now comes from ia-item-navigator's and
       * its menu panels' own default theme, so pdf-theater no longer needs to
       * carry its own copies of those custom properties.
       */
      :host,
      ia-item-navigator *[slot='main'] {
        min-height: 350px;
        height: calc(100vh - 20rem);
      }

      :host {
        display: block;
        width: 100%;
        position: relative;
      }

      ia-item-navigator.display-file .iframe-container {
        opacity: 1;
      }

      ia-item-navigator.no-display-file .iframe-container {
        min-height: 0;
        height: 0;
        opacity: 0;
      }

      ia-item-navigator .iframe-container {
        transition: opacity 1s linear;
      }

      iframe {
        border: none;
        width: 99%;
        width: -webkit-fill-available;
        display: block;
        min-height: inherit;
        height: inherit;
      }

      section.self-load-pdf {
        text-align: center;
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        height: 100%;
      }

      section.self-load-pdf .too-large-msg {
        padding-bottom: 100px;
        width: 90%;
      }
    `}};l([h({type:Object})],n.prototype,"itemDetails",2);l([h({type:Array})],n.prototype,"files",2);l([h({type:String,reflect:!0})],n.prototype,"baseHost",2);l([h({type:String,reflect:!0})],n.prototype,"identifier",2);l([h({type:Object})],n.prototype,"browserHistoryHandler",2);l([h({type:Array})],n.prototype,"menuContents",2);l([h({type:Array})],n.prototype,"menuShortcuts",2);l([h({type:Array})],n.prototype,"viewableFiles",2);l([h({type:Boolean,reflect:!0})],n.prototype,"displayFile",2);l([b()],n.prototype,"filesRaw",2);l([v("ia-item-navigator")],n.prototype,"itemNavigator",2);n=l([u("ia-pdf-theater")],n);var C=Object.getOwnPropertyDescriptor,M=(t,e,s,a)=>{for(var i=a>1?void 0:a?C(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=o(i)||i);return i};const x=[{name:"sounds-78-03.pdf",title:"Sounds, 3/78 (full issue)",format:"Text PDF",source:"original",size:11e6},{name:"sounds-78-03_text.pdf",title:"Sounds, 3/78 (OCR text layer)",format:"Additional Text PDF",source:"derivative",size:25e5}],D={public_metadata:{creator:"Sounds (Spotlight Publications Ltd.)"}},I=[{label:"Identifier",propertyName:"identifier",defaultValue:"sounds-78-03",inputType:"text"},{label:"Base host",propertyName:"baseHost",defaultValue:"archive.org",inputType:"text"}];let d=class extends m{render(){return c`
      <story-template
        elementTag="ia-pdf-theater"
        elementClassName="IaPdfTheater"
        .propInputData=${{settings:I}}
      >
        <ia-pdf-theater
          slot="demo"
          identifier="sounds-78-03"
          baseHost="archive.org"
          .files=${x}
          .itemDetails=${D}
        ></ia-pdf-theater>
      </story-template>
    `}};d=M([u("ia-pdf-theater-story")],d);export{d as IaPdfTheaterStory};
