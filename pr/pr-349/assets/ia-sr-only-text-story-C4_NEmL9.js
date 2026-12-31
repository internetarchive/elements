import{i as m,b as n,r as x,d as b}from"./index-D7X_7eEh.js";import"./ia-sr-only-text-CKP4o543.js";import"./story-template-BcFQyZV4.js";import"./when-CI7b_ccM.js";import"./if-defined-Bbf3WWw5.js";import"./syntax-highlighter-B_3NKl-S.js";import"./query-all-B6V7szgP.js";var u=Object.defineProperty,d=Object.getOwnPropertyDescriptor,p=(a,e,r,s)=>{for(var t=s>1?void 0:s?d(e,r):e,i=a.length-1,o;i>=0;i--)(o=a[i])&&(t=(s?o(e,r,t):o(t))||t);return s&&t&&u(e,r,t),t};let l=class extends m{constructor(){super(...arguments),this.textVisible=!1}render(){return n`
      <story-template
        elementTag="ia-sr-only-text"
        elementClassName="IASrOnlyText"
        defaultSlottedContent="Sample text"
      >
        <div slot="demo">
          ${this.textVisible?"Sample Text":n`<ia-sr-only-text>Sample Text</ia-sr-only-text>`}
          <button @click=${()=>this.textVisible=!this.textVisible}>
            Make text ${this.textVisible?"sr-only":"visible"}
          </button>
        </div>
        <div slot="usage-notes">
          <p>
            Used to make text available for screen readers but not visible on
            the page.
          </p>
          <p>
            To see the hidden text in this demo, you can use the Chrome
            accessibility tree or your browser's equivalent.
          </p>
        </div>
      </story-template>
    `}};p([x()],l.prototype,"textVisible",2);l=p([b("ia-sr-only-text-story")],l);export{l as IAStatusIndicatorStory};
