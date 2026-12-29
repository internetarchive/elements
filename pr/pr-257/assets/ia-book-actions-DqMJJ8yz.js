const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./modal-manager-nwWUtz-w.js","./index-Bzbl-KLa.js","./site-CvOA4jER.js","./site-C8TOWTTm.css","./index-CiNDg-lu.css","./ia-modal-manager-template-uSQA4hG-.js","./localized-decorator-c2u1RJqR.js","./ia-status-indicator-Cgw6cHom.js","./mediatype-web-BkzAMXa8.js","./modal-config-DyO6rHpm.js"])))=>i.map(i=>d[i]);
import{A as T,i as x,a as d,b as c,n as a,c as R,v as V,l as B,m as l,s as we,_ as pe}from"./index-Bzbl-KLa.js";import{SharedResizeObserver as fe}from"./index-mSBr4AqN.js";import{s as be,g as me,d as ye,k as ve}from"./index-Sn_A8dYz.js";import{ModalConfig as G}from"./modal-config-DyO6rHpm.js";import{F as Ae,N as Ce}from"./fetch-handler-Dw-MgHie.js";import{l as ke}from"./localized-decorator-c2u1RJqR.js";import"./site-CvOA4jER.js";function Le(n,e){return n.setMilliseconds(n.getMilliseconds()+e*1e3),n}class Te{constructor(e){var t,i,o,r;if(this.namespace=(t=e?.namespace)!==null&&t!==void 0?t:"LocalCache",this.defaultTTL=(i=e?.defaultTTL)!==null&&i!==void 0?i:900,(!((o=e?.immediateClean)!==null&&o!==void 0)||o)&&this.cleanExpired(),!e?.disableCleaning){const s=(r=e?.cleaningInterval)!==null&&r!==void 0?r:60;setInterval(()=>{this.cleanExpired()},s*1e3)}}async set(e){var t;const i={value:e.value},o=(t=e.ttl)!==null&&t!==void 0?t:this.defaultTTL,r=Le(new Date,o);i.expires=r;const s=this.getNamespacedKey(e.key);try{await be(s,i)}catch{}}async get(e){const t=this.getNamespacedKey(e);let i;try{i=await me(t)}catch{}if(!i)return;const o=new Date;if(i.expires&&i.expires<o){await this.delete(e);return}return i.value}async delete(e){const t=this.getNamespacedKey(e);try{await ye(t)}catch{}}async cleanExpired(){const e=await this.getAllKeys();await Promise.all(e.map(async t=>this.get(t)))}async getAllKeys(){let e=[];try{e=await ve()}catch{}const t=[];for(const r of e)typeof r=="string"&&t.push(r);return t.filter(r=>r.startsWith(this.namespace)).map(r=>this.removeNamespace(r))}getNamespacedKey(e){return`${this.namespace}-${e}`}removeNamespace(e){return e.replace(`${this.namespace}-`,"")}}class y{static isInIframe(){try{return window.self!==window.top}catch(e){return window?.Sentry?.captureException(e),!0}}static getRedirectUrl(){let e;return y.isInIframe()?e=(window.top??window).location.href:e=window.location.href,e}static goToUrl(e,t){let i;y.isInIframe()&&t?i=(window.top??window).location:i=window.location,i.href===e?i.reload():i.href=e}static isOnStreamPage(){return window.location.href.indexOf("/stream/")>-1}static getQueryParam(e){const i=window.location.search.substring(1).split("&");for(let o=0;o<i.length;o+=1){const r=i[o].split("=");if(r[0]===e)return r[1]}return T}static getBackHref(){return window.location.href.replace(/[?&]{1}(?:admin|access)=1/,"")}static formatUrl(e,t){return/^https?:/.test(t)?t:`${e}${t}`}}const A={disconnectedCallback:"IABookActions:disconnectedCallback",bookHasRenewed:"IABookActions:handleLoanAutoRenewed - book has renewed for next one hour",bookRenewFailed:"IABookActions:handleLoanRenewNow - failed to renew",browseHasExpired:"IABookActions:browseHasExpired - one-hour loan has been expired",bookWasExpired:"IABookActions:setupLendingToolbarActions - book was expired at intial, no tokenPoller",clearTokenPoller:"IABookActions:startLoanTokenPoller - clearing token poller interval",clearOneHourTimer:"IABookActions:timerCountdown - one-hour timer interval cleared",bookAccessed:"IABookActions:bookAccessed",handleLoanTokenPoller:"IABookActions:handleLoanTokenPoller",setConsecutiveLoanCounts:"IABookActions:setConsecutiveLoanCounts",actionsHandlerService:"IABookActions:actionsHandlerService"},xe="ia-book-actions";function Re(){const{hostname:n,host:e}=window.location;return n==="localhost"||/^(www|cat)-[a-z0-9]+\.archive\.org$/.test(e)||/\.code\.archive\.org$/.test(e)||/\.dev\.archive\.org$/.test(e)||/^ia-petabox-/.test(e)||/^internetarchive/.test(e)}function _(n){const e=`[${xe}:${n}]`,t=i=>(...o)=>{Re()&&console[i](e,...o)};return{debug:t("log"),warn:t("warn"),error:t("error")}}function se({identifier:n,action:e,extra:t={}}={}){const i={};return n&&(i.identifier=n),e&&(i.action=e),{tags:i,extra:{identifier:n,action:e,...t}}}function I(n,e){window?.Sentry?.captureMessage?.(n,se(e))}function ae(n,e){window?.Sentry?.captureException?.(n,se(e))}const E=_("service"),Be="/services/loans/loan",ee=n=>`Unexpected response from the lending service (HTTP ${n}). Please try again.`,_e="Could not reach the lending service. Please check your connection and try again.",$e="Something went wrong handling the lending service response. Please try again.";let te=0;async function k(n){const e={success(){},error(){},...n},t=e.fetchHandler??new Ae,i=new FormData;i.append("action",String(e.action)),i.append("identifier",e.identifier),te+=1;const o=`${e.action} #${te}`,r=performance.now(),s=()=>`${Math.round(performance.now()-r)}ms`;let g=!1;E.debug(`→ ${o} ${e.identifier}`);try{const w=await t.fetch(Be,{requestInit:{method:"POST",body:i},retryConfig:Ce.shared});g=!0;const v=await Se(w,e);v?.error?(E.warn(`← ${o} ${w.status} ${s()} failed`,v),e.error(v)):(E.debug(`← ${o} ${w.status} ${s()} ok`,v),e.success(v))}catch(w){ae(w,{identifier:e.identifier,action:e.action,extra:{message:`${A.actionsHandlerService} - ${e.action} ${g?"threw":"fetch failed"}`}}),E.error(`✗ ${o} ${s()} ${g?"threw":"fetch failed"}`,w),e.error({error:g?$e:_e,detail:String(w),...g?{}:{networkFailure:!0}})}}async function Se(n,e){const{status:t}=n,i=n.headers?.get("content-type")||"",o=await n.text();let r;try{r=JSON.parse(o)}catch{r=void 0}if(r===void 0)return I(`${A.actionsHandlerService} - ${e.action}: non-JSON response (HTTP ${t})`,{identifier:e.identifier,action:e.action,extra:{status:t,contentType:i,bodySnippet:o.slice(0,300)}}),{success:!1,error:ee(t),status:t,nonJsonResponse:!0};const s=r;return n.ok?s:{...s&&typeof s=="object"?s:{},success:!1,error:s?.error||ee(t),status:t}}const L={borrow:"BookReader-ReadingBorrow",browse:"BookReader-ReadingBrowse",preview:"BookReader-Preview",satisfactionMetric:"DetailsPage-Book",bookReaderHeader:"BookReader-Header",adminAccess:"Admin-Access"},S={browse:"Borrow-1Hour",browseAgain:"Borrow-Again",browseRenew:"BookRenew",browseReturn:"BookReturn",borrow:"Borrow-14Days",waitlistJoin:"JoinWaitlist",waitlistLeave:"LeaveWaitlist",doneBorrowing:"ReturnBook",login:"LogIn",purchase:"BWBPurchase",unavailable:"Book-Unavailable",printDisability:"Print-Disability",titleBar:"Book-Title-Bar"},P={browseAutoRenew:"BookAutoRenew",browseAutoReturn:"BookAutoReturn",browseManualRenew:"BookManualRenew",browseManualReturn:"BookManualReturn"};function Ie(n){return n&&decodeURIComponent(document.cookie.replace(new RegExp("(?:(?:^|.*;)\\s*"+encodeURIComponent(n).replace(/[-.+*]/g,"\\$&")+"\\s*\\=\\s*([^;]*).*$)|^.*$"),"$1"))||null}function H(n,e,t,i,o,r){return document.cookie=encodeURIComponent(n)+"="+encodeURIComponent(e)+(t?`; expires=${t.toUTCString()}`:"")+(o?`; domain=${o}`:"")+`; path=${i}`,!0}const Ee=_("analytics");class le{constructor(){this.gaStats={},this.lendingEventCounts=null}async storeLoanStatsCount(e,t=""){this.identifier=e;try{await this.getLoanStatsCount(t),this.sendMatrixStatsEvents(t);const i=new Date;i.setHours(i.getHours()+2),await H(this.getLoanCountStorageKey,JSON.stringify(this.lendingEventCounts),i,"/")}catch(i){Ee.error("storeLoanStatsCount threw",{identifier:this.identifier,action:t,error:i}),this.sendEvent("Cookies-Error-Actions",i,this.identifier)}}async getLoanStatsCount(e){const t=await Ie(this.getLoanCountStorageKey);this.lendingEventCounts=t===null?null:JSON.parse(t),this.gaStats=this.lendingEventCounts??{browse:0,renew:0,expire:0};let i=this.lendingEventCounts?.browse??0,o=this.lendingEventCounts?.renew??0,r=this.lendingEventCounts?.expire??0;switch(e){case"browse":i=i?Number(i)+1:1,this.gaStats.browse=i,o=0,r=0;break;case"autorenew":o=o?Number(o)+1:1,this.gaStats.renew=o;break;case"return":r=r?Number(r)+1:1,this.gaStats.expire=r,o=0,r=0;break}this.lendingEventCounts={browse:i,renew:o,expire:r}}sendMatrixStatsEvents(e){const t=L.browse,i=`browse${this.paddedNumber(this.gaStats?.browse)}-autorenew${this.paddedNumber(this.gaStats?.renew)}:${e}`;this.sendEvent(t,i,this.identifier)}paddedNumber(e){return e?e.toString().padStart(3,"0"):"000"}get getLoanCountStorageKey(){return`br-browse-${this.identifier}`}sendEvent(e,t,i,o){window?.archive_analytics?.send_event_no_sampling(e,t,i||this.identifier,o)}}const C=_("actions");class ce extends x{constructor(){super(),this.waitUntillBorrowComplete=6,this.loanAnanlytics=new le,this.bindEvents()}listen(e,t){this.addEventListener(e,(i=>{C.debug(`click: ${e}`,{identifier:this.identifier}),t(i)}))}bindEvents(){this.listen("browseBook",async()=>{this.handleBrowseIt(),await this.loanAnanlytics?.storeLoanStatsCount(this.identifier,"browse")}),this.listen("browseBookAgain",async()=>{this.handleBrowseIt(),await this.loanAnanlytics?.storeLoanStatsCount(this.identifier,"browseagain")}),this.listen("autoRenew",({detail:e})=>{this.handleLoanRenewNow(e?.renewType)}),this.listen("autoReturn",async()=>{this.handleReturnIt(),await this.loanAnanlytics?.storeLoanStatsCount(this.identifier,"autoreturn"),this.loanAnanlytics?.sendEvent(L.browse,S.browseReturn,P.browseAutoReturn,this.identifier)}),this.listen("returnNow",({detail:e})=>{if(e?.borrowType==="browse"&&(this.loanAnanlytics?.storeLoanStatsCount(this.identifier,"return"),this.loanAnanlytics?.sendEvent(L.browse,S.browseReturn,P.browseManualReturn,this.identifier)),this.handleReturnIt("returnNow"),e?.borrowType==="borrow"){const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier)}}),this.listen("borrowBook",({detail:e})=>{this.handleBorrowIt();const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier)}),this.listen("loginAndBorrow",({detail:e})=>{this.handleLoginOk();const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier)}),this.listen("leaveWaitlist",({detail:e})=>{this.handleRemoveFromWaitingList();const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier)}),this.listen("joinWaitlist",({detail:e})=>{this.handleReserveIt();const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier)}),this.listen("purchaseBook",({detail:e})=>{const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier)}),this.listen("adminAccess",({detail:e})=>{const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier),this.setStickyAdminAccess(!0);const o=new URL(window.location.href);o.searchParams.append("admin","1"),window.location.search=o.search}),this.listen("exitAdminAccess",({detail:e})=>{const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier),this.setStickyAdminAccess(!1)}),this.listen("bookTitleBar",({detail:e})=>{const{category:t,action:i}=e.event;this.loanAnanlytics?.sendEvent(t,i,this.identifier)})}handleBrowseIt(){const e="browse_book";this.dispatchToggleActionGroup(),k({action:e,identifier:this.identifier,fetchHandler:this.fetchHandler,success:()=>{this.setBrowseTimeSession(),this.handleReadItNow()},error:t=>{this.dispatchActionError(e,t)}})}handleLoanRenewNow(e){const t="renew_loan";k({action:t,identifier:this.identifier,fetchHandler:this.fetchHandler,success:async i=>{try{C.debug("renew_loan succeeded",{identifier:this.identifier,data:i});const o=i.loan?i.loan:void 0,r=o?.renewal;if(o&&r){await this.setBrowseTimeSession(),await this.loanAnanlytics?.storeLoanStatsCount(this.identifier,"autorenew");const s=e==="auto"?P.browseAutoRenew:P.browseManualRenew;this.loanAnanlytics?.sendEvent(L.browse,S.browseRenew,s,this.identifier),this.dispatchEvent(new CustomEvent("loanAutoRenewed",{detail:{action:t,data:{...i,loan:o}}}));return}C.warn("renew_loan answered without a renewal",{identifier:this.identifier,isRenewal:r,activeLoan:o,data:i}),I(`${A.bookRenewFailed} - no loan active`,{identifier:this.identifier,action:t,extra:{response:JSON.stringify(i)}}),this.dispatchActionError(t,{data:i,error:!0,message:"Loan renewal failed: no loan active."})}catch(o){C.error("renew_loan success handler threw",{identifier:this.identifier,error:o}),ae(o,{identifier:this.identifier,action:t,extra:{message:`${A.bookRenewFailed} - threw`}}),this.dispatchActionError(t,{data:i,error:!0,message:`Loan renewal failed: ${o}`})}},error:i=>{this.dispatchActionError(t,i)}})}handleReturnIt(e=""){const t="return_loan";e==="returnNow"&&this.dispatchToggleActionGroup(),k({action:t,identifier:this.identifier,fetchHandler:this.fetchHandler,success:()=>{this.deleteLoanCookies(),e==="returnNow"&&y.goToUrl(this.returnUrl,!0)},error:i=>{this.dispatchActionError(t,i)}})}handleBorrowIt(){const e="borrow_book";this.dispatchToggleActionGroup(),k({action:e,identifier:this.identifier,fetchHandler:this.fetchHandler,success:()=>{this.handleReadItNow()},error:t=>{this.dispatchActionError(e,t)}})}handleReserveIt(){const e="join_waitlist";this.dispatchToggleActionGroup(),k({action:e,identifier:this.identifier,fetchHandler:this.fetchHandler,success:()=>{y.goToUrl(y.getRedirectUrl(),!0)},error:t=>{this.dispatchActionError(e,t)}})}handleRemoveFromWaitingList(){const e="leave_waitlist";this.dispatchToggleActionGroup(),k({action:e,identifier:this.identifier,fetchHandler:this.fetchHandler,success:()=>{y.goToUrl(y.getRedirectUrl(),!0)},error:t=>{this.dispatchActionError(e,t)}})}dispatchActionError(e,t={}){this.loanAnanlytics?.sendEvent("LendingServiceError",e),this.dispatchEvent(new CustomEvent("lendingActionError",{detail:{action:e,data:t}}))}dispatchToggleActionGroup(){this.dispatchEvent(new CustomEvent("toggleActionGroup"))}handleLoginOk(){const e=`/account/login?referer=${encodeURIComponent(y.getRedirectUrl())}`;y.goToUrl(e,!0)}handleReadItNow(e){const t=new URLSearchParams(window.location.search);if(e){const s=new URLSearchParams(e);for(const[g,w]of s.entries())t.append(g,w)}const i=t.toString(),o=i?`?${i}`:"",r=window.location.origin+window.location.pathname+o;setTimeout(()=>{y.goToUrl(r,!0)},this.waitUntillBorrowComplete*1e3)}async setBrowseTimeSession(){try{const e=new Date(new Date().getTime()+this.loanTotalTime*1e3);C.debug("setBrowseTimeSession: resetting loanTime",{identifier:this.identifier,expireDate:e,loanTotalTime:this.loanTotalTime}),await this.localCache.set({key:`${this.identifier}-loanTime`,value:e,ttl:Number(this.loanTotalTime)}),await this.localCache.delete(`${this.identifier}-pageChangedTime`),C.debug("setBrowseTimeSession: loanTime reset complete",{identifier:this.identifier})}catch(e){C.error("setBrowseTimeSession failed",{identifier:this.identifier,error:e})}}deleteLoanCookies(){C.debug("deleteLoanCookies: expiring loan cookies",{identifier:this.identifier});const e=new Date;e.setTime(e.getTime()-1440*60*1e3),H(`loan-${this.identifier}=""`,"",e,"/",".archive.org"),H(`br-loan-${this.identifier}=""`,"",e,"/",".archive.org")}setStickyAdminAccess(e){const t=window.location.hostname==="localhost"?"localhost":".archive.org",i=new Date(Date.now()+720*60*60*1e3);H("sticky-admin-access",e,i,"/",t)}}const Pe=d`var(--white, var(--ia-color-action-primary-text--))`,Oe=d`var(--white, var(--ia-color-border-focus-band--))`,Ne=d`var(--primaryDisableCTAFill, var(--ia-color-action-disabled-fill--))`,De=d`var(--secondaryCTABorder, var(--ia-color-action-disabled-border--))`,He=d`var(--primaryCTAFill, var(--ia-color-action-primary-fill--))`,j=d`var(--primaryCTAFillRGB, 25, 72, 128)`,Me=d`var(--primaryCTABorder, var(--ia-color-action-primary-border--))`,Fe=d`var(--primaryErrorCTAFill, var(--ia-color-action-danger-fill--))`,J=d`var(--primaryErrorCTAFillRGB, 229, 28, 38)`,Ue=d`var(--primaryErrorCTABorder, var(--ia-color-action-danger-border--))`,ze=d`var(--secondaryCTAFill, var(--ia-color-surface-chrome-secondary--))`,K=d`var(--secondaryCTAFillRGB, 51, 51, 51)`,We=d`var(--primaryCTABorder, var(--ia-color-border-strong--))`,Ge=d`var(--ia-color-action-warning-fill--)`,je=d`var(--ia-color-action-warning-border--)`,Je=d`var(--ia-color-action-warning-text--)`,Ke=d`
  .ia-button {
    min-height: var(--ia-size-control-sm--);
    cursor: pointer;
    color: ${Pe};
    line-height: normal;
    border-radius: var(--ia-radius-default--);
    font-size: var(--ia-font-size-md--);
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    border: var(--ia-size-border-width--) solid transparent;
    white-space: nowrap;
    appearance: auto;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    transition: all 0.1s ease 0s;
    vertical-align: middle;
    padding: 0 var(--ia-space-2--);
    outline-color: ${Oe};
    outline-offset: calc(-1 * var(--ia-size-focus-ring-offset--));
    user-select: none;
    text-decoration: none;
    width: fit-content;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    -o-user-select: none;
  }
  .ia-button:focus-visible {
    outline-style: double;
  }
  .ia-button:disabled {
    cursor: not-allowed;
    background-color: ${Ne};
    border: var(--ia-size-border-width--) solid ${De};
  }
  .ia-button.transparent {
    background-color: transparent;
  }
  /* Dark text: white on the amber fill is about 1.9:1. The white focus ring
     would vanish against it too, so it takes the light-surface ring. */
  .ia-button.warning {
    background-color: ${Ge};
    border-color: ${je};
    color: ${Je};
    outline-color: var(--ia-color-border-focus--);
  }

  .ia-button.primary {
    background-color: ${He};
    border-color: ${Me};
  }
  .ia-button.primary:hover {
    background-color: rgba(${j}, 0.9);
  }
  .ia-button.primary:focus-visible {
    background-color: rgba(${j}, 0.8);
  }
  .ia-button.primary:active {
    background-color: rgba(${j}, 0.7);
  }

  .ia-button.danger {
    background-color: ${Fe};
    border-color: ${Ue};
  }
  .ia-button.danger:hover {
    background-color: rgba(${J}, 0.9);
  }
  .ia-button.danger:focus-visible {
    background-color: rgba(${J}, 0.8);
  }
  .ia-button.danger:active {
    background-color: rgba(${J}, 0.7);
  }

  .ia-button.dark {
    background-color: ${ze};
    border-color: ${We};
  }
  .ia-button.dark:hover {
    background-color: rgba(${K}, 0.9);
  }
  .ia-button.dark:focus-visible {
    background-color: rgba(${K}, 0.8);
  }
  .ia-button.dark:active {
    background-color: rgba(${K}, 0.7);
  }
`,O=d`var(--white, var(--ia-color-surface-raised--))`,qe=d`var(--white, var(--ia-color-text-inverse--))`,Ze=d`var(--white, var(--ia-color-border-strong--))`,Ye=d`var(--primaryBGColor, var(--ia-color-surface-theater--))`,Qe=d`var(--primaryBGColor, var(--ia-color-text-primary--))`,Xe=d`var(--iaBookActionsDropdownBGColor, var(--ia-color-surface-inverse--))`,Ve=d`
  :host {
    display: inline-flex;
    height: var(--ia-size-control-md--);
    padding: var(--ia-space-2--) 0;
  }
  .actiongroup {
    display: flex;
    margin-right: var(--ia-space-2--);
  }
  .action-buttons {
    display: inline-flex;
    align-items: center;
  }
  .action-buttons .ia-button {
    margin: 0;
    height: var(--ia-size-control-md--);
    padding: 0 var(--ia-space-4--);
  }
  .action-buttons .desktop {
    background-color: ${O};
    border-radius: var(--ia-radius-lg--);
  }
  .action-buttons .desktop.purchase {
    margin-left: var(--ia-space-1--);
  }
  .action-buttons .mobile.purchase.dark {
    padding-left: 0;
  }
  .primary {
    background-color: ${O};
    margin-right: 4px;
  }
  .primary,
  .secondary {
    position: relative;
    border-radius: var(--ia-radius-default--);
  }
  .primary .initial {
    border-radius: var(--ia-radius-default--) 0 0 var(--ia-radius-default--);
    margin-right: 0;
  }
  .primary svg {
    vertical-align: middle;
  }

  .secondary .ia-button.purchase {
    padding: 2px var(--ia-space-2--) 2px var(--ia-space-6--);
    position: relative;
    display: inline-block;
    vertical-align: middle;
  }
  .secondary .ia-button.exit-admin {
    background-color: ${Ye};
    border: var(--ia-size-border-width--) solid ${Ze};
  }

  .dropdown-content {
    position: absolute;
    min-width: calc(140 * var(--ia-unit, 1px));
    margin: 0;
    padding: 0;
    background: ${Xe};
    border-radius: var(--ia-radius-default--);
    border: var(--ia-size-border-width--) solid var(--primaryCTABorder);
    top: calc(34 * var(--ia-unit, 1px));
    left: 50%;
    -webkit-transform: translateX(-50%);
    transform: translateX(-50%);
  }
  .dropdown-content li {
    color: ${Qe};
    list-style: none;
    height: var(--ia-size-control-sm--);
  }
  .dropdown-content .ia-button {
    background: none;
    color: ${qe};
    border: none;
    box-sizing: border-box;
    width: 100%;
    text-align: left;
    height: var(--ia-size-control-sm--);
    position: relative;
    padding: var(--ia-space-1--) var(--ia-space-2--);
    margin: 0;
  }
  .dropdown-content .ia-button:is(:focus-visible, :hover) {
    background: unset;
  }
  .dropdown-content li .ia-button {
    border-radius: 0;
  }
  .dropdown-content li .ia-button:hover {
    background: ${O};
    color: var(--ia-color-text-primary--);
  }
  .dropdown-content li:first-child .ia-button {
    border-radius: var(--ia-radius-sm--) var(--ia-radius-sm--) 0 0;
  }
  .dropdown-content li:last-child .ia-button {
    border-radius: 0;
    border-radius: 0 0 var(--ia-radius-sm--) var(--ia-radius-sm--);
  }
  .dropdown-content .purchase:hover svg g {
    fill: var(--ia-color-text-primary--);
  }
  .dropdown-content .purchase {
    padding-left: var(--ia-space-6--);
    margin: 0;
  }
  .dropdown-content .purchase small {
    display: initial;
    font-size: var(--ia-font-size-md--);
  }

  .ia-button.down-arrow {
    border-radius: 0 var(--ia-radius-default--) var(--ia-radius-default--) 0;
    padding: 0 var(--ia-space-1--);
    margin-left: 0;
  }
  .actionloader {
    vertical-align: middle;
    visibility: hidden;
    padding: var(--ia-space-2--) 2px;
  }
  .close {
    display: none;
  }
  .open {
    display: block;
    z-index: 2;
  }
  .visible {
    display: inline-block;
  }
  .btn:hover,
  .dropdown:hover .btn {
    background-color: ${O};
  }
  a {
    text-decoration: none;
  }
  .purchase small {
    display: block;
    font-size: var(--ia-font-size-xs--);
  }
  .purchase svg {
    position: absolute;
    left: var(--ia-space-2--);
    top: 20%;
  }
  .unavailable {
    opacity: 0.7;
    pointer-events: none;
  }
  .disabled {
    opacity: 0.8;
    pointer-events: none;
    visibility: visible;
  }
`,ie=700,et=800,tt=c`<svg
  height="20"
  viewBox="0 0 75 75"
  width="20"
  xmlns="http://www.w3.org/2000/svg"
>
  <g fill="#fff" fill-rule="evenodd" transform="translate(0 13.736264)">
    <path
      d="m22.8463837 18.2119173c6.5756797.1478113 10.585751 1.8020104 13.0298545 3.5887422l3.9291669 17.6234408c-4.8169735 1.3742664-9.2153954 4.1561307-12.6728799 7.9003587-5.9346575-9.1046945-13.627732-14.2752618-26.92576083-19.445829l.0576431-.0724863.08436419-.1026121c1.1105031-1.331793 8.72437099-9.8023542 22.49761204-9.4916143z"
    />
    <path
      d="m74.9439846 1.1046788c-8.1318682 11.7830147-14.8351649 24.4553135-17.2527473 38.4615385-2.8571429-1.0004447-5.9340659-1.5562473-9.1208791-1.5562473-1.3812656 0-2.7625312.1317192-4.0892393.3399693l-2.9788221-18.0144913c6.444022-11.67552841 19.228784-18.40456144 32.9707606-19.20539059z"
    />
    <path
      d="m36.8571258 21.719357 3.6273911-.8052884 2.5793903 17.8073684c-.7020757.1150413-1.4041514.2300825-2.1062271.4601649z"
    />
    <path
      d="m70.1594803.55538282c-13.7069528 2.06173881-23.764449 8.35192747-29.6753948 19.07620888l-.2624906.5200262-3.7425669.8013234c-2.8059684-1.7413364-5.5070193-3.8778459-12.5979079-4.0336896-7.5995702-.1676376-12.2045639 1.9616824-16.46353768 3.7996974l.57415955-.5673312c4.03313533-3.936109 8.45564043-7.3737923 14.98104763-8.4391649 4.9512458-.776666 10.8981852.1535901 14.8163388 6.4911269.6044492-19.13367701 23.3058132-18.5735241 32.3703519-17.64819708z"
    />
  </g>
</svg>`,it=c`<svg
  height="4"
  viewBox="0 0 8 4"
  width="8"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="m6.7226499 3.51689722c.22976435.15317623.54019902.0910893.69337525-.13867505.13615665-.20423497.10222882-.47220946-.06836249-.63681849l-.07031256-.05655675-3.2773501-2.18490007-3.2773501 2.18490007c-.22976434.15317623-.29185128.4636109-.13867505.69337524.13615665.20423498.39656688.27598409.61412572.18182636l.07924953-.04315131 2.7226499-1.81402514z"
    fill="#fff"
  />
</svg>`,q=c`<svg
  height="4"
  viewBox="0 0 8 4"
  width="8"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    d="m6.7226499.58397485c.22976435-.15317623.54019902-.09108929.69337525.13867505.13615665.20423498.10222882.47220947-.06836249.63681849l-.07031256.05655676-3.2773501 2.18490006-3.2773501-2.18490006c-.22976434-.15317623-.29185128-.4636109-.13867505-.69337525.13615665-.20423497.39656688-.27598409.61412572-.18182636l.07924953.04315131 2.7226499 1.81402515z"
    fill="#fff"
  />
</svg>`;var nt=Object.defineProperty,ot=Object.getOwnPropertyDescriptor,b=(n,e,t,i)=>{for(var o=i>1?void 0:i?ot(e,t):e,r=n.length-1,s;r>=0;r--)(s=n[r])&&(o=(i?s(e,t,o):s(o))||o);return i&&o&&nt(e,t,o),o};let f=class extends ce{constructor(){super(...arguments),this.userid="",this.identifier="",this.primaryActions=[],this.secondaryActions=[],this.primaryColor="",this.dropdownState="close",this.width=0,this.hasAdminAccess=!1,this.dropdownArrow=q,this.disabled=!1,this.returnUrl="",this.autoRenew=!1,this.loanRenewType="",this.autoReturn=!1,this.returnNow=!1,this.loaderIcon="https://archive.org/upload/images/tree/loading.gif",this.initialButton=!1}updated(n){(n.has("width")||n.has("disabled"))&&this.isBelowTabletContainer&&this.resetActions(),n.has("autoRenew")&&this.autoRenew&&this.dispatchLoanEvent("autoRenew",{renewType:this.loanRenewType});const e=n.has("autoReturn")&&this.autoReturn;e&&this.dispatchLoanEvent("autoReturn"),n.has("returnNow")&&this.returnNow&&!e&&this.dispatchLoanEvent("returnNow",{borrowType:"browse"})}dispatchLoanEvent(n,e){this.dispatchEvent(new CustomEvent(n,{detail:e}))}resetActions(){this.primaryActions.length&&(this.primaryActions=this.primaryActions.concat(this.secondaryActions),this.primaryColor=this.primaryActions[0].className,this.hasAdminAccess&&this.sortActionButtonOrder(),this.secondaryActions=[])}sortActionButtonOrder(){let n=1;const e=0;this.secondaryActions.length===2&&(n=2),n=this.primaryActions.length-n;const t=this.primaryActions[n],i=this.primaryActions;i.splice(n,1),i.splice(e,0,t),this.primaryActions=i}render(){return c`
      <div
        class="${V({actiongroup:!0,disabled:this.disabled})}"
      >
        ${this.getLoaderIcon}
        <section class="action-buttons primary">
          ${this.renderPrimaryActions}
        </section>
        <section class="action-buttons secondary">
          ${this.renderSecondaryActions}
        </section>
      </div>
    `}get renderPrimaryActions(){return this.primaryActions.length===0?T:(this.dropdownState==="close"&&(this.primaryColor=this.primaryActions[0].className),this.primaryActions.length===1?this.initialActionTemplate:c`
      ${this.initialActionTemplate}
      <button
        class="ia-button ${this.primaryColor} down-arrow"
        @click=${this.toggleDropdown}
      >
        ${this.dropdownArrow}
      </button>

      <ul class="dropdown-content ${this.dropdownState}">
        ${this.getPrimaryItems}
      </ul>
    `)}get renderSecondaryActions(){return this.secondaryActions.length?this.secondaryActions.map(n=>this.renderActionButton(n)):T}renderActionLink(n,e=!1){return c`<span class="${this.getDeviceType} ${n.className}">
      <a
        class="ia-button ${n.className} ${e?"initial":""}"
        href="${n.url}"
        target=${n.target}
        @click=${()=>{this.clickHandler(n.id,n.analyticsEvent,n?.borrowType)}}
      >
        ${n.id==="purchaseBook"?tt:""} ${n.text}
        <small>${n.subText}</small>
      </a>
    </span>`}renderActionButton(n,e=!1){if(n.url)return this.renderActionLink(n,e);const{analyticsEvent:t}=n;return c`<button
      class="ia-button ${n.className} ${e?"initial":""}"
      @click=${()=>{this.clickHandler(n.id,t,n?.borrowType)}}
    >
      ${n.text}
    </button>`}clickHandler(n,e,t=""){if(this.dropdownState="close",this.dropdownArrow=q,!e||!n)return;const{category:i,action:o}=e;this.dispatchEvent(new CustomEvent(n,{detail:{event:{category:i,action:o},borrowType:t}}))}get initialActionTemplate(){return this.initialButton=!1,this.primaryActions.length>1&&(this.initialButton=!0),this.renderActionButton(this.primaryActions[0],this.initialButton)}get getPrimaryItems(){return this.primaryActions.slice(1).map(n=>c`<li>${this.renderActionButton(n,this.initialButton)}</li>`)}get getLoaderIcon(){return c`<img
      class="${V({actionloader:!0,disabled:this.disabled})}"
      alt=""
      src="${this.loaderIcon}"
    />`}get isBelowTabletContainer(){return this.width<=et}get getDeviceType(){return this.isBelowTabletContainer?"mobile":"desktop"}toggleDropdown(){this.dropdownState==="open"?(this.dropdownState="close",this.dropdownArrow=q,this.primaryColor=this.primaryActions[0].className):(this.dropdownState="open",this.dropdownArrow=it,this.primaryColor="dark")}static get styles(){return[B,Ke,Ve]}};b([a({type:String})],f.prototype,"userid",2);b([a({type:String})],f.prototype,"identifier",2);b([a({type:Array})],f.prototype,"primaryActions",2);b([a({type:Array})],f.prototype,"secondaryActions",2);b([a({type:String})],f.prototype,"primaryColor",2);b([a({type:String})],f.prototype,"dropdownState",2);b([a({type:Number})],f.prototype,"width",2);b([a({type:Boolean})],f.prototype,"hasAdminAccess",2);b([a({attribute:!1})],f.prototype,"dropdownArrow",2);b([a({type:Boolean})],f.prototype,"disabled",2);b([a({type:String})],f.prototype,"returnUrl",2);b([a({type:Boolean})],f.prototype,"autoRenew",2);b([a({type:String})],f.prototype,"loanRenewType",2);b([a({type:Boolean})],f.prototype,"autoReturn",2);b([a({type:Boolean})],f.prototype,"returnNow",2);b([a({type:String})],f.prototype,"loaderIcon",2);f=b([R("ia-book-actions-collapsible-action-group")],f);const rt=c`
  <svg
    class="ia-logo"
    width="26"
    height="26"
    viewBox="0 0 27 30"
    xmlns="http://www.w3.org/2000/svg"
    aria-labelledby="logoTitleID logoDescID"
  >
    <title id="logoTitleID">Internet Archive logo</title>
    <desc id="logoDescID">
      A line drawing of the Internet Archive headquarters building façade.
    </desc>
    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
      <mask id="mask-2" fill="white">
        <path
          d="M26.6666667,28.6046512 L26.6666667,30 L0,30 L0.000283687943,28.6046512 L26.6666667,28.6046512 Z M25.6140351,26.5116279 L25.6140351,28.255814 L1.05263158,28.255814 L1.05263158,26.5116279 L25.6140351,26.5116279 Z M3.62469203,7.6744186 L3.91746909,7.82153285 L4.0639977,10.1739544 L4.21052632,13.9963932 L4.21052632,17.6725617 L4.0639977,22.255044 L4.03962296,25.3421929 L3.62469203,25.4651163 L2.16024641,25.4651163 L1.72094074,25.3421929 L1.55031755,22.255044 L1.40350877,17.6970339 L1.40350877,14.0211467 L1.55031755,10.1739544 L1.68423854,7.80887484 L1.98962322,7.6744186 L3.62469203,7.6744186 Z M24.6774869,7.6744186 L24.9706026,7.82153285 L25.1168803,10.1739544 L25.2631579,13.9963932 L25.2631579,17.6725617 L25.1168803,22.255044 L25.0927809,25.3421929 L24.6774869,25.4651163 L23.2130291,25.4651163 L22.7736357,25.3421929 L22.602418,22.255044 L22.4561404,17.6970339 L22.4561404,14.0211467 L22.602418,10.1739544 L22.7369262,7.80887484 L23.0420916,7.6744186 L24.6774869,7.6744186 Z M9.94042303,7.6744186 L10.2332293,7.82153285 L10.3797725,10.1739544 L10.5263158,13.9963932 L10.5263158,17.6725617 L10.3797725,22.255044 L10.3556756,25.3421929 L9.94042303,25.4651163 L8.47583122,25.4651163 L8.0362015,25.3421929 L7.86556129,22.255044 L7.71929825,17.6970339 L7.71929825,14.0211467 L7.86556129,10.1739544 L8.00005604,7.80887484 L8.30491081,7.6744186 L9.94042303,7.6744186 Z M18.0105985,7.6744186 L18.3034047,7.82153285 L18.449948,10.1739544 L18.5964912,13.9963932 L18.5964912,17.6725617 L18.449948,22.255044 L18.425851,25.3421929 L18.0105985,25.4651163 L16.5460067,25.4651163 L16.1066571,25.3421929 L15.9357367,22.255044 L15.7894737,17.6970339 L15.7894737,14.0211467 L15.9357367,10.1739544 L16.0702315,7.80887484 L16.3753664,7.6744186 L18.0105985,7.6744186 Z M25.6140351,4.53488372 L25.6140351,6.97674419 L1.05263158,6.97674419 L1.05263158,4.53488372 L25.6140351,4.53488372 Z M13.0806755,0 L25.9649123,2.93331338 L25.4484139,3.8372093 L0.771925248,3.8372093 L0,3.1041615 L13.0806755,0 Z"
          id="path-1"
        ></path>
      </mask>
      <use fill="#FFFFFF" xlink:href="#path-1"></use>
      <g mask="url(#mask-2)" fill="#FFFFFF">
        <path
          d="M0,0 L26.6666667,0 L26.6666667,30 L0,30 L0,0 Z"
          id="swatch"
        ></path>
      </g>
    </g>
  </svg>
`;var st=Object.defineProperty,at=Object.getOwnPropertyDescriptor,Y=(n,e,t,i)=>{for(var o=i>1?void 0:i?at(e,t):e,r=n.length-1,s;r>=0;r--)(s=n[r])&&(o=(i?s(e,t,o):s(o))||o);return i&&o&&st(e,t,o),o};let M=class extends ce{constructor(){super(...arguments),this.identifier="",this.bookTitle="",this.analyticsCategories=L,this.analyticsActions=S}clickHandler(){const{category:n,action:e}={category:this.analyticsCategories.bookReaderHeader,action:this.analyticsActions.titleBar};this.dispatchEvent(new CustomEvent("bookTitleBar",{detail:{event:{category:n,action:e}}}))}render(){return c`
      <a
        class="embed-link"
        @click=${()=>{this.clickHandler()}}
        href="/details/${this.identifier}"
      >
        <span>${rt}</span>
        <span class="title">${this.bookTitle}</span>
      </a>
    `}static get styles(){return[B,d`
        :host {
          padding: 0 var(--ia-space-2--);
          height: calc(34 * var(--ia-unit, 1px));
          display: flex;
        }
        .embed-link {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          color: var(--primaryTextColor, var(--ia-color-text-inverse--));
          font-size: var(--ia-font-size-md--);
        }
        .embed-link .title {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          text-align: left;
          line-height: initial;
        }
        .embed-link svg {
          margin-right: var(--ia-space-1--);
          display: block;
        }
        .embed-link:hover {
          text-decoration: underline;
        }
      `]}};Y([a({type:String})],M.prototype,"identifier",2);Y([a({type:String})],M.prototype,"bookTitle",2);M=Y([R("ia-book-actions-title-bar")],M);var lt=Object.defineProperty,ct=Object.getOwnPropertyDescriptor,Q=(n,e,t,i)=>{for(var o=i>1?void 0:i?ct(e,t):e,r=n.length-1,s;r>=0;r--)(s=n[r])&&(o=(i?s(e,t,o):s(o))||o);return i&&o&&lt(e,t,o),o};let F=class extends x{constructor(){super(...arguments),this.texts="",this.textClass=""}render(){return c`
      <span class="variable-texts ${this.textClass}">${this.texts}</span>
    `}static get styles(){return[B,d`
        :host {
          display: inline-block;
        }
        .variable-texts {
          margin-right: var(--ia-space-2--);
          vertical-align: middle;
          font-size: var(--ia-font-size-lg--);
        }
        .hidden {
          display: none;
        }
        .visible {
          display: inline-block;
        }
      `]}};Q([a({type:String})],F.prototype,"texts",2);Q([a({type:String})],F.prototype,"textClass",2);F=Q([R("ia-book-actions-text-group")],F);const dt=c`
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="m0 0h100v100h-100z" fill="#000"/>
    <path d="m49.8315487 0h.1702245c6.7356878 0 13.1853038 1.31117332 19.3488483 3.93351997 6.1635444 2.62234664 11.4854233 6.15778963 15.9656369 10.60632903 4.4802135 4.4485394 8.0478347 9.7522946 10.7028636 15.9112655 2.655029 6.1589709 3.980878 12.6038012 3.9789971 19.3344909.0567419 6.6716279-1.1702933 13.0585776-3.6811042 19.1608491-2.510811 6.1022715-6.106803 11.5206067-10.7879759 16.2550055-9.7027949 9.7522946-21.4884754 14.6851412-35.3570414 14.79854h-.1702244c-6.7333236 0-13.1829397-1.3111733-19.3488483-3.93352-6.1659087-2.6223466-11.4877876-6.1577896-15.9656369-10.606329s-8.04547055-9.7522946-10.7028637-15.9112655c-2.65739314-6.1589709-3.9844243-12.6038012-3.98254337-19.3344909-.05674149-6.6716279 1.17029325-13.0585776 3.68110421-19.1608491 2.51081095-6.1022715 6.10680292-11.5206067 10.78797586-16.2550055 9.7027949-9.75229456 21.4884754-14.68514123 35.3570414-14.79854zm12.6566146 26.4757998c1.6745578-1.6828001 2.5118367-3.6747334 2.5118367-5.9757998 0-2.4126333-.8095238-4.4324583-2.4285714-6.059475s-3.6289796-2.440525-6.0297959-2.440525c-2.4008164 0-4.4107483.8135083-6.029796 2.440525-1.6745578 1.6270167-2.5118367 3.6468417-2.5118367 6.059475 0 2.1871753.8372789 4.1791086 2.5118367 5.9757998 1.6745579 1.6828001 3.6844898 2.5242002 6.029796 2.5242002 2.3453061 0 4.3274829-.8414001 5.9465306-2.5242002zm-12.1370589 52.7776981-1.2815282-.9486968c0-.4588935.398855-1.8938272 1.196565-4.3048011l12.7338588-39-23.0745876 3.6164609.2548896 3.873251c0-.1141289.4554971-.1997256 1.3664914-.2567901.9109942 0 1.623741.1723823 2.1382404.5171468.5121392.2306356.7965299.6039323.8531721 1.1198902 0 .8607225-.6549247 3.2134431-1.9647739 7.0581619l-8.1175252 24.1061729c-1.0242785 3.2716963-1.5080967 5.5388203-1.4514546 6.8013717.0566421 1.6643804.8826732 2.9839963 2.4780932 3.9588477 1.2532071.803658 2.8769482 1.205487 4.8712231 1.205487h.5982825c1.7653464-.0570645 3.8445846-.3875629 6.2377146-.9914952 2.3931299-.6039323 4.3590839-1.3933242 5.8978617-2.3681756 1.3098493-.803658 2.3919499-1.5359853 3.2463021-2.1969821.8543521-.6609968 1.3959925-1.1341564 1.6249211-1.4194788l.3433929-.3459533-2.8214861-3.3596708-2.9914125 2.0650205c-.79771.4588935-1.5104568.7454047-2.1382404.8595337z" class="fill-color" fill="#fff" fill-rule="nonzero"/>
</svg>
`;class ht extends x{static get styles(){return d`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return dt}}customElements.define("ia-icon-info",ht);var ut=Object.defineProperty,gt=Object.getOwnPropertyDescriptor,de=(n,e,t,i)=>{for(var o=i>1?void 0:i?gt(e,t):e,r=n.length-1,s;r>=0;r--)(s=n[r])&&(o=(i?s(e,t,o):s(o))||o);return i&&o&&ut(e,t,o),o};let Z=class extends x{constructor(){super(...arguments),this.iconClass="",this.helpURL="https://help.archive.org/help/borrowing-from-the-lending-library"}render(){return c`
      <a
        class="more-info-icon ${this.iconClass}"
        href=${this.helpURL}
        target="_blank"
        title=${l("Get more info on borrowing from The Lending Library")}
        data-event-click-tracking="BookReader|BrowsableMoreInfo"
      >
        <ia-icon-info></ia-icon-info>
      </a>
    `}static get styles(){return[B,d`
        ia-icon-info {
          display: inline-block;
          width: var(--ia-size-icon-sm--);
          height: var(--ia-size-icon-md--);
          vertical-align: middle;
          --iconFillColor: var(--ia-color-text-inverse--);
        }
        .more-info-icon img {
          width: var(--ia-size-icon-lg--);
          height: var(--ia-size-icon-lg--);
          vertical-align: middle;
          background: var(--ia-color-surface-raised--);
        }
        .hidden {
          display: none;
        }
        .visible {
          display: inline-block;
        }
      `]}};de([a({type:String})],Z.prototype,"iconClass",2);Z=de([R("ia-book-actions-info-icon"),ke()],Z);var wt=Object.defineProperty,pt=Object.getOwnPropertyDescriptor,X=(n,e,t,i)=>{for(var o=i>1?void 0:i?pt(e,t):e,r=n.length-1,s;r>=0;r--)(s=n[r])&&(o=(i?s(e,t,o):s(o))||o);return i&&o&&wt(e,t,o),o};let U=class extends x{constructor(){super(...arguments),this.secondsLeftOnLoan=0,this.displayTime=!1}get minutesLeftOnLoan(){const n=Math.ceil(Math.round(this.secondsLeftOnLoan)/60);return n<10?`0:0${n}`:n===60?"1:00":`0:${n}`}get remainingTime(){return`${this.minutesLeftOnLoan} minutes`}render(){const n=this.displayTime?"view":"hide";return c`
      <button
        id="timer-counter"
        class=${n}
        @click=${()=>{this.displayTime=!this.displayTime}}
        role="timer"
      >
        <span>${this.minutesLeftOnLoan} - </span>
        <span class="second">${Number(this.secondsLeftOnLoan)}</span>
        <span class="sr-only">${this.remainingTime} left</span>
      </button>
    `}static get styles(){return[B,d`
        :host {
          right: 0;
          margin-right: var(--ia-space-2--);
          position: absolute;
        }

        .sr-only {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          margin: 0;
          padding: 0;
          border: none;
          overflow: hidden;
        }

        button#timer-counter {
          cursor: pointer;
        }

        .hide {
          opacity: 0;
        }

        .show {
          opacity: 1;
        }
      `]}};X([a({type:Number})],U.prototype,"secondsLeftOnLoan",2);X([a({type:Boolean})],U.prototype,"displayTime",2);U=X([R("ia-book-actions-timer-countdown")],U);window.IALendingIntervals={tokenPoller:0,timerCountdown:0,browseExpireTimeout:0,clearTokenPoller:()=>{window.clearInterval(window.IALendingIntervals.tokenPoller),window.IALendingIntervals.tokenPoller=0},clearTimerCountdown:()=>{window.clearInterval(window.IALendingIntervals.timerCountdown),window.IALendingIntervals.timerCountdown=0},clearBrowseExpireTimeout:()=>{window.clearTimeout(window.IALendingIntervals.browseExpireTimeout),window.IALendingIntervals.browseExpireTimeout=0},clearAll:()=>{window?.IALendingIntervals?.clearTokenPoller(),window?.IALendingIntervals?.clearTimerCountdown(),window?.IALendingIntervals?.clearBrowseExpireTimeout()}};class ft{constructor(e,t,i={},o=""){this.printDisabilityLink="/details/printdisabled?tab=about",this.analyticsCategories=L,this.analyticsActions=S,this.userid=e,this.identifier=t,this.lendingStatus=i,this.bwbPurchaseUrl=o}firstBrowseConfig(){return{id:"browseBook",text:l("Borrow"),className:"primary",analyticsEvent:{category:this.analyticsCategories.preview,action:this.analyticsActions.browse}}}browseAgainConfig(){return{id:"browseBookAgain",text:l("Borrow"),className:"primary",analyticsEvent:{category:this.analyticsCategories.browse,action:this.analyticsActions.browseAgain}}}returnBookConfig(){const e=this.lendingStatus.user_has_browsed?this.analyticsCategories.browse:this.analyticsCategories.borrow;return{id:"returnNow",text:l("Return now"),className:"danger",analyticsEvent:{category:e,action:this.analyticsActions.doneBorrowing},borrowType:this.lendingStatus.user_has_browsed?"browse":"borrow"}}borrowBookConfig(e=!1){return!this.lendingStatus.available_to_borrow&&!this.lendingStatus.user_is_printdisabled||this.lendingStatus.user_has_borrowed?null:{id:"borrowBook",text:l("Borrow for 14 days"),className:"primary",disabled:e,analyticsEvent:{category:this.lendingStatus.user_has_browsed?this.analyticsCategories.browse:this.analyticsCategories.preview,action:this.analyticsActions.borrow}}}loginAndBorrowBookConfig(){return{id:"loginAndBorrow",text:l("Log In and Borrow"),className:"primary",analyticsEvent:{category:this.analyticsCategories.preview,action:this.analyticsActions.login}}}leaveWaitlistConfig(){return{id:"leaveWaitlist",text:l("Leave Waitlist"),className:"dark",analyticsEvent:{category:this.analyticsCategories.preview,action:this.analyticsActions.waitlistLeave}}}loginAndWaitlistConfig(){return{id:"loginAndWaitlist",text:l("Log In and Join Waitlist"),className:"warning",analyticsEvent:{category:this.analyticsCategories.preview,action:this.analyticsActions.login}}}waitlistConfig(){const e=!!this.userid,t=this.lendingStatus||{};return!t.available_to_waitlist||t.available_to_borrow?null:e?{id:"joinWaitlist",text:l("Join Waitlist"),className:"warning",analyticsEvent:{category:this.analyticsCategories.preview,action:this.analyticsActions.waitlistJoin}}:this.loginAndWaitlistConfig()}purchaseConfig(){return this.bwbPurchaseUrl?{id:"purchaseBook",text:l("Purchase at "),subText:"Better World Books",title:l("Purchase"),url:this.bwbPurchaseUrl,target:"_blank",className:"purchase dark",analyticsEvent:{category:this.analyticsCategories.bookReaderHeader,action:this.analyticsActions.purchase}}:null}printDisabilityConfig(){return this.lendingStatus.user_is_printdisabled?null:{id:"printDisability",text:l("Print Disability Access"),title:l("Print Disability Access"),url:this.printDisabilityLink,target:"_self",className:"print-disability",analyticsEvent:{category:this.analyticsCategories.bookReaderHeader,action:this.analyticsActions.printDisability}}}adminAccessConfig(){return this.lendingStatus.user_has_borrowed||!this.lendingStatus.isAdmin?null:{id:"adminAccess",text:l("Admin Access"),title:l("You have administrative privileges to read this book"),className:"danger",analyticsEvent:{category:this.analyticsCategories.adminAccess,action:this.analyticsActions.borrow}}}adminOrPrintDisabledExitConfig(){return{id:"exitAdminAccess",text:y.getQueryParam("admin")==="1"?l("← Exit admin access mode"):l("← Exit print-disabled access mode"),url:y.getBackHref(),target:"_self",className:"exit-admin",analyticsEvent:{category:this.analyticsCategories.adminAccess,action:this.analyticsActions.doneBorrowing}}}unavailableBookConfig(){return{id:"borrowUnavailable",text:l("Borrow Unavailable"),className:"primary unavailable",disabled:!0,analyticsEvent:{category:this.analyticsCategories.preview,action:this.analyticsActions.unavailable}}}isEmbed(e){return{primaryTitle:`<img src=/images/glogo-jw.png> <a href=/details/${this.identifier}>${e}</a>`,primaryActions:[],primaryColor:""}}}const m={get available_1hr(){return l("Renews automatically with continued use.")},get available_14d(){return l("This book can be borrowed for 14 days.")},get available_pd(){return l("Book available to patrons with print disabilities.")},get available_waitlist(){return l("A waitlist is available.")},get admin_access(){return l("You have administrative privileges to read this book.")},get claim_waitlist(){return l("You are at the top of the waitlist for this book.")},get being_borrowed(){return l("Another patron is using this book. Please check back later.")},get eligible_pd(){return l("You are eligible for print-disabled access.")},get on_waitlist(){return l("You are on the waitlist for this book.")},get session_expired(){return l("Renews automatically with continued use.")},get unavailable(){return l("This book is not available at this time.")}};function ne(n,e){return n!==void 0&&e!==void 0&&n>=e}class bt{constructor(e,t,i,o){this.userid=e,this.identifier=t,this.lendingStatus=i,this.bwbPurchaseUrl=o,this.actionsConfig=new ft(this.userid,this.identifier,this.lendingStatus,this.bwbPurchaseUrl)}onlyAdminAction(){return{primaryTitle:m.admin_access,primaryActions:[],primaryColor:"primary",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}adminOrPrintDisabledReadingAction(){return{primaryTitle:"",primaryActions:[],secondaryActions:[this.actionsConfig.adminOrPrintDisabledExitConfig()],borrowType:"adminBorrowed"}}patronIsReadingAction(){const e=this.lendingStatus||{},t=ne(e.loanCount,e.maxLoans);let i="";const o=e.user_has_browsed&&!e.browsingExpired;return o?i=m.available_1hr:i=l(we`Your loan of this book has ${e.daysLeftOnLoan} days left.`),{primaryTitle:i,primaryActions:[this.actionsConfig.returnBookConfig(),this.actionsConfig.borrowBookConfig(t),this.actionsConfig.waitlistConfig(),this.actionsConfig.printDisabilityConfig()],primaryColor:"danger",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()],borrowType:o?"browsed":"borrowed"}}claimWaitlistAction(){const e=this.lendingStatus||{},t=this.actionsConfig.leaveWaitlistConfig(),i=this.actionsConfig.borrowBookConfig(),o=e.available_to_browse?this.actionsConfig.firstBrowseConfig():null,r=[i];return o&&r.push(o),r.push(t),{primaryTitle:m.claim_waitlist,primaryActions:r,primaryColor:"primary",footer:"printDisabilityLine()",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}borrowPrintDisabledAction(){return{primaryTitle:m.eligible_pd,primaryActions:[this.actionsConfig.borrowBookConfig()],primaryColor:"primary",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}onlyPrintDisabledAction(){const e=this.lendingStatus.isAdmin?null:this.actionsConfig.unavailableBookConfig();return{primaryTitle:m.available_pd,primaryActions:[e],primaryColor:"primary",secondaryActions:[]}}onWaitlistAction(){return{primaryTitle:m.on_waitlist,primaryActions:[this.actionsConfig.leaveWaitlistConfig(),this.actionsConfig.firstBrowseConfig()],primaryColor:"primary",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}restrictedAction(){const e=this.lendingStatus||{};return{primaryTitle:e.max_browsable_copies&&!e.available_lendable_copies?m.being_borrowed:m.unavailable,primaryActions:[this.actionsConfig.unavailableBookConfig()],primaryColor:"primary",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}loggedOutOptions(){const e=this.lendingStatus||{},t=!e.available_to_waitlist&&!e.available_to_borrow,i=this.actionsConfig.waitlistConfig();let o=null;e.available_to_borrow||e.available_to_browse?o=this.actionsConfig.loginAndBorrowBookConfig():t&&(o=this.actionsConfig.unavailableBookConfig());const r=this.actionsConfig.printDisabilityConfig(),s=[o,i,r].filter(w=>w!==null);return{primaryTitle:e.available_to_browse?m.available_1hr:e.available_to_borrow?m.available_14d:m.unavailable,primaryActions:s,primaryColor:"primary",footer:"printDisabilityLine()",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}borrow1HrAction(){const e=this.lendingStatus||{},t=!e.available_to_browse&&e.browsingExpired,i=e.available_to_browse||t,o=i&&e.available_to_borrow,r=i&&!e.available_to_borrow&&e.available_to_waitlist,s=i&&!e.available_to_borrow&&!e.available_to_waitlist,g=e.available_browsable_copies,w=e.max_browsable_copies,v=g!==void 0&&w!==void 0&&g<1&&g<w,he=t?m.session_expired:!i&&v?m.being_borrowed:!i&&e.available_to_waitlist?m.available_waitlist:m.available_1hr,z=t?this.actionsConfig.browseAgainConfig():this.actionsConfig.firstBrowseConfig(),ue=this.actionsConfig.borrowBookConfig(),ge=this.actionsConfig.waitlistConfig(),W=this.actionsConfig.printDisabilityConfig();return{primaryTitle:he,primaryActions:s?[z,W]:o?[z,ue,W]:r?[z,ge,W]:[],primaryColor:"primary",footer:"printDisabilityLine()",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}borrowAction(){const e=this.lendingStatus||{};if(!!!this.userid)return this.loggedOutOptions();if(e.available_to_browse||e.browsingExpired)return this.borrow1HrAction();let i=null;const o=this.actionsConfig.waitlistConfig(),r=this.actionsConfig.printDisabilityConfig(),s=ne(e.loanCount,e.maxLoans);!e.available_to_borrow&&!o?i=this.actionsConfig.unavailableBookConfig():e.available_to_borrow&&(i=this.actionsConfig.borrowBookConfig(s));const w=[i,o,r].filter(v=>v!==null);return{primaryTitle:o?m.being_borrowed:"",primaryActions:w,primaryColor:"primary",secondaryActions:[this.actionsConfig.adminAccessConfig(),this.actionsConfig.purchaseConfig()]}}getBrowseCountdownTitle(){const e=Number(this.lendingStatus.secondsLeftOnLoan),t=new Date(+new Date+e*1e3);let i=t.getHours()%12;const o=(""+t.getMinutes()).replace(/^(\d{1})$/,"0$1"),r=t.getHours()>11?" PM":" AM";return i===0&&(i=12),"Borrow ends at "+i+":"+o+r}getCurrentLendingActions(){let e;const t=this.lendingStatus||{},i=y.getQueryParam("admin")=="1"&&t.isAdmin,o=y.getQueryParam("access")=="1"&&t.user_is_printdisabled,r=t.user_has_borrowed||t.user_has_browsed&&!t.browsingExpired,s=!t.user_has_borrowed&&!t.user_has_browsed,g=!t.available_to_borrow&&!t.available_to_browse,w=t.is_printdisabled&&t.user_is_printdisabled,v=(t.available_to_browse||t.available_to_borrow)&&s&&!t.user_on_waitlist;return i||o?e=this.adminOrPrintDisabledReadingAction():t.isAdmin&&s&&g?e=this.onlyAdminAction():r?e=this.patronIsReadingAction():t.user_can_claim_waitlist?e=this.claimWaitlistAction():w?e=this.borrowPrintDisabledAction():v||t.browsingExpired?e=this.borrowAction():t.isPrintDisabledOnly?e=this.onlyPrintDisabledAction():t.user_on_waitlist?e=this.onWaitlistAction():e=this.restrictedAction(),e}}const N=_("poller");class mt{constructor(e){this.consecutiveFailures=0,this.loanAnalytics=new le;const{identifier:t,borrowType:i,successCallback:o,errorCallback:r,pollerDelay:s,skipInitialCall:g=!1,fetchHandler:w}=e;this.identifier=t,this.borrowType=i,this.successCallback=o,this.errorCallback=r,this.pollerDelay=s,this.skipInitialCall=g===!0,this.fetchHandler=w,this.bookAccessed()}disconnectedCallback(){window?.IALendingIntervals?.clearTokenPoller()}async bookAccessed(){this.borrowType?(this.skipInitialCall?N.debug("skipping initial create_token — already minted by the renewal response",{identifier:this.identifier}):this.handleLoanTokenPoller(!0),this.borrowType!=="adminBorrowed"&&(window.IALendingIntervals.tokenPoller=setInterval(()=>{this.handleLoanTokenPoller()},this.pollerDelay*1e3))):(I(`${A.bookAccessed} - not borrowed`,{identifier:this.identifier,action:"create_token"}),this.disconnectedCallback())}async handleLoanTokenPoller(e=!1){const t="create_token";N.debug("create_token requested",{identifier:this.identifier,isInitial:e}),k({identifier:this.identifier,action:t,fetchHandler:this.fetchHandler,error:i=>this.handleTokenError(i,e),success:()=>{N.debug("create_token succeeded",{identifier:this.identifier,isInitial:e}),this.consecutiveFailures=0,e&&this.successCallback()}})}handleTokenError(e,t){const i="create_token";this.consecutiveFailures+=1;const{consecutiveFailures:o}=this;N.warn("create_token failed",{identifier:this.identifier,isInitial:t,consecutiveFailures:o,error:e?.error}),this.errorCallback({detail:{action:i,data:e,isInitial:t,consecutiveFailures:o}}),I(`${A.handleLoanTokenPoller} - create_token failed`,{identifier:this.identifier,action:i,extra:{borrowType:this.borrowType,isInitial:t,consecutiveFailures:o,error:e?.error,status:e?.status,nonJsonResponse:e?.nonJsonResponse===!0,response:JSON.stringify(e)}}),this.loanAnalytics?.sendEvent("LendingServiceLoanError",i,this.identifier)}}const yt=_("renew");class vt{constructor(e,t,i,o){this.loanRenewMessage="This book has been renewed for #time #unitsOfTime.",this.loanReturnWarning="Go to any other page to keep your loan active.",this.result={texts:null,renewNow:!1,renewType:""},this.hasPageChanged=e,this.identifier=t,this.localCache=i,this.loanRenewTimeConfig=o}handleLoanRenew(){try{return this.hasPageChanged?this.pageChanged():this.autoChecker()}catch(e){yt.error("handleLoanRenew threw",{identifier:this.identifier,hasPageChanged:this.hasPageChanged,error:e})}return T}async pageChanged(){const{loanRenewAtLast:e}=this.loanRenewTimeConfig,t=new Date,i=await this.localCache.get(`${this.identifier}-loanTime`),o=this.changeTime(i,e,"sub");return o!==null&&t>=o&&(this.result={texts:this.loanRenewMessage,renewNow:!0,renewType:"auto"}),this.setPageChangedTime(),this.result}async autoChecker(){const{pageChangedInLast:e}=this.loanRenewTimeConfig,t=await this.localCache.get(`${this.identifier}-pageChangedTime`),i=this.changeTime(new Date,e,"sub");return t===void 0||t<=i?this.result={texts:this.loanReturnWarning,renewNow:!1,renewType:""}:t>=i&&(this.result={texts:"",renewNow:!0,renewType:"auto"}),this.result}async setPageChangedTime(){await this.localCache.set({key:`${this.identifier}-pageChangedTime`,value:new Date,ttl:Number(this.loanRenewTimeConfig.loanTotalTime)})}getMessageTexts(e,t){let i="minute",o=e,r=t;return r=Math.ceil(r/60),r>59&&(r=1,i="hour"),o=o?.replace(/#time/,String(r)),o?.replace(/#unitsOfTime/,r!==1?`${i}s`:i)}changeTime(e,t,i){return e===void 0?null:i==="sub"?new Date(e.getTime()-t*1e3):new Date(e.getTime()+t*1e3)}}const At=c`<svg
  height="20"
  width="20"
  viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg"
>
  <g fill="none" fill-rule="evenodd">
    <path d="m0 0h100v100h-100z" fill="#fff" />
    <path
      d="m49.8315487 0h.1702245c6.7356878 0 13.1853038 1.31117332 19.3488483 3.93351997 6.1635444 2.62234664 11.4854233 6.15778963 15.9656369 10.60632903 4.4802135 4.4485394 8.0478347 9.7522946 10.7028636 15.9112655 2.655029 6.1589709 3.980878 12.6038012 3.9789971 19.3344909.0567419 6.6716279-1.1702933 13.0585776-3.6811042 19.1608491-2.510811 6.1022715-6.106803 11.5206067-10.7879759 16.2550055-9.7027949 9.7522946-21.4884754 14.6851412-35.3570414 14.79854h-.1702244c-6.7333236 0-13.1829397-1.3111733-19.3488483-3.93352-6.1659087-2.6223466-11.4877876-6.1577896-15.9656369-10.606329s-8.04547055-9.7522946-10.7028637-15.9112655c-2.65739314-6.1589709-3.9844243-12.6038012-3.98254337-19.3344909-.05674149-6.6716279 1.17029325-13.0585776 3.68110421-19.1608491 2.51081095-6.1022715 6.10680292-11.5206067 10.78797586-16.2550055 9.7027949-9.75229456 21.4884754-14.68514123 35.3570414-14.79854zm12.6566146 26.4757998c1.6745578-1.6828001 2.5118367-3.6747334 2.5118367-5.9757998 0-2.4126333-.8095238-4.4324583-2.4285714-6.059475s-3.6289796-2.440525-6.0297959-2.440525c-2.4008164 0-4.4107483.8135083-6.029796 2.440525-1.6745578 1.6270167-2.5118367 3.6468417-2.5118367 6.059475 0 2.1871753.8372789 4.1791086 2.5118367 5.9757998 1.6745579 1.6828001 3.6844898 2.5242002 6.029796 2.5242002 2.3453061 0 4.3274829-.8414001 5.9465306-2.5242002zm-12.1370589 52.7776981-1.2815282-.9486968c0-.4588935.398855-1.8938272 1.196565-4.3048011l12.7338588-39-23.0745876 3.6164609.2548896 3.873251c0-.1141289.4554971-.1997256 1.3664914-.2567901.9109942 0 1.623741.1723823 2.1382404.5171468.5121392.2306356.7965299.6039323.8531721 1.1198902 0 .8607225-.6549247 3.2134431-1.9647739 7.0581619l-8.1175252 24.1061729c-1.0242785 3.2716963-1.5080967 5.5388203-1.4514546 6.8013717.0566421 1.6643804.8826732 2.9839963 2.4780932 3.9588477 1.2532071.803658 2.8769482 1.205487 4.8712231 1.205487h.5982825c1.7653464-.0570645 3.8445846-.3875629 6.2377146-.9914952 2.3931299-.6039323 4.3590839-1.3933242 5.8978617-2.3681756 1.3098493-.803658 2.3919499-1.5359853 3.2463021-2.1969821.8543521-.6609968 1.3959925-1.1341564 1.6249211-1.4194788l.3433929-.3459533-2.8214861-3.3596708-2.9914125 2.0650205c-.79771.4588935-1.5104568.7454047-2.1382404.8595337z"
      fill="#000"
      fill-rule="nonzero"
    />
  </g>
</svg> `;var Ct=Object.defineProperty,kt=Object.getOwnPropertyDescriptor,p=(n,e,t,i)=>{for(var o=i>1?void 0:i?kt(e,t):e,r=n.length-1,s;r>=0;r--)(s=n[r])&&(o=(i?s(e,t,o):s(o))||o);return i&&o&&Ct(e,t,o),o};const h=_("bar");let oe;function D(){return oe??=(async()=>{document.readyState!=="complete"&&await new Promise(n=>{window.addEventListener("load",()=>n(),{once:!0})}),!customElements.get("modal-manager")&&await pe(()=>import("./modal-manager-nwWUtz-w.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url)})().catch(n=>{h.error("could not register modal-manager",n)}),oe}const Lt=2,Tt={browseExpired:"IABookReader:BrowsingHasExpired"},$={iaButton:"min-height:calc(35 * var(--ia-unit, 1px));cursor:pointer;color:white;border-radius:4px;border:1px solid #c5d1df;padding:4px 8px;width:auto;user-select:none;",renew:"background:#194880;width:110px;",return:"background:#d9534f;width:120px;",loaderIcon:"display:inline-block;width:20px;height:20px;margin-top:2px;color:white;--activityIndicatorLoadingRingColor:#fff;--activityIndicatorLoadingDotColor:#fff;",refresh:"background:none;font-size:inherit;border:0;padding:0;color:#0000ee;cursor:pointer;text-decoration:underline"};function re(n){return Math.round((Number(n)-Date.now())/1e3)}let u=class extends x{constructor(){super(...arguments),this.userid="",this.identifier="",this.bookTitle="",this.returnUrl="",this.lendingStatus={},this.width=0,this.bwbPurchaseUrl="",this.lendingBarPostInit=()=>{},this.reloadPageImages=()=>{},this.barType="action",this.disableActionGroup=!1,this.tokenDelay=120,this.timerExecutionSeconds=30,this.loaderIcon="https://archive.org/upload/images/tree/loading.gif",this.loanRenewTimeConfig={loanTotalTime:3600,loanRenewAtLast:660,pageChangedInLast:900},this.loanRenewResult={texts:"",renewNow:!1,secondsLeft:0,renewType:""},this.postInitComplete=!1,this.primaryActions=[],this.primaryTitle="",this.primaryColor="primary",this.secondaryActions=[],this.borrowType=null,this.renewNowScheduled=!1,this.loanRenewInProgress=!1,this.recoveringFromLoanExpiry=!1,this.tokenAccessLost=!1,this.skipNextInitialTokenCall=!1,this.warningModalOpen=!1,this.warningModalDismissed=!1}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.bindLoanRenewEvents(),D()}disconnectedCallback(){super.disconnectedCallback(),this.unbindLoanRenewEvents(),clearTimeout(this.pollerStartTimeout),clearTimeout(this.renewNowTimeout),this.renewNowScheduled&&(this.renewNowScheduled=!1,this.loanRenewInProgress=!1,this.recoveringFromLoanExpiry=!1),window?.IALendingIntervals?.clearAll(),this.tokenPoller?.disconnectedCallback(),this.sentryCaptureMsg(A.disconnectedCallback),this.disconnectResizeObserver()}sentryCaptureMsg(n,e,t){I(n,{identifier:this.identifier,action:e,extra:t})}firstUpdated(){this.bindLoanRenewEvents(),this.localCache=new Te({namespace:"loanRenew"}),this.sharedObserver||(this.sharedObserver=new fe,this.setupResizeObserver())}updated(n){(n.has("lendingStatus")||n.has("bwbPurchaseUrl"))&&(h.debug("lendingStatus changed",{identifier:this.identifier,lendingStatus:this.lendingStatus}),this.setupLendingToolbarActions()),n.has("sharedObserver")&&(this.disconnectResizeObserver(),this.setupResizeObserver()),n.has("loanRenewResult")&&this.loanRenewResult.renewNow&&(this.loanRenewInProgress=!0,window.IALendingIntervals.clearAll())}handleResize(n){const{target:e}=n;if(e!==this)return;const{contentRect:t}=n;this.width=Math.round(t.width)}disconnectResizeObserver(){this.sharedObserver?.removeObserver({handler:this,target:this})}setupResizeObserver(){this.shadowRoot&&this.sharedObserver?.addObserver({handler:this,target:this})}applyLendingActions(){this.lendingOptions=new bt(this.userid,this.identifier,this.lendingStatus,this.bwbPurchaseUrl);const n=this.lendingOptions.getCurrentLendingActions();if(!n)return!1;const e=t=>t!=null;return this.primaryTitle=n.primaryTitle,this.primaryActions=n.primaryActions?.filter(e),this.primaryColor=n.primaryColor,this.secondaryActions=n.secondaryActions?.filter(e),this.borrowType=n.borrowType?n.borrowType:null,!0}async setupLendingToolbarActions(){const n="browsingExpired"in this.lendingStatus&&this.lendingStatus?.browsingExpired;if(n){this.primaryActions?.length?h.debug("browsing expired — leaving action bar untouched"):(h.debug("browsing expired on first render — populating action bar"),this.applyLendingActions()),this.tokenPoller||this.sentryCaptureMsg(A.bookWasExpired),window?.IALendingIntervals?.clearAll(),this.dispatchEvent(new Event(Tt.browseExpired,{bubbles:!0,cancelable:!1,composed:!0}));return}if(this.applyLendingActions()){if(this.requestUpdate(),this.borrowType==="browsed"&&!this.loanRenewInProgress&&(await this.startTimerCountdown(),await this.startBrowseTimer()),!this.borrowType||this.barType==="title"){this.lendingBarPostInit();return}clearTimeout(this.pollerStartTimeout),this.pollerStartTimeout=setTimeout(()=>{if(!n&&!this.loanRenewInProgress&&!this.tokenAccessLost&&!window.IALendingIntervals.tokenPoller){const e=this.skipNextInitialTokenCall;this.skipNextInitialTokenCall=!1,this.recoveringFromLoanExpiry=!1,this.startLoanTokenPoller(e)}},100)}}isBookReaderInitAction(n){return n?.detail?.props?.init?.initComplete===!1}bindLoanRenewEvents(){this.unbindLoanRenewEvents(),this.userActionHandler=n=>{if(this.isBookReaderInitAction(n)){h.debug("BookReader:userAction ignored — fired by BookReader init");return}const e=this.lendingStatus.browsingExpired;h.debug("BookReader:userAction received",{borrowType:this.borrowType,browsingExpired:e}),e&&this.autoRenewExpiredLoan(),this.borrowType==="browsed"&&!e&&this.autoLoanRenewChecker(!0)},window.addEventListener("BookReader:userAction",this.userActionHandler),this.visibilityChangeHandler=async()=>{if(document.hidden){h.debug("visibilitychange: tab backgrounded");return}h.debug("visibilitychange: tab foregrounded",this.borrowType);try{if(this.lendingStatus.browsingExpired===!0){this.autoRenewExpiredLoan();return}if(this.borrowType!=="browsed")return;if(this.lendingStatus.browsingExpired===!1){const n=await this.localCache.get(`${this.identifier}-loanTime`),e=re(n);e>=this.timerExecutionSeconds?this.loanStatusCheckInterval(Number(e)):(window?.IALendingIntervals?.clearAll(),this.autoRenewExpiredLoan())}}catch(n){h.error("visibilitychange handler failed",{identifier:this.identifier,error:n}),this.sentryCaptureMsg("visibilitychange handler failed",void 0,{error:String(n)})}},document.addEventListener("visibilitychange",this.visibilityChangeHandler)}unbindLoanRenewEvents(){this.userActionHandler&&(window.removeEventListener("BookReader:userAction",this.userActionHandler),this.userActionHandler=void 0),this.visibilityChangeHandler&&(document.removeEventListener("visibilitychange",this.visibilityChangeHandler),this.visibilityChangeHandler=void 0)}async autoLoanRenewChecker(n=!1){this.loanRenewInProgress||(this.loanRenewHelper=new vt(n,this.identifier,this.localCache,this.loanRenewTimeConfig),await this.loanRenewHelper.handleLoanRenew(),this.loanRenewResult=this.loanRenewHelper.result)}autoRenewExpiredLoan(){if(this.loanRenewInProgress){h.debug("autoRenewExpiredLoan: skipped, renewal already in progress",{identifier:this.identifier});return}h.debug("autoRenewExpiredLoan: starting silent renewal",{identifier:this.identifier}),this.loanRenewInProgress=!0,this.recoveringFromLoanExpiry=!0,this.modal?.closeModal(),this.lendingStatus={...this.lendingStatus,browsingExpired:!1},clearTimeout(this.renewNowTimeout),this.renewNowScheduled=!0,this.renewNowTimeout=setTimeout(()=>{this.renewNowScheduled=!1,this.loanRenewResult={texts:"",renewNow:!0,renewType:"auto"}},0)}get modal(){const n=document.body.querySelector("modal-manager");return n?.setAttribute("id","action-bar-modal"),n}async showWarningModal(){if(this.warningModalOpen)return;this.warningModalOpen=!0,h.debug("showWarningModal"),await D();const{texts:n,secondsLeft:e}=this.loanRenewResult;let t=e;t===void 0||t<=0?t=this.lendingStatus.secondsLeftOnLoan:t=t>60?t:60,this.modal.customModalContent=void 0,this.modal?.closeModal(),this.loanRenewResult={texts:"",renewNow:!1};const i=new G({headline:c`${l("Are you still there?")}`,headerColor:"#194880",showCloseButton:!1,closeOnBackdropClick:!1,message:c`<span>
        ${this.loanRenewHelper?.getMessageTexts(n,Number(t))}
        <a
          href="https://help.archive.org/help/borrowing-from-the-lending-library"
          target="_blank"
          title=${l("Get more info on borrowing from The Lending Library")}
          data-event-click-tracking="BookReader|BrowsableMoreInfo"
          style="display:inline-block;vertical-align:middle;line-height:0;margin-left:4px;"
        >
          ${At}
        </a>
      </span>`}),o=c`
      <div
        id="book-action-bar-custom-buttons"
        style="display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;margin-top:10px;"
      >
        <button
          style="${$.iaButton} ${$.renew}"
          @click=${()=>this.dismissWarningModal()}
        >
          ${l("Okay")}
        </button>
      </div>
    `;this.modal.setAttribute("aria-live","assertive"),await this.modal?.showModal({config:i,customModalContent:o})}dismissWarningModal(){this.modal?.closeModal(),this.warningModalOpen=!1,this.warningModalDismissed=!0}async browseHasExpired(){h.debug("browseHasExpired",{identifier:this.identifier,loanRenewInProgress:this.loanRenewInProgress}),window?.IALendingIntervals?.clearAll();const n={...this.lendingStatus,browsingExpired:!0,secondsLeftOnLoan:0};this.lendingStatus=n,await this.localCache.delete(`${this.identifier}-loanTime`),await this.localCache.delete(`${this.identifier}-pageChangedTime`),h.debug("browseHasExpired: cleared loanTime/pageChangedTime cache",{identifier:this.identifier}),this.loanRenewResult.renewNow=!1,this.loanRenewResult.texts=l("This book has been returned due to inactivity."),this.modal?.closeModal(),this.warningModalOpen=!1,this.sentryCaptureMsg(A.browseHasExpired)}async showLoanUnavailableModal(n){await D();const e=new G({showCloseButton:!1,closeOnBackdropClick:!1,headerColor:"#d9534f",message:c`${n||l("Due to inactivity, this book was returned, and someone else has now borrowed it. Please try again later.")}`}),t=c`<br />
      <div style="text-align: center">
        <button
          style="${$.iaButton} ${$.return}"
          @click=${()=>y.goToUrl(this.returnUrl,!0)}
        >
          ${l("Okay")}
        </button>
      </div>`;await this.modal?.showModal({config:e,customModalContent:t})}async startBrowseTimer(){window?.IALendingIntervals?.clearBrowseExpireTimeout();const{browsingExpired:n,user_has_browsed:e,secondsLeftOnLoan:t}=this.lendingStatus;!e||n||(window.IALendingIntervals.browseExpireTimeout=setTimeout(()=>{this.browseHasExpired()},Number(t)*1e3))}render(){return this.barType==="title"?c`<section class="lending-wrapper">
        ${this.bookTitleBar}
      </section>`:c`<section class="lending-wrapper">
      ${this.bookActionBar}
    </section>`}get bookTitleBar(){return c`<ia-book-actions-title-bar
      .identifier=${this.identifier}
      .bookTitle=${this.bookTitle}
    ></ia-book-actions-title-bar>`}get timerCountdownEl(){return this.shadowRoot?.querySelector("ia-book-actions-timer-countdown")}get bookActionBar(){return c`
      <ia-book-actions-collapsible-action-group
        .userid=${this.userid}
        .identifier=${this.identifier}
        .primaryColor=${this.primaryColor}
        .primaryActions=${this.primaryActions}
        .secondaryActions=${this.secondaryActions}
        .width=${this.width}
        .borrowType=${this.borrowType}
        .returnUrl=${this.returnUrl}
        .localCache=${this.localCache}
        .fetchHandler=${this.fetchHandler}
        .loanTotalTime=${this.loanRenewTimeConfig.loanTotalTime}
        .loanRenewType=${this.loanRenewResult.renewType}
        .loaderIcon=${this.loaderIcon}
        ?hasAdminAccess=${this.hasAdminAccess}
        ?disabled=${this.disableActionGroup}
        ?autoRenew=${this.loanRenewResult.renewNow}
        ?autoReturn=${this.lendingStatus.browsingExpired}
        @loanAutoRenewed=${this.handleLoanAutoRenewed}
        @lendingActionError=${this.handleLendingActionError}
        @toggleActionGroup=${this.handleToggleActionGroup}
      >
      </ia-book-actions-collapsible-action-group>
      ${this.textGroupTemplate} ${this.infoIconTemplate}
      <ia-book-actions-timer-countdown
        .secondsLeftOnLoan=${Math.round(Number(this.lendingStatus.secondsLeftOnLoan))}
      ></ia-book-actions-timer-countdown>
    `}async handleLoanAutoRenewed({detail:n}){const e=n?.data?.loan;if(!e?.renewal){this.loanRenewInProgress=!1,this.recoveringFromLoanExpiry=!1,this.warningModalOpen=!1,h.warn("handleLoanAutoRenewed: not a confirmed renewal",{identifier:this.identifier,activeLoan:e});return}if(this.loanRenewResult.renewNow){const t=await this.localCache.get(`${this.identifier}-loanTime`),i=re(t),o=Number.isFinite(i)&&i>0?i:this.loanRenewTimeConfig.loanTotalTime;h.debug("handleLoanAutoRenewed",{secondsLeft:o,rawSecondsLeft:i,ajaxResponse:n?.data}),this.skipNextInitialTokenCall=!0,this.tokenAccessLost=!1,this.reloadPageImages(),this.recoveringFromLoanExpiry&&(this.lendingBarPostInit(),this.postInitComplete=!0);const r={...this.lendingStatus,user_has_browsed:!0,browsingExpired:!1,secondsLeftOnLoan:o};this.lendingStatus=r,this.modal?.closeModal(),this.modal&&(this.modal.removeAttribute("id"),this.modal.customModalContent=void 0),this.sentryCaptureMsg(A.bookHasRenewed,"renew_loan"),this.warningModalDismissed=!1}this.warningModalOpen=!1,this.loanRenewInProgress=!1}async startTimerCountdown(){window?.IALendingIntervals?.clearTimerCountdown(),this.timeWhenTimerStart=new Date,window.IALendingIntervals.timerCountdown=setInterval(async()=>{await this.loanStatusCheckInterval(Number(this.lendingStatus.secondsLeftOnLoan))},this.timerExecutionSeconds*1e3)}async loanStatusCheckInterval(n){let e=n;e-=this.timerExecutionSeconds,e=Math.round(e);const t=this.reSyncTimerIfGoneOff(e);t.hasSynced&&(e=t.whatShouldLeft,h.debug("timer: timer re-synced",{secondsLeft:e})),h.debug("timer",{whatShouldLeft:t.whatShouldLeft,whatIsleft:e}),this.timeWhenTimerStart=new Date,this.lendingStatus={...this.lendingStatus,secondsLeftOnLoan:e},e<=this.loanRenewTimeConfig.loanRenewAtLast&&await this.loanRenewAttempt(e),e<=this.timerExecutionSeconds&&(window?.IALendingIntervals?.clearAll(),this.tokenPoller?.disconnectedCallback(),this.sentryCaptureMsg(A.clearOneHourTimer))}reSyncTimerIfGoneOff(n){const e=new Date;if(!this.timeWhenTimerStart)return this.timeWhenTimerStart=e,{hasSynced:!1,whatShouldLeft:Math.round(n)};const t=e.getTime()/1e3-this.timeWhenTimerStart.getTime()/1e3,i=Number(this.lendingStatus.secondsLeftOnLoan)-t,o=Math.round(n),r=Math.round(i);if((this.timerCountdownEl.secondsLeftOnLoan||0)!==r||o!==r){const g={...this.lendingStatus,secondsLeftOnLoan:r};this.lendingStatus=g}return o!==r?(h.debug(`reSyncTimerIfGoneOff ${o} - ${r}: re-syncing timer`),{hasSynced:!0,whatShouldLeft:r}):{hasSynced:!1,whatShouldLeft:r}}async loanRenewAttempt(n){let e=n;if(e<50){h.debug("loanRenewAttempt: < 50s left, expiring loan"),await this.browseHasExpired();return}await this.autoLoanRenewChecker(!1),this.loanRenewResult.renewNow===!1&&!this.warningModalDismissed&&(e-=60,this.loanRenewResult.secondsLeft=e,this.showWarningModal())}startLoanTokenPoller(n=!1){const e=()=>{this.postInitComplete||this.lendingBarPostInit(),this.postInitComplete=!0},t=i=>{this.handleLendingActionError(i)};this.tokenPoller?.disconnectedCallback(),this.tokenPoller=new mt({identifier:this.identifier,borrowType:this.borrowType,successCallback:e,errorCallback:t,pollerDelay:this.tokenDelay,skipInitialCall:n,fetchHandler:this.fetchHandler})}handleToggleActionGroup(){this.disableActionGroup=!this.disableActionGroup}handleLendingActionError(n){this.disableActionGroup=!1;const e=n?.detail?.action,t=n?.detail?.data?.error,i=typeof t=="string"?t:void 0,o=n?.detail?.isInitial===!0,r=n?.detail?.data,s=n?.detail?.consecutiveFailures??1;if(h.warn("handleLendingActionError",{identifier:this.identifier,action:e,errorMsg:i,isInitial:o,loanRenewInProgress:this.loanRenewInProgress,recoveringFromLoanExpiry:this.recoveringFromLoanExpiry}),e==="create_token"&&!o&&(r?.nonJsonResponse===!0||r?.networkFailure===!0)&&s<=Lt){h.warn("create_token routine refresh got no answer from the service, no modal",{identifier:this.identifier,status:r?.status,errorMsg:i});return}if(e==="create_token")window?.IALendingIntervals?.clearAll(),this.tokenPoller?.disconnectedCallback(),this.tokenAccessLost=!0,this.lendingStatus={...this.lendingStatus,user_has_browsed:!1,available_to_browse:!0,secondsLeftOnLoan:0},this.showErrorModal(i,e);else if(e==="renew_loan")window?.IALendingIntervals?.clearAll(),this.loanRenewInProgress=!1,this.recoveringFromLoanExpiry=!1,this.lendingStatus={...this.lendingStatus,user_has_browsed:!1,available_to_browse:!0,secondsLeftOnLoan:0},this.showLoanUnavailableModal(i);else{if(window?.IALendingIntervals?.clearAll(),!i)return;this.showErrorModal(i,e),i.match(/not available to borrow/gm)&&(e==="browse_book"?this.lendingStatus={...this.lendingStatus,available_to_browse:!1}:e==="borrow_book"&&(this.lendingStatus={...this.lendingStatus,available_to_borrow:!1}))}}async showErrorModal(n,e){await D();const t=new G({title:c`${l("Lending error")}`,message:n?c`${n}`:void 0,headerColor:"#d9534f",showCloseButton:!0});if(e==="create_token"){const i=c`<button
        style="${$.refresh}"
        @click=${()=>window.location.reload(!0)}
      >
        refresh
      </button>`;t.message=c` Uh oh, something went wrong trying to access
        this book.<br />
        Please ${i} to try again or send us an email to
        <a
          href="mailto:info@archive.org?subject=Help: cannot access my borrowed book: ${this.identifier}"
          >info@archive.org</a
        ><br /><br />
        ${n?c`<code>errorLog: ${n}</code>`:T}`}await this.modal?.showModal({config:t})}get iconClass(){return this.width<=ie?"mobile":"desktop"}get textClass(){return this.width>=ie?"visible":"hidden"}get infoIconTemplate(){return c`<ia-book-actions-info-icon
      iconClass=${this.iconClass}
    ></ia-book-actions-info-icon>`}get textGroupTemplate(){return this.primaryTitle?c`<ia-book-actions-text-group
          textClass=${this.textClass}
          .texts=${this.primaryTitle}
        >
        </ia-book-actions-text-group>`:T}get hasAdminAccess(){return!this.lendingStatus.userHasBorrowed&&this.lendingStatus.isAdmin}static get styles(){return[B,d`
        :host {
          display: block;
        }

        .hide {
          display: none;
        }

        .lending-wrapper {
          width: 100%;
          margin: 0 auto;
          background: var(--primaryBGColor, var(--ia-color-surface-theater--));
          color: var(--primaryTextColor, var(--ia-color-text-inverse--));
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
        }

        #action-bar-modal {
          --modalWidth: calc(360 * var(--ia-unit, 1px));
        }
      `]}};p([a({type:String})],u.prototype,"userid",2);p([a({type:String})],u.prototype,"identifier",2);p([a({type:String})],u.prototype,"bookTitle",2);p([a({type:String})],u.prototype,"returnUrl",2);p([a({type:Object})],u.prototype,"lendingStatus",2);p([a({type:Number})],u.prototype,"width",2);p([a({type:String})],u.prototype,"bwbPurchaseUrl",2);p([a({attribute:!1})],u.prototype,"lendingBarPostInit",2);p([a({attribute:!1})],u.prototype,"reloadPageImages",2);p([a({type:String})],u.prototype,"barType",2);p([a({attribute:!1})],u.prototype,"sharedObserver",2);p([a({type:Boolean})],u.prototype,"disableActionGroup",2);p([a({type:Number})],u.prototype,"tokenDelay",2);p([a({type:Number})],u.prototype,"timerExecutionSeconds",2);p([a({type:String})],u.prototype,"loaderIcon",2);p([a({type:Object})],u.prototype,"localCache",2);p([a({attribute:!1})],u.prototype,"fetchHandler",2);p([a({type:Object})],u.prototype,"loanRenewTimeConfig",2);p([a({type:Object})],u.prototype,"loanRenewResult",2);u=p([R("ia-book-actions")],u);const Ot=u;export{u as IABookActions,Lt as MAX_SILENT_TOKEN_REFRESH_FAILURES,Ot as default,Tt as events,$ as modalButtonStyle};
