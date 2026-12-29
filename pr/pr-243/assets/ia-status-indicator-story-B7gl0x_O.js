import{i as u,b as c,a as d,r as p,e as m,c as f}from"./index-DpfjwzTc.js";import"./ia-status-indicator-B15lBL_f.js";import"./story-template-D0_K6ti6.js";import"./tokens-BOiRzzK8.js";import"./localized-decorator-CeaCt6Ao.js";import"./mediatype-web-DFQOPzqZ.js";import"./when-CI7b_ccM.js";import"./if-defined-maG5sW1n.js";import"./syntax-highlighter-kyJBTSd-.js";import"./query-all-DwgkhRlc.js";var b=Object.defineProperty,y=Object.getOwnPropertyDescriptor,n=(e,t,r,o)=>{for(var a=o>1?void 0:o?y(t,r):t,s=e.length-1,l;s>=0;s--)(l=e[s])&&(a=(o?l(t,r,a):l(a))||a);return o&&a&&b(t,r,a),a};const g=[{label:"Width",cssVariable:"--ia-theme-icon-width",defaultValue:"1.25rem",presets:[{label:"Default",value:"1.25rem",note:"--default-icon-width"},{label:"OTP form",value:"3rem",note:"font-size-lg x 1.33"},{label:"Page",value:"4rem",note:"home, details router"},{label:"Theater",value:"5rem",note:"theater, bookreader"},{label:"Account settings",value:"6rem",note:"account settings"}]},{section:"Color",label:"Loading",cssVariable:"--ia-theme-primary-text-color",defaultValue:"#2c2c2c",inputType:"color",presets:[{label:"White",value:"#ffffff",note:"theater, bookreader"}],presetsInline:!0},{section:"Color",label:"Success",cssVariable:"--ia-theme-color-success",defaultValue:"#31a481",inputType:"color"},{section:"Color",label:"Error",cssVariable:"--ia-theme-color-danger",defaultValue:"#e51c23",inputType:"color"}],h=[{label:"Mode",propertyName:"mode",defaultValue:"loading",inputType:"radio",radioOptions:["ready","loading","success","error"]},{label:"Mediatype icon",propertyName:"mediatype",defaultValue:"none",inputType:"radio",radioOptions:["none","audio","collection","etree","images","search","software","texts","tv","video","web"]},{label:"Hide dots (bare ring)",propertyName:"hideDots",defaultValue:!1,inputType:"radio",radioOptions:[!1,!0]},{section:"Slow, error and retry",label:"Slow after (ms)",propertyName:"slowAfter",defaultValue:0},{section:"Slow, error and retry",label:"Retryable",propertyName:"retryable",defaultValue:!1,inputType:"radio",radioOptions:[!1,!0]},{section:"Slow, error and retry",label:"Error message",propertyName:"errorMessage",defaultValue:""},{section:"Accessible titles",label:"Loading",propertyName:"loadingTitle",defaultValue:"Loading..."},{section:"Accessible titles",label:"Success",propertyName:"successTitle",defaultValue:"Success"},{section:"Accessible titles",label:"Error",propertyName:"errorTitle",defaultValue:"Error"}],w=.75;function v(e){const t=e.trim().replace("#",""),r=t.length===3?t.split("").map(l=>l+l).join(""):t;if(!/^[0-9a-f]{6}$/i.test(r))return;const[o,a,s]=[0,2,4].map(l=>parseInt(r.slice(l,l+2),16)/255);return .299*o+.587*a+.114*s}let i=class extends u{constructor(){super(...arguments),this.darkSurface=!1}render(){return c`
      <story-template
        elementTag="ia-status-indicator"
        elementClassName="IAStatusIndicator"
        .styleInputData=${{settings:g,revertable:!0}}
        .propInputData=${{settings:h}}
        @stylesApplied=${this.handleStylesApplied}
      >
        <ia-status-indicator
          slot="demo"
          style=${this.demoStyles}
          @retryRequested=${this.startFlow}
        ></ia-status-indicator>

        <form slot="settings" @submit=${this.preventSubmit}>
          <button type="button" class="reset" @click=${this.reset}>
            Reset props
          </button>
          <button type="button" class="reset" @click=${this.startFlow}>
            Run loading, slow, error with retry
          </button>
        </form>
      </story-template>
    `}get demoStyles(){return this.darkSurface?"background-color: #000000;padding: 1rem":""}handleStylesApplied(e){const t=e.detail?.styles;if(typeof t!="string")return;if(!t){this.darkSurface=!1;return}const r=t.match(/--ia-theme-primary-text-color:\s*([^;\n]+)/)?.[1];if(!r)return;const o=v(r);o!==void 0&&(this.darkSurface=o>w)}reset(){const e=this.demoComponent;e&&(e.mode="loading",e.mediatype=void 0,e.hideDots=!1,e.slowAfter=0,e.retryable=!1,e.errorMessage=void 0,clearTimeout(this.flowTimer))}startFlow(){const e=this.demoComponent;e&&(clearTimeout(this.flowTimer),e.slowAfter=1500,e.retryable=!0,e.errorMessage="Could not load this. Please try again.",e.mode="loading",this.flowTimer=setTimeout(()=>{e.mode="error"},4e3))}disconnectedCallback(){clearTimeout(this.flowTimer),super.disconnectedCallback()}preventSubmit(e){e.preventDefault()}static get styles(){return d`
      fieldset {
        border: 1px solid var(--medium-gray, #999);
        margin-bottom: 1rem;
      }

      .row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      button {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.15rem;
        padding: 0.4rem 0.6rem;
        cursor: pointer;
      }

      button.selected {
        outline: 2px solid var(--link-color, dodgerblue);
        font-weight: 700;
      }

      button small {
        font-weight: 400;
        opacity: 0.7;
      }

      label {
        display: flex;
        align-items: center;
        gap: 0.4rem;
      }

      .reset {
        flex-direction: row;
      }
    `}};n([p()],i.prototype,"darkSurface",2);n([m("ia-status-indicator")],i.prototype,"demoComponent",2);i=n([f("ia-status-indicator-story")],i);export{i as IAStatusIndicatorStory};
