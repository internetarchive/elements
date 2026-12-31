const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./openseadragon-CQYVljeP.js","./_commonjsHelpers-CqkleIqs.js"])))=>i.map(i=>d[i]);
import{r as m,n as l,e as $,c as k,i as L,A as u,u as E,b as d,m as w,t as D,a as M,_ as Q,s as C}from"./index-zZ3vKB9B.js";import{i as z}from"./keyed-Q6C4HZQe.js";import{l as _}from"./localized-decorator-D7PKac5N.js";function Z(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const J=30,ee=.25,te=.3,H=300,ie=200,se=80,oe=300,ne=10;class re{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(i.touches.length>1){this.touchStartX=null,this.touchStartY=null;return}if(this.host.imageCount<=1||this.host.gesturesPaused)return;this.host.settleIfAnimating();const s=i.touches[0];this.touchStartX=s.clientX,this.touchStartY=s.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null||i.touches.length>1||this.host.gesturesPaused)return;const s=i.touches[0].clientX-this.touchStartX,o=i.touches[0].clientY-this.touchStartY,n=Math.abs(s)>Math.abs(o)&&Math.abs(s)>ne;!this.swiping&&n&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=s,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const s=i.changedTouches[0].clientX-this.touchStartX,o=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const n=this.host.slideTrack,r=this.host.imageArea;if(!n||!r){this.dragging=!1;return}const a=r.offsetWidth,b=Math.abs(s)/Math.max(o,1),O=Math.abs(s)>a*ee,P=b>te,T=(O||P)&&Math.abs(s)>=J,F=s<0?"next":"prev";this.swipeHandled=!0;const G=(a-Math.abs(s))/a,R=T?Math.round(Math.max(100,Math.min(H,G*H))):ie,B=T?F==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",X=()=>{n.style.transition="",n.style.transform="",T&&this.host.commitDrag(F),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if(Z()){n.style.transform=B,X();return}n.style.transition=`transform ${R}ms ease-out`,n.style.transform=B;let W=!1;const U=()=>{W||(W=!0,n.removeEventListener("transitionend",U),X())};n.addEventListener("transitionend",U),setTimeout(U,R+50)},this.onWheel=i=>{if(this.host.imageCount<=1||this.host.gesturesPaused||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const s=performance.now()-this.wheelAnimationEndTime<oe;if(this.wheelAnimating||s){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<se)return;const o=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,o?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1||i.defaultPrevented)return;const s=i.target;s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable||(i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext())},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}const I=10*1e3*1e3;function x(e,t=I){const i=typeof t=="number"&&t>=0?t:I;return(e.fileSize??0)>i}const K=20*1e3;function V(e,t=I){return x(e,t)?e.screenSizeUrl:void 0}const S={imageLoaderLimit:2,maxImageCacheCount:100,maxZoomPixelRatio:2,timeoutMs:30*1e3,tilesAfterZoom:1.25},ae=/^(.+\/iiif\/\d\/[^/?#]+)\/(?:full|square|\d+,\d+,\d+,\d+)\/[^/]+\/[^/]+\/[^/?#]+\.\w+(?:[?#].*)?$/;function le(e){if(e.iiifInfoUrl)return e.iiifInfoUrl;const t=e.screenSizeUrl?.match(ae);return t?`${t[1]}/info.json`:void 0}var he=Object.defineProperty,de=Object.getOwnPropertyDescriptor,f=(e,t,i,s)=>{for(var o=s>1?void 0:s?de(t,i):t,n=e.length-1,r;n>=0;n--)(r=e[n])&&(o=(s?r(t,i,o):r(o))||o);return s&&o&&he(t,i,o),o};let p=class extends L{constructor(){super(...arguments),this.thumbnailOnly=!1,this.largeImageBytes=I,this.skipScreenSize=!1,this.screenSizeTimeoutMs=K,this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.markThumbnailFailed=e=>{this.isShowing(e)&&(this.thumbnailFailed=!0)},this.markLoaded=e=>{this.isShowing(e)&&(this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.report("imageLoaded"))},this.markFailed=e=>{if(!this.isShowing(e))return;const t=this.screenSizeUrl;if(t)return this.giveUpOnScreenSize(t,"failed");this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}get loadedImage(){return this.loaded?this.imageElement:void 0}willUpdate(e){if(e.has("image")){const t=e.get("image");t&&t.url!==this.image?.url&&this.cancelLargeDownload(t),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.stopSizeWatch()}}updated(){this.checkAlreadyResolved(),this.startSizeWatch(),this.timeScreenSize()}get screenSizeUrl(){if(!this.image||this.skipScreenSize)return;const e=V(this.image,this.largeImageBytes);return e===this.failedScreenSizeUrl?void 0:e}get source(){return this.screenSizeUrl??this.image?.url}timeScreenSize(){const e=this.screenSizeUrl;if(!(e&&!this.thumbnailOnly&&!this.visible&&!this.loaded)||!this.isConnected)return this.stopScreenSizeTimer();e!==this.timedUrl&&(this.stopScreenSizeTimer(),this.timedUrl=e,Number.isFinite(this.screenSizeTimeoutMs)&&(this.screenSizeTimer=setTimeout(()=>{!this.visible&&!this.loaded&&this.giveUpOnScreenSize(e,"timeout")},this.screenSizeTimeoutMs)))}stopScreenSizeTimer(){clearTimeout(this.screenSizeTimer),this.timedUrl=void 0}giveUpOnScreenSize(e,t){this.stopScreenSizeTimer(),this.stopSizeWatch(),this.imageElement?.removeAttribute("src"),this.visible=!1,this.failedScreenSizeUrl=e,this.dispatchEvent(new CustomEvent("screenSizeFailed",{detail:{image:this.image,reason:t},bubbles:!0}))}connectedCallback(){super.connectedCallback();const e=this.imageElement;e&&this.source&&!e.hasAttribute("src")&&(e.src=this.source),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch(),this.stopScreenSizeTimer(),queueMicrotask(()=>{!this.isConnected&&this.image&&this.cancelLargeDownload(this.image)})}cancelLargeDownload(e){const t=this.imageElement;t&&!t.complete&&x(e,this.largeImageBytes)&&t.removeAttribute("src")}render(){if(!this.image)return u;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return d`
      <a
        class=${E(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly?u:z(this.source,d`<img
                class=${E(e)}
                src=${this.source??u}
                alt=${this.image.title??this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`)}
        <div class="loading-spinner"></div>
        ${this.failed?d`<p class="image-failed">
              ${w("This image could not be loaded.")}
            </p>`:u}
      </a>
    `}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?u:d`${z(`${this.image?.url}|${e}`,d`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`)}`}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}isShowing(e){return!e||e.target.isConnected}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.image||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[D,M`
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
      `]}};f([l({type:Object})],p.prototype,"image",2);f([l({type:Boolean})],p.prototype,"thumbnailOnly",2);f([l({attribute:!1})],p.prototype,"largeImageBytes",2);f([l({attribute:!1})],p.prototype,"skipScreenSize",2);f([l({attribute:!1})],p.prototype,"screenSizeTimeoutMs",2);f([m()],p.prototype,"failedScreenSizeUrl",2);f([$(".main-image")],p.prototype,"imageElement",2);f([m()],p.prototype,"loaded",2);f([m()],p.prototype,"visible",2);f([m()],p.prototype,"failed",2);f([m()],p.prototype,"thumbnailFailed",2);p=f([k("ia-imgview-slide"),_()],p);var ce=Object.defineProperty,ue=Object.getOwnPropertyDescriptor,N=(e,t,i,s)=>{for(var o=s>1?void 0:s?ue(t,i):t,n=e.length-1,r;n>=0;n--)(r=e[n])&&(o=(s?r(t,i,o):r(o))||o);return s&&o&&ce(t,i,o),o};let A=class extends L{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0}render(){return d`
      <div class="controls">
        <button
          class="nav-btn prev"
          aria-label=${w("Previous image")}
          @click=${this.onPrevious}
        >
          &#8249;
        </button>
        <div class="counter">
          ${this.currentIndex+1} / ${this.totalImages}
        </div>
        <button
          class="nav-btn next"
          aria-label=${w("Next image")}
          @click=${this.onNext}
        >
          &#8250;
        </button>
      </div>
    `}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[D,M`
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
      `]}};N([l({type:Number})],A.prototype,"currentIndex",2);N([l({type:Number})],A.prototype,"totalImages",2);A=N([k("ia-imgview-controls"),_()],A);var me=Object.defineProperty,pe=Object.getOwnPropertyDescriptor,v=(e,t,i,s)=>{for(var o=s>1?void 0:s?pe(t,i):t,n=e.length-1,r;n>=0;n--)(r=e[n])&&(o=(s?r(t,i,o):r(o))||o);return s&&o&&me(t,i,o),o};const y=1.6,ge=400,fe=1.2,ve=1,we=1.001,be=1.25,ye=100,q=.2,j="Anonymous",Se=e=>({type:"image",url:e,buildPyramid:!1}),xe=(e,t,i)=>{const s=e.ImageTileSource;class o extends s{getImageInfo(r){const a=this;if(!t.complete||!t.naturalWidth){s.prototype.getImageInfo.call(a,r);return}a.width=t.naturalWidth,a.height=t.naturalHeight,a.tileWidth=a.width,a.tileHeight=a.height,a.tileOverlap=0,a.minLevel=0,a.image=t,a.levels=a._buildLevels(t),a.maxLevel=a.levels.length-1,a.raiseEvent("ready",{tileSource:a})}}return new o({type:"image",url:i,buildPyramid:!1,crossOriginPolicy:!1})};let g=class extends L{constructor(){super(...arguments),this.label="",this.active=!1,this.limits={},this.loading=!1,this.ready=!1,this.shown=!1,this.announcement="",this.session=0,this.tiled=!1,this.tilesFailedSent=!1,this.pendingZoom=!1,this.pinchDistance=0,this.onAreaWheel=e=>{!this.active||this.fromToolbar(e)||!e.ctrlKey&&!e.metaKey||(e.preventDefault(),this.zoomBy(Math.pow(be,-e.deltaY/ye),{x:e.clientX,y:e.clientY}))},this.onAreaDoubleClick=e=>{!this.active||this.shown||this.fromToolbar(e)||this.zoomBy(y,{x:e.clientX,y:e.clientY})},this.onAreaTouch=e=>{if(!this.active||this.shown||this.fromToolbar(e))return;if(e.touches.length!==2){this.pinchDistance=0;return}const[t,i]=[e.touches[0],e.touches[1]],s=Math.hypot(t.clientX-i.clientX,t.clientY-i.clientY),o={x:(t.clientX+i.clientX)/2,y:(t.clientY+i.clientY)/2};e.type==="touchmove"&&this.pinchDistance>0&&s>0&&(e.preventDefault(),this.zoomBy(s/this.pinchDistance,o)),this.pinchDistance=s}}connectedCallback(){super.connectedCallback(),this.area=this.parentElement??void 0;const{area:e}=this;e?.addEventListener("wheel",this.onAreaWheel,{passive:!1}),e?.addEventListener("dblclick",this.onAreaDoubleClick),e?.addEventListener("touchstart",this.onAreaTouch,{passive:!1}),e?.addEventListener("touchmove",this.onAreaTouch,{passive:!1})}updated(e){e.has("active")&&(this.active?this.open():e.get("active")===!0&&this.teardown())}disconnectedCallback(){super.disconnectedCallback();const{area:e}=this;e?.removeEventListener("wheel",this.onAreaWheel),e?.removeEventListener("dblclick",this.onAreaDoubleClick),e?.removeEventListener("touchstart",this.onAreaTouch),e?.removeEventListener("touchmove",this.onAreaTouch),this.area=void 0,this.teardown()}get settings(){return{...S,...this.limits}}async open(){const{infoUrl:e,baseUrl:t}=this;if(!e)return this.fail("failed");const i=++this.session;this.loading=!0,this.ready=!1;const s=this.settings;this.timeoutTimer=setTimeout(()=>this.failIfCurrent(i,"timeout"),s.timeoutMs);let o;try{const a=await Q(()=>import("./openseadragon-CQYVljeP.js").then(b=>b.o),__vite__mapDeps([0,1]),import.meta.url);o=a.default,o??=a}catch{return this.failIfCurrent(i,"failed")}await this.updateComplete;const n=this.osdContainer;if(i!==this.session||!n)return;this.lib=o,this.tiled=!t;const r=o({element:n,tileSources:this.baseSource(o,t)??e,crossOriginPolicy:t?!1:j,showNavigationControl:!1,showNavigator:!1,keyboardNavEnabled:!1,blendTime:0,animationTime:Z()?0:fe,imageLoaderLimit:s.imageLoaderLimit,maxImageCacheCount:s.maxImageCacheCount,maxZoomPixelRatio:s.maxZoomPixelRatio,timeout:s.timeoutMs,visibilityRatio:ve,constrainDuringPan:!0,gestureSettingsMouse:{clickToZoom:!1,scrollToZoom:!1,dblClickToZoom:!0},gestureSettingsTouch:{pinchRotate:!1}});this.osd=r,this.watch(r,i)}baseSource(e,t){if(!t)return;const i=this.baseImage,s=!!i&&i.currentSrc===new URL(t,location.href).href;return i&&s?xe(e,i,t):Se(t)}watch(e,t){e.addHandler("open-failed",()=>this.failIfCurrent(t,"failed")),e.addHandler("tile-load-failed",()=>{this.ready?this.tilesFailed(t):this.failIfCurrent(t,"failed")}),e.addHandler("fully-loaded-change",i=>{t!==this.session||this.ready||!i.fullyLoaded||(this.ready=!0,this.loading=!1,clearTimeout(this.timeoutTimer),this.pendingZoom&&(this.pendingZoom=!1,e.viewport.zoomBy(y)))}),e.addHandler("open",()=>this.keepNaturalSize(e)),e.addHandler("resize",()=>this.keepNaturalSize(e)),e.addHandler("zoom",()=>{t===this.session&&this.onZoom(e,t)}),e.addHandler("animation-finish",()=>{t===this.session&&!this.isZoomed(e)&&this.hide()})}keepNaturalSize(e){const t=e.world.getItemAt(0);if(!t||!this.baseUrl)return;const{x:i,y:s}=t.getContentSize(),o=e.viewport.getContainerSize();e.viewport.setMargins({left:Math.max(0,(o.x-i)/2),right:Math.max(0,(o.x-i)/2),top:Math.max(0,(o.y-s)/2),bottom:Math.max(0,(o.y-s)/2)}),this.isZoomed(e)||e.viewport.goHome(!0)}isZoomed(e){const{viewport:t}=e;return t.getZoom()>t.getHomeZoom()*we}onZoom(e,t){this.ready&&this.isZoomed(e)&&(this.show(),this.ensureTiles(e,t)),this.scheduleAnnouncement(e)}show(){this.shown||(this.shown=!0,this.dispatchEvent(new CustomEvent("deepZoomVisible",{detail:{visible:!0}})))}hide(){this.shown&&(this.shown=!1,this.dispatchEvent(new CustomEvent("deepZoomVisible",{detail:{visible:!1}})))}ensureTiles(e,t){const{infoUrl:i}=this;if(this.tiled||!i)return;const{viewport:s}=e,o=s.getHomeZoom()*this.settings.tilesAfterZoom;s.getZoom()<=o||(this.tiled=!0,e.addTiledImage({tileSource:i,crossOriginPolicy:j,x:0,y:0,width:1,error:()=>this.tilesFailed(t)}))}tilesFailed(e){e!==this.session||this.tilesFailedSent||(this.tilesFailedSent=!0,this.dispatchEvent(new CustomEvent("deepZoomTilesFailed")))}scheduleAnnouncement(e){clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{if(e!==this.osd)return;const{viewport:t}=e,i=Math.round(t.getZoom(!0)/t.getHomeZoom()*100);this.announcement=w(C`Zoom ${i}%`)},ge)}failIfCurrent(e,t){e===this.session&&this.fail(t)}fail(e){this.teardown(),this.dispatchEvent(new CustomEvent("deepZoomFailed",{detail:{reason:e}}))}teardown(){this.session++,clearTimeout(this.timeoutTimer),clearTimeout(this.announceTimer);const e=this.osd;if(this.osd=void 0,this.loading=!1,this.ready=!1,this.tiled=!1,this.tilesFailedSent=!1,this.pendingZoom=!1,this.announcement="",this.hide(),!e)return;const t=Array.from(this.osdContainer?.querySelectorAll("canvas")??[]);try{e.destroy()}catch{}finally{for(const i of t)i.width=0,i.height=0}}zoomBy(e,t){const i=this.osd;if(!i||!this.ready||!this.lib){e>1&&(this.pendingZoom=!0);return}i.viewport.zoomBy(e,t?this.pointAt(i,t):void 0),i.viewport.applyConstraints()}pointAt(e,t){const i=e.container.getBoundingClientRect(),s=new this.lib.Point(t.x-i.left,t.y-i.top);return e.viewport.pointFromPixel(s)}fit(){this.osd?.viewport.goHome()}pan(e,t){const i=this.osd;if(!i||!this.lib)return;const{viewport:s}=i,o=s.getBounds();s.panBy(new this.lib.Point(e*o.width*q,t*o.height*q)),s.applyConstraints()}keyActions(e){const t=()=>this.zoomBy(y),i=()=>this.zoomBy(1/y);return{"+":t,"=":t,"-":i,_:i,0:()=>this.fit(),ArrowUp:()=>this.pan(0,-1),ArrowDown:()=>this.pan(0,1),ArrowLeft:e?()=>this.pan(-1,0):void 0,ArrowRight:e?()=>this.pan(1,0):void 0}}onKeydown(e){if(!this.osd||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="Escape"){e.stopPropagation(),this.fit();return}const t=this.keyActions(e.shiftKey)[e.key];t&&(t(),e.preventDefault())}fromToolbar(e){const t=this.shadowRoot?.querySelector(".toolbar");return!!t&&e.composedPath().includes(t)}render(){return this.infoUrl?d`
      <div
        class="osd ${this.shown?"shown":""}"
        role="group"
        aria-label=${w(C`Zoomable image: ${this.label}`)}
        @keydown=${this.onKeydown}
      ></div>
      <div class="toolbar" role="toolbar" aria-label=${w("Zoom")}>
        ${this.zoomInButton} ${this.active?this.activeButtons:u}
      </div>
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${this.announcement}
      </div>
    `:u}get zoomInButton(){const e=this.active&&this.loading;return d`<button
      class="open"
      aria-label=${w("Zoom in")}
      aria-busy=${e?"true":"false"}
      @click=${this.onZoomIn}
    >
      ${this.plus}
    </button>`}onZoomIn(){this.active?this.zoomBy(y):(this.pendingZoom=!0,this.dispatchEvent(new CustomEvent("deepZoomRequested")))}get activeButtons(){return d`
      <button
        aria-label=${w("Zoom out")}
        ?disabled=${!this.ready}
        @click=${()=>this.zoomBy(1/y)}
      >
        ${this.minus}
      </button>
      <button
        aria-label=${w("Fit image to screen")}
        ?disabled=${!this.ready}
        @click=${this.fit}
      >
        ${this.fitIcon}
      </button>
      ${this.loading?d`<span class="spinner" aria-hidden="true"></span>`:u}
    `}get plus(){return d`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>`}get minus(){return d`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" />
    </svg>`}get fitIcon(){return d`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>`}static get styles(){return[D,M`
        :host {
          --imgview-zoom-color--: var(
            --image-viewer-text-color,
            var(--true-white)
          );
          position: absolute;
          inset: 0;
          /* Under the viewer's previous and next buttons, which sit at the
             sides of the picture. */
          z-index: 0;
          /* Only the buttons and, once shown, the canvas take the pointer. */
          pointer-events: none;
        }

        /* Always laid out, so it draws at the same size as the picture it
           will cover, but only seen once the zoom has left fit. */
        .osd {
          position: absolute;
          inset: 0;
          visibility: hidden;
        }

        .osd.shown {
          visibility: visible;
          pointer-events: auto;
        }

        .osd:focus-within {
          outline: none;
        }

        .toolbar {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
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
      `]}};v([l({attribute:!1})],g.prototype,"infoUrl",2);v([l({attribute:!1})],g.prototype,"baseUrl",2);v([l({attribute:!1})],g.prototype,"baseImage",2);v([l({attribute:!1})],g.prototype,"label",2);v([l({type:Boolean,reflect:!0})],g.prototype,"active",2);v([l({attribute:!1})],g.prototype,"limits",2);v([m()],g.prototype,"loading",2);v([m()],g.prototype,"ready",2);v([m()],g.prototype,"shown",2);v([m()],g.prototype,"announcement",2);v([$(".osd")],g.prototype,"osdContainer",2);g=v([k("ia-imgview-deep-zoom"),_()],g);const Ie=500,Y=500;class Te{constructor(t){this.held=new Map,this.arrived=new Set,this.queue=[],this.onEnd=t}has(t){return this.arrived.has(t)}requested(t){return this.arrived.has(t)||this.held.has(t)}show(t){this.request(t,!1)}preload(t){this.stopWaiting(),!ze()&&(this.queue=t,this.timer=setTimeout(()=>{this.timer=void 0,this.loadNext()},Ie))}keepOnly(t){this.stopWaiting(),this.queue=[];const i=new Set(t);for(const s of[...this.held.keys()])i.has(s)||this.drop(s,"canceled")}giveUp(t,i){this.queue=this.queue.filter(s=>s.url!==t),this.drop(t,i),this.loadNext()}clear(){this.keepOnly([])}request(t,i){if(this.held.has(t.url))return;const s=new Image,o={...t,element:s,preload:i,startedAt:performance.now(),pending:!this.arrived.has(t.url)};s.onload=()=>{this.arrived.add(t.url),this.settle(o,"loaded"),this.loadNext()},s.onerror=()=>{this.giveUp(t.url,"failed")},this.held.set(t.url,o),s.src=t.url}settle(t,i){if(!t.pending)return;t.pending=!1;const{image:s,preload:o,startedAt:n}=t;this.onEnd({image:s,preload:o,outcome:i,durationMs:performance.now()-n})}drop(t,i){const s=this.held.get(t);s&&(this.held.delete(t),s.element.onload=s.element.onerror=null,s.pending&&s.element.removeAttribute("src"),this.settle(s,i))}stopWaiting(){clearTimeout(this.timer),this.timer=void 0}loadNext(){if(this.timer!==void 0||[...this.held.values()].some(i=>i.pending))return;const t=this.queue.find(i=>!this.held.has(i.url));t&&this.request(t,!0)}}function ze(){const{connection:e}=navigator;return!!e?.saveData}var Ee=Object.defineProperty,Ce=Object.getOwnPropertyDescriptor,c=(e,t,i,s)=>{for(var o=s>1?void 0:s?Ce(t,i):t,n=e.length-1,r;n>=0;n--)(r=e[n])&&(o=(s?r(t,i,o):r(o))||o);return s&&o&&Ee(t,i,o),o};let h=class extends L{constructor(){super(...arguments),this.images=[],this.largeImageBytes=I,this.screenSizeTimeoutMs=K,this.screenSizePreloadCount=1,this.zoomEngine="default",this.zoomScope="all",this.zoomStart="zoom",this.deepZoomTilesAfterZoom=S.tilesAfterZoom,this.deepZoomImageLoaderLimit=S.imageLoaderLimit,this.deepZoomMaxImageCacheCount=S.maxImageCacheCount,this.deepZoomMaxZoomPixelRatio=S.maxZoomPixelRatio,this.deepZoomTimeoutMs=S.timeoutMs,this.deepZoomReady=!1,this.failedDeepZoom=new Set,this.failedScreenSizes=new Set,this.screenSizeLoader=new Te(e=>{const{screenSizeUrl:t}=e.image;e.outcome==="canceled"&&t&&this.unaskedCopies.add(t),this.dispatchEvent(new CustomEvent("screenSizeRequestEnded",{detail:e}))}),this.unaskedCopies=new Set,this.direction="next",this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.loadedUrls=new Set,this.noticeReady=!1,this.preloadPendingIndex=null,this.requestedThumbnails=new Set,this.gestures=new re(this),this.closeDeepZoom=()=>{this.deepZoomUrl=void 0,this.deepZoomReady=!1,this.deepZoomOpenedFor=void 0}}get gesturesPaused(){return this.deepZoomReady}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if((e.has("currentIndex")||e.has("images"))&&(this.failedOnScreen=void 0),e.has("images")&&this.failedDeepZoom.clear(),e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}else e.has("largeImageBytes")&&this.preloadAroundIndex(this.slideTarget??this.currentIndex);this.closeStaleDeepZoom(),this.startDeepZoomIfDue()}closeStaleDeepZoom(){const e=this.currentImage;this.deepZoomUrl&&(this.deepZoomUrl!==e?.url||!e||!this.deepZoomInfoUrl(e))&&this.closeDeepZoom()}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const o=this.images.findIndex(n=>n.name===this.currentImageName);if(o>=0)return o}const i=t?.[this.currentIndex]?.name;if(i){const o=this.images.findIndex(n=>n.name===i);if(o>=0)return o}const s=this.currentImageName?this.images.findIndex(o=>o.name===this.currentImageName):-1;return s>=0?s:0}disconnectedCallback(){super.disconnectedCallback(),this.closeDeepZoom(),queueMicrotask(()=>{this.isConnected||(this.releaseHeldCopy(),this.screenSizeLoader.clear(),this.unaskedCopies.clear(),this.requestUpdate())})}updated(){this.images.length===0?this.noticeReady=!1:this.noticeReady||requestAnimationFrame(()=>{this.noticeReady=!0,this.updateNotice()})}updateNotice(){this.gestures.dragging||this.requestUpdate()}render(){if(this.images.length===0)return u;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,s={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},o=(this.currentIndex-1+this.images.length)%this.images.length,n=(this.currentIndex+1)%this.images.length,r=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,a=e?this.images[o]:r,b=e?this.images[n]:r,O=e||r!==null&&this.slideDirection==="prev",P=e||r!==null&&this.slideDirection==="next",T=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex;return d`
      <div class="viewer">
        <div class=${E(this.imageAreaClasses)}>
          ${this.wrapEdge?d`<div
                class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                @animationend=${this.onWrapGlowEnd}
              ></div>`:u}
          ${this.largeImageNoticeTemplate}
          ${z(this.slideGeneration,d`<div
              class=${E(s)}
              @animationend=${this.onSlideEnd}
              @imageLoaded=${this.onImageLoaded}
              @imageFailed=${this.onImageFailed}
              @screenSizeFailed=${this.onScreenSizeFailed}
              @imageActivated=${this.onImageActivated}
            >
              ${O&&a?this.slideTemplate(a,!0):u}
              ${this.slideTemplate(t)}
              ${P&&b?this.slideTemplate(b,!0):u}
            </div>`)}
          ${this.deepZoomTemplate(t)}
        </div>
        ${i?d`
              <ia-imgview-controls
                .currentIndex=${T}
                .totalImages=${this.images.length}
                @showPrevious=${this.showPrevious}
                @showNext=${this.showNext}
              ></ia-imgview-controls>
            `:u}
        ${this.announcementTemplate}
      </div>
    `}get imageAreaClasses(){return{"image-area":!0,"deep-zoomed":this.deepZoomReady,"deep-zoom-active":!!this.deepZoomUrl}}deepZoomInfoUrl(e){if(this.zoomEngine==="openseadragon"&&!(this.zoomScope==="large"&&!x(e,this.largeImageBytes)))return le(e)}loadedImageFor(e){const t=this.shadowRoot?.querySelectorAll("ia-imgview-slide")??[];for(const i of t)if(i.image?.url===e.url)return i.loadedImage}deepZoomTemplate(e){const t=this.deepZoomInfoUrl(e);return!t||this.failedDeepZoom.has(e.url)?u:z(e.url,d`<ia-imgview-deep-zoom
        .infoUrl=${t}
        .baseUrl=${this.screenSizeCopy(e)??e.url}
        .baseImage=${this.loadedImageFor(e)}
        .label=${e.title??e.name}
        .active=${this.deepZoomUrl===e.url}
        .limits=${{imageLoaderLimit:this.deepZoomImageLoaderLimit,maxImageCacheCount:this.deepZoomMaxImageCacheCount,maxZoomPixelRatio:this.deepZoomMaxZoomPixelRatio,timeoutMs:this.deepZoomTimeoutMs,tilesAfterZoom:this.deepZoomTilesAfterZoom}}
        @deepZoomRequested=${()=>{this.deepZoomUrl=e.url}}
        @deepZoomVisible=${i=>{this.deepZoomReady=i.detail.visible,i.detail.visible&&this.deepZoomOpenedFor!==e.url&&(this.deepZoomOpenedFor=e.url,this.dispatchEvent(new CustomEvent("deepZoomOpened",{detail:{image:e}})))}}
        @deepZoomTilesFailed=${()=>this.dispatchEvent(new CustomEvent("deepZoomFailed",{detail:{image:e,reason:"tiles"}}))}
        @deepZoomFailed=${i=>{this.failedDeepZoom.add(e.url),this.closeDeepZoom(),this.dispatchEvent(new CustomEvent("deepZoomFailed",{detail:{image:e,reason:i.detail.reason}}))}}
      ></ia-imgview-deep-zoom>`)}startDeepZoomIfDue(){const e=this.currentImage;this.zoomStart!=="open"||!e||this.animating||this.deepZoomUrl===e.url||this.failedDeepZoom.has(e.url)||!this.loadedUrls.has(e.url)||!this.deepZoomInfoUrl(e)||(this.deepZoomUrl=e.url)}slideTemplate(e,t=!1){return d`<ia-imgview-slide
      .image=${e}
      .thumbnailOnly=${t?this.shouldHoldBack(e):this.isHeld(e)}
      .largeImageBytes=${this.largeImageBytes}
      .skipScreenSize=${this.failedScreenSizes.has(e.url)}
      .screenSizeTimeoutMs=${this.screenSizeTimeoutMs}
    ></ia-imgview-slide>`}shouldHoldBack(e){const t=this.screenSizeCopy(e);return t&&this.screenSizeLoader.has(t)?!1:x(e,this.largeImageBytes)&&!this.loadedUrls.has(e.url)}isHeld(e){const t=this.screenSizeCopy(e);return!!t&&this.unaskedCopies.has(t)&&!this.screenSizeLoader.requested(t)}holdWhileFlipping(e){if(this.movedTo?.url===e.url)return;const t=performance.now(),i=!!this.movedTo&&t-this.movedTo.at<Y;this.movedTo={url:e.url,at:this.movedTo?t:-1/0},this.releaseHeldCopy();const s=this.screenSizeCopy(e);!i||!s||this.screenSizeLoader.requested(s)||(this.heldCopy=s,this.unaskedCopies.add(s),this.holdTimer=setTimeout(()=>{this.releaseHeldCopy(),this.askForCopy(s,e),this.updateNotice()},Y))}askForCopy(e,t){this.unaskedCopies.delete(e),this.screenSizeLoader.show({url:e,image:t})}releaseHeldCopy(){clearTimeout(this.holdTimer),this.heldCopy=void 0}screenSizeCopy(e){if(!this.failedScreenSizes.has(e.url))return V(e,this.largeImageBytes)}onScreenSizeFailed(e){const{image:t,reason:i}=e.detail;this.failedScreenSizes.add(t.url),t.screenSizeUrl&&this.screenSizeLoader.giveUp(t.screenSizeUrl,i),this.updateNotice()}get largeImageNoticeTemplate(){const e=this.images[this.currentIndex],t=this.noticeReady&&!this.animating&&this.shouldHoldBack(e)&&!this.screenSizeCopy(e)&&e.url!==this.failedOnScreen,i=Math.max(1,Math.round((e.fileSize??0)/1e6));return d`<div class="large-image-notice" role="status">
      ${t?z(e.url,d`<p>
              ${w(C`This is a large image (${i} MB), so it may take a while to load.`)}
            </p>`):u}
    </div>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=w(C`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return d`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.loadedUrls.add(e.detail.image.url),this.startDeepZoomIfDue(),this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}noteResolved(e){this.resolvedUrls.add(e.url),x(e,this.largeImageBytes)&&this.updateNotice();const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;t.url===this.currentImage?.url&&(this.failedOnScreen=t.url),this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()||this.zoomStart==="open"&&this.deepZoomUrl===e.detail.image.url){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.thumbnailOnly=this.shouldHoldBack(e)||this.isHeld(e),t.largeImageBytes=this.largeImageBytes,t.skipScreenSize=this.failedScreenSizes.has(e.url),t.screenSizeTimeoutMs=this.screenSizeTimeoutMs,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.direction=t,this.preloadAroundIndex(e),Z()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.direction=e,this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!Z()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages(),this.startDeepZoomIfDue()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return this.loadScreenSizeAt(e);const t=this.images[e]?.url;t!==void 0&&(this.preloadThumbnails(e),this.loadScreenSizeAt(e),this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}neighboursOf(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;return[this.images[t],this.images[i]]}preloadThumbnails(e){for(const{thumbnail:t}of this.neighboursOf(e)){if(!t||this.requestedThumbnails.has(t))continue;this.requestedThumbnails.add(t);const i=new Image;i.src=t}}loadScreenSizeAt(e){if(this.images.length===0)return this.releaseHeldCopy(),this.screenSizeLoader.clear();const t=this.images[e];t&&this.holdWhileFlipping(t);const i=t&&this.screenSizeCopy(t);this.screenSizeLoader.keepOnly([i,...this.screenSizeCopiesAround(e).map(s=>s.url)]),i&&i!==this.heldCopy&&this.askForCopy(i,t)}screenSizeCopiesAround(e){const t=Math.max(0,Math.floor(this.screenSizePreloadCount)||0),i=this.images.length,s=Array.from({length:t},(r,a)=>a+1),o=this.direction==="next"?1:-1,n=[o,-o].flatMap(r=>s.map(a=>((e+r*a)%i+i)%i));return[...new Set(n)].filter(r=>r!==e).flatMap(r=>{const a=this.images[r],b=this.screenSizeCopy(a);return b?[{url:b,image:a}]:[]})}preloadNeighbours(e){this.screenSizeLoader.preload(this.screenSizeCopiesAround(e));for(const t of this.neighboursOf(e)){if(x(t,this.largeImageBytes))continue;const i=new Image;i.src=t.url}}static get styles(){return[D,M`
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

        /* The page's own pinch zoom would take the pinch from deep zoom. */
        .deep-zoom-active {
          touch-action: pan-y;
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
      `]}};c([l({type:Array})],h.prototype,"images",2);c([l({type:String})],h.prototype,"currentImageName",2);c([l({attribute:"large-image-bytes",converter:e=>e?.trim()?Number(e):I})],h.prototype,"largeImageBytes",2);c([l({type:Number,attribute:"screen-size-timeout-ms"})],h.prototype,"screenSizeTimeoutMs",2);c([l({type:Number,attribute:"screen-size-preload-count"})],h.prototype,"screenSizePreloadCount",2);c([l({type:String,attribute:"zoom-engine"})],h.prototype,"zoomEngine",2);c([l({type:String,attribute:"zoom-scope"})],h.prototype,"zoomScope",2);c([l({type:String,attribute:"zoom-start"})],h.prototype,"zoomStart",2);c([l({type:Number,attribute:"deep-zoom-tiles-after-zoom"})],h.prototype,"deepZoomTilesAfterZoom",2);c([l({type:Number,attribute:"deep-zoom-image-loader-limit"})],h.prototype,"deepZoomImageLoaderLimit",2);c([l({type:Number,attribute:"deep-zoom-max-image-cache-count"})],h.prototype,"deepZoomMaxImageCacheCount",2);c([l({type:Number,attribute:"deep-zoom-max-zoom-pixel-ratio"})],h.prototype,"deepZoomMaxZoomPixelRatio",2);c([l({type:Number,attribute:"deep-zoom-timeout-ms"})],h.prototype,"deepZoomTimeoutMs",2);c([m()],h.prototype,"deepZoomUrl",2);c([m()],h.prototype,"deepZoomReady",2);c([$(".image-area")],h.prototype,"imageArea",2);c([$(".slide-track")],h.prototype,"slideTrack",2);c([m()],h.prototype,"currentIndex",2);c([m()],h.prototype,"animating",2);c([m()],h.prototype,"slideGeneration",2);c([m()],h.prototype,"wrapEdge",2);h=c([k("ia-image-viewer"),_()],h);const ke=Object.freeze(Object.defineProperty({__proto__:null,get IAImageViewer(){return h}},Symbol.toStringTag,{value:"Module"}));export{S as D,I as L,ke as i};
