import{r as m,n as f,e as $,c as A,i as C,A as d,d as T,b as o,m as w,a as D,s as M}from"./index-eL4ASM2m.js";import{i as E}from"./keyed-b20NQ8U2.js";import{l as k}from"./localized-decorator-X4AN40fJ.js";import{t as L}from"./theme-styles-DNvhGkGC.js";function S(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const j=30,H=.25,R=.3,O=300,Y=200,G=80,U=300,K=10;class q{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1)return;this.host.settleIfAnimating();const n=i.touches[0];this.touchStartX=n.clientX,this.touchStartY=n.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;const n=i.touches[0].clientX-this.touchStartX,s=i.touches[0].clientY-this.touchStartY,a=Math.abs(n)>Math.abs(s)&&Math.abs(n)>K;!this.swiping&&a&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=n,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const n=i.changedTouches[0].clientX-this.touchStartX,s=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const a=this.host.slideTrack,r=this.host.imageArea;if(!a||!r){this.dragging=!1;return}const u=r.offsetWidth,v=Math.abs(n)/Math.max(s,1),b=Math.abs(n)>u*H,I=v>R,p=(b||I)&&Math.abs(n)>=j,F=n<0?"next":"prev";this.swipeHandled=!0;const z=(u-Math.abs(n))/u,P=p?Math.round(Math.max(100,Math.min(O,z*O))):Y,_=p?F==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",N=()=>{a.style.transition="",a.style.transform="",p&&this.host.commitDrag(F),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if(S()){a.style.transform=_,N();return}a.style.transition=`transform ${P}ms ease-out`,a.style.transform=_;let W=!1;const y=()=>{W||(W=!0,a.removeEventListener("transitionend",y),N())};a.addEventListener("transitionend",y),setTimeout(y,P+50)},this.onWheel=i=>{if(this.host.imageCount<=1||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const n=performance.now()-this.wheelAnimationEndTime<U;if(this.wheelAnimating||n){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<G)return;const s=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,s?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1)return;const n=i.target;n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.isContentEditable||(i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext())},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}var V=Object.defineProperty,B=Object.getOwnPropertyDescriptor,g=(e,t,i,n)=>{for(var s=n>1?void 0:n?B(t,i):t,a=e.length-1,r;a>=0;a--)(r=e[a])&&(s=(n?r(t,i,s):r(s))||s);return n&&s&&V(t,i,s),s};let c=class extends C{constructor(){super(...arguments),this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.markThumbnailFailed=()=>{this.thumbnailFailed=!0},this.markLoaded=()=>{this.loaded=!0,this.failed=!1,this.stopSizeWatch(),this.report("imageLoaded")},this.markFailed=()=>{this.loaded=!1,this.visible=!1,this.failed=!0,this.stopSizeWatch(),this.report("imageFailed")}}willUpdate(e){e.has("image")&&(this.loaded=!1,this.visible=!1,this.failed=!1,this.thumbnailFailed=!1,this.stopSizeWatch())}updated(){this.checkAlreadyResolved(),this.startSizeWatch()}disconnectedCallback(){super.disconnectedCallback(),this.stopSizeWatch()}render(){if(!this.image)return d;const e={"main-image":!0,loaded:this.loaded,visible:this.visible||this.loaded},t={"image-link":!0,failed:this.failed};return o`
      <a
        class=${T(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        ${this.thumbnailTemplate}
        ${E(this.image.url,o`<img
            class=${T(e)}
            src=${this.image.url}
            alt=${this.image.title??this.image.name}
            data-image-name=${this.image.name}
            draggable="false"
            @load=${this.markLoaded}
            @error=${this.markFailed}
          />`)}
        <div class="loading-spinner"></div>
        ${this.failed?o`<p class="image-failed">
              ${w("This image could not be loaded.")}
            </p>`:d}
      </a>
    `}get thumbnailTemplate(){const e=this.image?.thumbnail;return!e||this.loaded||this.failed||this.thumbnailFailed?d:o`${E(`${this.image?.url}|${e}`,o`<img
        class="thumbnail"
        src=${e}
        alt=""
        aria-hidden="true"
        draggable="false"
        @error=${this.markThumbnailFailed}
      />`)}`}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}startSizeWatch(){if(this.sizeWatchFrame!==void 0||!this.image||this.visible||this.loaded||this.failed)return;const e=()=>{this.sizeWatchFrame=void 0;const t=this.imageElement;if(!(!t||this.visible||this.loaded||this.failed)){if(t.naturalWidth>0){this.visible=!0;return}this.sizeWatchFrame=requestAnimationFrame(e)}};this.sizeWatchFrame=requestAnimationFrame(e)}stopSizeWatch(){this.sizeWatchFrame!==void 0&&cancelAnimationFrame(this.sizeWatchFrame),this.sizeWatchFrame=void 0}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[L,D`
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
      `]}};g([f({type:Object})],c.prototype,"image",2);g([$(".main-image")],c.prototype,"imageElement",2);g([m()],c.prototype,"loaded",2);g([m()],c.prototype,"visible",2);g([m()],c.prototype,"failed",2);g([m()],c.prototype,"thumbnailFailed",2);c=g([A("ia-imgview-slide"),k()],c);var J=Object.defineProperty,Q=Object.getOwnPropertyDescriptor,X=(e,t,i,n)=>{for(var s=n>1?void 0:n?Q(t,i):t,a=e.length-1,r;a>=0;a--)(r=e[a])&&(s=(n?r(t,i,s):r(s))||s);return n&&s&&J(t,i,s),s};let x=class extends C{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0}render(){return o`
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
      `]}};X([f({type:Number})],x.prototype,"currentIndex",2);X([f({type:Number})],x.prototype,"totalImages",2);x=X([A("ia-imgview-controls"),k()],x);var Z=Object.defineProperty,ee=Object.getOwnPropertyDescriptor,h=(e,t,i,n)=>{for(var s=n>1?void 0:n?ee(t,i):t,a=e.length-1,r;a>=0;a--)(r=e[a])&&(s=(n?r(t,i,s):r(s))||s);return n&&s&&Z(t,i,s),s};let l=class extends C{constructor(){super(...arguments),this.images=[],this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.resolvedUrls=new Set,this.preloadPendingIndex=null,this.gestures=new q(this)}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if(e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const s=this.images.findIndex(a=>a.name===this.currentImageName);if(s>=0)return s}const i=t?.[this.currentIndex]?.name;if(i){const s=this.images.findIndex(a=>a.name===i);if(s>=0)return s}const n=this.currentImageName?this.images.findIndex(s=>s.name===this.currentImageName):-1;return n>=0?n:0}render(){if(this.images.length===0)return d;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,n={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},s=(this.currentIndex-1+this.images.length)%this.images.length,a=(this.currentIndex+1)%this.images.length,r=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,u=e?this.images[s]:r,v=e?this.images[a]:r,b=e||r!==null&&this.slideDirection==="prev",I=e||r!==null&&this.slideDirection==="next",p=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex;return o`
      <div class="viewer">
        <div class="image-area">
          ${this.wrapEdge?o`<div
                class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                @animationend=${this.onWrapGlowEnd}
              ></div>`:d}
          ${E(this.slideGeneration,o`<div
              class=${T(n)}
              @animationend=${this.onSlideEnd}
              @imageLoaded=${this.onImageLoaded}
              @imageFailed=${this.onImageFailed}
              @imageActivated=${this.onImageActivated}
            >
              ${b&&u?this.slideTemplate(u):d}
              ${this.slideTemplate(t)}
              ${I&&v?this.slideTemplate(v):d}
            </div>`)}
        </div>
        ${i?o`
              <ia-imgview-controls
                .currentIndex=${p}
                .totalImages=${this.images.length}
                @showPrevious=${this.showPrevious}
                @showNext=${this.showNext}
              ></ia-imgview-controls>
            `:d}
        ${this.announcementTemplate}
      </div>
    `}slideTemplate(e){return o`<ia-imgview-slide .image=${e}></ia-imgview-slide>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=w(M`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return o`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.noteResolved(e.detail.image),this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}noteResolved(e){this.resolvedUrls.add(e.url);const t=this.preloadPendingIndex;t!==null&&this.images[t]?.url===e.url&&(this.preloadPendingIndex=null,this.preloadNeighbours(t))}onImageFailed(e){const{image:t}=e.detail;this.noteResolved(t),!this.reportedFailures.has(t.name)&&(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.preloadAroundIndex(e),S()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!S()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return;const t=this.images[e]?.url;t!==void 0&&(this.resolvedUrls.has(t)?(this.preloadPendingIndex=null,this.preloadNeighbours(e)):this.preloadPendingIndex=e)}preloadNeighbours(e){const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;for(const n of[t,i]){const s=new Image;s.src=this.images[n].url}}static get styles(){return[L,D`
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
      `]}};h([f({type:Array})],l.prototype,"images",2);h([f({type:String})],l.prototype,"currentImageName",2);h([$(".image-area")],l.prototype,"imageArea",2);h([$(".slide-track")],l.prototype,"slideTrack",2);h([m()],l.prototype,"currentIndex",2);h([m()],l.prototype,"animating",2);h([m()],l.prototype,"slideGeneration",2);h([m()],l.prototype,"wrapEdge",2);l=h([A("ia-image-viewer"),k()],l);
