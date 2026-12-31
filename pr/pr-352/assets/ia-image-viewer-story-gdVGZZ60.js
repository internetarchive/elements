import{i as I,b as m,A as _,a as b,r as a,c as y}from"./index-zZ3vKB9B.js";import{d as r}from"./download-url-CwtO5fl3.js";import{D as g,L as u}from"./ia-image-viewer-BdNhdBGj.js";import"./story-template-D0C7Y3qg.js";import"./keyed-Q6C4HZQe.js";import"./localized-decorator-D7PKac5N.js";import"./when-CI7b_ccM.js";import"./if-defined-xve5ZHFU.js";import"./syntax-highlighter-DL-6IUW-.js";import"./query-all-BGWguUXF.js";var z=Object.defineProperty,$=Object.getOwnPropertyDescriptor,i=(e,t,s,l)=>{for(var n=l>1?void 0:l?$(t,s):t,c=e.length-1,p;c>=0;c--)(p=e[c])&&(n=(l?p(t,s,n):p(n))||n);return l&&n&&z(t,s,n),n};function d(e,t){const s=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`}const h=[{name:"one.svg",title:"First image",url:d("1","#1b263b")},{name:"two.svg",title:"Second image",url:d("2","#2c3e50")},{name:"three.svg",title:"Third image",url:d("3","#14301a")},{name:"four.svg",title:"Fourth image",url:d("4","#4a1f29")}],x={name:"missing.jpg",title:"Missing image",url:"https://example.invalid/missing.jpg"},S=[{name:"392663.jpg",title:"Large: 1.7 MB scan (Met Museum)",fileSize:17e5,iiifInfoUrl:`${v("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg")}/info.json`,url:r("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg"),thumbnail:r("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","__ia_thumb.jpg")},{name:"447373.jpg",title:"Small: 125 KB scan (Met Museum)",fileSize:125e3,iiifInfoUrl:`${v("mma_tile_447373","447373.jpg")}/info.json`,url:r("mma_tile_447373","447373.jpg"),thumbnail:r("mma_tile_447373","__ia_thumb.jpg")}];function v(e,t){return`https://iiif.archive.org/image/iiif/3/${encodeURIComponent(`${e}/${t}`)}`}const f="apple-macintosh-classic-iisi-product-slides";function w(e,t,s){return{name:e,title:t,fileSize:s,url:r(f,e),thumbnail:r(f,e.replace(/\.png$/,"_thumb.jpg")),screenSizeUrl:`${v(f,e)}/full/!1600,1600/0/default.jpg`}}const L=[w("Macintosh_12in_Monochrome_Display_front_angle-1.png","Slide: 78 MB PNG (front)",77735598),w("Macintosh_12in_Monochrome_Display_left_side-1.png","Slide: 78 MB PNG (left side)",78289869)],M={"392663.jpg":"Large image: 1.7 MB (2104 × 2784). On a slow connection the thumbnail shows first and the full image draws in over it.","447373.jpg":"Small image: 125 KB (975 × 635)."};let o=class extends I{constructor(){super(...arguments),this.includeBroken=!1,this.singleImage=!1,this.realImages=!1,this.slideImages=!1,this.deepZoom=!1,this.zoomScope="all",this.zoomStart="zoom",this.tilesAfterZoom=g.tilesAfterZoom,this.imageLoaderLimit=g.imageLoaderLimit,this.maxImageCacheCount=g.maxImageCacheCount,this.maxZoomPixelRatio=g.maxZoomPixelRatio,this.lastEvent="",this.largeImageBytes=u,this.showingName=""}get images(){const e=o.IMAGE_SETS;return this.slideImages?e.slides:this.realImages?e.real:this.singleImage?e.single:this.includeBroken?e.withBroken:e.default}get styleInputData(){return{settings:[{label:"Text color",cssVariable:"--image-viewer-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Glow color",cssVariable:"--image-viewer-glow-color",defaultValue:"#ffffff",inputType:"color"},{label:"Slide duration",cssVariable:"--image-viewer-slide-duration",defaultValue:500,inputType:"range",min:0,max:1500,step:50,unit:"ms"}]}}onImageChanged(e){this.showingName=e.detail.image.name,this.lastEvent=`imageChanged → ${e.detail.image.name} (index ${e.detail.index})`}get sizeNote(){const e=this.images,t=e.some(s=>s.name===this.showingName)?this.showingName:e[0]?.name;return t?M[t]:void 0}onImageLoadFailed(e){this.lastEvent=`imageLoadFailed → ${e.detail.image.name}`}toggle(e){this[e]=!this[e],this.showingName=""}toggleRow(e,t){return m`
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
    `}numberRow(e,t,s){return m`<tr>
      <td>${e}</td>
      <td>
        <input
          type="number"
          min=${s}
          step=${s}
          .value=${String(this[t])}
          @change=${l=>{const n=Number(l.target.value);this[t]=n>0?n:g[t]}}
        />
      </td>
    </tr>`}onLargeImageBytesChange(e){const{value:t}=e.target;this.largeImageBytes=t?Number(t):u}get settingsTemplate(){return m`
      <div slot="settings">
        <table>
          ${this.toggleRow("Include a broken image","includeBroken")}
          ${this.toggleRow("Single image (no controls)","singleImage")}
          <tr>
            <td><label for="zoom-scope">Zoom scope</label></td>
            <td>
              <select
                id="zoom-scope"
                @change=${e=>{this.zoomScope=e.target.value}}
              >
                <option value="all">All images</option>
                <option value="large">Large images only</option>
              </select>
            </td>
          </tr>
          <tr>
            <td><label for="zoom-start">Zoom starts</label></td>
            <td>
              <select
                id="zoom-start"
                @change=${e=>{this.zoomStart=e.target.value}}
              >
                <option value="zoom">On the first press of zoom</option>
                <option value="open">When the image has loaded</option>
              </select>
            </td>
          </tr>
          ${this.numberRow("Tiles after zoom (x fit)","tilesAfterZoom",.25)}
          ${this.numberRow("Parallel tile requests","imageLoaderLimit",1)}
          ${this.numberRow("Tile cache size","maxImageCacheCount",10)}
          ${this.numberRow("Max zoom (pixel ratio)","maxZoomPixelRatio",.5)}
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
    `}render(){return m`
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
          <div class="image-choice">
            <label>
              <input
                type="checkbox"
                .checked=${this.slideImages}
                @change=${()=>this.toggle("slideImages")}
              />
              Large slides: 78 MB PNGs, IIIF (slow server)
            </label>
            <label>
              <input
                type="checkbox"
                .checked=${this.deepZoom}
                @change=${()=>this.toggle("deepZoom")}
              />
              Zoom engine: OpenSeadragon (unchecked is the viewer's own)
            </label>
          </div>
          <div class="stage">
            <ia-image-viewer
              .zoomEngine=${this.deepZoom?"openseadragon":"default"}
              .zoomScope=${this.zoomScope}
              .zoomStart=${this.zoomStart}
              .deepZoomTilesAfterZoom=${this.tilesAfterZoom}
              .deepZoomImageLoaderLimit=${this.imageLoaderLimit}
              .deepZoomMaxImageCacheCount=${this.maxImageCacheCount}
              .deepZoomMaxZoomPixelRatio=${this.maxZoomPixelRatio}
              .images=${this.images}
              .largeImageBytes=${this.largeImageBytes}
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          ${this.sizeNote?m`<p class="size-note">${this.sizeNote}</p>`:_}
          <p class="event-log">${this.lastEvent||"No events yet."}</p>
        </div>

        ${this.settingsTemplate}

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
            With <code>zoom-engine="openseadragon"</code>, an image with an IIIF
            address (<code>iiifInfoUrl</code>, or a
            <code>screenSizeUrl</code> that is an IIIF image URL) gets a zoom
            button. Pressing it loads OpenSeadragon, the only time it is
            downloaded, and zooms into it. The slide stays up until the zoom
            leaves fit, and the zoomed picture matches it exactly. Tiles are
            asked for only once the zoom is past what the screen-size copy shows
            sharply. The viewer carries on as before if deep zoom can't open.
            <code>zoom-start="open"</code> starts it once the image has loaded,
            so pinch, ctrl/cmd + wheel, double click or tap and the button all
            work at once. <code>zoom-scope="large"</code> limits that to images
            over <code>largeImageBytes</code>.
            <code>deep-zoom-image-loader-limit</code>,
            <code>deep-zoom-max-image-cache-count</code>,
            <code>deep-zoom-max-zoom-pixel-ratio</code>,
            <code>deep-zoom-tiles-after-zoom</code> and
            <code>deep-zoom-timeout-ms</code> tune it.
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
    `}};o.IMAGE_SETS={default:h,withBroken:[h[0],x,...h.slice(1)],single:[h[0]],real:S,slides:L};i([a()],o.prototype,"includeBroken",2);i([a()],o.prototype,"singleImage",2);i([a()],o.prototype,"realImages",2);i([a()],o.prototype,"slideImages",2);i([a()],o.prototype,"deepZoom",2);i([a()],o.prototype,"zoomScope",2);i([a()],o.prototype,"zoomStart",2);i([a()],o.prototype,"tilesAfterZoom",2);i([a()],o.prototype,"imageLoaderLimit",2);i([a()],o.prototype,"maxImageCacheCount",2);i([a()],o.prototype,"maxZoomPixelRatio",2);i([a()],o.prototype,"lastEvent",2);i([a()],o.prototype,"largeImageBytes",2);i([a()],o.prototype,"showingName",2);o=i([y("ia-image-viewer-story")],o);export{o as IAImageViewerStory};
