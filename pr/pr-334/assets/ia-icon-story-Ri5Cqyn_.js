import{i as p,f as s,b as c,d as m}from"./index-DmqeDRJu.js";import"./ia-icon-nTo4gEie.js";import"./story-template-4uz43XJc.js";import"./when-CI7b_ccM.js";import"./if-defined-9hz2u-kT.js";import"./syntax-highlighter-BgZpIu94.js";import"./query-all-DCCry2Qa.js";var u=Object.getOwnPropertyDescriptor,f=(a,r,l,o)=>{for(var e=o>1?void 0:o?u(r,l):r,t=a.length-1,i;t>=0;t--)(i=a[t])&&(e=i(e)||e);return e};const g=[{label:"Width",cssVariable:"--ia-theme-icon-width",defaultValue:1.25,inputType:"range",min:.5,max:5,step:.25,unit:"rem"},{label:"Height",cssVariable:"--ia-theme-icon-height",defaultValue:1.25,inputType:"range",min:.5,max:5,step:.25,unit:"rem"},{label:"Color",cssVariable:"--ia-theme-icon-color",defaultValue:"currentColor"},{label:"Transition",cssVariable:"--ia-theme-icon-transition",defaultValue:"none"}],b=[{label:"Icon source",propertyName:"src",defaultValue:s}];let n=class extends p{render(){return c`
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
