const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./openseadragon-CQYVljeP.js","./_commonjsHelpers-CqkleIqs.js"])))=>i.map(i=>d[i]);
import{r as m,n as h,e as T,c as k,i as A,A as u,u as z,b as a,m as g,t as L,a as _,_ as G,s as C}from"./index-y1HXtkGc.js";import{i as E}from"./keyed-CzrDhfJp.js";import{l as Z}from"./localized-decorator-tU8t1cKk.js";function $(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const K=30,Q=.25,J=.3,W=300,ee=200,te=80,ie=300,se=10;class ne{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1||this.host.gesturesPaused)return;this.host.settleIfAnimating();const s=i.touches[0];this.touchStartX=s.clientX,this.touchStartY=s.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;const s=i.touches[0].clientX-this.touchStartX,n=i.touches[0].clientY-this.touchStartY,o=Math.abs(s)>Math.abs(n)&&Math.abs(s)>se;!this.swiping&&o&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=s,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const s=i.changedTouches[0].clientX-this.touchStartX,n=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const o=this.host.slideTrack,r=this.host.imageArea;if(!o||!r){this.dragging=!1;return}const c=r.offsetWidth,b=Math.abs(s)/Math.max(n,1),D=Math.abs(s)>c*Q,O=b>J,x=(D||O)&&Math.abs(s)>=K,U=s<0?"next":"prev";this.swipeHandled=!0;const V=(c-Math.abs(s))/c,F=x?Math.round(Math.max(100,Math.min(W,V*W))):ee,R=x?U==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",B=()=>{o.style.transition="",o.style.transform="",x&&this.host.commitDrag(U),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if($()){o.style.transform=R,B();return}o.style.transition=`transform ${F}ms ease-out`,o.style.transform=R;let X=!1;const P=()=>{X||(X=!0,o.removeEventListener("transitionend",P),B())};o.addEventListener("transitionend",P),setTimeout(P,F+50)},this.onWheel=i=>{if(this.host.imageCount<=1||this.host.gesturesPaused||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const s=performance.now()-this.wheelAnimationEndTime<ie;if(this.wheelAnimating||s){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<te)return;const n=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,n?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1||this.host.gesturesPaused)return;const s=i.target;s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable||(i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext())},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}const S=10*1e3*1e3;function y(e,t=S){const i=typeof t=="number"&&t>=0?t:S;return(e.fileSize??0)>i}const j=20*1e3;function Y(e,t=S){return y(e,t)?e.screenSizeUrl:void 0}const I={imageLoaderLimit:2,maxImageCacheCount:100,maxZoomPixelRatio:2,timeoutMs:30*1e3},oe=/^(.+\/iiif\/\d\/[^/?#]+)\/(?:full|square|\d+,\d+,\d+,\d+)\/[^/]+\/[^/]+\/[^/?#]+\.\w+(?:[?#].*)?$/;function re(e){if(e.iiifInfoUrl)return e.iiifInfoUrl;const t=e.screenSizeUrl?.match(oe);return t?`${t[1]}/info.json`:void 0}var ae=Object.defineProperty,le=Object.getOwnPropertyDescriptor,f=(e,t,i,s)=>{for(var n=s>1?void 0:s?le(t,i):t,o=e.length-1,r;o>=0;o--)(r=e[o])&&(n=(s?r(t,i,n):r(n))||n);return s&&n&&ae(t,i,n),n};let p=class extends A{constructor(){super(...arguments),this.thumbnailOnly=!1,this.largeImageBytes=S,this.skipScreenSize=!1,this.screenSizeTimeoutMs=j,this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.markThumbnailFailed=e=>{this.isShowing(e)&&(this.thumbnailFailed=!0)},this.markLoaded=e=>{this.isShowing(e)&&(this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.report("imageLoaded"))},this.markFailed=e=>{if(!this.isShowing(e))return;const t=this.screenSizeUrl;if(t)return this.giveUpOnScreenSize(t,"failed");this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}willUpdate(e){if(e.has("image")){const t=e.get("image");t&&t.url!==this.image?.url&&this.cancelLargeDownload(t),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.stopSizeWatch()}}updated(){this.checkAlreadyResolved(),this.startSizeWatch(),this.timeScreenSize()}get screenSizeUrl(){if(!this.image||this.skipScreenSize)return;const e=Y(this.image,this.largeImageBytes);return e===this.failedScreenSizeUrl?void 0:e}get source(){return this.screenSizeUrl??this.image?.url}timeScreenSize(){const e=this.screenSizeUrl;if(!(e&&!this.thumbnailOnly&&!this.visible&&!this.loaded)||!this.isConnected)return this.stopScreenSizeTimer();e!==this.timedUrl&&(this.stopScreenSizeTimer(),this.timedUrl=e,Number.isFinite(this.screenSizeTimeoutMs)&&(this.screenSizeTimer=setTimeout(()=>{!this.visible&&!this.loaded&&this.giveUpOnScreenSize(e,"timeout")},this.screenSizeTimeoutMs)))}stopScreenSizeTimer(){clearTimeout(this.screenSizeTimer),this.timedUrl=void 0}giveUpOnScreenSize(e,t){this.stopScreenSizeTimer(),this.stopSizeWatch(),this.imageElement?.removeAttribute("src"),this.visible=!1,this.failedScreenSizeUrl=e,this.dispatchEvent(new CustomEvent("screenSizeFailed",{detail:{image:this.image,reason:t},bubbles:!0}))}connectedCallback(){super.connectedCallback();const e=this.imageElement;e&&this.source&&!e.hasAttribute("src")&&(e.src=this.source),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch(),this.stopScreenSizeTimer(),queueMicrotask(()=>{!this.isConnected&&this.image&&this.cancelLargeDownload(this.image)})}cancelLargeDownload(e){const t=this.imageElement;t&&!t.complete&&y(e,this.largeImageBytes)&&t.removeAttribute("src")}render(){if(!this.image)return u;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return a`
      <a
        class=${z(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly?u:E(this.source,a`<img
                class=${z(e)}
                src=${this.source??u}
                alt=${this.image.title??this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`)}
        <div class="loading-spinner"></div>
        ${this.failed?a`<p class="image-failed">
              ${g("This image could not be loaded.")}
            </p>`:u}
      </a>
    `}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?u:a`${E(`${this.image?.url}|${e}`,a`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`)}`}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}isShowing(e){return!e||e.target.isConnected}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.image||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[L,_`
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
      `]}};f([h({type:Object})],p.prototype,"image",2);f([h({type:Boolean})],p.prototype,"thumbnailOnly",2);f([h({attribute:!1})],p.prototype,"largeImageBytes",2);f([h({attribute:!1})],p.prototype,"skipScreenSize",2);f([h({attribute:!1})],p.prototype,"screenSizeTimeoutMs",2);f([m()],p.prototype,"failedScreenSizeUrl",2);f([T(".main-image")],p.prototype,"imageElement",2);f([m()],p.prototype,"loaded",2);f([m()],p.prototype,"visible",2);f([m()],p.prototype,"failed",2);f([m()],p.prototype,"thumbnailFailed",2);p=f([k("ia-imgview-slide"),Z()],p);var he=Object.defineProperty,de=Object.getOwnPropertyDescriptor,N=(e,t,i,s)=>{for(var n=s>1?void 0:s?de(t,i):t,o=e.length-1,r;o>=0;o--)(r=e[o])&&(n=(s?r(t,i,n):r(n))||n);return s&&n&&he(t,i,n),n};let M=class extends A{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0}render(){return a`
      <div class="controls">
        <button
          class="nav-btn prev"
          aria-label=${g("Previous image")}
          @click=${this.onPrevious}
        >
          &#8249;
        </button>
        <div class="counter">
          ${this.currentIndex+1} / ${this.totalImages}
        </div>
        <button
          class="nav-btn next"
          aria-label=${g("Next image")}
          @click=${this.onNext}
        >
          &#8250;
        </button>
      </div>
    `}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[L,_`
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
            bottom: 0;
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

          .counter {
            margin-top: 0.8rem;
          }
        }
      `]}};N([h({type:Number})],M.prototype,"currentIndex",2);N([h({type:Number})],M.prototype,"totalImages",2);M=N([k("ia-imgview-controls"),Z()],M);var ce=Object.defineProperty,ue=Object.getOwnPropertyDescriptor,w=(e,t,i,s)=>{for(var n=s>1?void 0:s?ue(t,i):t,o=e.length-1,r;o>=0;o--)(r=e[o])&&(n=(s?r(t,i,n):r(n))||n);return s&&n&&ce(t,i,n),n};const q=1.6,me=2.5,pe=400,ge=1.2,fe=1;let v=class extends A{constructor(){super(...arguments),this.label="",this.active=!1,this.limits={},this.loading=!1,this.ready=!1,this.announcement="",this.session=0,this.refocus=!1}updated(e){e.has("active")&&(this.active?this.open():e.get("active")===!0&&(this.teardown(),this.refocus&&(this.refocus=!1,this.updateComplete.then(()=>this.openButton?.focus()))))}disconnectedCallback(){super.disconnectedCallback(),this.teardown()}get settings(){return{...I,...this.limits}}async open(){const{infoUrl:e}=this;if(!e)return this.fail("failed");const t=++this.session;this.loading=!0,this.ready=!1;const i=this.settings;this.timeoutTimer=setTimeout(()=>this.failIfCurrent(t,"timeout"),i.timeoutMs);let s;try{const r=await G(()=>import("./openseadragon-CQYVljeP.js").then(c=>c.o),__vite__mapDeps([0,1]),import.meta.url);s=r.default,s??=r}catch{return this.failIfCurrent(t,"failed")}await this.updateComplete;const n=this.osdContainer;if(t!==this.session||!n)return;const o=s({element:n,tileSources:e,crossOriginPolicy:"Anonymous",showNavigationControl:!1,showNavigator:!1,blendTime:0,animationTime:$()?0:ge,imageLoaderLimit:i.imageLoaderLimit,maxImageCacheCount:i.maxImageCacheCount,maxZoomPixelRatio:i.maxZoomPixelRatio,timeout:i.timeoutMs,visibilityRatio:fe,constrainDuringPan:!0,gestureSettingsMouse:{clickToZoom:!1},gestureSettingsTouch:{pinchRotate:!1}});this.osd=o,this.watch(o,t)}watch(e,t){e.addHandler("open-failed",()=>this.failIfCurrent(t,"failed")),e.addHandler("tile-load-failed",()=>{this.ready||this.failIfCurrent(t,"failed")}),e.addHandler("fully-loaded-change",i=>{t!==this.session||this.ready||!i.fullyLoaded||(this.ready=!0,this.loading=!1,clearTimeout(this.timeoutTimer),this.dispatchEvent(new CustomEvent("deepZoomReady")),e.viewport.zoomBy(me),e.canvas.focus({preventScroll:!0}))}),e.addHandler("zoom",()=>this.scheduleAnnouncement(e))}scheduleAnnouncement(e){clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{if(e!==this.osd)return;const{viewport:t}=e,i=Math.round(t.viewportToImageZoom(t.getZoom(!0))*100);this.announcement=g(C`Zoom ${i}%`)},pe)}failIfCurrent(e,t){e===this.session&&this.fail(t)}fail(e){this.teardown(),this.dispatchEvent(new CustomEvent("deepZoomFailed",{detail:{reason:e}}))}teardown(){this.session++,clearTimeout(this.timeoutTimer),clearTimeout(this.announceTimer);const e=this.osd;if(this.osd=void 0,this.loading=!1,this.ready=!1,this.announcement="",!e)return;const t=Array.from(this.osdContainer?.querySelectorAll("canvas")??[]);try{e.destroy()}catch{}finally{for(const i of t)i.width=0,i.height=0}}zoomBy(e){this.osd?.viewport.zoomBy(e)}fit(){this.osd?.viewport.goHome()}onKeydown(e){e.key==="Escape"&&(e.stopPropagation(),this.exit())}exit(){this.refocus=!0,this.dispatchEvent(new CustomEvent("deepZoomExit"))}render(){return this.infoUrl?a`
      <div
        class="osd ${this.ready?"ready":""}"
        role="group"
        aria-label=${g(C`Zoomable image: ${this.label}`)}
        @keydown=${this.onKeydown}
      ></div>
      <div class="toolbar" role="toolbar" aria-label=${g("Zoom")}>
        ${this.zoomInButton} ${this.active?this.activeButtons:u}
      </div>
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${this.announcement}
      </div>
    `:u}get zoomInButton(){const e=this.active&&this.loading;return a`<button
      class="open"
      aria-label=${g("Zoom in")}
      aria-disabled=${e?"true":"false"}
      aria-busy=${e?"true":"false"}
      @click=${this.onZoomIn}
    >
      ${this.plus}
    </button>`}onZoomIn(){this.active?this.loading||this.zoomBy(q):this.dispatchEvent(new CustomEvent("deepZoomRequested"))}get activeButtons(){const e=this.loading;return a`
      <button
        aria-label=${g("Zoom out")}
        ?disabled=${e}
        @click=${()=>this.zoomBy(1/q)}
      >
        ${this.minus}
      </button>
      <button
        aria-label=${g("Fit image to screen")}
        ?disabled=${e}
        @click=${this.fit}
      >
        ${this.fitIcon}
      </button>
      <button aria-label=${g("Close zoom")} @click=${this.exit}>
        ${this.close}
      </button>
      ${e?a`<span class="spinner" aria-hidden="true"></span>`:u}
    `}get plus(){return a`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>`}get minus(){return a`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>`}get fitIcon(){return a`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>`}get close(){return a`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>`}static get styles(){return[L,_`
        :host {
          --imgview-zoom-color--: var(
            --image-viewer-text-color,
            var(--true-white)
          );
          position: absolute;
          inset: 0;
          z-index: 3;
          /* Only the buttons and, once active, the canvas take the pointer. */
          pointer-events: none;
        }

        .osd {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
        }

        :host([active]) .osd {
          visibility: visible;
        }

        .osd.ready {
          opacity: 1;
          pointer-events: auto;
        }

        .osd:focus-within {
          outline: none;
        }

        .toolbar {
          position: absolute;
          right: 0.8rem;
          bottom: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          pointer-events: auto;
        }

        button {
          width: 40px;
          height: 40px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.55);
          color: var(--imgview-zoom-color--);
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.15s;
        }

        button:hover:not(:disabled),
        button:focus-visible {
          opacity: 1;
        }

        button[aria-disabled='true'],
        button:disabled {
          cursor: default;
          opacity: 0.35;
        }

        button:focus-visible {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }

        svg {
          width: 22px;
          height: 22px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: var(--imgview-zoom-color--);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          button {
            transition: none;
          }

          .spinner {
            animation: none;
          }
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
      `]}};w([h({attribute:!1})],v.prototype,"infoUrl",2);w([h({attribute:!1})],v.prototype,"label",2);w([h({type:Boolean,reflect:!0})],v.prototype,"active",2);w([h({attribute:!1})],v.prototype,"limits",2);w([m()],v.prototype,"loading",2);w([m()],v.prototype,"ready",2);w([m()],v.prototype,"announcement",2);w([T(".osd")],v.prototype,"osdContainer",2);w([T(".open")],v.prototype,"openButton",2);v=w([k("ia-imgview-deep-zoom"),Z()],v);const ve=500,H=500;class we{constructor(t){this.held=new Map,this.arrived=new Set,this.queue=[],this.onEnd=t}has(t){return this.arrived.has(t)}requested(t){return this.arrived.has(t)||this.held.has(t)}show(t){this.request(t,!1)}preload(t){this.stopWaiting(),!be()&&(this.queue=t,this.timer=setTimeout(()=>{this.timer=void 0,this.loadNext()},ve))}keepOnly(t){this.stopWaiting(),this.queue=[];const i=new Set(t);for(const s of[...this.held.keys()])i.has(s)||this.drop(s,"canceled")}giveUp(t,i){this.queue=this.queue.filter(s=>s.url!==t),this.drop(t,i),this.loadNext()}clear(){this.keepOnly([])}request(t,i){if(this.held.has(t.url))return;const s=new Image,n={...t,element:s,preload:i,startedAt:performance.now(),pending:!this.arrived.has(t.url)};s.onload=()=>{this.arrived.add(t.url),this.settle(n,"loaded"),this.loadNext()},s.onerror=()=>{this.giveUp(t.url,"failed")},this.held.set(t.url,n),s.src=t.url}settle(t,i){if(!t.pending)return;t.pending=!1;const{image:s,preload:n,startedAt:o}=t;this.onEnd({image:s,preload:n,outcome:i,durationMs:performance.now()-o})}drop(t,i){const s=this.held.get(t);s&&(this.held.delete(t),s.element.onload=s.element.onerror=null,s.pending&&s.element.removeAttribute("src"),this.settle(s,i))}stopWaiting(){clearTimeout(this.timer),this.timer=void 0}loadNext(){if(this.timer!==void 0||[...this.held.values()].some(i=>i.pending))return;const t=this.queue.find(i=>!this.held.has(i.url));t&&this.request(t,!0)}}function be(){const{connection:e}=navigator;return!!e?.saveData}var ye=Object.defineProperty,Se=Object.getOwnPropertyDescriptor,d=(e,t,i,s)=>{for(var n=s>1?void 0:s?Se(t,i):t,o=e.length-1,r;o>=0;o--)(r=e[o])&&(n=(s?r(t,i,n):r(n))||n);return s&&n&&ye(t,i,n),n};let l=class extends A{constructor(){super(...arguments),this.images=[],this.largeImageBytes=S,this.screenSizeTimeoutMs=j,this.screenSizePreloadCount=1,this.zoomEngine="default",this.zoomScope="all",this.deepZoomImageLoaderLimit=I.imageLoaderLimit,this.deepZoomMaxImageCacheCount=I.maxImageCacheCount,this.deepZoomMaxZoomPixelRatio=I.maxZoomPixelRatio,this.deepZoomTimeoutMs=I.timeoutMs,this.deepZoomReady=!1,this.failedDeepZoom=new Set,this.failedScreenSizes=new Set,this.screenSizeLoader=new we(e=>{const{screenSizeUrl:t}=e.image;e.outcome==="canceled"&&t&&this.unaskedCopies.add(t),this.dispatchEvent(new CustomEvent("screenSizeRequestEnded",{detail:e}))}),this.unaskedCopies=new Set,this.direction="next",this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.loadedUrls=new Set,this.noticeReady=!1,this.preloadPendingIndex=null,this.requestedThumbnails=new Set,this.gestures=new ne(this),this.closeDeepZoom=()=>{this.deepZoomUrl=void 0,this.deepZoomReady=!1}}get gesturesPaused(){return this.deepZoomReady}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if((e.has("currentIndex")||e.has("images"))&&(this.failedOnScreen=void 0),e.has("images")&&this.failedDeepZoom.clear(),e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}else e.has("largeImageBytes")&&this.preloadAroundIndex(this.slideTarget??this.currentIndex);this.closeStaleDeepZoom()}closeStaleDeepZoom(){const e=this.currentImage;this.deepZoomUrl&&(this.deepZoomUrl!==e?.url||!e||!this.deepZoomInfoUrl(e))&&this.closeDeepZoom()}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const n=this.images.findIndex(o=>o.name===this.currentImageName);if(n>=0)return n}const i=t?.[this.currentIndex]?.name;if(i){const n=this.images.findIndex(o=>o.name===i);if(n>=0)return n}const s=this.currentImageName?this.images.findIndex(n=>n.name===this.currentImageName):-1;return s>=0?s:0}disconnectedCallback(){super.disconnectedCallback(),this.closeDeepZoom(),queueMicrotask(()=>{this.isConnected||(this.releaseHeldCopy(),this.screenSizeLoader.clear(),this.unaskedCopies.clear(),this.requestUpdate())})}updated(){this.images.length===0?this.noticeReady=!1:this.noticeReady||requestAnimationFrame(()=>{this.noticeReady=!0,this.updateNotice()})}updateNotice(){this.gestures.dragging||this.requestUpdate()}render(){if(this.images.length===0)return u;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,s={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},n=(this.currentIndex-1+this.images.length)%this.images.length,o=(this.currentIndex+1)%this.images.length,r=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,c=e?this.images[n]:r,b=e?this.images[o]:r,D=e||r!==null&&this.slideDirection==="prev",O=e||r!==null&&this.slideDirection==="next",x=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex;return a`
      <div class="viewer">
        <div
          class=${z({"image-area":!0,"deep-zoomed":this.deepZoomReady})}
        >
          ${this.wrapEdge?a`<div
                class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                @animationend=${this.onWrapGlowEnd}
              ></div>`:u}
          ${this.largeImageNoticeTemplate}
          ${E(this.slideGeneration,a`<div
              class=${z(s)}
              @animationend=${this.onSlideEnd}
              @imageLoaded=${this.onImageLoaded}
              @imageFailed=${this.onImageFailed}
              @screenSizeFailed=${this.onScreenSizeFailed}
              @imageActivated=${this.onImageActivated}
            >
              ${D&&c?this.slideTemplate(c,!0):u}
              ${this.slideTemplate(t)}
              ${O&&b?this.slideTemplate(b,!0):u}
            </div>`)}
          ${this.deepZoomTemplate(t)}
        </div>
        ${i?a`
              <ia-imgview-controls
                .currentIndex=${x}
                .totalImages=${this.images.length}
                @showPrevious=${this.showPrevious}
                @showNext=${this.showNext}
              ></ia-imgview-controls>
            `:u}
        ${this.announcementTemplate}
      </div>
    `}deepZoomInfoUrl(e){if(this.zoomEngine==="openseadragon"&&!(this.zoomScope==="large"&&!y(e,this.largeImageBytes)))return re(e)}deepZoomTemplate(e){const t=this.deepZoomInfoUrl(e);return!t||this.failedDeepZoom.has(e.url)?u:a`<ia-imgview-deep-zoom
      .infoUrl=${t}
      .label=${e.title??e.name}
      .active=${this.deepZoomUrl===e.url}
      .limits=${{imageLoaderLimit:this.deepZoomImageLoaderLimit,maxImageCacheCount:this.deepZoomMaxImageCacheCount,maxZoomPixelRatio:this.deepZoomMaxZoomPixelRatio,timeoutMs:this.deepZoomTimeoutMs}}
      @deepZoomRequested=${()=>{this.deepZoomUrl=e.url}}
      @deepZoomReady=${()=>{this.deepZoomReady=!0,this.dispatchEvent(new CustomEvent("deepZoomOpened",{detail:{image:e}}))}}
      @deepZoomExit=${this.closeDeepZoom}
      @deepZoomFailed=${i=>{this.failedDeepZoom.add(e.url),this.closeDeepZoom(),this.dispatchEvent(new CustomEvent("deepZoomFailed",{detail:{image:e,reason:i.detail.reason}}))}}
    ></ia-imgview-deep-zoom>`}slideTemplate(e,t=!1){return a`<ia-imgview-slide
      .image=${e}
      .thumbnailOnly=${t?this.shouldHoldBack(e):this.isHeld(e)}
      .largeImageBytes=${this.largeImageBytes}
      .skipScreenSize=${this.failedScreenSizes.has(e.url)}
      .screenSizeTimeoutMs=${this.screenSizeTimeoutMs}
    ></ia-imgview-slide>`}shouldHoldBack(e){const t=this.screenSizeCopy(e);return t&&this.screenSizeLoader.has(t)?!1:y(e,this.largeImageBytes)&&!this.loadedUrls.has(e.url)}isHeld(e){const t=this.screenSizeCopy(e);return!!t&&this.unaskedCopies.has(t)&&!this.screenSizeLoader.requested(t)}holdWhileFlipping(e){if(this.movedTo?.url===e.url)return;const t=performance.now(),i=!!this.movedTo&&t-this.movedTo.at<H;this.movedTo={url:e.url,at:this.movedTo?t:-1/0},this.releaseHeldCopy();const s=this.screenSizeCopy(e);!i||!s||this.screenSizeLoader.requested(s)||(this.heldCopy=s,this.unaskedCopies.add(s),this.holdTimer=setTimeout(()=>{this.releaseHeldCopy(),this.askForCopy(s,e),this.updateNotice()},H))}askForCopy(e,t){this.unaskedCopies.delete(e),this.screenSizeLoader.show({url:e,image:t})}releaseHeldCopy(){clearTimeout(this.holdTimer),this.heldCopy=void 0}screenSizeCopy(e){if(!this.failedScreenSizes.has(e.url))return Y(e,this.largeImageBytes)}onScreenSizeFailed(e){const{image:t,reason:i}=e.detail;this.failedScreenSizes.add(t.url),t.screenSizeUrl&&this.screenSizeLoader.giveUp(t.screenSizeUrl,i),this.updateNotice()}get largeImageNoticeTemplate(){const e=this.images[this.currentIndex],t=this.noticeReady&&!this.animating&&this.shouldHoldBack(e)&&!this.screenSizeCopy(e)&&e.url!==this.failedOnScreen,i=Math.max(1,Math.round((e.fileSize??0)/1e6));return a`<div class="large-image-notice" role="status">
      ${t?E(e.url,a`<p>
              ${g(C`This is a large image (${i} MB), so it may take a while to load.`)}
            </p>`):u}
    </div>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=g(C`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return a`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.loadedUrls.add(e.detail.image.url),this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}noteResolved(e){this.resolvedUrls.add(e.url),y(e,this.largeImageBytes)&&this.updateNotice();const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;t.url===this.currentImage?.url&&(this.failedOnScreen=t.url),this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.thumbnailOnly=this.shouldHoldBack(e)||this.isHeld(e),t.largeImageBytes=this.largeImageBytes,t.skipScreenSize=this.failedScreenSizes.has(e.url),t.screenSizeTimeoutMs=this.screenSizeTimeoutMs,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.direction=t,this.preloadAroundIndex(e),$()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.direction=e,this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!$()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return this.loadScreenSizeAt(e);const t=this.images[e]?.url;t!==void 0&&(this.preloadThumbnails(e),this.loadScreenSizeAt(e),this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}neighboursOf(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;return[this.images[t],this.images[i]]}preloadThumbnails(e){for(const{thumbnail:t}of this.neighboursOf(e)){if(!t||this.requestedThumbnails.has(t))continue;this.requestedThumbnails.add(t);const i=new Image;i.src=t}}loadScreenSizeAt(e){if(this.images.length===0)return this.releaseHeldCopy(),this.screenSizeLoader.clear();const t=this.images[e];t&&this.holdWhileFlipping(t);const i=t&&this.screenSizeCopy(t);this.screenSizeLoader.keepOnly([i,...this.screenSizeCopiesAround(e).map(s=>s.url)]),i&&i!==this.heldCopy&&this.askForCopy(i,t)}screenSizeCopiesAround(e){const t=Math.max(0,Math.floor(this.screenSizePreloadCount)||0),i=this.images.length,s=Array.from({length:t},(r,c)=>c+1),n=this.direction==="next"?1:-1,o=[n,-n].flatMap(r=>s.map(c=>((e+r*c)%i+i)%i));return[...new Set(o)].filter(r=>r!==e).flatMap(r=>{const c=this.images[r],b=this.screenSizeCopy(c);return b?[{url:b,image:c}]:[]})}preloadNeighbours(e){this.screenSizeLoader.preload(this.screenSizeCopiesAround(e));for(const t of this.neighboursOf(e)){if(y(t,this.largeImageBytes))continue;const i=new Image;i.src=t.url}}static get styles(){return[L,_`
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

        /* Deep zoom's canvas is drawn over the slide, which it replaces. */
        .deep-zoomed .slide-track {
          visibility: hidden;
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
      `]}};d([h({type:Array})],l.prototype,"images",2);d([h({type:String})],l.prototype,"currentImageName",2);d([h({attribute:"large-image-bytes",converter:e=>e?.trim()?Number(e):S})],l.prototype,"largeImageBytes",2);d([h({type:Number,attribute:"screen-size-timeout-ms"})],l.prototype,"screenSizeTimeoutMs",2);d([h({type:Number,attribute:"screen-size-preload-count"})],l.prototype,"screenSizePreloadCount",2);d([h({type:String,attribute:"zoom-engine"})],l.prototype,"zoomEngine",2);d([h({type:String,attribute:"zoom-scope"})],l.prototype,"zoomScope",2);d([h({type:Number,attribute:"deep-zoom-image-loader-limit"})],l.prototype,"deepZoomImageLoaderLimit",2);d([h({type:Number,attribute:"deep-zoom-max-image-cache-count"})],l.prototype,"deepZoomMaxImageCacheCount",2);d([h({type:Number,attribute:"deep-zoom-max-zoom-pixel-ratio"})],l.prototype,"deepZoomMaxZoomPixelRatio",2);d([h({type:Number,attribute:"deep-zoom-timeout-ms"})],l.prototype,"deepZoomTimeoutMs",2);d([m()],l.prototype,"deepZoomUrl",2);d([m()],l.prototype,"deepZoomReady",2);d([T(".image-area")],l.prototype,"imageArea",2);d([T(".slide-track")],l.prototype,"slideTrack",2);d([m()],l.prototype,"currentIndex",2);d([m()],l.prototype,"animating",2);d([m()],l.prototype,"slideGeneration",2);d([m()],l.prototype,"wrapEdge",2);l=d([k("ia-image-viewer"),Z()],l);const ze=Object.freeze(Object.defineProperty({__proto__:null,get IAImageViewer(){return l}},Symbol.toStringTag,{value:"Module"}));export{I as D,S as L,ze as i};
