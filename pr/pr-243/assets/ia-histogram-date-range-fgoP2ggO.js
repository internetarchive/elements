import"./ia-status-indicator-B15lBL_f.js";import{a as T,n as D,r as k,e as $t,i as Mt,b as O,u as bt,w as J,A as yt,c as xt}from"./index-DpfjwzTc.js";import{l as rt}from"./live-BciYxGHK.js";import{o as _t}from"./style-map-JiCOUckB.js";import"./localized-decorator-CeaCt6Ao.js";import"./mediatype-web-DFQOPzqZ.js";import"./tokens-BOiRzzK8.js";var mt=60,pt=mt*60,gt=pt*24,Tt=gt*7,H=1e3,K=mt*H,at=pt*H,wt=gt*H,Ft=Tt*H,et="millisecond",R="second",N="minute",W="hour",Y="day",V="week",F="month",ft="quarter",C="year",U="date",Et="YYYY-MM-DDTHH:mm:ssZ",st="Invalid Date",Ot=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,It=/\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g;const Yt={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(e){var i=["th","st","nd","rd"],r=e%100;return"["+e+(i[(r-20)%10]||i[r]||i[0])+"]"}};var tt=function(e,i,r){var a=String(e);return!a||a.length>=i?e:""+Array(i+1-a.length).join(r)+e},Ct=function(e){var i=-e.utcOffset(),r=Math.abs(i),a=Math.floor(r/60),s=r%60;return(i<=0?"+":"-")+tt(a,2,"0")+":"+tt(s,2,"0")},Lt=function t(e,i){if(e.date()<i.date())return-t(i,e);var r=(i.year()-e.year())*12+(i.month()-e.month()),a=e.clone().add(r,F),s=i-a<0,n=e.clone().add(r+(s?-1:1),F);return+(-(r+(i-a)/(s?a-n:n-a))||0)},At=function(e){return e<0?Math.ceil(e)||0:Math.floor(e)},Rt=function(e){var i={M:F,y:C,w:V,d:Y,D:U,h:W,m:N,s:R,ms:et,Q:ft};return i[e]||String(e||"").toLowerCase().replace(/s$/,"")},Nt=function(e){return e===void 0};const Wt={s:tt,z:Ct,m:Lt,a:At,p:Rt,u:Nt};var z="en",A={};A[z]=Yt;var vt="$isDayjsObject",it=function(e){return e instanceof G||!!(e&&e[vt])},Z=function t(e,i,r){var a;if(!e)return z;if(typeof e=="string"){var s=e.toLowerCase();A[s]&&(a=s),i&&(A[s]=i,a=s);var n=e.split("-");if(!a&&n.length>1)return t(n[0])}else{var h=e.name;A[h]=e,a=h}return!r&&a&&(z=a),a||!r&&z},v=function(e,i){if(it(e))return e.clone();var r=typeof i=="object"?i:{};return r.date=e,r.args=arguments,new G(r)},Ut=function(e,i){return v(e,{locale:i.$L,utc:i.$u,x:i.$x,$offset:i.$offset})},p=Wt;p.l=Z;p.i=it;p.w=Ut;var Ht=function(e){var i=e.date,r=e.utc;if(i===null)return new Date(NaN);if(p.u(i))return new Date;if(i instanceof Date)return new Date(i);if(typeof i=="string"&&!/Z$/i.test(i)){var a=i.match(Ot);if(a){var s=a[2]-1||0,n=(a[7]||"0").substring(0,3);return r?new Date(Date.UTC(a[1],s,a[3]||1,a[4]||0,a[5]||0,a[6]||0,n)):new Date(a[1],s,a[3]||1,a[4]||0,a[5]||0,a[6]||0,n)}}return new Date(i)},G=(function(){function t(i){this.$L=Z(i.locale,null,!0),this.parse(i),this.$x=this.$x||i.x||{},this[vt]=!0}var e=t.prototype;return e.parse=function(r){this.$d=Ht(r),this.init()},e.init=function(){var r=this.$d;this.$y=r.getFullYear(),this.$M=r.getMonth(),this.$D=r.getDate(),this.$W=r.getDay(),this.$H=r.getHours(),this.$m=r.getMinutes(),this.$s=r.getSeconds(),this.$ms=r.getMilliseconds()},e.$utils=function(){return p},e.isValid=function(){return this.$d.toString()!==st},e.isSame=function(r,a){var s=v(r);return this.startOf(a)<=s&&s<=this.endOf(a)},e.isAfter=function(r,a){return v(r)<this.startOf(a)},e.isBefore=function(r,a){return this.endOf(a)<v(r)},e.$g=function(r,a,s){return p.u(r)?this[a]:this.set(s,r)},e.unix=function(){return Math.floor(this.valueOf()/1e3)},e.valueOf=function(){return this.$d.getTime()},e.startOf=function(r,a){var s=this,n=p.u(a)?!0:a,h=p.p(r),o=function(x,y){var S=p.w(s.$u?Date.UTC(s.$y,y,x):new Date(s.$y,y,x),s);return n?S:S.endOf(Y)},d=function(x,y){var S=[0,0,0,0],E=[23,59,59,999];return p.w(s.toDate()[x].apply(s.toDate("s"),(n?S:E).slice(y)),s)},l=this.$W,m=this.$M,c=this.$D,f="set"+(this.$u?"UTC":"");switch(h){case C:return n?o(1,0):o(31,11);case F:return n?o(1,m):o(0,m+1);case V:{var $=this.$locale().weekStart||0,b=(l<$?l+7:l)-$;return o(n?c-b:c+(6-b),m)}case Y:case U:return d(f+"Hours",0);case W:return d(f+"Minutes",1);case N:return d(f+"Seconds",2);case R:return d(f+"Milliseconds",3);default:return this.clone()}},e.endOf=function(r){return this.startOf(r,!1)},e.$set=function(r,a){var s,n=p.p(r),h="set"+(this.$u?"UTC":""),o=(s={},s[Y]=h+"Date",s[U]=h+"Date",s[F]=h+"Month",s[C]=h+"FullYear",s[W]=h+"Hours",s[N]=h+"Minutes",s[R]=h+"Seconds",s[et]=h+"Milliseconds",s)[n],d=n===Y?this.$D+(a-this.$W):a;if(n===F||n===C){var l=this.clone().set(U,1);l.$d[o](d),l.init(),this.$d=l.set(U,Math.min(this.$D,l.daysInMonth())).$d}else o&&this.$d[o](d);return this.init(),this},e.set=function(r,a){return this.clone().$set(r,a)},e.get=function(r){return this[p.p(r)]()},e.add=function(r,a){var s=this,n;r=Number(r);var h=p.p(a),o=function(c){var f=v(s);return p.w(f.date(f.date()+Math.round(c*r)),s)};if(h===F)return this.set(F,this.$M+r);if(h===C)return this.set(C,this.$y+r);if(h===Y)return o(1);if(h===V)return o(7);var d=(n={},n[N]=K,n[W]=at,n[R]=H,n)[h]||1,l=this.$d.getTime()+r*d;return p.w(l,this)},e.subtract=function(r,a){return this.add(r*-1,a)},e.format=function(r){var a=this,s=this.$locale();if(!this.isValid())return s.invalidDate||st;var n=r||Et,h=p.z(this),o=this.$H,d=this.$m,l=this.$M,m=s.weekdays,c=s.months,f=s.meridiem,$=function(S,E,I,P){return S&&(S[E]||S(a,n))||I[E].slice(0,P)},b=function(S){return p.s(o%12||12,S,"0")},M=f||function(y,S,E){var I=y<12?"AM":"PM";return E?I.toLowerCase():I},x=function(S){switch(S){case"YY":return String(a.$y).slice(-2);case"YYYY":return p.s(a.$y,4,"0");case"M":return l+1;case"MM":return p.s(l+1,2,"0");case"MMM":return $(s.monthsShort,l,c,3);case"MMMM":return $(c,l);case"D":return a.$D;case"DD":return p.s(a.$D,2,"0");case"d":return String(a.$W);case"dd":return $(s.weekdaysMin,a.$W,m,2);case"ddd":return $(s.weekdaysShort,a.$W,m,3);case"dddd":return m[a.$W];case"H":return String(o);case"HH":return p.s(o,2,"0");case"h":return b(1);case"hh":return b(2);case"a":return M(o,d,!0);case"A":return M(o,d,!1);case"m":return String(d);case"mm":return p.s(d,2,"0");case"s":return String(a.$s);case"ss":return p.s(a.$s,2,"0");case"SSS":return p.s(a.$ms,3,"0");case"Z":return h}return null};return n.replace(It,function(y,S){return S||x(y)||h.replace(":","")})},e.utcOffset=function(){return-Math.round(this.$d.getTimezoneOffset()/15)*15},e.diff=function(r,a,s){var n=this,h=p.p(a),o=v(r),d=(o.utcOffset()-this.utcOffset())*K,l=this-o,m=function(){return p.m(n,o)},c;switch(h){case C:c=m()/12;break;case F:c=m();break;case ft:c=m()/3;break;case V:c=(l-d)/Ft;break;case Y:c=(l-d)/wt;break;case W:c=l/at;break;case N:c=l/K;break;case R:c=l/H;break;default:c=l;break}return s?c:p.a(c)},e.daysInMonth=function(){return this.endOf(F).$D},e.$locale=function(){return A[this.$L]},e.locale=function(r,a){if(!r)return this.$L;var s=this.clone(),n=Z(r,a,!0);return n&&(s.$L=n),s},e.clone=function(){return p.w(this.$d,this)},e.toDate=function(){return new Date(this.valueOf())},e.toJSON=function(){return this.isValid()?this.toISOString():null},e.toISOString=function(){return this.$d.toISOString()},e.toString=function(){return this.$d.toUTCString()},t})(),St=G.prototype;v.prototype=St;[["$ms",et],["$s",R],["$m",N],["$H",W],["$W",Y],["$M",F],["$y",C],["$D",U]].forEach(function(t){St[t[1]]=function(e){return this.$g(e,t[0],t[1])}});v.extend=function(t,e){return t.$i||(t(e,G,v),t.$i=!0),v};v.locale=Z;v.isDayjs=it;v.unix=function(t){return v(t*1e3)};v.en=A[z];v.Ls=A;v.p={};var kt=function(e){return e.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,function(i,r,a){return r||a.slice(1)})},Pt={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},Xt=function(e,i){return e.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,function(r,a,s){var n=s&&s.toUpperCase();return a||i[s]||Pt[s]||kt(i[n])})},Bt=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,nt=/\d/,X=/\d\d/,zt=/\d{3}/,jt=/\d{4}/,w=/\d\d?/,Vt=/[+-]?\d+/,Zt=/[+-]\d\d:?(\d\d)?|Z/,B=/\d*[^-_:/,()\s\d]+/,L={},Dt=function(e){return e=+e,e+(e>68?1900:2e3)};function Gt(t){if(!t||t==="Z")return 0;var e=t.match(/([+-]|\d\d)/g),i=+(e[1]*60)+(+e[2]||0);return i===0?0:e[0]==="+"?-i:i}var _=function(e){return function(i){this[e]=+i}},ot=[Zt,function(t){var e=this.zone||(this.zone={});e.offset=Gt(t)}],Q=function(e){var i=L[e];return i&&(i.indexOf?i:i.s.concat(i.f))},ht=function(e,i){var r,a=L,s=a.meridiem;if(!s)r=e===(i?"pm":"PM");else for(var n=1;n<=24;n+=1)if(e.indexOf(s(n,0,i))>-1){r=n>12;break}return r},qt={A:[B,function(t){this.afternoon=ht(t,!1)}],a:[B,function(t){this.afternoon=ht(t,!0)}],Q:[nt,function(t){this.month=(t-1)*3+1}],S:[nt,function(t){this.milliseconds=+t*100}],SS:[X,function(t){this.milliseconds=+t*10}],SSS:[zt,function(t){this.milliseconds=+t}],s:[w,_("seconds")],ss:[w,_("seconds")],m:[w,_("minutes")],mm:[w,_("minutes")],H:[w,_("hours")],h:[w,_("hours")],HH:[w,_("hours")],hh:[w,_("hours")],D:[w,_("day")],DD:[X,_("day")],Do:[B,function(t){var e=L,i=e.ordinal,r=t.match(/\d+/);if(this.day=r[0],!!i)for(var a=1;a<=31;a+=1)i(a).replace(/\[|\]/g,"")===t&&(this.day=a)}],w:[w,_("week")],ww:[X,_("week")],M:[w,_("month")],MM:[X,_("month")],MMM:[B,function(t){var e=Q("months"),i=Q("monthsShort"),r=(i||e.map(function(a){return a.slice(0,3)})).indexOf(t)+1;if(r<1)throw new Error;this.month=r%12||r}],MMMM:[B,function(t){var e=Q("months"),i=e.indexOf(t)+1;if(i<1)throw new Error;this.month=i%12||i}],Y:[Vt,_("year")],YY:[X,function(t){this.year=Dt(t)}],YYYY:[jt,_("year")],Z:ot,ZZ:ot};function Jt(t){var e=t.afternoon;if(e!==void 0){var i=t.hours;e?i<12&&(t.hours+=12):i===12&&(t.hours=0),delete t.afternoon}}function Kt(t){t=Xt(t,L&&L.formats);for(var e=t.match(Bt),i=e.length,r=0;r<i;r+=1){var a=e[r],s=qt[a],n=s&&s[0],h=s&&s[1];h?e[r]={regex:n,parser:h}:e[r]=a.replace(/^\[|\]$/g,"")}return function(o){for(var d={},l=0,m=0;l<i;l+=1){var c=e[l];if(typeof c=="string")m+=c.length;else{var f=c.regex,$=c.parser,b=o.slice(m),M=f.exec(b),x=M[0];$.call(d,x),o=o.replace(x,"")}}return Jt(d),d}}var Qt=function(e,i,r,a){try{if(["x","X"].indexOf(i)>-1)return new Date((i==="X"?1e3:1)*e);var s=Kt(i),n=s(e),h=n.year,o=n.month,d=n.day,l=n.hours,m=n.minutes,c=n.seconds,f=n.milliseconds,$=n.zone,b=n.week,M=new Date,x=d||(!h&&!o?M.getDate():1),y=h||M.getFullYear(),S=0;h&&!o||(S=o>0?o-1:M.getMonth());var E=l||0,I=m||0,P=c||0,q=f||0;if($)return new Date(Date.UTC(y,S,x,E,I,P,q+$.offset*60*1e3));if(r)return new Date(Date.UTC(y,S,x,E,I,P,q));var j;return j=new Date(y,S,x,E,I,P,q),b&&(j=a(j).week(b).toDate()),j}catch{return new Date("")}};const te=(function(t,e,i){i.p.customParseFormat=!0,t&&t.parseTwoDigitYear&&(Dt=t.parseTwoDigitYear);var r=e.prototype,a=r.parse;r.parse=function(s){var n=s.date,h=s.utc,o=s.args;this.$u=h;var d=o[1];if(typeof d=="string"){var l=o[2]===!0,m=o[3]===!0,c=l||m,f=o[2];m&&(f=o[2]),L=this.$locale(),!l&&f&&(L=i.Ls[f]),this.$d=Qt(n,d,h,i),this.init(),f&&f!==!0&&(this.$L=this.locale(f).$L),c&&n!=this.format(d)&&(this.$d=new Date("")),L={}}else if(d instanceof Array)for(var $=d.length,b=1;b<=$;b+=1){o[1]=d[b-1];var M=i.apply(this,o);if(M.isValid()){this.$d=M.$d,this.$L=M.$L,this.init();break}b===$&&(this.$d=new Date(""))}else a.call(this,s)}});function ee(t,e){const i=e.prototype,r=i.parse;i.parse=function(a){const s=a.date,n=a.args[1];r.call(this,a);const h=this.year(),o=h>=1900&&h<2e3,d=typeof n=="string"&&n.includes("YYYY"),l=Array.isArray(n)&&typeof n[0]=="string"&&n[0].includes("YYYY"),m=d||l,c=typeof s=="string"&&!s.includes(`${h}`);o&&m&&c&&(this.$d.setFullYear(h-1900),this.init())}}var ie=Object.defineProperty,re=Object.getOwnPropertyDescriptor,g=(t,e,i,r)=>{for(var a=r>1?void 0:r?re(e,i):e,s=t.length-1,n;s>=0;s--)(n=t[s])&&(a=(r?n(e,i,a):n(a))||a);return r&&a&&ie(e,i,a),a};v.extend(te);v.extend(ee);const ae=180,se=40,ne=10,oe=125,he=30,dt="YYYY",de="no data",le=0,ce="item",lt=4,ue={linear:t=>t,logarithmic:t=>Math.log1p(t)},me=T`var(--histogramDateRangeSliderColor, #4B65FE)`,pe=T`var(--histogramDateRangeSelectedRangeColor, #DBE0FF)`,ge=T`var(--histogramDateRangeBarIncludedFill, #2C2C2C)`,fe=T`var(--histogramDateRangeActivityIndicator, #2C2C2C)`,ve=T`var(--histogramDateRangeBarExcludedFill, #CCCCCC)`,Se=T`var(--histogramDateRangeInputRowMargin, 0)`,De=T`var(--histogramDateRangeInputBorder, 0.5px solid #2C2C2C)`,$e=T`var(--histogramDateRangeInputWidth, 35px)`,Me=T`var(--histogramDateRangeInputFontSize, 1.2rem)`,be=T`var(--histogramDateRangeInputFontFamily, sans-serif)`,ct=T`var(--histogramDateRangeTooltipBackgroundColor, #2C2C2C)`,ut=T`var(--histogramDateRangeTooltipTextColor, #FFFFFF)`,ye=T`var(--histogramDateRangeTooltipFontSize, 1.1rem)`,xe=T`var(--histogramDateRangeTooltipFontFamily, sans-serif)`;let u=class extends Mt{constructor(){super(...arguments),this.width=ae,this.height=se,this.sliderWidth=ne,this.tooltipWidth=oe,this.tooltipHeight=he,this.updateDelay=le,this.dateFormat=dt,this.missingDataMessage=de,this.minDate="",this.maxDate="",this.disabled=!1,this.bins=[],this.updateWhileFocused=!1,this.binSnapping="none",this.tooltipLabel=ce,this.barScaling="logarithmic",this._tooltipOffsetX=0,this._tooltipOffsetY=0,this._isDragging=!1,this._isLoading=!1,this._minSelectedDate="",this._maxSelectedDate="",this._minDateMS=0,this._maxDateMS=0,this._dragOffset=0,this._histWidth=0,this._binWidth=0,this._histData=[],this._previousDateRange="",this._updateDeferredWhileFocused=!1,this.drag=t=>{t.preventDefault(),!this.disabled&&(this.setDragOffset(t),this._isDragging=!0,this.addListeners(),this.cancelPendingUpdateEvent())},this.drop=()=>{this._isDragging&&(this.removeListeners(),this.beginEmitUpdateProcess()),this._isDragging=!1},this.move=t=>{const e=this.getBoundingClientRect().x,i=t.clientX-e-this._dragOffset;this._currentSlider.id==="slider-min"?this.minSelectedDate=this.translatePositionToDate(this.validMinSliderX(i)):(this.maxSelectedDate=this.translatePositionToDate(this.validMaxSliderX(i)),this.getMSFromString(this.maxSelectedDate)>this._maxDateMS&&(this.maxSelectedDate=this.maxDate))}}updated(){this._tooltip&&!this._tooltipContent&&(this._tooltip.hidden=!0)}disconnectedCallback(){this.removeListeners(),super.disconnectedCallback()}willUpdate(t){(t.has("bins")||t.has("minDate")||t.has("maxDate")||t.has("minSelectedDate")||t.has("maxSelectedDate")||t.has("width")||t.has("height")||t.has("binSnapping")||t.has("barScaling"))&&this.handleDataUpdate()}handleDataUpdate(){this.hasBinData&&(this._histWidth=this.width-this.sliderWidth*2,this._minDateMS=this.snapTimestamp(this.getMSFromString(this.minDate)),this._maxDateMS=this.snapTimestamp(this.getMSFromString(this.maxDate)+this.snapInterval)+this.snapEndOffset,this._binWidth=this._histWidth/this._numBins,this._histData=this.calculateHistData(),this.minSelectedDate=this.minSelectedDate?this.minSelectedDate:this.minDate,this.maxSelectedDate=this.maxSelectedDate?this.maxSelectedDate:this.maxDate)}snapToNextSecond(t){return Math.ceil(t/1e3)*1e3}snapToMonth(t){const e=v(t),i=e.date()<16?0:1;return e.add(i,"month").date(1).hour(0).minute(0).second(0).millisecond(0).valueOf()}snapToYear(t){const e=v(t),i=e.month()<6?0:1;return e.add(i,"year").month(0).date(1).hour(0).minute(0).second(0).millisecond(0).valueOf()}snapTimestamp(t){switch(this.binSnapping){case"year":return this.snapToYear(t);case"month":return this.snapToMonth(t);default:return this.snapToNextSecond(t)}}get barScalingFunction(){return typeof this.barScaling=="string"?ue[this.barScaling]:this.barScaling}calculateHistData(){const{bins:t,height:e,dateRangeMS:i,_numBins:r,_minDateMS:a}=this,s=Math.min(...this.bins),n=Math.max(...this.bins),h=s===n?1:this.barScalingFunction(n),o=e/h,d=i/r;return t.map((l,m)=>{const c=this.snapTimestamp(m*d+a),f=this.formatDate(c),$=this.snapTimestamp((m+1)*d+a)+this.snapEndOffset,b=this.formatDate($),M=this.formatDate(c,this.tooltipDateFormat),x=this.formatDate($,this.tooltipDateFormat),y=M===x?M:`${M} - ${x}`;return{value:l,height:Math.floor(this.barScalingFunction(l)*o),binStart:f,binEnd:b,tooltip:y}})}get hasBinData(){return this._numBins>0}get _numBins(){return!this.bins||!this.bins.length?0:this.bins.length}get histogramLeftEdgeX(){return this.sliderWidth}get histogramRightEdgeX(){return this.width-this.sliderWidth}get snapInterval(){switch(this.binSnapping){case"year":return 31536e6;case"month":return 2592e6;default:return 0}}get snapEndOffset(){return this.binSnapping!=="none"&&this._numBins>1?-1:0}get tooltipDateFormat(){return this._tooltipDateFormat??this.dateFormat}set tooltipDateFormat(t){this._tooltipDateFormat=t}get loading(){return this._isLoading}set loading(t){this.disabled=t,this._isLoading=t}get minSelectedDate(){return this.formatDate(this.getMSFromString(this._minSelectedDate))}set minSelectedDate(t){if(!this._minSelectedDate){this._minSelectedDate=t;return}const e=this.getMSFromString(t),i=!Number.isNaN(e),r=e<=this.getMSFromString(this.maxSelectedDate);i&&r&&(this._minSelectedDate=this.formatDate(e)),this.requestUpdate()}get maxSelectedDate(){return this.formatDate(this.getMSFromString(this._maxSelectedDate))}set maxSelectedDate(t){if(!this._maxSelectedDate){this._maxSelectedDate=t;return}const e=this.getMSFromString(t),i=!Number.isNaN(e),r=e>=this.getMSFromString(this.minSelectedDate);i&&r&&(this._maxSelectedDate=this.formatDate(e)),this.requestUpdate()}get minSliderX(){const t=this.translateDateToPosition(this.minSelectedDate);return this.validMinSliderX(t)}get maxSliderX(){const t=this.snapTimestamp(this.getMSFromString(this.maxSelectedDate)+this.snapInterval),e=this.translateDateToPosition(this.formatDate(t));return this.validMaxSliderX(e)}get dateRangeMS(){return this._maxDateMS-this._minDateMS}showTooltip(t){if(this._isDragging||this.disabled)return;const e=t.currentTarget,i=e.x.baseVal.value+this.sliderWidth/2,r=e.dataset,a=`${this.tooltipLabel}${r.numItems!=="1"?"s":""}`,s=Number(r.numItems).toLocaleString(),n=2,o=9+this.tooltipHeight,d=this.getBoundingClientRect(),l=d.x+i,m=d.y;this._tooltipOffsetX=l-n+(this._binWidth-this.sliderWidth-this.tooltipWidth)/2+window.scrollX,this._tooltipOffsetY=m-o+window.scrollY,this._tooltipContent=O`
      ${s} ${a}<br />
      ${r.tooltip}
    `,this._tooltip.hidden=!1,this._tooltip.showPopover?.()}hideTooltip(){this._tooltipContent=void 0,this._tooltip.hidden=!0,this._tooltip.hidePopover?.()}validMinSliderX(t){const e=Math.min(this.translateDateToPosition(this.maxSelectedDate),this.histogramRightEdgeX);return t=this.clamp(t,this.histogramLeftEdgeX,e),Number.isNaN(t)||e<this.histogramLeftEdgeX?this.histogramLeftEdgeX:t}validMaxSliderX(t){const e=Math.max(this.histogramLeftEdgeX,this.translateDateToPosition(this.minSelectedDate));return t=this.clamp(t,e,this.histogramRightEdgeX),Number.isNaN(t)||e>this.histogramRightEdgeX?this.histogramRightEdgeX:t}addListeners(){window.addEventListener("pointermove",this.move),window.addEventListener("pointerup",this.drop),window.addEventListener("pointercancel",this.drop)}removeListeners(){window.removeEventListener("pointermove",this.move),window.removeEventListener("pointerup",this.drop),window.removeEventListener("pointercancel",this.drop)}beginEmitUpdateProcess(){this.cancelPendingUpdateEvent(),this._updateDeferredWhileFocused=!1,this._emitUpdatedEventTimer=setTimeout(()=>{if(this._emitUpdatedEventTimer=void 0,this.currentDateRangeString===this._previousDateRange)return;this._previousDateRange=this.currentDateRangeString;const t={detail:{minDate:this.minSelectedDate,maxDate:this.maxSelectedDate},bubbles:!0,composed:!0};this.dispatchEvent(new CustomEvent("histogramDateRangeUpdated",t))},this.updateDelay)}cancelPendingUpdateEvent(){return this._emitUpdatedEventTimer===void 0?!1:(clearTimeout(this._emitUpdatedEventTimer),this._emitUpdatedEventTimer=void 0,!0)}setDragOffset(t){this._currentSlider=t.currentTarget;const e=this._currentSlider.id==="slider-min"?this.minSliderX:this.maxSliderX,i=this.getBoundingClientRect().x;this._dragOffset=t.clientX-i-e}translatePositionToDate(t){const e=this.snapToNextSecond((t-this.sliderWidth)*this.dateRangeMS/this._histWidth);return this.formatDate(this._minDateMS+e)}translateDateToPosition(t){const e=this.getMSFromString(t);return this.sliderWidth+(e-this._minDateMS)*this._histWidth/this.dateRangeMS}clamp(t,e,i){return Math.min(Math.max(t,e),i)}handleInputFocus(){this.updateWhileFocused||(this._updateDeferredWhileFocused=this.cancelPendingUpdateEvent())}handleMinDateInput(t){const e=t.currentTarget,i=e.value!==this.minSelectedDate;i&&(this.minSelectedDate=e.value),(i||this._updateDeferredWhileFocused)&&this.beginEmitUpdateProcess()}handleMaxDateInput(t){const e=t.currentTarget,i=e.value!==this.maxSelectedDate;i&&(this.maxSelectedDate=e.value),(i||this._updateDeferredWhileFocused)&&this.beginEmitUpdateProcess()}handleKeyUp(t){if(t.key==="Enter"){const e=t.currentTarget;e.blur(),e.id==="date-min"?this.handleMinDateInput(t):e.id==="date-max"&&this.handleMaxDateInput(t)}}get currentDateRangeString(){return`${this.minSelectedDate}:${this.maxSelectedDate}`}getMSFromString(t){const e=typeof t=="string"?t:String(t);if((e.split(/(\d+)/).length-1)/2===1){const r=new Date(0,0);return r.setFullYear(Number(e)),r.getTime()}return v(e,[this.dateFormat,dt]).valueOf()}handleBarClick(t){const e=t.currentTarget.dataset,i=(this.getMSFromString(e.binStart)+this.getMSFromString(e.binEnd))/2,r=Math.abs(i-this.getMSFromString(this.minSelectedDate)),a=Math.abs(i-this.getMSFromString(this.maxSelectedDate));r<a?this.minSelectedDate=e.binStart:this.maxSelectedDate=e.binEnd,this.beginEmitUpdateProcess()}get minSliderTemplate(){const t=lt,e=`
            M${this.minSliderX},0
            h-${this.sliderWidth-t}
            q-${t},0 -${t},${t}
            v${this.height-t*2}
            q0,${t} ${t},${t}
            h${this.sliderWidth-t}
          `;return this.generateSliderSVG(this.minSliderX,"slider-min",e)}get maxSliderTemplate(){const t=lt,e=`
            M${this.maxSliderX},0
            h${this.sliderWidth-t}
            q${t},0 ${t},${t}
            v${this.height-t*2}
            q0,${t} -${t},${t}
            h-${this.sliderWidth-t}
          `;return this.generateSliderSVG(this.maxSliderX,"slider-max",e)}generateSliderSVG(t,e,i){const r=e==="slider-min"?1:-1,a=bt({slider:!0,draggable:!this.disabled,dragging:this._isDragging});return J`
    <svg
      id=${e}
      class=${a}
      @pointerdown=${this.drag}
    >
      <path d="${i} z" fill="${me}" />
      <rect
        x="${t-this.sliderWidth*r+this.sliderWidth*.4*r}"
        y="${this.height/3}"
        width="1"
        height="${this.height/3}"
        fill="white"
      />
      <rect
        x="${t-this.sliderWidth*r+this.sliderWidth*.6*r}"
        y="${this.height/3}"
        width="1"
        height="${this.height/3}"
        fill="white"
      />
    </svg>
    `}get selectedRangeTemplate(){return J`
      <rect
        x="${this.minSliderX}"
        y="0"
        width="${this.maxSliderX-this.minSliderX}"
        height="${this.height}"
        fill="${pe}"
      />`}get histogramTemplate(){const t=this._histWidth/this._numBins,e=t-1;let i=this.sliderWidth;return this._histData.map(r=>{const{minSelectedDate:a,maxSelectedDate:s}=this,n=r.height,h=this.isBefore(r.binEnd,a),o=this.isAfter(r.binStart,s),d=h||o?ve:ge,l=`stroke-dasharray: 0 ${e} ${n} ${e} 0 ${n}`,m=J`
        <rect
          class="bar-pointer-target"
          x=${i}
          y="0"
          width=${e}
          height=${this.height}
          @pointerenter=${this.showTooltip}
          @pointerleave=${this.hideTooltip}
          @click=${this.handleBarClick}
          fill="transparent"
          data-num-items=${r.value}
          data-bin-start=${r.binStart}
          data-bin-end=${r.binEnd}
          data-tooltip=${r.tooltip}
        />
        <rect
          class="bar"
          style=${l}
          x=${i}
          y=${this.height-n}
          width=${e}
          height=${n}
          fill=${d}
        />`;return i+=t,m})}isBefore(t,e){const i=this.getMSFromString(t),r=this.getMSFromString(e);return i<r}isAfter(t,e){const i=this.getMSFromString(t),r=this.getMSFromString(e);return i>r}formatDate(t,e=this.dateFormat){if(Number.isNaN(t))return"";const i=v(t);return i.year()<1e3?i.year(199999).format(e).replace(/199999/g,i.year().toString()):i.format(e)}get minInputTemplate(){return O`
      <input
        id="date-min"
        placeholder=${this.dateFormat}
        type="text"
        @focus=${this.handleInputFocus}
        @blur=${this.handleMinDateInput}
        @keyup=${this.handleKeyUp}
        .value=${rt(this.minSelectedDate)}
        ?disabled=${this.disabled}
      />
    `}get maxInputTemplate(){return O`
      <input
        id="date-max"
        placeholder=${this.dateFormat}
        type="text"
        @focus=${this.handleInputFocus}
        @blur=${this.handleMaxDateInput}
        @keyup=${this.handleKeyUp}
        .value=${rt(this.maxSelectedDate)}
        ?disabled=${this.disabled}
      />
    `}get minLabelTemplate(){return O`<label for="date-min" class="sr-only">Minimum date:</label>`}get maxLabelTemplate(){return O`<label for="date-max" class="sr-only">Maximum date:</label>`}get tooltipTemplate(){const t=_t({width:`${this.tooltipWidth}px`,height:`${this.tooltipHeight}px`,top:`${this._tooltipOffsetY}px`,left:`${this._tooltipOffsetX}px`});return O`
      <div id="tooltip" style=${t} popover>${this._tooltipContent}</div>
    `}get histogramAccessibilityTemplate(){let t="";this.minSelectedDate&&this.maxSelectedDate?t=` from ${this.minSelectedDate} to ${this.maxSelectedDate}`:this.minSelectedDate?t=` from ${this.minSelectedDate}`:this.maxSelectedDate&&(t=` up to ${this.maxSelectedDate}`);const e=`Filter results for dates${t}`,i=`This histogram shows the distribution of dates${t}`;return O`<title id="histogram-title">${e}</title
      ><desc id="histogram-desc">${i}</desc>`}get noDataTemplate(){return O`
      <div class="missing-data-message">${this.missingDataMessage}</div>
    `}get activityIndicatorTemplate(){return this.loading?O`
      <ia-status-indicator mode="loading" ?hideDots=${!0}>
      </ia-status-indicator>
    `:yt}render(){return this.hasBinData?O`
      <div
        id="container"
        class="
          noselect
          ${this._isDragging?"dragging":""}
        "
        style="width: ${this.width}px"
      >
        ${this.activityIndicatorTemplate} ${this.tooltipTemplate}
        <div
          class="inner-container
          ${this.disabled?"disabled":""}"
        >
          <svg
            width="${this.width}"
            height="${this.height}"
            aria-labelledby="histogram-title histogram-desc"
            @pointerleave="${this.drop}"
          >
            ${this.histogramAccessibilityTemplate} ${this.selectedRangeTemplate}
            <svg id="histogram">${this.histogramTemplate}</svg>
            ${this.minSliderTemplate} ${this.maxSliderTemplate}
          </svg>
          <div id="inputs">
            ${this.minLabelTemplate} ${this.minInputTemplate}
            <div class="dash">-</div>
            ${this.maxLabelTemplate} ${this.maxInputTemplate}
            <slot name="inputs-right-side"></slot>
          </div>
        </div>
      </div>
    `:this.noDataTemplate}};u.styles=T`
    .missing-data-message {
      text-align: center;
    }
    #container {
      margin: 0;
      touch-action: none;
      position: relative;
    }
    .disabled {
      opacity: 0.3;
    }
    ia-status-indicator {
      position: absolute;
      left: calc(50% - 10px);
      top: 10px;
      --icon-width: 20px;
      --loading-ring-color--: ${fe};
    }

    /* prevent selection from interfering with tooltip, especially on mobile */
    /* https://stackoverflow.com/a/4407335/1163042 */
    .noselect {
      -webkit-touch-callout: none; /* iOS Safari */
      -webkit-user-select: none; /* Safari */
      -moz-user-select: none; /* Old versions of Firefox */
      -ms-user-select: none; /* Internet Explorer/Edge */
      user-select: none; /* current Chrome, Edge, Opera and Firefox */
    }
    .bar,
    .bar-pointer-target {
      /* create a transparent border around the hist bars to prevent "gaps" and
      flickering when moving around between bars. this also helps with handling
      clicks on the bars, preventing users from being able to click in between
      bars */
      stroke: rgba(0, 0, 0, 0);
      /* ensure transparent stroke wide enough to cover gap between bars */
      stroke-width: 2px;
    }
    .bar {
      /* ensure the bar's pointer target receives events, not the bar itself */
      pointer-events: none;
    }
    .bar-pointer-target:hover + .bar {
      /* highlight currently hovered bar */
      fill-opacity: 0.7;
    }
    .disabled .bar-pointer-target:hover + .bar {
      /* ensure no visual hover interaction when disabled */
      fill-opacity: 1;
    }
    /****** histogram ********/
    #tooltip {
      position: absolute;
      background: ${ct};
      margin: 0;
      border: 0;
      color: ${ut};
      text-align: center;
      border-radius: 3px;
      padding: 2px;
      font-size: ${ye};
      font-family: ${xe};
      touch-action: none;
      pointer-events: none;
      overflow: visible;
    }
    #tooltip:after {
      content: '';
      position: absolute;
      margin-left: -5px;
      top: 100%;
      left: 50%;
      /* arrow */
      border: 5px solid ${ut};
      border-color: ${ct} transparent transparent
        transparent;
    }
    /****** slider ********/
    .slider {
      shape-rendering: crispEdges; /* So the slider doesn't get blurry if dragged between pixels */
    }
    .draggable:hover {
      cursor: grab;
    }
    .dragging {
      cursor: grabbing !important;
    }
    /****** inputs ********/
    #inputs {
      display: flex;
      justify-content: center;
      margin: ${Se};
    }
    #inputs .dash {
      position: relative;
      bottom: -1px;
      align-self: center; /* Otherwise the dash sticks to the top while the inputs grow */
    }
    input {
      width: ${$e};
      margin: 0 3px;
      border: ${De};
      border-radius: 2px !important;
      text-align: center;
      font-size: ${Me};
      font-family: ${be};
    }
    .sr-only {
      position: absolute !important;
      width: 1px !important;
      height: 1px !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      overflow: hidden !important;
      white-space: nowrap !important;
      clip: rect(1px, 1px, 1px, 1px) !important;
      -webkit-clip-path: inset(50%) !important;
      clip-path: inset(50%) !important;
    }
  `;g([D({type:Number})],u.prototype,"width",2);g([D({type:Number})],u.prototype,"height",2);g([D({type:Number})],u.prototype,"sliderWidth",2);g([D({type:Number})],u.prototype,"tooltipWidth",2);g([D({type:Number})],u.prototype,"tooltipHeight",2);g([D({type:Number})],u.prototype,"updateDelay",2);g([D({type:String})],u.prototype,"dateFormat",2);g([D({type:String})],u.prototype,"missingDataMessage",2);g([D({type:String})],u.prototype,"minDate",2);g([D({type:String})],u.prototype,"maxDate",2);g([D({type:Boolean})],u.prototype,"disabled",2);g([D({type:Array})],u.prototype,"bins",2);g([D({type:Boolean})],u.prototype,"updateWhileFocused",2);g([D({type:String})],u.prototype,"binSnapping",2);g([D({type:String})],u.prototype,"tooltipLabel",2);g([D({type:String})],u.prototype,"barScaling",2);g([k()],u.prototype,"_tooltipOffsetX",2);g([k()],u.prototype,"_tooltipOffsetY",2);g([k()],u.prototype,"_tooltipContent",2);g([k()],u.prototype,"_tooltipDateFormat",2);g([k()],u.prototype,"_isDragging",2);g([k()],u.prototype,"_isLoading",2);g([$t("#tooltip")],u.prototype,"_tooltip",2);g([D({type:String})],u.prototype,"tooltipDateFormat",1);g([D({type:Boolean})],u.prototype,"loading",1);g([D()],u.prototype,"minSelectedDate",1);g([D()],u.prototype,"maxSelectedDate",1);u=g([xt("ia-histogram-date-range")],u);export{u as IAHistogramDateRange};
