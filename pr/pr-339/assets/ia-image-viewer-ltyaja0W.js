import{r as p,n as h,e as k,c as L,i as _,A as u,u as A,b as l,m as w,t as D,a as N,s as B,x as V}from"./index-D4JLktxq.js";import{i as C}from"./keyed-CworIKog.js";import{l as P}from"./localized-decorator-oVSewf8h.js";import{_ as Y}from"./thumbnails-DqT25zDa.js";import{o as q}from"./style-map-C_X5NL0X.js";function M(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const Z=30,J=.25,Q=.3,G=300,ee=200,te=80,ie=300,se=10;class re{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1)return;this.host.settleIfAnimating();const s=i.touches[0];this.touchStartX=s.clientX,this.touchStartY=s.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;const s=i.touches[0].clientX-this.touchStartX,r=i.touches[0].clientY-this.touchStartY,n=Math.abs(s)>Math.abs(r)&&Math.abs(s)>se;!this.swiping&&n&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=s,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const s=i.changedTouches[0].clientX-this.touchStartX,r=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const n=this.host.slideTrack,a=this.host.imageArea;if(!n||!a){this.dragging=!1;return}const o=a.offsetWidth,d=Math.abs(s)/Math.max(r,1),x=Math.abs(s)>o*J,S=d>Q,f=(x||S)&&Math.abs(s)>=Z,I=s<0?"next":"prev";this.swipeHandled=!0;const $=(o-Math.abs(s))/o,U=f?Math.round(Math.max(100,Math.min(G,$*G))):ee,X=f?I==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",R=()=>{n.style.transition="",n.style.transform="",f&&this.host.commitDrag(I),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if(M()){n.style.transform=X,R();return}n.style.transition=`transform ${U}ms ease-out`,n.style.transform=X;let W=!1;const F=()=>{W||(W=!0,n.removeEventListener("transitionend",F),R())};n.addEventListener("transitionend",F),setTimeout(F,U+50)},this.onWheel=i=>{if(this.host.imageCount<=1||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const s=performance.now()-this.wheelAnimationEndTime<ie;if(this.wheelAnimating||s){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<te)return;const r=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,r?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1)return;const s=i.target;if(!(s.tagName==="INPUT"||s.tagName==="TEXTAREA")&&!s.isContentEditable){if(this.host.galleryOpen){i.key==="Escape"&&s===document.body&&this.host.closeGallery();return}i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext()}},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}const T=10*1e3*1e3;function E(e,t=T){const i=typeof t=="number"&&t>=0?t:T;return(e.fileSize??0)>i}const j=20*1e3;function H(e,t=T){return E(e,t)?e.screenSizeUrl:void 0}var ne=Object.defineProperty,ae=Object.getOwnPropertyDescriptor,v=(e,t,i,s)=>{for(var r=s>1?void 0:s?ae(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&ne(t,i,r),r};let g=class extends _{constructor(){super(...arguments),this.thumbnailOnly=!1,this.largeImageBytes=T,this.skipScreenSize=!1,this.screenSizeTimeoutMs=j,this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.markThumbnailFailed=()=>{this.thumbnailFailed=!0},this.markLoaded=()=>{this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.report("imageLoaded")},this.markFailed=()=>{const e=this.screenSizeUrl;if(e)return this.giveUpOnScreenSize(e,"failed");this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}willUpdate(e){if(e.has("image")){const t=e.get("image");t&&t.url!==this.image?.url&&this.cancelLargeDownload(t),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.stopSizeWatch()}}updated(){this.checkAlreadyResolved(),this.startSizeWatch(),this.timeScreenSize()}get screenSizeUrl(){if(!this.image||this.skipScreenSize)return;const e=H(this.image,this.largeImageBytes);return e===this.failedScreenSizeUrl?void 0:e}get source(){return this.screenSizeUrl??this.image?.url}timeScreenSize(){const e=this.screenSizeUrl;if(!(e&&!this.thumbnailOnly&&!this.visible&&!this.loaded)||!this.isConnected)return this.stopScreenSizeTimer();e!==this.timedUrl&&(this.stopScreenSizeTimer(),this.timedUrl=e,Number.isFinite(this.screenSizeTimeoutMs)&&(this.screenSizeTimer=setTimeout(()=>{!this.visible&&!this.loaded&&this.giveUpOnScreenSize(e,"timeout")},this.screenSizeTimeoutMs)))}stopScreenSizeTimer(){clearTimeout(this.screenSizeTimer),this.timedUrl=void 0}giveUpOnScreenSize(e,t){this.stopScreenSizeTimer(),this.stopSizeWatch(),this.imageElement?.removeAttribute("src"),this.visible=!1,this.failedScreenSizeUrl=e,this.dispatchEvent(new CustomEvent("screenSizeFailed",{detail:{image:this.image,reason:t},bubbles:!0}))}connectedCallback(){super.connectedCallback();const e=this.imageElement;e&&this.source&&!e.hasAttribute("src")&&(e.src=this.source),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch(),this.stopScreenSizeTimer(),queueMicrotask(()=>{!this.isConnected&&this.image&&this.cancelLargeDownload(this.image)})}cancelLargeDownload(e){const t=this.imageElement;t&&!t.complete&&E(e,this.largeImageBytes)&&t.removeAttribute("src")}render(){if(!this.image)return u;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return l`
      <a
        class=${A(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly?u:C(this.source,l`<img
                class=${A(e)}
                src=${this.source??u}
                alt=${this.image.title??this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`)}
        <div class="loading-spinner"></div>
        ${this.failed?l`<p class="image-failed">
              ${w("This image could not be loaded.")}
            </p>`:u}
      </a>
    `}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?u:l`${C(`${this.image?.url}|${e}`,l`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`)}`}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.image||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[D,N`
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
      `]}};v([h({type:Object})],g.prototype,"image",2);v([h({type:Boolean})],g.prototype,"thumbnailOnly",2);v([h({attribute:!1})],g.prototype,"largeImageBytes",2);v([h({attribute:!1})],g.prototype,"skipScreenSize",2);v([h({attribute:!1})],g.prototype,"screenSizeTimeoutMs",2);v([p()],g.prototype,"failedScreenSizeUrl",2);v([k(".main-image")],g.prototype,"imageElement",2);v([p()],g.prototype,"loaded",2);v([p()],g.prototype,"visible",2);v([p()],g.prototype,"failed",2);v([p()],g.prototype,"thumbnailFailed",2);g=v([L("ia-imgview-slide"),P()],g);var oe=Object.defineProperty,le=Object.getOwnPropertyDescriptor,O=(e,t,i,s)=>{for(var r=s>1?void 0:s?le(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&oe(t,i,r),r};let z=class extends _{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0,this.hasGalleryButton=!1,this.galleryOpen=!1}async focusGalleryButton(){await this.updateComplete,this.shadowRoot?.querySelector(".gallery-btn")?.focus()}render(){return l`
      <div class="controls">
        <button
          class="nav-btn prev"
          aria-label=${w("Previous image")}
          ?hidden=${this.galleryOpen}
          @click=${this.onPrevious}
        >
          &#8249;
        </button>
        ${this.hasGalleryButton?l`<div class="middle">
              ${this.counterTemplate} ${this.galleryButtonTemplate}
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
    `}get counterTemplate(){return l`<div class="counter">
      ${this.currentIndex+1} / ${this.totalImages}
    </div>`}get galleryButtonTemplate(){return l`<button
      type="button"
      class="gallery-btn"
      aria-label=${this.galleryOpen?w("Close thumbnails"):w("Show all images")}
      title=${this.galleryOpen?w("Close thumbnails"):w("Show all images")}
      aria-expanded=${this.galleryOpen?"true":"false"}
      @click=${this.onToggleGallery}
    >
      ${Y}
    </button>`}onToggleGallery(){this.dispatchEvent(new CustomEvent("toggleGallery"))}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[D,N`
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
          align-items: center;
          gap: 0.8rem;
          margin-inline: auto;
        }

        .nav-btn[hidden] {
          display: none;
        }

        .gallery-btn {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          color: var(--imgview-controls-text-color--);
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 20px;
          opacity: 0.7;
        }

        .gallery-btn:hover,
        .gallery-btn[aria-expanded='true'] {
          opacity: 1;
        }

        .gallery-btn[aria-expanded='true'] {
          background: rgba(255, 255, 255, 0.15);
        }

        .gallery-btn:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: -2px;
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
      `]}};O([h({type:Number})],z.prototype,"currentIndex",2);O([h({type:Number})],z.prototype,"totalImages",2);O([h({type:Boolean})],z.prototype,"hasGalleryButton",2);O([h({type:Boolean})],z.prototype,"galleryOpen",2);z=O([L("ia-imgview-controls"),P()],z);const K=2;function he(e,t,{width:i,height:s,tile:r,gap:n}){const a=r+n,o=Math.max(1,Math.floor((i-n)/a)),d=t?e:Math.min(o,e),x=Math.ceil(e/Math.max(d,1)),S=d*a-n,f=x*a-n,I=Math.max(n,(i-S)/2),$=t?n:Math.max(n,(s-f)/2);return{columns:d,rows:x,pitch:a,startInline:I,startBlock:$,width:Math.max(i,S+2*n),height:t?r+2*n:Math.max(s,f+2*n)}}function ce(e,t,i,s,r,n){const a=t?i.startInline:i.startBlock,o=t?e:i.rows,d=t?1:i.columns,x=Math.max(0,Math.floor(n)||0),S=$=>Math.min(o-1,Math.max(0,$)),f=S(Math.floor((r-a)/i.pitch)-x),I=S(Math.floor((r+s-a)/i.pitch)+x);return{first:f*d,last:Math.min(e-1,(I+1)*d-1)}}var de=Object.defineProperty,ue=Object.getOwnPropertyDescriptor,y=(e,t,i,s)=>{for(var r=s>1?void 0:s?ue(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&de(t,i,r),r};let b=class extends _{constructor(){super(...arguments),this.images=[],this.currentIndex=0,this.strip=!1,this.overscan=K,this.activeIndex=0,this.scrolled=0,this.failed=new Set,this.resizeObserver=new ResizeObserver(()=>this.measure())}connectedCallback(){super.connectedCallback(),this.observeSize()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect()}firstUpdated(){this.observeSize(),this.measure()}observeSize(){this.probe&&(this.resizeObserver.observe(this),this.resizeObserver.observe(this.probe))}willUpdate(e){const t=e.get("images"),i=e.has("images")&&(t?.length!==this.images.length||t[this.currentIndex]?.name!==this.images[this.currentIndex]?.name);(e.has("currentIndex")||i)&&(this.activeIndex=this.currentIndex,this.showCurrent())}updated(){const e=this.pendingScroll;!e||!this.viewport||!this.metrics||(this.pendingScroll=void 0,this.scrollViewport(e))}measure(){const{offsetWidth:e=0,offsetHeight:t=0}=this.probe??{},i=this.viewport?.clientWidth??0,s=this.viewport?.clientHeight??0;if(!i||!e)return;const r=this.metrics;r?.width===i&&r.height===s&&r.tile===e&&r.gap===t||(this.metrics={width:i,height:s,tile:e,gap:t},this.showCurrent(!1))}get layout(){if(this.metrics)return he(this.images.length,this.strip,this.metrics)}get viewportLength(){const{width:e=0,height:t=0}=this.metrics??{};return this.strip?e:t}centreOf(e,t){const i=this.strip?e:Math.floor(e/t.columns),s=this.strip?t.startInline:t.startBlock,r=this.metrics?.tile??0,n=this.strip?t.width:t.height,a=s+i*t.pitch-(this.viewportLength-r)/2;return Math.max(0,Math.min(a,n-this.viewportLength))}showCurrent(e=!0){const t=this.layout;if(!t||this.images.length===0)return;const i=this.centreOf(this.currentIndex,t),s=Math.abs(i-this.scrolled)<=this.viewportLength,r=!!this.shadowRoot?.querySelector(".content"),n=e&&r&&s&&!M();this.pendingScroll=n?"smooth":"instant",n||(this.scrolled=i)}get rtl(){return getComputedStyle(this).direction==="rtl"}scrollViewport(e){const t=this.layout;if(!t)return;const i=e==="smooth"?this.centreOf(this.currentIndex,t):this.scrolled;this.strip?this.viewport?.scrollTo({left:this.rtl?-i:i,behavior:e}):this.viewport?.scrollTo({top:i,behavior:e})}onScroll(){const{scrollTop:e=0,scrollLeft:t=0}=this.viewport??{};this.scrolled=this.strip?Math.abs(t):e}async focusCurrent(){await this.updateComplete,this.metrics||this.measure(),await this.focusTile(this.currentIndex)}async focusTile(e){this.activeIndex=e,await this.updateComplete,this.shadowRoot?.querySelector(`.tile[data-index="${e}"]`)?.focus({preventScroll:!0})}reveal(e){const t=this.layout;if(!t||!this.metrics)return;const{tile:i,gap:s}=this.metrics,r=this.strip?e:Math.floor(e/t.columns),a=(this.strip?t.startInline:t.startBlock)+r*t.pitch,o=a+i+s-this.viewportLength,d=Math.min(Math.max(this.scrolled,o),a-s);this.scrolled=Math.max(0,d),this.pendingScroll="instant"}stepFor(e){const t=this.layout?.columns??1,i=this.rtl?-1:1,s={ArrowRight:i,ArrowLeft:-i,Home:-this.images.length,End:this.images.length};return this.strip||(s.ArrowUp=-t,s.ArrowDown=t),s[e]}onKeydown(e){if(e.altKey||e.ctrlKey||e.metaKey)return;const t=this.stepFor(e.key);if(t===void 0)return;e.preventDefault(),e.stopPropagation();const i=this.images.length-1;let s=this.activeIndex+t;e.key.startsWith("Arrow")&&(s<0||s>i)||(s=Math.max(0,Math.min(i,s)),this.reveal(s),this.focusTile(s))}select(e){this.activeIndex=e,this.dispatchEvent(new CustomEvent("thumbnailSelected",{detail:{index:e}}))}indicesToRender(e){const t=this.images.length;if(t===0)return[];const{first:i,last:s}=ce(t,this.strip,e,this.viewportLength,this.scrolled,this.overscan),r=Array.from({length:s-i+1},(a,o)=>i+o),n=this.activeIndex;return n>=0&&n<i&&r.unshift(n),n>s&&n<t&&r.push(n),r}markFailed(e){this.failed.add(e),this.requestUpdate()}tileTemplate(e,t){const i=this.images[e],{thumbnail:s}=i,r=w(B`Image ${e+1} of ${this.images.length}`),n=this.strip?0:Math.floor(e/t.columns),a=this.strip?e:e%t.columns,o={insetInlineStart:`${t.startInline+a*t.pitch}px`,top:`${t.startBlock+n*t.pitch}px`};return l`<button
      type="button"
      class="tile"
      data-index=${e}
      style=${q(o)}
      tabindex=${e===this.activeIndex?0:-1}
      aria-label=${`${r}: ${i.title??i.name}`}
      aria-current=${e===this.currentIndex?"true":u}
      @click=${()=>this.select(e)}
    >
      ${s&&!this.failed.has(s)?C(s,l`<img
              src=${s}
              alt=""
              decoding="async"
              draggable="false"
              @error=${()=>this.markFailed(s)}
            />`):u}
    </button>`}render(){const e=this.layout,t=e&&{width:this.strip?`${e.width}px`:"100%",height:`${e.height}px`};return l`
      <div
        class="viewport"
        role="group"
        aria-label=${w("Thumbnails")}
        @scroll=${this.onScroll}
        @keydown=${this.onKeydown}
      >
        ${e?l`<div class="content" style=${q(t??{})}>
              ${V(this.indicesToRender(e),i=>i,i=>this.tileTemplate(i,e))}
            </div>`:u}
      </div>
      <div class="probe" aria-hidden="true"></div>
    `}static get styles(){return[D,N`
        :host {
          --tile-size--: var(--image-viewer-tile-size, 128px);
          --tile-gap--: var(--image-viewer-tile-gap, 8px);
          --tile-background--: var(
            --image-viewer-tile-background,
            rgba(255, 255, 255, 0.08)
          );
          --tile-marker--: var(
            --image-viewer-tile-marker-color,
            var(--true-white)
          );

          display: block;
          position: relative;
          width: 100%;
        }

        :host([strip]) {
          --tile-size--: var(--imgview-strip-tile--, 80px);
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
          width: var(--tile-size--);
          height: var(--tile-size--);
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
          height: 100%;
          object-fit: contain;
          border-radius: inherit;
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
          width: var(--tile-size--);
          height: var(--tile-gap--);
        }

        @media (max-width: 600px) {
          :host {
            --tile-size--: var(--image-viewer-tile-size, 96px);
          }

          :host([strip]) {
            --tile-size--: var(--imgview-strip-tile--, 64px);
          }
        }
      `]}};y([h({type:Array})],b.prototype,"images",2);y([h({type:Number})],b.prototype,"currentIndex",2);y([h({type:Boolean,reflect:!0})],b.prototype,"strip",2);y([h({type:Number})],b.prototype,"overscan",2);y([p()],b.prototype,"activeIndex",2);y([p()],b.prototype,"metrics",2);y([p()],b.prototype,"scrolled",2);y([k(".viewport")],b.prototype,"viewport",2);y([k(".probe")],b.prototype,"probe",2);b=y([L("ia-imgview-thumbnails"),P()],b);const me=500;class ge{constructor(t){this.held=new Map,this.arrived=new Set,this.queue=[],this.onEnd=t}has(t){return this.arrived.has(t)}show(t){this.request(t,!1)}preload(t){clearTimeout(this.timer),!pe()&&(this.queue=t,this.timer=setTimeout(()=>this.loadNext(),me))}keepOnly(t){clearTimeout(this.timer),this.queue=[];const i=new Set(t);for(const s of[...this.held.keys()])i.has(s)||this.drop(s,"canceled")}giveUp(t,i){this.queue=this.queue.filter(s=>s.url!==t),this.drop(t,i),this.loadNext()}clear(){this.keepOnly([])}request(t,i){if(this.held.has(t.url))return;const s=new Image,r={...t,element:s,preload:i,startedAt:performance.now(),pending:!this.arrived.has(t.url)};s.onload=()=>{this.arrived.add(t.url),this.settle(r,"loaded"),this.loadNext()},s.onerror=()=>{this.giveUp(t.url,"failed")},this.held.set(t.url,r),s.src=t.url}settle(t,i){if(!t.pending)return;t.pending=!1;const{image:s,preload:r,startedAt:n}=t;this.onEnd({image:s,preload:r,outcome:i,durationMs:performance.now()-n})}drop(t,i){const s=this.held.get(t);s&&(this.held.delete(t),s.element.onload=s.element.onerror=null,s.pending&&s.element.removeAttribute("src"),this.settle(s,i))}loadNext(){if([...this.held.values()].some(i=>i.pending))return;const t=this.queue.find(i=>!this.held.has(i.url));t&&this.request(t,!0)}}function pe(){const{connection:e}=navigator;return!!e?.saveData}var fe=Object.defineProperty,ve=Object.getOwnPropertyDescriptor,m=(e,t,i,s)=>{for(var r=s>1?void 0:s?ve(t,i):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(r=(s?a(t,i,r):a(r))||r);return s&&r&&fe(t,i,r),r};let c=class extends _{constructor(){super(...arguments),this.images=[],this.largeImageBytes=T,this.screenSizeTimeoutMs=j,this.screenSizePreloadCount=1,this.galleryOverscan=K,this.galleryOpen=!1,this.failedScreenSizes=new Set,this.screenSizeLoader=new ge(e=>{this.dispatchEvent(new CustomEvent("screenSizeRequestEnded",{detail:e}))}),this.direction="next",this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.loadedUrls=new Set,this.noticeReady=!1,this.preloadPendingIndex=null,this.requestedThumbnails=new Set,this.gestures=new re(this)}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if((this.gallery!=="grid"||this.images.length<2)&&(this.galleryOpen=!1),(e.has("currentIndex")||e.has("images"))&&(this.failedOnScreen=void 0),e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}else e.has("largeImageBytes")&&this.preloadAroundIndex(this.slideTarget??this.currentIndex)}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const r=this.images.findIndex(n=>n.name===this.currentImageName);if(r>=0)return r}const i=t?.[this.currentIndex]?.name;if(i){const r=this.images.findIndex(n=>n.name===i);if(r>=0)return r}const s=this.currentImageName?this.images.findIndex(r=>r.name===this.currentImageName):-1;return s>=0?s:0}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected||this.screenSizeLoader.clear()})}updated(){this.images.length===0?this.noticeReady=!1:this.noticeReady||requestAnimationFrame(()=>{this.noticeReady=!0,this.updateNotice()})}updateNotice(){this.gestures.dragging||this.requestUpdate()}render(){if(this.images.length===0)return u;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,s={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},r=(this.currentIndex-1+this.images.length)%this.images.length,n=(this.currentIndex+1)%this.images.length,a=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,o=e?this.images[r]:a,d=e?this.images[n]:a,x=e||a!==null&&this.slideDirection==="prev",S=e||a!==null&&this.slideDirection==="next",f=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex;return l`
      <div
        class=${A({viewer:!0,"has-filmstrip":i&&this.gallery==="filmstrip"})}
        @keydown=${this.onViewerKeydown}
      >
        <div class="image-area" ?data-covered=${this.galleryOpen}>
          ${this.wrapEdge?l`<div
                class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                @animationend=${this.onWrapGlowEnd}
              ></div>`:u}
          ${this.largeImageNoticeTemplate}
          ${C(this.slideGeneration,l`<div
              class=${A(s)}
              @animationend=${this.onSlideEnd}
              @imageLoaded=${this.onImageLoaded}
              @imageFailed=${this.onImageFailed}
              @screenSizeFailed=${this.onScreenSizeFailed}
              @imageActivated=${this.onImageActivated}
            >
              ${x&&o?this.slideTemplate(o,!0):u}
              ${this.slideTemplate(t)}
              ${S&&d?this.slideTemplate(d,!0):u}
            </div>`)}
        </div>
        ${this.galleryOpen?this.thumbnailsTemplate(f):u}
        ${i?l`
              <ia-imgview-controls
                .currentIndex=${f}
                .totalImages=${this.images.length}
                .hasGalleryButton=${this.gallery==="grid"}
                .galleryOpen=${this.galleryOpen}
                @showPrevious=${this.showPrevious}
                @showNext=${this.showNext}
                @toggleGallery=${this.toggleGallery}
              ></ia-imgview-controls>
            `:u}
        ${i&&this.gallery==="filmstrip"?this.thumbnailsTemplate(f,!0):u}
        ${this.announcementTemplate}
      </div>
    `}thumbnailsTemplate(e,t=!1){return l`<ia-imgview-thumbnails
      ?strip=${t}
      .images=${this.images}
      .currentIndex=${e}
      .overscan=${this.galleryOverscan}
      @thumbnailSelected=${this.onThumbnailSelected}
    ></ia-imgview-thumbnails>`}async toggleGallery(){if(this.galleryOpen)return this.closeGallery();this.galleryOpen=!0,await this.updateComplete,await this.shadowRoot?.querySelector("ia-imgview-thumbnails")?.focusCurrent()}async closeGallery(){this.galleryOpen=!1,await this.updateComplete,await this.shadowRoot?.querySelector("ia-imgview-controls")?.focusGalleryButton()}onViewerKeydown(e){e.key!=="Escape"||!this.galleryOpen||(e.preventDefault(),e.stopPropagation(),this.closeGallery())}onThumbnailSelected(e){this.showImageAt(e.detail.index),this.galleryOpen&&this.closeGallery()}showImageAt(e){!this.animating&&e===this.currentIndex||(this.animating&&this.slideGeneration++,this.direction=e<this.currentIndex?"prev":"next",this.currentIndex=e,this.settleAtCurrentIndex())}slideTemplate(e,t=!1){return l`<ia-imgview-slide
      .image=${e}
      .thumbnailOnly=${t&&this.shouldHoldBack(e)}
      .largeImageBytes=${this.largeImageBytes}
      .skipScreenSize=${this.failedScreenSizes.has(e.url)}
      .screenSizeTimeoutMs=${this.screenSizeTimeoutMs}
    ></ia-imgview-slide>`}shouldHoldBack(e){const t=this.screenSizeCopy(e);return t&&this.screenSizeLoader.has(t)?!1:E(e,this.largeImageBytes)&&!this.loadedUrls.has(e.url)}screenSizeCopy(e){if(!this.failedScreenSizes.has(e.url))return H(e,this.largeImageBytes)}onScreenSizeFailed(e){const{image:t,reason:i}=e.detail;this.failedScreenSizes.add(t.url),t.screenSizeUrl&&this.screenSizeLoader.giveUp(t.screenSizeUrl,i),this.updateNotice()}get largeImageNoticeTemplate(){const e=this.images[this.currentIndex],t=this.noticeReady&&!this.animating&&this.shouldHoldBack(e)&&!this.screenSizeCopy(e)&&e.url!==this.failedOnScreen,i=Math.max(1,Math.round((e.fileSize??0)/1e6));return l`<div class="large-image-notice" role="status">
      ${t?C(e.url,l`<p>
              ${w(B`This is a large image (${i} MB), so it may take a while to load.`)}
            </p>`):u}
    </div>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=w(B`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return l`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.loadedUrls.add(e.detail.image.url),this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}noteResolved(e){this.resolvedUrls.add(e.url),E(e,this.largeImageBytes)&&this.updateNotice();const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;t.url===this.currentImage?.url&&(this.failedOnScreen=t.url),this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.thumbnailOnly=this.shouldHoldBack(e),t.largeImageBytes=this.largeImageBytes,t.skipScreenSize=this.failedScreenSizes.has(e.url),t.screenSizeTimeoutMs=this.screenSizeTimeoutMs,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.direction=t,this.preloadAroundIndex(e),M()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.direction=e,this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!M()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return this.loadScreenSizeAt(e);const t=this.images[e]?.url;t!==void 0&&(this.preloadThumbnails(e),this.loadScreenSizeAt(e),this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}neighboursOf(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;return[this.images[t],this.images[i]]}preloadThumbnails(e){for(const{thumbnail:t}of this.neighboursOf(e)){if(!t||this.requestedThumbnails.has(t))continue;this.requestedThumbnails.add(t);const i=new Image;i.src=t}}loadScreenSizeAt(e){if(this.images.length===0)return this.screenSizeLoader.clear();const t=this.images[e],i=t&&this.screenSizeCopy(t);this.screenSizeLoader.keepOnly([i,...this.screenSizeCopiesAround(e).map(s=>s.url)]),i&&this.screenSizeLoader.show({url:i,image:t})}screenSizeCopiesAround(e){const t=Math.max(0,Math.floor(this.screenSizePreloadCount)||0),i=this.images.length,s=Array.from({length:t},(a,o)=>o+1),r=this.direction==="next"?1:-1,n=[r,-r].flatMap(a=>s.map(o=>((e+a*o)%i+i)%i));return[...new Set(n)].filter(a=>a!==e).flatMap(a=>{const o=this.images[a],d=this.screenSizeCopy(o);return d?[{url:d,image:o}]:[]})}preloadNeighbours(e){this.screenSizeLoader.preload(this.screenSizeCopiesAround(e));for(const t of this.neighboursOf(e)){if(E(t,this.largeImageBytes))continue;const i=new Image;i.src=t.url}}static get styles(){return[D,N`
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
          --imgview-strip-tile--: var(--image-viewer-strip-tile-size, 80px);
        }

        @media (max-width: 600px) {
          :host {
            --imgview-strip-tile--: var(--image-viewer-strip-tile-size, 64px);
          }
        }

        /* A tile, the gap on each side, and room for a scrollbar. */
        .viewer {
          --imgview-strip-height--: calc(
            var(--imgview-strip-tile--) + 2 *
              var(--image-viewer-tile-gap, 8px) + 8px
          );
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
          height: var(--imgview-strip-height--);
          margin-top: 0.8rem;
          /* Above the full-height previous and next buttons. */
          z-index: 2;
        }

        .has-filmstrip ia-imgview-controls {
          --imgview-controls-bottom-inset: calc(
            var(--imgview-strip-height--) + 0.8rem
          );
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
      `]}};m([h({type:Array})],c.prototype,"images",2);m([h({type:String})],c.prototype,"currentImageName",2);m([h({attribute:"large-image-bytes",converter:e=>e?.trim()?Number(e):T})],c.prototype,"largeImageBytes",2);m([h({type:Number,attribute:"screen-size-timeout-ms"})],c.prototype,"screenSizeTimeoutMs",2);m([h({type:Number,attribute:"screen-size-preload-count"})],c.prototype,"screenSizePreloadCount",2);m([h({type:String})],c.prototype,"gallery",2);m([h({type:Number,attribute:"gallery-overscan"})],c.prototype,"galleryOverscan",2);m([p()],c.prototype,"galleryOpen",2);m([k(".image-area")],c.prototype,"imageArea",2);m([k(".slide-track")],c.prototype,"slideTrack",2);m([p()],c.prototype,"currentIndex",2);m([p()],c.prototype,"animating",2);m([p()],c.prototype,"slideGeneration",2);m([p()],c.prototype,"wrapEdge",2);c=m([L("ia-image-viewer"),P()],c);const Ie=Object.freeze(Object.defineProperty({__proto__:null,get IAImageViewer(){return c}},Symbol.toStringTag,{value:"Module"}));export{T as L,Ie as i};
