import{n as o,d as m,i as v,b as d,c as g,r as k,A as y,m as w}from"./index-BGRsKlcC.js";import{l as x}from"./localized-decorator-CdjvRp3z.js";import{_ as $,a as M}from"./scrubber-previous-section-BMGK6hii.js";const b={left:"left",right:"right",neither:"neither"};var _=Object.defineProperty,S=Object.getOwnPropertyDescriptor,f=(e,r,n,s)=>{for(var t=s>1?void 0:s?S(r,n):r,c=e.length-1,h;c>=0;c--)(h=e[c])&&(t=(s?h(r,n,t):h(t))||t);return s&&t&&_(r,n,t),t};let l=class extends v{constructor(){super(...arguments),this.markerMode=b.neither}render(){return d`
      <div class="container mode-${this.markerMode}">
        <div class="left-arrow arrow">${$}</div>
        <div class="center-divider"></div>
        <div class="right-arrow arrow">${M}</div>
      </div>
    `}static get styles(){return g`
      :host {
        --section-marker-color--: var(--ia-theme-scrubber-marker-color, #fff);
        /*
          Relative to the marker, which the scrubber sizes to the track, so a
          collapsed divider is exactly as tall as the track it sits on and an
          expanded one stands proportionally above it. A fixed pixel height
          here only lines up at one track height.
        */
        --section-marker-height-collapsed--: var(
          --ia-theme-scrubber-marker-height-collapsed,
          100%
        );
        --section-marker-height-expanded--: var(
          --ia-theme-scrubber-marker-height-expanded,
          250%
        );
        --section-marker-animation-speed--: 0.1s;

        color: var(--section-marker-color--);
      }

      .container {
        display: flex;
        justify-content: center;
        height: 100%;
      }

      .arrow svg {
        width: 8px;
        height: 10px;
      }

      .arrow {
        padding-top: 10px;
        opacity: 1;
        /*
          The arrows are hidden in every mode. The mode rules below vary only
          opacity, which cannot reveal a hidden element, so nothing here brings
          them back. Reveal them by dropping this line, not by touching the
          mode rules.
        */
        visibility: hidden;
        transition:
          opacity var(--section-marker-animation-speed--) ease-out,
          padding-top var(--section-marker-animation-speed--) ease-out;
      }

      .container.mode-left .right-arrow {
        opacity: 0;
      }

      .container.mode-right .left-arrow {
        opacity: 0;
      }

      .container.mode-neither .left-arrow,
      .container.mode-neither .right-arrow {
        opacity: 0;
        padding-top: 75%;
      }

      .container.mode-neither .center-divider {
        height: var(--section-marker-height-collapsed--);
      }

      .center-divider {
        border-left: 1px solid currentColor;
        width: 1px;
        left: 50%;
        height: var(--section-marker-height-expanded--);
        align-self: flex-end;
        transition: height var(--section-marker-animation-speed--) ease-out;
      }
    `}};f([o({type:String})],l.prototype,"markerMode",2);l=f([m("ia-section-marker")],l);var E=Object.defineProperty,I=Object.getOwnPropertyDescriptor,i=(e,r,n,s)=>{for(var t=s>1?void 0:s?I(r,n):r,c=e.length-1,h;c>=0;c--)(h=e[c])&&(t=(s?h(r,n,t):h(t))||t);return s&&t&&E(r,n,t),t};const u={ValueChange:"valuechange",UserInteractionStarted:"userInteractionStarted",UserInteractionEnded:"userInteractionEnded"},p=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"]);let a=class extends v{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.step=.1,this.sectionMarkerPercentages=[],this.expandSectionMarkers=!1,this.currentValue=0,this.userIsInteracting=!1}get percentage(){return this.percentOf(this.currentValue)}percentOf(e){const r=this.max-this.min;return r===0?0:(e-this.min)/r*100}render(){const e=this.surroundingMarkers;return d`
      <div class="container">
        <div class="color-fill"></div>

        <div class="marker-container">
          ${this.sectionMarkerPercentages.map(r=>d`
              <ia-section-marker
                data-location=${r}
                style="left: ${r}%"
                .markerMode=${this.markerModeFor(r,e)}
              ></ia-section-marker>
            `)}
        </div>

        <input
          id="slider"
          type="range"
          aria-label=${this.label??w("Playback position")}
          aria-valuetext=${this.valueText??y}
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${String(this.currentValue)}
          @mousedown=${this.handleMouseDown}
          @mouseup=${this.handleMouseUp}
          @touchstart=${this.interactionStarted}
          @touchend=${this.interactionEnded}
          @touchcancel=${this.interactionEnded}
          @keydown=${this.handleKeyDown}
          @keyup=${this.handleKeyUp}
          @blur=${this.handleBlur}
          @input=${this.handleSlide}
          @change=${this.handleSlide}
        />
      </div>
    `}updated(e){this.updateFill(),!(this.userIsInteracting||!e.has("value"))&&(this.currentValue=this.value)}updateFill(){const e=this.shadowRoot?.querySelector(".container")?.style;e?.setProperty("--fill-percent--",`${this.percentage}%`),this.buffered===void 0?e?.removeProperty("--buffer-percent--"):e?.setProperty("--buffer-percent--",`${this.percentOf(this.buffered)}%`)}get surroundingMarkers(){if(!this.expandSectionMarkers)return{};const e=this.sortedMarkers;return{lower:e.filter(r=>r<=this.currentValue).pop(),upper:e.find(r=>r>this.currentValue)}}get sortedMarkers(){return[...this.sectionMarkerPercentages].sort((e,r)=>e-r)}markerModeFor(e,r){return e===r.upper?b.left:e===r.lower?b.right:b.neither}handleSlide(e){this.currentValue=parseFloat(e.target.value),this.dispatchEvent(new CustomEvent(u.ValueChange,{detail:{value:this.currentValue}}))}handleMouseDown(e){e.button>0||this.interactionStarted()}handleMouseUp(e){e.button>0||this.interactionEnded()}interactionStarted(){this.userIsInteracting=!0,this.dispatchEvent(new Event(u.UserInteractionStarted))}handleKeyDown(e){!p.has(e.key)||this.userIsInteracting||this.interactionStarted()}handleKeyUp(e){p.has(e.key)&&this.interactionEnded()}handleBlur(){this.userIsInteracting&&this.interactionEnded()}interactionEnded(){this.userIsInteracting=!1,this.dispatchEvent(new Event(u.UserInteractionEnded))}static get styles(){return g`
      :host {
        --scrubber-bar-height--: var(--ia-theme-scrubber-bar-height, 20px);
        --scrubber-marker-inset--: var(--ia-theme-scrubber-marker-inset, 10px);

        --scrubber-thumb-color--: var(--ia-theme-scrubber-thumb-color, #fff);
        --scrubber-thumb-diameter--: var(
          --ia-theme-scrubber-thumb-diameter,
          20px
        );
        --scrubber-thumb-border--: var(
          --ia-theme-scrubber-thumb-border,
          1px solid #000
        );
        --scrubber-thumb-border-radius--: var(
          --ia-theme-scrubber-thumb-border-radius,
          50%
        );
        /*
          Centres the thumb on the track. The thumb is content-box, so its
          border adds 1px above and below the diameter, hence the extra -1px.
          Comes out at -6px for the default track and thumb sizes.
        */
        --scrubber-thumb-top-margin--: var(
          --ia-theme-scrubber-thumb-top-margin,
          calc(
            (
                var(--scrubber-track-height--) - var(
                    --scrubber-thumb-diameter--
                  )
              ) /
              2 - 1px
          )
        );

        --scrubber-track-height--: var(--ia-theme-scrubber-track-height, 10px);
        --scrubber-track-border--: var(
          --ia-theme-scrubber-track-border,
          1px solid #fff
        );
        --scrubber-track-border-radius--: var(
          --ia-theme-scrubber-track-border-radius,
          5px
        );
        --scrubber-track-color--: var(
          --ia-theme-scrubber-track-color,
          rgba(0, 0, 0, 0.1)
        );
        --scrubber-buffer-color--: var(
          --ia-theme-scrubber-buffer-color,
          rgba(0, 0, 0, 0.25)
        );
        --scrubber-track-fill-color--: var(
          --ia-theme-scrubber-track-fill-color,
          #3272b6
        );

        /*
          How far off the bottom the track sits. The fill and the section
          markers both line up against this, so they follow the track when its
          height is themed. Comes out at 7px for the default sizes.
        */
        --scrubber-track-offset--: calc(
          (var(--scrubber-bar-height--) - var(--scrubber-track-height--)) / 2 +
            2px
        );
      }

      .container {
        position: relative;
        height: var(--scrubber-bar-height--);
      }

      /*
        The fill is a plain element rather than a track pseudo-element, so the
        played portion is just a hard gradient stop driven by a custom property.
      */
      .color-fill {
        height: var(--scrubber-track-height--);
        border-radius: 1em;
        position: absolute;
        bottom: var(--scrubber-track-offset--);
        left: 2px;
        right: -2px;
        background: linear-gradient(
          to right,
          var(--scrubber-track-fill-color--) 0%,
          var(--scrubber-track-fill-color--) var(--fill-percent--),
          var(--scrubber-buffer-color--) var(--fill-percent--),
          var(--scrubber-buffer-color--) var(--buffer-percent--, 0%),
          var(--scrubber-track-color--) var(--buffer-percent--, 0%),
          var(--scrubber-track-color--) 100%
        );
      }

      .marker-container {
        position: absolute;
        left: var(--scrubber-marker-inset--);
        right: var(--scrubber-marker-inset--);
        height: 100%;
      }

      ia-section-marker {
        position: absolute;
        width: 2rem;
        height: var(--scrubber-track-height--);
        bottom: var(--scrubber-track-offset--);
        /*
          The left offset puts the marker where it belongs, but the divider runs
          down the middle of the marker, so it shifts back by half its own width
          to line the divider up with that point.
        */
        transform: translateX(-50%);
      }

      input[type='range'] {
        -webkit-appearance: none;
        appearance: none;
        height: var(--scrubber-bar-height--);
        padding: 0;
        width: 100%;
        background: none;
        outline: none;
        position: absolute;
        bottom: 0;
      }

      input[type='range']:focus-visible {
        outline: var(--ia-theme-scrubber-focus-outline, none);
      }

      input[type='range']::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        box-sizing: content-box;
        margin-top: var(--scrubber-thumb-top-margin--);
        background-color: var(--scrubber-thumb-color--);
        height: var(--scrubber-thumb-diameter--);
        width: var(--scrubber-thumb-diameter--);
        border-radius: var(--scrubber-thumb-border-radius--);
        border: var(--scrubber-thumb-border--);
        cursor: pointer;
      }

      input[type='range']::-moz-range-thumb {
        background-color: var(--scrubber-thumb-color--);
        height: var(--scrubber-thumb-diameter--);
        width: var(--scrubber-thumb-diameter--);
        border-radius: var(--scrubber-thumb-border-radius--);
        border: var(--scrubber-thumb-border--);
        cursor: pointer;
      }

      input[type='range']::-webkit-slider-runnable-track {
        border: var(--scrubber-track-border--);
        height: var(--scrubber-track-height--);
        border-radius: var(--scrubber-track-border-radius--);
      }

      input[type='range']::-moz-range-track {
        border: var(--scrubber-track-border--);
        height: var(--scrubber-track-height--);
        border-radius: var(--scrubber-track-border-radius--);
      }

      input[type='range']::-moz-range-progress {
        height: var(--scrubber-track-height--);
        border-radius: var(--scrubber-track-border-radius--);
      }
    `}};i([o({type:Number})],a.prototype,"value",2);i([o({type:Number})],a.prototype,"min",2);i([o({type:Number})],a.prototype,"max",2);i([o({type:Number})],a.prototype,"step",2);i([o({type:Number})],a.prototype,"buffered",2);i([o({type:Array})],a.prototype,"sectionMarkerPercentages",2);i([o({type:Boolean})],a.prototype,"expandSectionMarkers",2);i([o({type:String})],a.prototype,"label",2);i([o({type:String})],a.prototype,"valueText",2);i([k()],a.prototype,"currentValue",2);a=i([m("ia-scrubber-bar"),x()],a);export{a as IAScrubberBar};
