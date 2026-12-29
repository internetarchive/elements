import{i as d,b as c,a as m,r as p,c as g}from"./index-Bzbl-KLa.js";import"./ia-histogram-date-range-BkB-1_d_.js";import"./story-template-BECTU1Wx.js";import"./site-CvOA4jER.js";import"./ia-status-indicator-Cgw6cHom.js";import"./localized-decorator-c2u1RJqR.js";import"./mediatype-web-BkzAMXa8.js";import"./live-CJcpKIs4.js";import"./style-map-CQLilv0D.js";import"./when-CI7b_ccM.js";import"./if-defined-CrqG4BTM.js";import"./syntax-highlighter-C3TTSkvC.js";import"./query-all-_BYUkVs4.js";var u=Object.defineProperty,h=Object.getOwnPropertyDescriptor,s=(t,a,o,i)=>{for(var e=i>1?void 0:i?h(a,o):a,l=t.length-1,n;l>=0;l--)(n=t[l])&&(e=(i?n(a,o,e):n(e))||e);return i&&e&&u(a,o,e),e};const y=[3,8,15,40,90,130,175,140,95,60,30,12,4],b=[{label:"Slider color",cssVariable:"--histogramDateRangeSliderColor",defaultValue:"#194880",inputType:"color"},{label:"Selected range color",cssVariable:"--histogramDateRangeSelectedRangeColor",defaultValue:"#e8edf2",inputType:"color"},{label:"Included bar color",cssVariable:"--histogramDateRangeBarIncludedFill",defaultValue:"#2c2c2c",inputType:"color"},{label:"Excluded bar color",cssVariable:"--histogramDateRangeBarExcludedFill",defaultValue:"#cccccc",inputType:"color"},{label:"Spinner color",cssVariable:"--histogramDateRangeActivityIndicator",defaultValue:"#2c2c2c",inputType:"color"}],D=[{label:"Bin snapping",propertyName:"binSnapping",defaultValue:"year",inputType:"radio",radioOptions:["none","month","year"]},{label:"Loading",propertyName:"loading",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Bar scaling",propertyName:"barScaling",defaultValue:"logarithmic",inputType:"radio",radioOptions:["logarithmic","linear"]},{label:"Tooltip label",propertyName:"tooltipLabel",defaultValue:"item",inputType:"text"},{label:"Disabled",propertyName:"disabled",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]}];let r=class extends d{constructor(){super(...arguments),this.minSelectedDate="",this.maxSelectedDate=""}render(){return c`
      <story-template
        elementTag="ia-histogram-date-range"
        elementClassName="IAHistogramDateRange"
        .styleInputData=${{settings:b}}
        .propInputData=${{settings:D}}
        .defaultUsageProps=${`.bins=\${bins}
  minDate="1975"
  maxDate="2025"`}
      >
        <ia-histogram-date-range
          slot="demo"
          minDate="1975"
          maxDate="2025"
          binSnapping="year"
          .bins=${y}
          @histogramDateRangeUpdated=${t=>{this.minSelectedDate=t.detail.minDate,this.maxSelectedDate=t.detail.maxDate}}
        ></ia-histogram-date-range>

        <p slot="demo" class="readout">
          <code>histogramDateRangeUpdated</code>:
          ${this.minSelectedDate&&this.maxSelectedDate?`${this.minSelectedDate} – ${this.maxSelectedDate}`:"none yet — drag a slider or type a date"}
        </p>

        <div slot="usage-notes">
          <p>
            A histogram of counts over a date range, with two sliders for
            narrowing the selection. Dragging a slider, typing into a date
            input, or clicking a bar all move the nearest slider; the element
            debounces those into a single
            <code>histogramDateRangeUpdated</code> event once things settle.
          </p>
          <p>
            <code>binSnapping</code> controls whether bin boundaries land on
            exact month/year starts (useful when each bin genuinely represents a
            calendar month or year) or on arbitrary, evenly-spaced points across
            the range.
          </p>
        </div>
      </story-template>
    `}static get styles(){return m`
      /* The element inherits its line height from the page, and its tooltip
       * and date inputs only fit their text where lines are tight, as they
       * are on archive.org. This page sets a 1.5 line height, which would
       * overflow the tooltip and clip a 4-digit year. */
      ia-histogram-date-range {
        line-height: normal;
      }

      .readout {
        font-size: 0.9em;
      }
    `}};s([p()],r.prototype,"minSelectedDate",2);s([p()],r.prototype,"maxSelectedDate",2);r=s([g("ia-histogram-date-range-story")],r);export{r as IAHistogramDateRangeStory};
