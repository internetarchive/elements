import{n as s,c as d,i as h,b as c,a as m,e as f}from"./index-Cwi3oPTl.js";import"./ia-infinite-scroller-BfYTyJ9n.js";import"./story-template-IH86I_N6.js";import"./site-CvOA4jER.js";import"./query-all-CqjPkUu5.js";import"./keyed-lbtYibI3.js";import"./map-Bv-shLAs.js";import"./when-CI7b_ccM.js";import"./if-defined-BRHaczlw.js";import"./syntax-highlighter-tlM95Cig.js";var C=Object.defineProperty,x=Object.getOwnPropertyDescriptor,b=(e,r,a,o)=>{for(var l=o>1?void 0:o?x(r,a):r,n=e.length-1,p;n>=0;n--)(p=e[n])&&(l=(o?p(r,a,l):p(l))||l);return o&&l&&C(r,a,l),l};let u=class extends h{constructor(){super(...arguments),this.design="1"}render(){return c`
      <h1>Tile ${this.design}</h1>
      <h2><slot></slot></h2>
    `}static get styles(){return m`
      :host {
        --tile-color: #8a4fc7;
        display: block;
        box-sizing: border-box;
        outline: 1px solid var(--tile-color);
        height: 100%;
        padding: 0.8rem;
        color: var(--tile-color);
      }

      :host([design='2']) {
        --tile-color: #c9722a;
      }

      h1,
      h2 {
        margin: 0;
      }
    `}};b([s({type:String,reflect:!0})],u.prototype,"design",2);u=b([d("ia-infinite-scroller-demo-tile")],u);let g=class extends h{render(){return c`<h1>...</h1>`}static get styles(){return m`
      :host {
        display: flex;
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        outline: 1px solid #aaa;
        height: 100%;
        color: #aaa;
      }

      h1 {
        margin: 0;
      }
    `}};g=b([d("ia-infinite-scroller-demo-placeholder")],g);var S=Object.defineProperty,v=Object.getOwnPropertyDescriptor,i=(e,r,a,o)=>{for(var l=o>1?void 0:o?v(r,a):r,n=e.length-1,p;n>=0;n--)(p=e[n])&&(l=(o?p(r,a,l):p(l))||l);return o&&l&&S(r,a,l),l};const w=[{label:"Cell min width",cssVariable:"--infiniteScrollerCellMinWidth",defaultValue:"16rem",inputType:"text"},{label:"Cell min height",cssVariable:"--infiniteScrollerCellMinHeight",defaultValue:"8rem",inputType:"text"},{label:"Cell max height",cssVariable:"--infiniteScrollerCellMaxHeight",defaultValue:"none",inputType:"text"},{label:"Row gap",cssVariable:"--infiniteScrollerRowGap",defaultValue:"1.7rem",inputType:"text"},{label:"Column gap",cssVariable:"--infiniteScrollerColGap",defaultValue:"1.7rem",inputType:"text"}],T=[{label:"Item count",propertyName:"itemCount",defaultValue:200,inputType:"number"},{label:"Estimated cell height",propertyName:"estimatedCellHeight",defaultValue:128,inputType:"number"},{label:"Min buffer margin cells",propertyName:"minBufferMarginCells",defaultValue:10,inputType:"number"},{label:"Max buffered cells",propertyName:"maxBufferedCells",defaultValue:500,inputType:"number"},{label:"Buffer margin viewport scale",propertyName:"bufferMarginViewportScale",defaultValue:1,inputType:"number"},{label:"Scroll optimizations disabled",propertyName:"scrollOptimizationsDisabled",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}];let t=class extends h{constructor(){super(...arguments),this.itemCount=200,this.estimatedCellHeight=128,this.minBufferMarginCells=10,this.maxBufferedCells=500,this.bufferMarginViewportScale=1,this.scrollOptimizationsDisabled=!1,this.showPlaceholders=!0,this.tileDesign="1",this.loadedCells=new Set,this.pendingCells=new Set}cellForIndex(e){if(this.showPlaceholders&&!this.loadedCells.has(e)){this.scheduleLoad(e);return}return c`<ia-infinite-scroller-demo-tile design=${this.tileDesign}
      >${e}</ia-infinite-scroller-demo-tile
    >`}updated(e){(e.has("tileDesign")||e.has("showPlaceholders"))&&this.scroller?.refreshAllVisibleCells()}render(){return c`
      <div id="controls">
        <label>
          Tile design
          <select @change=${this.handleDesignChange}>
            <option value="1">1</option>
            <option value="2">2</option>
          </select>
        </label>
        <label>
          Placeholders
          <input
            type="checkbox"
            ?checked=${this.showPlaceholders}
            @change=${this.handlePlaceholdersChange}
          />
        </label>
        <form @submit=${this.handleScrollToSubmit}>
          <label>
            Scroll to cell
            <input id="scroll-to-index" type="number" min="0" value="0" />
          </label>
          <label>
            Animated <input id="scroll-to-animated" type="checkbox" />
          </label>
          <button type="submit">Scroll</button>
        </form>
      </div>
      <div id="scroll-box">
        <ia-infinite-scroller
          .itemCount=${this.itemCount}
          .estimatedCellHeight=${this.estimatedCellHeight}
          .minBufferMarginCells=${this.minBufferMarginCells}
          .maxBufferedCells=${this.maxBufferedCells}
          .bufferMarginViewportScale=${this.bufferMarginViewportScale}
          .scrollOptimizationsDisabled=${this.scrollOptimizationsDisabled}
          .cellProvider=${this}
          .placeholderCellTemplate=${c`<ia-infinite-scroller-demo-placeholder></ia-infinite-scroller-demo-placeholder>`}
          @scrollThresholdReached=${this.handleScrollThresholdReached}
        ></ia-infinite-scroller>
      </div>
    `}scheduleLoad(e){this.pendingCells.has(e)||(this.pendingCells.add(e),setTimeout(()=>{this.pendingCells.delete(e),this.loadedCells.add(e),this.scroller?.refreshCell(e)},500))}handleScrollThresholdReached(){this.itemCount+=50}handleDesignChange(e){this.tileDesign=e.target.value}handlePlaceholdersChange(e){this.showPlaceholders=e.target.checked}handleScrollToSubmit(e){e.preventDefault();const r=parseInt(this.scrollToInput?.value??"",10);r>=0&&this.scroller?.scrollToCell(r,!!this.animatedCheckbox?.checked)}static get styles(){return m`
      :host {
        display: block;
      }

      #controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1.6rem;
        margin-bottom: 1.6rem;
      }

      #controls form {
        display: flex;
        align-items: center;
        gap: 0.8rem;
      }

      #scroll-to-index {
        width: 9.6rem;
      }

      #scroll-box {
        height: 400px;
        overflow-y: auto;
        border: 1px solid #888;
        padding: 0 10px;
        background: #fff;
      }
    `}};i([s({type:Number})],t.prototype,"itemCount",2);i([s({type:Number})],t.prototype,"estimatedCellHeight",2);i([s({type:Number})],t.prototype,"minBufferMarginCells",2);i([s({type:Number})],t.prototype,"maxBufferedCells",2);i([s({type:Number})],t.prototype,"bufferMarginViewportScale",2);i([s({type:Boolean})],t.prototype,"scrollOptimizationsDisabled",2);i([s({type:Boolean})],t.prototype,"showPlaceholders",2);i([s({type:String})],t.prototype,"tileDesign",2);i([f("ia-infinite-scroller")],t.prototype,"scroller",2);i([f("#scroll-to-index")],t.prototype,"scrollToInput",2);i([f("#scroll-to-animated")],t.prototype,"animatedCheckbox",2);t=i([d("ia-infinite-scroller-demo")],t);let y=class extends h{render(){return c`
      <story-template
        elementTag="ia-infinite-scroller"
        elementClassName="IAInfiniteScroller"
        .defaultUsageProps=${".cellProvider=${cellProvider}"}
        .styleInputData=${{settings:w}}
        .propInputData=${{settings:T}}
      >
        <ia-infinite-scroller-demo slot="demo"></ia-infinite-scroller-demo>
      </story-template>
    `}};y=i([d("ia-infinite-scroller-story")],y);export{t as IAInfiniteScrollerDemo,y as IAInfiniteScrollerStory};
