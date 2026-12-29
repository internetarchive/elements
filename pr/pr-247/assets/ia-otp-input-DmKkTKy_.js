import{i as v,b as f,t as b,a as x,n as h,c as y}from"./index-DkCRJfCU.js";import{r as w}from"./query-all-BstwNDyM.js";import"./site-CvOA4jER.js";var I=Object.defineProperty,O=Object.getOwnPropertyDescriptor,l=(t,e,s,r)=>{for(var i=r>1?void 0:r?O(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&I(e,s,i),i};const E={CodeSubmitted:"codeSubmitted"},m=/^[0-9]+$/,S=/^[a-zA-Z0-9]+$/,T=["insertCompositionText","deleteCompositionText","insertFromComposition"];let a=class extends v{constructor(){super(...arguments),this.disabled=!1,this.numChars=6,this.numericOnly=!0,this.allowedChars=m,this.charBeforeComposing="",this.lastComposed=""}render(){return f`
      ${[...Array(this.numChars).keys()].map(t=>f`<input
            id="OTP-input-${t}"
            part="input"
            type="text"
            autocomplete=${t===0?"one-time-code":"off"}
            inputmode=${this.numericOnly?"numeric":"text"}
            autocapitalize=${this.numericOnly?"off":"characters"}
            autocorrect="off"
            spellcheck="false"
            ?disabled=${this.disabled}
            @beforeinput=${this.handleInput}
            @input=${this.handleComposedInput}
            @paste=${this.handlePaste}
            @keydown=${this.handleKeydown}
          />`)}
    `}firstUpdated(){this.inputs[0].focus()}willUpdate(t){t.has("numericOnly")&&(this.allowedChars=this.numericOnly?m:S),t.has("prefillValue")&&this.prefillValue!==void 0&&(this.fillInputs(this.prefillValue),this.prefillValue=void 0)}handleInput(t){const e=t.target;if(this.isComposedInput(t)){this.charBeforeComposing=e.value;return}if(t.preventDefault(),this.lastComposed="",t.inputType==="deleteContentBackward"){this.deleteFrom(e);return}const s=t.data;if(!s)return;if(s.length>1){this.fillInputs(s);return}if(!this.allowedChars.test(s))return;e.value=s;const r=e.nextElementSibling;r&&r.focus(),this.submitIfInputsFilled()}isComposedInput(t){return t.isComposing||T.includes(t.inputType)}handleComposedInput(t){if(!this.isComposedInput(t))return;const e=t.target,s=t.data??"";if(e.value=s?this.charBeforeComposing:"",t.inputType==="deleteCompositionText")return;const r=this.lastComposed;if(this.lastComposed=s,s===""){this.submittedCode=void 0;return}if(s.length>=this.numChars){this.fillInputs(s);return}const i=[...this.inputs],n=i.indexOf(e),o=i.slice(0,n+1).map(({value:p})=>p).join("").toUpperCase();if(r.length>1&&o.endsWith(r.toUpperCase())&&r.toUpperCase().startsWith(s.toUpperCase())){this.deleteLastChars(e,r.length-s.length);return}const u=this.dropExistingChars(this.filterChars(s),o),C=i.length-n;if(u.length===0||u.length>C)return;const c=i.slice(n,n+u.length);c.forEach((p,g)=>p.value=u[g]);const d=i[n+c.length];d&&d.focus(),this.submitIfInputsFilled()}dropExistingChars(t,e){const s=t.join("").toUpperCase(),r=this.charBeforeComposing.toUpperCase();for(let n=t.length-1;n>0;n--)if(e.endsWith(s.slice(0,n)))return t.slice(n);return t.length>1&&r!==""&&s.endsWith(r)?t.slice(0,-1):t}handleKeydown(t){const e=t.target,s=t.key,r=e.previousElementSibling,i=e.nextElementSibling;switch(s){case"Backspace":case"Delete":t.preventDefault(),this.lastComposed="",this.deleteFrom(e);break;case"Tab":e.select();break;case"ArrowRight":case"Right":t.preventDefault(),i&&i.focus();break;case"ArrowLeft":case"Left":t.preventDefault(),r&&r.focus();break}}deleteFrom(t){this.submittedCode=void 0;const e=t.previousElementSibling;e&&e.focus(),t.value!==""?t.value="":e&&(e.value="")}deleteLastChars(t,e){const s=[...this.inputs],r=s.indexOf(t)-(t.value===""?1:0);for(let i=0;i<e;i++){const n=s[r-i];if(!n)return;this.submittedCode=void 0,n.value="",n.focus()}}handlePaste(t){t.preventDefault();const e=t.clipboardData?.getData("text");e&&this.fillInputs(e)}fillInputs(t){t===""&&this.clearInputs();const e=this.extractCode(t);if(e.length===0)return;if(e.forEach((r,i)=>this.inputs[i].value=r),e.length===this.numChars){this.triggerSubmit(e.join("")),this.inputs[this.numChars-1].focus();return}this.inputs[e.length].focus()}extractCode(t){const e=this.filterChars(t);if(this.numericOnly)return e.slice(0,this.numChars);const s=t.split(/[^a-zA-Z0-9]+/).filter(o=>o!==""),r=e.length<=this.numChars;if(s.length<=1)return r?e:[];const i=o=>o===o.toUpperCase();if(r)return i(t)?e:[];const n=new Set(s.filter(o=>o.length===this.numChars&&i(o)));return n.size===1?[...n][0].split(""):[]}filterChars(t){return t.split("").filter(e=>this.allowedChars.test(e))}clearInputs(){this.submittedCode=void 0,this.lastComposed="",this.inputs.forEach(t=>t.value=""),this.inputs[0].focus()}submitIfInputsFilled(){const t=[];this.inputs.forEach(e=>{e.value&&t.push(e.value)}),t.length===this.numChars&&this.triggerSubmit(t.join(""))}triggerSubmit(t){const e=this.numericOnly?t:t.toUpperCase();e!==this.submittedCode&&(this.submittedCode=e,this.dispatchEvent(new CustomEvent(E.CodeSubmitted,{detail:e,bubbles:!0,composed:!0})))}static get styles(){return[b,x`
        :host {
          --primary-text-color--: var(--primary-text-color);
          --font-size-lg--: var(--font-size-lg);
        }

        :host {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          gap: var(--ia-space-1--);
        }

        /* Each box is an input, so it follows the input spec: the control
           border, the default radius and the shared focus ring. */
        input {
          box-sizing: content-box;
          color: var(--primary-text-color--);
          background-color: var(--ia-color-surface-raised--);
          font-size: var(--font-size-lg--);
          width: var(--font-size-lg--);
          font-weight: var(--ia-font-weight-bold--);
          height: calc(var(--font-size-lg--) + var(--ia-space-4--));
          text-align: center;
          text-transform: uppercase;
          padding: 0;
          /* Shrinks to fit a narrow container rather than overflow it. */
          min-width: 0;
          border: var(--ia-border-control--);
          border-radius: var(--ia-radius-default--);
        }

        input:hover {
          border-color: var(--ia-color-text-primary--);
        }

        /* Over the border, inside the edge, like every text field. */
        input:focus-visible {
          outline: var(--ia-size-focus-ring--) solid
            var(--ia-color-border-focus--);
          outline-offset: calc(-1 * var(--ia-size-focus-ring--));
        }
      `]}};l([h({type:String})],a.prototype,"prefillValue",2);l([h({type:Boolean})],a.prototype,"disabled",2);l([h({type:Number})],a.prototype,"numChars",2);l([h({type:Boolean})],a.prototype,"numericOnly",2);l([h({type:Object})],a.prototype,"allowedChars",2);l([w("input")],a.prototype,"inputs",2);a=l([y("ia-otp-input")],a);export{a as IAOTPInput};
