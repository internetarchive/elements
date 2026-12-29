import{i as m,b as l,c as p}from"./index-46oXfoaB.js";import"./ia-wayback-search-form-CJ1VkKQ4.js";import"./story-template-d35ssS7J.js";import"./site-CvOA4jER.js";import"./localized-decorator-3ctUHVQl.js";import"./topnav-wayback-logo-DkLn9I53.js";import"./when-CI7b_ccM.js";import"./if-defined-0ap714PZ.js";import"./syntax-highlighter-eI1bYlbt.js";import"./query-all-Bl78Waww.js";var d=Object.getOwnPropertyDescriptor,y=(e,t,i,o)=>{for(var r=o>1?void 0:o?d(t,i):t,a=e.length-1,s;a>=0;a--)(s=e[a])&&(r=s(r)||r);return r};let c=class extends m{render(){return l`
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
