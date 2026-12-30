import{i as E,b as m,A as b,a as S,r as n,c as x}from"./index-8f3d-aiH.js";import{d as h}from"./download-url-CwtO5fl3.js";import{p as y,L as u,T as c,I,M}from"./ia-image-viewer-BxN9nkkZ.js";import"./story-template-Cd2QTY7_.js";import"./keyed-CtwLQaMW.js";import"./localized-decorator-DeXw11N8.js";import"./style-map-UbJfSrRz.js";import"./thumbnails-Dz3n2dAs.js";import"./when-CI7b_ccM.js";import"./if-defined-NaLcAfOx.js";import"./syntax-highlighter-B8rsnfEQ.js";import"./query-all-uEaOreEv.js";const w={slides:{identifier:"apple-macintosh-classic-iisi-product-slides",label:"168 product slides"},cards:{identifier:"mat-comm-pubbl_044_048_stmp_1930_M",label:"5 trade cards"},many:{identifier:"",label:"3000 generated (no network)"}},T=3e3;function $(e,t,i){const r=`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${i}">
    <rect width="100%" height="100%" fill="hsl(${e*37%360} 35% 30%)"/>
    <text x="50%" y="55%" font-family="sans-serif" font-size="${i/4}"
      fill="#fff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`}function z(e=T){return Array.from({length:e},(t,i)=>({name:`generated-${i+1}.svg`,url:$(i+1,800,600),thumbnail:$(i+1,192,144)}))}const _=2e3;function k(e,t){return`https://iiif.archive.org/image/iiif/3/${encodeURIComponent(`${e}/${t}`)}/full/!${_},${_}/0/default.jpg`}async function C(e){if(e==="many")return z();const{identifier:t}=w[e],i=await fetch(`https://archive.org/metadata/${t}/files`);if(!i.ok)throw new Error(`${i.status}`);const{result:r}=await i.json(),l=new Map(r.filter(a=>a.format==="JPEG Thumb"&&a.original).map(a=>[a.original,a.name]));return r.filter(a=>a.source==="original"&&(a.format==="PNG"||a.format==="JPEG")).map(({name:a,size:g})=>{const v=l.get(a);return{name:a,url:h(t,a),thumbnail:v&&h(t,v),fileSize:Number(g)||void 0,screenSizeUrl:k(t,a)}})}function f(e=window.location.search){const t=new URLSearchParams(e),i=t.get("item")??"";return{views:y(t.get("views")),view:y(t.get("view"))[0],item:Object.keys(w).includes(i)?i:""}}var N=Object.defineProperty,B=Object.getOwnPropertyDescriptor,o=(e,t,i,r)=>{for(var l=r>1?void 0:r?B(t,i):t,a=e.length-1,g;a>=0;a--)(g=e[a])&&(l=(r?g(t,i,l):g(l))||l);return r&&l&&N(t,i,l),l};function d(e,t){const i=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`}const p=[{name:"one.svg",title:"First image",url:d("1","#1b263b")},{name:"two.svg",title:"Second image",url:d("2","#2c3e50")},{name:"three.svg",title:"Third image",url:d("3","#14301a")},{name:"four.svg",title:"Fourth image",url:d("4","#4a1f29")}],V={name:"missing.jpg",title:"Missing image",url:"https://example.invalid/missing.jpg"},A=[{name:"392663.jpg",title:"Large: 1.7 MB scan (Met Museum)",fileSize:17e5,url:h("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg"),thumbnail:h("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","__ia_thumb.jpg")},{name:"447373.jpg",title:"Small: 125 KB scan (Met Museum)",fileSize:125e3,url:h("mma_tile_447373","447373.jpg"),thumbnail:h("mma_tile_447373","__ia_thumb.jpg")}],j={"392663.jpg":"Large image: 1.7 MB (2104 × 2784). On a slow connection the thumbnail shows first and the full image draws in over it.","447373.jpg":"Small image: 125 KB (975 × 635)."};let s=class extends E{constructor(){super(...arguments),this.includeBroken=!1,this.singleImage=!1,this.realImages=!1,this.lastEvent="",this.largeImageBytes=u,this.views=f().views,this.startView=f().view,this.rememberView=!0,this.thumbnailMaxScale=c,this.item=f().item,this.itemImages=[],this.itemError="",this.showingName=""}connectedCallback(){super.connectedCallback(),this.item&&this.loadItem(this.item)}async loadItem(e){this.itemError="";try{const t=await C(e);this.item===e&&(this.itemImages=t)}catch{this.itemError="Could not load the item from archive.org."}}onItemChange(e){this.item=e.target.value,this.itemImages=[],this.showingName="",this.item&&this.loadItem(this.item)}get images(){const e=s.IMAGE_SETS;return this.item?this.itemImages:this.realImages?e.real:this.singleImage?e.single:this.includeBroken?e.withBroken:e.default}get styleInputData(){return{settings:[{label:"Text color",cssVariable:"--image-viewer-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Glow color",cssVariable:"--image-viewer-glow-color",defaultValue:"#ffffff",inputType:"color"},{label:"Slide duration",cssVariable:"--image-viewer-slide-duration",defaultValue:500,inputType:"range",min:0,max:1500,step:50,unit:"ms"}]}}onImageChanged(e){this.showingName=e.detail.image.name,this.lastEvent=`imageChanged → ${e.detail.image.name} (index ${e.detail.index})`}get sizeNote(){const e=this.images,t=e.some(i=>i.name===this.showingName)?this.showingName:e[0]?.name;return t?j[t]:void 0}onImageLoadFailed(e){this.lastEvent=`imageLoadFailed → ${e.detail.image.name}`}toggle(e){this[e]=!this[e],this.showingName=""}toggleRow(e,t){return m`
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
    `}toggleView(e){this.views=I.filter(t=>t===e?!this.views.includes(t):this.views.includes(t))}get viewChoiceTemplate(){const e={single:"Single image",filmstrip:"Filmstrip",grid:"Grid"};return m`<div class="image-choice">
      <span>Views</span>
      ${I.map(t=>m`<label>
            <input
              type="checkbox"
              data-offer=${t}
              .checked=${this.views.includes(t)}
              @change=${()=>this.toggleView(t)}
            />
            ${e[t]}
          </label>`)}
      <label>
        Real item
        <select id="demo-item" @change=${this.onItemChange}>
          <option value="" ?selected=${!this.item}>None (placeholders)</option>
          ${Object.entries(w).map(([t,{label:i}])=>m`<option value=${t} ?selected=${this.item===t}>
                ${i}
              </option>`)}
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          .checked=${this.rememberView}
          @change=${()=>{this.rememberView=!this.rememberView}}
        />
        Remember view and size
      </label>
      <label>
        <input
          type="checkbox"
          id="soft-tiles"
          .checked=${this.thumbnailMaxScale>c}
          @change=${()=>{this.thumbnailMaxScale=this.thumbnailMaxScale>c?c:window.devicePixelRatio}}
        />
        Let tiles go soft on sharp screens (smallest ${M}px)
      </label>
      ${this.itemError?m`<p>${this.itemError}</p>`:b}
    </div>`}onLargeImageBytesChange(e){const{value:t}=e.target;this.largeImageBytes=t?Number(t):u}get usageNotesTemplate(){return m`<div slot="usage-notes">
      <p>
        The viewer takes a plain list of
        <code>{ name, url, title?, thumbnail?, fileSize? }</code> and knows
        nothing about where the images came from. It reports the image it lands
        on through <code>imageChanged</code>, so a host can mirror that into its
        own URL or analytics.
      </p>
      <p>
        Clicking an image opens it in a new tab.
        <code>imageActivated</code> is cancelable, so a host that wants a
        lightbox instead can call <code>preventDefault()</code> on it.
      </p>
      <p>
        A file bigger than <code>largeImageBytes</code> (10 MB unless you set
        it) is only downloaded while it's on screen, with a note saying it may
        take a while. The neighbors' thumbnails are always preloaded.
      </p>
      <p>
        A large image can also carry a <code>screenSizeUrl</code>, a copy sized
        for the screen. The viewer shows that and leaves the file at
        <code>url</code> for the link to open. It falls back to
        <code>url</code> if the copy fails or takes longer than
        <code>screenSizeTimeoutMs</code>, preloads
        <code>screenSizePreloadCount</code> copies on each side one at a time,
        and fires <code>screenSizeRequestEnded</code> for each request.
      </p>
      <p>
        <code>views="single filmstrip grid"</code> offers thumbnails of the
        whole set, with a switcher by the counter and a tile size slider.
        <code>view</code> picks the one to start in, and
        <code>viewChanged</code> reports a switch. The view and size are
        remembered in the browser unless <code>no-stored-settings</code> is set.
        Thumbnails come only from each image's <code>thumbnail</code>, and the
        slider stops where one would be upscaled
        (<code>thumbnail-max-scale</code>). Defaults:
        <code>--image-viewer-tile-size</code>,
        <code>--image-viewer-strip-tile-size</code> and
        <code>--image-viewer-tile-gap</code>.
      </p>
      <p>
        Size it with ordinary CSS —
        <code>ia-image-viewer { height: 400px }</code>. It fills the box it is
        given, so there is no height custom property to set.
      </p>
    </div>`}render(){return m`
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
          ${this.viewChoiceTemplate}
          <div
            class=${this.views.length||this.item?"stage stage-tall":"stage"}
          >
            <ia-image-viewer
              .views=${this.views}
              .view=${this.startView}
              .thumbnailMaxScale=${this.thumbnailMaxScale}
              ?no-stored-settings=${!this.rememberView}
              .images=${this.images}
              .largeImageBytes=${this.largeImageBytes}
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          ${this.sizeNote?m`<p class="size-note">${this.sizeNote}</p>`:b}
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

        ${this.usageNotesTemplate}
      </story-template>
    `}static get styles(){return S`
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

      .image-choice label,
      .image-choice span {
        margin-inline-end: 1.2rem;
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
    `}};s.IMAGE_SETS={default:p,withBroken:[p[0],V,...p.slice(1)],single:[p[0]],real:A};o([n()],s.prototype,"includeBroken",2);o([n()],s.prototype,"singleImage",2);o([n()],s.prototype,"realImages",2);o([n()],s.prototype,"lastEvent",2);o([n()],s.prototype,"largeImageBytes",2);o([n()],s.prototype,"views",2);o([n()],s.prototype,"rememberView",2);o([n()],s.prototype,"thumbnailMaxScale",2);o([n()],s.prototype,"item",2);o([n()],s.prototype,"itemImages",2);o([n()],s.prototype,"itemError",2);o([n()],s.prototype,"showingName",2);s=o([x("ia-image-viewer-story")],s);export{s as IAImageViewerStory};
