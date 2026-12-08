const Me=[985],Be={4985:(qe,Z,d)=>{d.r(Z),d.d(Z,{AnnotationStorageService:()=>$,AnnotationsPlugin:()=>_e,BRAnnotationPopover:()=>we,findTopRightMostNode:()=>Ee}),d(9463),d(3792),d(3362),d(7495),d(2953);var u=d(7597),x=d(7921),O=d(9541),b=d(3663),Q=d(5535);function V(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=Array(e);t<e;t++)n[t]=r[t];return n}const Re=(0,b.u$)(class extends b.WL{constructor(r){if(super(r),r.type!==b.OA.PROPERTY&&r.type!==b.OA.ATTRIBUTE&&r.type!==b.OA.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!(0,Q.Rt)(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,e){let t=(n=e,o=1,(function(a,c){var l=a==null?null:typeof Symbol<"u"&&a[Symbol.iterator]||a["@@iterator"];if(Array.isArray(a)&&(l==null||l===(typeof Symbol<"u"&&[][Symbol.iterator])||l===[]["@@iterator"]))return a;if(l!=null){var f,v,k,g,_=[],m=!0,S=!1;try{if(k=(l=l.call(a)).next,c===0){if(Object(l)!==l)return;m=!1}else for(;!(m=(f=k.call(l)).done)&&(_.push(f.value),_.length!==c);m=!0);}catch(H){S=!0,v=H}finally{try{if(!m&&l.return!=null&&(g=l.return(),Object(g)!==g))return}finally{if(S)throw v}}return _}})(n,o)||(function(a,c){if(a){if(typeof a=="string")return V(a,c);var l={}.toString.call(a).slice(8,-1);return l==="Object"&&a.constructor&&(l=a.constructor.name),l==="Map"||l==="Set"?Array.from(a):l==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l)?V(a,c):void 0}})(n,o)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})())[0];var n,o;if(t===O.c0||t===O.s6)return t;const i=r.element,s=r.name;if(r.type===b.OA.PROPERTY){if(t===i[s])return O.c0}else if(r.type===b.OA.BOOLEAN_ATTRIBUTE){if(!!t===i.hasAttribute(s))return O.c0}else if(r.type===b.OA.ATTRIBUTE&&i.getAttribute(s)===t+"")return O.c0;return(0,Q.mY)(r),t}});var C=d(18),Pe=(d(9727),d(4423),d(6248));let B=0,D=0,j=null;var X,ee,te,ne,oe;function ie(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),t.push.apply(t,n)}return t}function re(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?ie(Object(t),!0).forEach(function(n){G(r,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):ie(Object(t)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(t,n))})}return r}function se(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=Array(e);t<e;t++)n[t]=r[t];return n}function A(r,e){return e||(e=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(e)}}))}function G(r,e,t){return(e=(function(n){var o=(function(i){if(typeof i!="object"||!i)return i;var s;if(typeof Symbol<"u"&&(s=i[Symbol.toPrimitive])!==void 0){var a=s.call(i,"string");if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(i)})(n);return typeof o=="symbol"?o:o+""})(e))in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}let Le=0;const ae='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';class F extends u.WF{constructor(){super(),this.open=!0,this.placement="bottom-center",this.offset=4,this.autoClose=!0,this.position={top:0,left:0,height:0,width:0},this._transformOrigin="top left",this._animState="closed",this._mobile=!1,this._scrollLocked=!1,this._panelId="ol-popover-".concat(++Le),this._prevFocus=null,this._rafId=null,this._touchStartY=0,this._touchStartTime=0,this._isDragging=!1,this._isHandleDrag=!1,this._lastDragY=0,this._onTriggerClick=this._onTriggerClick.bind(this),this._onOutsideClick=this._onOutsideClick.bind(this),this._onKeydownGlobal=this._onKeydownGlobal.bind(this),this._onScrollResize=this._onScrollResize.bind(this),this._onTouchStart=this._onTouchStart.bind(this),this._onTouchMove=this._onTouchMove.bind(this),this._onTouchEnd=this._onTouchEnd.bind(this)}render(){const e=this._animState!=="closed";return(0,u.qy)(X||(X=A([`
            <slot name="trigger" @click="`,`"></slot>
            `,`
        `])),this._onTriggerClick,e?(0,u.qy)(ee||(ee=A([`
                `,`
                <div
                    id="`,`"
                    class="panel `,`"
                    data-state="`,`"
                    role="dialog"
                    aria-modal="true"
                    aria-label="`,`"
                    tabindex="-1"
                    style="`,`"
                    @transitionend="`,`"
                >
                    <span
                        class="focus-sentinel"
                        tabindex="0"
                        aria-hidden="true"
                        data-edge="start"
                        @focus="`,`"
                    ></span>
                    `,`
                    <slot></slot>
                    <span
                        class="focus-sentinel"
                        tabindex="0"
                        aria-hidden="true"
                        data-edge="end"
                        @focus="`,`"
                    ></span>
                </div>
            `])),this._mobile?(0,u.qy)(te||(te=A([`
                    <div
                        class="backdrop"
                        data-state="`,`"
                        @click="`,`"
                    ></div>
                `])),this._animState,this._onBackdropClick):u.s6,this._panelId,this._mobile?"tray":"",this._animState,(0,Pe.J)(this.getAttribute("aria-label")||void 0),this._mobile?`
                        height: `.concat(this.position.height+50,`px;
                    `):`
                        top: `.concat(this.position.top,`px;
                        left: `).concat(this.position.left,`px;
                        width: `).concat(this.position.width,`px;
                        height: `).concat(this.position.height,`px;
                        transform-origin: `).concat(this._transformOrigin,`;
                    `),this._onTransitionEnd,this._onSentinelFocus,this._mobile?(0,u.qy)(ne||(ne=A([`
                        <div class="tray-handle" aria-hidden="true">
                            <div class="tray-handle-bar"></div>
                        </div>
                    `]))):u.s6,this._onSentinelFocus):u.s6)}firstUpdated(){const e=this.shadowRoot.querySelector('slot[name="trigger"]');e?.addEventListener("slotchange",()=>this._syncTriggerAria())}updated(e){if(e.has("open"))this._syncTriggerAria(),this.open?this._show():e.get("open")===!0&&this._hide();else if(e.has("anchor")&&this.open&&!this._mobile){const t=this.shadowRoot.querySelector(".panel");t&&this._computePosition(t.offsetWidth,t.offsetHeight)}}_show(){this._prevFocus=document.activeElement,document.addEventListener("click",this._onOutsideClick,!0),document.addEventListener("keydown",this._onKeydownGlobal),this._mobile=window.matchMedia("(max-width: 767px)").matches;const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;this._mobile&&(B++>0||(D=window.scrollY,j={position:document.body.style.position,top:document.body.style.top,left:document.body.style.left,right:document.body.style.right,width:document.body.style.width,overflow:document.body.style.overflow},document.body.style.position="fixed",document.body.style.top="-".concat(D,"px"),document.body.style.left="0",document.body.style.right="0",document.body.style.width="100%",document.body.style.overflow="hidden"),this._scrollLocked=!0),this._animState=e?"open":"preparing",this.updateComplete.then(()=>{const t=this.shadowRoot.querySelector(".panel");t&&(this._addScrollResizeListeners(),this._mobile&&(t.addEventListener("touchstart",this._onTouchStart,{passive:!0}),t.addEventListener("touchmove",this._onTouchMove,{passive:!1}),t.addEventListener("touchend",this._onTouchEnd,{passive:!0})),t.focus({preventScroll:!0}),e||(t.getBoundingClientRect(),this._animState="entering"),this.dispatchEvent(new CustomEvent("ol-popover-open",{bubbles:!0,composed:!0,detail:{placement:this.placement}})))})}_hide(){if(this._animState!=="closed")return window.matchMedia("(prefers-reduced-motion: reduce)").matches?(this._animState="closed",void this._cleanup()):void(this._animState="exiting")}_onTransitionEnd(e){this._animState==="entering"?this._animState="open":this._animState==="exiting"&&(this._animState="closed",this._cleanup())}_cleanup(){this._removeListeners(),this._releaseScrollLock(),this._restoreFocus()}_restoreFocus(){this._prevFocus&&typeof this._prevFocus.focus=="function"&&this._prevFocus.focus({preventScroll:!0}),this._prevFocus=null}_syncTriggerAria(){const e=this._anchorEl;e&&(e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-expanded",String(this.open)),this.open?e.setAttribute("aria-controls",this._panelId):e.removeAttribute("aria-controls"))}_getFocusableElements(){var e;const t=(e=this.shadowRoot)===null||e===void 0?void 0:e.querySelector(".panel slot:not([name])");if(!t)return[];const n=[];for(const i of t.assignedElements({flatten:!0})){var o;(o=i.matches)!==null&&o!==void 0&&o.call(i,ae)&&n.push(i),n.push(...i.querySelectorAll(ae))}return n}_onSentinelFocus(e){const t=e.target.dataset.edge,n=this._getFocusableElements();var o;n.length!==0?t==="start"?n[n.length-1].focus({preventScroll:!0}):n[0].focus({preventScroll:!0}):(o=this.shadowRoot.querySelector(".panel"))===null||o===void 0||o.focus({preventScroll:!0})}_computePosition(e,t){var n;const o=this._anchorEl;if(!o)return;const i=o.getBoundingClientRect();if(i.x==0&&i.y==0&&i.width==0)return;const s=(n=o.closest(".BRpagecontainer"))===null||n===void 0?void 0:n.getBoundingClientRect(),a=this.offset,c=window.innerWidth,l=window.innerHeight,f=(function(p,I){var h=p==null?null:typeof Symbol<"u"&&p[Symbol.iterator]||p["@@iterator"];if(Array.isArray(p)&&(h==null||h===(typeof Symbol<"u"&&[][Symbol.iterator])||h===[]["@@iterator"]))return p;if(h!=null){var Oe,Ce,Ae,K,J=[],M=!0,Te=!1;try{if(Ae=(h=h.call(p)).next,I===0){if(Object(h)!==h)return;M=!1}else for(;!(M=(Oe=Ae.call(h)).done)&&(J.push(Oe.value),J.length!==I);M=!0);}catch(Ne){Te=!0,Ce=Ne}finally{try{if(!M&&h.return!=null&&(K=h.return(),Object(K)!==K))return}finally{if(Te)throw Ce}}return J}})(g=this._parsePlacement(this.placement),_=2)||(function(p,I){if(p){if(typeof p=="string")return se(p,I);var h={}.toString.call(p).slice(8,-1);return h==="Object"&&p.constructor&&(h=p.constructor.name),h==="Map"||h==="Set"?Array.from(p):h==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(h)?se(p,I):void 0}})(g,_)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})(),v=f[0],k=f[1];var g,_;let m=v;const S=l-i.bottom-a,H=i.top-a;let E,y;m==="bottom"&&t>S&&H>S?m="top":m==="top"&&t>H&&S>H&&(m="bottom"),E=m==="bottom"?i.bottom+a:i.top-a-t;const xe=i.left+i.width/2;switch(k){case"center":y=xe-e/2;break;case"end":y=i.right-e;break;default:y=s.left+5}y+e>c-8&&(y=c-8-e),y<8&&(y=8),E+t>l-8-130&&(E=l-8-t-130),E<8&&(E=8);const je=m==="bottom"?"top":"bottom",ze="".concat(xe-y,"px");this.position=re(re({},this.position),{},{top:E,left:y}),this._transformOrigin="".concat(ze," ").concat(je)}_parsePlacement(e){const t=(e||"bottom-center").split("-");return[t[0]==="top"?"top":"bottom",["start","center","end"].includes(t[1])?t[1]:"center"]}get _triggerEl(){var e,t;const n=(e=this.shadowRoot)===null||e===void 0?void 0:e.querySelector('slot[name="trigger"]');return(t=n?.assignedElements({flatten:!0})[0])!==null&&t!==void 0?t:null}get _externalTriggerEl(){return this.anchor instanceof HTMLElement?this.anchor:this.for?document.getElementById(this.for):null}get _anchorEl(){var e;return(e=this._externalTriggerEl)!==null&&e!==void 0?e:this._triggerEl}_addScrollResizeListeners(){window.addEventListener("scroll",this._onScrollResize,{capture:!0,passive:!0}),window.addEventListener("resize",this._onScrollResize,{passive:!0})}_removeScrollResizeListeners(){window.removeEventListener("scroll",this._onScrollResize,{capture:!0}),window.removeEventListener("resize",this._onScrollResize),this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_onScrollResize(e){e.target.id!=="annotateTextarea"&&(this._rafId||(this._rafId=requestAnimationFrame(()=>{var t;if(this._rafId=null,this._mobile||this._animState!=="open"&&this._animState!=="entering")return;const n=(t=this.shadowRoot)===null||t===void 0?void 0:t.querySelector(".panel");n&&this._computePosition(n.offsetWidth,n.offsetHeight)})))}_onTriggerClick(){this.open?this._requestClose("trigger"):this.open=!0}_onOutsideClick(e){if(!this.autoClose||this._animState==="closed"||this._animState==="exiting")return;const t=e.composedPath(),n=this._externalTriggerEl;t.includes(this)||n&&t.includes(n)||this._requestClose("outside-click")}_onBackdropClick(){this.autoClose&&this._requestClose("outside-click")}_onKeydownGlobal(e){e.key==="Escape"&&this.open&&(e.preventDefault(),this._requestClose("escape"))}_requestClose(e){const t=new CustomEvent("ol-popover-close",{bubbles:!0,composed:!0,cancelable:!0,detail:{reason:e}});this.dispatchEvent(t),t.defaultPrevented||(this.open=!1)}_onTouchStart(e){var t,n;const o=this.shadowRoot.querySelector(".tray-handle"),i=this.shadowRoot.querySelector(".panel"),s=e.touches[0],a=e.composedPath();this._touchStartY=s.clientY,this._touchStartTime=Date.now(),this._isDragging=!1,this._lastDragY=0,this._isHandleDrag=!(!o||!a.includes(o)),this._touchScrollTop=(t=(n=this._scrollableInPath(a,i))===null||n===void 0?void 0:n.scrollTop)!==null&&t!==void 0?t:0}_scrollableInPath(e,t){for(const n of e){if(n instanceof HTMLElement&&n.scrollHeight>n.clientHeight){const o=getComputedStyle(n).overflowY;if(o==="auto"||o==="scroll")return n}if(n===t)break}return t}_onTouchMove(e){const t=e.touches[0].clientY-this._touchStartY;if(!this._isDragging){if(!(this._isHandleDrag||this._touchScrollTop<=0&&t>5))return;this._isDragging=!0}const n=Math.max(0,t);this._lastDragY=n,e.preventDefault();const o=this.shadowRoot.querySelector(".panel");o&&(o.style.transform="translateY(".concat(n,"px)"),o.style.transition="none");const i=this.shadowRoot.querySelector(".backdrop");if(i){const s=Math.min(n/300,1);i.style.opacity=String(1-s),i.style.transition="none"}}_onTouchEnd(){if(!this._isDragging)return;const e=this._lastDragY,t=Date.now()-this._touchStartTime,n=e/Math.max(t,1);this._isDragging=!1,this._lastDragY=0;const o=this.shadowRoot.querySelector(".panel"),i=this.shadowRoot.querySelector(".backdrop");if(e>80||n>.5){o&&(o.style.transition="transform 200ms cubic-bezier(0.23, 1, 0.32, 1)",o.style.transform="translateY(100%)"),i&&(i.style.transition="opacity 200ms cubic-bezier(0.23, 1, 0.32, 1)",i.style.opacity="0");const s=()=>{o?.removeEventListener("transitionend",s),this._clearDragStyles(),this._animState="closed",this._cleanup(),this.open=!1,this.dispatchEvent(new CustomEvent("ol-popover-close",{bubbles:!0,composed:!0,detail:{reason:"swipe"}}))};o?o.addEventListener("transitionend",s,{once:!0}):s()}else{o&&(o.style.transition="transform 200ms cubic-bezier(0.23, 1, 0.32, 1)",o.style.transform=""),i&&(i.style.transition="opacity 200ms cubic-bezier(0.23, 1, 0.32, 1)",i.style.opacity="");const s=()=>{o?.removeEventListener("transitionend",s),this._clearDragStyles()};o&&o.addEventListener("transitionend",s,{once:!0})}}_clearDragStyles(){var e,t;const n=(e=this.shadowRoot)===null||e===void 0?void 0:e.querySelector(".panel"),o=(t=this.shadowRoot)===null||t===void 0?void 0:t.querySelector(".backdrop");n&&(n.style.transition="",n.style.transform=""),o&&(o.style.transition="",o.style.opacity="")}_releaseScrollLock(){this._scrollLocked&&(B!==0&&(--B>0||(j&&(Object.assign(document.body.style,j),j=null),window.scrollTo(0,D),D=0)),this._scrollLocked=!1)}_removeListeners(){var e;document.removeEventListener("click",this._onOutsideClick,!0),document.removeEventListener("keydown",this._onKeydownGlobal),this._removeScrollResizeListeners();const t=(e=this.shadowRoot)===null||e===void 0?void 0:e.querySelector(".panel");t&&(t.removeEventListener("touchstart",this._onTouchStart),t.removeEventListener("touchmove",this._onTouchMove),t.removeEventListener("touchend",this._onTouchEnd))}disconnectedCallback(){super.disconnectedCallback(),this._removeListeners(),this._releaseScrollLock()}}G(F,"properties",{for:{type:String},anchor:{attribute:!1},open:{type:Boolean,reflect:!0},placement:{type:String},offset:{type:Number},autoClose:{type:Boolean,attribute:"auto-close"},position:{state:!0},_transformOrigin:{state:!0},_animState:{state:!0},_mobile:{state:!0}}),G(F,"styles",(0,u.AH)(oe||(oe=A([`
        :host {
            display: inline-flex;
            align-items: center;
            position: relative;
        }


        .panel {
            position: fixed;
            z-index: 1000;
            background: var(--white);
            border-radius: var(--ol-popover-radius, 12px);
            box-shadow: 0 8px 24px var(--boxshadow-black);
            opacity: 0;
            transform: scale(0.95);
            pointer-events: none;
            background-color: #222222;
        }

        .panel[data-state="preparing"],
        .panel[data-state="entering"] {
            will-change: transform, opacity;
        }

        .panel[data-state="entering"],
        .panel[data-state="open"] {
            opacity: 1;
            transform: scale(1);
            pointer-events: auto;
        }

        .panel[data-state="entering"] {
            transition:
                opacity 200ms cubic-bezier(0.165, 0.84, 0.44, 1),
                transform 200ms cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .panel[data-state="exiting"] {
            opacity: 0;
            transform: scale(0.95);
            pointer-events: none;
            transition:
                opacity 150ms cubic-bezier(0.165, 0.84, 0.44, 1),
                transform 150ms cubic-bezier(0.165, 0.84, 0.44, 1);
            will-change: transform, opacity;
        }

        /* ── Mobile tray backdrop ── */

        .backdrop {
            position: fixed;
            inset: 0;
            z-index: 999;
            background: hsla(0, 0%, 0%, 0.3);
            opacity: 0;
            pointer-events: none;
        }

        .backdrop[data-state="entering"],
        .backdrop[data-state="open"] {
            opacity: 1;
            pointer-events: none;
        }

        .backdrop[data-state="entering"] {
            transition:
                opacity 280ms cubic-bezier(0.23, 1, 0.32, 1),
                backdrop-filter 280ms cubic-bezier(0.23, 1, 0.32, 1),
                -webkit-backdrop-filter 280ms cubic-bezier(0.23, 1, 0.32, 1);
        }

        .backdrop[data-state="exiting"] {
            opacity: 0;
            pointer-events: none;
            transition:
                opacity 200ms cubic-bezier(0.23, 1, 0.32, 1),
                backdrop-filter 200ms cubic-bezier(0.23, 1, 0.32, 1),
                -webkit-backdrop-filter 200ms cubic-bezier(0.23, 1, 0.32, 1);
        }

        /* ── Mobile tray panel ── */

        .panel.tray {
            top: auto;
            bottom: 0;
            left: 0;
            right: 0;
            width: auto;
            max-height: 85vh;
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            margin: 0 12px calc(12px + env(safe-area-inset-bottom));
            border-radius: 5px;
            opacity: 1;
            transform: translateY(100%);
            touch-action: manipulation;
            overflow-y: visible;
        }

        .panel.tray[data-state="preparing"],
        .panel.tray[data-state="entering"] {
            will-change: transform;
        }

        .panel.tray[data-state="entering"],
        .panel.tray[data-state="open"] {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }

        .panel.tray[data-state="entering"] {
            transition: transform 280ms cubic-bezier(0.23, 1, 0.32, 1);
        }

        .panel.tray[data-state="exiting"] {
            opacity: 1;
            transform: translateY(100%);
            pointer-events: none;
            transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1);
            will-change: transform;
        }

        /* ── Tray drag handle ── */

        .tray-handle {
            display: flex;
            justify-content: center;
            padding: 10px 0 2px;
            cursor: grab;
            touch-action: none;
        }

        .tray-handle:active {
            cursor: grabbing;
        }

        .tray-handle-bar {
            width: 36px;
            height: 4px;
            border-radius: 2px;
            background: white;
        }

        /* ── Focus sentinel (visually hidden) ── */

        .focus-sentinel {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        @media (prefers-reduced-motion: reduce) {
            .panel[data-state="entering"],
            .panel[data-state="exiting"],
            .panel.tray[data-state="entering"],
            .panel.tray[data-state="exiting"],
            .backdrop[data-state="entering"],
            .backdrop[data-state="exiting"] {
                transition: none;
            }
        }
    `])))),customElements.get("ol-popover")||customElements.define("ol-popover",F);var le,ce,de,he,ue,He=d(6869),pe=d(1669);function T(r,e){return e||(e=r.slice(0)),Object.freeze(Object.defineProperties(r,{raw:{value:Object.freeze(e)}}))}function fe(){fe=function(){return r};var r={elementsDefinitionOrder:[["method"],["field"]],initializeInstanceElements:function(e,t){["method","field"].forEach(function(n){t.forEach(function(o){o.kind===n&&o.placement==="own"&&this.defineClassElement(e,o)},this)},this)},initializeClassElements:function(e,t){var n=e.prototype;["method","field"].forEach(function(o){t.forEach(function(i){var s=i.placement;if(i.kind===o&&(s==="static"||s==="prototype")){var a=s==="static"?e:n;this.defineClassElement(a,i)}},this)},this)},defineClassElement:function(e,t){var n=t.descriptor;if(t.kind==="field"){var o=t.initializer;n={enumerable:n.enumerable,writable:n.writable,configurable:n.configurable,value:o===void 0?void 0:o.call(e)}}Object.defineProperty(e,t.key,n)},decorateClass:function(e,t){var n=[],o=[],i={static:[],prototype:[],own:[]};if(e.forEach(function(a){this.addElementPlacement(a,i)},this),e.forEach(function(a){if(!R(a))return n.push(a);var c=this.decorateElement(a,i);n.push(c.element),n.push.apply(n,c.extras),o.push.apply(o,c.finishers)},this),!t)return{elements:n,finishers:o};var s=this.decorateConstructor(n,t);return o.push.apply(o,s.finishers),s.finishers=o,s},addElementPlacement:function(e,t,n){var o=t[e.placement];if(!n&&o.indexOf(e.key)!==-1)throw new TypeError("Duplicated element ("+e.key+")");o.push(e.key)},decorateElement:function(e,t){for(var n=[],o=[],i=e.decorators,s=i.length-1;s>=0;s--){var a=t[e.placement];a.splice(a.indexOf(e.key),1);var c=this.fromElementDescriptor(e),l=this.toElementFinisherExtras((0,i[s])(c)||c);e=l.element,this.addElementPlacement(e,t),l.finisher&&o.push(l.finisher);var f=l.extras;if(f){for(var v=0;v<f.length;v++)this.addElementPlacement(f[v],t);n.push.apply(n,f)}}return{element:e,finishers:o,extras:n}},decorateConstructor:function(e,t){for(var n=[],o=t.length-1;o>=0;o--){var i=this.fromClassDescriptor(e),s=this.toClassDescriptor((0,t[o])(i)||i);if(s.finisher!==void 0&&n.push(s.finisher),s.elements!==void 0){e=s.elements;for(var a=0;a<e.length-1;a++)for(var c=a+1;c<e.length;c++)if(e[a].key===e[c].key&&e[a].placement===e[c].placement)throw new TypeError("Duplicated element ("+e[a].key+")")}}return{elements:e,finishers:n}},fromElementDescriptor:function(e){var t={kind:e.kind,key:e.key,placement:e.placement,descriptor:e.descriptor};return Object.defineProperty(t,Symbol.toStringTag,{value:"Descriptor",configurable:!0}),e.kind==="field"&&(t.initializer=e.initializer),t},toElementDescriptors:function(e){if(e!==void 0)return(t=e,(function(n){var o=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(Array.isArray(n)&&(o==null||o===(typeof Symbol<"u"&&[][Symbol.iterator])||o===[]["@@iterator"]))return n;if(o!=null){for(var i,s=[],a=o.call(n);!(i=a.next()).done;)s.push(i.value);return s}})(t)||(function(n,o){if(n){if(typeof n=="string")return ge(n,o);var i={}.toString.call(n).slice(8,-1);return i==="Object"&&n.constructor&&(i=n.constructor.name),i==="Map"||i==="Set"?Array.from(n):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?ge(n,o):void 0}})(t)||(function(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)})()).map(function(n){var o=this.toElementDescriptor(n);return this.disallowProperty(n,"finisher","An element descriptor"),this.disallowProperty(n,"extras","An element descriptor"),o},this);var t},toElementDescriptor:function(e){var t=e.kind+"";if(t!=="method"&&t!=="field")throw new TypeError(`An element descriptor's .kind property must be either "method" or "field", but a decorator created an element descriptor with .kind "`+t+'"');var n=U(e.key),o=e.placement+"";if(o!=="static"&&o!=="prototype"&&o!=="own")throw new TypeError(`An element descriptor's .placement property must be one of "static", "prototype" or "own", but a decorator created an element descriptor with .placement "`+o+'"');var i=e.descriptor;this.disallowProperty(e,"elements","An element descriptor");var s={kind:t,key:n,placement:o,descriptor:Object.assign({},i)};return t!=="field"?this.disallowProperty(e,"initializer","A method descriptor"):(this.disallowProperty(i,"get","The property descriptor of a field descriptor"),this.disallowProperty(i,"set","The property descriptor of a field descriptor"),this.disallowProperty(i,"value","The property descriptor of a field descriptor"),s.initializer=e.initializer),s},toElementFinisherExtras:function(e){return{element:this.toElementDescriptor(e),finisher:me(e,"finisher"),extras:this.toElementDescriptors(e.extras)}},fromClassDescriptor:function(e){var t={kind:"class",elements:e.map(this.fromElementDescriptor,this)};return Object.defineProperty(t,Symbol.toStringTag,{value:"Descriptor",configurable:!0}),t},toClassDescriptor:function(e){var t=e.kind+"";if(t!=="class")throw new TypeError(`A class descriptor's .kind property must be "class", but a decorator created a class descriptor with .kind "`+t+'"');this.disallowProperty(e,"key","A class descriptor"),this.disallowProperty(e,"placement","A class descriptor"),this.disallowProperty(e,"descriptor","A class descriptor"),this.disallowProperty(e,"initializer","A class descriptor"),this.disallowProperty(e,"extras","A class descriptor");var n=me(e,"finisher");return{elements:this.toElementDescriptors(e.elements),finisher:n}},runClassFinishers:function(e,t){for(var n=0;n<t.length;n++){var o=(0,t[n])(e);if(o!==void 0){if(typeof o!="function")throw new TypeError("Finishers must return a constructor.");e=o}}return e},disallowProperty:function(e,t,n){if(e[t]!==void 0)throw new TypeError(n+" can't have a ."+t+" property.")}};return r}function Ie(r){var e,t=U(r.key);r.kind==="method"?e={value:r.value,writable:!0,configurable:!0,enumerable:!1}:r.kind==="get"?e={get:r.value,configurable:!0,enumerable:!1}:r.kind==="set"?e={set:r.value,configurable:!0,enumerable:!1}:r.kind==="field"&&(e={configurable:!0,writable:!0,enumerable:!0});var n={kind:r.kind==="field"?"field":"method",key:t,placement:r.static?"static":r.kind==="field"?"own":"prototype",descriptor:e};return r.decorators&&(n.decorators=r.decorators),r.kind==="field"&&(n.initializer=r.value),n}function De(r,e){r.descriptor.get!==void 0?e.descriptor.get=r.descriptor.get:e.descriptor.set=r.descriptor.set}function R(r){return r.decorators&&r.decorators.length}function ve(r){return r!==void 0&&!(r.value===void 0&&r.writable===void 0)}function me(r,e){var t=r[e];if(t!==void 0&&typeof t!="function")throw new TypeError("Expected '"+e+"' to be a function");return t}function ge(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=Array(e);t<e;t++)n[t]=r[t];return n}function ye(r,e,t,n){var o=Y(z(r.prototype),e,t);return typeof o=="function"?function(i){return o.apply(t,i)}:o}function Y(){return Y=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(r,e,t){var n=(function(i,s){for(;!{}.hasOwnProperty.call(i,s)&&(i=z(i))!==null;);return i})(r,e);if(n){var o=Object.getOwnPropertyDescriptor(n,e);return o.get?o.get.call(arguments.length<3?r:t):o.value}},Y.apply(null,arguments)}function z(r){return z=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},z(r)}function P(r,e,t){return(e=U(e))in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function U(r){var e=(function(t){if(typeof t!="object"||!t)return t;var n;if(typeof Symbol<"u"&&(n=t[Symbol.toPrimitive])!==void 0){var o=n.call(t,"string");if(typeof o!="object")return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)})(r);return typeof e=="symbol"?e:e+""}const be=window.BookReader,W="BRhighlightStorage";class _e extends He.S{constructor(e){super(e),P(this,"options",{enabled:!0}),P(this,"storageService",void 0),P(this,"selectMenu",void 0),P(this,"annotationPopover",void 0),P(this,"activeSelectionNodes",void 0),this.annotationPopover=new we(e),this.annotationPopover.className="br-annotation-popover__root"}init(){this.options.enabled&&(this.storageService=new $({storageMethod:window.localStorage}),(async()=>(await this.br.waitForPluginInit("textSelection"),this.selectMenu=this.br.plugins.textSelection.textSelectionManager.selectMenu,this.selectMenu.primaryOptions.push({handler:this.handleHighlightSave.bind(this),icon:"edit-pencil",label:"Highlight"},{handler:this.handleAddAnnotation.bind(this),icon:"edit-pencil",label:"Annotate"}),this.selectMenu.secondaryOptions.push({handler:this.renderSavedHighlights.bind(this),icon:"share",label:"Load Highlights"},{handler:this.handleHighlightDelete.bind(this),icon:"share",label:"Delete Current Highlight / Annotation"},{handler:()=>{window.localStorage.removeItem(W)},icon:"share",label:"Clear All Highlights and Annotations"})))(),this.annotationPopover.isConnected||document.body.append(this.annotationPopover))}handleAddAnnotation(e){var t;const n=e.currentTarget;this.activeSelectionNodes||this.handleHighlightSave(),this.annotationPopover.show(this.activeSelectionNodes,n),(t=window.getSelection())===null||t===void 0||t.empty(),this.activeSelectionNodes=null}handleHighlightSave(){const e=window.getSelection(),t=e.direction==="backward"?e.focusNode.parentElement:e.anchorNode.parentElement,n=(0,C.nR)(t),o=C.yc.fromSelection(e,[n.parentElement]);o.highlightColor=this.annotationPopover.lastHighlightColorUsed,o.uuid=crypto.randomUUID().split("-")[4],this.storageService.create(o),this.renderSavedHighlights(),this.activeSelectionNodes=this.br.$(".id-".concat(o.uuid)).toArray(),this.selectMenu.requestUpdate()}handleHighlightDelete(){if(!this.activeSelectionNodes.length)return;const e=w(this.activeSelectionNodes[0]);for(const t of this.activeSelectionNodes){const n=t.textContent,o=t.parentElement;o.classList.contains("BRwordElement")||o.classList.contains("BRspace")?(t.remove(),o.textContent=n):console.log("This element did not match removal criteria:",o,t)}this.storageService.delete(e),this.activeSelectionNodes=null}handleHighlightClick(e){const t=(0,C.nR)(e),n=w(e),o=t.querySelectorAll(".id-".concat(n));this.activeSelectionNodes=o;const i=o[0],s=o[o.length-1],a=document.createRange();a.setStart(i,0),a.setEnd(s,1);const c=window.getSelection();c.removeAllRanges(),c.addRange(a)}renderSavedHighlights(){for(const e of this.storageService.load()){const t=this.br.$(".pagediv".concat(e.pageIndex," .BRtextLayer"))[0];if(!t)continue;const n=(0,C.lB)(t,e);if(pe(t).off("mouseup.BRHighlightClick").on("mouseup.BRHighlightClick",a=>{a.target.classList.contains("BRhighlight")&&(a.stopPropagation(),this.handleHighlightClick(a.target))}),!e.annotation||this.br.$(".icon-".concat(e.uuid)).length>0)continue;const o=Ee(n),i=n[0].closest(".BRparagraphElement"),s=document.createElement("ia-icon-edit-pencil");s.classList.add("annotationIndicator","icon-".concat(e.uuid)),s.style.top="".concat(o.offsetTop-30,"px"),s.style.left="".concat(o.offsetLeft+o.offsetWidth,"px"),i?.append(s)}}}be?.registerPlugin("annotations",_e);let we=(ke=[(0,x.EM)("br-annotation-modal")],Se=u.WF,L=fe(),N=(function(r,e){class t extends e{constructor(o){super(),r(this),this.br=o}}return{F:t,d:[{kind:"field",key:"br",value:void 0},{kind:"field",key:"HIGHLIGHT_YELLOW",value:()=>"#ffff00"},{kind:"field",key:"HIGHLIGHT_PINK",value:()=>"#ffc0cb"},{kind:"field",key:"HIGHLIGHT_ORANGE",value:()=>"#ffa500"},{kind:"field",key:"HIGHLIGHT_GREEN",value:()=>"#00ff00"},{kind:"field",decorators:[(0,x.MZ)({type:String})],key:"lastHighlightColorUsed",value(){return this.HIGHLIGHT_YELLOW}},{kind:"field",key:"currentAnnotationNodes",value:void 0},{kind:"field",decorators:[(0,x.MZ)({attribute:!1})],key:"anchorEl",value:()=>null},{kind:"field",decorators:[(0,x.MZ)({type:Boolean})],key:"open",value:()=>!1},{kind:"field",key:"positionObj",value:()=>({})},{kind:"field",key:"storageService",value:()=>new $({storageMethod:window.localStorage})},{kind:"field",decorators:[(0,x.MZ)({type:Boolean})],key:"showColorOptions",value:()=>!1},{kind:"method",key:"connectedCallback",value:function(){ye(t,"connectedCallback",this)([]),window.addEventListener("ol-popover-open",this.focusTextarea)}},{kind:"method",key:"disconnectedCallback",value:function(){ye(t,"disconnectedCallback",this)([]),window.removeEventListener("ol-popover-open",this.focusTextarea)}},{kind:"field",key:"focusTextarea",value(){return()=>{const n=this.querySelector("#annotateTextarea");n?.focus()}}},{kind:"method",key:"createRenderRoot",value:function(){return this}},{kind:"method",key:"renderTextEditArea",value:function(){return(0,u.qy)(le||(le=T([`
    <div class="br-annotation-popover__body"> 
      <textarea 
        class="br-annotation-popover__textarea" 
        id="annotateTextarea" 
        placeholder="Add note..."
      >`,`</textarea>
      <div class="br-annotation-popover__footer">
        `,`
        <div class="br-annotation-popover__editOptions">
          <button 
            @click=`,`
            class="br-annotation-popover__option">Delete
          </button>
          <button
            @click=`,`
            class="br-annotation-popover__option save"
          >Save</button>
        </div>
      </div>
    </div>
    `])),this.getAnnotationText(),this.renderColorOptions(),this.handleHighlightDelete,this.handleSaveAnnotation)}},{kind:"get",key:"highlightColorOptions",value:function(){return[{name:"green",hex:this.HIGHLIGHT_GREEN},{name:"pink",hex:this.HIGHLIGHT_PINK},{name:"yellow",hex:this.HIGHLIGHT_YELLOW},{name:"orange",hex:this.HIGHLIGHT_ORANGE}]}},{kind:"method",key:"renderColorOptions",value:function(){var n;const o=this.getHighlightColor(),i=(n=this.highlightColorOptions.find(s=>s.hex===o))===null||n===void 0?void 0:n.name;return(0,u.qy)(ce||(ce=T([`
    <div class="br-annotate-color-selector">
      <button
        @click=`,`
        class="br-annotate-color-selector__color `,`"
        value=`,`
      >
      </button>
      `,`
      <button class="br-annotate-color-selector__chevron `,`"
        aria-label=`,`
        aria-expanded=`,`
        @click=`,`></button>
    </div>
    `])),this.handleColorChange,i,o,this.showColorOptions?this.renderColorDropdown():"",this.showColorOptions?"open":"",this.showColorOptions?"Hide colors":"Show colors",this.showColorOptions,this.handleShowColor)}},{kind:"method",key:"handleShowColor",value:function(){this.showColorOptions=!this.showColorOptions}},{kind:"method",key:"renderColorDropdown",value:function(){const n=this.getHighlightColor(),o=this.highlightColorOptions.filter(i=>i.hex!==n).map(i=>(0,u.qy)(de||(de=T([`
      <button
        @click=`,`
        class="br-annotate-color-selector__color `,`"
        value=`,`>
      </button>`])),this.handleColorChange,i.name,i.hex));return(0,u.qy)(he||(he=T([`
      <div class="br-annotate-color-selector__pipe"></div>
      <div class="br-annotate-color-selector__colorDropdown">
        `,`
      </div>
    `])),o)}},{kind:"method",key:"render",value:function(){return(0,u.qy)(ue||(ue=T([`
      <ol-popover
        aria-label="Annotation actions"
        placement="bottom-start"
        .anchor=`,`
        .open=`,`
        .position=`,`
        @ol-popover-close=`,`
      >
        `,`
      </ol-popover>
    `])),this.anchorEl,Re(this.open),this.positionObj,this.handleSaveAnnotation,this.renderTextEditArea())}},{kind:"method",key:"handleColorChange",value:function(n){const o=w(this.currentAnnotationNodes[0]);pe(".id-".concat(o)).css("background-color","".concat(n.target.value)),this.lastHighlightColorUsed=n.target.value,this.storageService.findRecordByUUID(o)&&this.storageService.edit(o,"highlightColor",n.target.value),this.handleShowColor()}},{kind:"method",key:"handleHighlightDelete",value:function(){var n;this.currentAnnotationNodes&&((n=this.br.plugins)===null||n===void 0||(n=n.annotations)===null||n===void 0||n.handleHighlightDelete(this.currentAnnotationNodes),this.hide())}},{kind:"method",key:"show",value:function(n,o){var i;if(!n.length)return;this.currentAnnotationNodes=n;const s=w(n[0]),a=this.br.$(".id-".concat(s)).toArray(),c=a[0],l=a[a.length-1],f=document.createRange();f.setStart(c,0),f.setEnd(l,1);const v=window.getSelection();v?.removeAllRanges(),v?.addRange(f),this.updateTextarea(this.getAnnotationText());const k=l.getBoundingClientRect(),g=(i=l.closest(".BRpagecontainer"))===null||i===void 0?void 0:i.getBoundingClientRect(),_=.93*g.width,m=g.left+5;this.positionObj.top=k.top+k.height+5,this.positionObj.left=m,this.positionObj.width=_,this.positionObj.height=Math.max(g.height/7,80),this.anchorEl=o??l.parentElement,this.open=!0,this.requestUpdate(),window.addEventListener("ol-popover-close",this.onPopoverClose,{capture:!0,passive:!0})}},{kind:"method",key:"hide",value:function(){this.currentAnnotationNodes=null,this.showColorOptions=!1,this.display="none",this.open=!1,this.requestUpdate(),window.removeEventListener("ol-popover-close",this.onPopoverClose,{capture:!0})}},{kind:"field",key:"onPopoverClose",value(){return()=>{this.handleSaveAnnotation()}}},{kind:"method",key:"updateTextarea",value:function(n){const o=this.querySelector("#annotateTextarea");o&&(o.value=n)}},{kind:"method",key:"handleSaveAnnotation",value:function(){console.log("currentAnnotationNodes",this.currentAnnotationNodes);const n=this.querySelector("#annotateTextarea");if(n&&this.currentAnnotationNodes){if(n.value){const o=w(this.currentAnnotationNodes[0]);this.storageService.edit(o,"annotation",n.value),n.value=""}this.hide()}}},{kind:"method",key:"getAnnotationText",value:function(){var n;if(!this.currentAnnotationNodes)return null;const o=w(this.currentAnnotationNodes[0]);return((n=this.storageService.findRecordByUUID(o))===null||n===void 0?void 0:n.annotation)||""}},{kind:"method",key:"getHighlightColor",value:function(){if(!this.currentAnnotationNodes)return this.HIGHLIGHT_YELLOW;const n=w(this.currentAnnotationNodes[0]),o=this.storageService.findRecordByUUID(n);return o?.highlightColor||this.HIGHLIGHT_YELLOW}}]}})(function(r){L.initializeInstanceElements(r,q.elements)},Se),q=L.decorateClass((function(r){for(var e=[],t=function(s){return s.kind==="method"&&s.key===i.key&&s.placement===i.placement},n=0;n<r.length;n++){var o,i=r[n];if(i.kind==="method"&&(o=e.find(t)))if(ve(i.descriptor)||ve(o.descriptor)){if(R(i)||R(o))throw new ReferenceError("Duplicated methods ("+i.key+") can't be decorated.");o.descriptor=i.descriptor}else{if(R(i)){if(R(o))throw new ReferenceError("Decorators can't be placed on different accessors with for the same property ("+i.key+").");o.decorators=i.decorators}De(i,o)}else e.push(i)}return e})(N.d.map(Ie)),ke),L.initializeClassElements(N.F,q.elements),L.runClassFinishers(N.F,q.finishers));var ke,Se,L,N,q;function w(r){var e;if(r)return(e=Array.from(r?.classList).find(t=>t.startsWith("id-")))===null||e===void 0?void 0:e.slice(3)}class ${constructor(e){let t=e.storageMethod;this.storageMethod=t}load(){return JSON.parse(this.storageMethod.getItem(W)||"[]").map(e=>C.yc.fromJSON(e))}save(e){this.storageMethod.setItem(W,JSON.stringify(e.map(t=>t.toJSON())))}findRecordByUUID(e){const t=this.load();for(const n in t)if(t[n].uuid===e)return t[n];return null}create(e){const t=this.load();t.push(e),this.save(t)}edit(e,t,n){const o=this.load();for(const i in o)if(o[i].uuid===e)return o[i][t]=n,void this.save(o);throw new Error("Could not find and edit storage object from target id")}delete(e){const t=this.load(),n=t.findIndex(o=>o.uuid===e);if(n===-1)throw new Error("Could not find and remove storage object from target id");t.splice(n,1),this.save(t)}}function Ee(r){let e,t=1/0,n=-1/0;for(const o of r){const i=o.getBoundingClientRect();i.top<=t&&i.right>n&&(e=o,t=i.top,n=i.right)}return e}}};export{Me as __webpack_esm_ids__,Be as __webpack_esm_modules__};
