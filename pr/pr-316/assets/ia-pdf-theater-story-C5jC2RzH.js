import{r as m,n as h,e as v,c as f,i as u,A as b,b as c,a as y}from"./index-C2L1yZZj.js";import"./story-template-BItbzA7M.js";import{d as g}from"./download-url-CwtO5fl3.js";import"./ia-item-navigator-DnSAoAIb.js";import{s as w,v as F}from"./ia-itemnav-share-panel-DxrqGVNr.js";import"./ia-button-D4eHFzAa.js";import"./when-CI7b_ccM.js";import"./if-defined-PeHfFaXH.js";import"./syntax-highlighter-NJix2Dgb.js";import"./query-all-B0Xoq4Ix.js";import"./collapse-sidebar-BBTuZOOE.js";import"./ia-status-indicator-B6lGmFu_.js";import"./localized-decorator-AhYHXZZl.js";import"./mediatype-web-Dv0m4Ne4.js";import"./viewable-files-CyKoTjbr.js";function S(t){return t.filter(e=>{const i=e.format?.toLowerCase()??"",a=e.name?.toLowerCase()??"";return i==="pdf"||a.endsWith(".pdf")})}var P=Object.defineProperty,_=Object.getOwnPropertyDescriptor,n=(t,e,i,a)=>{for(var s=a>1?void 0:a?_(e,i):e,o=t.length-1,l;o>=0;o--)(l=t[o])&&(s=(a?l(e,i,s):l(s))||s);return a&&s&&P(e,i,s),s};let r=class extends u{constructor(){super(...arguments),this.files=[],this.baseHost="archive.org",this.identifier="",this.activeFileSource="",this.menuContents=[],this.menuShortcuts=[],this.viewableFiles=[],this.displayFile=!1,this.filesRaw=[]}connectedCallback(){super.connectedCallback();const t=document.querySelector("#theatre-ia");t&&(t.style.padding="0",t.style.margin="0",t.style.maxWidth="100%"),this.addEventListener("click",this.handleFileClick.bind(this),{capture:!0})}handleFileClick(t){const e=t.composedPath(),i=e.find(s=>s instanceof HTMLAnchorElement);if(!i||!i.href)return;if(e.some(s=>s instanceof HTMLElement&&s.tagName==="IA-ITEMNAV-VIEWABLE-FILES-PANEL")){t.preventDefault(),t.stopPropagation();const o=new URL(i.href).pathname.split("/"),l=o[o.length-1];this.activeFileSource=l;const d={identifier:this.identifier,fileSource:l};this.dispatchEvent(new CustomEvent("active-file-changed",{detail:d,bubbles:!0,composed:!0}))}}willUpdate(t){(t.has("itemDetails")||t.has("files"))&&this.itemDetails&&this.files.length>0&&this.convertOffshootData()}convertOffshootData(){if(!this.itemDetails)return;const t=S(this.files);this.filesRaw=t.map((e,i)=>({title:e.title??e.name,url_path:`/details/${this.identifier}/${e.name}`,file_source:e.name,file_subprefix:e.name,file_prefix:e.name,file_origin:e.source??"original",file_format:e.format??"PDF",orig_sort:i,image:"",author:"",raw:{name:e.name,source:e.source??"original",size:String(e.size??"0")}})),this.viewableFiles=[...this.filesRaw]}updated(t){const e=t.has("viewableFiles")&&this.viewableFiles.length>0;(e||t.has("activeFileSource"))&&this.viewableFiles.length>0&&(this.displayFile=this.canDisplayFile(),this.drawMenus()),e&&(this.openMultiFileMenu(),this.dispatchEvent(new CustomEvent("player-ready",{bubbles:!0,composed:!0})))}render(){return c`
      <ia-item-navigator
        .identifier=${this.identifier}
        .menuContents=${this.menuContents}
        .menuShortcuts=${this.menuShortcuts}
        .baseHost=${this.baseHost}
        loaded
        viewAvailable
        class=${this.displayFile?"display-file":"no-display-file"}
      >
        ${this.displayFile?b:this.selfLoadButton} ${this.iframePdf}
      </ia-item-navigator>
    `}async openMultiFileMenu(){this.viewableFiles.length>1&&this.itemNavigator&&(this.itemNavigator.openShortcut("viewable-files"),await this.itemNavigator.updateComplete)}drawMenus(){const t=this.activePdf?.file_subprefix||"",{identifier:e,baseHost:i}=this,a={icon:w,label:"Share this item",id:"share",identifier:e,baseHost:i,subPrefix:t,component:c`<ia-itemnav-share-panel
        identifier=${e}
        type="pdf"
        .creator=${this.itemDetails?.public_metadata?.creator||this.itemDetails?.public_metadata?.uploader||"unknown"}
        description="list of test books"
        .baseHost=${i}
        .fileSubPrefix=${t}
      ></ia-itemnav-share-panel>`},s={id:"viewable-files",icon:F,label:`Viewable Files (${this.viewableFiles.length})`,identifier:e,baseHost:i,subPrefix:t,actionButton:c`<ia-itemnav-sort-files-button
        @fileListSorted=${o=>this.sortFilesCallback(o)}
        .fileListRaw=${this.viewableFiles}
      ></ia-itemnav-sort-files-button>`,component:c`<ia-itemnav-viewable-files-panel
        .baseHost=${i}
        .fileList=${[...this.viewableFiles]}
        .subPrefix=${t}
      ></ia-itemnav-viewable-files-panel>`};this.menuContents=[a],this.menuShortcuts=[],this.viewableFiles.length>1&&(this.menuContents.unshift(s),this.menuShortcuts.unshift(s))}async sortFilesCallback(t){const{sortedFiles:e}=t.detail;this.viewableFiles=e,await this.updateComplete,this.drawMenus()}bytesToMB(t){const e=t||this.activePdf?.raw.size;return e?Number(e)/1e6:0}canDisplayFile(){const e=this.activePdf;if(!e)return!1;const i=e.raw.size;return this.bytesToMB(i)<9}get activePdf(){if(this.viewableFiles.length===0)return;const t=this.viewableFiles[0];return this.activeFileSource&&this.viewableFiles.find(i=>{const a=i.file_source===this.activeFileSource,s=i.file_subprefix===this.activeFileSource;return a||s})||t}get iframePdf(){const t=this.displayFile&&this.activePdf?g(this.identifier,this.activePdf.file_source,`https://${this.baseHost}`):"";return c`
      <div class="iframe-container" slot="main">
        <iframe src=${t}></iframe>
      </div>
    `}get selfLoadButton(){const t=Math.floor(this.bytesToMB());return c`
      <section class="self-load-pdf" slot="main">
        <div class="too-large-msg">
          <h4>This file is large (${t}MB).</h4>
          <ia-button
            mode="primary"
            @click=${e=>{const i=e.target;i.disabled=!0,this.displayFile=!0}}
          >
            Display anyway
          </ia-button>
        </div>
      </section>
    `}static get styles(){return y`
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
    `}};n([h({type:Object})],r.prototype,"itemDetails",2);n([h({type:Array})],r.prototype,"files",2);n([h({type:String,reflect:!0})],r.prototype,"baseHost",2);n([h({type:String,reflect:!0})],r.prototype,"identifier",2);n([h({type:String})],r.prototype,"activeFileSource",2);n([h({type:Array})],r.prototype,"menuContents",2);n([h({type:Array})],r.prototype,"menuShortcuts",2);n([h({type:Array})],r.prototype,"viewableFiles",2);n([h({type:Boolean,reflect:!0})],r.prototype,"displayFile",2);n([m()],r.prototype,"filesRaw",2);n([v("ia-item-navigator")],r.prototype,"itemNavigator",2);r=n([f("ia-pdf-theater")],r);var $=Object.getOwnPropertyDescriptor,M=(t,e,i,a)=>{for(var s=a>1?void 0:a?$(e,i):e,o=t.length-1,l;o>=0;o--)(l=t[o])&&(s=l(s)||s);return s};const x=[{name:"sounds-78-03.pdf",title:"Sounds, 3/78 (full issue)",format:"Text PDF",source:"original",size:11e6},{name:"sounds-78-03_text.pdf",title:"Sounds, 3/78 (OCR text layer)",format:"Additional Text PDF",source:"derivative",size:25e5}],C={public_metadata:{creator:"Sounds (Spotlight Publications Ltd.)"}},D=[{label:"Identifier",propertyName:"identifier",defaultValue:"sounds-78-03",inputType:"text"},{label:"Base host",propertyName:"baseHost",defaultValue:"archive.org",inputType:"text"},{label:"Active file source (e.g. sounds-78-03_text.pdf)",propertyName:"activeFileSource",defaultValue:"",inputType:"text"}];let p=class extends u{render(){return c`
      <story-template
        elementTag="ia-pdf-theater"
        elementClassName="IaPdfTheater"
        .propInputData=${{settings:D}}
      >
        <ia-pdf-theater
          slot="demo"
          identifier="sounds-78-03"
          baseHost="archive.org"
          .files=${x}
          .itemDetails=${C}
        ></ia-pdf-theater>
      </story-template>
    `}};p=M([f("ia-pdf-theater-story")],p);export{p as IaPdfTheaterStory};
