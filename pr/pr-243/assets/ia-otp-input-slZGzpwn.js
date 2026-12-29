import{i as b,b as f,t as v,a as y,n as h,c as x}from"./index-DpfjwzTc.js";import{r as I}from"./query-all-DwgkhRlc.js";import"./tokens-BOiRzzK8.js";var O=Object.defineProperty,w=Object.getOwnPropertyDescriptor,a=(t,e,s,n)=>{for(var i=n>1?void 0:n?w(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(n?o(e,s,i):o(i))||i);return n&&i&&O(e,s,i),i};const E={CodeSubmitted:"codeSubmitted"},m=/^[0-9]+$/,S=/^[a-zA-Z0-9]+$/,T=["insertCompositionText","deleteCompositionText","insertFromComposition"];let l=class extends b{constructor(){super(...arguments),this.disabled=!1,this.numChars=6,this.numericOnly=!0,this.allowedChars=m,this.charBeforeComposing="",this.lastComposed=""}render(){return f`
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
    `}firstUpdated(){this.inputs[0].focus()}willUpdate(t){t.has("numericOnly")&&(this.allowedChars=this.numericOnly?m:S),t.has("prefillValue")&&this.prefillValue!==void 0&&(this.fillInputs(this.prefillValue),this.prefillValue=void 0)}handleInput(t){const e=t.target;if(this.isComposedInput(t)){this.charBeforeComposing=e.value;return}if(t.preventDefault(),this.lastComposed="",t.inputType==="deleteContentBackward"){this.deleteFrom(e);return}const s=t.data;if(!s)return;if(s.length>1){this.fillInputs(s);return}if(!this.allowedChars.test(s))return;e.value=s;const n=e.nextElementSibling;n&&n.focus(),this.submitIfInputsFilled()}isComposedInput(t){return t.isComposing||T.includes(t.inputType)}handleComposedInput(t){if(!this.isComposedInput(t))return;const e=t.target,s=t.data??"";if(e.value=s?this.charBeforeComposing:"",t.inputType==="deleteCompositionText")return;const n=this.lastComposed;if(this.lastComposed=s,s===""){this.submittedCode=void 0;return}if(s.length>=this.numChars){this.fillInputs(s);return}const i=[...this.inputs],r=i.indexOf(e),o=i.slice(0,r+1).map(({value:u})=>u).join("").toUpperCase();if(n.length>1&&o.endsWith(n.toUpperCase())&&n.toUpperCase().startsWith(s.toUpperCase())){this.deleteLastChars(e,n.length-s.length);return}const p=this.dropExistingChars(this.filterChars(s),o),C=i.length-r;if(p.length===0||p.length>C)return;const c=i.slice(r,r+p.length);c.forEach((u,g)=>u.value=p[g]);const d=i[r+c.length];d&&d.focus(),this.submitIfInputsFilled()}dropExistingChars(t,e){const s=t.join("").toUpperCase(),n=this.charBeforeComposing.toUpperCase();for(let r=t.length-1;r>0;r--)if(e.endsWith(s.slice(0,r)))return t.slice(r);return t.length>1&&n!==""&&s.endsWith(n)?t.slice(0,-1):t}handleKeydown(t){const e=t.target,s=t.key,n=e.previousElementSibling,i=e.nextElementSibling;switch(s){case"Backspace":case"Delete":t.preventDefault(),this.lastComposed="",this.deleteFrom(e);break;case"Tab":e.select();break;case"ArrowRight":case"Right":t.preventDefault(),i&&i.focus();break;case"ArrowLeft":case"Left":t.preventDefault(),n&&n.focus();break}}deleteFrom(t){this.submittedCode=void 0;const e=t.previousElementSibling;e&&e.focus(),t.value!==""?t.value="":e&&(e.value="")}deleteLastChars(t,e){const s=[...this.inputs],n=s.indexOf(t)-(t.value===""?1:0);for(let i=0;i<e;i++){const r=s[n-i];if(!r)return;this.submittedCode=void 0,r.value="",r.focus()}}handlePaste(t){t.preventDefault();const e=t.clipboardData?.getData("text");e&&this.fillInputs(e)}fillInputs(t){t===""&&this.clearInputs();const e=this.extractCode(t);if(e.length===0)return;if(e.forEach((n,i)=>this.inputs[i].value=n),e.length===this.numChars){this.triggerSubmit(e.join("")),this.inputs[this.numChars-1].focus();return}this.inputs[e.length].focus()}extractCode(t){const e=this.filterChars(t);if(this.numericOnly)return e.slice(0,this.numChars);const s=t.split(/[^a-zA-Z0-9]+/).filter(o=>o!==""),n=e.length<=this.numChars;if(s.length<=1)return n?e:[];const i=o=>o===o.toUpperCase();if(n)return i(t)?e:[];const r=new Set(s.filter(o=>o.length===this.numChars&&i(o)));return r.size===1?[...r][0].split(""):[]}filterChars(t){return t.split("").filter(e=>this.allowedChars.test(e))}clearInputs(){this.submittedCode=void 0,this.lastComposed="",this.inputs.forEach(t=>t.value=""),this.inputs[0].focus()}submitIfInputsFilled(){const t=[];this.inputs.forEach(e=>{e.value&&t.push(e.value)}),t.length===this.numChars&&this.triggerSubmit(t.join(""))}triggerSubmit(t){const e=this.numericOnly?t:t.toUpperCase();e!==this.submittedCode&&(this.submittedCode=e,this.dispatchEvent(new CustomEvent(E.CodeSubmitted,{detail:e,bubbles:!0,composed:!0})))}static get styles(){return[v,y`
        :host {
          --primary-text-color--: var(--primary-text-color);
          --font-size-lg--: var(--font-size-lg);
        }

        :host {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          gap: 5px;
        }

        input {
          color: var(--primary-text-color--);
          font-size: var(--font-size-lg--);
          width: var(--font-size-lg--);
          font-weight: bold;
          height: calc(var(--font-size-lg--) + 1.25rem);
          text-align: center;
          text-transform: uppercase;
          padding: 0;
        }
      `]}};a([h({type:String})],l.prototype,"prefillValue",2);a([h({type:Boolean})],l.prototype,"disabled",2);a([h({type:Number})],l.prototype,"numChars",2);a([h({type:Boolean})],l.prototype,"numericOnly",2);a([h({type:Object})],l.prototype,"allowedChars",2);a([I("input")],l.prototype,"inputs",2);l=a([x("ia-otp-input")],l);export{l as IAOTPInput};
