import{r as k,n as h,c as w,i as x,m as y,s as I,b as d,a as S}from"./index-Q0K4zGHS.js";import{d as P}from"./download-url-CwtO5fl3.js";import{l as A}from"./localized-decorator-BA8jzMqv.js";import{a as _}from"./theme-styles-BoEOwXPt.js";import{i as O}from"./ia-logo-9tzI2WeO.js";import"./ia-image-viewer-BL2Dudx8.js";import"./story-template-Ci-oJiO0.js";import"./site-CUYmjBxL.js";/* empty css             */import"./keyed-DkeAskQj.js";import"./directive-helpers-BVSzLIAK.js";import"./syntax-highlighter-DvLxwkzv.js";var C=Object.defineProperty,M=Object.getOwnPropertyDescriptor,m=(e,i,a,o)=>{for(var t=o>1?void 0:o?M(i,a):i,r=e.length-1,s;r>=0;r--)(s=e[r])&&(t=(o?s(i,a,t):s(t))||t);return o&&t&&C(i,a,t),t};let c=class extends x{constructor(){super(...arguments),this.identifier="",this.baseHost="archive.org",this.placement="above",this.itemTitle=""}render(){return this.placement==="over"?this.overTemplate:this.aboveTemplate}connectedCallback(){super.connectedCallback(),this.titleObserver??=new MutationObserver(()=>this.readItemTitle()),this.titleObserver.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.readItemTitle()}disconnectedCallback(){this.titleObserver?.disconnect(),super.disconnectedCallback()}readItemTitle(){this.itemTitle=(this.textContent??"").replace(/\s+/g," ").trim()}get linkLabel(){const e=this.itemTitle;return e?y(I`Go to ${e} on the Internet Archive`):y("Go to this item on the Internet Archive")}get titleTemplate(){return d`<span class="title" part="title"><slot></slot></span>`}get linkTemplate(){return d`
      <a
        class="item-link"
        part="item-link"
        href="https://${this.baseHost}/details/${this.identifier}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label=${this.linkLabel}
        title=${this.linkLabel}
      >
        ${O} ${this.placement==="above"?this.titleTemplate:null}
      </a>
    `}get aboveTemplate(){return this.linkTemplate}get overTemplate(){return d`${this.titleTemplate}${this.linkTemplate}`}static get styles(){return[_,S`
        :host {
          --item-title-bar-height--: var(--ia-item-title-bar-height, 34px);
          --item-title-bar-text-shadow--: var(
            --ia-item-title-bar-text-shadow,
            0 1px 3px rgba(0, 0, 0, 0.8)
          );
          --item-title-bar-logo-filter--: var(
            --ia-item-title-bar-logo-filter,
            opacity(0.45) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.8))
          );

          display: flex;
          box-sizing: border-box;
          color: var(--primaryTextColor, var(--ia-color-text-inverse--));
          /* The strip's height is a contract: the host reserves it out of
           * what it gives the player. A host that lays this out in a flex
           * column would otherwise shrink it to fit and crop the chrome. */
          flex: none;
        }

        .item-link {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          color: inherit;
        }

        /* A long title is clamped rather than allowed to grow the bar, whose
         * height the host has reserved out of the space it gives the player. */
        .title {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          text-align: left;
          line-height: initial;
        }

        /*
         * The icon is 1em square and follows currentColor, so each placement
         * sets the size it wants rather than inheriting whatever the text
         * happens to be. Block, so it stops being inline: a line box around
         * it parks the leftover descender space under the mark and sits it
         * against the top of the strip.
         */
        .item-link svg {
          display: block;
          width: 26px;
          height: 26px;
        }

        .item-link:hover {
          text-decoration: underline;
        }

        /*
         * Above: the host reserved the height, so the bar fills it.
         *
         * Sized in fixed pixels throughout, rather than rem or the size
         * tokens. These numbers match what petabox's embed draws, and a host
         * with a root other than 10px, or a reader's larger font setting
         * through --ia-unit, would otherwise scale the chrome away from the
         * embed it is supposed to match. The height is still a custom property, so a host that
         * wants a different strip says so outright.
         */
        :host([placement='above']) {
          padding: 0 10px;
          height: var(--item-title-bar-height--);
          font-size: 14px;
        }

        /*
         * The link fills the strip the host reserved, rather than stopping
         * where the title's text does. This placement's whole advantage is a
         * large and forgiving target, and an anchor that hugs its content
         * leaves most of a wide bar looking clickable while doing nothing.
         */
        :host([placement='above']) .item-link {
          flex: 1;
        }

        :host([placement='above']) svg {
          margin-right: 5px;
        }

        /*
         * Over: the bar floats on the player, so it is taken out of flow and
         * pinned across the top. The host's container has to be a positioned
         * ancestor for that to land anywhere sensible.
         */
        :host([placement='over']) {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          /* The player is a sibling that comes after this one, and a player
           * that draws its own positioned content would otherwise paint over
           * the title. A bar that loses to what it floats on is not floating
           * on it, so it claims a layer rather than trusting source order.
           *
           * Two layers, not one: a player's page arrows and other chrome sit
           * on a layer of their own, and an equal z-index hands the pixels
           * back to source order -- which is to say, to the player. */
          z-index: 2;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          /*
           * Matching the inset petabox's image embed uses: 2px from the top
           * and the right, 10px from the left, at 22px. It is deliberately
           * tight. An image player letterboxes what it is showing, so a bar
           * held close to the edge stays in that dead band instead of sitting
           * on the picture, and the two embeds line up beside each other.
           */
          padding: 2px 2px 2px 10px;
          font-size: 22px;
          /* Everything between the title and the logo belongs to the player
           * underneath, so the bar lets clicks through and takes back only
           * the link. */
          pointer-events: none;
        }

        :host([placement='over']) .item-link {
          pointer-events: auto;
          flex: none;
        }

        /* 30px square, the size petabox gives the mark in an image embed. */
        :host([placement='over']) svg {
          width: 30px;
          height: 30px;
        }

        /*
         * The title sits on whatever the player happens to be showing, which
         * is frequently light. The shadow keeps white legible there without
         * painting the bar this placement exists to avoid. petabox needs none
         * because its embed letterboxes on black, so a host that knows its
         * player always does the same can set both of these to "none" and get
         * the flat chrome back.
         */
        :host([placement='over']) .title {
          text-shadow: var(--item-title-bar-text-shadow--);
        }

        /*
         * Ghosted, the way petabox draws it: its glogo-ghost.png never goes
         * above 127/255 alpha, which lands around rgb(116,116,116) on the
         * black an image embed letterboxes with. A solid white mark reads as
         * roughly twice as bright and pulls the eye off the item. The shadow
         * rides along so the mark survives a pale page under it.
         */
        :host([placement='over']) svg {
          filter: var(--item-title-bar-logo-filter--);
        }

        @media (prefers-reduced-motion: no-preference) {
          .item-link {
            transition: opacity 0.2s;
          }
        }

        :host([placement='over']) .item-link:hover {
          opacity: 0.8;
          text-decoration: none;
        }
      `]}};m([h({type:String})],c.prototype,"identifier",2);m([h({type:String})],c.prototype,"baseHost",2);m([h({type:String,reflect:!0})],c.prototype,"placement",2);m([k()],c.prototype,"itemTitle",2);c=m([w("ia-item-title-bar"),A()],c);var z=Object.defineProperty,L=Object.getOwnPropertyDescriptor,p=(e,i,a,o)=>{for(var t=o>1?void 0:o?L(i,a):i,r=e.length-1,s;r>=0;r--)(s=e[r])&&(t=(o?s(i,a,t):s(t))||t);return o&&t&&z(i,a,t),t};function g(e,i,a){const o=`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
    <rect width="800" height="600" fill="${i}"/>
    <text x="400" y="330" font-family="serif" font-size="96"
      fill="${a}" text-anchor="middle">${e}</text>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`}const b=[{identifier:"as17-134-20382",file:"as17-134-20382.jpg",title:"Apollo 17 Mission image - station Lunar Module LM, LM, LRV, Flag, LMP"},{identifier:"mma_scherzo_di_follia_285608",file:"285608.jpg",title:"Scherzo di Follia"},{identifier:"SPD-SLRSY-2823",file:"Many_Moons.jpg",title:"Moons of the Solar System"}],l={identifier:b[0].identifier,baseHost:"archive.org",title:b[0].title},$=b.map(e=>({name:e.file,title:e.title,url:P(e.identifier,e.file)})),E=[{name:"cover.svg",title:"Cover",url:g("Q♥","#f4f1ea","#b3202a")},{name:"plate.svg",title:"Plate",url:g("K♠","#1b1b1b","#f4f1ea")},{name:"back.svg",title:"Back",url:g("J♦","#d9d2c5","#b3202a")}],V={real:$,drawn:E};let n=class extends x{constructor(){super(...arguments),this.placement="above",this.identifier=l.identifier,this.baseHost=l.baseHost,this.imageSet="real"}get otherPlacement(){return this.placement==="over"?"above":"over"}togglePlacement(){this.placement=this.otherPlacement}updated(e){e.has("placement")&&this.dispatchEvent(new CustomEvent("placement-changed",{detail:this.placement,bubbles:!0,composed:!0}))}render(){return d`
      <div class="stage">
        <ia-item-title-bar
          .placement=${this.placement}
          .identifier=${this.identifier}
          .baseHost=${this.baseHost}
        >
          ${l.title}
        </ia-item-title-bar>
        <ia-image-viewer
          .images=${V[this.imageSet]??$}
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
    `}};n.styles=S`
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
  `;p([h({type:String})],n.prototype,"placement",2);p([h({type:String})],n.prototype,"identifier",2);p([h({type:String})],n.prototype,"baseHost",2);p([h({type:String})],n.prototype,"imageSet",2);n=p([w("ia-item-title-bar-story-stage")],n);const u="0 1px 3px rgba(0, 0, 0, 0.8)",T=`opacity(0.45) drop-shadow(${u})`,H=[{section:"Both placements",label:"Text colour",cssVariable:"--primaryTextColor",defaultValue:"#ffffff",inputType:"color"},{section:"Above",label:"Strip height",cssVariable:"--ia-item-title-bar-height",defaultValue:34,inputType:"range",min:20,max:80,step:2,unit:"px"},{section:"Over",label:"Title shadow",cssVariable:"--ia-item-title-bar-text-shadow",defaultValue:u,inputType:"text",presets:[{label:"Shadow",value:u,note:"Readable on any page"},{label:"Flat",value:"none",note:"What petabox uses"}]},{section:"Over",label:"Logo filter",cssVariable:"--ia-item-title-bar-logo-filter",defaultValue:T,inputType:"text",presets:[{label:"Ghost",value:T,note:"petabox's weight"},{label:"Solid",value:"none",note:"Full-strength mark"}]}];function D(e){return[{label:"Placement",propertyName:"placement",defaultValue:e,inputType:"radio",radioOptions:["above","over"]},{label:"Images",propertyName:"imageSet",defaultValue:"real",inputType:"radio",radioOptions:["real","drawn"]},{label:"Identifier",propertyName:"identifier",defaultValue:l.identifier},{label:"Base host",propertyName:"baseHost",defaultValue:l.baseHost}]}function f(e,i){const a=`input[data-prop="${i}"]`,o=[...e.querySelectorAll(a)];for(const t of e.querySelectorAll("*"))t.shadowRoot&&o.push(...f(t.shadowRoot,i));return o}let v=class extends x{constructor(){super(...arguments),this.placement="above"}onPlacementChanged(e){this.placement=e.detail}syncPlacementControl(){for(const e of f(this.renderRoot,"placement"))e.checked=e.value===this.placement}fillTextControls(){for(const[e,i]of Object.entries(l))for(const a of f(this.renderRoot,e))a.type!=="radio"&&!a.value&&(a.value=i)}syncPanel(){const e=()=>{this.syncPlacementControl(),this.fillTextControls()};e(),requestAnimationFrame(e)}updated(){this.syncPanel()}render(){return d`
      <story-template
        elementTag="ia-item-title-bar"
        elementClassName="IAItemTitleBar"
        .defaultSlottedContent=${l.title}
        .styleInputData=${{settings:H,showCssVariables:!0,revertable:!0}}
        .propInputData=${{settings:D(this.placement)}}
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
    `}};p([k()],v.prototype,"placement",2);v=p([w("ia-item-title-bar-story")],v);export{v as IAItemTitleBarStory,n as IAItemTitleBarStoryStage};
