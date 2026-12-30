import{i as b,b as v,a as x,n,r as S,c as y}from"./index-D4JLktxq.js";import{d as T}from"./download-url-CwtO5fl3.js";import"./ia-item-title-bar-BwUhsCpr.js";import"./ia-image-viewer-ltyaja0W.js";import"./story-template-CryTeIf4.js";import"./localized-decorator-oVSewf8h.js";import"./ia-logo-B6yJw-at.js";import"./keyed-CworIKog.js";import"./thumbnails-DqT25zDa.js";import"./style-map-C_X5NL0X.js";import"./when-CI7b_ccM.js";import"./if-defined-CqnYGJTV.js";import"./syntax-highlighter-BIB5i538.js";import"./query-all-BoN5JNaG.js";var P=Object.defineProperty,I=Object.getOwnPropertyDescriptor,s=(e,t,i,a)=>{for(var o=a>1?void 0:a?I(t,i):t,p=e.length-1,c;p>=0;p--)(c=e[p])&&(o=(a?c(t,i,o):c(o))||o);return a&&o&&P(t,i,o),o};function h(e,t,i){const a=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${t}"/>
    <text x="400" y="330" font-family="serif" font-size="96"
      fill="${i}" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`}const d=[{identifier:"as17-134-20382",file:"as17-134-20382.jpg",title:"Apollo 17 Mission image - station Lunar Module LM, LM, LRV, Flag, LMP"},{identifier:"mma_scherzo_di_follia_285608",file:"285608.jpg",title:"Scherzo di Follia"},{identifier:"SPD-SLRSY-2823",file:"Many_Moons.jpg",title:"Moons of the Solar System"}],r={identifier:d[0].identifier,baseHost:"archive.org",title:d[0].title},w=d.map(e=>({name:e.file,title:e.title,url:T(e.identifier,e.file)})),$=[{name:"cover.svg",title:"Cover",url:h("Q♥","#f4f1ea","#b3202a")},{name:"plate.svg",title:"Plate",url:h("K♠","#1b1b1b","#f4f1ea")},{name:"back.svg",title:"Back",url:h("J♦","#d9d2c5","#b3202a")}],_={real:w,drawn:$};let l=class extends b{constructor(){super(...arguments),this.placement="above",this.identifier=r.identifier,this.baseHost=r.baseHost,this.imageSet="real"}get otherPlacement(){return this.placement==="over"?"above":"over"}togglePlacement(){this.placement=this.otherPlacement}updated(e){e.has("placement")&&this.dispatchEvent(new CustomEvent("placement-changed",{detail:this.placement,bubbles:!0,composed:!0}))}render(){return v`
      <div class="stage">
        <ia-item-title-bar
          .placement=${this.placement}
          .identifier=${this.identifier}
          .baseHost=${this.baseHost}
        >
          ${r.title}
        </ia-item-title-bar>
        <ia-image-viewer
          .images=${_[this.imageSet]??w}
        ></ia-image-viewer>
        <button
          class="toggle"
          @click=${this.togglePlacement}
          aria-pressed=${this.placement==="over"}
        >
          Placement: <strong>${this.placement}</strong> — switch to
          ${this.otherPlacement}
        </button>
      </div>
    `}};l.styles=x`
    /* The "over" placement is positioned, so the stage is what it positions
       against. A host that forgets this gets a bar pinned to the viewport. */
    .stage {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 400px;
      background: #222;
      overflow: hidden;
    }

    /*
     * The viewer takes whatever the bar leaves, which is the arrangement an
     * embed ships: at "above" that is the box minus the strip, and at "over"
     * it is the whole box, because the bar has left the flow.
     */
    ia-image-viewer {
      flex: 1 1 auto;
      min-height: 0;
    }

    /* Under the viewer inside the same box, so the composition stays three
       elements in one container and the button covers no part of the player. */
    .toggle {
      flex: none;
      align-self: center;
      margin: 0.8rem;
      font: inherit;
      padding: 0.4rem 0.9rem;
      border: 1px solid #8c8679;
      border-radius: 4px;
      background: #fff;
      color: inherit;
      cursor: pointer;
    }

    .toggle:hover {
      border-color: #2c2c2c;
    }

    .toggle strong {
      font-weight: 700;
    }
  `;s([n({type:String})],l.prototype,"placement",2);s([n({type:String})],l.prototype,"identifier",2);s([n({type:String})],l.prototype,"baseHost",2);s([n({type:String})],l.prototype,"imageSet",2);l=s([y("ia-item-title-bar-story-stage")],l);const m="0 1px 3px rgba(0, 0, 0, 0.8)",f=`opacity(0.45) drop-shadow(${m})`,M=[{section:"Both placements",label:"Text colour",cssVariable:"--primaryTextColor",defaultValue:"#ffffff",inputType:"color"},{section:"Above",label:"Strip height",cssVariable:"--ia-item-title-bar-height",defaultValue:34,inputType:"range",min:20,max:80,step:2,unit:"px"},{section:"Over",label:"Title shadow",cssVariable:"--ia-item-title-bar-text-shadow",defaultValue:m,inputType:"text",presets:[{label:"Shadow",value:m,note:"Readable on any page"},{label:"Flat",value:"none",note:"What petabox uses"}]},{section:"Over",label:"Logo filter",cssVariable:"--ia-item-title-bar-logo-filter",defaultValue:f,inputType:"text",presets:[{label:"Ghost",value:f,note:"petabox's weight"},{label:"Solid",value:"none",note:"Full-strength mark"}]}];function A(e){return[{label:"Placement",propertyName:"placement",defaultValue:e,inputType:"radio",radioOptions:["above","over"]},{label:"Images",propertyName:"imageSet",defaultValue:"real",inputType:"radio",radioOptions:["real","drawn"]},{label:"Identifier",propertyName:"identifier",defaultValue:r.identifier},{label:"Base host",propertyName:"baseHost",defaultValue:r.baseHost}]}function u(e,t){const i=`input[data-prop="${t}"]`,a=[...e.querySelectorAll(i)];for(const o of e.querySelectorAll("*"))o.shadowRoot&&a.push(...u(o.shadowRoot,t));return a}let g=class extends b{constructor(){super(...arguments),this.placement="above"}onPlacementChanged(e){this.placement=e.detail}syncPlacementControl(){for(const e of u(this.renderRoot,"placement"))e.checked=e.value===this.placement}fillTextControls(){for(const[e,t]of Object.entries(r))for(const i of u(this.renderRoot,e))i.type!=="radio"&&!i.value&&(i.value=t)}syncPanel(){const e=()=>{this.syncPlacementControl(),this.fillTextControls()};e(),requestAnimationFrame(e)}updated(){this.syncPanel()}render(){return v`
      <story-template
        elementTag="ia-item-title-bar"
        elementClassName="IAItemTitleBar"
        .defaultSlottedContent=${r.title}
        .styleInputData=${{settings:M,showCssVariables:!0,revertable:!0}}
        .propInputData=${{settings:A(this.placement)}}
      >
        <ia-item-title-bar-story-stage
          slot="demo"
          .placement=${this.placement}
          @placement-changed=${this.onPlacementChanged}
        ></ia-item-title-bar-story-stage>
        <div slot="usage-notes">
          <p>
            Names the item for a reader who arrived with no page chrome around
            the player, and gets them to the rest of it.
          </p>
          <ul>
            <li>
              <code>placement="above"</code> — host reserved a strip. The whole
              bar is one link, filling
              <code>--ia-item-title-bar-height</code> (34px).
            </li>
            <li>
              <code>placement="over"</code> — host reserved nothing. The bar
              leaves the flow and floats on the player, and
              <strong>only the logo is a link</strong>: a full-width link there
              would swallow the player's clicks.
            </li>
            <li>
              <code>over</code> is absolutely positioned, so its container must
              be a positioned ancestor, and that container does the clipping.
            </li>
            <li>
              Matches petabox's image embed: 22px, 10px from the left, 2px from
              the top and right, 30px mark.
            </li>
            <li>
              Sized in px, not rem. petabox's <code>2.2rem</code> is 22px only
              because its root is 10px; px holds that size under any root.
            </li>
            <li>
              White text carries a shadow, since the player beneath can be any
              colour. Set <code>--ia-item-title-bar-text-shadow</code> and
              <code>--ia-item-title-bar-logo-filter</code> to
              <code>none</code> on a player that always letterboxes on black.
            </li>
            <li>
              The title is slotted, not a property, so it reads correctly before
              this element upgrades.
            </li>
            <li>
              Demo pages are the real items. Switch <strong>Images</strong> to
              <code>drawn</code> to work offline.
            </li>
          </ul>
        </div>
      </story-template>
    `}};s([S()],g.prototype,"placement",2);g=s([y("ia-item-title-bar-story")],g);export{g as IAItemTitleBarStory,l as IAItemTitleBarStoryStage};
