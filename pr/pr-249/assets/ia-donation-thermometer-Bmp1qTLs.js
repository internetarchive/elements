import{r as c,i as v,A as u,m as h,b as d,s as p,t as f,a as b,n as s,e as g,c as y}from"./index-Cv9MPoxc.js";import{l as M}from"./localized-decorator-DfB8vvty.js";import"./site-CvOA4jER.js";var w=Object.defineProperty,A=Object.getOwnPropertyDescriptor,a=(e,t,o,i)=>{for(var n=i>1?void 0:i?A(t,o):t,l=e.length-1,m;l>=0;l--)(m=e[l])&&(n=(i?m(t,o,n):m(n))||n);return i&&n&&w(t,o,n),n};let r=class extends v{constructor(){super(...arguments),this.goalMessageMode="amount",this.goalNearMessage="",this.goalReachedMessage="",this.label="",this.goalAmount=75e5,this.currentAmountMode="on",this.currentAmount=0,this.thermometerValueWidth=0,this.thermometerFillWidth=0,this.observedFillElement=null,this.observedValueElement=null}render(){return d`
      <div class="thermometer-message-container">
        <div class="thermometer-container">
          <div
            class="thermometer-background ${this.thermometerValuePosition}"
            style="--fill-end--: ${this.percentComplete}%"
            role="progressbar"
            aria-label="${this.label||h("Donation progress")}"
            aria-valuemin="0"
            aria-valuemax="${this.progressMax}"
            aria-valuenow="${this.progressValue}"
            aria-valuetext="${this.currentAmountDisplayValue}"
          >
            <div class="thermometer-clip">
              <div class="thermometer-fill"></div>
            </div>
            ${this.thermometerValueTemplate}
          </div>
        </div>
        ${this.goalMessageMode!=="off"?d`<div class="donate-goal">${this.currentGoalMessage}</div>`:u}
      </div>
    `}get thermometerValueTemplate(){return this.currentAmountMode==="off"?u:d`
          <div class="thermometer-value">${this.currentAmountDisplayValue}</div>
        `}get thermometerValuePosition(){return this.thermometerValueWidth+10<this.thermometerFillWidth?"value-left":"value-right"}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(e=>this.handleResize(e)),this.observeParts()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.resizeObserver=void 0,this.observedFillElement=null,this.observedValueElement=null}updated(){this.observeParts()}observeParts(){const e=this.resizeObserver;e&&(this.observedFillElement=this.observeInPlaceOf(e,this.observedFillElement,this.thermometerFill??null),this.observedValueElement=this.observeInPlaceOf(e,this.observedValueElement,this.thermometerValue??null))}observeInPlaceOf(e,t,o){return o===t?t:(t&&e.unobserve(t),o&&e.observe(o),o)}handleResize(e){for(const t of e){const o=t.borderBoxSize?.[0]?.inlineSize??t.contentRect.width;t.target===this.observedFillElement?this.thermometerFillWidth=o:t.target===this.observedValueElement&&(this.thermometerValueWidth=o)}}get goalMessage(){return this.currentAmount>=this.goalAmount?this.goalReachedMessage||h("We’ve reached our goal!"):this.goalNearMessage||h("We’ve almost reached our goal!")}get currentAmountDisplayValue(){return this.formatNumber(this.currentAmount)}get goalAmountDisplayValue(){return this.formatNumber(this.goalAmount)}formatNumber(e){if(!Number.isFinite(e)||e===0)return"$0";const t="MM",i=e/1e6;return`$${i<10?Math.round((i+Number.EPSILON)*10)/10:Math.round(i)}${t}`}get currentGoalMessage(){switch(this.goalMessageMode){case"amount":return h(p`${this.goalAmountDisplayValue} goal`);case"message":return this.goalMessage;case"off":return""}}get progressMax(){return Number.isFinite(this.goalAmount)&&this.goalAmount>0?this.goalAmount:0}get progressValue(){return Number.isFinite(this.currentAmount)?Math.min(Math.max(this.currentAmount,0),this.progressMax):0}get percentComplete(){const e=this.progressMax;if(e===0||!Number.isFinite(this.currentAmount))return 0;const t=this.currentAmount/e*100;return Math.min(Math.max(t,0),100)}static get styles(){return[f,b`
        :host {
          --donation-thermometer-height--: var(
            --ia-donation-thermometer-height,
            calc(20 * var(--ia-unit, 1px))
          );
          --donation-thermometer-fill-color--: var(
            --ia-donation-thermometer-fill-color,
            var(--ia-color-action-donate-fill--)
          );
          --donation-thermometer-track-color--: var(
            --ia-donation-thermometer-track-color,
            var(--ia-color-action-donate-subtle--)
          );
          --donation-thermometer-border--: var(
            --ia-donation-thermometer-border,
            var(--ia-size-border-width--) solid
              var(--donation-thermometer-fill-color--)
          );
          --donation-thermometer-border-radius--: var(
            --ia-donation-thermometer-border-radius,
            var(--ia-radius-pill--)
          );
          --donation-thermometer-value-on-fill-color--: var(
            --ia-donation-thermometer-value-on-fill-color,
            var(--ia-color-action-donate-text--)
          );
          --donation-thermometer-value-on-track-color--: var(
            --ia-donation-thermometer-value-on-track-color,
            var(--donation-thermometer-fill-color--)
          );
          --donation-thermometer-goal-color--: var(--primary-text-color);
          --donation-thermometer-goal-padding--: var(
            --ia-donation-thermometer-goal-padding,
            0 var(--ia-space-2--)
          );

          display: block;
          height: var(--donation-thermometer-height--);
        }

        .thermometer-message-container {
          height: 100%;
          display: flex;
          align-items: center;
        }

        .thermometer-container {
          height: 100%;
          flex: 1;
        }

        .thermometer-background {
          box-sizing: border-box;
          position: relative;
          background-color: var(--donation-thermometer-track-color--);
          height: 100%;
          border-radius: var(--donation-thermometer-border-radius--);
          border: var(--donation-thermometer-border--);
        }

        /*
         * Clips the square-ended fill to the rounded track. It covers only the
         * fill, so the label is never cut off by it.
         */
        .thermometer-clip {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: var(--donation-thermometer-border-radius--);
        }

        .thermometer-fill {
          background-color: var(--donation-thermometer-fill-color--);
          height: 100%;
          /*
           * The fallback matters: without it a missing --fill-end-- makes the
           * declaration invalid, width resolves to auto, and the bar paints as
           * a fully funded fundraiser.
           */
          width: var(--fill-end--, 0%);
        }

        /*
         * The label is placed by offset from the end of the fill, so it is one
         * node in one position in the DOM whichever side it shows on, and it
         * never counts towards the width of the fill it is measured against.
         */
        .thermometer-value {
          position: absolute;
          top: 0;
          bottom: 0;
          left: var(--fill-end--, 0%);
          /*
           * Without this, the left offset caps the shrink-to-fit width of a
           * translated label and it collapses to its padding.
           */
          width: max-content;
          display: flex;
          align-items: center;
          font-weight: var(--ia-font-weight-bold--);
          white-space: nowrap;
        }

        /*
         * Both paddings total 15px, so changing sides leaves the label the
         * same width and cannot feed back into the side it is placed on.
         */
        .value-left .thermometer-value {
          transform: translateX(-100%);
          color: var(--donation-thermometer-value-on-fill-color--);
          padding: 0 var(--ia-space-1--) 0 var(--ia-space-2--);
        }

        .value-right .thermometer-value {
          color: var(--donation-thermometer-value-on-track-color--);
          padding: 0 var(--ia-space-2--) 0 var(--ia-space-1--);
        }

        .donate-goal {
          text-align: left;
          padding: var(--donation-thermometer-goal-padding--);
          text-transform: uppercase;
          font-weight: var(--ia-font-weight-bold--);
          color: var(--donation-thermometer-goal-color--);
        }
      `]}};a([s({type:String})],r.prototype,"goalMessageMode",2);a([s({type:String})],r.prototype,"goalNearMessage",2);a([s({type:String})],r.prototype,"goalReachedMessage",2);a([s({type:String})],r.prototype,"label",2);a([s({type:Number})],r.prototype,"goalAmount",2);a([s({type:String})],r.prototype,"currentAmountMode",2);a([s({type:Number})],r.prototype,"currentAmount",2);a([g(".thermometer-value")],r.prototype,"thermometerValue",2);a([g(".thermometer-fill")],r.prototype,"thermometerFill",2);a([c()],r.prototype,"thermometerValueWidth",2);a([c()],r.prototype,"thermometerFillWidth",2);r=a([y("ia-donation-thermometer"),M()],r);export{r as IADonationThermometer};
