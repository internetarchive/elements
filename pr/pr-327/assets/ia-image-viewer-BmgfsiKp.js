import{r as c,n as u,e as T,c as L,i as A,A as d,u as E,b as h,m as b,t as C,a as P,s as N}from"./index-rx-UB0nR.js";import{i as S}from"./keyed-DavIvtH1.js";import{l as D}from"./localized-decorator-CTtdcRtj.js";function k(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const j=30,q=.25,H=.3,B=300,G=200,Y=80,V=300,K=10;class J{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1)return;this.host.settleIfAnimating();const s=i.touches[0];this.touchStartX=s.clientX,this.touchStartY=s.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;const s=i.touches[0].clientX-this.touchStartX,r=i.touches[0].clientY-this.touchStartY,a=Math.abs(s)>Math.abs(r)&&Math.abs(s)>K;!this.swiping&&a&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=s,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const s=i.changedTouches[0].clientX-this.touchStartX,r=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const a=this.host.slideTrack,n=this.host.imageArea;if(!a||!n){this.dragging=!1;return}const p=n.offsetWidth,f=Math.abs(s)/Math.max(r,1),y=Math.abs(s)>p*q,v=f>H,x=(y||v)&&Math.abs(s)>=j,U=s<0?"next":"prev";this.swipeHandled=!0;const W=(p-Math.abs(s))/p,_=x?Math.round(Math.max(100,Math.min(B,W*B))):G,R=x?U==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",X=()=>{a.style.transition="",a.style.transform="",x&&this.host.commitDrag(U),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if(k()){a.style.transform=R,X();return}a.style.transition=`transform ${_}ms ease-out`,a.style.transform=R;let M=!1;const F=()=>{M||(M=!0,a.removeEventListener("transitionend",F),X())};a.addEventListener("transitionend",F),setTimeout(F,_+50)},this.onWheel=i=>{if(this.host.imageCount<=1||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const s=performance.now()-this.wheelAnimationEndTime<V;if(this.wheelAnimating||s){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<Y)return;const r=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,r?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1)return;const s=i.target;s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.isContentEditable||(i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext())},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}const I=10*1e3*1e3;function w(e,t=I){const i=typeof t=="number"&&t>=0?t:I;return(e.fileSize??0)>i}const Q=()=>!window.matchMedia("(pointer: coarse)").matches;function Z(e,{signal:t,knownBytes:i,onProgress:s}){return new Promise((r,a)=>{t.throwIfAborted();const n=new XMLHttpRequest;n.open("GET",e),n.responseType="blob",n.onprogress=({loaded:p,lengthComputable:f,total:y})=>{const v=f?y:i;s(v?Math.min(1,p/v):null)},n.onload=()=>{n.status>=200&&n.status<300?r(n.response):a(new Error(`HTTP ${n.status}`))},n.onerror=()=>a(new TypeError("Network request failed")),n.onabort=()=>a(t.reason),t.addEventListener("abort",()=>n.abort(),{once:!0}),n.send()})}var ee=Object.defineProperty,te=Object.getOwnPropertyDescriptor,l=(e,t,i,s)=>{for(var r=s>1?void 0:s?te(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&ee(t,i,r),r};const ie=500;let o=class extends A{constructor(){super(...arguments),this.thumbnailOnly=!1,this.largeImageBytes=I,this.streamed=!1,this.progressBar="hidden",this.percent=null,this.urlRevoked=!1,this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.noteRatio=e=>{this.takeRatio(e.target)},this.markThumbnailFailed=()=>{this.thumbnailFailed=!0},this.markLoaded=()=>{this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.finishProgress("done"),this.offerFile(),this.report("imageLoaded")},this.markFailed=()=>{if(this.fileUrl&&!this.loaded){this.loadPlainly();return}this.finishProgress("hidden"),this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}willUpdate(e){if(e.has("image")){const t=e.get("image");t&&t.url!==this.image?.url&&this.cancelLargeDownload(t),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.ratio=void 0,this.stopSizeWatch()}e.has("image")||e.has("thumbnailOnly")?this.startLoad():e.has("largeImageBytes")&&this.reconsiderBar()}updated(){this.checkAlreadyResolved(),this.startSizeWatch(),this.drawProgress()}get source(){return this.streamed?this.fileUrl:this.image?.url}startLoad(){const e=this.thumbnailOnly?void 0:this.image;if(e?.url!==this.loadingUrl&&(this.stopLoad(),!!e&&(this.loadingUrl=e.url,!!w(e,this.largeImageBytes)))){if(this.streamed=Q(),this.streamed&&this.loadedFile){this.file=this.loadedFile,this.fileUrl=URL.createObjectURL(this.file);return}this.scheduleBar(),this.streamed&&this.stream(e)}}scheduleBar(){clearTimeout(this.progressTimer),this.progressTimer=setTimeout(()=>{!this.loaded&&!this.failed&&(this.progressBar="shown")},ie)}reconsiderBar(){const{image:e}=this;!e||!this.loadingUrl||this.streamed||this.loaded||this.failed||(w(e,this.largeImageBytes)?this.scheduleBar():this.finishProgress("hidden"))}stopLoad(){this.abortLoad(),this.streamed=!1}abortLoad(){this.download?.abort(),this.download=void 0,clearTimeout(this.progressTimer),this.releaseFileUrl(),this.stopSizeWatch(),this.visible=!1,this.loadingUrl=void 0,this.progressBar="hidden",this.percent=null}releaseFileUrl(){this.fileUrl&&URL.revokeObjectURL(this.fileUrl),this.fileUrl=void 0,this.file=void 0,this.urlRevoked=!1}async stream(e){const t=new AbortController;this.download=t;try{const i=await Z(e.url,{signal:t.signal,knownBytes:e.fileSize,onProgress:s=>{this.percent=s===null?null:Math.floor(s*100)}});if(t.signal.aborted)return;this.file=i,this.fileUrl=URL.createObjectURL(i)}catch{t.signal.aborted||this.loadPlainly()}}loadPlainly(){this.releaseFileUrl(),this.streamed=!1,this.percent=null}drawProgress(){this.progressFill&&(this.progressFill.style.width=this.percent===null?"":`${this.percent}%`),this.ratio&&this.progressLayer?.style.setProperty("--ratio",`${this.ratio}`)}connectedCallback(){if(super.connectedCallback(),!this.hasUpdated)return;this.startLoad(),this.requestUpdate(),this.urlRevoked&&this.file&&(this.fileUrl=URL.createObjectURL(this.file),this.urlRevoked=!1);const e=this.imageElement;e&&this.source&&!e.hasAttribute("src")&&(e.src=this.source)}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch(),queueMicrotask(()=>{!this.isConnected&&this.image&&(this.cancelLargeDownload(this.image),this.loaded?this.fileUrl&&(URL.revokeObjectURL(this.fileUrl),this.urlRevoked=!0):this.abortLoad())})}cancelLargeDownload(e){const t=this.imageElement;t&&!t.complete&&w(e,this.largeImageBytes)&&t.removeAttribute("src")}render(){if(!this.image)return d;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return h`
      <a
        class=${E(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${this.thumbnailOnly?d:S(this.image.url,h`<img
                class=${E(e)}
                src=${this.source??d}
                alt=${this.image.title??this.image.name}
                data-image-name=${this.image.name}
                draggable="false"
                @load=${this.markLoaded}
                @error=${this.markFailed}
              />`)}
        <div class="loading-spinner"></div>
        ${this.failed?h`<p class="image-failed">
              ${b("This image could not be loaded.")}
            </p>`:d}
      </a>
      ${this.progressTemplate}
    `}get awaitingShape(){return!!this.image?.thumbnail&&!this.thumbnailFailed&&!this.ratio}get progressTemplate(){if(this.progressBar==="hidden"||this.awaitingShape)return d;const e=this.percent!==null;return h`<div class="progress-layer">
      <div class="progress-frame">
        <div
          class=${E({"progress-bar":!0,indeterminate:!e,done:this.progressBar==="done"})}
          role="progressbar"
          aria-label=${b("Loading image")}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${this.percent??d}
        >
          <div class="progress-fill"></div>
        </div>
      </div>
    </div>`}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?d:h`${S(`${this.image?.url}|${e}`,h`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @load=${this.noteRatio}
        @error=${this.markThumbnailFailed}
      />`)}`}takeRatio({naturalWidth:e,naturalHeight:t}){!e||!t||(this.ratio=e/t,this.requestUpdate())}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}offerFile(){const{file:e,image:t}=this;!e||!t||e===this.loadedFile||this.dispatchEvent(new CustomEvent("imageFile",{detail:{url:t.url,file:e},bubbles:!0}))}finishProgress(e){clearTimeout(this.progressTimer),this.progressBar!=="hidden"&&(e==="done"&&this.percent!==null&&(this.percent=100),this.progressBar=e)}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.isConnected||!this.source||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.takeRatio(t),this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e?.hasAttribute("src")||this.loaded||this.failed||e.complete&&(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[C,P`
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

        .progress-layer {
          position: absolute;
          inset: 0;
          container-type: size;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        /* The thumbnail's box, so the bar lands on the picture's own edge. */
        .progress-frame {
          position: relative;
          width: min(100cqw, calc(100cqh * var(--ratio, 1000)));
          height: min(100cqh, calc(100cqw / var(--ratio, 0.001)));
        }

        .progress-bar {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: var(--image-viewer-progress-height, 3px);
          background: var(
            --image-viewer-progress-track-color,
            rgba(0, 0, 0, 0.5)
          );
          overflow: hidden;
          animation: progress-in 0.2s ease;
        }

        .progress-bar.done {
          opacity: 0;
          visibility: hidden;
          transition:
            opacity 0.3s ease 0.2s,
            visibility 0s 0.5s;
        }

        .progress-fill {
          width: 0;
          height: 100%;
          background: var(
            --image-viewer-progress-color,
            rgba(255, 255, 255, 0.8)
          );
          transition: width 0.2s linear;
        }

        .indeterminate .progress-fill {
          width: 30%;
          animation: progress-sweep 1.4s ease-in-out infinite;
        }

        @keyframes progress-in {
          from {
            opacity: 0;
          }
        }

        @keyframes progress-sweep {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(334%);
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

          .main-image,
          .progress-fill,
          .progress-bar,
          .progress-bar.done {
            animation: none;
            transition: none;
          }

          /* A still, faint bar says "working" without moving. */
          .indeterminate .progress-fill {
            animation: none;
            width: 100%;
            opacity: 0.4;
          }
        }
      `]}};l([u({type:Object})],o.prototype,"image",2);l([u({type:Boolean})],o.prototype,"thumbnailOnly",2);l([u({attribute:!1})],o.prototype,"largeImageBytes",2);l([u({attribute:!1})],o.prototype,"loadedFile",2);l([T(".main-image")],o.prototype,"imageElement",2);l([T(".progress-fill")],o.prototype,"progressFill",2);l([T(".progress-layer")],o.prototype,"progressLayer",2);l([c()],o.prototype,"streamed",2);l([c()],o.prototype,"fileUrl",2);l([c()],o.prototype,"progressBar",2);l([c()],o.prototype,"percent",2);l([c()],o.prototype,"loaded",2);l([c()],o.prototype,"visible",2);l([c()],o.prototype,"failed",2);l([c()],o.prototype,"thumbnailFailed",2);o=l([L("ia-imgview-slide"),D()],o);var se=Object.defineProperty,re=Object.getOwnPropertyDescriptor,O=(e,t,i,s)=>{for(var r=s>1?void 0:s?re(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&se(t,i,r),r};let $=class extends A{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0}render(){return h`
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
    `}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[C,P`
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
      `]}};O([u({type:Number})],$.prototype,"currentIndex",2);O([u({type:Number})],$.prototype,"totalImages",2);$=O([L("ia-imgview-controls"),D()],$);var ae=Object.defineProperty,ne=Object.getOwnPropertyDescriptor,m=(e,t,i,s)=>{for(var r=s>1?void 0:s?ne(t,i):t,a=e.length-1,n;a>=0;a--)(n=e[a])&&(r=(s?n(t,i,r):n(r))||r);return s&&r&&ae(t,i,r),r};const z=2;let g=class extends A{constructor(){super(...arguments),this.images=[],this.largeImageBytes=I,this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.loadedUrls=new Set,this.noticeReady=!1,this.preloadPendingIndex=null,this.largeFiles=new Map,this.requestedThumbnails=new Set,this.gestures=new J(this)}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if((e.has("currentIndex")||e.has("images"))&&(this.failedOnScreen=void 0),e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.forgetFilesNotIn(this.images),this.preloadAdjacentImages()}else e.has("largeImageBytes")&&this.preloadAroundIndex(this.slideTarget??this.currentIndex)}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const r=this.images.findIndex(a=>a.name===this.currentImageName);if(r>=0)return r}const i=t?.[this.currentIndex]?.name;if(i){const r=this.images.findIndex(a=>a.name===i);if(r>=0)return r}const s=this.currentImageName?this.images.findIndex(r=>r.name===this.currentImageName):-1;return s>=0?s:0}updated(e){e.has("currentIndex")&&this.noteFileViewed(),this.images.length===0?this.noticeReady=!1:this.noticeReady||requestAnimationFrame(()=>{this.noticeReady=!0,this.updateNotice()})}updateNotice(){this.gestures.dragging||this.requestUpdate()}render(){if(this.images.length===0)return d;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,s={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},r=(this.currentIndex-1+this.images.length)%this.images.length,a=(this.currentIndex+1)%this.images.length,n=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,p=e?this.images[r]:n,f=e?this.images[a]:n,y=e||n!==null&&this.slideDirection==="prev",v=e||n!==null&&this.slideDirection==="next",x=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex;return h`
      <div class="viewer">
        <div class="image-area">
          ${this.wrapEdge?h`<div
                class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                @animationend=${this.onWrapGlowEnd}
              ></div>`:d}
          ${this.largeImageNoticeTemplate}
          ${S(this.slideGeneration,h`<div
              class=${E(s)}
              @animationend=${this.onSlideEnd}
              @imageLoaded=${this.onImageLoaded}
              @imageFile=${this.onImageFile}
              @imageFailed=${this.onImageFailed}
              @imageActivated=${this.onImageActivated}
            >
              ${y&&p?this.slideTemplate(p,!0):d}
              ${this.slideTemplate(t)}
              ${v&&f?this.slideTemplate(f,!0):d}
            </div>`)}
        </div>
        ${i?h`
              <ia-imgview-controls
                .currentIndex=${x}
                .totalImages=${this.images.length}
                @showPrevious=${this.showPrevious}
                @showNext=${this.showNext}
              ></ia-imgview-controls>
            `:d}
        ${this.announcementTemplate}
      </div>
    `}slideTemplate(e,t=!1){return h`<ia-imgview-slide
      .image=${e}
      .thumbnailOnly=${t&&this.shouldHoldBack(e)}
      .largeImageBytes=${this.largeImageBytes}
      .loadedFile=${this.largeFiles.get(e.url)}
    ></ia-imgview-slide>`}shouldHoldBack(e){return w(e,this.largeImageBytes)&&!this.loadedUrls.has(e.url)}get largeImageNoticeTemplate(){const e=this.images[this.currentIndex],t=this.noticeReady&&!this.animating&&this.shouldHoldBack(e)&&e.url!==this.failedOnScreen,i=Math.max(1,Math.round((e.fileSize??0)/1e6));return h`<div class="large-image-notice" role="status">
      ${t?S(e.url,h`<p>
              ${b(N`This is a large image (${i} MB), so it may take a while to load.`)}
            </p>`):d}
    </div>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=b(N`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return h`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.loadedUrls.add(e.detail.image.url),this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}onImageFile(e){const{url:t,file:i}=e.detail;this.largeFiles.delete(t),this.largeFiles.set(t,i);for(const s of this.largeFiles.keys()){if(this.largeFiles.size<=z)break;this.forgetFile(s)}}noteFileViewed(){const e=this.images[this.currentIndex]?.url,t=e?this.largeFiles.get(e):void 0;!e||!t||(this.largeFiles.delete(e),this.largeFiles.set(e,t))}forgetFile(e){this.largeFiles.delete(e),this.loadedUrls.delete(e)}forgetFilesNotIn(e){const t=new Set(e.map(i=>i.url));for(const i of this.largeFiles.keys())t.has(i)||this.forgetFile(i)}noteResolved(e){this.resolvedUrls.add(e.url),w(e,this.largeImageBytes)&&this.updateNotice();const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;t.url===this.currentImage?.url&&(this.failedOnScreen=t.url),this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.thumbnailOnly=this.shouldHoldBack(e),t.largeImageBytes=this.largeImageBytes,t.loadedFile=this.largeFiles.get(e.url),t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.preloadAroundIndex(e),k()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!k()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return;const t=this.images[e]?.url;t!==void 0&&(this.preloadThumbnails(e),this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}neighboursOf(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;return[this.images[t],this.images[i]]}preloadThumbnails(e){for(const{thumbnail:t}of this.neighboursOf(e)){if(!t||this.requestedThumbnails.has(t))continue;this.requestedThumbnails.add(t);const i=new Image;i.src=t}}preloadNeighbours(e){for(const t of this.neighboursOf(e)){if(w(t,this.largeImageBytes))continue;const i=new Image;i.src=t.url}}static get styles(){return[C,P`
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
      `]}};m([u({type:Array})],g.prototype,"images",2);m([u({type:String})],g.prototype,"currentImageName",2);m([u({attribute:"large-image-bytes",converter:e=>e?.trim()?Number(e):I})],g.prototype,"largeImageBytes",2);m([T(".image-area")],g.prototype,"imageArea",2);m([T(".slide-track")],g.prototype,"slideTrack",2);m([c()],g.prototype,"currentIndex",2);m([c()],g.prototype,"animating",2);m([c()],g.prototype,"slideGeneration",2);m([c()],g.prototype,"wrapEdge",2);g=m([L("ia-image-viewer"),D()],g);const de=Object.freeze(Object.defineProperty({__proto__:null,get IAImageViewer(){return g},KEPT_LARGE_FILES:z},Symbol.toStringTag,{value:"Module"}));export{I as L,de as i};
