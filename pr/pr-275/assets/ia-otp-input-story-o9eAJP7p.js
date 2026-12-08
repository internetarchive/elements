import{i as s,b as u,c as n}from"./index-Cw04LKFi.js";import"./ia-otp-input-CrYPiDVd.js";import"./story-template-D-Em03HB.js";import"./theme-styles-DHcKaS_7.js";import"./syntax-highlighter-ClZeWtXa.js";var m=Object.getOwnPropertyDescriptor,c=(e,r,i,l)=>{for(var t=l>1?void 0:l?m(r,i):r,a=e.length-1,p;a>=0;a--)(p=e[a])&&(t=p(t)||t);return t};const d=[{label:"Text color",cssVariable:"--ia-theme-primary-text-color",defaultValue:"#2c2c2c",inputType:"color"},{label:"Font size",cssVariable:"--ia-theme-font-size-lg",defaultValue:"2.25rem",inputType:"text"}],y=[{label:"Number of characters",propertyName:"numChars",inputType:"number"},{label:"Numeric only",propertyName:"numericOnly",inputType:"radio"},{label:"Prefill value",propertyName:"prefillValue",defaultValue:""},{label:"Disabled",propertyName:"disabled",inputType:"radio"}];let o=class extends s{render(){return u`
      <story-template
        elementTag="ia-otp-input"
        elementClassName="IAOTPInput"
        .defaultUsageProps=${"@codeSubmitted=${(e: CustomEvent) => {setTimeout(() => alert('Code submitted: ' + e.detail), 250);}}"}
        .styleInputData=${{settings:d}}
        .propInputData=${{settings:y}}
      >
        <ia-otp-input
          @codeSubmitted=${e=>{setTimeout(()=>alert("Code submitted: "+e.detail),250)}}
          slot="demo"
        ></ia-otp-input>
      </story-template>
    `}};o=c([n("ia-otp-input-story")],o);export{o as IAOTPInputStory};
