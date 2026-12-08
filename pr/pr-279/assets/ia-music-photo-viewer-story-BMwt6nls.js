import{a as g,n,i as m,b as c,c as b,e as B,m as f,s as A,r as R}from"./index-uPLjRElR.js";import{l as v}from"./localized-decorator-4PPHIvBR.js";import"./story-template-C-HEiuJT.js";import{d as C}from"./download-url-CwtO5fl3.js";import{a as T,c as M}from"./close-circle-B7W6DWph.js";import"./syntax-highlighter-CzbmUS-4.js";import"./theme-styles-DdaCJbuY.js";function O(){return{el:"#BookReader",showToolbar:!1,onePage:{autofit:"height"},enableFSLogoShortcut:!0,enableBookmarks:!1,enablePageResume:!1,enableTtsPlugin:!1,enableUrlPlugin:!1,defaults:"mode/1up",enableSearch:!0,searchInsideUrl:"/fulltext/inside.php",initialSearchTerm:null,imagesBaseURL:"/bookreader/BookReader/images/",defaultStartLeaf:0,titleLeaf:0,controls:{twoPage:{visible:!1},viewmode:{visible:!1},bookLeft:{visible:!1},bookRight:{visible:!1}},bookType:"linerNotes"}}function S(e,t){if(!t)throw new Error("loadBookReader needs the BookReader class. Pass its constructor in.");const o=e.brOptions,r={...O(),...o},i=new t(r),a=t.prototype.getPageURI;i.getPageURI=(x,P=1,k=0)=>{const y=Math.pow(2,Math.floor(Math.log2(Math.max(1,P)))),p=a.call(i,x,y,k);if(!p)return p;const $=p.indexOf("?")>-1?"&":"?";return`${p}${$}scale=${y}&rotate=${k}`};const d=e?.data?.isRestricted;return window.dispatchEvent(new CustomEvent("contextmenu",{detail:{isRestricted:d}})),i}var _=Object.defineProperty,H=Object.getOwnPropertyDescriptor,w=(e,t,o,r)=>{for(var i=r>1?void 0:r?H(t,o):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(i=(r?d(t,o,i):d(i))||i);return r&&i&&_(t,o,i),i};let h=class extends m{constructor(){super(...arguments),this.iaIdentifier="",this.gradType=""}updated(e){e.has("iaIdentifier")&&this.setGradType()}hashStrToInt(e){return e.split("").reduce((t,o)=>t+o.charCodeAt(0),0)}setGradType(){let e=0;this.iaIdentifier?(e=this.hashStrToInt(this.iaIdentifier)%6,this.gradType=`grad${e}`):this.gradType="grad0",this.dispatchEvent(new CustomEvent("iaMusicNoImageAvailable",{detail:{gradient:e,gradType:this.gradType,identifier:this.iaIdentifier},bubbles:!0,composed:!0}))}render(){return c`
      <div class="no-image">
        <div class="audio-icon ${this.gradType}">${T}</div>
      </div>
    `}};h.styles=g`
    .audio-icon {
      margin: auto;
      display: block;
      height: var(--imageHeight, 100%);
      width: var(--imageWidth, 100%);
      opacity: 0.8;
      color: var(--iconFillColor, #000);
      font-size: 0;
    }

    .audio-icon svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    :host {
      height: 100%;
      width: 100%;
    }

    .audio-icon {
      border: 1px solid #fff8;
    }

    .audio-icon.grad0 {
      background: linear-gradient(
        hsl(300, 80%, 55%),
        hsl(330, 80%, 33%) 35%,
        hsl(330, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad1 {
      background: linear-gradient(
        hsl(200, 80%, 55%),
        hsl(230, 80%, 33%) 35%,
        hsl(230, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad2 {
      background: linear-gradient(
        hsl(160, 80%, 55%),
        hsl(190, 80%, 33%) 35%,
        hsl(190, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad3 {
      background: linear-gradient(
        hsl(250, 80%, 55%),
        hsl(280, 80%, 33%) 35%,
        hsl(280, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad4 {
      background: linear-gradient(
        hsl(280, 80%, 55%),
        hsl(310, 80%, 33%) 35%,
        hsl(310, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    .audio-icon.grad5 {
      background: linear-gradient(
        hsl(340, 80%, 55%),
        hsl(0, 80%, 33%) 35%,
        hsl(0, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }
  `;w([n({type:String,reflect:!0,attribute:!0})],h.prototype,"iaIdentifier",2);w([n({type:String,reflect:!0})],h.prototype,"gradType",2);h=w([b("ia-music-image-placeholder"),v()],h);const E=c`
  <svg
    id="more-inside-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
  >
    <path
      d="m96.8125698 30.0518396-12.4391845 11.1531924c-6.4532715-6.3905169-12.9677985-11.5730208-19.5435809-15.5475116s-12.5677954-6.5813314-17.976039-7.8205218c-5.4082436-1.2391903-10.6069142-1.851437-15.5960116-1.8369986-4.9890974.0149552-9.3415934.6580779-13.0574879 1.9296264-3.7158945 1.2715486-6.9635733 2.5779337-9.74303641 3.9191553-2.77946307 1.3412217-4.90933068 2.5788117-6.38960283 3.7127699l-2.06762666 1.7089107c7.29513996.9354669 14.2472986 2.8747038 20.856476 5.8177108 6.6091773 2.9430069 12.0620941 6.1781707 16.3587501 9.7054913 4.2966561 3.5273205 8.0790367 6.9908189 11.3471418 10.3904951 3.2681052 3.3996761 5.6276868 6.2214567 7.0787448 8.4653416l2.1765871 3.3658274-13.0786842 11.7265792 55.2609844 8.2580923z"
      fill-rule="evenodd"
      class="fill-color"
    />
  </svg>
`;var N=Object.defineProperty,D=Object.getOwnPropertyDescriptor,l=(e,t,o,r)=>{for(var i=r>1?void 0:r?D(t,o):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(i=(r?d(t,o,i):d(i))||i);return r&&i&&N(t,o,i),i};let s=class extends m{constructor(){super(...arguments),this.showAllPhotos=!1,this.baseHost="archive.org",this.signedIn=!1,this.itemIdentifier="",this.fullscreenActive=!1,this.reInitBrAtFullscreen=!1,this.noImageAvailable=!1,this.backgroundTheme="dark",this.bindBrEvents=()=>{window.addEventListener("BookReader:PostInit",this.handleBrPostInit),window.addEventListener("BookReader:fullscreenToggled",()=>{this.fullscreenActive=this.bookreader?.isFullscreen()||!1;const e=this.fullscreenActive?"fullscreenOpened":"fullscreenClosed";this.dispatchEvent(new Event(e))})}}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("BookReader:PostInit",this.handleBrPostInit)}firstUpdated(){this.bindBrEvents()}updated(e){e.has("linerNotesManifest")&&this.linerNotesManifest&&this.loadFreshBookReaderFromManifest(),e.has("showAllPhotos")&&this.showAllPhotos&&(this.bookreader?setTimeout(()=>this.bookreader?.resize(),500):this.initBr(500))}render(){if(this.noImageAvailable)return c`
        <div class="no-images">
          <ia-music-image-placeholder .iaIdentifier=${this.itemIdentifier}
            >${f("no image available")}</ia-music-image-placeholder
          >
        </div>
      `;const e=this.backgroundTheme==="light"?"light":"",t=this.showAllPhotos?"show-back":"",o=this.fullscreenActive?"fullscreenActive":"";return c`
      <div
        class=${`flip-card ${t} ${o} ${e}`}
      >
        <div class="flip-card-inner">
          <div class="flip-card-front">${this.photoAlbumCover}</div>
          <div class="flip-card-back">${this.linerNotesView}</div>
        </div>
      </div>
    `}togglePhotoViewer(){this.showAllPhotos=!this.showAllPhotos,this.showAllPhotos||(this.fullscreenActive=!1,this.dispatchEvent(new Event("fullscreenClosed")))}get imageBaseUrl(){return C(this.itemIdentifier,"",`https://${this.baseHost}`)}get primaryImage(){if(this.linerNotesManifest)return this.linerNotesManifest.brOptions.data?.flat()[0]?.uri||void 0}get linerNotesView(){return c`
      <div class=${"photo-viewer-container"}>
        <button
          id="close-photo-viewer"
          @click=${()=>{this.bookreader?.exitFullScreen(),this.togglePhotoViewer()}}
        >
          <span class="sr-only">${f("Click to close Photo Viewer.")}</span>
          ${M}
        </button>
        <ia-bookreader
          .item=${this.linerNotesManifest}
          .baseHost=${this.baseHost}
          .signedIn=${this.signedIn}
          ><div slot="main"><slot name="main"></slot></div
        ></ia-bookreader>
      </div>
    `}get photoAlbumCover(){const e=this.itemMD?.title??this.itemIdentifier,t=this.primaryImage?this.primaryImage:`//${this.baseHost}/services/img/${this.itemIdentifier}`;return c`
      <div class="cover-art">
        <button
          class="click-for-photos"
          @click=${async()=>{this.togglePhotoViewer()}}
        >
          <img
            src=${t}
            alt=${f(A`primary image for ${e}`)}
            @load=${o=>{const r=o.target,{width:i,height:a}=r.getBoundingClientRect();this.dispatchEvent(new CustomEvent("coverImageLoaded",{detail:{width:i,height:a,target:r}}))}}
          />
          <span class="sr-only">See all photos for ${e}</span>
          <div id="see-more-cta">
            <p><span>${f("See more")}</span> <span>${E}</span></p>
          </div>
        </button>
      </div>
    `}handleBrPostInit(e){this.bookreader=e?.detail.props,setTimeout(()=>{this.bookreader?.jumpToIndex(0),this.bookreader?.resize()},1e3)}prepareLightDomHook(){const e=this.lightDomHook?.querySelector("div.bookreader-slot");e&&this.lightDomHook?.removeChild(e)}async loadFreshBookReaderFromManifest(){await this.mountBookReaderLightDomHook(),await this.initBr()}async initBr(e=0){await new Promise(t=>{setTimeout(t,e)}),this.bookreader=this.linerNotesManifest&&S(this.linerNotesManifest,this.bookReaderConstructor),this.bookreader?.init()}async mountBookReaderLightDomHook(){await new Promise(e=>{const t=this.lightDomHook?.querySelector("div.bookreader-slot");t&&this.lightDomHook?.removeChild(t);const o=document.createElement("div");o.setAttribute("slot","main"),o.classList.add("bookreader-slot");const r=document.createElement("div");r.classList.add("liner-notes"),o.append(r),this.lightDomHook?.append(o),r.setAttribute("id","BookReader"),r.classList.add("BookReader"),e(!0)})}};s.styles=g`
    :host {
      display: block;
    }

    :host[fullscreenactive],
    .flip-card.fullscreenActive {
      position: absolute;
      inset: 0;
      height: var(--linerNotesFullscreenHeight, 100vh);
    }

    div.no-images {
      display: flex;
      height: inherit;
    }
    div.no-images * {
      --iconFillColor: white;
      --iconHeight: 250px;
      --iconWidth: 250px;
      margin: auto;
    }

    ia-icon-texts {
      height: 50px;
      width: 50px;
      --iconFillColor: white;
      display: block;
    }

    button {
      cursor: pointer;
      border: 1px solid transparent;
      background-color: transparent;
    }

    .cover-art,
    button.click-for-photos {
      height: inherit;
      position: relative;
      padding: 0;
    }

    button.click-for-photos {
      display: flex;
      margin: auto;
      min-height: 30%;
      min-width: 25%;
    }

    button.click-for-photos img {
      display: block;
      overflow: hidden;
      object-fit: contain;
      object-position: top;
      max-width: 100%;
      margin-top: 18px;
      max-height: calc(var(--linerNotesInTheaterHeight, 100%) - 30px);
    }

    button.click-for-photos ia-icon-texts,
    button#close-photo-viewer {
      position: absolute;
      top: 0;
      right: 0;
    }

    button span.sr-only {
      position: absolute;
      height: 1px;
      width: 1px;
      top: 0;
      left: 0;
      visibility: hidden;
    }

    button#close-photo-viewer {
      border: none;
      z-index: 2;
      padding: 0;
    }

    button#close-photo-viewer svg {
      display: block;
      padding: 10px;
      height: 20px;
      width: 20px;
      color: var(--iconFillColor, #fff);
    }

    .flip-card {
      width: 100%;
      height: 100%;
      perspective: 1000px;
    }

    .flip-card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      text-align: center;
      transition: transform 0.6s;
      transform-style: preserve-3d;
    }

    .flip-card.show-back .flip-card-inner {
      transform: rotateY(180deg);
    }

    .flip-card.show-back .flip-card-front .cover-art {
      transition: height 0.5s;
      height: 100%;
      visibility: hidden;
    }

    .flip-card-front,
    .flip-card-back {
      position: absolute;
      width: 100%;
      height: 100%;
      background-color: transparent;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
    }

    .flip-card-back {
      transform: rotateY(180deg);
    }

    .photo-viewer-container {
      height: inherit;
    }

    ia-bookreader {
      display: block;
      background-color: transparent;
    }

    /* see more cta */
    .flip-card #see-more-cta {
      font-family: 'Helvetica Neue Bold', Helvetica, Arial, sans-serif;
      font-weight: bold;
      font-size: 14px;
      align-self: end;
      margin: 0;
      position: absolute;
      top: 0;
      right: 0;
    }
    .flip-card #see-more-cta p {
      display: inline-block;
      margin: 0;
      width: 90px;
    }
    .flip-card #see-more-cta svg {
      position: absolute;
      width: 16px;
      margin-left: 0px;
      top: 0;
      right: 0;
      margin-top: -2px;
    }

    .flip-card #see-more-cta {
      color: white;
    }
    .flip-card #see-more-cta .fill-color {
      fill: white;
    }

    .flip-card.light #see-more-cta {
      color: #222;
    }
    .flip-card.light #see-more-cta .fill-color {
      fill: #222;
    }
  `;l([n({type:Boolean,reflect:!0})],s.prototype,"showAllPhotos",2);l([n({type:String,attribute:!0,reflect:!0})],s.prototype,"baseHost",2);l([n({type:Boolean,reflect:!0})],s.prototype,"signedIn",2);l([n({type:String,reflect:!0,attribute:!0})],s.prototype,"itemIdentifier",2);l([n({type:Object})],s.prototype,"itemMD",2);l([n({type:Object})],s.prototype,"linerNotesManifest",2);l([n({type:Object})],s.prototype,"bookreader",2);l([n({attribute:!1})],s.prototype,"bookReaderConstructor",2);l([n({type:Boolean,reflect:!0})],s.prototype,"fullscreenActive",2);l([n({type:Boolean})],s.prototype,"reInitBrAtFullscreen",2);l([n({type:Boolean,reflect:!0})],s.prototype,"noImageAvailable",2);l([n({attribute:!0,type:String,reflect:!0})],s.prototype,"backgroundTheme",2);l([n({type:Object})],s.prototype,"lightDomHook",2);l([B("button.click-for-photos img")],s.prototype,"coverImage",2);s=l([b("ia-music-photo-viewer"),v()],s);var L=Object.defineProperty,F=Object.getOwnPropertyDescriptor,I=(e,t,o,r)=>{for(var i=r>1?void 0:r?F(t,o):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(i=(r?d(t,o,i):d(i))||i);return r&&i&&L(t,o,i),i};let u=class extends m{constructor(){super(...arguments),this.identifier="my-album-identifier"}render(){return c`
      <story-template
        elementTag="ia-music-photo-viewer"
        elementClassName="IAMusicPhotoViewer"
        importPath="ia-music-player/ia-music-photo-viewer"
        .customExampleUsage=${this.exampleUsage}
      >
        <div slot="demo">
          <p>
            No cover image. The placeholder's gradient is picked from the item
            identifier.
          </p>
          <div class="demo-box">
            <ia-music-photo-viewer
              noimageavailable
              .itemIdentifier=${this.identifier}
            ></ia-music-photo-viewer>
          </div>
        </div>

        <form slot="settings">
          <table>
            <tr>
              <td><label for="settings__identifier">Item identifier</label></td>
              <td>
                <input
                  type="text"
                  id="settings__identifier"
                  .value=${this.identifier}
                  @input=${e=>{this.identifier=e.target.value}}
                />
              </td>
            </tr>
          </table>
        </form>

        <div slot="usage-notes">
          <p>
            Shows an album's cover image, and opens the liner notes in
            BookReader when it has them. Pass the BookReader manifest in
            <code>linerNotesManifest</code> (see
            <code>generateBookReaderManifest</code> in
            <code>ia-music-player/bookreader-utils</code>). Also pass the
            BookReader class in <code>bookReaderConstructor</code>. The element
            doesn't look it up on <code>window</code>, and it throws if it's
            missing.
          </p>
        </div>
      </story-template>
    `}get exampleUsage(){return`<ia-music-photo-viewer
  .itemIdentifier=\${this.identifier}
  .linerNotesManifest=\${this.manifest}
  .bookReaderConstructor=\${BookReader}
></ia-music-photo-viewer>`}static get styles(){return g`
      .demo-box {
        width: 300px;
        height: 300px;
      }
    `}};I([R()],u.prototype,"identifier",2);u=I([b("ia-music-photo-viewer-story"),v()],u);export{u as IAMusicPhotoViewerStory};
