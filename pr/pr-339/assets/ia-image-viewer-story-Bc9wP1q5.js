import{i as y,b as m,A as p,a as b,r as l,c as I}from"./index-D4JLktxq.js";import{d as g}from"./download-url-CwtO5fl3.js";import{L as u}from"./ia-image-viewer-ltyaja0W.js";import"./story-template-CryTeIf4.js";import"./keyed-CworIKog.js";import"./localized-decorator-oVSewf8h.js";import"./thumbnails-DqT25zDa.js";import"./style-map-C_X5NL0X.js";import"./when-CI7b_ccM.js";import"./if-defined-CqnYGJTV.js";import"./syntax-highlighter-BIB5i538.js";import"./query-all-BoN5JNaG.js";const f={slides:{identifier:"apple-macintosh-classic-iisi-product-slides",label:"168 product slides"},cards:{identifier:"mat-comm-pubbl_044_048_stmp_1930_M",label:"5 trade cards"}},w=2e3;function _(e,t){return`https://iiif.archive.org/image/iiif/3/${encodeURIComponent(`${e}/${t}`)}/full/!${w},${w}/0/default.jpg`}async function $(e){const t=await fetch(`https://archive.org/metadata/${e}/files`);if(!t.ok)throw new Error(`${t.status}`);const{result:a}=await t.json(),r=new Map(a.filter(i=>i.format==="JPEG Thumb"&&i.original).map(i=>[i.original,i.name]));return a.filter(i=>i.source==="original"&&(i.format==="PNG"||i.format==="JPEG")).map(({name:i,size:h})=>{const n=r.get(i);return{name:i,url:g(e,i),thumbnail:n&&g(e,n),fileSize:Number(h)||void 0,screenSizeUrl:_(e,i)}})}function v(e=window.location.search){const t=new URLSearchParams(e),a=t.get("gallery"),r=t.get("item")??"";return{gallery:a==="grid"||a==="filmstrip"?a:"",item:r==="slides"||r==="cards"?r:""}}var E=Object.defineProperty,S=Object.getOwnPropertyDescriptor,s=(e,t,a,r)=>{for(var i=r>1?void 0:r?S(t,a):t,h=e.length-1,n;h>=0;h--)(n=e[h])&&(i=(r?n(t,a,i):n(i))||i);return r&&i&&E(t,a,i),i};function c(e,t){const a=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`}const d=[{name:"one.svg",title:"First image",url:c("1","#1b263b")},{name:"two.svg",title:"Second image",url:c("2","#2c3e50")},{name:"three.svg",title:"Third image",url:c("3","#14301a")},{name:"four.svg",title:"Fourth image",url:c("4","#4a1f29")}],z={name:"missing.jpg",title:"Missing image",url:"https://example.invalid/missing.jpg"},x=[{name:"392663.jpg",title:"Large: 1.7 MB scan (Met Museum)",fileSize:17e5,url:g("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg"),thumbnail:g("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","__ia_thumb.jpg")},{name:"447373.jpg",title:"Small: 125 KB scan (Met Museum)",fileSize:125e3,url:g("mma_tile_447373","447373.jpg"),thumbnail:g("mma_tile_447373","__ia_thumb.jpg")}],B={"392663.jpg":"Large image: 1.7 MB (2104 × 2784). On a slow connection the thumbnail shows first and the full image draws in over it.","447373.jpg":"Small image: 125 KB (975 × 635)."};let o=class extends y{constructor(){super(...arguments),this.includeBroken=!1,this.singleImage=!1,this.realImages=!1,this.lastEvent="",this.largeImageBytes=u,this.gallery=v().gallery,this.item=v().item,this.itemImages=[],this.itemError="",this.showingName=""}connectedCallback(){super.connectedCallback(),this.item&&this.loadItem(this.item)}async loadItem(e){this.itemError="";try{const t=await $(f[e].identifier);this.item===e&&(this.itemImages=t)}catch{this.itemError="Could not load the item from archive.org."}}onItemChange(e){this.item=e.target.value,this.itemImages=[],this.showingName="",this.item&&this.loadItem(this.item)}get images(){const e=o.IMAGE_SETS;return this.item?this.itemImages:this.realImages?e.real:this.singleImage?e.single:this.includeBroken?e.withBroken:e.default}get styleInputData(){return{settings:[{label:"Text color",cssVariable:"--image-viewer-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Glow color",cssVariable:"--image-viewer-glow-color",defaultValue:"#ffffff",inputType:"color"},{label:"Slide duration",cssVariable:"--image-viewer-slide-duration",defaultValue:500,inputType:"range",min:0,max:1500,step:50,unit:"ms"}]}}onImageChanged(e){this.showingName=e.detail.image.name,this.lastEvent=`imageChanged → ${e.detail.image.name} (index ${e.detail.index})`}get sizeNote(){const e=this.images,t=e.some(a=>a.name===this.showingName)?this.showingName:e[0]?.name;return t?B[t]:void 0}onImageLoadFailed(e){this.lastEvent=`imageLoadFailed → ${e.detail.image.name}`}toggle(e){this[e]=!this[e],this.showingName=""}toggleRow(e,t){return m`
      <tr>
        <td>${e}</td>
        <td>
          <input
            type="checkbox"
            .checked=${this[t]}
            @change=${()=>this.toggle(t)}
          />
        </td>
      </tr>
    `}get galleryChoiceTemplate(){return m`<div class="image-choice">
      <label>
        Thumbnails
        <select
          id="gallery-mode"
          @change=${e=>{const{value:t}=e.target;this.gallery=t}}
        >
          <option value="" ?selected=${!this.gallery}>Off</option>
          <option value="grid" ?selected=${this.gallery==="grid"}>
            Grid
          </option>
          <option value="filmstrip" ?selected=${this.gallery==="filmstrip"}>
            Filmstrip
          </option>
        </select>
      </label>
      <label>
        Real item
        <select id="demo-item" @change=${this.onItemChange}>
          <option value="" ?selected=${!this.item}>None (placeholders)</option>
          ${Object.entries(f).map(([e,{label:t}])=>m`<option value=${e} ?selected=${this.item===e}>
                ${t}
              </option>`)}
        </select>
      </label>
      ${this.itemError?m`<p>${this.itemError}</p>`:p}
    </div>`}onLargeImageBytesChange(e){const{value:t}=e.target;this.largeImageBytes=t?Number(t):u}render(){return m`
      <story-template
        elementTag="ia-image-viewer"
        elementClassName="IAImageViewer"
        .styleInputData=${this.styleInputData}
      >
        <div slot="demo">
          <div class="image-choice">
            <label>
              <input
                type="checkbox"
                .checked=${this.realImages}
                @change=${()=>this.toggle("realImages")}
              />
              Large and small images (from archive.org)
            </label>
            <p class="hint">
              To watch the large one draw in while it downloads, first disable
              the cache in DevTools and throttle the network to 3G.
            </p>
          </div>
          ${this.galleryChoiceTemplate}
          <div
            class=${this.gallery||this.item?"stage stage-tall":"stage"}
          >
            <ia-image-viewer
              gallery=${this.gallery||p}
              .images=${this.images}
              .largeImageBytes=${this.largeImageBytes}
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          ${this.sizeNote?m`<p class="size-note">${this.sizeNote}</p>`:p}
          <p class="event-log">${this.lastEvent||"No events yet."}</p>
        </div>

        <div slot="settings">
          <table>
            ${this.toggleRow("Include a broken image","includeBroken")}
            ${this.toggleRow("Single image (no controls)","singleImage")}
            <tr>
              <td><label for="large-image-bytes">Large image bytes</label></td>
              <td>
                <input
                  id="large-image-bytes"
                  type="number"
                  min="0"
                  step="100000"
                  placeholder=${u}
                  @change=${this.onLargeImageBytesChange}
                />
              </td>
            </tr>
          </table>
          <p class="hint">
            Set it to 1000000 with the archive.org images on to see the large
            image note on the 1.7 MB scan.
          </p>
          <p class="hint">
            Arrow keys navigate, and so does a horizontal trackpad swipe. Narrow
            the demo below 890px to move the buttons under the image. Turn on
            Reduce Motion in your OS to see navigation land without animating.
          </p>
        </div>

        <div slot="usage-notes">
          <p>
            The viewer takes a plain list of
            <code>{ name, url, title?, thumbnail?, fileSize? }</code> and knows
            nothing about where the images came from. It reports the image it
            lands on through <code>imageChanged</code>, so a host can mirror
            that into its own URL or analytics.
          </p>
          <p>
            Clicking an image opens it in a new tab.
            <code>imageActivated</code> is cancelable, so a host that wants a
            lightbox instead can call <code>preventDefault()</code> on it.
          </p>
          <p>
            A file bigger than <code>largeImageBytes</code> (10 MB unless you
            set it) is only downloaded while it's on screen, with a note saying
            it may take a while. The neighbors' thumbnails are always preloaded.
          </p>
          <p>
            A large image can also carry a <code>screenSizeUrl</code>, a copy
            sized for the screen. The viewer shows that and leaves the file at
            <code>url</code> for the link to open. It falls back to
            <code>url</code> if the copy fails or takes longer than
            <code>screenSizeTimeoutMs</code>, preloads
            <code>screenSizePreloadCount</code> copies on each side one at a
            time, and fires <code>screenSizeRequestEnded</code> for each
            request.
          </p>
          <p>
            Set <code>gallery="grid"</code> for a button that swaps the image
            for thumbnails of the whole set, or
            <code>gallery="filmstrip"</code> for a row of them under it. Both
            only use each image's <code>thumbnail</code>. Size them with
            <code>--image-viewer-tile-size</code>,
            <code>--image-viewer-strip-tile-size</code> and
            <code>--image-viewer-tile-gap</code>.
          </p>
          <p>
            Size it with ordinary CSS —
            <code>ia-image-viewer { height: 400px }</code>. It fills the box it
            is given, so there is no height custom property to set.
          </p>
        </div>
      </story-template>
    `}static get styles(){return b`
      /* The viewer fills whatever box it's given, so the demo gives it one. */
      .stage {
        background: #222;
        height: 400px;
      }

      /* Room for a few rows of thumbnails, on black as on archive.org. */
      .stage-tall {
        background: #000;
        height: min(600px, 75vh);
      }

      .image-choice select {
        margin-inline: 0.4rem 1.2rem;
      }

      /* 14px, the same as the settings table and the viewer's counter. */
      .image-choice {
        margin: 0 0 0.8rem;
        font-size: 0.875rem;
      }

      .image-choice .hint {
        margin: 0.4rem 0 0;
        font-size: inherit;
      }

      .size-note {
        margin: 0.8rem 0 0;
        font-size: 0.875rem;
      }

      .event-log {
        margin: 0.8rem 0 0;
        font-family: monospace;
        font-size: 1.2rem;
      }

      .hint {
        font-size: 1.2rem;
      }

      td {
        padding-right: 1rem;
      }
    `}};o.IMAGE_SETS={default:d,withBroken:[d[0],z,...d.slice(1)],single:[d[0]],real:x};s([l()],o.prototype,"includeBroken",2);s([l()],o.prototype,"singleImage",2);s([l()],o.prototype,"realImages",2);s([l()],o.prototype,"lastEvent",2);s([l()],o.prototype,"largeImageBytes",2);s([l()],o.prototype,"gallery",2);s([l()],o.prototype,"item",2);s([l()],o.prototype,"itemImages",2);s([l()],o.prototype,"itemError",2);s([l()],o.prototype,"showingName",2);o=s([I("ia-image-viewer-story")],o);export{o as IAImageViewerStory};
