import{i as m,b as l,c as p}from"./index-DpfjwzTc.js";import"./ia-wayback-search-form-DqZjAWQ9.js";import"./story-template-D0_K6ti6.js";import"./tokens-BOiRzzK8.js";import"./localized-decorator-CeaCt6Ao.js";import"./topnav-wayback-logo-BWqQCRtM.js";import"./when-CI7b_ccM.js";import"./if-defined-maG5sW1n.js";import"./syntax-highlighter-kyJBTSd-.js";import"./query-all-DwgkhRlc.js";var d=Object.getOwnPropertyDescriptor,y=(e,t,i,o)=>{for(var r=o>1?void 0:o?d(t,i):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(r=s(r)||r);return r};let c=class extends m{render(){return l`
      <story-template
        elementTag="ia-wayback-search-form"
        elementClassName="IAWaybackSearchForm"
      >
        <div slot="demo">
          <ia-wayback-search-form
            .queryHandler=${{performQuery:e=>console.log(`Wayback search: ${e}`)}}
          ></ia-wayback-search-form>
        </div>
        <div slot="usage-notes">
          <p>
            Pass <code>queryHandler</code> to decide what a search does. By
            default it goes to the Wayback Machine's results for the query.
          </p>
          <p>
            <code>waybackPagesArchived</code> sets the page count in the intro.
            Left blank, it shows a localized default.
          </p>
        </div>
      </story-template>
    `}};c=y([p("ia-wayback-search-form-story")],c);export{c as IAWaybackSearchFormStory};
