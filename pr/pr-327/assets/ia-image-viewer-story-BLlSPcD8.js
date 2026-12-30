import{i as u,b as c,A as f,a as w,r as n,c as v}from"./index-rx-UB0nR.js";import{d as l}from"./download-url-CwtO5fl3.js";import{L as p}from"./ia-image-viewer-BmgfsiKp.js";import"./story-template-LgvMDveB.js";import"./keyed-DavIvtH1.js";import"./localized-decorator-CTtdcRtj.js";import"./when-CI7b_ccM.js";import"./if-defined-DGD2U6HX.js";import"./syntax-highlighter-6o0jVC0k.js";import"./query-all-BzjyOCun.js";var b=Object.defineProperty,y=Object.getOwnPropertyDescriptor,o=(e,t,i,r)=>{for(var s=r>1?void 0:r?y(t,i):t,h=e.length-1,d;h>=0;h--)(d=e[h])&&(s=(r?d(t,i,s):d(s))||s);return r&&s&&b(t,i,s),s};function g(e,t){const i=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`}const m=[{name:"one.svg",title:"First image",url:g("1","#1b263b")},{name:"two.svg",title:"Second image",url:g("2","#2c3e50")},{name:"three.svg",title:"Third image",url:g("3","#14301a")},{name:"four.svg",title:"Fourth image",url:g("4","#4a1f29")}],_={name:"missing.jpg",title:"Missing image",url:"https://example.invalid/missing.jpg"},I=[{name:"392663.jpg",title:"Large: 1.7 MB scan (Met Museum)",fileSize:17e5,url:l("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg"),thumbnail:l("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","__ia_thumb.jpg")},{name:"447373.jpg",title:"Small: 125 KB scan (Met Museum)",fileSize:125e3,url:l("mma_tile_447373","447373.jpg"),thumbnail:l("mma_tile_447373","__ia_thumb.jpg")}],x={"392663.jpg":"Large image: 1.7 MB (2104 × 2784). On a slow connection the thumbnail shows first and the full image draws in over it.","447373.jpg":"Small image: 125 KB (975 × 635)."};let a=class extends u{constructor(){super(...arguments),this.includeBroken=!1,this.singleImage=!1,this.realImages=!1,this.lastEvent="",this.largeImageBytes=p,this.showingName=""}get images(){const e=a.IMAGE_SETS;return this.realImages?e.real:this.singleImage?e.single:this.includeBroken?e.withBroken:e.default}get styleInputData(){return{settings:[{label:"Text color",cssVariable:"--image-viewer-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Glow color",cssVariable:"--image-viewer-glow-color",defaultValue:"#ffffff",inputType:"color"},{label:"Slide duration",cssVariable:"--image-viewer-slide-duration",defaultValue:500,inputType:"range",min:0,max:1500,step:50,unit:"ms"},{label:"Progress bar height",cssVariable:"--image-viewer-progress-height",defaultValue:3,inputType:"range",min:1,max:12,unit:"px"},{label:"Progress color",cssVariable:"--image-viewer-progress-color",defaultValue:"rgba(255, 255, 255, 0.8)",inputType:"text"},{label:"Progress track color",cssVariable:"--image-viewer-progress-track-color",defaultValue:"rgba(0, 0, 0, 0.5)",inputType:"text"}]}}onImageChanged(e){this.showingName=e.detail.image.name,this.lastEvent=`imageChanged → ${e.detail.image.name} (index ${e.detail.index})`}get sizeNote(){const e=this.images,t=e.some(i=>i.name===this.showingName)?this.showingName:e[0]?.name;return t?x[t]:void 0}onImageLoadFailed(e){this.lastEvent=`imageLoadFailed → ${e.detail.image.name}`}toggle(e){this[e]=!this[e],this.showingName=""}toggleRow(e,t){return c`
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
    `}onLargeImageBytesChange(e){const{value:t}=e.target;this.largeImageBytes=t?Number(t):p}render(){return c`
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
          <div class="stage">
            <ia-image-viewer
              .images=${this.images}
              .largeImageBytes=${this.largeImageBytes}
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          ${this.sizeNote?c`<p class="size-note">${this.sizeNote}</p>`:f}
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
                  placeholder=${p}
                  @change=${this.onLargeImageBytesChange}
                />
              </td>
            </tr>
          </table>
          <p class="hint">
            Set it to 1000000 with the archive.org images on to see the large
            image note and the progress bar on the 1.7 MB scan. Throttle the
            network to watch the bar fill.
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
            That file also shows a progress bar if it takes more than half a
            second. It shows a real percent when the server or
            <code>fileSize</code> says how big the file is. If the file can't be
            fetched (no CORS, sign-in needed), it loads in a plain image with a
            moving bar. Phones and tablets always do that, with no percent, to
            save memory.
          </p>
          <p>
            Size it with ordinary CSS —
            <code>ia-image-viewer { height: 400px }</code>. It fills the box it
            is given, so there is no height custom property to set.
          </p>
        </div>
      </story-template>
    `}static get styles(){return w`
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
    `}};a.IMAGE_SETS={default:m,withBroken:[m[0],_,...m.slice(1)],single:[m[0]],real:I};o([n()],a.prototype,"includeBroken",2);o([n()],a.prototype,"singleImage",2);o([n()],a.prototype,"realImages",2);o([n()],a.prototype,"lastEvent",2);o([n()],a.prototype,"largeImageBytes",2);o([n()],a.prototype,"showingName",2);a=o([v("ia-image-viewer-story")],a);export{a as IAImageViewerStory};
