import{i as p,f as s,b as c,c as m}from"./index-DNduiF-n.js";import"./ia-icon-AOqP4876.js";import"./story-template-BXxR5GZ0.js";import"./site-CvOA4jER.js";import"./when-CI7b_ccM.js";import"./if-defined-A8sZEij6.js";import"./syntax-highlighter-Cxw1OGQp.js";import"./query-all-b2NCiuCp.js";var u=Object.getOwnPropertyDescriptor,f=(a,r,l,o)=>{for(var e=o>1?void 0:o?u(r,l):r,t=a.length-1,i;t>=0;t--)(i=a[t])&&(e=i(e)||e);return e};const g=[{label:"Width",cssVariable:"--ia-theme-icon-width",defaultValue:1.25,inputType:"range",min:.5,max:5,step:.25,unit:"rem"},{label:"Height",cssVariable:"--ia-theme-icon-height",defaultValue:1.25,inputType:"range",min:.5,max:5,step:.25,unit:"rem"},{label:"Color",cssVariable:"--ia-theme-icon-color",defaultValue:"currentColor"},{label:"Transition",cssVariable:"--ia-theme-icon-transition",defaultValue:"none"}],b=[{label:"Icon source",propertyName:"src",defaultValue:s}];let n=class extends p{render(){return c`
      <story-template
        elementTag="ia-icon"
        elementClassName="IAIcon"
        .defaultUsageProps=${"src=${favoriteIcon}"}
        .styleInputData=${{settings:g}}
        .propInputData=${{settings:b}}
      >
        <ia-icon slot="demo" src=${s}></ia-icon>
      </story-template>
    `}};n=f([m("ia-icon-story")],n);export{n as IAIconStory};
