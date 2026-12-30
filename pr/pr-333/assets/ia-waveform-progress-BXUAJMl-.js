import{r as p,i as m,A as f,b as s,c as v,n as l,e as u,d as g}from"./index-CyYd5osU.js";var w=Object.defineProperty,y=Object.getOwnPropertyDescriptor,a=(e,i,o,n)=>{for(var t=n>1?void 0:n?y(i,o):i,c=e.length-1,d;c>=0;c--)(d=e[c])&&(t=(n?d(i,o,t):d(t))||t);return n&&t&&w(i,o,t),t};const h={ValueChange:"valuechange",WaveformError:"waveformerror"};let r=class extends m{constructor(){super(...arguments),this.percentComplete=0,this.waveformUrl="",this.interactive=!1,this.zonesOfSilence=[],this.displayedPercent=0,this.userIsInteracting=!1}render(){return s`
      <div class="container">
        <div id="fill"></div>
        <img
          class="waveform-image"
          src=${this.waveformUrl}
          alt=""
          @error=${this.handleImageError}
        />
        ${this.zonesOfSilenceTemplate}
        ${this.interactive?this.interactionCoverTemplate:f}
      </div>
    `}handleImageError(){this.waveformUrl&&this.dispatchEvent(new CustomEvent(h.WaveformError))}get zonesOfSilenceTemplate(){return s`
      ${this.zonesOfSilence.map(e=>s`
          <div
            class="zone-of-silence"
            style="left: ${e.startPercent}%; width: ${e.endPercent-e.startPercent}%"
          ></div>
        `)}
    `}get interactionCoverTemplate(){return s`
      <div
        id="dragcover"
        @mousedown=${this.dragStart}
        @mouseup=${this.dragEnd}
        @mouseleave=${this.dragEnd}
        @mousemove=${this.drag}
        @touchstart=${this.dragStart}
        @touchend=${this.dragEnd}
        @touchcancel=${this.dragEnd}
        @touchmove=${this.drag}
      ></div>
    `}updated(e){this.shadowRoot?.getElementById("fill")?.style.setProperty("width",`${this.displayedPercent}%`),!(!e.has("percentComplete")||this.userIsInteracting)&&(this.displayedPercent=this.percentComplete)}drag(e){this.userIsInteracting&&this.updateDisplayedPercent(e)}dragStart(e){"button"in e&&e.button!==0||(this.userIsInteracting=!0,this.updateDisplayedPercent(e))}dragEnd(){this.userIsInteracting=!1}updateDisplayedPercent(e){const i=r.pageXFrom(e);if(i===void 0||!this.container)return;const o=this.container.getBoundingClientRect();if(o.width===0)return;const t=(i-(o.left+window.scrollX))/o.width*100;this.displayedPercent=Math.min(Math.max(t,0),100),this.dispatchEvent(new CustomEvent(h.ValueChange,{detail:{value:this.displayedPercent}}))}static pageXFrom(e){return"touches"in e?e.touches[0]?.pageX:e.pageX}static get styles(){return v`
      :host {
        --waveform-fill-color--: var(--ia-theme-waveform-fill-color, #3272b6);
        --waveform-zone-of-silence-color--: var(
          --ia-theme-waveform-zone-of-silence-color,
          #f6e652
        );
        --waveform-side-margin--: var(--ia-theme-waveform-side-margin, 10px);

        display: inline-block;
      }

      #dragcover {
        width: 100%;
        height: 100%;
        position: absolute;
        touch-action: none;
      }

      .container {
        display: block;
        position: relative;
        background-color: white;
        height: 100%;
        margin-left: var(--waveform-side-margin--);
        margin-right: var(--waveform-side-margin--);
      }

      .waveform-image {
        width: 100%;
        height: 100%;
        position: absolute;
      }

      .zone-of-silence {
        position: absolute;
        top: 0;
        bottom: 0;
        background: linear-gradient(
          #000,
          #000 47%,
          var(--waveform-zone-of-silence-color--) 50%,
          #000 53%,
          #000 100%
        );
      }

      #fill {
        position: absolute;
        height: 100%;
        background-color: var(--waveform-fill-color--);
      }
    `}};a([l({type:Number})],r.prototype,"percentComplete",2);a([l({type:String})],r.prototype,"waveformUrl",2);a([l({type:Boolean})],r.prototype,"interactive",2);a([l({type:Array})],r.prototype,"zonesOfSilence",2);a([p()],r.prototype,"displayedPercent",2);a([u(".container")],r.prototype,"container",2);r=a([g("ia-waveform-progress")],r);export{r as IAWaveformProgress};
