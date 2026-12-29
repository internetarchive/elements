import{i as m,b as l,c as p}from"./index-BWru3b94.js";import"./ia-wayback-search-form-62NUOlZR.js";import"./story-template-FCZdKD48.js";import"./localized-decorator-rJtuePqm.js";import"./topnav-wayback-logo-CHc9r18O.js";import"./when-CI7b_ccM.js";import"./if-defined-W3zxb10W.js";import"./syntax-highlighter-Di1pkCV4.js";import"./query-all-BR2H66Wn.js";var d=Object.getOwnPropertyDescriptor,y=(e,t,i,o)=>{for(var a=o>1?void 0:o?d(t,i):t,r=e.length-1,s;r>=0;r--)(s=e[r])&&(a=s(a)||a);return a};let c=class extends m{render(){return l`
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
