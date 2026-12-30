import{r as p,n as c,e as k,c as A,i as $,A as g,u as E,b as o,m as b,t as L,a as D,s as X}from"./index-C-a6ihFw.js";import{i as y}from"./keyed-BDxXZAyB.js";import{l as M}from"./localized-decorator-Cx1pDClD.js";function C(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const R=30,Y=.25,G=.3,W=300,V=200,K=80,Z=300,J=10;class Q{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1)return;this.host.settleIfAnimating();const s=i.touches[0];this.touchStartX=s.clientX,this.touchStartY=s.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;const s=i.touches[0].clientX-this.touchStartX,n=i.touches[0].clientY-this.touchStartY,r=Math.abs(s)>Math.abs(n)&&Math.abs(s)>J;!this.swiping&&r&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=s,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const s=i.changedTouches[0].clientX-this.touchStartX,n=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const r=this.host.slideTrack,a=this.host.imageArea;if(!r||!a){this.dragging=!1;return}const h=a.offsetWidth,f=Math.abs(s)/Math.max(n,1),I=Math.abs(s)>h*Y,T=f>G,S=(I||T)&&Math.abs(s)>=R,O=s<0?"next":"prev";this.swipeHandled=!0;const B=(h-Math.abs(s))/h,N=S?Math.round(Math.max(100,Math.min(W,B*W))):V,F=S?O==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",P=()=>{r.style.transition="",r.style.transform="",S&&this.host.commitDrag(O),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if(C()){r.style.transform=F,P();return}r.style.transition=`transform ${N}ms ease-out`,r.style.transform=F;let U=!1;const z=()=>{U||(U=!0,r.removeEventListener("transitionend",z),P())};r.addEventListener("transitionend",z),setTimeout(z,N+50)},this.onWheel=i=>{if(this.host.imageCount<=1||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const s=performance.now()-this.wheelAnimationEndTime<Z;if(this.wheelAnimating||s){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<K)return;const n=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,n?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1)return;const s=i.target;s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable||(i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext())},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}const v=10*1e3*1e3;function w(e,t=v){const i=typeof t=="number"&&t>=0?t:v;return(e.fileSize??0)>i}const H=20*1e3;function j(e,t=v){return w(e,t)?e.screenSizeUrl:void 0}var ee=Object.defineProperty,te=Object.getOwnPropertyDescriptor,u=(e,t,i,s)=>{for(var n=s>1?void 0:s?te(t,i):t,r=e.length-1,a;r>=0;r--)(a=e[r])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&ee(t,i,n),n};let d=class extends ${constructor(){super(...arguments),this.thumbnailOnly=!1,this.largeImageBytes=v,this.skipScreenSize=!1,this.screenSizeTimeoutMs=H,this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.markThumbnailFailed=e=>{this.isShowing(e)&&(this.thumbnailFailed=!0)},this.markLoaded=e=>{this.isShowing(e)&&(this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.report("imageLoaded"))},this.markFailed=e=>{if(!this.isShowing(e))return;const t=this.screenSizeUrl;if(t)return this.giveUpOnScreenSize(t,"failed");this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}willUpdate(e){if(e.has("image")){const t=e.get("image");t&&t.url!==this.image?.url&&this.cancelLargeDownload(t),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.stopSizeWatch()}}updated(){this.checkAlreadyResolved(),this.startSizeWatch(),this.timeScreenSize()}get screenSizeUrl(){if(!this.image||this.skipScreenSize)return;const e=j(this.image,this.largeImageBytes);return e===this.failedScreenSizeUrl?void 0:e}get source(){return this.screenSizeUrl??this.image?.url}timeScreenSize(){const e=this.screenSizeUrl;if(!(e&&!this.thumbnailOnly&&!this.visible&&!this.loaded)||!this.isConnected)return this.stopScreenSizeTimer();e!==this.timedUrl&&(this.stopScreenSizeTimer(),this.timedUrl=e,Number.isFinite(this.screenSizeTimeoutMs)&&(this.screenSizeTimer=setTimeout(()=>{!this.visible&&!this.loaded&&this.giveUpOnScreenSize(e,"timeout")},this.screenSizeTimeoutMs)))}stopScreenSizeTimer(){clearTimeout(this.screenSizeTimer),this.timedUrl=void 0}giveUpOnScreenSize(e,t){this.stopScreenSizeTimer(),this.stopSizeWatch(),this.imageElement?.removeAttribute("src"),this.visible=!1,this.failedScreenSizeUrl=e,this.dispatchEvent(new CustomEvent("screenSizeFailed",{detail:{image:this.image,reason:t},bubbles:!0}))}connectedCallback(){super.connectedCallback();const e=this.imageElement;e&&this.source&&!e.hasAttribute("src")&&(e.src=this.source),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch(),this.stopScreenSizeTimer(),queueMicrotask(()=>{!this.isConnected&&this.image&&this.cancelLargeDownload(this.image)})}cancelLargeDownload(e){const t=this.imageElement;t&&!t.complete&&w(e,this.largeImageBytes)&&t.removeAttribute("src")}render(){if(!this.image)return g;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return o`
      <a
        class=${E(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly?g:y(this.source,o`<img
                class=${E(e)}
                src=${this.source??g}
                alt=${this.image.title??this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`)}
        <div class="loading-spinner"></div>
        ${this.failed?o`<p class="image-failed">
              ${b("This image could not be loaded.")}
            </p>`:g}
      </a>
    `}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?g:o`${y(`${this.image?.url}|${e}`,o`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`)}`}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}isShowing(e){return!e||e.target.isConnected}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.image||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[L,D`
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
      `]}};u([c({type:Object})],d.prototype,"image",2);u([c({type:Boolean})],d.prototype,"thumbnailOnly",2);u([c({attribute:!1})],d.prototype,"largeImageBytes",2);u([c({attribute:!1})],d.prototype,"skipScreenSize",2);u([c({attribute:!1})],d.prototype,"screenSizeTimeoutMs",2);u([p()],d.prototype,"failedScreenSizeUrl",2);u([k(".main-image")],d.prototype,"imageElement",2);u([p()],d.prototype,"loaded",2);u([p()],d.prototype,"visible",2);u([p()],d.prototype,"failed",2);u([p()],d.prototype,"thumbnailFailed",2);d=u([A("ia-imgview-slide"),M()],d);var ie=Object.defineProperty,se=Object.getOwnPropertyDescriptor,_=(e,t,i,s)=>{for(var n=s>1?void 0:s?se(t,i):t,r=e.length-1,a;r>=0;r--)(a=e[r])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&ie(t,i,n),n};let x=class extends ${constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0}render(){return o`
      <div class="controls">
        <button
          class="nav-btn prev"
          aria-label=${b("Previous image")}
          @click=${this.onPrevious}
        >
          &#8249;
        </button>
        <div class="counter">
          ${this.currentIndex+1} / ${this.totalImages}
        </div>
        <button
          class="nav-btn next"
          aria-label=${b("Next image")}
          @click=${this.onNext}
        >
          &#8250;
        </button>
      </div>
    `}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[L,D`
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
      `]}};_([c({type:Number})],x.prototype,"currentIndex",2);_([c({type:Number})],x.prototype,"totalImages",2);x=_([A("ia-imgview-controls"),M()],x);const ne=500,q=500;class re{constructor(t){this.held=new Map,this.arrived=new Set,this.queue=[],this.onEnd=t}has(t){return this.arrived.has(t)}requested(t){return this.arrived.has(t)||this.held.has(t)}show(t){this.request(t,!1)}preload(t){this.stopWaiting(),!ae()&&(this.queue=t,this.timer=setTimeout(()=>{this.timer=void 0,this.loadNext()},ne))}keepOnly(t){this.stopWaiting(),this.queue=[];const i=new Set(t);for(const s of[...this.held.keys()])i.has(s)||this.drop(s,"canceled")}giveUp(t,i){this.queue=this.queue.filter(s=>s.url!==t),this.drop(t,i),this.loadNext()}clear(){this.keepOnly([])}request(t,i){if(this.held.has(t.url))return;const s=new Image,n={...t,element:s,preload:i,startedAt:performance.now(),pending:!this.arrived.has(t.url)};s.onload=()=>{this.arrived.add(t.url),this.settle(n,"loaded"),this.loadNext()},s.onerror=()=>{this.giveUp(t.url,"failed")},this.held.set(t.url,n),s.src=t.url}settle(t,i){if(!t.pending)return;t.pending=!1;const{image:s,preload:n,startedAt:r}=t;this.onEnd({image:s,preload:n,outcome:i,durationMs:performance.now()-r})}drop(t,i){const s=this.held.get(t);s&&(this.held.delete(t),s.element.onload=s.element.onerror=null,s.pending&&s.element.removeAttribute("src"),this.settle(s,i))}stopWaiting(){clearTimeout(this.timer),this.timer=void 0}loadNext(){if(this.timer!==void 0||[...this.held.values()].some(i=>i.pending))return;const t=this.queue.find(i=>!this.held.has(i.url));t&&this.request(t,!0)}}function ae(){const{connection:e}=navigator;return!!e?.saveData}var oe=Object.defineProperty,le=Object.getOwnPropertyDescriptor,m=(e,t,i,s)=>{for(var n=s>1?void 0:s?le(t,i):t,r=e.length-1,a;r>=0;r--)(a=e[r])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&oe(t,i,n),n};let l=class extends ${constructor(){super(...arguments),this.images=[],this.largeImageBytes=v,this.screenSizeTimeoutMs=H,this.screenSizePreloadCount=1,this.failedScreenSizes=new Set,this.screenSizeLoader=new re(e=>{const{screenSizeUrl:t}=e.image;e.outcome==="canceled"&&t&&this.unaskedCopies.add(t),this.dispatchEvent(new CustomEvent("screenSizeRequestEnded",{detail:e}))}),this.unaskedCopies=new Set,this.direction="next",this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.loadedUrls=new Set,this.noticeReady=!1,this.preloadPendingIndex=null,this.requestedThumbnails=new Set,this.gestures=new Q(this)}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if((e.has("currentIndex")||e.has("images"))&&(this.failedOnScreen=void 0),e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}else e.has("largeImageBytes")&&this.preloadAroundIndex(this.slideTarget??this.currentIndex)}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const n=this.images.findIndex(r=>r.name===this.currentImageName);if(n>=0)return n}const i=t?.[this.currentIndex]?.name;if(i){const n=this.images.findIndex(r=>r.name===i);if(n>=0)return n}const s=this.currentImageName?this.images.findIndex(n=>n.name===this.currentImageName):-1;return s>=0?s:0}disconnectedCallback(){super.disconnectedCallback(),queueMicrotask(()=>{this.isConnected||(this.releaseHeldCopy(),this.screenSizeLoader.clear(),this.unaskedCopies.clear(),this.requestUpdate())})}updated(){this.images.length===0?this.noticeReady=!1:this.noticeReady||requestAnimationFrame(()=>{this.noticeReady=!0,this.updateNotice()})}updateNotice(){this.gestures.dragging||this.requestUpdate()}render(){if(this.images.length===0)return g;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,s={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},n=(this.currentIndex-1+this.images.length)%this.images.length,r=(this.currentIndex+1)%this.images.length,a=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,h=e?this.images[n]:a,f=e?this.images[r]:a,I=e||a!==null&&this.slideDirection==="prev",T=e||a!==null&&this.slideDirection==="next",S=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex;return o`
      <div class="viewer">
        <div class="image-area">
          ${this.wrapEdge?o`<div
                class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                @animationend=${this.onWrapGlowEnd}
              ></div>`:g}
          ${this.largeImageNoticeTemplate}
          ${y(this.slideGeneration,o`<div
              class=${E(s)}
              @animationend=${this.onSlideEnd}
              @imageLoaded=${this.onImageLoaded}
              @imageFailed=${this.onImageFailed}
              @screenSizeFailed=${this.onScreenSizeFailed}
              @imageActivated=${this.onImageActivated}
            >
              ${I&&h?this.slideTemplate(h,!0):g}
              ${this.slideTemplate(t)}
              ${T&&f?this.slideTemplate(f,!0):g}
            </div>`)}
        </div>
        ${i?o`
              <ia-imgview-controls
                .currentIndex=${S}
                .totalImages=${this.images.length}
                @showPrevious=${this.showPrevious}
                @showNext=${this.showNext}
              ></ia-imgview-controls>
            `:g}
        ${this.announcementTemplate}
      </div>
    `}slideTemplate(e,t=!1){return o`<ia-imgview-slide
      .image=${e}
      .thumbnailOnly=${t?this.shouldHoldBack(e):this.isHeld(e)}
      .largeImageBytes=${this.largeImageBytes}
      .skipScreenSize=${this.failedScreenSizes.has(e.url)}
      .screenSizeTimeoutMs=${this.screenSizeTimeoutMs}
    ></ia-imgview-slide>`}shouldHoldBack(e){const t=this.screenSizeCopy(e);return t&&this.screenSizeLoader.has(t)?!1:w(e,this.largeImageBytes)&&!this.loadedUrls.has(e.url)}isHeld(e){const t=this.screenSizeCopy(e);return!!t&&this.unaskedCopies.has(t)&&!this.screenSizeLoader.requested(t)}holdWhileFlipping(e){if(this.movedTo?.url===e.url)return;const t=performance.now(),i=!!this.movedTo&&t-this.movedTo.at<q;this.movedTo={url:e.url,at:this.movedTo?t:-1/0},this.releaseHeldCopy();const s=this.screenSizeCopy(e);!i||!s||this.screenSizeLoader.requested(s)||(this.heldCopy=s,this.unaskedCopies.add(s),this.holdTimer=setTimeout(()=>{this.releaseHeldCopy(),this.askForCopy(s,e),this.updateNotice()},q))}askForCopy(e,t){this.unaskedCopies.delete(e),this.screenSizeLoader.show({url:e,image:t})}releaseHeldCopy(){clearTimeout(this.holdTimer),this.heldCopy=void 0}screenSizeCopy(e){if(!this.failedScreenSizes.has(e.url))return j(e,this.largeImageBytes)}onScreenSizeFailed(e){const{image:t,reason:i}=e.detail;this.failedScreenSizes.add(t.url),t.screenSizeUrl&&this.screenSizeLoader.giveUp(t.screenSizeUrl,i),this.updateNotice()}get largeImageNoticeTemplate(){const e=this.images[this.currentIndex],t=this.noticeReady&&!this.animating&&this.shouldHoldBack(e)&&!this.screenSizeCopy(e)&&e.url!==this.failedOnScreen,i=Math.max(1,Math.round((e.fileSize??0)/1e6));return o`<div class="large-image-notice" role="status">
      ${t?y(e.url,o`<p>
              ${b(X`This is a large image (${i} MB), so it may take a while to load.`)}
            </p>`):g}
    </div>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=b(X`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return o`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.loadedUrls.add(e.detail.image.url),this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}noteResolved(e){this.resolvedUrls.add(e.url),w(e,this.largeImageBytes)&&this.updateNotice();const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;t.url===this.currentImage?.url&&(this.failedOnScreen=t.url),this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.thumbnailOnly=this.shouldHoldBack(e)||this.isHeld(e),t.largeImageBytes=this.largeImageBytes,t.skipScreenSize=this.failedScreenSizes.has(e.url),t.screenSizeTimeoutMs=this.screenSizeTimeoutMs,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.direction=t,this.preloadAroundIndex(e),C()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.direction=e,this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!C()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return this.loadScreenSizeAt(e);const t=this.images[e]?.url;t!==void 0&&(this.preloadThumbnails(e),this.loadScreenSizeAt(e),this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}neighboursOf(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;return[this.images[t],this.images[i]]}preloadThumbnails(e){for(const{thumbnail:t}of this.neighboursOf(e)){if(!t||this.requestedThumbnails.has(t))continue;this.requestedThumbnails.add(t);const i=new Image;i.src=t}}loadScreenSizeAt(e){if(this.images.length===0)return this.releaseHeldCopy(),this.screenSizeLoader.clear();const t=this.images[e];t&&this.holdWhileFlipping(t);const i=t&&this.screenSizeCopy(t);this.screenSizeLoader.keepOnly([i,...this.screenSizeCopiesAround(e).map(s=>s.url)]),i&&i!==this.heldCopy&&this.askForCopy(i,t)}screenSizeCopiesAround(e){const t=Math.max(0,Math.floor(this.screenSizePreloadCount)||0),i=this.images.length,s=Array.from({length:t},(a,h)=>h+1),n=this.direction==="next"?1:-1,r=[n,-n].flatMap(a=>s.map(h=>((e+a*h)%i+i)%i));return[...new Set(r)].filter(a=>a!==e).flatMap(a=>{const h=this.images[a],f=this.screenSizeCopy(h);return f?[{url:f,image:h}]:[]})}preloadNeighbours(e){this.screenSizeLoader.preload(this.screenSizeCopiesAround(e));for(const t of this.neighboursOf(e)){if(w(t,this.largeImageBytes))continue;const i=new Image;i.src=t.url}}static get styles(){return[L,D`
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
      `]}};m([c({type:Array})],l.prototype,"images",2);m([c({type:String})],l.prototype,"currentImageName",2);m([c({attribute:"large-image-bytes",converter:e=>e?.trim()?Number(e):v})],l.prototype,"largeImageBytes",2);m([c({type:Number,attribute:"screen-size-timeout-ms"})],l.prototype,"screenSizeTimeoutMs",2);m([c({type:Number,attribute:"screen-size-preload-count"})],l.prototype,"screenSizePreloadCount",2);m([k(".image-area")],l.prototype,"imageArea",2);m([k(".slide-track")],l.prototype,"slideTrack",2);m([p()],l.prototype,"currentIndex",2);m([p()],l.prototype,"animating",2);m([p()],l.prototype,"slideGeneration",2);m([p()],l.prototype,"wrapEdge",2);l=m([A("ia-image-viewer"),M()],l);const ue=Object.freeze(Object.defineProperty({__proto__:null,get IAImageViewer(){return l}},Symbol.toStringTag,{value:"Module"}));export{v as L,ue as i};
