import{r as S,n as o,e as M,c as P,i as R,A as c,u as q,b as h,m as w,t as N,a as D,s as j,x as oe}from"./index-C8kUUsmS.js";import{i as L}from"./keyed-CP09Tor4.js";import{l as F}from"./localized-decorator-CRCO1Rrd.js";import{o as K}from"./style-map-Bv7Oy36d.js";import{_ as le,a as he,b as ce,c as de}from"./titles-BeKf3vXh.js";function X(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const ue=30,me=.25,pe=.3,Y=300,ge=200,fe=80,ve=300,we=10;class be{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1)return;this.host.settleIfAnimating();const s=i.touches[0];this.touchStartX=s.clientX,this.touchStartY=s.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;const s=i.touches[0].clientX-this.touchStartX,r=i.touches[0].clientY-this.touchStartY,n=Math.abs(s)>Math.abs(r)&&Math.abs(s)>we;!this.swiping&&n&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=s,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const s=i.changedTouches[0].clientX-this.touchStartX,r=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const n=this.host.slideTrack,a=this.host.imageArea;if(!n||!a){this.dragging=!1;return}const l=a.offsetWidth,m=Math.abs(s)/Math.max(r,1),b=Math.abs(s)>l*me,f=m>pe,v=(b||f)&&Math.abs(s)>=ue,z=s<0?"next":"prev";this.swipeHandled=!0;const y=(l-Math.abs(s))/l,I=v?Math.round(Math.max(100,Math.min(Y,y*Y))):ge,$=v?z==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",W=()=>{n.style.transition="",n.style.transform="",v&&this.host.commitDrag(z),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if(X()){n.style.transform=$,W();return}n.style.transition=`transform ${I}ms ease-out`,n.style.transform=$;let G=!1;const H=()=>{G||(G=!0,n.removeEventListener("transitionend",H),W())};n.addEventListener("transitionend",H),setTimeout(H,I+50)},this.onWheel=i=>{if(this.host.imageCount<=1||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const s=performance.now()-this.wheelAnimationEndTime<ve;if(this.wheelAnimating||s){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<fe)return;const r=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,r?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1)return;const s=i.target;if(!(s.tagName==="INPUT"||s.tagName==="TEXTAREA")&&!s.isContentEditable){if(this.host.galleryOpen){i.key==="Escape"&&s===document.body&&this.host.closeGallery();return}i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext()}},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}const k=10*1e3*1e3;function _(e,t=k){const i=typeof t=="number"&&t>=0?t:k;return(e.fileSize??0)>i}const te=20*1e3;function ie(e,t=k){return _(e,t)?e.screenSizeUrl:void 0}var Se=Object.defineProperty,xe=Object.getOwnPropertyDescriptor,T=(e,t,i,s)=>{for(var r=s>1?void 0:s?xe(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Se(t,i,r),r};let x=class extends R{constructor(){super(...arguments),this.thumbnailOnly=!1,this.largeImageBytes=k,this.skipScreenSize=!1,this.screenSizeTimeoutMs=te,this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.markThumbnailFailed=e=>{this.isShowing(e)&&(this.thumbnailFailed=!0)},this.markLoaded=e=>{this.isShowing(e)&&(this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.report("imageLoaded"))},this.markFailed=e=>{if(!this.isShowing(e))return;const t=this.screenSizeUrl;if(t)return this.giveUpOnScreenSize(t,"failed");this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}willUpdate(e){if(e.has("image")){const t=e.get("image");t&&t.url!==this.image?.url&&this.cancelLargeDownload(t),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.stopSizeWatch()}}updated(){this.checkAlreadyResolved(),this.startSizeWatch(),this.timeScreenSize()}get screenSizeUrl(){if(!this.image||this.skipScreenSize)return;const e=ie(this.image,this.largeImageBytes);return e===this.failedScreenSizeUrl?void 0:e}get source(){return this.screenSizeUrl??this.image?.url}timeScreenSize(){const e=this.screenSizeUrl;if(!(e&&!this.thumbnailOnly&&!this.visible&&!this.loaded)||!this.isConnected)return this.stopScreenSizeTimer();e!==this.timedUrl&&(this.stopScreenSizeTimer(),this.timedUrl=e,Number.isFinite(this.screenSizeTimeoutMs)&&(this.screenSizeTimer=setTimeout(()=>{!this.visible&&!this.loaded&&this.giveUpOnScreenSize(e,"timeout")},this.screenSizeTimeoutMs)))}stopScreenSizeTimer(){clearTimeout(this.screenSizeTimer),this.timedUrl=void 0}giveUpOnScreenSize(e,t){this.stopScreenSizeTimer(),this.stopSizeWatch(),this.imageElement?.removeAttribute("src"),this.visible=!1,this.failedScreenSizeUrl=e,this.dispatchEvent(new CustomEvent("screenSizeFailed",{detail:{image:this.image,reason:t},bubbles:!0}))}connectedCallback(){super.connectedCallback();const e=this.imageElement;e&&this.source&&!e.hasAttribute("src")&&(e.src=this.source),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch(),this.stopScreenSizeTimer(),queueMicrotask(()=>{!this.isConnected&&this.image&&this.cancelLargeDownload(this.image)})}cancelLargeDownload(e){const t=this.imageElement;t&&!t.complete&&_(e,this.largeImageBytes)&&t.removeAttribute("src")}render(){if(!this.image)return c;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return h`
      <a
        class=${q(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly?c:L(this.source,h`<img
                class=${q(e)}
                src=${this.source??c}
                alt=${this.image.title??this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`)}
        <div class="loading-spinner"></div>
        ${this.failed?h`<p class="image-failed">
              ${w("This image could not be loaded.")}
            </p>`:c}
      </a>
    `}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?c:h`${L(`${this.image?.url}|${e}`,h`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`)}`}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}isShowing(e){return!e||e.target.isConnected}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.image||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[N,D`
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
      `]}};T([o({type:Object})],x.prototype,"image",2);T([o({type:Boolean})],x.prototype,"thumbnailOnly",2);T([o({attribute:!1})],x.prototype,"largeImageBytes",2);T([o({attribute:!1})],x.prototype,"skipScreenSize",2);T([o({attribute:!1})],x.prototype,"screenSizeTimeoutMs",2);T([S()],x.prototype,"failedScreenSizeUrl",2);T([M(".main-image")],x.prototype,"imageElement",2);T([S()],x.prototype,"loaded",2);T([S()],x.prototype,"visible",2);T([S()],x.prototype,"failed",2);T([S()],x.prototype,"thumbnailFailed",2);x=T([P("ia-imgview-slide"),F()],x);var ye=Object.defineProperty,Te=Object.getOwnPropertyDescriptor,U=(e,t,i,s)=>{for(var r=s>1?void 0:s?Te(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&ye(t,i,r),r};let C=class extends R{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0,this.hasViews=!1,this.galleryOpen=!1}render(){return h`
      <div class="controls">
        <button
          class="nav-btn prev"
          aria-label=${w("Previous image")}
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
          aria-label=${w("Next image")}
          ?hidden=${this.galleryOpen}
          @click=${this.onNext}
        >
          &#8250;
        </button>
      </div>
    `}get counterTemplate(){return h`<div class="counter">
      ${this.currentIndex+1} / ${this.totalImages}
    </div>`}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[N,D`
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
      `]}};U([o({type:Number})],C.prototype,"currentIndex",2);U([o({type:Number})],C.prototype,"totalImages",2);U([o({type:Boolean})],C.prototype,"hasViews",2);U([o({type:Boolean})],C.prototype,"galleryOpen",2);C=U([P("ia-imgview-controls"),F()],C);const se=2;function ze(e,t,{width:i,height:s,tile:r,gap:n,caption:a=0}){const l=r+n,m=Math.max(1,Math.floor((i-n)/l)),b=t?e:Math.min(m,e),f=Math.ceil(e/Math.max(b,1)),v=b*l-n,z=l+a,y=f*z-n,I=Math.max(n,(i-v)/2),$=t?n:Math.max(n,(s-y)/2);return{columns:b,rows:f,pitch:l,rowPitch:z,startInline:I,startBlock:$,width:Math.max(i,v+2*n),height:t?r+a+2*n:Math.max(s,y+2*n)}}function Ie(e,t,i,s,r,n){const a=t?i.startInline:i.startBlock,l=t?e:i.rows,m=t?1:i.columns,b=t?i.pitch:i.rowPitch,f=Math.max(0,Math.floor(n)||0),v=I=>Math.min(l-1,Math.max(0,I)),z=v(Math.floor((r-a)/b)-f),y=v(Math.floor((r+s-a)/b)+f);return{first:z*m,last:Math.min(e-1,(y+1)*m-1)}}const $e=["single","filmstrip","grid"],re=48,Ee=4,Z=192,V=1;function O(e){const t=typeof e=="string"?e.split(/[\s,]+/):e;return $e.filter(i=>t?.includes(i))}function ke(e,t,i){const s=i>0?i:V;return Math.floor(e*s/(t||1))}function B(e,t,i,s){const r=t?e:Math.floor(e/i.columns),n=t?i.startInline:i.startBlock,a=t?i.pitch:i.rowPitch;return n+r*a+s/2}function Ce(e,t,i,s,r,n,a){const l=B(e,i,s,r)-a;if(l>=0&&l<=n)return e;const m=i?s.startInline:s.startBlock,b=i?s.pitch:s.rowPitch,f=Math.floor((a+n/2-m)/b),v=Math.max(0,f)*(i?1:s.columns);return Math.min(t-1,v)}function Me(e){const t=e.slice(e.lastIndexOf("/")+1),i=t.lastIndexOf(".");return(i>0?t.slice(0,i):t).replace(/[\s_]+/g," ").trim()||t}function ne({title:e,name:t}){return e?.trim()||Me(t)}var Ae=Object.defineProperty,_e=Object.getOwnPropertyDescriptor,g=(e,t,i,s)=>{for(var r=s>1?void 0:s?_e(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Ae(t,i,r),r};let p=class extends R{constructor(){super(...arguments),this.images=[],this.currentIndex=0,this.strip=!1,this.showTitles=!1,this.overscan=se,this.minTileSize=re,this.maxScale=V,this.thumbnailSide=0,this.pixelRatio=window.devicePixelRatio,this.activeIndex=0,this.scrolled=0,this.failed=new Set,this.resizeObserver=new ResizeObserver(()=>this.measure()),this.watchPixelRatio=()=>{this.pixelRatioQuery?.removeEventListener("change",this.watchPixelRatio),this.pixelRatio=window.devicePixelRatio,this.pixelRatioQuery=window.matchMedia(`(resolution: ${this.pixelRatio}dppx)`),this.pixelRatioQuery.addEventListener("change",this.watchPixelRatio)}}connectedCallback(){super.connectedCallback(),this.observeSize(),this.watchPixelRatio()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect(),this.pixelRatioQuery?.removeEventListener("change",this.watchPixelRatio)}firstUpdated(){this.observeSize(),this.measure()}observeSize(){!this.probe||!this.captionProbe||(this.resizeObserver.observe(this),this.resizeObserver.observe(this.probe),this.resizeObserver.observe(this.captionProbe))}tileSizeFor(e){const{pixelRatio:t,maxScale:i,minTileSize:s}=this,r=ke(e,t,i);return Math.max(r,s)}get maxTileSize(){return this.tileSizeFor(this.thumbnailSide||Z)}applySizes(){const e=this.tileSize;if(e){const s=Math.max(e,this.minTileSize);this.style.setProperty("--tile-wanted--",`${s}px`)}else this.style.removeProperty("--tile-wanted--");const t=e?this.thumbnailSide&&this.maxTileSize:this.tileSizeFor(Z);t?this.style.setProperty("--tile-max--",`${t}px`):this.style.removeProperty("--tile-max--");const i=(this.maxScale||V)/this.pixelRatio;this.style.setProperty("--pixel-scale--",String(i))}reportRange(){if(!this.metrics)return;const e={min:this.minTileSize,max:this.maxTileSize,size:this.metrics.tile},t=this.range;t?.min===e.min&&t.max===e.max&&t.size===e.size||(this.range=e,this.dispatchEvent(new CustomEvent("tileRangeChanged",{detail:e})))}willUpdate(e){this.applySizes(),e.has("images")&&(this.anchor=void 0);const t=e.get("images"),i=e.has("images")&&(t?.length!==this.images.length||t[this.currentIndex]?.name!==this.images[this.currentIndex]?.name);(e.has("currentIndex")||i)&&(this.activeIndex=this.currentIndex,this.showCurrent())}updated(){this.reportRange();const e=this.pendingScroll,t=this.shadowRoot?.querySelector(".content");!e||!this.viewport||!t||(this.pendingScroll=void 0,this.scrollViewport(e))}measure(){const{offsetWidth:e=0,offsetHeight:t=0}=this.probe??{},i=this.viewport?.clientWidth??0,s=this.viewport?.clientHeight??0,r=this.captionProbe?.offsetHeight??0,n={width:i,height:s,tile:e,gap:t,caption:r};if(!i||!e||this.sameMetrics(n))return;const a=this.anchorPosition();this.metrics=n,a?this.holdStill(a):this.showCurrent(!1)}sameMetrics(e){const t=this.metrics;return t?.width===e.width&&t.height===e.height&&t.tile===e.tile&&t.gap===e.gap&&t.caption===e.caption}anchorPosition(){const e=this.layout;if(!e||!this.metrics)return;if(this.anchor)return this.anchor;const{tile:t}=this.metrics,i=Ce(this.currentIndex,this.images.length,this.strip,e,t,this.viewportLength,this.scrolled),s=B(i,this.strip,e,t);return this.anchor={index:i,offset:s-this.scrolled},this.anchor}holdStill({index:e,offset:t}){const i=this.layout;if(!i||!this.metrics)return;const s=B(e,this.strip,i,this.metrics.tile),r=this.strip?i.width:i.height,n=Math.max(0,r-this.viewportLength);this.scrolled=Math.max(0,Math.min(s-t,n)),this.scrollTarget=this.scrolled,this.pendingScroll="instant"}get layout(){if(this.metrics)return ze(this.images.length,this.strip,this.metrics)}get tileLength(){const{tile:e=0,caption:t=0}=this.metrics??{};return this.strip?e:e+t}get viewportLength(){const{width:e=0,height:t=0}=this.metrics??{};return this.strip?e:t}centreOf(e,t){const i=this.strip?t.width:t.height,r=B(e,this.strip,t,this.tileLength)-this.viewportLength/2;return Math.max(0,Math.min(r,i-this.viewportLength))}showCurrent(e=!0){const t=this.layout;if(!t||this.images.length===0)return;const i=this.centreOf(this.currentIndex,t);this.anchor=void 0;const s=Math.abs(i-this.scrolled)<=this.viewportLength,r=!!this.shadowRoot?.querySelector(".content"),n=e&&r&&s&&!X();this.pendingScroll=n?"smooth":"instant",n||(this.scrolled=i)}get rtl(){return getComputedStyle(this).direction==="rtl"}scrollViewport(e){const t=this.layout;if(!t)return;const i=e==="smooth"?this.centreOf(this.currentIndex,t):this.scrolled;this.scrollTarget=i,this.strip?this.viewport?.scrollTo({left:this.rtl?-i:i,behavior:e}):this.viewport?.scrollTo({top:i,behavior:e})}onScroll(){const{scrollTop:e=0,scrollLeft:t=0}=this.viewport??{};this.scrolled=this.strip?Math.abs(t):e,Math.abs(this.scrolled-(this.scrollTarget??-1))>1&&(this.anchor=void 0,this.scrollTarget=void 0)}async focusCurrent(){await this.updateComplete,this.metrics||this.measure(),await this.focusTile(this.currentIndex)}async focusTile(e){this.activeIndex=e,await this.updateComplete,this.shadowRoot?.querySelector(`.tile[data-index="${e}"]`)?.focus({preventScroll:!0})}reveal(e){const t=this.layout;if(!t||!this.metrics)return;const{gap:i}=this.metrics,s=this.strip?e:Math.floor(e/t.columns),r=this.strip?t.startInline:t.startBlock,n=this.strip?t.pitch:t.rowPitch,a=r+s*n,l=a+this.tileLength+i-this.viewportLength,m=Math.min(Math.max(this.scrolled,l),a-i);this.scrolled=Math.max(0,m),this.anchor=void 0,this.pendingScroll="instant"}stepFor(e){const t=this.layout?.columns??1,i=this.rtl?-1:1,s={ArrowRight:i,ArrowLeft:-i,Home:-this.images.length,End:this.images.length};return this.strip||(s.ArrowUp=-t,s.ArrowDown=t),s[e]}onKeydown(e){if(e.altKey||e.ctrlKey||e.metaKey)return;const t=this.stepFor(e.key);if(t===void 0)return;e.preventDefault(),e.stopPropagation();const i=this.images.length-1;let s=this.activeIndex+t;e.key.startsWith("Arrow")&&(s<0||s>i)||(s=Math.max(0,Math.min(i,s)),this.reveal(s),this.focusTile(s))}select(e){this.activeIndex=e,this.dispatchEvent(new CustomEvent("thumbnailSelected",{detail:{index:e}}))}indicesToRender(e){const t=this.images.length;if(t===0)return[];const{first:i,last:s}=Ie(t,this.strip,e,this.viewportLength,this.scrolled,this.overscan),r=Array.from({length:s-i+1},(a,l)=>i+l),n=this.activeIndex;return n>=0&&n<i&&r.unshift(n),n>s&&n<t&&r.push(n),r}onThumbnailLoad(e){const t=e.target,{naturalWidth:i,naturalHeight:s}=t;t.style.setProperty("--natural-width--",String(i)),t.style.setProperty("--natural-height--",String(s));const r=Math.max(i,s);r>this.thumbnailSide&&(this.thumbnailSide=r)}markFailed(e){this.failed.add(e),this.requestUpdate()}tileTemplate(e,t){const i=this.images[e],{thumbnail:s}=i,r=w(j`Image ${e+1} of ${this.images.length}`),n=this.strip?0:Math.floor(e/t.columns),a=this.strip?e:e%t.columns,{tile:l=0,caption:m=0}=this.metrics??{},b={width:`${l}px`,height:`${l+m}px`,insetInlineStart:`${t.startInline+a*t.pitch}px`,top:`${t.startBlock+n*t.rowPitch}px`},f=this.showTitles?ne(i):void 0;return h`<button
      type="button"
      class="tile"
      data-index=${e}
      style=${K(b)}
      tabindex=${e===this.activeIndex?0:-1}
      aria-label=${`${r}: ${f??i.title??i.name}`}
      title=${f??c}
      aria-current=${e===this.currentIndex?"true":c}
      @click=${()=>this.select(e)}
    >
      ${s&&!this.failed.has(s)?L(s,h`<img
              src=${s}
              alt=""
              decoding="async"
              draggable="false"
              @load=${this.onThumbnailLoad}
              @error=${()=>this.markFailed(s)}
            />`):c}
      ${f?this.captionTemplate(f):c}
    </button>`}captionTemplate(e){return h`<span class="caption" aria-hidden="true">
      <span class="caption-text" dir="auto">${e}</span>
    </span>`}render(){const e=this.layout,t=e&&{width:this.strip?`${e.width}px`:"100%",height:`${e.height}px`};return h`
      <div
        class="viewport"
        role="group"
        aria-label=${w("Thumbnails")}
        @scroll=${this.onScroll}
        @keydown=${this.onKeydown}
      >
        ${e?h`<div class="content" style=${K(t??{})}>
              ${oe(this.indicesToRender(e),i=>i,i=>this.tileTemplate(i,e))}
            </div>`:c}
      </div>
      <div class="probe" aria-hidden="true"></div>
      <div class="caption-probe" aria-hidden="true"></div>
    `}static get styles(){return[N,D`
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
      `]}};g([o({type:Array})],p.prototype,"images",2);g([o({type:Number})],p.prototype,"currentIndex",2);g([o({type:Boolean,reflect:!0})],p.prototype,"strip",2);g([o({type:Boolean,reflect:!0,attribute:"show-titles"})],p.prototype,"showTitles",2);g([o({type:Number})],p.prototype,"overscan",2);g([o({type:Number})],p.prototype,"tileSize",2);g([o({type:Number})],p.prototype,"minTileSize",2);g([o({type:Number})],p.prototype,"maxScale",2);g([S()],p.prototype,"thumbnailSide",2);g([S()],p.prototype,"pixelRatio",2);g([S()],p.prototype,"activeIndex",2);g([S()],p.prototype,"metrics",2);g([S()],p.prototype,"scrolled",2);g([M(".viewport")],p.prototype,"viewport",2);g([M(".probe")],p.prototype,"probe",2);g([M(".caption-probe")],p.prototype,"captionProbe",2);p=g([P("ia-imgview-thumbnails"),F()],p);var Oe=Object.defineProperty,Le=Object.getOwnPropertyDescriptor,A=(e,t,i,s)=>{for(var r=s>1?void 0:s?Le(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&Oe(t,i,r),r};const Q=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"];let E=class extends R{constructor(){super(...arguments),this.views=[],this.view="single",this.titleToggle=!1,this.showTitles=!1}async focusSelected(){await this.updateComplete,this.shadowRoot?.querySelector('[aria-checked="true"]')?.focus()}render(){return h`
      ${this.views.length>1?this.switcherTemplate:c}
      ${this.titleToggle?this.titleToggleTemplate:c}
      ${this.sliderTemplate}
    `}labelFor(e){return e==="grid"?w("Grid"):e==="filmstrip"?w("Filmstrip"):w("Single image")}get switcherTemplate(){const e={single:ce,filmstrip:he,grid:le};return h`<div
      class="switcher"
      role="radiogroup"
      aria-label=${w("View")}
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
      aria-label=${w("Show titles")}
      title=${w("Show titles")}
      @click=${()=>this.dispatchEvent(new CustomEvent("titlesToggled"))}
    >
      ${de}
    </button>`}get sliderTemplate(){const e=this.tileRange;return this.view==="single"||!e||e.max<=e.min?c:h`<input
      type="range"
      class="size"
      aria-label=${w("Thumbnail size")}
      title=${w("Thumbnail size")}
      min=${e.min}
      max=${e.max}
      step=${Ee}
      .value=${String(e.size)}
      @input=${this.onSize}
      @keydown=${this.onSizeKeydown}
    />`}select(e,t){this.dispatchEvent(new CustomEvent("viewSelected",{detail:{view:e,byPointer:t}}))}onSwitcherKeydown(e){if(e.altKey||e.ctrlKey||e.metaKey||!Q.includes(e.key))return;e.preventDefault(),e.stopPropagation();const t=getComputedStyle(this).direction==="rtl"?-1:1,i={ArrowRight:t,ArrowLeft:-t,ArrowDown:1,ArrowUp:-1},s=this.views.length;let r=this.views.indexOf(this.view)+(i[e.key]??0);e.key==="Home"&&(r=0),e.key==="End"&&(r=s-1);const n=this.views[(r+s)%s];this.shadowRoot?.querySelector(`[data-view="${n}"]`)?.focus(),this.select(n,!1)}onSizeKeydown(e){Q.includes(e.key)&&e.stopPropagation()}onSize(e){const t=Number(e.target.value);this.dispatchEvent(new CustomEvent("tileSizeInput",{detail:{size:t}}))}static get styles(){return[N,D`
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
      `]}};A([o({type:Array})],E.prototype,"views",2);A([o({type:String})],E.prototype,"view",2);A([o({type:Boolean})],E.prototype,"titleToggle",2);A([o({type:Boolean})],E.prototype,"showTitles",2);A([o({attribute:!1})],E.prototype,"tileRange",2);E=A([P("ia-imgview-view-controls"),F()],E);const ae="ia-image-viewer-settings",J=e=>typeof e=="number"&&e>0&&Number.isFinite(e)?e:void 0;function Pe(){try{const e=JSON.parse(window.localStorage.getItem(ae)??"{}");return{view:O(String(e.view))[0],gridTileSize:J(e.gridTileSize),filmstripTileSize:J(e.filmstripTileSize),titles:typeof e.titles=="boolean"?e.titles:void 0}}catch{return{}}}function Re(e){try{window.localStorage.setItem(ae,JSON.stringify(e))}catch{}}class Ne{constructor(t){this.settings={},this.read=!1,this.viewRestored=!1,this.titlesRestored=!1,this.onTileRange=i=>{this.range=i.detail,this.host.requestUpdate()},this.host=t,t.addController(this)}get offered(){if(this.host.imageCount<2)return[];const t=O(this.host.views),i=t.length?t:O(this.askedView);return i.join()==="grid"?["single","grid"]:i}get titlesOffered(){return this.host.titleToggle&&this.host.imageCount>1}get active(){const{offered:t}=this;if(!t.length)return"single";const{view:i}=this.host;return i&&t.includes(i)?i:O(this.host.views)[0]??t[0]}get askedView(){return this.host.view===this.written?this.asked:this.host.view}show(t){this.asked=this.askedView,this.written=t,this.host.view=t}get tileSize(){return this.active==="grid"?this.settings.gridTileSize:this.settings.filmstripTileSize}get besidesGrid(){const t=this.offered.filter(s=>s!=="grid"),i=this.lastBesidesGrid;return i&&t.includes(i)?i:t[0]}hostUpdate(){this.restore();const{active:t}=this;t!=="grid"&&(this.lastBesidesGrid=t)}restore(){const{offered:t,titlesOffered:i,host:s}=this;if(s.noStoredSettings||!(t.length||i))return;this.read||(this.read=!0,this.settings=Pe());const{view:r,titles:n}=this.settings;!this.titlesRestored&&i&&(this.titlesRestored=!0,n!==void 0&&(s.showTitles=n)),!this.viewRestored&&t.length&&(this.viewRestored=!0,r&&t.includes(r)&&this.show(r))}remember(t){this.settings={...this.settings,...t},!this.host.noStoredSettings&&Re(this.settings)}select(t){t!==this.active&&(this.range=void 0,this.show(t),this.remember({view:t}),this.host.dispatchEvent(new CustomEvent("viewChanged",{detail:{view:t}})))}toggleTitles(){const t=!this.host.showTitles;this.host.showTitles=t,this.remember({titles:t}),this.host.dispatchEvent(new CustomEvent("titlesChanged",{detail:{showTitles:t}}))}setTileSize(t){this.remember(this.active==="grid"?{gridTileSize:t}:{filmstripTileSize:t}),this.host.requestUpdate()}}const De=500,ee=500;class Fe{constructor(t){this.held=new Map,this.arrived=new Set,this.queue=[],this.onEnd=t}has(t){return this.arrived.has(t)}requested(t){return this.arrived.has(t)||this.held.has(t)}show(t){this.request(t,!1)}preload(t){this.stopWaiting(),!Ue()&&(this.queue=t,this.timer=setTimeout(()=>{this.timer=void 0,this.loadNext()},De))}keepOnly(t){this.stopWaiting(),this.queue=[];const i=new Set(t);for(const s of[...this.held.keys()])i.has(s)||this.drop(s,"canceled")}giveUp(t,i){this.queue=this.queue.filter(s=>s.url!==t),this.drop(t,i),this.loadNext()}clear(){this.keepOnly([])}request(t,i){if(this.held.has(t.url))return;const s=new Image,r={...t,element:s,preload:i,startedAt:performance.now(),pending:!this.arrived.has(t.url)};s.onload=()=>{this.arrived.add(t.url),this.settle(r,"loaded"),this.loadNext()},s.onerror=()=>{this.giveUp(t.url,"failed")},this.held.set(t.url,r),s.src=t.url}settle(t,i){if(!t.pending)return;t.pending=!1;const{image:s,preload:r,startedAt:n}=t;this.onEnd({image:s,preload:r,outcome:i,durationMs:performance.now()-n})}drop(t,i){const s=this.held.get(t);s&&(this.held.delete(t),s.element.onload=s.element.onerror=null,s.pending&&s.element.removeAttribute("src"),this.settle(s,i))}stopWaiting(){clearTimeout(this.timer),this.timer=void 0}loadNext(){if(this.timer!==void 0||[...this.held.values()].some(i=>i.pending))return;const t=this.queue.find(i=>!this.held.has(i.url));t&&this.request(t,!0)}}function Ue(){const{connection:e}=navigator;return!!e?.saveData}var We=Object.defineProperty,Be=Object.getOwnPropertyDescriptor,u=(e,t,i,s)=>{for(var r=s>1?void 0:s?Be(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&We(t,i,r),r};let d=class extends R{constructor(){super(...arguments),this.images=[],this.largeImageBytes=k,this.screenSizeTimeoutMs=te,this.screenSizePreloadCount=1,this.showTitles=!1,this.titleToggle=!1,this.noStoredSettings=!1,this.minTileSize=re,this.thumbnailMaxScale=V,this.galleryOverscan=se,this.viewState=new Ne(this),this.failedScreenSizes=new Set,this.screenSizeLoader=new Fe(e=>{const{screenSizeUrl:t}=e.image;e.outcome==="canceled"&&t&&this.unaskedCopies.add(t),this.dispatchEvent(new CustomEvent("screenSizeRequestEnded",{detail:e}))}),this.unaskedCopies=new Set,this.direction="next",this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.loadedUrls=new Set,this.noticeReady=!1,this.preloadPendingIndex=null,this.requestedThumbnails=new Set,this.gestures=new be(this)}get galleryOpen(){return this.viewState.active==="grid"}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if((e.has("currentIndex")||e.has("images"))&&(this.failedOnScreen=void 0),e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}else e.has("largeImageBytes")&&this.preloadAroundIndex(this.slideTarget??this.currentIndex)}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const r=this.images.findIndex(n=>n.name===this.currentImageName);if(r>=0)return r}const i=t?.[this.currentIndex]?.name;if(i){const r=this.images.findIndex(n=>n.name===i);if(r>=0)return r}const s=this.currentImageName?this.images.findIndex(r=>r.name===this.currentImageName):-1;return s>=0?s:0}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected||(this.releaseHeldCopy(),this.screenSizeLoader.clear(),this.unaskedCopies.clear(),this.requestUpdate())})}updated(){this.images.length===0?this.noticeReady=!1:this.noticeReady||requestAnimationFrame(()=>{this.noticeReady=!0,this.updateNotice()})}updateNotice(){this.gestures.dragging||this.requestUpdate()}render(){if(this.images.length===0)return c;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,s={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},r=(this.currentIndex-1+this.images.length)%this.images.length,n=(this.currentIndex+1)%this.images.length,a=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,l=e?this.images[r]:a,m=e?this.images[n]:a,b=e||a!==null&&this.slideDirection==="prev",f=e||a!==null&&this.slideDirection==="next",v=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex,{offered:z,active:y,titlesOffered:I}=this.viewState,$=z.length>0||I,W=this.showTitles&&y!=="grid";return h`
      <div
        class=${q({viewer:!0,"has-filmstrip":y==="filmstrip"})}
        @keydown=${this.onViewerKeydown}
      >
        <div class="stage">
          <div class="image-area" ?data-covered=${this.galleryOpen}>
            ${this.wrapEdge?h`<div
                  class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                  @animationend=${this.onWrapGlowEnd}
                ></div>`:c}
            ${this.largeImageNoticeTemplate}
            ${L(this.slideGeneration,h`<div
                class=${q(s)}
                @animationend=${this.onSlideEnd}
                @imageLoaded=${this.onImageLoaded}
                @imageFailed=${this.onImageFailed}
                @screenSizeFailed=${this.onScreenSizeFailed}
                @imageActivated=${this.onImageActivated}
              >
                ${b&&l?this.slideTemplate(l,!0):c}
                ${this.slideTemplate(t)}
                ${f&&m?this.slideTemplate(m,!0):c}
              </div>`)}
          </div>
          ${y==="grid"?this.thumbnailsTemplate(v):c}
          ${W?this.captionTemplate(v):c}
          ${i?h`
                <ia-imgview-controls
                  .currentIndex=${v}
                  .totalImages=${this.images.length}
                  .hasViews=${$}
                  .galleryOpen=${y==="grid"}
                  @showPrevious=${this.showPrevious}
                  @showNext=${this.showNext}
                >
                  ${$?this.viewControlsTemplate:c}
                </ia-imgview-controls>
              `:c}
        </div>
        ${y==="filmstrip"?this.thumbnailsTemplate(v,!0):c}
        ${this.announcementTemplate}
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
    ></ia-imgview-thumbnails>`}get viewControlsTemplate(){return h`<ia-imgview-view-controls
      slot="views"
      .views=${this.viewState.offered}
      .view=${this.viewState.active}
      .tileRange=${this.viewState.range}
      .titleToggle=${this.viewState.titlesOffered}
      .showTitles=${this.showTitles}
      @titlesToggled=${()=>this.viewState.toggleTitles()}
      @viewSelected=${this.onViewSelected}
      @tileSizeInput=${this.onTileSizeInput}
    ></ia-imgview-view-controls>`}captionTemplate(e){const t=ne(this.images[e]);return h`<p class="image-title" dir="auto" tabindex="0" title=${t}>
      ${t}
    </p>`}async onViewSelected(e){const{view:t,byPointer:i}=e.detail;this.viewState.select(t),!(t!=="grid"||!i)&&(await this.updateComplete,await this.shadowRoot?.querySelector("ia-imgview-thumbnails")?.focusCurrent())}onTileSizeInput(e){this.viewState.setTileSize(e.detail.size)}async closeGallery(){const e=this.viewState.besidesGrid;e&&(this.viewState.select(e),await this.updateComplete,await this.shadowRoot?.querySelector("ia-imgview-view-controls")?.focusSelected())}onViewerKeydown(e){e.key!=="Escape"||!this.galleryOpen||(e.preventDefault(),e.stopPropagation(),this.closeGallery())}onThumbnailSelected(e){this.showImageAt(e.detail.index),this.galleryOpen&&this.closeGallery()}showImageAt(e){!this.animating&&e===this.currentIndex||(this.animating&&this.slideGeneration++,this.direction=e<this.currentIndex?"prev":"next",this.currentIndex=e,this.settleAtCurrentIndex())}slideTemplate(e,t=!1){return h`<ia-imgview-slide
      .image=${e}
      .thumbnailOnly=${t?this.shouldHoldBack(e):this.isHeld(e)}
      .largeImageBytes=${this.largeImageBytes}
      .skipScreenSize=${this.failedScreenSizes.has(e.url)}
      .screenSizeTimeoutMs=${this.screenSizeTimeoutMs}
    ></ia-imgview-slide>`}shouldHoldBack(e){const t=this.screenSizeCopy(e);return t&&this.screenSizeLoader.has(t)?!1:_(e,this.largeImageBytes)&&!this.loadedUrls.has(e.url)}isHeld(e){const t=this.screenSizeCopy(e);return!!t&&this.unaskedCopies.has(t)&&!this.screenSizeLoader.requested(t)}holdWhileFlipping(e){if(this.movedTo?.url===e.url)return;const t=performance.now(),i=!!this.movedTo&&t-this.movedTo.at<ee;this.movedTo={url:e.url,at:this.movedTo?t:-1/0},this.releaseHeldCopy();const s=this.screenSizeCopy(e);!i||!s||this.screenSizeLoader.requested(s)||(this.heldCopy=s,this.unaskedCopies.add(s),this.holdTimer=setTimeout(()=>{this.releaseHeldCopy(),this.askForCopy(s,e),this.updateNotice()},ee))}askForCopy(e,t){this.unaskedCopies.delete(e),this.screenSizeLoader.show({url:e,image:t})}releaseHeldCopy(){clearTimeout(this.holdTimer),this.heldCopy=void 0}screenSizeCopy(e){if(!this.failedScreenSizes.has(e.url))return ie(e,this.largeImageBytes)}onScreenSizeFailed(e){const{image:t,reason:i}=e.detail;this.failedScreenSizes.add(t.url),t.screenSizeUrl&&this.screenSizeLoader.giveUp(t.screenSizeUrl,i),this.updateNotice()}get largeImageNoticeTemplate(){const e=this.images[this.currentIndex],t=this.noticeReady&&!this.animating&&this.shouldHoldBack(e)&&!this.screenSizeCopy(e)&&e.url!==this.failedOnScreen,i=Math.max(1,Math.round((e.fileSize??0)/1e6));return h`<div class="large-image-notice" role="status">
      ${t?L(e.url,h`<p>
              ${w(j`This is a large image (${i} MB), so it may take a while to load.`)}
            </p>`):c}
    </div>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=w(j`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return h`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.loadedUrls.add(e.detail.image.url),this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}noteResolved(e){this.resolvedUrls.add(e.url),_(e,this.largeImageBytes)&&this.updateNotice();const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;t.url===this.currentImage?.url&&(this.failedOnScreen=t.url),this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.thumbnailOnly=this.shouldHoldBack(e)||this.isHeld(e),t.largeImageBytes=this.largeImageBytes,t.skipScreenSize=this.failedScreenSizes.has(e.url),t.screenSizeTimeoutMs=this.screenSizeTimeoutMs,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.direction=t,this.preloadAroundIndex(e),X()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.direction=e,this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!X()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return this.loadScreenSizeAt(e);const t=this.images[e]?.url;t!==void 0&&(this.preloadThumbnails(e),this.loadScreenSizeAt(e),this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}neighboursOf(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;return[this.images[t],this.images[i]]}preloadThumbnails(e){for(const{thumbnail:t}of this.neighboursOf(e)){if(!t||this.requestedThumbnails.has(t))continue;this.requestedThumbnails.add(t);const i=new Image;i.src=t}}loadScreenSizeAt(e){if(this.images.length===0)return this.releaseHeldCopy(),this.screenSizeLoader.clear();const t=this.images[e];t&&this.holdWhileFlipping(t);const i=t&&this.screenSizeCopy(t);this.screenSizeLoader.keepOnly([i,...this.screenSizeCopiesAround(e).map(s=>s.url)]),i&&i!==this.heldCopy&&this.askForCopy(i,t)}screenSizeCopiesAround(e){const t=Math.max(0,Math.floor(this.screenSizePreloadCount)||0),i=this.images.length,s=Array.from({length:t},(a,l)=>l+1),r=this.direction==="next"?1:-1,n=[r,-r].flatMap(a=>s.map(l=>((e+a*l)%i+i)%i));return[...new Set(n)].filter(a=>a!==e).flatMap(a=>{const l=this.images[a],m=this.screenSizeCopy(l);return m?[{url:m,image:l}]:[]})}preloadNeighbours(e){this.screenSizeLoader.preload(this.screenSizeCopiesAround(e));for(const t of this.neighboursOf(e)){if(_(t,this.largeImageBytes))continue;const i=new Image;i.src=t.url}}static get styles(){return[N,D`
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
      `]}};u([o({type:Array})],d.prototype,"images",2);u([o({type:String})],d.prototype,"currentImageName",2);u([o({attribute:"large-image-bytes",converter:e=>e?.trim()?Number(e):k})],d.prototype,"largeImageBytes",2);u([o({type:Number,attribute:"screen-size-timeout-ms"})],d.prototype,"screenSizeTimeoutMs",2);u([o({type:Number,attribute:"screen-size-preload-count"})],d.prototype,"screenSizePreloadCount",2);u([o({converter:e=>O(e)})],d.prototype,"views",2);u([o({type:String})],d.prototype,"view",2);u([o({type:Boolean,attribute:"show-titles"})],d.prototype,"showTitles",2);u([o({type:Boolean,attribute:"title-toggle"})],d.prototype,"titleToggle",2);u([o({type:Boolean,attribute:"no-stored-settings"})],d.prototype,"noStoredSettings",2);u([o({type:Number,attribute:"min-tile-size"})],d.prototype,"minTileSize",2);u([o({type:Number,attribute:"thumbnail-max-scale"})],d.prototype,"thumbnailMaxScale",2);u([o({type:Number,attribute:"gallery-overscan"})],d.prototype,"galleryOverscan",2);u([M(".image-area")],d.prototype,"imageArea",2);u([M(".slide-track")],d.prototype,"slideTrack",2);u([S()],d.prototype,"currentIndex",2);u([S()],d.prototype,"animating",2);u([S()],d.prototype,"slideGeneration",2);u([S()],d.prototype,"wrapEdge",2);d=u([P("ia-image-viewer"),F()],d);const Ge=Object.freeze(Object.defineProperty({__proto__:null,get IAImageViewer(){return d}},Symbol.toStringTag,{value:"Module"}));export{$e as I,k as L,re as M,V as T,Ge as i,O as p};
