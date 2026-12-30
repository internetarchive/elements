import{i as c,f as s,b as p,c as m}from"./index-C2L1yZZj.js";import"./ia-icon-CdT3aoh0.js";import"./story-template-BItbzA7M.js";import"./when-CI7b_ccM.js";import"./if-defined-PeHfFaXH.js";import"./syntax-highlighter-NJix2Dgb.js";import"./query-all-B0Xoq4Ix.js";var u=Object.getOwnPropertyDescriptor,f=(a,r,l,o)=>{for(var e=o>1?void 0:o?u(r,l):r,t=a.length-1,i;t>=0;t--)(i=a[t])&&(e=i(e)||e);return e};const g=[{label:"Width",cssVariable:"--ia-theme-icon-width",defaultValue:1.25,inputType:"range",min:.5,max:5,step:.25,unit:"rem"},{label:"Height",cssVariable:"--ia-theme-icon-height",defaultValue:1.25,inputType:"range",min:.5,max:5,step:.25,unit:"rem"},{label:"Color",cssVariable:"--ia-theme-icon-color",defaultValue:"currentColor"},{label:"Transition",cssVariable:"--ia-theme-icon-transition",defaultValue:"none"}],b=[{label:"Icon source",propertyName:"src",defaultValue:s}];let n=class extends c{render(){return p`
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
