import{r as w,n as l,e as M,c as A,i as _,A as d,u as K,b as h,m as f,t as N,a as C,s as G,x as we}from"./index-DWsnrBGk.js";import{i as V}from"./keyed-BUygdqMN.js";import{l as D}from"./localized-decorator-w4GpgzHM.js";import{_ as be,a as ye,b as Se,c as xe,d as Te}from"./titles-B-teG_U9.js";import{o as Q}from"./style-map-Cu57f_7w.js";function P(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const Ie=30,$e=.25,ze=.3,ee=300,Ce=200,ke=80,Ee=300,Me=1.01,te=10;class Ae{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.caughtAt=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1)return;if(this.isZooming(i))return this.abandonSwipe();this.caughtAt=0,this.swiping=!1,this.dragOffsetX=0,this.catchSettle(i),this.host.settleIfAnimating();const s=i.touches[0];this.touchStartX=s.clientX,this.touchStartY=s.clientY,this.touchStartTime=i.timeStamp},this.abandonSwipe=()=>{if(this.touchStartX=null,this.touchStartY=null,!this.dragging||this.finishSettle)return;this.swiping=!1,this.dragging=!1;const i=this.host.slideTrack;i&&(i.style.transform=""),this.host.removeDragSlides(),this.host.requestUpdate()},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;if(this.isZooming(i))return this.abandonSwipe();const s=i.touches[0].clientX-this.touchStartX,r=i.touches[0].clientY-this.touchStartY,n=Math.abs(s)>Math.abs(r)&&Math.abs(s)>te,a=Math.abs(r)>Math.abs(s)&&Math.abs(r)>te;if(!this.swiping&&this.dragging&&a)return this.abandonSwipe();!this.swiping&&n&&(this.swiping=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.dragging||this.host.insertDragSlides(),this.dragging=!0),this.swiping&&(i.preventDefault(),this.dragOffsetX=this.caughtAt+s,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const s=i.changedTouches[0].clientX-this.touchStartX,r=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping&&!this.dragging)return;const n=this.swiping;this.swiping=!1;const a=this.host.slideTrack,o=this.host.imageArea;if(!a||!o){this.dragging=!1;return}const c=o.offsetWidth,p=Math.abs(s)/Math.max(r,1),m=Math.abs(s)>c*$e,S=p>ze,b=n&&(m||S)&&Math.abs(s)>=Ie,x=s<0?"next":"prev";this.swipeHandled=n;const I=(c-Math.abs(s))/c,O=b?Math.round(Math.max(100,Math.min(ee,I*ee))):Ce,U=b?x==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)";let j=!1;const B=()=>{j||(j=!0,this.finishSettle=void 0,a.removeEventListener("transitionend",B),a.classList.remove("settling"),a.style.transition="",a.style.transform="",b&&this.host.commitDrag(x),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate())};if(P()){a.style.transform=U,B();return}a.style.transition=`transform ${O}ms ease-out`,a.style.transform=U,this.finishSettle=B,this.host.fluid&&a.classList.add("settling"),a.addEventListener("transitionend",B),setTimeout(B,O+50)},this.onWheel=i=>{if(this.host.imageCount<=1||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const s=performance.now()-this.wheelAnimationEndTime<Ee;if(this.wheelAnimating||s){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<ke)return;const r=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,r?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1)return;const s=i.target;if(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable)return;const r=s===document.body&&!i.defaultPrevented;if(i.key==="Escape"&&r&&this.host.closable){this.host.closeImage();return}if(this.host.galleryOpen){i.key==="Escape"&&s===document.body&&this.host.closeGallery();return}i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext()},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("touchcancel",this.abandonSwipe,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("touchcancel",this.abandonSwipe),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}isZooming(t){if(!this.host.fluid)return!1;const i=window.visualViewport?.scale??1;return t.touches.length>1||i>Me}catchSettle(t){const i=this.finishSettle,s=this.host.slideTrack,r=this.host.imageArea?.offsetWidth??0;if(!i||!s||!this.host.fluid)return;const n=new DOMMatrixReadOnly(getComputedStyle(s).transform).m41,a=parseFloat(s.style.transform.replace("translateX(",""));if(i(),t.target!==s)return;const o=n-a/100*r;!Number.isFinite(o)||Math.abs(o)<1||(this.host.renderNow(),this.caughtAt=o,this.dragging=!0,this.host.insertDragSlides(),this.dragOffsetX=o,this.applyDragTransform())}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}const R=10*1e3*1e3;function W(e,t=R){const i=typeof t=="number"&&t>=0?t:R;return(e.fileSize??0)>i}const le=20*1e3;function he(e,t=R){return W(e,t)?e.screenSizeUrl:void 0}const _e=300,Oe="cubic-bezier(0.2, 0, 0, 1)",Pe=150;function ie(e,t){const i=/^\s*(\d*\.?\d+)(ms|s)\s*$/.exec(e);return i?Number(i[1])*(i[2]==="s"?1e3:1):t}function ce(e){const t=getComputedStyle(e),i=s=>t.getPropertyValue(`--image-viewer-${s}`).trim();return{duration:ie(i("transition-duration"),_e),fade:ie(i("fade-duration"),Pe),easing:i("transition-easing")||Oe}}function de(e,t){const i=Math.min(e.width,e.height*t),s=i/t;return{left:e.left+(e.width-i)/2,top:e.top+(e.height-s)/2,width:i,height:s}}function ue(e,t){const i=e.left-t.left,s=e.top-t.top,r=e.width/t.width,n=e.height/t.height;return`translate(${i}px, ${s}px) scale(${r}, ${n})`}function Re(e,t){const i=Math.max(0,Math.min(e,Math.floor(t)));return Array.from({length:i},(s,r)=>Math.floor((r+.5)*e/i))}var Le=Object.defineProperty,Ne=Object.getOwnPropertyDescriptor,$=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ne(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Le(t,i,r),r};let T=class extends _{constructor(){super(...arguments),this.thumbnailOnly=!1,this.largeImageBytes=R,this.skipScreenSize=!1,this.screenSizeTimeoutMs=le,this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.markThumbnailFailed=e=>{this.isShowing(e)&&(this.thumbnailFailed=!0)},this.markLoaded=e=>{this.isShowing(e)&&(this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.report("imageLoaded"))},this.markFailed=e=>{if(!this.isShowing(e))return;const t=this.screenSizeUrl;if(t)return this.giveUpOnScreenSize(t,"failed");this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}willUpdate(e){if(e.has("image")){const t=e.get("image");t&&t.url!==this.image?.url&&this.cancelLargeDownload(t),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.stopSizeWatch()}}updated(){this.checkAlreadyResolved(),this.startSizeWatch(),this.timeScreenSize()}get screenSizeUrl(){if(!this.image||this.skipScreenSize)return;const e=he(this.image,this.largeImageBytes);return e===this.failedScreenSizeUrl?void 0:e}get source(){return this.screenSizeUrl??this.image?.url}timeScreenSize(){const e=this.screenSizeUrl;if(!(e&&!this.thumbnailOnly&&!this.visible&&!this.loaded)||!this.isConnected)return this.stopScreenSizeTimer();e!==this.timedUrl&&(this.stopScreenSizeTimer(),this.timedUrl=e,Number.isFinite(this.screenSizeTimeoutMs)&&(this.screenSizeTimer=setTimeout(()=>{!this.visible&&!this.loaded&&this.giveUpOnScreenSize(e,"timeout")},this.screenSizeTimeoutMs)))}stopScreenSizeTimer(){clearTimeout(this.screenSizeTimer),this.timedUrl=void 0}giveUpOnScreenSize(e,t){this.stopScreenSizeTimer(),this.stopSizeWatch(),this.imageElement?.removeAttribute("src"),this.visible=!1,this.failedScreenSizeUrl=e,this.dispatchEvent(new CustomEvent("screenSizeFailed",{detail:{image:this.image,reason:t},bubbles:!0}))}get pictureRatio(){const e=this.sizedImage??this.shadowRoot?.querySelector(".thumbnail");if(e?.naturalHeight)return e.naturalWidth/e.naturalHeight}get sizedImage(){const e=this.imageElement;return e?.naturalWidth?e:void 0}pictureRect(e){const t=this.sizedImage,i=(t??this).getBoundingClientRect(),s=t?t.naturalWidth/t.naturalHeight:e;if(!(!i.width||!i.height||!s))return de(i,s)}connectedCallback(){super.connectedCallback();const e=this.imageElement;e&&this.source&&!e.hasAttribute("src")&&(e.src=this.source),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch(),this.stopScreenSizeTimer(),queueMicrotask(()=>{!this.isConnected&&this.image&&this.cancelLargeDownload(this.image)})}cancelLargeDownload(e){const t=this.imageElement;t&&!t.complete&&W(e,this.largeImageBytes)&&t.removeAttribute("src")}render(){if(!this.image)return d;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return h`
      <a
        class=${K(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly?d:V(this.source,h`<img
                class=${K(e)}
                src=${this.source??d}
                alt=${this.image.title??this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`)}
        <div class="loading-spinner"></div>
        ${this.failed?h`<p class="image-failed">
              ${f("This image could not be loaded.")}
            </p>`:d}
      </a>
    `}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?d:h`${V(`${this.image?.url}|${e}`,h`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`)}`}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}isShowing(e){return!e||e.target.isConnected}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.image||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[N,C`
        :host {
          --imgview-slide-text-color--: var(
            --image-viewer-text-color,
            var(--true-white)
          );

          flex: 0 0 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .image-link {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          cursor: pointer;
        }

        .main-image {
          display: block;
          max-height: 100%;
          max-width: 100%;
          object-fit: contain;
          opacity: 0;
          transition: opacity 0.2s ease;
          user-select: none;
          position: relative;
        }

        .thumbnail {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          pointer-events: none;
          user-select: none;
        }

        .main-image.visible {
          opacity: 1;
        }

        .main-image.visible + .loading-spinner,
        .image-link.failed .loading-spinner {
          display: none;
        }

        .loading-spinner {
          position: absolute;
          width: 24px;
          height: 24px;
          border: 2px solid rgba(255, 255, 255, 0.15);
          border-top-color: rgba(255, 255, 255, 0.5);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .image-failed {
          position: absolute;
          margin: 0;
          padding: 0 1.6rem;
          color: var(--imgview-slide-text-color--);
          font-size: 1.4rem;
          text-align: center;
        }

        @media (prefers-reduced-motion: reduce) {
          .loading-spinner {
            animation: none;
          }

          .main-image {
            transition: none;
          }
        }
      `]}};$([l({type:Object})],T.prototype,"image",2);$([l({type:Boolean})],T.prototype,"thumbnailOnly",2);$([l({attribute:!1})],T.prototype,"largeImageBytes",2);$([l({attribute:!1})],T.prototype,"skipScreenSize",2);$([l({attribute:!1})],T.prototype,"screenSizeTimeoutMs",2);$([w()],T.prototype,"failedScreenSizeUrl",2);$([M(".main-image")],T.prototype,"imageElement",2);$([w()],T.prototype,"loaded",2);$([w()],T.prototype,"visible",2);$([w()],T.prototype,"failed",2);$([w()],T.prototype,"thumbnailFailed",2);T=$([A("ia-imgview-slide"),D()],T);var De=Object.defineProperty,Fe=Object.getOwnPropertyDescriptor,X=(e,t,i,s)=>{for(var r=s>1?void 0:s?Fe(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&De(t,i,r),r};let L=class extends _{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0,this.hasViews=!1,this.galleryOpen=!1}render(){return h`
      <div class="controls">
        <button
          class="nav-btn prev"
          aria-label=${f("Previous image")}
          ?hidden=${this.galleryOpen}
          @click=${this.onPrevious}
        >
          &#8249;
        </button>
        ${this.hasViews?h`<div class="middle">
              ${this.counterTemplate}
              <slot name="views"></slot>
            </div>`:this.counterTemplate}
        <button
          class="nav-btn next"
          aria-label=${f("Next image")}
          ?hidden=${this.galleryOpen}
          @click=${this.onNext}
        >
          &#8250;
        </button>
      </div>
    `}get counterTemplate(){return h`<div class="counter">
      ${this.currentIndex+1} / ${this.totalImages}
    </div>`}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[N,C`
        :host {
          --imgview-controls-text-color--: var(
            --image-viewer-text-color,
            var(--true-white)
          );

          display: block;
          width: 100%;
          container-type: inline-size;
        }

        .controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin-top: 0.8rem;
        }

        .nav-btn {
          width: 40px;
          background: transparent;
          color: var(--imgview-controls-text-color--);
          border: none;
          cursor: pointer;
          font-size: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.5;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
          transition: opacity 0.15s;
        }

        .nav-btn:hover {
          opacity: 1;
        }

        .nav-btn:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: -2px;
        }

        .middle {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          min-width: 0;
          align-items: center;
          gap: 0.8rem;
          margin-inline: auto;
        }

        .nav-btn[hidden] {
          display: none;
        }

        .counter {
          color: var(--imgview-controls-text-color--);
          font-size: 14px;
          font-weight: 200;
          letter-spacing: 0.05em;
        }

        @media (prefers-reduced-motion: reduce) {
          .nav-btn {
            transition: none;
          }
        }

        @container (min-width: 890px) {
          .controls {
            justify-content: center;
            margin-top: 0;
          }

          .nav-btn {
            position: absolute;
            top: 0;
            bottom: var(--imgview-controls-bottom-inset, 0);
            width: 60px;
            font-size: 60px;
            z-index: 1;
          }

          .prev {
            left: 0;
          }

          .next {
            right: 0;
          }

          .counter,
          .middle {
            margin-top: 0.8rem;
          }

          .middle .counter {
            margin-top: 0;
          }
        }
      `]}};X([l({type:Number})],L.prototype,"currentIndex",2);X([l({type:Number})],L.prototype,"totalImages",2);X([l({type:Boolean})],L.prototype,"hasViews",2);X([l({type:Boolean})],L.prototype,"galleryOpen",2);L=X([A("ia-imgview-controls"),D()],L);const me=2;function Ue(e,t,{width:i,height:s,tile:r,gap:n,caption:a=0}){const o=r+n,c=Math.max(1,Math.floor((i-n)/o)),p=t?e:Math.min(c,e),m=Math.ceil(e/Math.max(p,1)),S=p*o-n,b=o+a,x=m*b-n,I=Math.max(n,(i-S)/2),O=t?n:Math.max(n,(s-x)/2);return{columns:p,rows:m,pitch:o,rowPitch:b,startInline:I,startBlock:O,width:Math.max(i,S+2*n),height:t?r+a+2*n:Math.max(s,x+2*n)}}function Be(e,t,i,s,r,n){const a=t?i.startInline:i.startBlock,o=t?e:i.rows,c=t?1:i.columns,p=t?i.pitch:i.rowPitch,m=Math.max(0,Math.floor(n)||0),S=I=>Math.min(o-1,Math.max(0,I)),b=S(Math.floor((r-a)/p)-m),x=S(Math.floor((r+s-a)/p)+m);return{first:b*c,last:Math.min(e-1,(x+1)*c-1)}}const We=["single","filmstrip","grid"],ge=48,qe=4,se=192,Y=1;function q(e){const t=typeof e=="string"?e.split(/[\s,]+/):e;return We.filter(i=>t?.includes(i))}function Ve(e,t,i){const s=i>0?i:Y;return Math.floor(e*s/(t||1))}function H(e,t,i,s){const r=t?e:Math.floor(e/i.columns),n=t?i.startInline:i.startBlock,a=t?i.pitch:i.rowPitch;return n+r*a+s/2}function Xe(e,t,i,s,r,n,a){const o=H(e,i,s,r)-a;if(o>=0&&o<=n)return e;const c=i?s.startInline:s.startBlock,p=i?s.pitch:s.rowPitch,m=Math.floor((a+n/2-c)/p),S=Math.max(0,m)*(i?1:s.columns);return Math.min(t-1,S)}function je(e){const t=e.slice(e.lastIndexOf("/")+1),i=t.lastIndexOf(".");return(i>0?t.slice(0,i):t).replace(/[\s_]+/g," ").trim()||t}function pe({title:e,name:t}){return e?.trim()||je(t)}var He=Object.defineProperty,Ke=Object.getOwnPropertyDescriptor,y=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ke(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&He(t,i,r),r};let v=class extends _{constructor(){super(...arguments),this.images=[],this.currentIndex=0,this.strip=!1,this.showTitles=!1,this.overscan=me,this.minTileSize=ge,this.maxScale=Y,this.thumbnailSide=0,this.pixelRatio=window.devicePixelRatio,this.activeIndex=0,this.scrolled=0,this.failed=new Set,this.resizeObserver=new ResizeObserver(()=>this.measure()),this.watchPixelRatio=()=>{this.pixelRatioQuery?.removeEventListener("change",this.watchPixelRatio),this.pixelRatio=window.devicePixelRatio,this.pixelRatioQuery=window.matchMedia(`(resolution: ${this.pixelRatio}dppx)`),this.pixelRatioQuery.addEventListener("change",this.watchPixelRatio)}}connectedCallback(){super.connectedCallback(),this.observeSize(),this.watchPixelRatio()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect(),this.pixelRatioQuery?.removeEventListener("change",this.watchPixelRatio)}firstUpdated(){this.observeSize(),this.measure()}observeSize(){!this.probe||!this.captionProbe||(this.resizeObserver.observe(this),this.resizeObserver.observe(this.probe),this.resizeObserver.observe(this.captionProbe))}tileSizeFor(e){const{pixelRatio:t,maxScale:i,minTileSize:s}=this,r=Ve(e,t,i);return Math.max(r,s)}get maxTileSize(){return this.tileSizeFor(this.thumbnailSide||se)}applySizes(){const e=this.tileSize;if(e){const s=Math.max(e,this.minTileSize);this.style.setProperty("--tile-wanted--",`${s}px`)}else this.style.removeProperty("--tile-wanted--");const t=e?this.thumbnailSide&&this.maxTileSize:this.tileSizeFor(se);t?this.style.setProperty("--tile-max--",`${t}px`):this.style.removeProperty("--tile-max--");const i=(this.maxScale||Y)/this.pixelRatio;this.style.setProperty("--pixel-scale--",String(i))}reportRange(){if(!this.metrics)return;const e={min:this.minTileSize,max:this.maxTileSize,size:this.metrics.tile},t=this.range;t?.min===e.min&&t.max===e.max&&t.size===e.size||(this.range=e,this.dispatchEvent(new CustomEvent("tileRangeChanged",{detail:e})))}willUpdate(e){this.applySizes(),e.has("images")&&(this.anchor=void 0);const t=e.get("images"),i=e.has("images")&&(t?.length!==this.images.length||t[this.currentIndex]?.name!==this.images[this.currentIndex]?.name);(e.has("currentIndex")||i)&&(this.activeIndex=this.currentIndex,this.showCurrent())}updated(){this.reportRange();const e=this.pendingScroll,t=this.shadowRoot?.querySelector(".content");if(!e||!this.viewport||!t)return this.moveTiles();this.pendingScroll=void 0,this.scrollViewport(e),this.moveTiles()}moveTiles(){const e=this.movingFrom;this.movingFrom=void 0,e&&this.moveFrom(e,ce(this))}tileElement(e){return this.shadowRoot?.querySelector(`.tile[data-index="${e}"]`)??null}async ready(){for(await this.updateComplete,this.measure(),this.showCurrent(!1),this.requestUpdate();!await this.updateComplete;);}tileRects(){const e=this.shadowRoot?.querySelectorAll(".tile");return new Map(Array.from(e??[],t=>[Number(t.dataset.index),t.getBoundingClientRect()]))}moveFrom(e,{duration:t,easing:i}){if(!(e.size===0||P()))for(const s of this.tileRects().keys()){const r=this.tileElement(s);if(!r)continue;r.getAnimations().forEach(p=>p.cancel());const n=e.get(s),a=r.getBoundingClientRect(),o=n?{transformOrigin:"0 0",transform:ue(n,a)}:{opacity:0},c=n?{transformOrigin:"0 0",transform:"none"}:{};r.animate([o,c],{duration:t,easing:i})}}ratioOf(e){const t=this.tileElement(e)?.querySelector("img");if(t?.naturalHeight)return t.naturalWidth/t.naturalHeight}pictureRect(e,t){const i=this.tileElement(e),s=(i?.querySelector("img")??i)?.getBoundingClientRect();if(!(!s?.width||!t))return de(s,t)}measure(){const{offsetWidth:e=0,offsetHeight:t=0}=this.probe??{},i=this.viewport?.clientWidth??0,s=this.viewport?.clientHeight??0,r=this.captionProbe?.offsetHeight??0,n={width:i,height:s,tile:e,gap:t,caption:r};if(!i||!e||this.sameMetrics(n))return;const a=this.anchorPosition();this.noteResize(n.tile),this.metrics=n,a?this.holdStill(a):this.showCurrent(!1)}noteResize(e){this.metrics&&this.metrics.tile!==e&&(this.movingFrom=this.tileRects())}sameMetrics(e){const t=this.metrics;return t?.width===e.width&&t.height===e.height&&t.tile===e.tile&&t.gap===e.gap&&t.caption===e.caption}anchorPosition(){const e=this.layout;if(!e||!this.metrics)return;if(this.anchor)return this.anchor;const{tile:t}=this.metrics,i=Xe(this.currentIndex,this.images.length,this.strip,e,t,this.viewportLength,this.scrolled),s=H(i,this.strip,e,t);return this.anchor={index:i,offset:s-this.scrolled},this.anchor}holdStill({index:e,offset:t}){const i=this.layout;if(!i||!this.metrics)return;const s=H(e,this.strip,i,this.metrics.tile),r=this.strip?i.width:i.height,n=Math.max(0,r-this.viewportLength);this.scrolled=Math.max(0,Math.min(s-t,n)),this.scrollTarget=this.scrolled,this.pendingScroll="instant"}get layout(){if(this.metrics)return Ue(this.images.length,this.strip,this.metrics)}get tileLength(){const{tile:e=0,caption:t=0}=this.metrics??{};return this.strip?e:e+t}get viewportLength(){const{width:e=0,height:t=0}=this.metrics??{};return this.strip?e:t}centreOf(e,t){const i=this.strip?t.width:t.height,r=H(e,this.strip,t,this.tileLength)-this.viewportLength/2;return Math.max(0,Math.min(r,i-this.viewportLength))}showCurrent(e=!0){const t=this.layout;if(!t||this.images.length===0)return;const i=this.centreOf(this.currentIndex,t);this.anchor=void 0;const s=Math.abs(i-this.scrolled)<=this.viewportLength,r=!!this.shadowRoot?.querySelector(".content"),n=e&&r&&s&&!P();this.pendingScroll=n?"smooth":"instant",n||(this.scrolled=i)}get rtl(){return getComputedStyle(this).direction==="rtl"}scrollViewport(e){const t=this.layout;if(!t)return;const i=e==="smooth"?this.centreOf(this.currentIndex,t):this.scrolled;this.scrollTarget=i,this.strip?this.viewport?.scrollTo({left:this.rtl?-i:i,behavior:e}):this.viewport?.scrollTo({top:i,behavior:e})}onScroll(){const{scrollTop:e=0,scrollLeft:t=0}=this.viewport??{};this.scrolled=this.strip?Math.abs(t):e,Math.abs(this.scrolled-(this.scrollTarget??-1))>1&&(this.anchor=void 0,this.scrollTarget=void 0)}async focusCurrent(){await this.updateComplete,this.metrics||this.measure(),await this.focusTile(this.currentIndex)}async focusTile(e){this.activeIndex=e,await this.updateComplete,this.tileElement(e)?.focus({preventScroll:!0})}reveal(e){const t=this.layout;if(!t||!this.metrics)return;const{gap:i}=this.metrics,s=this.strip?e:Math.floor(e/t.columns),r=this.strip?t.startInline:t.startBlock,n=this.strip?t.pitch:t.rowPitch,a=r+s*n,o=a+this.tileLength+i-this.viewportLength,c=Math.min(Math.max(this.scrolled,o),a-i);this.scrolled=Math.max(0,c),this.anchor=void 0,this.pendingScroll="instant"}stepFor(e){const t=this.layout?.columns??1,i=this.rtl?-1:1,s={ArrowRight:i,ArrowLeft:-i,Home:-this.images.length,End:this.images.length};return this.strip||(s.ArrowUp=-t,s.ArrowDown=t),s[e]}onKeydown(e){if(e.altKey||e.ctrlKey||e.metaKey)return;const t=this.stepFor(e.key);if(t===void 0)return;e.preventDefault(),e.stopPropagation();const i=this.images.length-1;let s=this.activeIndex+t;e.key.startsWith("Arrow")&&(s<0||s>i)||(s=Math.max(0,Math.min(i,s)),this.reveal(s),this.focusTile(s))}select(e){this.activeIndex=e,this.dispatchEvent(new CustomEvent("thumbnailSelected",{detail:{index:e}}))}indicesToRender(e){const t=this.images.length;if(t===0)return[];const{first:i,last:s}=Be(t,this.strip,e,this.viewportLength,this.scrolled,this.overscan),r=Array.from({length:s-i+1},(a,o)=>i+o),n=this.activeIndex;return n>=0&&n<i&&r.unshift(n),n>s&&n<t&&r.push(n),r}onThumbnailLoad(e){const t=e.target,{naturalWidth:i,naturalHeight:s}=t;t.style.setProperty("--natural-width--",String(i)),t.style.setProperty("--natural-height--",String(s));const r=Math.max(i,s);r>this.thumbnailSide&&(this.thumbnailSide=r)}markFailed(e){this.failed.add(e),this.requestUpdate()}tileClass(e){return e===this.flyingIndex?"tile flying":"tile"}tileTemplate(e,t){const i=this.images[e],{thumbnail:s}=i,r=f(G`Image ${e+1} of ${this.images.length}`),n=this.strip?0:Math.floor(e/t.columns),a=this.strip?e:e%t.columns,{tile:o=0,caption:c=0}=this.metrics??{},p={width:`${o}px`,height:`${o+c}px`,insetInlineStart:`${t.startInline+a*t.pitch}px`,top:`${t.startBlock+n*t.rowPitch}px`},m=this.showTitles?pe(i):void 0;return h`<button
      type="button"
      class=${this.tileClass(e)}
      data-index=${e}
      style=${Q(p)}
      tabindex=${e===this.activeIndex?0:-1}
      aria-label=${`${r}: ${m??i.title??i.name}`}
      title=${m??d}
      aria-current=${e===this.currentIndex?"true":d}
      @click=${()=>this.select(e)}
    >
      ${s&&!this.failed.has(s)?V(s,h`<img
              src=${s}
              alt=""
              decoding="async"
              draggable="false"
              @load=${this.onThumbnailLoad}
              @error=${()=>this.markFailed(s)}
            />`):d}
      ${m?this.captionTemplate(m):d}
    </button>`}captionTemplate(e){return h`<span class="caption" aria-hidden="true">
      <span class="caption-text" dir="auto">${e}</span>
    </span>`}render(){const e=this.layout,t=e&&{width:this.strip?`${e.width}px`:"100%",height:`${e.height}px`};return h`
      <div
        class="viewport"
        role="group"
        aria-label=${f("Thumbnails")}
        @scroll=${this.onScroll}
        @keydown=${this.onKeydown}
      >
        ${e?h`<div class="content" style=${Q(t??{})}>
              ${we(this.indicesToRender(e),i=>i,i=>this.tileTemplate(i,e))}
            </div>`:d}
      </div>
      <div class="probe" aria-hidden="true"></div>
      <div class="caption-probe" aria-hidden="true"></div>
    `}static get styles(){return[N,C`
        :host {
          --tile-size--: var(--image-viewer-tile-size, 128px);
          --tile-effective--: min(
            var(--tile-wanted--, var(--tile-size--)),
            var(--tile-max--, 100000px)
          );
          --tile-gap--: var(--image-viewer-tile-gap, 8px);
          --tile-background--: var(
            --image-viewer-tile-background,
            rgba(255, 255, 255, 0.08)
          );
          --tile-marker--: var(
            --image-viewer-tile-marker-color,
            var(--true-white)
          );

          --caption-height--: 0px;
          --caption-font-size--: var(--image-viewer-caption-font-size, 12px);
          --caption-lines--: var(--image-viewer-caption-lines, 2);

          display: block;
          position: relative;
          width: 100%;
        }

        :host([show-titles]) {
          /* Whole pixels, so rows are placed where they're measured. */
          --caption-height--: calc(
            var(--caption-lines--) *
              round(var(--caption-font-size--) * 1.3, 1px) + 4px
          );
        }

        :host([strip]) {
          --tile-size--: var(--image-viewer-strip-tile-size, 80px);

          /* A tile, the gap on each side, and room for a scrollbar. */
          height: calc(
            var(--tile-effective--) + var(--caption-height--) + 2 *
              var(--tile-gap--) + 8px
          );
        }

        .viewport {
          width: 100%;
          height: 100%;
          overflow: hidden auto;
          overscroll-behavior: contain;
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
        }

        :host([strip]) .viewport {
          overflow: auto hidden;
        }

        .content {
          position: relative;
        }

        .tile {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0;
          border: 0;
          border-radius: 2px;
          background: var(--tile-background--);
          cursor: pointer;
          opacity: 0.8;
          -webkit-tap-highlight-color: transparent;
        }

        .tile img {
          display: block;
          width: 100%;
          height: calc(100% - var(--caption-height--));
          /* Keeps the title at the foot of a tile under a small thumbnail. */
          margin-block: auto;
          max-width: calc(
            var(--natural-width--, 192) * var(--pixel-scale--, 1) * 1px
          );
          max-height: calc(
            var(--natural-height--, 192) * var(--pixel-scale--, 1) * 1px
          );
          object-fit: contain;
          border-radius: inherit;
        }

        .caption {
          flex: none;
          box-sizing: border-box;
          width: 100%;
          height: var(--caption-height--);
          margin-top: auto;
          padding: 2px;
          overflow: hidden;
          color: var(--image-viewer-text-color, var(--true-white));
          font-size: var(--caption-font-size--);
          line-height: round(var(--caption-font-size--) * 1.3, 1px);
        }

        /*
         * Browsers centre a clamped line before adding its ellipsis, which
         * leaves it off centre. So the text is start-aligned in a box that
         * shrinks to it: one line sits in the middle, and wrapped lines share
         * an edge.
         */
        .caption-text {
          width: fit-content;
          margin-inline: auto;
          text-align: start;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: var(--caption-lines--);
          overflow: hidden;
          overflow-wrap: anywhere;
        }

        /* A focused tile gives its whole title the run of the tile. */
        .tile:focus-visible .caption {
          position: absolute;
          bottom: 0;
          height: auto;
          max-height: 100%;
          background: rgba(0, 0, 0, 0.85);
        }

        .tile:focus-visible .caption-text {
          text-align: center;
          -webkit-line-clamp: none;
        }

        .tile.flying img {
          visibility: hidden;
        }

        .tile:hover,
        .tile:focus-visible,
        .tile[aria-current] {
          opacity: 1;
        }

        .tile[aria-current] {
          box-shadow: 0 0 0 3px var(--tile-marker--);
        }

        .tile:focus-visible {
          outline: 2px solid var(--link-color);
          outline-offset: 4px;
        }

        .probe {
          position: absolute;
          visibility: hidden;
          pointer-events: none;
          width: var(--tile-effective--);
          height: var(--tile-gap--);
        }

        .caption-probe {
          position: absolute;
          visibility: hidden;
          pointer-events: none;
          width: 1px;
          height: var(--caption-height--);
        }

        @media (max-width: 600px) {
          :host {
            --tile-size--: var(--image-viewer-tile-size, 96px);
          }

          :host([strip]) {
            --tile-size--: var(--image-viewer-strip-tile-size, 64px);
          }
        }
      `]}};y([l({type:Array})],v.prototype,"images",2);y([l({type:Number})],v.prototype,"currentIndex",2);y([l({type:Boolean,reflect:!0})],v.prototype,"strip",2);y([l({type:Boolean,reflect:!0,attribute:"show-titles"})],v.prototype,"showTitles",2);y([l({type:Number})],v.prototype,"overscan",2);y([l({type:Number})],v.prototype,"tileSize",2);y([l({type:Number})],v.prototype,"minTileSize",2);y([l({type:Number})],v.prototype,"maxScale",2);y([l({attribute:!1})],v.prototype,"flyingIndex",2);y([w()],v.prototype,"thumbnailSide",2);y([w()],v.prototype,"pixelRatio",2);y([w()],v.prototype,"activeIndex",2);y([w()],v.prototype,"metrics",2);y([w()],v.prototype,"scrolled",2);y([M(".viewport")],v.prototype,"viewport",2);y([M(".probe")],v.prototype,"probe",2);y([M(".caption-probe")],v.prototype,"captionProbe",2);v=y([A("ia-imgview-thumbnails"),D()],v);var Ge=Object.defineProperty,Ye=Object.getOwnPropertyDescriptor,F=(e,t,i,s)=>{for(var r=s>1?void 0:s?Ye(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Ge(t,i,r),r};const re=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"];let E=class extends _{constructor(){super(...arguments),this.views=[],this.view="single",this.titleToggle=!1,this.showTitles=!1}async focusSelected(){await this.updateComplete,this.shadowRoot?.querySelector('[aria-checked="true"]')?.focus()}render(){return h`
      ${this.views.length>1?this.switcherTemplate:d}
      ${this.titleToggle?this.titleToggleTemplate:d}
      ${this.sliderTemplate}
    `}labelFor(e){return e==="grid"?f("Grid"):e==="filmstrip"?f("Filmstrip"):f("Single image")}get switcherTemplate(){const e={single:Se,filmstrip:ye,grid:be};return h`<div
      class="switcher"
      role="radiogroup"
      aria-label=${f("View")}
      @keydown=${this.onSwitcherKeydown}
    >
      ${this.views.map(t=>h`<button
            type="button"
            role="radio"
            data-view=${t}
            aria-checked=${t===this.view?"true":"false"}
            tabindex=${t===this.view?0:-1}
            aria-label=${this.labelFor(t)}
            title=${this.labelFor(t)}
            @click=${()=>this.select(t,!0)}
          >
            ${e[t]}
          </button>`)}
    </div>`}get titleToggleTemplate(){return h`<button
      type="button"
      class="titles"
      aria-pressed=${this.showTitles?"true":"false"}
      aria-label=${f("Show titles")}
      title=${f("Show titles")}
      @click=${()=>this.dispatchEvent(new CustomEvent("titlesToggled"))}
    >
      ${xe}
    </button>`}get sliderTemplate(){const e=this.tileRange;return this.view==="single"||!e||e.max<=e.min?d:h`<input
      type="range"
      class="size"
      aria-label=${f("Thumbnail size")}
      title=${f("Thumbnail size")}
      min=${e.min}
      max=${e.max}
      step=${qe}
      .value=${String(e.size)}
      @input=${this.onSize}
      @keydown=${this.onSizeKeydown}
    />`}select(e,t){this.dispatchEvent(new CustomEvent("viewSelected",{detail:{view:e,byPointer:t}}))}onSwitcherKeydown(e){if(e.altKey||e.ctrlKey||e.metaKey||!re.includes(e.key))return;e.preventDefault(),e.stopPropagation();const t=getComputedStyle(this).direction==="rtl"?-1:1,i={ArrowRight:t,ArrowLeft:-t,ArrowDown:1,ArrowUp:-1},s=this.views.length;let r=this.views.indexOf(this.view)+(i[e.key]??0);e.key==="Home"&&(r=0),e.key==="End"&&(r=s-1);const n=this.views[(r+s)%s];this.shadowRoot?.querySelector(`[data-view="${n}"]`)?.focus(),this.select(n,!1)}onSizeKeydown(e){re.includes(e.key)&&e.stopPropagation()}onSize(e){const t=Number(e.target.value);this.dispatchEvent(new CustomEvent("tileSizeInput",{detail:{size:t}}))}static get styles(){return[N,C`
        :host {
          /* Lets the switcher and slider wrap on their own around the counter. */
          display: contents;
          color: var(--image-viewer-text-color, var(--true-white));
        }

        .switcher {
          display: flex;
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 4px;
        }

        button {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          background: transparent;
          color: inherit;
          border: none;
          border-radius: 3px;
          cursor: pointer;
          font-size: 20px;
          opacity: 0.6;
        }

        button:hover {
          opacity: 1;
        }

        .titles {
          border: 1px solid rgba(255, 255, 255, 0.25);
        }

        button[aria-pressed='true'],
        button[aria-checked='true'] {
          opacity: 1;
          background: rgba(255, 255, 255, 0.22);
        }

        button:focus-visible,
        .size:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: -2px;
        }

        .size {
          width: var(--image-viewer-size-slider-width, 120px);
          /* Tall enough to take hold of with a finger. */
          height: 40px;
          margin: 0;
          appearance: none;
          background: transparent;
          /* The thumb is drawn in currentColor, which inputs don't inherit. */
          color: inherit;
          cursor: pointer;
        }

        /* Each engine's parts need a rule of their own. */
        .size::-webkit-slider-runnable-track {
          height: 4px;
          border-radius: 2px;
          background: rgba(255, 255, 255, 0.35);
        }

        .size::-moz-range-track {
          height: 4px;
          border-radius: 2px;
          background: rgba(255, 255, 255, 0.35);
        }

        .size::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          margin-top: -7px;
          border: none;
          border-radius: 50%;
          background: currentColor;
        }

        .size::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border: none;
          border-radius: 50%;
          background: currentColor;
        }
      `]}};F([l({type:Array})],E.prototype,"views",2);F([l({type:String})],E.prototype,"view",2);F([l({type:Boolean})],E.prototype,"titleToggle",2);F([l({type:Boolean})],E.prototype,"showTitles",2);F([l({attribute:!1})],E.prototype,"tileRange",2);E=F([A("ia-imgview-view-controls"),D()],E);var Ze=Object.defineProperty,Qe=Object.getOwnPropertyDescriptor,J=(e,t,i,s)=>{for(var r=s>1?void 0:s?Qe(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Ze(t,i,r),r};let Z=class extends _{constructor(){super(...arguments),this.waiting=!1}willUpdate(e){e.has("src")&&!this.waiting&&this.show()}show(){this.shown!==this.src&&(this.shown=this.src,this.waiting=!!this.src)}onSettled(){this.waiting=!1,this.show()}render(){return this.shown?h`<img
      src=${this.shown}
      alt=""
      draggable="false"
      @load=${this.onSettled}
      @error=${this.onSettled}
    />`:d}static get styles(){return C`
      :host {
        display: block;
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    `}};J([l({type:String})],Z.prototype,"src",2);J([w()],Z.prototype,"shown",2);Z=J([A("ia-imgview-scrub-preview")],Z);var Je=Object.defineProperty,et=Object.getOwnPropertyDescriptor,k=(e,t,i,s)=>{for(var r=s>1?void 0:s?et(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Je(t,i,r),r};const fe=300,ne=32,tt=10;let z=class extends _{constructor(){super(...arguments),this.images=[],this.value=0,this.settleMs=fe,this.width=0,this.cellWidth=ne,this.resizeObserver=new ResizeObserver(()=>this.measure())}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect(),clearTimeout(this.settleTimer),this.pointer=void 0,this.position=void 0}measure(){this.width=this.track?.clientWidth??0;const e=parseFloat(getComputedStyle(this).getPropertyValue("--image-viewer-scrubber-cell-width"));this.cellWidth=e>0?e:ne}willUpdate(e){e.has("value")&&this.pointer===void 0&&(this.position=void 0,clearTimeout(this.settleTimer))}stop(){clearTimeout(this.settleTimer),this.position=void 0}get index(){const e=this.images.length-1;return Math.min(this.position??this.value,e)}moveTo(e){const t=Math.max(0,Math.min(this.images.length-1,e));t!==this.index&&(this.position=t,this.report("scrubInput",t),clearTimeout(this.settleTimer),this.settleTimer=setTimeout(()=>this.settle(),this.settleMs))}settle(){clearTimeout(this.settleTimer),this.position!==void 0&&this.report("scrubChange",this.index)}report(e,t){this.dispatchEvent(new CustomEvent(e,{detail:{index:t}}))}get rtl(){return getComputedStyle(this).direction==="rtl"}indexAt(e){const t=this.track?.getBoundingClientRect();if(!t?.width)return this.index;const i=(e-t.left)/t.width,s=this.rtl?1-i:i;return Math.floor(s*this.images.length)}onPointerDown(e){if(!(e.button!==0||this.pointer!==void 0)){e.preventDefault(),this.pointer=e.pointerId;try{this.track?.setPointerCapture(e.pointerId)}catch{}this.track?.focus({preventScroll:!0}),this.moveTo(this.indexAt(e.clientX))}}onPointerMove(e){e.pointerId===this.pointer&&this.moveTo(this.indexAt(e.clientX))}onPointerEnd(e){e.pointerId===this.pointer&&(this.pointer=void 0,this.settle())}stepFor(e){const t=this.rtl?-1:1,i=this.images.length,s=Math.max(1,Math.round(i/tt));return{ArrowRight:t,ArrowLeft:-t,ArrowUp:1,ArrowDown:-1,PageUp:s,PageDown:-s,Home:-i,End:i}[e]}onKeydown(e){if(e.altKey||e.ctrlKey||e.metaKey)return;const t=this.stepFor(e.key);t!==void 0&&(e.preventDefault(),e.stopPropagation(),this.moveTo(this.index+t))}render(){const e=this.images.length,t=this.index,i=this.images[t],s=f(G`Image ${t+1} of ${e}`),r=i?.title??i?.name,n=e>1?t/(e-1):0;return h`<div
      class="track"
      role="slider"
      tabindex="0"
      aria-label=${f("Scrub through images")}
      aria-valuemin="1"
      aria-valuemax=${e}
      aria-valuenow=${t+1}
      aria-valuetext=${r?`${s}: ${r}`:s}
      @pointerdown=${this.onPointerDown}
      @pointermove=${this.onPointerMove}
      @pointerup=${this.onPointerEnd}
      @pointercancel=${this.onPointerEnd}
      @lostpointercapture=${this.onPointerEnd}
      @keydown=${this.onKeydown}
    >
      <div class="cells" aria-hidden="true">
        ${Re(e,this.width/this.cellWidth).map(a=>{const o=this.images[a].thumbnail;return h`<span class="cell">
            ${o?h`<img src=${o} alt="" draggable="false" />`:""}
          </span>`})}
      </div>
      <div
        class="marker-rail"
        aria-hidden="true"
        style=${Q({transform:`translateX(${(this.rtl?-n:n)*100}%)`})}
      >
        <div class="marker"></div>
      </div>
    </div>`}static get styles(){return[N,C`
        :host {
          --marker-width--: var(--image-viewer-scrubber-marker-width, 6px);

          display: block;
          height: var(--image-viewer-scrubber-height, 44px);
        }

        .track {
          position: relative;
          height: 100%;
          /* The marker's rail moves past the end, which mustn't widen the page. */
          overflow: hidden;
          cursor: pointer;
          /* Dragging along it is never a scroll. */
          touch-action: none;
          user-select: none;
          -webkit-user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .track:focus-visible {
          outline: 2px solid var(--link-color);
          outline-offset: 2px;
        }

        .cells {
          display: flex;
          height: 100%;
          overflow: hidden;
          border-radius: 2px;
          opacity: 0.6;
        }

        .cell {
          flex: 1 1 0;
          min-width: 0;
          background: rgba(255, 255, 255, 0.08);
        }

        .cell img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }

        /* As wide as the track less the marker, so a percentage spans it. */
        .marker-rail {
          position: absolute;
          top: 0;
          bottom: 0;
          inset-inline-start: 0;
          width: calc(100% - var(--marker-width--));
          pointer-events: none;
        }

        .marker {
          width: var(--marker-width--);
          height: 100%;
          border-radius: 2px;
          background: var(--image-viewer-tile-marker-color, var(--true-white));
          box-shadow: 0 0 4px rgba(0, 0, 0, 0.8);
        }
      `]}};k([l({type:Array})],z.prototype,"images",2);k([l({type:Number})],z.prototype,"value",2);k([l({type:Number})],z.prototype,"settleMs",2);k([w()],z.prototype,"position",2);k([w()],z.prototype,"width",2);k([w()],z.prototype,"cellWidth",2);k([M(".track")],z.prototype,"track",2);z=k([A("ia-imgview-scrubber"),D()],z);const it=C`
  .flight {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
  }

  .flight img {
    position: absolute;
    transform-origin: 0 0;
    object-fit: contain;
    will-change: transform, opacity;
  }

  .slide-track.settling > * {
    pointer-events: none;
  }

  .viewer[data-flying] .slide-track,
  .image-area[data-scrubbing] .slide-track {
    opacity: 0;
  }

  .close {
    position: absolute;
    top: 4px;
    inset-inline-end: 4px;
    z-index: 3;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    color: var(--image-viewer-text-color, var(--true-white));
    font-size: 16px;
    cursor: pointer;
  }

  .close:focus-visible {
    outline: 2px solid rgba(255, 255, 255, 0.8);
    outline-offset: -2px;
  }

  ia-imgview-scrubber {
    flex: none;
    align-self: stretch;
    margin: 0.8rem 1.2rem 0;
  }

  @media (min-width: 890px) {
    /* Clear of the full-height previous and next buttons. */
    .close {
      inset-inline-end: 64px;
    }

    ia-imgview-scrubber {
      margin-inline: 64px;
    }
  }
`;class st{constructor(t){this.generation=0,this.host=t,t.addController(this)}hostDisconnected(){this.cancel()}find(t){return this.host.shadowRoot?.querySelector(t)??null}get thumbnails(){return this.find("ia-imgview-thumbnails")}get slide(){return this.find(".slide-track ia-imgview-slide")}async run(t,i){const s=this.capture(i);this.cancel(),t();const r=this.generation;return await this.host.updateComplete,await this.thumbnails?.ready(),await this.settleControls(),await this.slide?.updateComplete,r!==this.generation?!1:(this.animate(s),!0)}async settleControls(){this.thumbnails&&(await this.host.updateComplete,await this.find("ia-imgview-view-controls")?.updateComplete,await this.thumbnails?.ready())}animate(t){const i=this.find(".viewer");if(!i)return;const s=ce(this.host);if(P())return this.fadeIn(s);this.thumbnails?.moveFrom(t.tiles,s),this.fly(i,t,s)||this.fadeIn(s)}cancel(){this.generation++,this.flyer?.remove(),this.flyer=void 0,this.find(".viewer")?.removeAttribute("data-flying");const t=this.thumbnails;t&&(t.flyingIndex=void 0)}capture(t){const i=this.thumbnails?.tileRects()??new Map,s=t??this.host.currentIndex,r=t===void 0?this.flyer:void 0;if(r){const c=r.getBoundingClientRect();return{picture:c,ratio:c.width/c.height,tiles:i}}const n=t!==void 0||this.host.galleryOpen,a=n?this.thumbnails?.ratioOf(s):this.slide?.pictureRatio;return{picture:n?this.thumbnails?.pictureRect(s,a):this.slide?.pictureRect(a),ratio:a,tiles:i}}fadeIn({fade:t}){(this.host.galleryOpen?this.thumbnails:this.find(".image-area"))?.animate([{opacity:0},{opacity:1}],{duration:t})}fly(t,{picture:i,ratio:s},r){const{currentIndex:n,galleryOpen:a,images:o}=this.host,c=o[n]?.thumbnail,p=this.find(".flight");if(!c||!i||!s||!p)return!1;const m=a?this.thumbnails?.pictureRect(n,s):this.slide?.pictureRect(s);if(!m)return!1;const S=p.getBoundingClientRect(),b=document.createElement("img");b.alt="",b.src=c,Object.assign(b.style,{left:`${m.left-S.left}px`,top:`${m.top-S.top}px`,width:`${m.width}px`,height:`${m.height}px`}),p.append(b),this.flyer=b,a||t.setAttribute("data-flying","");const x=this.thumbnails;return x&&a&&(x.flyingIndex=n),a&&x?.animate([{opacity:0},{opacity:1}],r.duration),this.land(b,ue(i,m),r),!0}async land(t,i,{duration:s,easing:r,fade:n}){if(await t.animate([{transform:i},{transform:"none"}],{duration:s,easing:r,fill:"both"}).finished,this.flyer!==t)return;this.find(".viewer")?.removeAttribute("data-flying");const o=this.thumbnails;o&&(o.flyingIndex=void 0),await t.animate([{opacity:1},{opacity:0}],{duration:n,fill:"forwards"}).finished,this.flyer===t&&(t.remove(),this.flyer=void 0)}}const ve="ia-image-viewer-settings",ae=e=>typeof e=="number"&&e>0&&Number.isFinite(e)?e:void 0;function rt(){try{const e=JSON.parse(window.localStorage.getItem(ve)??"{}");return{view:q(String(e.view))[0],gridTileSize:ae(e.gridTileSize),filmstripTileSize:ae(e.filmstripTileSize),titles:typeof e.titles=="boolean"?e.titles:void 0}}catch{return{}}}function nt(e){try{window.localStorage.setItem(ve,JSON.stringify(e))}catch{}}class at{constructor(t){this.settings={},this.read=!1,this.viewRestored=!1,this.titlesRestored=!1,this.onTileRange=i=>{this.range=i.detail,this.host.requestUpdate()},this.host=t,t.addController(this)}get offered(){if(this.host.imageCount<2)return[];const t=q(this.host.views),i=t.length?t:q(this.askedView);return i.join()==="grid"?["single","grid"]:i}get fluid(){return this.offered.some(t=>t!=="single")}get closeTo(){const{active:t,cameFrom:i}=this;if(!(t==="grid"||i===t))return i&&this.offered.includes(i)?i:void 0}get titlesOffered(){return this.host.titleToggle&&this.host.imageCount>1}get active(){const{offered:t}=this;if(!t.length)return"single";const{view:i}=this.host;return i&&t.includes(i)?i:q(this.host.views)[0]??t[0]}get askedView(){return this.host.view===this.written?this.asked:this.host.view}show(t){this.asked=this.askedView,this.written=t,this.host.view=t}get tileSize(){return this.active==="grid"?this.settings.gridTileSize:this.settings.filmstripTileSize}get besidesGrid(){const t=this.offered.filter(s=>s!=="grid"),i=this.lastBesidesGrid;return i&&t.includes(i)?i:t[0]}hostUpdate(){this.restore();const{active:t}=this;t!==this.seen&&(this.cameFrom=void 0),this.seen=t,t!=="grid"&&(this.lastBesidesGrid=t)}restore(){const{offered:t,titlesOffered:i,host:s}=this;if(s.noStoredSettings||!(t.length||i))return;this.read||(this.read=!0,this.settings=rt());const{view:r,titles:n}=this.settings;!this.titlesRestored&&i&&(this.titlesRestored=!0,n!==void 0&&(s.showTitles=n)),!this.viewRestored&&t.length&&(this.viewRestored=!0,r&&t.includes(r)&&this.show(r))}remember(t){this.settings={...this.settings,...t},!this.host.noStoredSettings&&nt(this.settings)}select(t){const i=this.active;t!==i&&(this.noteCameFrom(i,t),this.seen=t,this.range=void 0,this.show(t),this.remember({view:t}),this.host.dispatchEvent(new CustomEvent("viewChanged",{detail:{view:t}})))}noteCameFrom(t,i){i==="grid"||i===this.cameFrom?this.cameFrom=void 0:t==="grid"?this.cameFrom=t:i==="single"?this.cameFrom=t:this.cameFrom!=="grid"&&(this.cameFrom=void 0)}toggleTitles(){const t=!this.host.showTitles;this.host.showTitles=t,this.remember({titles:t}),this.host.dispatchEvent(new CustomEvent("titlesChanged",{detail:{showTitles:t}}))}setTileSize(t){this.remember(this.active==="grid"?{gridTileSize:t}:{filmstripTileSize:t}),this.host.requestUpdate()}}const ot=500,oe=500;class lt{constructor(t){this.held=new Map,this.arrived=new Set,this.queue=[],this.onEnd=t}has(t){return this.arrived.has(t)}requested(t){return this.arrived.has(t)||this.held.has(t)}show(t){this.request(t,!1)}preload(t){this.stopWaiting(),!ht()&&(this.queue=t,this.timer=setTimeout(()=>{this.timer=void 0,this.loadNext()},ot))}keepOnly(t){this.stopWaiting(),this.queue=[];const i=new Set(t);for(const s of[...this.held.keys()])i.has(s)||this.drop(s,"canceled")}giveUp(t,i){this.queue=this.queue.filter(s=>s.url!==t),this.drop(t,i),this.loadNext()}clear(){this.keepOnly([])}request(t,i){if(this.held.has(t.url))return;const s=new Image,r={...t,element:s,preload:i,startedAt:performance.now(),pending:!this.arrived.has(t.url)};s.onload=()=>{this.arrived.add(t.url),this.settle(r,"loaded"),this.loadNext()},s.onerror=()=>{this.giveUp(t.url,"failed")},this.held.set(t.url,r),s.src=t.url}settle(t,i){if(!t.pending)return;t.pending=!1;const{image:s,preload:r,startedAt:n}=t;this.onEnd({image:s,preload:r,outcome:i,durationMs:performance.now()-n})}drop(t,i){const s=this.held.get(t);s&&(this.held.delete(t),s.element.onload=s.element.onerror=null,s.pending&&s.element.removeAttribute("src"),this.settle(s,i))}stopWaiting(){clearTimeout(this.timer),this.timer=void 0}loadNext(){if(this.timer!==void 0||[...this.held.values()].some(i=>i.pending))return;const t=this.queue.find(i=>!this.held.has(i.url));t&&this.request(t,!0)}}function ht(){const{connection:e}=navigator;return!!e?.saveData}var ct=Object.defineProperty,dt=Object.getOwnPropertyDescriptor,g=(e,t,i,s)=>{for(var r=s>1?void 0:s?dt(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&ct(t,i,r),r};let u=class extends _{constructor(){super(...arguments),this.images=[],this.largeImageBytes=R,this.screenSizeTimeoutMs=le,this.screenSizePreloadCount=1,this.showTitles=!1,this.titleToggle=!1,this.noStoredSettings=!1,this.minTileSize=ge,this.thumbnailMaxScale=Y,this.galleryOverscan=me,this.scrubSettleMs=fe,this.viewState=new at(this),this.transitions=new st(this),this.failedScreenSizes=new Set,this.screenSizeLoader=new lt(e=>{const{screenSizeUrl:t}=e.image;e.outcome==="canceled"&&t&&this.unaskedCopies.add(t),this.dispatchEvent(new CustomEvent("screenSizeRequestEnded",{detail:e}))}),this.unaskedCopies=new Set,this.direction="next",this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.loadedUrls=new Set,this.noticeReady=!1,this.preloadPendingIndex=null,this.requestedThumbnails=new Set,this.gestures=new Ae(this)}get galleryOpen(){return this.viewState.active==="grid"}get fluid(){return this.viewState.fluid}get closable(){return!!this.viewState.closeTo}renderNow(){this.performUpdate()}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if((e.has("currentIndex")||e.has("images"))&&(this.failedOnScreen=void 0),e.has("view")&&this.endScrub(),e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.isNewTarget(e)&&this.endScrub(),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}else e.has("largeImageBytes")&&this.preloadAroundIndex(this.slideTarget??this.currentIndex)}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const r=this.images.findIndex(n=>n.name===this.currentImageName);if(r>=0)return r}const i=t?.[this.currentIndex]?.name;if(i){const r=this.images.findIndex(n=>n.name===i);if(r>=0)return r}const s=this.currentImageName?this.images.findIndex(r=>r.name===this.currentImageName):-1;return s>=0?s:0}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected||(this.releaseHeldCopy(),this.screenSizeLoader.clear(),this.unaskedCopies.clear(),this.requestUpdate())})}updated(){this.images.length===0?this.noticeReady=!1:this.noticeReady||requestAnimationFrame(()=>{this.noticeReady=!0,this.updateNotice()})}updateNotice(){this.gestures.dragging||this.requestUpdate()}render(){if(this.images.length===0)return d;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,s={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},r=(this.currentIndex-1+this.images.length)%this.images.length,n=(this.currentIndex+1)%this.images.length,a=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,o=e?this.images[r]:a,c=e?this.images[n]:a,p=e||a!==null&&this.slideDirection==="prev",m=e||a!==null&&this.slideDirection==="next",S=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex,b=this.scrubIndex??S,{offered:x,active:I,titlesOffered:O}=this.viewState,U=x.length>0||O,j=this.showTitles&&I!=="grid";return h`
      <div
        class=${K({viewer:!0,"has-filmstrip":I==="filmstrip"})}
        @keydown=${this.onViewerKeydown}
      >
        <div class="stage">
          <div
            class="image-area"
            ?data-covered=${this.galleryOpen}
            ?data-scrubbing=${this.scrubIndex!==void 0}
          >
            ${this.wrapEdge?h`<div
                  class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                  @animationend=${this.onWrapGlowEnd}
                ></div>`:d}
            ${this.largeImageNoticeTemplate}
            ${V(this.slideGeneration,h`<div
                class=${K(s)}
                @animationend=${this.onSlideEnd}
                @imageLoaded=${this.onImageLoaded}
                @imageFailed=${this.onImageFailed}
                @screenSizeFailed=${this.onScreenSizeFailed}
                @imageActivated=${this.onImageActivated}
              >
                ${p&&o?this.slideTemplate(o,!0):d}
                ${this.slideTemplate(t)}
                ${m&&c?this.slideTemplate(c,!0):d}
              </div>`)}
            ${this.scrubPreviewTemplate} ${this.closeButtonTemplate}
          </div>
          ${I==="grid"?this.thumbnailsTemplate(S):d}
          ${j?this.captionTemplate(b):d}
          ${this.fluid&&I==="single"?this.scrubberTemplate(S):d}
          ${i?h`
                <ia-imgview-controls
                  .currentIndex=${b}
                  .totalImages=${this.images.length}
                  .hasViews=${U}
                  .galleryOpen=${I==="grid"}
                  @showPrevious=${this.showPrevious}
                  @showNext=${this.showNext}
                >
                  ${U?this.viewControlsTemplate:d}
                </ia-imgview-controls>
              `:d}
        </div>
        ${I==="filmstrip"?this.thumbnailsTemplate(S,!0):d}
        ${this.announcementTemplate}
        <div class="flight" aria-hidden="true"></div>
      </div>
    `}thumbnailsTemplate(e,t=!1){return h`<ia-imgview-thumbnails
      ?strip=${t}
      .images=${this.images}
      .currentIndex=${e}
      .showTitles=${this.showTitles}
      .overscan=${this.galleryOverscan}
      .tileSize=${this.viewState.tileSize}
      .minTileSize=${this.minTileSize}
      .maxScale=${this.thumbnailMaxScale}
      @thumbnailSelected=${this.onThumbnailSelected}
      @tileRangeChanged=${this.viewState.onTileRange}
    ></ia-imgview-thumbnails>`}get closeButtonTemplate(){const e=this.viewState.closeTo;if(!e)return d;const t=e==="grid"?f("Back to grid"):f("Back to filmstrip");return h`<button
      type="button"
      class="close"
      aria-label=${t}
      title=${t}
      @click=${this.closeImage}
    >
      ${Te}
    </button>`}scrubberTemplate(e){return h`<ia-imgview-scrubber
      .images=${this.images}
      .value=${e}
      .settleMs=${this.scrubSettleMs}
      @scrubInput=${this.onScrubInput}
      @scrubChange=${this.onScrubChange}
    ></ia-imgview-scrubber>`}get scrubPreviewTemplate(){return this.scrubIndex===void 0?d:h`<ia-imgview-scrub-preview
      .src=${this.images[this.scrubIndex]?.thumbnail}
    ></ia-imgview-scrub-preview>`}endScrub(){this.shadowRoot?.querySelector("ia-imgview-scrubber")?.stop(),this.scrubIndex!==void 0&&(this.scrubIndex=void 0,this.preloadAroundIndex(this.currentIndex))}isNewTarget(e){const t=e.get("images");if(t&&t.length!==this.images.length)return!0;const i=(t??this.images)[this.currentIndex]?.name,r=e.has("currentImageName")&&this.currentImageName||this.images[this.currentIndex]?.name;return i!==r}finishSlide(){return!this.animating||this.slideTarget===null?!1:(this.currentIndex=this.slideTarget,this.slideGeneration++,this.settleAtCurrentIndex(),this.performUpdate(),!0)}onScrubInput(e){this.transitions.cancel(),this.finishSlide(),this.preloadPendingIndex=null,this.releaseHeldCopy(),this.scrubIndex=e.detail.index}onScrubChange(e){const{index:t}=e.detail;t===this.currentIndex?this.preloadAroundIndex(t):this.images[t]&&this.showImageAt(t),this.scrubIndex=void 0}async closeImage(){const e=this.viewState.closeTo;if(!e)return;await this.changeView(()=>this.viewState.select(e))&&await this.thumbnails?.focusCurrent()}get currentSlide(){return this.shadowRoot?.querySelector(".slide-track ia-imgview-slide")??null}get thumbnails(){return this.shadowRoot?.querySelector("ia-imgview-thumbnails")??null}async changeView(e,t){return this.endScrub(),this.fluid?(this.finishSlide()&&await this.currentSlide?.updateComplete,this.transitions.run(e,t)):(e(),await this.updateComplete,!0)}get viewControlsTemplate(){return h`<ia-imgview-view-controls
      slot="views"
      .views=${this.viewState.offered}
      .view=${this.viewState.active}
      .tileRange=${this.viewState.range}
      .titleToggle=${this.viewState.titlesOffered}
      .showTitles=${this.showTitles}
      @titlesToggled=${()=>this.viewState.toggleTitles()}
      @viewSelected=${this.onViewSelected}
      @tileSizeInput=${this.onTileSizeInput}
    ></ia-imgview-view-controls>`}captionTemplate(e){const t=pe(this.images[e]);return h`<p class="image-title" dir="auto" tabindex="0" title=${t}>
      ${t}
    </p>`}async onViewSelected(e){const{view:t,byPointer:i}=e.detail;t===this.viewState.active||!await this.changeView(()=>this.viewState.select(t))||t!=="grid"||!i||await this.thumbnails?.focusCurrent()}onTileSizeInput(e){this.viewState.setTileSize(e.detail.size)}async closeGallery(){const e=this.viewState.besidesGrid;!e||!await this.changeView(()=>this.viewState.select(e))||await this.shadowRoot?.querySelector("ia-imgview-view-controls")?.focusSelected()}onViewerKeydown(e){e.key==="Escape"&&(!this.galleryOpen&&!this.closable||(e.preventDefault(),e.stopPropagation(),this.galleryOpen?this.closeGallery():this.closeImage()))}async onThumbnailSelected(e){const{index:t}=e.detail,i=this.galleryOpen?this.viewState.besidesGrid:void 0;!await this.changeView(()=>{this.showImageAt(t),i&&this.viewState.select(i)},t)||!i||this.shadowRoot?.querySelector(".close")?.focus()}showImageAt(e){!this.animating&&e===this.currentIndex||(this.animating&&this.slideGeneration++,this.direction=e<this.currentIndex?"prev":"next",this.currentIndex=e,this.settleAtCurrentIndex())}slideTemplate(e,t=!1){return h`<ia-imgview-slide
      .image=${e}
      .thumbnailOnly=${t?this.shouldHoldBack(e):this.isHeld(e)}
      .largeImageBytes=${this.largeImageBytes}
      .skipScreenSize=${this.failedScreenSizes.has(e.url)}
      .screenSizeTimeoutMs=${this.screenSizeTimeoutMs}
    ></ia-imgview-slide>`}shouldHoldBack(e){const t=this.screenSizeCopy(e);return t&&this.screenSizeLoader.has(t)?!1:W(e,this.largeImageBytes)&&!this.loadedUrls.has(e.url)}isHeld(e){const t=this.screenSizeCopy(e);return!!t&&this.unaskedCopies.has(t)&&!this.screenSizeLoader.requested(t)}holdWhileFlipping(e){if(this.movedTo?.url===e.url)return;const t=performance.now(),i=!!this.movedTo&&t-this.movedTo.at<oe;this.movedTo={url:e.url,at:this.movedTo?t:-1/0},this.releaseHeldCopy();const s=this.screenSizeCopy(e);!i||!s||this.screenSizeLoader.requested(s)||(this.heldCopy=s,this.unaskedCopies.add(s),this.holdTimer=setTimeout(()=>{this.releaseHeldCopy(),this.askForCopy(s,e),this.updateNotice()},oe))}askForCopy(e,t){this.unaskedCopies.delete(e),this.screenSizeLoader.show({url:e,image:t})}releaseHeldCopy(){clearTimeout(this.holdTimer),this.heldCopy=void 0}screenSizeCopy(e){if(!this.failedScreenSizes.has(e.url))return he(e,this.largeImageBytes)}onScreenSizeFailed(e){const{image:t,reason:i}=e.detail;this.failedScreenSizes.add(t.url),t.screenSizeUrl&&this.screenSizeLoader.giveUp(t.screenSizeUrl,i),this.updateNotice()}get largeImageNoticeTemplate(){const e=this.images[this.currentIndex],t=this.noticeReady&&!this.animating&&this.shouldHoldBack(e)&&!this.screenSizeCopy(e)&&e.url!==this.failedOnScreen,i=Math.max(1,Math.round((e.fileSize??0)/1e6));return h`<div class="large-image-notice" role="status">
      ${t?V(e.url,h`<p>
              ${f(G`This is a large image (${i} MB), so it may take a while to load.`)}
            </p>`):d}
    </div>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=f(G`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return h`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.loadedUrls.add(e.detail.image.url),this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}noteResolved(e){this.resolvedUrls.add(e.url),W(e,this.largeImageBytes)&&this.updateNotice();const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;t.url===this.currentImage?.url&&(this.failedOnScreen=t.url),this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.thumbnailOnly=this.shouldHoldBack(e)||this.isHeld(e),t.largeImageBytes=this.largeImageBytes,t.skipScreenSize=this.failedScreenSizes.has(e.url),t.screenSizeTimeoutMs=this.screenSizeTimeoutMs,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.direction=t,this.preloadAroundIndex(e),P()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.direction=e,this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!P()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){this.transitions.cancel(),this.endScrub(),!(!this.animating||this.slideTarget===null)&&(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return this.loadScreenSizeAt(e);const t=this.images[e]?.url;t!==void 0&&(this.preloadThumbnails(e),this.loadScreenSizeAt(e),this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}neighboursOf(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;return[this.images[t],this.images[i]]}preloadThumbnails(e){for(const{thumbnail:t}of this.neighboursOf(e)){if(!t||this.requestedThumbnails.has(t))continue;this.requestedThumbnails.add(t);const i=new Image;i.src=t}}loadScreenSizeAt(e){if(this.images.length===0)return this.releaseHeldCopy(),this.screenSizeLoader.clear();const t=this.images[e];t&&this.holdWhileFlipping(t);const i=t&&this.screenSizeCopy(t);this.screenSizeLoader.keepOnly([i,...this.screenSizeCopiesAround(e).map(s=>s.url)]),i&&i!==this.heldCopy&&this.askForCopy(i,t)}screenSizeCopiesAround(e){const t=Math.max(0,Math.floor(this.screenSizePreloadCount)||0),i=this.images.length,s=Array.from({length:t},(a,o)=>o+1),r=this.direction==="next"?1:-1,n=[r,-r].flatMap(a=>s.map(o=>((e+a*o)%i+i)%i));return[...new Set(n)].filter(a=>a!==e).flatMap(a=>{const o=this.images[a],c=this.screenSizeCopy(o);return c?[{url:c,image:o}]:[]})}preloadNeighbours(e){this.screenSizeLoader.preload(this.screenSizeCopiesAround(e));for(const t of this.neighboursOf(e)){if(W(t,this.largeImageBytes))continue;const i=new Image;i.src=t.url}}static get styles(){return[N,it,C`
        :host {
          --image-viewer-slide-duration--: var(
            --image-viewer-slide-duration,
            500ms
          );
          --image-viewer-glow-color--: var(
            --image-viewer-glow-color,
            rgba(255, 255, 255, 0.25)
          );
          /*
           * Size and placement are the host's business, set with ordinary CSS
           * on the element. These are only defaults for a host that sets
           * neither; a rule in the outer tree beats them.
           */
          display: block;
          height: 100%;
          margin: 0 auto;
        }

        .image-area[data-covered] {
          display: none;
        }

        ia-imgview-thumbnails {
          flex: 1;
          min-height: 0;
        }

        ia-imgview-thumbnails[strip] {
          flex: none;
          margin-top: 0.8rem;
        }

        /* Only there to keep the full-height buttons off the filmstrip. */
        .stage {
          display: contents;
        }

        .has-filmstrip .stage {
          position: relative;
          flex: 1;
          min-height: 0;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .viewer {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .image-area {
          position: relative;
          flex: 1;
          min-height: 0;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          touch-action: pan-y pinch-zoom;
        }

        .image-title {
          --title-line--: 1.4em;

          /* Shrinks to a short title, which centres it. */
          flex: none;
          box-sizing: content-box;
          height: calc(2 * var(--title-line--));
          margin: 0.4rem 1.6rem 0;
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          color: var(--image-viewer-text-color, var(--true-white));
          font-size: var(--image-viewer-title-font-size, 14px);
          line-height: var(--title-line--);
          /* Centring would push a clamped line's ellipsis off centre. */
          text-align: start;
          overflow-wrap: anywhere;
        }

        /* The picture gives up the room, so it's never covered. */
        .image-title:focus {
          display: block;
          height: auto;
          max-height: calc(6 * var(--title-line--));
          overflow-y: auto;
          text-align: center;
          -webkit-line-clamp: none;
        }

        @media (min-width: 890px) {
          /* Clear of the full-height previous and next buttons. */
          .image-title {
            margin-inline: 64px;
          }
        }

        .large-image-notice {
          position: absolute;
          left: 0;
          right: 0;
          top: 1rem;
          z-index: 1;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }

        .large-image-notice p {
          margin: 0 1.6rem;
          padding: 0.6rem 1.2rem;
          border-radius: 4px;
          background: rgba(0, 0, 0, 0.75);
          color: var(--image-viewer-text-color, var(--true-white));
          font-size: 1.4rem;
          text-align: center;
        }

        .wrap-glow {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 100px;
          pointer-events: none;
          z-index: 2;
          animation: glow-fade 700ms ease-out both;
        }

        .glow-start {
          left: 0;
          background: linear-gradient(
            to right,
            var(--image-viewer-glow-color--),
            transparent
          );
        }

        .glow-end {
          right: 0;
          background: linear-gradient(
            to left,
            var(--image-viewer-glow-color--),
            transparent
          );
        }

        @keyframes glow-fade {
          0% {
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        .slide-track {
          display: flex;
          width: 100%;
          height: 100%;
          flex-shrink: 0;
        }

        @keyframes slide-next {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }

        @keyframes slide-prev {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }

        .slide-track.dragging {
          transform: translateX(-100%);
        }

        .slide-track.sliding-next {
          animation: slide-next var(--image-viewer-slide-duration--) ease-in-out
            both;
        }

        .slide-track.sliding-prev {
          animation: slide-prev var(--image-viewer-slide-duration--) ease-in-out
            both;
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          border: 0;
          overflow: hidden;
          white-space: nowrap;
          clip-path: inset(50%);
        }
      `]}};g([l({type:Array})],u.prototype,"images",2);g([l({type:String})],u.prototype,"currentImageName",2);g([l({attribute:"large-image-bytes",converter:e=>e?.trim()?Number(e):R})],u.prototype,"largeImageBytes",2);g([l({type:Number,attribute:"screen-size-timeout-ms"})],u.prototype,"screenSizeTimeoutMs",2);g([l({type:Number,attribute:"screen-size-preload-count"})],u.prototype,"screenSizePreloadCount",2);g([l({converter:e=>q(e)})],u.prototype,"views",2);g([l({type:String})],u.prototype,"view",2);g([l({type:Boolean,attribute:"show-titles"})],u.prototype,"showTitles",2);g([l({type:Boolean,attribute:"title-toggle"})],u.prototype,"titleToggle",2);g([l({type:Boolean,attribute:"no-stored-settings"})],u.prototype,"noStoredSettings",2);g([l({type:Number,attribute:"min-tile-size"})],u.prototype,"minTileSize",2);g([l({type:Number,attribute:"thumbnail-max-scale"})],u.prototype,"thumbnailMaxScale",2);g([l({type:Number,attribute:"gallery-overscan"})],u.prototype,"galleryOverscan",2);g([l({type:Number,attribute:"scrub-settle-ms"})],u.prototype,"scrubSettleMs",2);g([w()],u.prototype,"scrubIndex",2);g([M(".image-area")],u.prototype,"imageArea",2);g([M(".slide-track")],u.prototype,"slideTrack",2);g([w()],u.prototype,"currentIndex",2);g([w()],u.prototype,"animating",2);g([w()],u.prototype,"slideGeneration",2);g([w()],u.prototype,"wrapEdge",2);u=g([A("ia-image-viewer"),D()],u);const vt=Object.freeze(Object.defineProperty({__proto__:null,get IAImageViewer(){return u}},Symbol.toStringTag,{value:"Module"}));export{We as I,R as L,ge as M,Y as T,_e as a,vt as i,q as p};
