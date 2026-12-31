import{i as x,b as h,A as v,a as k,r as n,c as M}from"./index-SBlFUL6B.js";import{d as m}from"./download-url-CwtO5fl3.js";import{p as y,L as w,T as d,a as z,I as $,M as C}from"./ia-image-viewer-CrquhdiV.js";import"./story-template-ColEdbja.js";import"./keyed-BNZ1tW28.js";import"./localized-decorator-ezb6cfZS.js";import"./titles-B_WCMifl.js";import"./style-map-BRWnfn5X.js";import"./when-CI7b_ccM.js";import"./if-defined-B7EzXnEn.js";import"./syntax-highlighter-8t-q0ak_.js";import"./query-all-DDW8sIgI.js";const f={slides:{identifier:"apple-macintosh-classic-iisi-product-slides",label:"168 product slides"},cards:{identifier:"mat-comm-pubbl_044_048_stmp_1930_M",label:"5 trade cards"},many:{identifier:"",label:"3000 generated (no network)"},titled:{identifier:"",label:"Awkward titles (no network)"}},N=3e3;function I(e,t,i){const l=`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${i}">
    <rect width="100%" height="100%" fill="hsl(${e*37%360} 35% 30%)"/>
    <text x="50%" y="55%" font-family="sans-serif" font-size="${i/4}"
      fill="#fff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(l)}`}function S(e=N){return Array.from({length:e},(t,i)=>({name:`generated-${i+1}.svg`,url:I(i+1,800,600),thumbnail:I(i+1,192,144)}))}const _=["A short title","A very long title that goes on well past what two lines can hold, describing the front and back of a trade card, its printer, the shop that handed it out, the street it stood on and the year somebody pasted it into an album","東京駅の古い写真と、その周辺の街並みを写した一枚","خريطة قديمة للمدينة وضواحيها من القرن التاسع عشر","מפה ישנה של העיר והסביבה",'<img src=x onerror="alert(1)"> <b>not bold</b> &amp;',"Averylongwordwithoutanyspacesatalltoseehowitwraps_and_keeps_going_and_going","",void 0];function A(){return S(_.length).map((e,t)=>({...e,name:`scans/box_2/page_${t+1}.svg`,title:_[t]}))}const T=2e3;function V(e,t){return`https://iiif.archive.org/image/iiif/3/${encodeURIComponent(`${e}/${t}`)}/full/!${T},${T}/0/default.jpg`}async function B(e){if(e==="many")return S();if(e==="titled")return A();const{identifier:t}=f[e],i=await fetch(`https://archive.org/metadata/${t}/files`);if(!i.ok)throw new Error(`${i.status}`);const{result:l}=await i.json(),r=new Map(l.filter(a=>a.format==="JPEG Thumb"&&a.original).map(a=>[a.original,a.name]));return l.filter(a=>a.source==="original"&&(a.format==="PNG"||a.format==="JPEG")).map(({name:a,size:g,title:E})=>{const b=r.get(a);return{name:a,title:E,url:m(t,a),thumbnail:b&&m(t,b),fileSize:Number(g)||void 0,screenSizeUrl:V(t,a)}})}function c(e=window.location.search){const t=new URLSearchParams(e),i=t.get("item")??"";return{views:y(t.get("views")),view:y(t.get("view"))[0],titleToggle:t.has("titles"),showTitles:t.get("titles")==="on",item:Object.keys(f).includes(i)?i:""}}var L=Object.defineProperty,R=Object.getOwnPropertyDescriptor,o=(e,t,i,l)=>{for(var r=l>1?void 0:l?R(t,i):t,a=e.length-1,g;a>=0;a--)(g=e[a])&&(r=(l?g(t,i,r):g(r))||r);return l&&r&&L(t,i,r),r};function p(e,t){const i=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`}const u=[{name:"one.svg",title:"First image",url:p("1","#1b263b")},{name:"two.svg",title:"Second image",url:p("2","#2c3e50")},{name:"three.svg",title:"Third image",url:p("3","#14301a")},{name:"four.svg",title:"Fourth image",url:p("4","#4a1f29")}],j={name:"missing.jpg",title:"Missing image",url:"https://example.invalid/missing.jpg"},G=[{name:"392663.jpg",title:"Large: 1.7 MB scan (Met Museum)",fileSize:17e5,url:m("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg"),thumbnail:m("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","__ia_thumb.jpg")},{name:"447373.jpg",title:"Small: 125 KB scan (Met Museum)",fileSize:125e3,url:m("mma_tile_447373","447373.jpg"),thumbnail:m("mma_tile_447373","__ia_thumb.jpg")}],O={"392663.jpg":"Large image: 1.7 MB (2104 × 2784). On a slow connection the thumbnail shows first and the full image draws in over it.","447373.jpg":"Small image: 125 KB (975 × 635)."};let s=class extends x{constructor(){super(...arguments),this.includeBroken=!1,this.singleImage=!1,this.realImages=!1,this.lastEvent="",this.largeImageBytes=w,this.views=c().views,this.titleToggle=c().titleToggle,this.showTitles=c().showTitles,this.startView=c().view,this.rememberView=!0,this.thumbnailMaxScale=d,this.item=c().item,this.itemImages=[],this.itemError="",this.showingName=""}connectedCallback(){super.connectedCallback(),this.item&&this.loadItem(this.item)}async loadItem(e){this.itemError="";try{const t=await B(e);this.item===e&&(this.itemImages=t)}catch{this.itemError="Could not load the item from archive.org."}}onItemChange(e){this.item=e.target.value,this.itemImages=[],this.showingName="",this.item&&this.loadItem(this.item)}get images(){const e=s.IMAGE_SETS;return this.item?this.itemImages:this.realImages?e.real:this.singleImage?e.single:this.includeBroken?e.withBroken:e.default}get styleInputData(){return{settings:[{label:"Text color",cssVariable:"--image-viewer-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Glow color",cssVariable:"--image-viewer-glow-color",defaultValue:"#ffffff",inputType:"color"},{label:"Slide duration",cssVariable:"--image-viewer-slide-duration",defaultValue:500,inputType:"range",min:0,max:1500,step:50,unit:"ms"},{label:"Transition duration (with views)",cssVariable:"--image-viewer-transition-duration",defaultValue:z,inputType:"range",min:0,max:1500,step:50,unit:"ms"}]}}onImageChanged(e){this.showingName=e.detail.image.name,this.lastEvent=`imageChanged → ${e.detail.image.name} (index ${e.detail.index})`}get sizeNote(){const e=this.images,t=e.some(i=>i.name===this.showingName)?this.showingName:e[0]?.name;return t?O[t]:void 0}onImageLoadFailed(e){this.lastEvent=`imageLoadFailed → ${e.detail.image.name}`}toggle(e){this[e]=!this[e],this.showingName=""}toggleRow(e,t){return h`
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
    `}toggleView(e){this.views=$.filter(t=>t===e?!this.views.includes(t):this.views.includes(t))}get viewChoiceTemplate(){const e={single:"Single image",filmstrip:"Filmstrip",grid:"Grid"};return h`<div class="image-choice">
      <span>Views</span>
      ${$.map(t=>h`<label>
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
          ${Object.entries(f).map(([t,{label:i}])=>h`<option value=${t} ?selected=${this.item===t}>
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
        Remember view, size and titles
      </label>
      <label>
        <input
          type="checkbox"
          id="title-toggle"
          .checked=${this.titleToggle}
          @change=${()=>{this.titleToggle=!this.titleToggle}}
        />
        Titles toggle
      </label>
      <label>
        <input
          type="checkbox"
          id="show-titles"
          .checked=${this.showTitles}
          @change=${()=>{this.showTitles=!this.showTitles}}
        />
        Titles on
      </label>
      <label>
        <input
          type="checkbox"
          id="soft-tiles"
          .checked=${this.thumbnailMaxScale>d}
          @change=${()=>{this.thumbnailMaxScale=this.thumbnailMaxScale>d?d:window.devicePixelRatio}}
        />
        Let tiles go soft on sharp screens (smallest ${C}px)
      </label>
      ${this.itemError?h`<p>${this.itemError}</p>`:v}
    </div>`}onTitlesChanged(e){this.showTitles=e.detail.showTitles}onLargeImageBytesChange(e){const{value:t}=e.target;this.largeImageBytes=t?Number(t):w}get usageNotesTemplate(){return h`<div slot="usage-notes">
      <p>
        The viewer takes a plain list of
        <code>{ name, url, title?, thumbnail?, fileSize? }</code> and knows
        nothing about where the images came from. It reports the image it lands
        on through <code>imageChanged</code>, so a host can mirror that into its
        own URL or analytics.
      </p>
      <p>
        <code>show-titles</code> captions the image and thumbnails with each
        image's <code>title</code>, or its file name without one.
        <code>title-toggle</code> adds a button that turns them on and off.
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
        With thumbnails on offer, a picked thumbnail grows into the single view,
        and views and tile sizes move into place. The single view gets a
        scrubber under it, which loads the full image once it rests
        (<code>scrub-settle-ms</code>), and a close button back to the grid or
        filmstrip it was opened from, as does Escape. Set the movement with
        <code>--image-viewer-transition-duration</code>,
        <code>--image-viewer-transition-easing</code> and
        <code>--image-viewer-fade-duration</code>. With reduced motion it only
        fades.
      </p>
      <p>
        Size it with ordinary CSS —
        <code>ia-image-viewer { height: 400px }</code>. It fills the box it is
        given, so there is no height custom property to set.
      </p>
    </div>`}render(){return h`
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
              ?title-toggle=${this.titleToggle}
              .showTitles=${this.showTitles}
              @titlesChanged=${this.onTitlesChanged}
              ?no-stored-settings=${!this.rememberView}
              .images=${this.images}
              .largeImageBytes=${this.largeImageBytes}
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          ${this.sizeNote?h`<p class="size-note">${this.sizeNote}</p>`:v}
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
                  placeholder=${w}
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
    `}static get styles(){return k`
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
    `}};s.IMAGE_SETS={default:u,withBroken:[u[0],j,...u.slice(1)],single:[u[0]],real:G};o([n()],s.prototype,"includeBroken",2);o([n()],s.prototype,"singleImage",2);o([n()],s.prototype,"realImages",2);o([n()],s.prototype,"lastEvent",2);o([n()],s.prototype,"largeImageBytes",2);o([n()],s.prototype,"views",2);o([n()],s.prototype,"titleToggle",2);o([n()],s.prototype,"showTitles",2);o([n()],s.prototype,"rememberView",2);o([n()],s.prototype,"thumbnailMaxScale",2);o([n()],s.prototype,"item",2);o([n()],s.prototype,"itemImages",2);o([n()],s.prototype,"itemError",2);o([n()],s.prototype,"showingName",2);s=o([M("ia-image-viewer-story")],s);export{s as IAImageViewerStory};
