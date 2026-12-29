import{r as c,i as m,m as d,s as b,b as l,t as g,a as v,n as p,c as u}from"./index-Bzbl-KLa.js";import{l as f}from"./localized-decorator-c2u1RJqR.js";import{_ as w}from"./ia-logo-CntTfiWU.js";import"./site-CvOA4jER.js";var x=Object.defineProperty,y=Object.getOwnPropertyDescriptor,a=(i,o,r,s)=>{for(var e=s>1?void 0:s?y(o,r):o,n=i.length-1,h;n>=0;n--)(h=i[n])&&(e=(s?h(o,r,e):h(e))||e);return s&&e&&x(o,r,e),e};let t=class extends m{constructor(){super(...arguments),this.identifier="",this.baseHost="archive.org",this.placement="above",this.itemTitle=""}render(){return this.placement==="over"?this.overTemplate:this.aboveTemplate}connectedCallback(){super.connectedCallback(),this.titleObserver??=new MutationObserver(()=>this.readItemTitle()),this.titleObserver.observe(this,{childList:!0,subtree:!0,characterData:!0}),this.readItemTitle()}disconnectedCallback(){this.titleObserver?.disconnect(),super.disconnectedCallback()}readItemTitle(){this.itemTitle=(this.textContent??"").replace(/\s+/g," ").trim()}get linkLabel(){const i=this.itemTitle;return i?d(b`Go to ${i} on the Internet Archive`):d("Go to this item on the Internet Archive")}get titleTemplate(){return l`<span class="title" part="title"><slot></slot></span>`}get linkTemplate(){return l`
      <a
        class="item-link"
        part="item-link"
        href="https://${this.baseHost}/details/${this.identifier}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label=${this.linkLabel}
        title=${this.linkLabel}
      >
        ${w} ${this.placement==="above"?this.titleTemplate:null}
      </a>
    `}get aboveTemplate(){return this.linkTemplate}get overTemplate(){return l`${this.titleTemplate}${this.linkTemplate}`}static get styles(){return[g,v`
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
      `]}};a([p({type:String})],t.prototype,"identifier",2);a([p({type:String})],t.prototype,"baseHost",2);a([p({type:String,reflect:!0})],t.prototype,"placement",2);a([c()],t.prototype,"itemTitle",2);t=a([u("ia-item-title-bar"),f()],t);export{t as IAItemTitleBar};
