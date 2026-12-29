import{i as p,b as c,A as u,a as f,r as n,c as v}from"./index-CfvN_idy.js";import{d as r}from"./download-url-CwtO5fl3.js";import"./ia-image-viewer-C42rcYzO.js";import"./story-template-C2IhWeaa.js";import"./keyed-KjKVPt9O.js";import"./localized-decorator-CbiBgaAu.js";import"./when-CI7b_ccM.js";import"./if-defined-2Ru1JcJR.js";import"./syntax-highlighter-X1z6Tr6W.js";import"./query-all-DIe3W4XQ.js";var w=Object.defineProperty,_=Object.getOwnPropertyDescriptor,o=(e,t,a,l)=>{for(var s=l>1?void 0:l?_(t,a):t,h=e.length-1,d;h>=0;h--)(d=e[h])&&(s=(l?d(t,a,s):d(s))||s);return l&&s&&w(t,a,s),s};function g(e,t){const a=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`}const m=[{name:"one.svg",title:"First image",url:g("1","#1b263b")},{name:"two.svg",title:"Second image",url:g("2","#2c3e50")},{name:"three.svg",title:"Third image",url:g("3","#14301a")},{name:"four.svg",title:"Fourth image",url:g("4","#4a1f29")}],b={name:"missing.jpg",title:"Missing image",url:"https://example.invalid/missing.jpg"},I=[{name:"392663.jpg",title:"Large: 1.7 MB scan (Met Museum)",url:r("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg"),thumbnail:r("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","__ia_thumb.jpg")},{name:"447373.jpg",title:"Small: 125 KB scan (Met Museum)",url:r("mma_tile_447373","447373.jpg"),thumbnail:r("mma_tile_447373","__ia_thumb.jpg")}],y={"392663.jpg":"Large image: 1.7 MB (2104 × 2784). On a slow connection the thumbnail shows first and the full image draws in over it.","447373.jpg":"Small image: 125 KB (975 × 635)."};let i=class extends p{constructor(){super(...arguments),this.includeBroken=!1,this.singleImage=!1,this.realImages=!1,this.lastEvent="",this.showingName=""}get images(){const e=i.IMAGE_SETS;return this.realImages?e.real:this.singleImage?e.single:this.includeBroken?e.withBroken:e.default}get styleInputData(){return{settings:[{label:"Text color",cssVariable:"--image-viewer-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Glow color",cssVariable:"--image-viewer-glow-color",defaultValue:"#ffffff",inputType:"color"},{label:"Slide duration",cssVariable:"--image-viewer-slide-duration",defaultValue:500,inputType:"range",min:0,max:1500,step:50,unit:"ms"}]}}onImageChanged(e){this.showingName=e.detail.image.name,this.lastEvent=`imageChanged → ${e.detail.image.name} (index ${e.detail.index})`}get sizeNote(){const e=this.images,t=e.some(a=>a.name===this.showingName)?this.showingName:e[0]?.name;return t?y[t]:void 0}onImageLoadFailed(e){this.lastEvent=`imageLoadFailed → ${e.detail.image.name}`}toggle(e){this[e]=!this[e],this.showingName=""}toggleRow(e,t){return c`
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
    `}render(){return c`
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
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          ${this.sizeNote?c`<p class="size-note">${this.sizeNote}</p>`:u}
          <p class="event-log">${this.lastEvent||"No events yet."}</p>
        </div>

        <div slot="settings">
          <table>
            ${this.toggleRow("Include a broken image","includeBroken")}
            ${this.toggleRow("Single image (no controls)","singleImage")}
          </table>
          <p class="hint">
            Arrow keys navigate, and so does a horizontal trackpad swipe. Narrow
            the demo below 890px to move the buttons under the image. Turn on
            Reduce Motion in your OS to see navigation land without animating.
          </p>
        </div>

        <div slot="usage-notes">
          <p>
            The viewer takes a plain list of
            <code>{ name, url, title? }</code> and knows nothing about where the
            images came from. It reports the image it lands on through
            <code>imageChanged</code>, so a host can mirror that into its own
            URL or analytics.
          </p>
          <p>
            Clicking an image opens it in a new tab.
            <code>imageActivated</code> is cancelable, so a host that wants a
            lightbox instead can call <code>preventDefault()</code> on it.
          </p>
          <p>
            Size it with ordinary CSS —
            <code>ia-image-viewer { height: 400px }</code>. It fills the box it
            is given, so there is no height custom property to set.
          </p>
        </div>
      </story-template>
    `}static get styles(){return f`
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
    `}};i.IMAGE_SETS={default:m,withBroken:[m[0],b,...m.slice(1)],single:[m[0]],real:I};o([n()],i.prototype,"includeBroken",2);o([n()],i.prototype,"singleImage",2);o([n()],i.prototype,"realImages",2);o([n()],i.prototype,"lastEvent",2);o([n()],i.prototype,"showingName",2);i=o([v("ia-image-viewer-story")],i);export{i as IAImageViewerStory};
