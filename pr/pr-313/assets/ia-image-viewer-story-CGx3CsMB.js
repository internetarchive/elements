import{i as p,b as h,a as c,r as g,c as u}from"./index-B0lCJ3yD.js";import{d as f}from"./download-url-CwtO5fl3.js";import"./ia-image-viewer-op0d-Nhe.js";import"./story-template-SNfu-m8o.js";import"./keyed-C4lY_s6N.js";import"./directive-helpers-CmzBXbmI.js";import"./localized-decorator-D4-okZD5.js";import"./theme-styles-DpS8sdSw.js";import"./syntax-highlighter-CU_E8ZEN.js";var v=Object.defineProperty,w=Object.getOwnPropertyDescriptor,s=(e,t,o,n)=>{for(var a=n>1?void 0:n?w(t,o):t,m=e.length-1,d;m>=0;m--)(d=e[m])&&(a=(n?d(t,o,a):d(a))||a);return n&&a&&v(t,o,a),a};function r(e,t){const o=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="320" font-family="sans-serif" font-size="72"
      fill="#ffffff" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`}const l=[{name:"one.svg",title:"First image",url:r("1","#1b263b")},{name:"two.svg",title:"Second image",url:r("2","#2c3e50")},{name:"three.svg",title:"Third image",url:r("3","#14301a")},{name:"four.svg",title:"Fourth image",url:r("4","#4a1f29")}],I={name:"missing.jpg",title:"Missing image",url:"https://example.invalid/missing.jpg"},b={name:"392663.jpg",title:"Title plate of The Loves and Jealousies of Juno (Met Museum)",url:f("mma_title_plate_of_the_loves_and_jealousies_of_juno_392663","392663.jpg")};let i=class extends p{constructor(){super(...arguments),this.includeBroken=!1,this.singleImage=!1,this.largeImage=!1,this.lastEvent=""}get images(){const e=i.IMAGE_SETS;return this.largeImage?e.large:this.singleImage?e.single:this.includeBroken?e.withBroken:e.default}get styleInputData(){return{settings:[{label:"Text color",cssVariable:"--image-viewer-text-color",defaultValue:"#ffffff",inputType:"color"},{label:"Glow color",cssVariable:"--image-viewer-glow-color",defaultValue:"#ffffff",inputType:"color"},{label:"Slide duration",cssVariable:"--image-viewer-slide-duration",defaultValue:500,inputType:"range",min:0,max:1500,step:50,unit:"ms"}]}}onImageChanged(e){this.lastEvent=`imageChanged → ${e.detail.image.name} (index ${e.detail.index})`}onImageLoadFailed(e){this.lastEvent=`imageLoadFailed → ${e.detail.image.name}`}toggleRow(e,t){return h`
      <tr>
        <td>${e}</td>
        <td>
          <input
            type="checkbox"
            .checked=${this[t]}
            @change=${()=>{this[t]=!this[t]}}
          />
        </td>
      </tr>
    `}render(){return h`
      <story-template
        elementTag="ia-image-viewer"
        elementClassName="IAImageViewer"
        .styleInputData=${this.styleInputData}
      >
        <div slot="demo">
          <div class="stage">
            <ia-image-viewer
              .images=${this.images}
              @imageChanged=${this.onImageChanged}
              @imageLoadFailed=${this.onImageLoadFailed}
            ></ia-image-viewer>
          </div>
          <p class="event-log">${this.lastEvent||"No events yet."}</p>
        </div>

        <div slot="settings">
          <table>
            ${this.toggleRow("Include a broken image","includeBroken")}
            ${this.toggleRow("Single image (no controls)","singleImage")}
            ${this.toggleRow("Large image (1.7 MB, from archive.org)","largeImage")}
          </table>
          <p class="hint">
            Arrow keys navigate, and so does a horizontal trackpad swipe. Narrow
            the demo below 890px to move the buttons under the image. Turn on
            Reduce Motion in your OS to see navigation land without animating.
          </p>
          <p class="hint">
            To watch a large image appear before it finishes downloading, turn
            on "Large image", then in DevTools disable the cache and throttle
            the network to 3G.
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
    `}static get styles(){return c`
      /* The viewer fills whatever box it's given, so the demo gives it one. */
      .stage {
        background: #222;
        height: 400px;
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
    `}};i.IMAGE_SETS={default:l,withBroken:[l[0],I,...l.slice(1)],single:[l[0]],large:[b]};s([g()],i.prototype,"includeBroken",2);s([g()],i.prototype,"singleImage",2);s([g()],i.prototype,"largeImage",2);s([g()],i.prototype,"lastEvent",2);i=s([u("ia-image-viewer-story")],i);export{i as IAImageViewerStory};
