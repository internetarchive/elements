import{i as d,b as p,A as g,a as m,w as u,r as s,c as v}from"./index-Cv9MPoxc.js";import{d as h}from"./ia-topnav-DGyyhetp.js";import"./story-template-Czf6Ca7z.js";import"./site-CvOA4jER.js";import"./download-url-CwtO5fl3.js";import"./topnav-web-BnRrXleC.js";import"./if-defined-Bm90UudM.js";import"./localized-decorator-DfB8vvty.js";import"./ia-wayback-search-form-D1hvRTWO.js";import"./topnav-wayback-logo-BwDHdp2A.js";import"./query-all-_iz04gkS.js";import"./ia-sr-only-text-Cb-WE6rx.js";import"./when-CI7b_ccM.js";import"./syntax-highlighter-CnlunGtS.js";var f=Object.defineProperty,w=Object.getOwnPropertyDescriptor,i=(e,t,r,n)=>{for(var o=n>1?void 0:n?w(t,r):t,l=e.length-1,c;l>=0;l--)(c=e[l])&&(o=(n?c(t,r,o):c(o))||o);return n&&o&&f(t,r,o),o};const y="goody",b="uploader@archive.org",k="https://openlibrary.org/search/inside?q=",I=u`
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" />
    <path d="M2.75 12h18.5" />
    <path d="M12 2.75c2.4 2.5 3.6 5.6 3.6 9.25s-1.2 6.75-3.6 9.25" />
    <path d="M12 2.75c-2.4 2.5-3.6 5.6-3.6 9.25s1.2 6.75 3.6 9.25" />
  </svg>
`;let a=class extends d{constructor(){super(...arguments),this.signedIn=!1,this.onAnItem=!1,this.admin=!1,this.canManageFlags=!1,this.hideSearch=!1,this.languagePicker=!0,this.listsCallout=!1,this.lastEvent=""}get propInputData(){return{settings:[{label:"Wayback pages archived",propertyName:"waybackPagesArchived",defaultValue:"916 billion"}]}}onAnalyticsClick(e){this.lastEvent=`analyticsClick → ${e.detail?.event??""}`}onAnalyticsSubmit(e){this.lastEvent=`analyticsSubmit → ${e.detail?.event??""}`}toggleRow(e,t){return p`
      <tr>
        <td>${e}</td>
        <td>
          <input
            type="checkbox"
            .checked=${this[t]}
            @change=${()=>{this[t]=!this[t]}}
          />
        </td>
      </tr>
    `}get sampleLanguagePicker(){return p`
      <div slot="language-picker" class="sample-language-picker">
        ${I}
        <select aria-label="Language">
          <option>English</option>
          <option>Español</option>
        </select>
      </div>
    `}render(){const e=this.signedIn?"brewster":"",t=this.signedIn?"Brewster":"",r=this.onAnItem?y:"",n=this.onAnItem&&this.admin?b:"",o=this.onAnItem&&this.admin?k:"";return p`
      <story-template
        elementTag="ia-topnav"
        elementClassName="IATopNav"
        .propInputData=${this.propInputData}
      >
        <ia-topnav
          slot="demo"
          username=${e}
          screenName=${t}
          itemIdentifier=${r}
          uploader=${n}
          biblio=${o}
          ?admin=${this.admin}
          ?canManageFlags=${this.canManageFlags}
          ?hideSearch=${this.hideSearch}
          .config=${this.listsCallout?{...h,callouts:{"My lists":"NEW"}}:h}
          @analyticsClick=${this.onAnalyticsClick}
          @analyticsSubmit=${this.onAnalyticsSubmit}
          >${this.languagePicker?this.sampleLanguagePicker:g}</ia-topnav
        >

        <div slot="settings">
          <p class="event-log">${this.lastEvent||"No events yet."}</p>
          <table>
            ${this.toggleRow("Signed in","signedIn")}
            ${this.toggleRow("Viewing an item","onAnItem")}
            ${this.toggleRow("Admin on the item","admin")}
            ${this.toggleRow("Can manage flags","canManageFlags")}
            ${this.toggleRow("Hide search","hideSearch")}
            ${this.toggleRow("My lists callout","listsCallout")}
            ${this.toggleRow("Language picker slot","languagePicker")}
          </table>
          <p class="hint">
            The admin sections of the user menu need all three of Signed in,
            Viewing an item and Admin on the item. Narrow the window below 890px
            for the mobile layout.
          </p>
        </div>

        <div slot="usage-notes">
          <p>
            The topnav renders the whole archive.org masthead: the primary nav,
            the media menu and its slider, the wayback search, and the account
            dropdown. It reports clicks and form submits through
            <code>analyticsClick</code> and <code>analyticsSubmit</code> rather
            than talking to an analytics service itself.
          </p>
          <p>
            The user menu grows an admin section when
            <code>itemIdentifier</code> and <code>admin</code> are both set.
            Setting <code>uploader</code> adds the uploader's account links, and
            <code>biblio</code> adds the book-scanning links for a texts item.
          </p>
          <p>
            Sizes scale off elements' shared <code>--ia-unit</code>, which
            tracks the browser's default font size rather than the host page's
            <code>html</code> font size, so the topnav renders the same whether
            or not a page resets its root font size. It does grow with the
            user's browser font-size setting, and setting
            <code>--ia-unit</code> on <code>ia-topnav</code> scales it on its
            own (<code>2px</code> doubles it). The layout is verified up to
            18px; at 20px and up the media buttons can wrap at desktop widths.
          </p>
          <p>
            The <code>language-picker</code> slot sits at the far right of the
            bar on desktop, after Upload and the user menu, and is the last row
            of the hamburger menu on phones. It takes up no room while it's
            empty, and an element with the <code>hidden</code> attribute is
            hidden. The demo fills it with a sample globe over a native select.
            Turn off Language picker slot to see the empty state.
          </p>
          <p>
            A search bar goes in the <code>search</code> slot. Offshoot slots an
            <code>ia-dropdown-search-bar</code> in there. It sizes its own text
            from the design tokens, so it follows the reader's font size the
            same way the topnav does.
          </p>
        </div>
      </story-template>
    `}static get styles(){return m`
      .event-log {
        margin: 8px 0 0;
        font-family: monospace;
        font-size: 12px;
      }

      .hint {
        font-size: 12px;
      }

      td {
        padding-right: 10px;
      }

      .sample-language-picker {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(40 * var(--topnavUnit--));
        color: var(--iconFill);
      }

      .sample-language-picker:hover {
        color: var(--linkHoverColor);
      }

      .sample-language-picker svg {
        width: calc(24 * var(--topnavUnit--));
        height: calc(24 * var(--topnavUnit--));
        pointer-events: none;
      }

      .sample-language-picker select {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        cursor: pointer;
        appearance: none;
      }
    `}};i([s()],a.prototype,"signedIn",2);i([s()],a.prototype,"onAnItem",2);i([s()],a.prototype,"admin",2);i([s()],a.prototype,"canManageFlags",2);i([s()],a.prototype,"hideSearch",2);i([s()],a.prototype,"languagePicker",2);i([s()],a.prototype,"listsCallout",2);i([s()],a.prototype,"lastEvent",2);a=i([v("ia-topnav-story")],a);export{a as IATopNavStory};
