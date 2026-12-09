import{i as m,b as l,c as p}from"./index-TQ37eEU-.js";import"./ia-wayback-search-form-BeaEUgFv.js";import"./story-template-D58sPKZI.js";import"./site-z_GWpbHG.js";/* empty css             */import"./localized-decorator-CqyvTzHJ.js";import"./topnav-wayback-logo-C_2mhYug.js";import"./theme-styles-CVlMj0HO.js";import"./syntax-highlighter-DQK9ZZTG.js";var d=Object.getOwnPropertyDescriptor,y=(e,t,i,o)=>{for(var a=o>1?void 0:o?d(t,i):t,r=e.length-1,s;r>=0;r--)(s=e[r])&&(a=s(a)||a);return a};let c=class extends m{render(){return l`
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
