import{a as v,n as a,c as k,i as C,A as c,b as l,d as T,e as _,r as P}from"./index-26EIsCHn.js";import"./story-template-BfRVuMOV.js";import{S as A}from"./shared-resize-observer-BgPwZbAx.js";import{_ as R,a as E,b as M,c as j,d as z}from"./magnify-plus-BIRx1EN0.js";import{i as g,a as F}from"./ia-status-indicator-DHtYJUn-.js";import{s as I,v as L}from"./ia-itemnav-sort-files-button-D3QOHazN.js";import"./modal-manager-BGYQBmVn.js";import{c as D}from"./repeat-CnSwepRC.js";import"./syntax-highlighter-CPTb8Ely.js";import"./theme-styles-DLtkav8J.js";import"./localized-decorator-DvP0yhvS.js";import"./mediatype-web-zgOsnguj.js";import"./sort-neutral-t33xyLeK.js";import"./download-url-CwtO5fl3.js";import"./modal-config-Ckbblf-F.js";import"./directive-helpers-ibAmgTVb.js";const V=v`
  .ia-button {
    min-height: calc(3 * var(--u));
    box-sizing: border-box;
    outline: none;
    cursor: pointer;
    color: var(--primaryTextColor, #fff);
    line-height: normal;
    border-radius: calc(0.4 * var(--u));
    text-align: center;
    vertical-align: middle;
    font-size: calc(1.4 * var(--u));
    font-family: inherit;
    display: inline-block;
    padding: calc(0.6 * var(--u)) calc(1.2 * var(--u));
    border: 1px solid transparent;
    white-space: nowrap;
    user-select: none;
  }

  .ia-button.link {
    min-height: unset;
    text-decoration: none;
  }

  .ia-button:disabled,
  .ia-button.disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .ia-button.primary {
    background-color: var(--primaryCTAFill, #194880);
    border-color: var(--primaryCTABorder, #c5d1df);
  }
`;var H=Object.defineProperty,U=Object.getOwnPropertyDescriptor,f=(e,t,o,s)=>{for(var i=s>1?void 0:s?U(t,o):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(s?n(t,o,i):n(i))||i);return s&&i&&H(t,o,i),i};let m=class extends C{constructor(){super(...arguments),this.downloads=[],this.expiration=0,this.renderHeader=!1,this.isBookProtected=!1}get formatsCount(){const e=this.downloads.length;return e?l`<p>${e} format${e>1?"s":""}</p>`:c}get loanExpiryMessage(){return this.expiration?l`<h2>These files will expire in ${this.expiration} days.</h2>`:c}get hasLCPOption(){return this.downloads.some(e=>/^LCP/.test(e.type??""))}get header(){return this.renderHeader?l`
      <header>
        <h3>Downloadable files</h3>
        ${this.formatsCount}
      </header>
    `:c}get installLCPSoftwareMsg(){return l`
      <p>
        For LCP downloads, make sure you have LCP software such as
        <a
          href="https://thorium.edrlab.org/"
          rel="noopener noreferrer nofollow"
          target="_blank"
          >Thorium (desktop)</a
        >,
        <a
          href="https://apps.apple.com/us/app/cantook-by-aldiko/id1476410111"
          rel="noopener noreferrer nofollow"
          target="_blank"
          >Cantook (iOS)</a
        >
        or
        <a
          href="https://play.google.com/store/apps/details?id=com.aldiko.android"
          rel="noopener noreferrer nofollow"
          target="_blank"
          >Cantook (Android)</a
        >
        installed on your device.
      </p>
    `}render(){return l`
      ${this.header} ${this.loanExpiryMessage}
      <ul>
        ${this.downloads.map(e=>l`
            <li>
              <a class="ia-button link primary" href=${e.url}
                >Get ${e.type}</a
              >
              ${e.note?l`<p>${e.note}</p>`:c}
            </li>
          `)}
      </ul>
      ${this.hasLCPOption?this.installLCPSoftwareMsg:c}
    `}static get styles(){return[v`
        :host {
          --u: var(--item-navigator-base-font-size--, 10px);
          display: block;
          height: 100%;
          padding: calc(1.5 * var(--u)) 0;
          overflow-y: auto;
          font-size: calc(1.4 * var(--u));
          box-sizing: border-box;
        }

        header {
          display: flex;
          align-items: center;
          padding: 0 calc(2 * var(--u));
        }

        header p {
          padding: 0;
          margin: 0;
          font-size: calc(1.2 * var(--u));
          font-weight: bold;
          font-style: italic;
        }

        h2 {
          font-size: calc(1.6 * var(--u));
        }

        h3 {
          padding: 0;
          margin: 0 var(--u) 0 0;
          font-size: calc(1.4 * var(--u));
        }

        ul {
          padding: 0;
          margin: 0;
          list-style: none;
        }

        p {
          margin: calc(0.3 * var(--u)) 0 0 0;
        }

        li,
        ul + p {
          padding-bottom: calc(1.2 * var(--u));
          font-size: calc(1.2 * var(--u));
          line-height: 140%;
        }

        a {
          color: inherit;
        }
      `,V]}};f([a({type:Array})],m.prototype,"downloads",2);f([a({type:Number})],m.prototype,"expiration",2);f([a({type:Boolean})],m.prototype,"renderHeader",2);f([a({type:Boolean})],m.prototype,"isBookProtected",2);m=f([k("ia-bookreader-downloads")],m);const N={pdf:{type:"Encrypted Adobe PDF",note:"PDF files contain high quality images of pages."},lcppdf:{type:"LCP PDF",note:"PDF files contain high quality images of pages."},lcpepub:{type:"LCP ePub",note:"ePub files are smaller in size, but may contain errors."},epub:{type:"Encrypted Adobe ePub",note:"ePub files are smaller in size, but may contain errors."}},Z={pdf:"PDF",epub:"ePub",lcppdf:"LCP PDF",lcpepub:"LCP ePub"};class ${constructor({bookreader:t,item:o,baseHost:s}){this.id="downloads",this.label="Downloadable files",this.icon=g(R),this.menuDetails="",this.downloads=[],this.component=l``,this.isBookProtected=t?.options?.isProtected||!1,this.identifier=o?.metadata.identifier??"",this.baseHost=s,this.subPrefix=t?.options?.subPrefix||""}update(t){this.computeAvailableTypes(t),this.component=l`<ia-bookreader-downloads
      .downloads=${this.downloads}
      .isBookProtected=${this.isBookProtected}
    ></ia-bookreader-downloads>`;const o=this.downloads.length===1?"":"s";this.menuDetails=`(${this.downloads.length} format${o})`}computeAvailableTypes(t=[]){this.downloads=t.reduce((o,s=["",""])=>{const[i="",r=""]=s,n=i.toLowerCase(),u=N[n];return u&&o.push({...u,url:r,type:this.isBookProtected?u.type:Z[n]}),o},[])}}class G{constructor({item:t,baseHost:o,bookreader:s}){this.id="share",this.label="Share this book",this.icon=I;const{identifier:i="",creator:r,title:n}=t?.metadata??{},u=Array.isArray(r)?r[0]:r,p=s.subPrefix||"";this.identifier=i,this.baseHost=o,this.subPrefix=p,this.component=l`<ia-itemnav-share-panel
      .identifier=${i}
      .type=${"book"}
      .creator=${u??""}
      .description=${n??""}
      .baseHost=${o}
      .fileSubPrefix=${p}
    ></ia-itemnav-share-panel>`}}class W{constructor({baseHost:t,bookreader:o,item:s,analytics:i,onProviderChange:r}){this.id="volumes",this.icon=L,this.menuDetails="",this.sortOrderBy="default",this.bookreader=o,this.onProviderChange=r,this.analytics=i,this.baseHost=t,this.identifier=s?.metadata.identifier??"",this.subPrefix=o.options.subPrefix||"";const n=o.options.multipleBooksList?.by_subprefix??{};this.viewableFiles=Object.values(n),this.volumeCount=this.viewableFiles.length,this.label=`Viewable files (${this.volumeCount})`,this.panel=document.createElement("ia-itemnav-viewable-files-panel"),this.panel.addSortToUrl=!0,this.panel.subPrefix=this.subPrefix,this.panel.baseHost=t,this.panel.fileList=[...this.viewableFiles],this.component=l`${this.panel}`,this.sortFilesComponent=document.createElement("ia-itemnav-sort-files-button"),this.sortFilesComponent.fileListRaw=this.viewableFiles,this.sortFilesComponent.addEventListener("fileListSorted",p=>this.handleFileListSorted(p)),this.actionButton=l`${this.sortFilesComponent}`;const{urlPlugin:u}=o;if(u){u.pullFromAddressBar();const p=u.getUrlParam("sort");(p==="title_asc"||p==="title_desc")&&(this.sortOrderBy=p)}this.sortFilesComponent.sortVolumes(this.sortOrderBy),this.onProviderChange(this.bookreader)}async handleFileListSorted(t){const{sortType:o,sortedFiles:s}=t.detail;this.viewableFiles=s,this.sortOrderBy=o,this.panel.sortOrderBy=o,this.panel.fileList=[...this.viewableFiles],this.panel.isConnected&&await this.panel.updateComplete;const{urlPlugin:i}=this.bookreader;i&&(i.pullFromAddressBar(),this.sortOrderBy!=="default"?i.setUrlParam("sort",this.sortOrderBy):i.removeUrlParam("sort")),this.onProviderChange(this.bookreader),this.analytics?.send_event("BookReader",`VolumesSort|${this.sortOrderBy}`,window.location.pathname)}}const q=v`
  .sr-only {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    padding: 0 !important;
    margin: -1px !important;
    overflow: hidden !important;
    clip: rect(0 0 0 0) !important;
    white-space: nowrap !important;
    border: 0 !important;
  }
`;var J=Object.defineProperty,K=Object.getOwnPropertyDescriptor,y=(e,t,o,s)=>{for(var i=s>1?void 0:s?K(t,o):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(s?n(t,o,i):n(i))||i);return s&&i&&J(t,o,i),i};let b=class extends C{constructor(){super(...arguments),this.activeCount=0,this.options=[],this.renderHeader=!1,this.showZoomControls=!0}firstUpdated(){this.activeCount=this.activeOptions.length,this.emitOptionChangedEvent()}get activeOptions(){return this.options.filter(e=>e.active).map(({id:e})=>e)}emitOptionChangedEvent(e=""){const t={options:this.options,activeCount:this.activeCount,changedOptionId:e};this.dispatchEvent(new CustomEvent("visualAdjustmentOptionChanged",{bubbles:!0,composed:!0,detail:t}))}emitZoomIn(){this.dispatchEvent(new CustomEvent("visualAdjustmentZoomIn"))}emitZoomOut(){this.dispatchEvent(new CustomEvent("visualAdjustmentZoomOut"))}changeActiveStateFor(e){const t=[...this.options],o=t.find(({id:s})=>s===e);if(o){if(o.active=!o.active,o.active&&o.value!==void 0){const s=this.shadowRoot?.querySelector(`input[name="${o.id}_range"]`);requestAnimationFrame(()=>s?.focus())}this.options=t,this.activeCount=this.activeOptions.length,this.emitOptionChangedEvent(o.id)}}setRangeValue(e,t){const o=[...this.options],s=o.find(i=>i.id===e);s&&(s.value=t,this.options=o)}rangeSlider(e){return l`
      <label class=${`range${e.active?" visible":""}`}>
        <span class="sr-only">${e.name}</span>
        <input
          type="range"
          name="${e.id}_range"
          min=${e.min||0}
          max=${e.max||100}
          step=${e.step||1}
          aria-valuetext=${`${e.value}%`}
          .value=${String(e.value)}
          @input=${t=>this.setRangeValue(e.id,Number(t.target.value))}
          @change=${()=>this.emitOptionChangedEvent()}
        />
        <span aria-hidden="true">${e.value}%</span>
      </label>
    `}adjustmentCheckbox(e){return l`
      <div
        class="adjustment-option ${T({active:e.active,"has-range":e.value!==void 0})}"
      >
        <label class="checkbox-label">
          ${e.name}
          <input
            type="checkbox"
            @change=${()=>this.changeActiveStateFor(e.id)}
            ?checked=${e.active}
          />
        </label>
        ${e.value!==void 0?this.rangeSlider(e):c}
      </div>
    `}get headerSection(){if(!this.renderHeader)return c;const e=this.activeCount?l`<p>(${this.activeCount} active)</p>`:c;return l`<header>
      <h3>Visual adjustments</h3>
      ${e}
    </header>`}get zoomControls(){return l`
      <h4>Adjust zoom</h4>
      <button
        class="zoom_out"
        @click=${this.emitZoomOut}
        title="Zoom out"
        aria-label="Zoom out"
      >
        ${g(E)}
      </button>
      <button
        class="zoom_in"
        @click=${this.emitZoomIn}
        title="Zoom in"
        aria-label="Zoom in"
      >
        ${g(M)}
      </button>
    `}render(){return l`
      ${this.headerSection}
      ${D(this.options,e=>e.id,e=>this.adjustmentCheckbox(e))}
      ${this.showZoomControls?this.zoomControls:c}
    `}static get styles(){return[q,F,v`
        :host {
          --u: var(--item-navigator-base-font-size--, 10px);
          display: block;
          height: 100%;
          overflow-y: auto;
          font-size: calc(1.4 * var(--u));
          box-sizing: border-box;
          padding: 10px 10px 0 0;
        }

        header {
          display: flex;
          align-items: baseline;
        }

        h3 {
          padding: 0;
          margin: 0 var(--u) 0 0;
          font-size: calc(1.6 * var(--u));
        }

        header p {
          padding: 0;
          margin: 0;
          font-size: calc(1.2 * var(--u));
          font-weight: bold;
          font-style: italic;
        }

        .adjustment-option {
          border: 2px solid transparent;
          border-radius: 4px;
          margin-bottom: 4px;
        }

        .adjustment-option.has-range.active {
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .checkbox-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: calc(1.4 * var(--u));
          font-weight: bold;
          cursor: pointer;
          padding: 6px 8px;
          transition: background-color 0.2s;
          border-radius: inherit;
        }

        .checkbox-label:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        .adjustment-option.has-range.active > .checkbox-label {
          border-radius: 4px 4px 0 0;
        }

        [type='checkbox'] {
          transform: scale(1.5);
        }

        .range {
          display: none;
          padding: 10px;
          align-items: center;
          gap: 10px;
        }

        .range.visible {
          display: flex;
        }

        .range input[type='range'] {
          flex: 1;
        }

        h4 {
          padding: var(--u) 0;
          margin: 0;
          font-size: calc(1.4 * var(--u));
        }

        button {
          appearance: none;
          border: none;
          background: transparent;
          cursor: pointer;
          color: var(--primaryTextColor, #fff);
          height: calc(4 * var(--u));
          width: calc(4 * var(--u));
          padding: 0;
          transition: background-color 0.2s;
          border-radius: 4px;
        }

        button:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        button .ia-icon {
          width: calc(2.4 * var(--u));
          height: calc(2.4 * var(--u));
        }
      `]}};y([a({type:Number})],b.prototype,"activeCount",2);y([a({type:Array})],b.prototype,"options",2);y([a({type:Boolean})],b.prototype,"renderHeader",2);y([a({type:Boolean})],b.prototype,"showZoomControls",2);b=y([k("ia-bookreader-visual-adjustments")],b);function O(){return[{id:"brightness",name:"Adjust brightness",active:!1,min:0,max:200,step:1,value:120},{id:"contrast",name:"Adjust contrast",active:!1,min:0,max:200,step:1,value:120},{id:"invert",name:"Invert colors (dark mode)",active:!1},{id:"grayscale",name:"Convert to grayscale",active:!1}]}const Q={brightness:e=>`brightness(${e}%)`,contrast:e=>`contrast(${e}%)`,grayscale:()=>"grayscale(100%)",invert:()=>"invert(100%)"};class X{constructor({bookreader:t,item:o,baseHost:s,onProviderChange:i},r=O()){this.id="visualAdjustments",this.label="Visual Adjustments",this.icon=g(j),this.menuDetails="",this.activeCount=0,this.bookreader=t,this.onProviderChange=i,this.identifier=o?.metadata.identifier??"",this.baseHost=s,this.subPrefix=t.options.subPrefix||"",this.activeCount=r.filter(n=>n.active).length,this.updateOptionsCount(),this.component=l`
      <ia-bookreader-visual-adjustments
        .options=${r}
        @visualAdjustmentOptionChanged=${n=>this.onAdjustmentChange(n)}
        @visualAdjustmentZoomIn=${()=>this.bookreader.zoom(1)}
        @visualAdjustmentZoomOut=${()=>this.bookreader.zoom(-1)}
      ></ia-bookreader-visual-adjustments>
    `}onAdjustmentChange(t){const{options:o,activeCount:s}=t.detail,i=o.filter(r=>r.active).map(r=>Q[r.id]?.(r.value)).filter(Boolean).join(" ");this.bookreader.refs.$brContainer.css("filter",i),this.activeCount=s,this.updateOptionsCount(),this.onProviderChange()}updateOptionsCount(){this.menuDetails=`(${this.activeCount} active)`}}var Y=Object.defineProperty,ee=Object.getOwnPropertyDescriptor,h=(e,t,o,s)=>{for(var i=s>1?void 0:s?ee(t,o):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(s?n(t,o,i):n(i))||i);return s&&i&&Y(t,o,i),i};const B=["fullscreen","volumes","chapters","search","translate","bookmarks","downloads","visualAdjustments","share","experiments"];function S(e,t){const o=s=>{const i=B.indexOf(t(s));return i===-1?B.length:i};return[...e].sort((s,i)=>o(s)-o(i))}const te=640;let d=class extends C{constructor(){super(...arguments),this.baseHost="archive.org",this.signedIn=!1,this.fullscreen=!1,this.loaded=!1,this.menuShortcuts=[],this.menuContents=[],this.menuProviders={},this.downloadableTypes=[],this.bookIsRestricted=!1,this.isAdmin=!1,this.lendingInitialized=!1,this.lendingStatus={},this.bookReaderCannotLoad=!1,this.fullscreenBranding=g(z),this.bookReaderLoaded=!1,this.brWidth=0,this.brHeight=0,this.visualAdjustmentOptions=O(),this.resizeHandler={handleResize:e=>this.handleResize(e)},this.menuOpenTimeouts=new Set,this.onBookReaderPostInit=e=>{const t=e.detail?.props;t&&this.attachBookreader(t)},this.onFullscreenToggled=e=>{const t=e.detail?.props;t&&(this.bookreader=t),this.bookreader&&this.manageFullScreenBehavior()},this.onToggleSearchMenu=()=>{this.menuProviders.search&&this.updateSideMenu("search","toggle")},this.onContextMenu=e=>{const t=e.target?.classList?.value??"";this.analytics?.send_event("BookReader",`contextmenu-${this.bookIsRestricted?"restricted":"unrestricted"}`,t),this.bookIsRestricted&&/BRscreen|BRpageimage/.test(t)&&e.preventDefault()}}connectedCallback(){super.connectedCallback(),window.addEventListener("BookReader:PostInit",this.onBookReaderPostInit),window.addEventListener("BookReader:fullscreenToggled",this.onFullscreenToggled,{passive:!0}),window.addEventListener("BookReader:ToggleSearchMenu",this.onToggleSearchMenu),window.addEventListener("contextmenu",this.onContextMenu,{capture:!0}),this.attachedBookreader&&this.loadSharedObserver()}disconnectedCallback(){window.removeEventListener("BookReader:PostInit",this.onBookReaderPostInit),window.removeEventListener("BookReader:fullscreenToggled",this.onFullscreenToggled),window.removeEventListener("BookReader:ToggleSearchMenu",this.onToggleSearchMenu),window.removeEventListener("contextmenu",this.onContextMenu,{capture:!0}),this.unobserveContainer(),clearTimeout(this.resizeTimeout),this.menuOpenTimeouts.forEach(e=>clearTimeout(e)),this.menuOpenTimeouts.clear(),super.disconnectedCallback()}willUpdate(){this.modal||(this.modal=document.querySelector("modal-manager")??void 0),this.sharedObserver||(this.sharedObserver=new A)}firstUpdated(){this.loaded=!0}updated(e){if(e.has("bookreader")&&this.bookreader&&this.bookreader!==this.attachedBookreader&&this.attachBookreader(this.bookreader),!this.bookreader||!this.item||!this.bookReaderLoaded)return;(e.has("loaded")&&this.loaded||e.has("item")||e.has("bookreader")||e.has("signedIn")||e.has("isAdmin")||e.has("modal")||e.has("downloadableTypes"))&&this.initializeBookSubmenus(),e.has("sharedObserver")&&(this.loadSharedObserver(),this.initializeBookSubmenus())}ensureModalManager(){if(!this.modal){let e=document.querySelector("modal-manager");e||(e=document.createElement("modal-manager"),document.body.appendChild(e)),this.modal=e}return this.modal}get mainBRContainer(){return this.bookreader?.refs?.$br?.[0]??null}get isWideEnoughToOpenMenu(){return this.brWidth>=te}get baseProviderConfig(){return{baseHost:this.baseHost,bookreader:this.bookreader,item:this.item,signedIn:this.signedIn,isAdmin:this.isAdmin,analytics:this.analytics,onProviderChange:()=>{}}}attachBookreader(e){this.attachedBookreader=e,this.bookreader=e,e.shell=this,this.bookReaderLoaded=!0,this.bookReaderCannotLoad=!1,this.ensureModalManager(),this.loaded=!0,this.loadSharedObserver(),clearTimeout(this.resizeTimeout),this.resizeTimeout=setTimeout(()=>e.resize(),0)}unobserveContainer(){this.observedTarget&&(this.sharedObserver?.removeObserver({target:this.observedTarget,handler:this.resizeHandler}),this.observedTarget=void 0)}loadSharedObserver(){this.unobserveContainer();const e=this.mainBRContainer;!e||!this.sharedObserver||(this.sharedObserver.addObserver({target:e,handler:this.resizeHandler}),this.observedTarget=e)}handleResize({contentRect:e,target:t}){const o=this.brWidth,s=this.brHeight;t===this.mainBRContainer&&(this.brWidth=e.width,this.brHeight=e.height),!o&&this.brWidth&&this.initializeBookSubmenus();const i=o!==this.brWidth||s!==this.brHeight;!this.bookreader?.animating&&i&&this.bookreader?.resize()}initializeBookSubmenus(){if(!this.bookreader)return;const e={visualAdjustments:new X({...this.baseProviderConfig,onProviderChange:()=>this.updateMenuContents()},this.visualAdjustmentOptions)};this.item&&(e.share=new G(this.baseProviderConfig)),this.shouldShowDownloadsMenu()&&(e.downloads=new $(this.baseProviderConfig)),this.bookreader.options.enableMultipleBooks&&(e.volumes=new W({...this.baseProviderConfig,onProviderChange:t=>{t&&(this.bookreader=t),this.updateMenuContents(),this.isWideEnoughToOpenMenu&&this.openSideMenuSoon("volumes")}})),Object.assign(this.menuProviders,e),this.addMenuShortcut("search"),this.addMenuShortcut("volumes"),this.updateMenuContents()}openSideMenuSoon(e){const t=setTimeout(()=>{this.menuOpenTimeouts.delete(t),this.updateSideMenu(e,"open")},0);this.menuOpenTimeouts.add(t)}updateSideMenu(e="",t="open"){e&&(t==="open"?this.itemNav?.openShortcut(e):t==="toggle"?this.itemNav?.manageSideMenuEvents(new CustomEvent("updateSideMenu",{detail:{menuId:e,action:t}})):t==="close"&&this.itemNav?.closeMenu())}updateMenuContents(){const e=this.shouldShowDownloadsMenu(),t=Object.entries(this.menuProviders).filter(([s,i])=>!!i&&(s!=="downloads"||e)),{downloads:o}=this.menuProviders;e&&o instanceof $&&o.update(this.downloadableTypes),this.menuContents=S(t,([s])=>s).map(([,s])=>s)}shouldShowDownloadsMenu(){if(!this.downloadableTypes.length)return!1;if(this.bookIsRestricted===!1||this.isAdmin)return!0;const{user_loan_record:e={}}=this.lendingStatus;return Array.isArray(e)?!1:!!e.type&&e.type!=="SESSION_LOAN"}addMenuShortcut(e){if(this.menuShortcuts.find(o=>o.id===e))return;const t=this.menuProviders[e];t&&(this.menuShortcuts=this.sortMenuShortcuts([...this.menuShortcuts,t]))}removeMenuShortcut(e){this.menuShortcuts=this.menuShortcuts.filter(t=>t.id!==e)}sortMenuShortcuts(e){return S(e,({id:t})=>t)}manageFullScreenBehavior(){const e=this.bookreader;if(!e||!e.options.enableFSLogoShortcut)return;const t=e.isFullscreen();this.fullscreen=t,this.dispatchEvent(new CustomEvent("fullscreenStateUpdated",{detail:{fullscreen:t}})),t?this.menuShortcuts=this.sortMenuShortcuts([...this.menuShortcuts.filter(({id:o})=>o!=="fullscreen"),this.fullscreenShortcut]):this.menuShortcuts=this.sortMenuShortcuts(this.menuShortcuts.filter(({id:o})=>o!=="fullscreen"))}get fullscreenShortcut(){const e="Exit fullscreen view";return{id:"fullscreen",label:e,icon:l`<button
        @click=${()=>this.bookreader?.exitFullScreen()}
        title=${e}
        aria-label=${e}
      >
        ${this.fullscreenBranding}
      </button>`}}get coverImage(){const e=this.item?.metadata.identifier,t=`https://${this.baseHost}/services/img/${e}`;return l`<img
      class="cover-img"
      src=${t}
      alt="cover image for ${e}"
    />`}render(){return l`
      <div class="main-component">
        <ia-item-navigator
          .viewportInFullscreen=${this.fullscreen?!0:null}
          .baseHost=${this.baseHost}
          .identifier=${this.item?.metadata.identifier}
          .loaded=${this.loaded}
          ?signedIn=${this.signedIn}
          .menuShortcuts=${this.menuShortcuts}
          .menuContents=${this.menuContents}
        >
          <div slot="header">
            <slot name="header"></slot>
          </div>
          <div slot="main">
            ${this.bookReaderCannotLoad?l`<div class="placeholder">${this.coverImage}</div>`:l`<slot name="main"></slot>`}
          </div>
        </ia-item-navigator>
      </div>
    `}static get styles(){return v`
      :host {
        display: block;
        --primaryBGColor: var(--black, #000);
        --secondaryBGColor: #222;
        --tertiaryBGColor: #333;
        --primaryTextColor: var(--white, #fff);
        --primaryCTAFill: #194880;
        --primaryCTABorder: #c5d1df;
        --secondaryCTAFill: #333;
        --secondaryCTABorder: #999;
        --primaryErrorCTAFill: #e51c26;
        --primaryErrorCTABorder: #f8c6c8;
        background-color: var(--primaryBGColor);
        position: relative;
      }

      :host([fullscreen]),
      ia-item-navigator[viewportinfullscreen] {
        position: fixed;
        inset: 0;
        height: 100%;
        min-height: unset;
      }

      .main-component {
        height: 100%;
        width: 100%;
        min-height: inherit;
      }

      div[slot='header'],
      div[slot='main'] {
        display: flex;
        width: 100%;
      }

      div[slot='main'] {
        height: 100%;
      }

      slot {
        display: block;
        flex: 1;
      }

      slot,
      slot > * {
        display: block;
        height: 100%;
        width: inherit;
      }

      /* The reader's wrapper fills the reader area unless the page sizes it. */
      ::slotted([slot='main']) {
        height: 100%;
      }

      .placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        margin: 5%;
      }

      .cover-img {
        max-height: 300px;
      }

      ia-item-navigator {
        min-height: var(--br-height, inherit);
        height: var(--br-height, 100%);
        display: block;
        width: 100%;
        color: var(--primaryTextColor);
        --item-navigator-theater-bg-color: var(--primaryBGColor);
        --item-navigator-menu-button-label-display: block;
        --item-navigator-menu-width: 320px;
        --item-navigator-menu-slider-bg: var(--secondaryBGColor);
        --item-navigator-active-button-bg: var(--tertiaryBGColor);
        --item-navigator-border-color: var(--secondaryCTABorder);
        --item-navigator-animation-timing: 100ms;
        --item-navigator-text-color: var(--primaryTextColor);
        --item-navigator-icon-color: var(--primaryTextColor);
        --item-navigator-icon-size: 2.4em;
      }
    `}};h([a({type:Object})],d.prototype,"item",2);h([a({type:String})],d.prototype,"baseHost",2);h([a({type:Boolean})],d.prototype,"signedIn",2);h([a({type:Boolean,reflect:!0,attribute:!0})],d.prototype,"fullscreen",2);h([a({attribute:!1})],d.prototype,"sharedObserver",2);h([a({attribute:!1})],d.prototype,"modal",2);h([a({attribute:!1})],d.prototype,"analytics",2);h([a({type:Object})],d.prototype,"bookreader",2);h([a({type:Boolean})],d.prototype,"loaded",2);h([a({type:Array})],d.prototype,"menuShortcuts",2);h([a({type:Array})],d.prototype,"menuContents",2);h([a({type:Object})],d.prototype,"menuProviders",2);h([a({type:Array})],d.prototype,"downloadableTypes",2);h([a({type:Boolean})],d.prototype,"bookIsRestricted",2);h([a({type:Boolean})],d.prototype,"isAdmin",2);h([a({type:Boolean})],d.prototype,"lendingInitialized",2);h([a({type:Object})],d.prototype,"lendingStatus",2);h([a({type:Boolean})],d.prototype,"bookReaderCannotLoad",2);h([a({attribute:!1})],d.prototype,"fullscreenBranding",2);h([_("ia-item-navigator")],d.prototype,"itemNav",2);d=h([k("ia-bookreader-shell")],d);var oe=Object.defineProperty,ie=Object.getOwnPropertyDescriptor,x=(e,t,o,s)=>{for(var i=s>1?void 0:s?ie(t,o):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(s?n(t,o,i):n(i))||i);return s&&i&&oe(t,o,i),i};const se={metadata:{identifier:"isbn_9780590899352",title:"Coat of Many Colors",creator:"Dolly Parton"}},re=[["pdf","#pdf"],["epub","#epub"]];function ae(e){const t={fullscreen:!1,zoomLevel:0,filter:"",options:{enableFSLogoShortcut:!0},refs:{get $br(){return[e()??void 0]},$brContainer:{css(o,s){t.filter=s;const i=e();i&&(i.style.filter=s)}}},resize(){},zoom(o){t.zoomLevel+=o},isFullscreen:()=>t.fullscreen,exitFullScreen(){t.fullscreen=!1,window.dispatchEvent(new CustomEvent("BookReader:fullscreenToggled",{detail:{props:t}}))}};return t}let w=class extends C{constructor(){super(...arguments),this.downloads=!0,this.signedIn=!1,this.stub=ae(()=>this.renderRoot.querySelector("#BookReader"))}loadBookReader(){window.dispatchEvent(new CustomEvent("BookReader:PostInit",{detail:{props:this.stub}}))}toggleFullscreen(){this.stub.fullscreen=!this.stub.fullscreen,window.dispatchEvent(new CustomEvent("BookReader:fullscreenToggled",{detail:{props:this.stub}}))}get styleInputData(){return{settings:[{label:"Reader height",cssVariable:"--br-height",defaultValue:480,inputType:"range",min:300,max:800,step:10,unit:"px"},{label:"Background",cssVariable:"--primaryBGColor",defaultValue:"#000000",inputType:"color"},{label:"Side menu background",cssVariable:"--secondaryBGColor",defaultValue:"#222222",inputType:"color"},{label:"Active button background",cssVariable:"--tertiaryBGColor",defaultValue:"#333333",inputType:"color"},{label:"Text and icon color",cssVariable:"--primaryTextColor",defaultValue:"#ffffff",inputType:"color"},{label:"Primary button fill",cssVariable:"--primaryCTAFill",defaultValue:"#194880",inputType:"color"},{label:"Primary button border",cssVariable:"--primaryCTABorder",defaultValue:"#c5d1df",inputType:"color"},{label:"Menu edge color",cssVariable:"--secondaryCTABorder",defaultValue:"#999999",inputType:"color"}],revertable:!0,showCssVariables:!0}}get exampleUsage(){return`<ia-bookreader-shell
  baseHost="archive.org"
  .item=\${item}
  .analytics=\${analytics}
  .downloadableTypes=\${[['pdf', pdfUrl]]}
  ?signedIn=\${signedIn}
>
  <div slot="header">…your header…</div>
  <div slot="main"><div id="BookReader"></div></div>
</ia-bookreader-shell>

<!-- BookReader hands itself to the shell on BookReader:PostInit. -->`}render(){return l`
      <story-template
        elementTag="ia-bookreader-shell"
        elementClassName="IABookreaderShell"
        .styleInputData=${this.styleInputData}
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <ia-bookreader-shell
            baseHost="archive.org"
            .item=${se}
            .downloadableTypes=${this.downloads?re:[]}
            ?signedIn=${this.signedIn}
          >
            <div slot="header" class="demo-header">Internet Archive</div>
            <div slot="main">
              <div id="BookReader" class="demo-pages">
                A stand-in for BookReader
              </div>
            </div>
          </ia-bookreader-shell>
        </div>

        <div slot="settings">
          <p>
            <button @click=${this.loadBookReader}>Load the reader</button>
            <button @click=${this.toggleFullscreen}>Toggle fullscreen</button>
          </p>
          <label>
            <input
              type="checkbox"
              .checked=${this.downloads}
              @change=${e=>{this.downloads=e.target.checked}}
            />
            Downloads available
          </label>
          <label>
            <input
              type="checkbox"
              .checked=${this.signedIn}
              @change=${e=>{this.signedIn=e.target.checked}}
            />
            Signed in
          </label>
        </div>

        <div slot="usage-notes">
          <p>
            Slot BookReader into <code>slot="main"</code>. When BookReader
            starts it dispatches <code>BookReader:PostInit</code> and the shell
            picks the instance up, or set it yourself with
            <code>.bookreader</code>. Menus show once the reader has loaded.
          </p>
          <p>
            The shell doesn't import BookReader and doesn't read page globals.
            Lending status, downloadable types and analytics come in as
            properties.
          </p>
        </div>
      </story-template>
    `}static get styles(){return v`
      .demo-header {
        padding: 0.5em 1em;
        background: #222;
        color: #fff;
      }

      .demo-pages {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100%;
        color: #fff;
        background: #444;
      }

      label {
        display: block;
      }
    `}};x([P()],w.prototype,"downloads",2);x([P()],w.prototype,"signedIn",2);w=x([k("ia-bookreader-shell-story")],w);export{w as IABookreaderShellStory};
