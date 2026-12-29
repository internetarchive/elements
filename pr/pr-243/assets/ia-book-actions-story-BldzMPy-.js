import{i as w,b as d,a as y,r,c as _}from"./index-DpfjwzTc.js";import{i as v}from"./keyed-3fFgjtdB.js";import"./story-template-D0_K6ti6.js";import"./ia-book-actions-CygdWUbR.js";import"./tokens-BOiRzzK8.js";import"./when-CI7b_ccM.js";import"./if-defined-maG5sW1n.js";import"./syntax-highlighter-kyJBTSd-.js";import"./query-all-DwgkhRlc.js";import"./index-mSBr4AqN.js";import"./index-Sn_A8dYz.js";import"./modal-config-DyO6rHpm.js";import"./fetch-handler-Dw-MgHie.js";import"./localized-decorator-CeaCt6Ao.js";const A={active_borrows:0,active_browses:0,available_borrowable_copies:0,available_browsable_copies:1,available_lendable_copies:1,available_to_borrow:!1,available_to_browse:!1,available_to_waitlist:!1,copies_reserved_for_waitlist:0,is_lendable:!0,is_login_required:!1,is_printdisabled:!1,is_readable:!1,last_borrow:null,last_browse:null,last_waitlist:null,max_borrowable_copies:0,max_browsable_copies:1,max_lendable_copies:1,next_borrow_expiration:null,next_browse_expiration:null,orphaned_acs_loans:0,upgradable_browses:0,user_at_max_loans:!1,user_can_claim_waitlist:!1,user_has_acs_borrowed:!1,user_has_borrowed:!1,user_has_browsed:!1,user_is_printdisabled:!1,user_loan_count:0,user_loan_record:[],user_on_waitlist:!1,users_on_waitlist:0,bookUrl:"/details/practicalorganic00plim",browsingExpired:!1,daysLeftOnLoan:0,isAdmin:!1,isArchiveOrgLending:!0,isAvailable:!1,isAvailableForBrowsing:!0,isBrowserBorrowable:!0,isLendingRequired:!0,isOpenLibraryLending:!1,isPrintDisabledOnly:!1,loanCount:0,loanRecord:[],loansUrl:"/details/@neeraj-archive?tab=loans#loans-on-loan",maxLoans:10,secondsLeftOnLoan:10,shouldProtectImages:!0,totalWaitlistCount:0,userHasBorrowed:!1,userHasBrowsed:!1,userHoldIsReady:!1,userIsPrintDisabled:!1,userOnWaitingList:!1,userWaitlistPosition:-1,userid:"@neeraj-archive"};var k=Object.defineProperty,S=Object.getOwnPropertyDescriptor,n=(e,a,o,i)=>{for(var t=i>1?void 0:i?S(a,o):a,l=e.length-1,c;l>=0;l--)(c=e[l])&&(t=(i?c(a,o,t):c(t))||t);return i&&t&&k(a,o,t),t};const T=[{label:"Bar background",cssVariable:"--primaryBGColor",defaultValue:"#000000",inputType:"color"},{label:"Bar text color",cssVariable:"--primaryTextColor",defaultValue:"#ffffff",inputType:"color"},{label:"White",cssVariable:"--white",defaultValue:"#ffffff",inputType:"color"},{label:"Primary button fill",cssVariable:"--primaryCTAFill",defaultValue:"#194880",inputType:"color"},{label:"Primary button hover fill (RGB)",cssVariable:"--primaryCTAFillRGB",defaultValue:"25, 72, 128",inputType:"text"},{label:"Primary button border",cssVariable:"--primaryCTABorder",defaultValue:"#c5d1df",inputType:"color"},{label:"Secondary button fill",cssVariable:"--secondaryCTAFill",defaultValue:"#333333",inputType:"color"},{label:"Secondary button hover fill (RGB)",cssVariable:"--secondaryCTAFillRGB",defaultValue:"51, 51, 51",inputType:"text"},{label:"Secondary button border",cssVariable:"--secondaryCTABorder",defaultValue:"#999999",inputType:"color"},{label:"Danger button fill",cssVariable:"--primaryErrorCTAFill",defaultValue:"#d9534f",inputType:"color"},{label:"Danger button hover fill (RGB)",cssVariable:"--primaryErrorCTAFillRGB",defaultValue:"229, 28, 38",inputType:"text"},{label:"Danger button border",cssVariable:"--primaryErrorCTABorder",defaultValue:"#d43f3a",inputType:"color"},{label:"Disabled button fill",cssVariable:"--primaryDisableCTAFill",defaultValue:"#767676",inputType:"color"},{label:"Dropdown background",cssVariable:"--iaBookActionsDropdownBGColor",defaultValue:"#2d2d2d",inputType:"color"}],R=[{label:"Book title",propertyName:"bookTitle",defaultValue:""},{label:"Identifier",propertyName:"identifier",defaultValue:""},{label:"Bar type",propertyName:"barType",inputType:"radio",radioOptions:["action","title"],defaultValue:"action"},{label:"Better World Books URL",propertyName:"bwbPurchaseUrl",defaultValue:""},{label:"Return URL",propertyName:"returnUrl",defaultValue:""},{label:"Seconds between create_token calls",propertyName:"tokenDelay",inputType:"number",defaultValue:120},{label:"Seconds between loan checks",propertyName:"timerExecutionSeconds",inputType:"number",defaultValue:30}],L=`<modal-manager></modal-manager>

<ia-book-actions
  .userid=\${'@brewster'}
  .identifier=\${'goody'}
  .bookTitle=\${'Goody Two-Shoes'}
  .lendingStatus=\${lendingStatus}
  .returnUrl=\${'/details/goody'}
  .lendingBarPostInit=\${() => bookReader.init()}
></ia-book-actions>`,p={"15s":{label:"15 seconds",loanTotalTime:15,loanRenewAtLast:13,pageChangedInLast:5},"30s":{label:"30 seconds",loanTotalTime:30,loanRenewAtLast:27,pageChangedInLast:10},"2m":{label:"2 minutes",loanTotalTime:120,loanRenewAtLast:95,pageChangedInLast:15},"60m":{label:"60 minutes (production)",loanTotalTime:3600,loanRenewAtLast:660,pageChangedInLast:900}},g={borrowable:{label:"Borrowable for 1 hour or 14 days",status:()=>({available_to_browse:!0,available_to_borrow:!0})},borrowable14:{label:"Borrowable for 14 days",status:()=>({available_to_borrow:!0})},reading1hr:{label:"Reading a 1 hour loan",status:e=>({available_to_browse:!0,user_has_browsed:!0,browsingExpired:!1,secondsLeftOnLoan:e})},expired1hr:{label:"A 1 hour loan that has expired",status:()=>({available_to_browse:!0,user_has_browsed:!0,browsingExpired:!0})},reading14:{label:"Reading a 14 day loan",status:()=>({available_to_borrow:!0,user_has_borrowed:!0,daysLeftOnLoan:10})},waitlist:{label:"Waitlist available",status:()=>({available_to_browse:!0,available_to_waitlist:!0,available_lendable_copies:0})},onWaitlist:{label:"On the waitlist",status:()=>({user_on_waitlist:!0})},claimWaitlist:{label:"Top of the waitlist",status:()=>({user_can_claim_waitlist:!0,available_to_borrow:!0})},unavailable:{label:"Unavailable",status:()=>({})},printDisabledOnly:{label:"Print disabled only",status:()=>({isPrintDisabledOnly:!0})}},m=["browse_book","borrow_book","create_token","renew_loan","return_loan","join_waitlist","leave_waitlist"],$=m.filter(e=>e!=="create_token"),B="The demo is set to fail lending requests.",I="This book is not available to borrow at this time. Please try again later.",C="loan token not found. please try again later.",x=1500,E="10px",F=100;let s=class extends w{constructor(){super(...arguments),this.scenario="borrowable",this.loggedIn=!0,this.admin=!1,this.printDisabled=!1,this.loanLength="2m",this.failRequests=!1,this.archiveFontSize=!1,this.entries=[],this.status={},this.statusVersion=0,this.loanConfig=p["2m"],this.guardArmedUntil=0,this.linkGuard=e=>{const a=e.composedPath(),o=a.some(t=>t===this.modalManager||t instanceof HTMLElement&&t.localName==="ia-book-actions"),i=a.find(t=>t instanceof HTMLAnchorElement&&t.href!=="");if(!o){if(!i)return;this.followedLink={href:i.href,at:performance.now()};return}this.armNavigationGuard(),this.followedLink=void 0,i&&(e.preventDefault(),this.log("navigation",`Link to ${i.href} not followed`))},this.demoFetchHandler={fetch:async(e,a)=>{const i=a?.requestInit?.body,t=i instanceof FormData?String(i.get("action")):"",l=i instanceof FormData?i.get("identifier"):"",c=typeof e=="string"?e:e.url;this.armNavigationGuard(),this.log("request",`POST ${c} action=${t} identifier=${l}`);const h=new URLSearchParams(window.location.search),f=m.includes(t)&&(h.get("error")==="true"||h.get("failAction")===t),b=this.failRequests&&$.includes(t);if(f||b){const u=b?B:t==="create_token"?C:I;return this.jsonResponse({success:!1,error:u})}return(t==="renew_loan"||t==="return_loan")&&await new Promise(u=>{setTimeout(u,x)}),this.jsonResponse(t==="renew_loan"?{success:!0,loan:{renewal:!0}}:{success:!0})},fetchApiResponse:async()=>({success:!0}),fetchApiPathResponse:async()=>({success:!0}),fetchIAApiResponse:async()=>({success:!0})},this.onPostInit=()=>this.log("event","lendingBarPostInit called"),this.onReloadPageImages=()=>this.log("event","reloadPageImages called")}armNavigationGuard(){this.guardArmedUntil=performance.now()+15e3}connectedCallback(){super.connectedCallback(),this.applyScenario(),this.installGlobalStubs(),this.installModalManager(),this.installNavigationGuards()}disconnectedCallback(){super.disconnectedCallback(),this.removeNavigationGuards(),this.removeModalManager(),this.removeGlobalStubs(),this.removeLoanCookies(),this.restoreRootFontSize()}updated(){const e=document.documentElement.style;this.archiveFontSize&&this.rootFontSizeBefore===void 0?(this.rootFontSizeBefore=e.fontSize,e.fontSize=E):this.archiveFontSize||this.restoreRootFontSize()}log(e,a){const o=new Date().toLocaleTimeString([],{hour12:!1});this.entries=[{time:o,kind:e,text:a},...this.entries].slice(0,F),console.log(`[ia-book-actions-demo:${e}] ${a}`)}jsonResponse(e){return new Response(JSON.stringify(e),{status:200,headers:{"Content-Type":"application/json"}})}installGlobalStubs(){this.previousAnalytics=window.archive_analytics,window.archive_analytics={send_event_no_sampling:(e,a,o,i)=>{const t=[e,String(a),o,i].filter(l=>l!==void 0&&l!=="").map(String);this.log("analytics",t.join(" | "))}},this.previousSentry=window.Sentry,window.Sentry={captureMessage:e=>this.log("sentry",e),captureException:e=>this.log("sentry",`exception: ${String(e)}`)}}removeGlobalStubs(){this.previousAnalytics?window.archive_analytics=this.previousAnalytics:delete window.archive_analytics,this.previousSentry?window.Sentry=this.previousSentry:delete window.Sentry}installModalManager(){if(document.body.querySelector("modal-manager"))return;const e=document.createElement("modal-manager");e.style.display="none",e.addEventListener("modeChanged",a=>{const{mode:o}=a.detail;e.style.display=o==="open"?"block":"none"}),document.body.appendChild(e),this.modalManager=e}removeModalManager(){this.modalManager?.remove(),this.modalManager=void 0}installNavigationGuards(){document.addEventListener("click",this.linkGuard,!0);const e=window.navigation;e&&(this.navigationGuard=a=>{const{destination:o,navigationType:i}=a;if(o.sameDocument||!a.cancelable||i==="traverse"||new URL(o.url).origin!==window.location.origin)return;const t=this.followedLink;t?.href===o.url&&performance.now()-t.at<1e3||performance.now()>this.guardArmedUntil||(a.preventDefault(),this.log("navigation",`Page load to ${o.url} cancelled`))},e.addEventListener("navigate",this.navigationGuard))}removeNavigationGuards(){document.removeEventListener("click",this.linkGuard,!0);const e=window.navigation;e&&this.navigationGuard&&e.removeEventListener("navigate",this.navigationGuard),this.navigationGuard=void 0}removeLoanCookies(){document.cookie.split(";").forEach(e=>{const a=decodeURIComponent(e.split("=")[0].trim());(a.startsWith("br-browse-")||a==="sticky-admin-access")&&(document.cookie=`${encodeURIComponent(a)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`)})}restoreRootFontSize(){this.rootFontSizeBefore!==void 0&&(document.documentElement.style.fontSize=this.rootFontSizeBefore,this.rootFontSizeBefore=void 0)}applyScenario(){const{loanTotalTime:e,loanRenewAtLast:a,pageChangedInLast:o}=p[this.loanLength];this.loanConfig={loanTotalTime:e,loanRenewAtLast:a,pageChangedInLast:o},document.body.querySelector("modal-manager")?.closeModal(),this.statusVersion+=1,this.status={...A,is_printdisabled:this.printDisabled,user_is_printdisabled:this.printDisabled,isAdmin:this.admin,...g[this.scenario].status(e)}}onFailChange(e){this.failRequests=e.target.checked}simulatePageTurn(){this.log("event","BookReader:userAction dispatched"),window.dispatchEvent(new CustomEvent("BookReader:userAction"))}selectField(e,a,o,i){return d`
      <label class="field">
        <span>${e}</span>
        <select
          .value=${a}
          @change=${t=>i(t.target.value)}
        >
          ${Object.entries(o).map(([t,l])=>d`<option value=${t} ?selected=${t===a}>
                ${l.label}
              </option>`)}
        </select>
      </label>
    `}checkField(e,a,o){return d`
      <label class="field check">
        <input type="checkbox" .checked=${a} @change=${o} />
        <span>${e}</span>
      </label>
    `}render(){return d`
      <story-template
        elementTag="ia-book-actions"
        elementClassName="IABookActions"
        .customExampleUsage=${L}
        .styleInputData=${{settings:T}}
        .propInputData=${{settings:R}}
      >
        ${v(this.statusVersion,d`<ia-book-actions
            slot="demo"
            .userid=${this.loggedIn?"@brewster":""}
            .identifier=${"demo-book"}
            .bookTitle=${"Goody Two-Shoes"}
            .lendingStatus=${this.status}
            .loanRenewTimeConfig=${this.loanConfig}
            .loaderIcon=${"data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"}
            .fetchHandler=${this.demoFetchHandler}
            .lendingBarPostInit=${this.onPostInit}
            .reloadPageImages=${this.onReloadPageImages}
            @IABookReader:BrowsingHasExpired=${()=>this.log("event","IABookReader:BrowsingHasExpired")}
            @lendingActionError=${e=>this.log("event",`lendingActionError ${e.detail?.action}`)}
          ></ia-book-actions>`)}

        <div slot="demo" class="toolbar">
          ${this.selectField("Lending status",this.scenario,g,e=>{this.scenario=e,this.applyScenario()})}
          ${this.selectField("1 hour loan length",this.loanLength,p,e=>{this.loanLength=e,this.applyScenario()})}
          ${this.checkField("Logged in",this.loggedIn,e=>{this.loggedIn=e.target.checked,this.applyScenario()})}
          ${this.checkField("Admin",this.admin,e=>{this.admin=e.target.checked,this.applyScenario()})}
          ${this.checkField("Print disabled",this.printDisabled,e=>{this.printDisabled=e.target.checked,this.applyScenario()})}
          ${this.checkField("Fail lending requests (not create_token)",this.failRequests,this.onFailChange)}
          <button @click=${this.simulatePageTurn}>
            Simulate a BookReader page turn
          </button>
        </div>

        <div slot="demo" class="log">
          <h4>What the element would have sent</h4>
          ${this.entries.length===0?d`<p class="empty">Nothing yet. Click an action.</p>`:d`<ul>
                ${this.entries.map(e=>d`<li class=${e.kind}>
                      <span class="time">${e.time}</span>
                      <span class="kind">${e.kind}</span>
                      <span class="text">${e.text}</span>
                    </li>`)}
              </ul>`}
        </div>

        <div slot="settings">
          <table>
            <tr>
              <td><label>archive.org font size</label></td>
              <td>
                <input
                  type="checkbox"
                  .checked=${this.archiveFontSize}
                  @change=${e=>{this.archiveFontSize=e.target.checked}}
                />
              </td>
            </tr>
          </table>
        </div>

        <div slot="usage-notes">
          <p>
            Put a <code>modal-manager</code> on the page. The bar finds it by
            tag name and uses it for the loan warning and for errors. The bar
            sends loan actions to <code>/services/loans/loan</code>, so it
            belongs on archive.org or behind a proxy for it.
          </p>
          <p>
            Pick a 1 hour loan with a short length to reach the warning modal,
            the automatic renewal and the auto-return in under two minutes. Fail
            lending requests makes borrow, return, renew and waitlist calls
            fail. create_token still succeeds, since it repeats for as long as a
            loan is active. archive.org font size, under the settings, sets the
            page's root font size to 10px, which the bar is built for. It
            applies to the whole demo page, so it's off by default.
          </p>
          <p>
            Pass a <code>fetchHandler</code> to the bar to control how it
            reaches the lending service. Loan actions are sent once, with no
            retries, and this demo's handler answers them locally.
          </p>
          <p>
            This demo makes no requests to archive.org. Lending calls,
            analytics, Sentry reports and page loads are all caught and listed
            under the demo. The loan length presets stand in for the real loan,
            and the bar renews on page turns, so use the page turn button to
            renew.
          </p>
          <p>
            <code>lendingBarPostInit</code> is called once access to the book is
            confirmed, and is where the host starts BookReader. The
            <code>IABookReader:BrowsingHasExpired</code> event bubbles when a 1
            hour loan runs out. Sizes are in rem and assume the host page sets
            <code>html { font-size: 10px }</code>.
          </p>
        </div>
      </story-template>
    `}static get styles(){return y`
      .log {
        margin-top: 1rem;
        padding: 0.5rem 1rem;
        background: #111;
        color: #9fef9f;
        font-family: monospace;
        font-size: 1.2rem;
        text-align: left;
      }

      .log h4 {
        margin: 0.25rem 0;
        color: #fff;
        font-family: sans-serif;
      }

      .log ul {
        margin: 0;
        padding: 0;
        max-height: 16rem;
        overflow-y: auto;
        list-style: none;
      }

      .log li {
        display: flex;
        gap: 0.75rem;
        padding: 0.15rem 0;
        border-top: 1px solid #333;
        overflow-wrap: anywhere;
      }

      .log .time {
        color: #888;
      }

      .log .kind {
        flex: 0 0 11ch;
        color: #8ec5ff;
      }

      .log li.request .kind {
        color: #7fe0d0;
      }

      .log li.analytics .kind {
        color: #c9a7ff;
      }

      .log li.sentry .kind {
        color: #f5b87a;
      }

      .log li.navigation .kind {
        color: #ff9aa2;
      }

      .log .empty {
        margin: 0.25rem 0;
      }

      td {
        padding-right: 1rem;
      }

      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem 1.5rem;
        margin-top: 1rem;
        padding: 0.75rem 1rem;
        background: #f2f2f2;
        font-size: 1.3rem;
        text-align: left;
      }

      .toolbar .field {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
    `}};n([r()],s.prototype,"scenario",2);n([r()],s.prototype,"loggedIn",2);n([r()],s.prototype,"admin",2);n([r()],s.prototype,"printDisabled",2);n([r()],s.prototype,"loanLength",2);n([r()],s.prototype,"failRequests",2);n([r()],s.prototype,"archiveFontSize",2);n([r()],s.prototype,"entries",2);n([r()],s.prototype,"status",2);n([r()],s.prototype,"statusVersion",2);n([r()],s.prototype,"loanConfig",2);s=n([_("ia-book-actions-story")],s);export{s as IABookActionsStory};
