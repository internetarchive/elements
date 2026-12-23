import{r as m,n as p,e as S,c as $,i as A,A as d,d as T,m as w,b as l,a as C,s as z}from"./index-Cqp1zRE2.js";import{i as F}from"./keyed-k3plL4D0.js";import{l as D}from"./localized-decorator-CQIE7f8I.js";import{a as L}from"./theme-styles-DjKYEItL.js";function E(){return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1}const W=30,H=.25,Y=.3,M=300,G=200,R=80,K=300,U=10;class V{constructor(t){this.dragging=!1,this.listeningTo=null,this.touchStartX=null,this.touchStartY=null,this.touchStartTime=0,this.swiping=!1,this.swipeHandled=!1,this.dragOffsetX=0,this.wheelDeltaX=0,this.wheelAnimating=!1,this.wheelAnimationEndTime=0,this.onTouchStart=i=>{if(this.host.imageCount<=1)return;this.host.settleIfAnimating();const n=i.touches[0];this.touchStartX=n.clientX,this.touchStartY=n.clientY,this.touchStartTime=i.timeStamp,this.swiping=!1,this.dragOffsetX=0},this.onTouchMove=i=>{if(this.touchStartX===null||this.touchStartY===null)return;const n=i.touches[0].clientX-this.touchStartX,s=i.touches[0].clientY-this.touchStartY,a=Math.abs(n)>Math.abs(s)&&Math.abs(n)>U;!this.swiping&&a&&(this.swiping=!0,this.dragging=!0,this.host.preloadAroundIndex(this.host.currentIndex),this.host.insertDragSlides()),this.swiping&&(i.preventDefault(),this.dragOffsetX=n,this.applyDragTransform())},this.onTouchEnd=i=>{if(this.touchStartX===null)return;const n=i.changedTouches[0].clientX-this.touchStartX,s=i.timeStamp-this.touchStartTime;if(this.touchStartX=null,this.touchStartY=null,!this.swiping)return;this.swiping=!1;const a=this.host.slideTrack,r=this.host.imageArea;if(!a||!r){this.dragging=!1;return}const c=r.offsetWidth,v=Math.abs(n)/Math.max(s,1),I=Math.abs(n)>c*H,y=v>Y,u=(I||y)&&Math.abs(n)>=W,X=n<0?"next":"prev";this.swipeHandled=!0;const j=(c-Math.abs(n))/c,_=u?Math.round(Math.max(100,Math.min(M,j*M))):G,P=u?X==="next"?"translateX(-200%)":"translateX(0%)":"translateX(-100%)",O=()=>{a.style.transition="",a.style.transform="",u&&this.host.commitDrag(X),this.dragging=!1,this.dragOffsetX=0,this.host.removeDragSlides(),this.host.preloadAroundIndex(this.host.currentIndex),this.host.requestUpdate()};if(E()){a.style.transform=P,O();return}a.style.transition=`transform ${_}ms ease-out`,a.style.transform=P;let N=!1;const b=()=>{N||(N=!0,a.removeEventListener("transitionend",b),O())};a.addEventListener("transitionend",b),setTimeout(b,_+50)},this.onWheel=i=>{if(this.host.imageCount<=1||Math.abs(i.deltaY)>Math.abs(i.deltaX)||i.deltaX===0)return;i.preventDefault();const n=performance.now()-this.wheelAnimationEndTime<K;if(this.wheelAnimating||n){this.wheelDeltaX=0;return}if(this.wheelDeltaX+=i.deltaX,Math.abs(this.wheelDeltaX)<R)return;const s=this.wheelDeltaX>0;this.wheelDeltaX=0,this.wheelAnimating=!0,s?this.host.showNext():this.host.showPrevious()},this.onKeydown=i=>{if(this.host.imageCount<=1)return;const n=i.target;n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.isContentEditable||(i.key==="ArrowLeft"?this.host.showPrevious():i.key==="ArrowRight"&&this.host.showNext())},this.host=t,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown),this.attachListeners()}hostUpdated(){this.attachListeners()}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown),this.detachListeners()}consumeSwipeTap(){return this.swipeHandled?(this.swipeHandled=!1,!0):!1}animationSettled(){this.wheelAnimating=!1,this.wheelAnimationEndTime=performance.now(),this.wheelDeltaX=0}attachListeners(){const t=this.host.imageArea;t!==this.listeningTo&&(this.detachListeners(),t&&(this.listeningTo=t,t.addEventListener("touchstart",this.onTouchStart,{passive:!0}),t.addEventListener("touchmove",this.onTouchMove,{passive:!1}),t.addEventListener("touchend",this.onTouchEnd,{passive:!0}),t.addEventListener("wheel",this.onWheel,{passive:!1})))}detachListeners(){const t=this.listeningTo;t&&(t.removeEventListener("touchstart",this.onTouchStart),t.removeEventListener("touchmove",this.onTouchMove),t.removeEventListener("touchend",this.onTouchEnd),t.removeEventListener("wheel",this.onWheel),this.listeningTo=null)}applyDragTransform(){const t=this.host.slideTrack;!this.dragging||!t||(t.style.transform=`translateX(calc(-100% + ${this.dragOffsetX}px))`)}}var q=Object.defineProperty,B=Object.getOwnPropertyDescriptor,f=(e,t,i,n)=>{for(var s=n>1?void 0:n?B(t,i):t,a=e.length-1,r;a>=0;a--)(r=e[a])&&(s=(n?r(t,i,s):r(s))||s);return n&&s&&q(t,i,s),s};let g=class extends A{constructor(){super(...arguments),this.loaded=!1,this.failed=!1,this.markLoaded=()=>{this.loaded=!0,this.failed=!1,this.report("imageLoaded")},this.markFailed=()=>{this.loaded=!1,this.failed=!0,this.report("imageFailed")}}willUpdate(e){e.has("image")&&(this.loaded=!1,this.failed=!1)}updated(){this.checkAlreadyResolved()}render(){if(!this.image)return d;const e={"main-image":!0,loaded:this.loaded},t={"image-link":!0,failed:this.failed};return l`
      <a
        class=${T(t)}
        href=${this.image.url}
        target="_blank"
        rel="noopener noreferrer"
        @click=${this.onClick}
      >
        <img
          class=${T(e)}
          src=${this.image.url}
          alt=${this.image.title??this.image.name}
          data-image-name=${this.image.name}
          draggable="false"
          @load=${this.markLoaded}
          @error=${this.markFailed}
        />
        <div class="loading-spinner"></div>
        ${this.failed?l`<p class="image-failed">
              ${w("This image could not be loaded.")}
            </p>`:d}
      </a>
    `}onClick(e){if(!this.image)return;this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:this.image},bubbles:!0,cancelable:!0}))||e.preventDefault()}report(e){this.image&&this.dispatchEvent(new CustomEvent(e,{detail:{image:this.image},bubbles:!0}))}checkAlreadyResolved(){const e=this.imageElement;!e||this.loaded||this.failed||!e.complete||(e.naturalWidth>0?this.markLoaded():this.markFailed())}static get styles(){return[L,C`
        :host {
          --imgview-slide-text-color--: var(
            --image-viewer-text-color,
            var(--ia-color-text-inverse--)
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
        }

        .main-image.loaded {
          opacity: 1;
        }

        .main-image.loaded + .loading-spinner,
        .image-link.failed .loading-spinner {
          display: none;
        }

        .loading-spinner {
          position: absolute;
          width: var(--ia-size-icon-lg--);
          height: var(--ia-size-icon-lg--);
          border: 2px solid var(--ia-color-border-inverse--);
          border-top-color: var(--ia-color-text-inverse-tertiary--);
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
          padding: 0 var(--ia-space-3--);
          color: var(--imgview-slide-text-color--);
          font-size: var(--ia-font-size-md--);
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
      `]}};f([p({type:Object})],g.prototype,"image",2);f([S(".main-image")],g.prototype,"imageElement",2);f([m()],g.prototype,"loaded",2);f([m()],g.prototype,"failed",2);g=f([$("ia-imgview-slide"),D()],g);var J=Object.defineProperty,Q=Object.getOwnPropertyDescriptor,k=(e,t,i,n)=>{for(var s=n>1?void 0:n?Q(t,i):t,a=e.length-1,r;a>=0;a--)(r=e[a])&&(s=(n?r(t,i,s):r(s))||s);return n&&s&&J(t,i,s),s};let x=class extends A{constructor(){super(...arguments),this.currentIndex=0,this.totalImages=0}render(){return l`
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
    `}onPrevious(){this.dispatchEvent(new CustomEvent("showPrevious"))}onNext(){this.dispatchEvent(new CustomEvent("showNext"))}static get styles(){return[L,C`
        :host {
          --imgview-controls-text-color--: var(
            --image-viewer-text-color,
            var(--ia-color-text-inverse--)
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
          margin-top: var(--ia-space-2--);
        }

        .nav-btn {
          width: 40px;
          background: transparent;
          color: var(--imgview-controls-text-color--);
          border: none;
          cursor: pointer;
          font-size: var(--ia-font-size-3xl--);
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
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus-inverse--);
          outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        }

        .counter {
          color: var(--imgview-controls-text-color--);
          font-size: var(--ia-font-size-md--);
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
            margin-top: var(--ia-space-2--);
          }
        }
      `]}};k([p({type:Number})],x.prototype,"currentIndex",2);k([p({type:Number})],x.prototype,"totalImages",2);x=k([$("ia-imgview-controls"),D()],x);var Z=Object.defineProperty,ee=Object.getOwnPropertyDescriptor,h=(e,t,i,n)=>{for(var s=n>1?void 0:n?ee(t,i):t,a=e.length-1,r;a>=0;a--)(r=e[a])&&(s=(n?r(t,i,s):r(s))||s);return n&&s&&Z(t,i,s),s};let o=class extends A{constructor(){super(...arguments),this.images=[],this.currentIndex=0,this.animating=!1,this.slideGeneration=0,this.wrapEdge=null,this.reportedFailures=new Set,this.slideTarget=null,this.slideDirection=null,this.gestures=new V(this)}get imageCount(){return this.images.length}get currentImage(){return this.images[this.currentIndex]}willUpdate(e){if(e.has("images")||e.has("currentImageName")){const t=e.get("images");this.currentIndex=this.indexToShow(e,t),this.animating=!1,this.slideGeneration=0,this.slideTarget=null,this.slideDirection=null,this.wrapEdge=null,this.reportedFailures.clear(),this.preloadAdjacentImages()}}indexToShow(e,t){if(e.has("currentImageName")&&this.currentImageName){const s=this.images.findIndex(a=>a.name===this.currentImageName);if(s>=0)return s}const i=t?.[this.currentIndex]?.name;if(i){const s=this.images.findIndex(a=>a.name===i);if(s>=0)return s}const n=this.currentImageName?this.images.findIndex(s=>s.name===this.currentImageName):-1;return n>=0?n:0}render(){if(this.images.length===0)return d;const{dragging:e}=this.gestures,t=this.images[this.currentIndex],i=this.images.length>1,n={"slide-track":!0,"sliding-next":this.animating&&!e&&this.slideDirection==="next","sliding-prev":this.animating&&!e&&this.slideDirection==="prev",dragging:e},s=(this.currentIndex-1+this.images.length)%this.images.length,a=(this.currentIndex+1)%this.images.length,r=this.animating&&!e&&this.slideTarget!==null?this.images[this.slideTarget]:null,c=e?this.images[s]:r,v=e?this.images[a]:r,I=e||r!==null&&this.slideDirection==="prev",y=e||r!==null&&this.slideDirection==="next",u=this.animating&&this.slideTarget!==null?this.slideTarget:this.currentIndex;return l`
      <div class="viewer">
        <div class="image-area">
          ${this.wrapEdge?l`<div
                class="wrap-glow ${this.wrapEdge==="start"?"glow-start":"glow-end"}"
                @animationend=${this.onWrapGlowEnd}
              ></div>`:d}
          ${F(this.slideGeneration,l`<div
              class=${T(n)}
              @animationend=${this.onSlideEnd}
              @imageLoaded=${this.onImageLoaded}
              @imageFailed=${this.onImageFailed}
              @imageActivated=${this.onImageActivated}
            >
              ${I&&c?this.slideTemplate(c):d}
              ${this.slideTemplate(t)}
              ${y&&v?this.slideTemplate(v):d}
            </div>`)}
        </div>
        ${i?l`
              <ia-imgview-controls
                .currentIndex=${u}
                .totalImages=${this.images.length}
                @showPrevious=${this.showPrevious}
                @showNext=${this.showNext}
              ></ia-imgview-controls>
            `:d}
        ${this.announcementTemplate}
      </div>
    `}slideTemplate(e){return l`<ia-imgview-slide .image=${e}></ia-imgview-slide>`}get announcementTemplate(){const e=this.images[this.currentIndex],t=w(z`Image ${this.currentIndex+1} of ${this.images.length}`),i=e?.title??e?.name;return l`
      <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
        ${i?`${t}: ${i}`:t}
      </div>
    `}onImageLoaded(e){this.reportedFailures.delete(e.detail.image.name),this.dispatchEvent(new CustomEvent("imageLoaded",{detail:{image:e.detail.image}}))}onImageFailed(e){const{image:t}=e.detail;this.reportedFailures.has(t.name)||(this.reportedFailures.add(t.name),this.dispatchEvent(new CustomEvent("imageLoadFailed",{detail:{image:t}})))}onImageActivated(e){if(this.gestures.consumeSwipeTap()){e.preventDefault();return}this.dispatchEvent(new CustomEvent("imageActivated",{detail:{image:e.detail.image},cancelable:!0}))||e.preventDefault()}insertDragSlides(){const e=this.slideTrack;if(!e)return;const t=(this.currentIndex-1+this.images.length)%this.images.length,i=(this.currentIndex+1)%this.images.length;e.insertBefore(this.createDragSlide(this.images[t]),e.firstChild),e.appendChild(this.createDragSlide(this.images[i])),e.classList.add("dragging")}removeDragSlides(){const e=this.slideTrack;e&&(e.querySelectorAll("[data-drag-slide]").forEach(t=>t.remove()),e.classList.remove("dragging"))}createDragSlide(e){const t=document.createElement("ia-imgview-slide");return t.image=e,t.dataset.dragSlide="",t}showNext(){this.settleIfAnimating(),this.moveTo((this.currentIndex+1)%this.images.length,"next")}showPrevious(){this.settleIfAnimating(),this.moveTo((this.currentIndex-1+this.images.length)%this.images.length,"prev")}moveTo(e,t){const i=t==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0;if(this.preloadAroundIndex(e),E()){this.currentIndex=e,this.settleAtCurrentIndex();return}this.slideTarget=e,this.slideDirection=t,this.animating=!0,this.wrapEdge=i?t==="next"?"end":"start":null}commitDrag(e){const t=e==="next"?this.currentIndex===this.images.length-1:this.currentIndex===0,i=e==="next"?1:-1;this.currentIndex=(this.currentIndex+i+this.images.length)%this.images.length,t&&!E()&&(this.wrapEdge=e==="next"?"end":"start"),this.emitImageChanged()}settleIfAnimating(){!this.animating||this.slideTarget===null||(this.currentIndex=this.slideTarget,this.slideGeneration++)}onWrapGlowEnd(){this.wrapEdge=null}onSlideEnd(){this.slideTarget!==null&&(this.currentIndex=this.slideTarget,this.settleAtCurrentIndex())}settleAtCurrentIndex(){this.slideTarget=null,this.slideDirection=null,this.animating=!1,this.gestures.animationSettled(),this.emitImageChanged(),this.preloadAdjacentImages()}emitImageChanged(){const e=this.images[this.currentIndex];e&&this.dispatchEvent(new CustomEvent("imageChanged",{detail:{image:e,index:this.currentIndex}}))}preloadAdjacentImages(){this.preloadAroundIndex(this.currentIndex)}preloadAroundIndex(e){if(this.images.length<=1)return;const t=(e+1)%this.images.length,i=(e-1+this.images.length)%this.images.length;for(const n of[t,i]){const s=new Image;s.src=this.images[n].url}}static get styles(){return[L,C`
        :host {
          --image-viewer-slide-duration--: var(
            --image-viewer-slide-duration,
            500ms
          );
          --image-viewer-glow-color--: var(
            --image-viewer-glow-color,
            var(--ia-color-hover-overlay-inverse--)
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
      `]}};h([p({type:Array})],o.prototype,"images",2);h([p({type:String})],o.prototype,"currentImageName",2);h([S(".image-area")],o.prototype,"imageArea",2);h([S(".slide-track")],o.prototype,"slideTrack",2);h([m()],o.prototype,"currentIndex",2);h([m()],o.prototype,"animating",2);h([m()],o.prototype,"slideGeneration",2);h([m()],o.prototype,"wrapEdge",2);o=h([$("ia-image-viewer"),D()],o);
