import{m as y,b as p,r as M,n as f,e as At,c as Lt,i as xt,A as k,q as kr,s as _e,l as Ct,a as Ot}from"./index-Cv9MPoxc.js";import{r as pi}from"./query-all-_iz04gkS.js";import{l as Dt}from"./localized-decorator-DfB8vvty.js";import"./ia-button-DpHD44nS.js";import{o as mi}from"./if-defined-Bm90UudM.js";import{Review as vi}from"./index-B5Q-AFxC.js";function mr(r){return new Promise(t=>setTimeout(t,r))}class St{constructor(t){this.maxRetries=2,this.transientStatusCodes=new Set([408,429,500,502,503,504,522]),t?.maxRetries!==void 0&&(this.maxRetries=t.maxRetries),t?.transientStatusCodes!==void 0&&(this.transientStatusCodes=t.transientStatusCodes)}shouldRetry(t,i){return t===null||i>this.maxRetries?!1:this.transientStatusCodes.has(t.status)}retryDelay(t,i){const a=i?.headers.get("Retry-After");if(a){const o=parseInt(a,10);if(!isNaN(o))return o*1e3}return Math.min(500*2**t,1e4)}}St.shared=new St;class _t{shouldRetry(){return!1}retryDelay(){return null}}_t.shared=new _t;class kt{}kt.default=St.shared;kt.noRetry=_t.shared;const Ir=r=>{if(r)return"requestInit"in r||"retryConfig"in r||"includeCsrfToken"in r?r:{requestInit:r}};class gi{constructor(t){this.retryConfig=kt.default,this.eventCategory="offshootFetchRetry",t?.analyticsHandler&&(this.analyticsHandler=t.analyticsHandler),t?.retryConfig&&(this.retryConfig=t.retryConfig)}async fetchRetry(t,i){const a=Ir(i);return await this.doFetchRetry(t,0,a)}async doFetchRetry(t,i,a){var o,u;const d=typeof t=="string"?t:t.url;try{const v=await fetch(t,a?.requestInit);if(v.ok)return v;v.status>=400&&v.status<600&&this.log4xx5xxResponse(v);const b=(o=a?.retryConfig)!==null&&o!==void 0?o:this.retryConfig;if(b.shouldRetry(v,i)){const D=b.retryDelay(i,v);if(D!==null)return await mr(D),this.logRetryEvent(d,i,v.statusText,v.status),this.doFetchRetry(t,i+1,a)}return this.logFailureEvent(d,v.status),v}catch(v){if(this.isContentBlockerError(v))throw this.logContentBlockingEvent(d,v),v;const b=(u=a?.retryConfig)!==null&&u!==void 0?u:this.retryConfig;if(b.shouldRetry(null,i)){const D=b.retryDelay(i);if(D!==null)return await mr(D),this.logRetryEvent(d,i,v,v),this.doFetchRetry(t,i+1,a)}throw this.logFailureEvent(d,v),v}}isContentBlockerError(t){return t instanceof TypeError?t.message.toLowerCase().includes("content blocker"):!1}logRetryEvent(t,i,a,o){var u;(u=this.analyticsHandler)===null||u===void 0||u.sendEvent({category:this.eventCategory,action:"retryingFetch",label:`retryNumber: ${i}, code: ${o}, status: ${a}, url: ${t}`})}logFailureEvent(t,i){var a;(a=this.analyticsHandler)===null||a===void 0||a.sendEvent({category:this.eventCategory,action:"fetchFailed",label:`error: ${i}, url: ${t}`})}log4xx5xxResponse(t){var i;const a=t.status;(i=this.analyticsHandler)===null||i===void 0||i.sendEvent({category:this.eventCategory,action:`status${a}Response`,label:`url: ${t.url}`})}logContentBlockingEvent(t,i){var a;(a=this.analyticsHandler)===null||a===void 0||a.sendEvent({category:this.eventCategory,action:"contentBlockerDetectedNotRetrying",label:`error: ${i}, url: ${t}`})}}const yi=new Set(["POST","PUT","DELETE","PATCH"]);class It{constructor(t){this.apiBaseUrl="",this.fetchRetrier=new gi,t?.apiBaseUrl?this.apiBaseUrl=t.apiBaseUrl:t?.iaApiBaseUrl&&(this.apiBaseUrl=t.iaApiBaseUrl),t?.fetchRetrier&&(this.fetchRetrier=t.fetchRetrier),t?.searchParams?this.searchParams=t.searchParams:this.searchParams=window.location.search,t?.getCsrfToken&&(this.getCsrfToken=t.getCsrfToken)}async fetch(t,i){let a=t;if(new URLSearchParams(this.searchParams).get("reCache")==="1"){const d=typeof t=="string"?t:t.url;a=this.addSearchParams(d,{reCache:"1"})}const u=await this.withCsrfToken(a,i);return this.fetchRetrier.fetchRetry(a,u)}async fetchApiResponse(t,i){const a={};i?.includeCredentials&&(a.credentials="include"),i?.method&&(a.method=i.method),i?.body&&(a.body=i.body);const o=new Headers({Accept:"application/json"});i?.headers&&new Headers(i.headers).forEach((b,z)=>{o.set(z,b)}),a.headers=o;const u=i?.queryParams?this.addSearchParams(t,i.queryParams):t;return await(await this.fetch(u,{requestInit:a,retryConfig:i?.retryConfig,includeCsrfToken:i?.includeCsrfToken})).json()}async fetchApiPathResponse(t,i){const a=`${this.apiBaseUrl}${t}`;return this.fetchApiResponse(a,i)}async fetchIAApiResponse(t,i){return this.fetchApiPathResponse(t,i)}async withCsrfToken(t,i){var a,o,u,d;if(!this.getCsrfToken)return i;const v=(a=Ir(i))!==null&&a!==void 0?a:{};if(!v.includeCsrfToken)return i;const b=(o=v.requestInit)!==null&&o!==void 0?o:{},z=((d=(u=b.method)!==null&&u!==void 0?u:typeof t!="string"?t.method:void 0)!==null&&d!==void 0?d:"GET").toUpperCase();if(!yi.has(z))return i;const D=new Headers(b.headers);return D.has("X-CSRF-Token")?i:(D.set("X-CSRF-Token",await this.getCsrfToken()),{...v,requestInit:{...b,headers:D}})}addSearchParams(t,i){const a=t.indexOf("#"),o=a===-1?"":t.slice(a),u=a===-1?t:t.slice(0,a),d=u.indexOf("?"),v=d===-1?u:u.slice(0,d),b=new URLSearchParams(d===-1?"":u.slice(d+1)),z=It.asSearchParams(i),D=new Set;z.forEach((Pe,Q)=>{D.has(Q)||(D.add(Q),b.delete(Q))}),z.forEach((Pe,Q)=>{b.append(Q,Pe)});const X=b.toString();return`${v}${X?`?${X}`:""}${o}`}static asSearchParams(t){if(t instanceof URLSearchParams)return t;const i=new URLSearchParams;return Object.entries(t).forEach(([a,o])=>{o!=null&&i.append(a,String(o))}),i}}class Pr extends It{constructor(t){var i;const a={...t};a.iaApiBaseUrl=(i=t?.iaApiBaseUrl)!==null&&i!==void 0?i:"https://archive.org",super(a)}}const wi="/write-review.php",bi="/edit-reviews.php";class Ti{constructor(t){this.fetchHandler=t?.fetchHandler??new Pr,this.baseHost=t?.baseHost??"https://archive.org",this.submitPath=t?.submitPath??wi,this.deletePath=t?.deletePath??bi,this.deleteMethod=t?.deleteMethod??"POST"}async submitReview(t){const i=new URLSearchParams;return i.append("identifier",t.identifier),i.append("field_reviewtitle",t.title),i.append("field_reviewbody",t.body),i.append("field_stars",t.stars??"0"),t.recaptchaToken&&i.append("g-recaptcha-response",t.recaptchaToken),i.append("submitter","review-form"),this.request(`${this.baseHost}${this.submitPath}`,{method:"POST",body:i})}async deleteReview(t){const i=new URLSearchParams;i.append("identifier",t.identifier),i.append("deleteReviewer",t.reviewer),t.reviewerItemname&&i.append("deleteReviewerItemname",t.reviewerItemname);const a=`${this.baseHost}${this.deletePath}?${i.toString()}`;return this.request(a,{method:this.deleteMethod})}async request(t,i){try{const a=await this.fetchHandler.fetch(t,{requestInit:{method:i.method,body:i.body,credentials:"include"},includeCsrfToken:!0});return await this.parseResult(a)}catch(a){return console.error("Review request failed",a),{success:!1,error:this.genericError}}}async parseResult(t){let i;try{i=await t.json()}catch{i=void 0}return t.ok?!i||i.success?{success:!0}:{success:!1,error:i.error??this.genericError}:{success:!1,error:i?.error??this.genericError}}get genericError(){return y("Sorry, something went wrong. Please try again later.")}}function Si(r){return!!(r.token||r.endpointPath||r.fetchHandler)}class _i{constructor(t){this.token=t.token??"",this.submitUrl=`${t.baseHost}${t.endpointPath??"/write-review.php"}`,this.deleteUrl=`${t.baseHost}/edit-reviews.php`,this.fetchHandler=t.fetchHandler??new Pr}async submitReview(t){const i=new URLSearchParams;t.recaptchaToken&&i.append("g-recaptcha-response",t.recaptchaToken),i.append("field_stars",t.stars??"0"),i.append("field_reviewtitle",t.title),i.append("field_reviewbody",t.body),i.append("field_reviewtoken",this.token),t.identifier&&i.append("identifier",t.identifier),i.append("submitter","review-form");try{const a=await this.fetchHandler.fetchApiResponse(this.submitUrl,{method:"POST",includeCredentials:!0,body:i});return a?.success===!0?{success:!0}:{success:!1,error:a?.error}}catch(a){return console.error("Review request failed",a),{success:!1}}}async deleteReview(t){const i=new URLSearchParams({identifier:t.identifier,deleteReviewer:t.reviewer,deleteReviewerItemname:t.reviewerItemname??"",csrf_token:this.token});try{const a=await fetch(`${this.deleteUrl}?${i}`,{method:"POST"});if(!a.ok)throw new Error(`Delete failed: ${a.status}`);return{success:!0}}catch(a){return console.error("Review request failed",a),{success:!1}}}}function Pt(r){return new _i(r)}const Ei="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%232C2C2C'%20/%3e%3c/svg%3e";function vr(r=""){if(r.length<=40)return r;const i=r.substring(0,40)+"...";return p`<span title="${r}">${i}</span>`}function gr(r,t){(t==null||t>r.length)&&(t=r.length);for(var i=0,a=Array(t);i<t;i++)a[i]=r[i];return a}function Ri(r){if(Array.isArray(r))return r}function Ai(r,t){var i=r==null?null:typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(i!=null){var a,o,u,d,v=[],b=!0,z=!1;try{if(u=(i=i.call(r)).next,t!==0)for(;!(b=(a=u.call(i)).done)&&(v.push(a.value),v.length!==t);b=!0);}catch(D){z=!0,o=D}finally{try{if(!b&&i.return!=null&&(d=i.return(),Object(d)!==d))return}finally{if(z)throw o}}return v}}function Li(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function xi(r,t){return Ri(r)||Ai(r,t)||Ci(r,t)||Li()}function Ci(r,t){if(r){if(typeof r=="string")return gr(r,t);var i={}.toString.call(r).slice(8,-1);return i==="Object"&&r.constructor&&(i=r.constructor.name),i==="Map"||i==="Set"?Array.from(r):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?gr(r,t):void 0}}const Mr=Object.entries,yr=Object.setPrototypeOf,Oi=Object.isFrozen,Di=Object.getPrototypeOf,ki=Object.getOwnPropertyDescriptor;let I=Object.freeze,P=Object.seal,Se=Object.create,$r=typeof Reflect<"u"&&Reflect,Et=$r.apply,Rt=$r.construct;I||(I=function(t){return t});P||(P=function(t){return t});Et||(Et=function(t,i){for(var a=arguments.length,o=new Array(a>2?a-2:0),u=2;u<a;u++)o[u-2]=arguments[u];return t.apply(i,o)});Rt||(Rt=function(t){for(var i=arguments.length,a=new Array(i>1?i-1:0),o=1;o<i;o++)a[o-1]=arguments[o];return new t(...a)});const ce=O(Array.prototype.forEach),Ii=O(Array.prototype.lastIndexOf),wr=O(Array.prototype.pop),Oe=O(Array.prototype.push),Pi=O(Array.prototype.splice),Ee=Array.isArray,Ie=O(String.prototype.toLowerCase),vt=O(String.prototype.toString),br=O(String.prototype.match),De=O(String.prototype.replace),Tr=O(String.prototype.indexOf),Mi=O(String.prototype.trim),$i=O(Number.prototype.toString),Ni=O(Boolean.prototype.toString),Sr=typeof BigInt>"u"?null:O(BigInt.prototype.toString),_r=typeof Symbol>"u"?null:O(Symbol.prototype.toString),F=O(Object.prototype.hasOwnProperty),ke=O(Object.prototype.toString),$=O(RegExp.prototype.test),re=Ui(TypeError);function O(r){return function(t){t instanceof RegExp&&(t.lastIndex=0);for(var i=arguments.length,a=new Array(i>1?i-1:0),o=1;o<i;o++)a[o-1]=arguments[o];return Et(r,t,a)}}function Ui(r){return function(){for(var t=arguments.length,i=new Array(t),a=0;a<t;a++)i[a]=arguments[a];return Rt(r,i)}}function w(r,t){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Ie;if(yr&&yr(r,null),!Ee(t))return r;let a=t.length;for(;a--;){let o=t[a];if(typeof o=="string"){const u=i(o);u!==o&&(Oi(t)||(t[a]=u),o=u)}r[o]=!0}return r}function Hi(r){for(let t=0;t<r.length;t++)F(r,t)||(r[t]=null);return r}function W(r){const t=Se(null);for(const a of Mr(r)){var i=xi(a,2);const o=i[0],u=i[1];F(r,o)&&(Ee(u)?t[o]=Hi(u):u&&typeof u=="object"&&u.constructor===Object?t[o]=W(u):t[o]=u)}return t}function Fi(r){switch(typeof r){case"string":return r;case"number":return $i(r);case"boolean":return Ni(r);case"bigint":return Sr?Sr(r):"0";case"symbol":return _r?_r(r):"Symbol()";case"undefined":return ke(r);case"function":case"object":{if(r===null)return ke(r);const t=r,i=q(t,"toString");if(typeof i=="function"){const a=i(t);return typeof a=="string"?a:ke(a)}return ke(r)}default:return ke(r)}}function q(r,t){for(;r!==null;){const a=ki(r,t);if(a){if(a.get)return O(a.get);if(typeof a.value=="function")return O(a.value)}r=Di(r)}function i(){return null}return i}function Bi(r){try{return $(r,""),!0}catch{return!1}}const Er=I(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),gt=I(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),yt=I(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),zi=I(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),wt=I(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),ji=I(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Rr=I(["#text"]),Ar=I(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),bt=I(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Lr=I(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ve=I(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Gi=P(/{{[\w\W]*|^[\w\W]*}}/g),Wi=P(/<%[\w\W]*|^[\w\W]*%>/g),Yi=P(/\${[\w\W]*/g),qi=P(/^data-[\-\w.\u00B7-\uFFFF]+$/),Xi=P(/^aria-[\-\w]+$/),xr=P(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Vi=P(/^(?:\w+script|data):/i),Ki=P(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Zi=P(/^html$/i),Qi=P(/^[a-z][.\w]*(-[.\w]+)+$/i),Cr=P(/<[/\w!]/g),Or=P(/<[/\w]/g),Ji=P(/<\/no(script|embed|frames)/i),en=P(/\/>/i),G={element:1,attribute:2,text:3,cdataSection:4,entityReference:5,entityNode:6,processingInstruction:7,comment:8,document:9,documentType:10,documentFragment:11,notation:12},Nr=["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"],tn=I(w({},Nr)),rn=(function(){const r={};return ce(Nr,t=>{r[t]=P(new RegExp("</"+t+"(?=[\\t\\n\\f\\r />])","i"))}),I(r)})(),nn=function(){return typeof window>"u"?null:window},an=function(t,i){if(typeof t!="object"||typeof t.createPolicy!="function")return null;let a=null;const o="data-tt-policy-suffix";i&&i.hasAttribute(o)&&(a=i.getAttribute(o));const u="dompurify"+(a?"#"+a:"");try{return t.createPolicy(u,{createHTML(d){return d},createScriptURL(d){return d}})}catch{return console.warn("TrustedTypes policy "+u+" could not be created."),null}},Dr=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},ie=function(t,i,a,o){return F(t,i)&&Ee(t[i])?w(o.base?W(o.base):{},t[i],o.transform):a},Tt=function(t,i,a){const o=F(t,i)?t[i]:void 0;return o&&typeof o=="object"?W(o):a()};function Ur(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:nn();const t=l=>Ur(l);if(t.version="3.4.16",t.removed=[],!r||!r.document||r.document.nodeType!==G.document||!r.Element)return t.isSupported=!1,t;let i=r.document;const a=i,o=a.currentScript;r.DocumentFragment;const u=r.HTMLTemplateElement,d=r.Node,v=r.Element,b=r.NodeFilter;r.NamedNodeMap===void 0&&(r.NamedNodeMap||r.MozNamedAttrMap),r.HTMLFormElement;const z=r.DOMParser,D=r.trustedTypes,X=v.prototype,Pe=q(X,"cloneNode"),Q=q(X,"remove"),Mt=q(X,"removeAttributeNode"),Hr=q(X,"nextSibling"),ue=q(X,"childNodes"),he=q(X,"parentNode"),$t=q(X,"shadowRoot"),Ze=q(X,"attributes"),ne=d&&d.prototype?q(d.prototype,"nodeType"):null,de=d&&d.prototype?q(d.prototype,"nodeName"):null,Me=d&&d.prototype?q(d.prototype,"ownerDocument"):null,Re=function(e){return ne?ne(e):e.nodeType},Qe=function(e){return de?de(e):e.nodeName};if(typeof u=="function"){const l=i.createElement("template");l.content&&l.content.ownerDocument&&(i=l.content.ownerDocument)}let H,ae="",Je,Nt=!1,Ae=0;const Ut=function(){if(Ae>0)throw re('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},fe=function(e){Ut(),Ae++;try{return H.createHTML(e)}finally{Ae--}},Fr=function(e){Ut(),Ae++;try{return H.createScriptURL(e)}finally{Ae--}},Br=function(){return Nt||(Je=an(D,o),Nt=!0),Je},$e=i,et=$e.implementation,Ht=$e.createNodeIterator,zr=$e.createDocumentFragment,jr=$e.getElementsByTagName,Gr=a.importNode;let E=Dr();t.isSupported=typeof Mr=="function"&&typeof he=="function"&&et&&et.createHTMLDocument!==void 0;const Wr=Gi,Yr=Wi,qr=Yi,Xr=qi,Vr=Xi,Kr=Vi,Ft=Ki,Zr=Qi;let Bt=xr,R=null;const tt=w({},[...Er,...gt,...yt,...wt,...Rr]);let A=null;const rt=w({},[...Ar,...bt,...Lr,...Ve]);let V=Object.seal(Se(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),Le=null,zt=null;const J=Object.seal(Se(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let jt=!0,it=!0,Gt=!1,Wt=!0,ee=!1,se=!0,oe=!1,nt=!1,Ne=null,Ue=null,at=!1,pe=!1,He=!1,Fe=!1,Yt=!0,qt=!1;const Xt="user-content-";let st=!0,ot=!1,me={},ve=null;const Vt=w({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let Kt=null;const Zt=w({},["audio","video","img","source","image","track"]);let Qt=null;const Jt=w({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Be="http://www.w3.org/1998/Math/MathML",ze="http://www.w3.org/2000/svg",K="http://www.w3.org/1999/xhtml";let ge=K,lt=!1,ct=null;const Qr=w({},[Be,ze,K],vt),er=I(["mi","mo","mn","ms","mtext"]);let ut=w({},er);const tr=I(["annotation-xml"]);let ht=w({},tr);const Jr=w({},["title","style","font","a","script"]);let xe=null;const ei=["application/xhtml+xml","text/html"],ti="text/html";let C=null,ye=null;const ri=i.createElement("form"),rr=function(e){return e instanceof RegExp||e instanceof Function},dt=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(ye&&ye===e)return;(!e||typeof e!="object")&&(e={}),e=W(e),xe=ei.indexOf(e.PARSER_MEDIA_TYPE)===-1?ti:e.PARSER_MEDIA_TYPE,C=xe==="application/xhtml+xml"?vt:Ie,R=ie(e,"ALLOWED_TAGS",tt,{transform:C}),A=ie(e,"ALLOWED_ATTR",rt,{transform:C}),ct=ie(e,"ALLOWED_NAMESPACES",Qr,{transform:vt}),Qt=ie(e,"ADD_URI_SAFE_ATTR",Jt,{transform:C,base:Jt}),Kt=ie(e,"ADD_DATA_URI_TAGS",Zt,{transform:C,base:Zt}),ve=ie(e,"FORBID_CONTENTS",Vt,{transform:C}),Le=ie(e,"FORBID_TAGS",W({}),{transform:C}),zt=ie(e,"FORBID_ATTR",W({}),{transform:C}),me=F(e,"USE_PROFILES")?e.USE_PROFILES&&typeof e.USE_PROFILES=="object"?W(e.USE_PROFILES):e.USE_PROFILES:!1,jt=e.ALLOW_ARIA_ATTR!==!1,it=e.ALLOW_DATA_ATTR!==!1,Gt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Wt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,ee=e.SAFE_FOR_TEMPLATES||!1,se=e.SAFE_FOR_XML!==!1,oe=e.WHOLE_DOCUMENT||!1,pe=e.RETURN_DOM||!1,He=e.RETURN_DOM_FRAGMENT||!1,Fe=e.RETURN_TRUSTED_TYPE||!1,at=e.FORCE_BODY||!1,Yt=e.SANITIZE_DOM!==!1,qt=e.SANITIZE_NAMED_PROPS||!1,st=e.KEEP_CONTENT!==!1,ot=e.IN_PLACE||!1,Bt=Bi(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:xr,ge=typeof e.NAMESPACE=="string"?e.NAMESPACE:K,ut=Tt(e,"MATHML_TEXT_INTEGRATION_POINTS",()=>w({},er)),ht=Tt(e,"HTML_INTEGRATION_POINTS",()=>w({},tr));const n=Tt(e,"CUSTOM_ELEMENT_HANDLING",()=>Se(null));if(V=Se(null),F(n,"tagNameCheck")&&rr(n.tagNameCheck)&&(V.tagNameCheck=n.tagNameCheck),F(n,"attributeNameCheck")&&rr(n.attributeNameCheck)&&(V.attributeNameCheck=n.attributeNameCheck),F(n,"allowCustomizedBuiltInElements")&&typeof n.allowCustomizedBuiltInElements=="boolean"&&(V.allowCustomizedBuiltInElements=n.allowCustomizedBuiltInElements),P(V),ee&&(it=!1),He&&(pe=!0),me&&(R=w({},Rr),A=Se(null),me.html===!0&&(w(R,Er),w(A,Ar)),me.svg===!0&&(w(R,gt),w(A,bt),w(A,Ve)),me.svgFilters===!0&&(w(R,yt),w(A,bt),w(A,Ve)),me.mathMl===!0&&(w(R,wt),w(A,Lr),w(A,Ve))),J.tagCheck=null,J.attributeCheck=null,F(e,"ADD_TAGS")&&(typeof e.ADD_TAGS=="function"?J.tagCheck=e.ADD_TAGS:Ee(e.ADD_TAGS)&&(R===tt&&(R=W(R)),w(R,e.ADD_TAGS,C))),F(e,"ADD_ATTR")&&(typeof e.ADD_ATTR=="function"?J.attributeCheck=e.ADD_ATTR:Ee(e.ADD_ATTR)&&(A===rt&&(A=W(A)),w(A,e.ADD_ATTR,C))),F(e,"ADD_FORBID_CONTENTS")&&Ee(e.ADD_FORBID_CONTENTS)&&(ve===Vt&&(ve=W(ve)),w(ve,e.ADD_FORBID_CONTENTS,C)),st&&(R["#text"]=!0),oe&&w(R,["html","head","body"]),R.table&&(w(R,["tbody"]),delete Le.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!="function")throw re('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw re('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const s=H;H=e.TRUSTED_TYPES_POLICY;try{ae=fe("")}catch(c){throw H=s,c}}else e.TRUSTED_TYPES_POLICY===null?(H=void 0,ae=""):(H===void 0&&(H=Br()),H&&typeof ae=="string"&&(ae=fe("")));I&&I(e),ye=e},ir=w({},[...gt,...yt,...zi]),nr=w({},[...wt,...ji]),ii=function(e,n,s){return n.namespaceURI===K?e==="svg":n.namespaceURI===Be?e==="svg"&&(s==="annotation-xml"||ut[s]):!!ir[e]},ni=function(e,n,s){return n.namespaceURI===K?e==="math":n.namespaceURI===ze?e==="math"&&ht[s]:!!nr[e]},ai=function(e,n,s){return n.namespaceURI===ze&&!ht[s]||n.namespaceURI===Be&&!ut[s]?!1:!nr[e]&&(Jr[e]||!ir[e])},si=function(e){let n=he(e);(!n||!n.tagName)&&(n={namespaceURI:ge,tagName:"template"});const s=Ie(e.tagName),c=Ie(n.tagName);return ct[e.namespaceURI]?e.namespaceURI===ze?ii(s,n,c):e.namespaceURI===Be?ni(s,n,c):e.namespaceURI===K?ai(s,n,c):!!(xe==="application/xhtml+xml"&&ct[e.namespaceURI]):!1},te=function(e){Oe(t.removed,{element:e});try{he(e).removeChild(e)}catch{if(Q(e),!he(e))throw re("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},ar=function(e,n,s){try{Mt(e,n)}catch{try{e.removeAttribute(s)}catch{}}},je=function(e){Ge(e);const n=ue(e);if(n){const c=[];ce(n,h=>{Oe(c,h)}),ce(c,h=>{try{Q(h)}catch{}})}const s=Ze(e);if(s)for(let c=s.length-1;c>=0;--c){const h=s[c],m=h&&h.name;typeof m=="string"&&ar(e,h,m)}},le=function(e,n,s){if(!s)try{s=n.getAttributeNode(e)}catch{s=null}Oe(t.removed,{attribute:s||null,from:n});try{s?Mt(n,s):n.removeAttribute(e)}catch{try{n.removeAttribute(e)}catch{}}if(e==="is")if(pe||He)try{te(n)}catch{}else try{n.setAttribute(e,"")}catch{}},oi=function(e){const n=Ze(e);if(n)for(let s=n.length-1;s>=0;--s){const c=n[s],h=c&&c.name;typeof h!="string"||A[C(h)]||ar(e,c,h)}},Ge=function(e){const n=[e];for(;n.length>0;){const s=n.pop();Re(s)===G.element&&oi(s);const c=ue(s);if(c)for(let h=c.length-1;h>=0;--h)n.push(c[h])}},sr=function(e,n){return se?e==="patchsrc"?!0:e==="for"&&n!=="label"&&n!=="output":!1},li=function(e){if(!se)return;const n=[e];for(;n.length>0;){const s=n.pop(),c=Re(s);if(c===G.processingInstruction||c===G.comment&&$(Or,s.data)){try{Q(s)}catch{}continue}if(c===G.element){const m=s,g=C(Qe(s));try{m.hasAttribute&&m.hasAttribute("patchsrc")&&m.removeAttribute("patchsrc"),m.hasAttribute&&m.hasAttribute("for")&&sr("for",g)&&m.removeAttribute("for")}catch{}}const h=ue(s);if(h)for(let m=h.length-1;m>=0;--m)n.push(h[m])}},or=function(e){let n=null,s=null;if(at)e="<remove></remove>"+e;else{const m=br(e,/^[\r\n\t ]+/);s=m&&m[0]}xe==="application/xhtml+xml"&&ge===K&&(e='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+e+"</body></html>");const c=H?fe(e):e;if(ge===K)try{n=new z().parseFromString(c,xe)}catch{}if(!n||!n.documentElement){n=et.createDocument(ge,"template",null);try{n.documentElement.innerHTML=lt?ae:c}catch{}}const h=n.body||n.documentElement;return e&&s&&h.insertBefore(i.createTextNode(s),h.childNodes[0]||null),ge===K?jr.call(n,oe?"html":"body")[0]:oe?n.documentElement:h},lr=function(e){const n=Me?Me(e):e.ownerDocument;return Ht.call(n||e,e,b.SHOW_ELEMENT|b.SHOW_COMMENT|b.SHOW_TEXT|b.SHOW_PROCESSING_INSTRUCTION|b.SHOW_CDATA_SECTION,null)},We=function(e){return e=De(e,Wr," "),e=De(e,Yr," "),e=De(e,qr," "),e},ft=function(e){var n;e.normalize();const s=Me?Me(e):e.ownerDocument,c=Ht.call(s||e,e,b.SHOW_TEXT|b.SHOW_COMMENT|b.SHOW_CDATA_SECTION|b.SHOW_PROCESSING_INSTRUCTION,null);let h=c.nextNode();for(;h;)h.data=We(h.data),h=c.nextNode();const m=(n=e.querySelectorAll)===null||n===void 0?void 0:n.call(e,"template");m&&ce(m,g=>{we(g.content)&&ft(g.content)})},Ye=function(e){const n=de?de(e):null;return typeof n!="string"||C(n)!=="form"?!1:typeof e.nodeName!="string"||typeof e.textContent!="string"||typeof e.removeChild!="function"||e.attributes!==Ze(e)||typeof e.removeAttribute!="function"||typeof e.removeAttributeNode!="function"||typeof e.getAttributeNode!="function"||typeof e.setAttribute!="function"||typeof e.namespaceURI!="string"||typeof e.insertBefore!="function"||typeof e.hasChildNodes!="function"||e.nodeType!==ne(e)||e.childNodes!==ue(e)},we=function(e){if(!ne||typeof e!="object"||e===null)return!1;try{return ne(e)===G.documentFragment}catch{return!1}},Ce=function(e){if(!ne||typeof e!="object"||e===null)return!1;try{return typeof ne(e)=="number"}catch{return!1}};function Z(l,e,n){l.length!==0&&ce(l,s=>{s.call(t,e,n,ye)})}const ci=function(e,n){return!!(se&&e.hasChildNodes()&&!Ce(e.firstElementChild)&&$(Cr,e.textContent)&&$(Cr,e.innerHTML)||se&&e.namespaceURI===K&&tn[n]&&(Ce(e.firstElementChild)||typeof e.textContent=="string"&&$(rn[n],e.textContent))||e.nodeType===G.processingInstruction||se&&e.nodeType===G.comment&&$(Or,e.data))},qe=function(e,n){if(e instanceof RegExp)return $(e,n);if(e instanceof Function){for(var s=arguments.length,c=new Array(s>2?s-2:0),h=2;h<s;h++)c[h-2]=arguments[h];return!!e(n,...c)}return!1},ui=function(e,n,s){if(!Le[n]&&dr(n)&&qe(V.tagNameCheck,n))return!1;if(st&&!ve[n]){const c=he(e),h=ue(e);if(h&&c){const m=h.length;for(let g=m-1;g>=0;--g){const x=e===s?Pe(h[g],!0):h[g];c.insertBefore(x,Hr(e))}}}return te(e),!0},cr=function(e,n,s,c){return e.length===0?n:n===s||n===c?W(n):n},be=function(e,n){return e===n||he(e)!==null?!1:(ot&&Ge(e),!0)},ur=function(e,n){if(Z(E.beforeSanitizeElements,e,null),be(e,n))return!0;if(Ye(e))return te(e),!0;const s=C(Qe(e));if(R=cr(E.uponSanitizeElement,R,tt,Ne),Z(E.uponSanitizeElement,e,{tagName:s,allowedTags:R}),be(e,n))return!0;if(ci(e,s))return te(e),!0;if(Le[s]||!(J.tagCheck instanceof Function&&J.tagCheck(s))&&!R[s]){const c=ui(e,s,n);return c===!1&&(Z(E.afterSanitizeElements,e,null),be(e,n))?!0:c}if(Re(e)===G.element&&!si(e)||(s==="noscript"||s==="noembed"||s==="noframes")&&$(Ji,e.innerHTML))return te(e),!0;if(ee&&e.nodeType===G.text){const c=We(e.textContent);e.textContent!==c&&(Oe(t.removed,{element:e.cloneNode()}),e.textContent=c)}return Z(E.afterSanitizeElements,e,null),be(e,n)},hr=function(e,n,s){if(zt[n]||sr(n,e)||Yt&&(n==="id"||n==="name")&&(s in i||s in ri))return!1;const c=A[n]||J.attributeCheck instanceof Function&&J.attributeCheck(n,e);return it&&$(Xr,n)||jt&&$(Vr,n)?!0:c?Qt[n]||$(Bt,De(s,Ft,""))||(n==="src"||n==="xlink:href"||n==="href")&&e!=="script"&&Tr(s,"data:")===0&&Kt[e]||Gt&&!$(Kr,De(s,Ft,""))?!0:!s:dr(e)&&qe(V.tagNameCheck,e)&&qe(V.attributeNameCheck,n,e)||n==="is"&&V.allowCustomizedBuiltInElements&&qe(V.tagNameCheck,s)},hi=w({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),dr=function(e){return!hi[Ie(e)]&&$(Zr,e)},di=function(e,n,s,c){if(H&&typeof D=="object"&&typeof D.getAttributeType=="function"&&!s)switch(D.getAttributeType(e,n)){case"TrustedHTML":return fe(c);case"TrustedScriptURL":return Fr(c)}return c},fi=function(e,n,s,c){try{return s?e.setAttributeNS(s,n,c):e.setAttribute(n,c),Ye(e)?(te(e),!1):!0}catch{return le(n,e),!1}},fr=function(e,n){if(Z(E.beforeSanitizeAttributes,e,null),be(e,n))return;const s=e.attributes;if(!s||Ye(e))return;A=cr(E.uponSanitizeAttribute,A,rt,Ue);const c={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:A,forceKeepAttr:void 0};let h=s.length;const m=C(e.nodeName);for(;h--;){const g=s[h],x=g.name,Y=g.namespaceURI,j=g.value,Te=C(x),mt=j;let N=x==="value"?mt:Mi(mt),pr=!1;if(c.attrName=Te,c.attrValue=N,c.keepAttr=!0,c.forceKeepAttr=void 0,Z(E.uponSanitizeAttribute,e,c),N=c.attrValue,qt&&(Te==="id"||Te==="name")&&Tr(N,Xt)!==0&&(le(x,e,g),N=Xt+N,pr=!0),se&&$(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,N)){le(x,e,g);continue}if(Te==="attributename"&&br(N,"href")){le(x,e,g);continue}if(!c.forceKeepAttr){if(!c.keepAttr){le(x,e,g);continue}if(!Wt&&$(en,N)){le(x,e,g);continue}if(ee&&(N=We(N)),!hr(m,Te,N)){le(x,e,g);continue}N=di(m,Te,Y,N),N!==mt&&fi(e,x,Y,N)&&pr&&wr(t.removed)}}Z(E.afterSanitizeAttributes,e,null),be(e,n)},Xe=function(e){let n=null;const s=lr(e);for(Z(E.beforeSanitizeShadowDOM,e,null);n=s.nextNode();)if(Z(E.uponSanitizeShadowNode,n,null),ur(n,e),fr(n,e),we(n.content)&&Xe(n.content),Re(n)===G.element){const c=$t(n);we(c)&&(pt(c),Xe(c))}Z(E.afterSanitizeShadowDOM,e,null)},pt=function(e){const n=[{node:e,shadow:null}];for(;n.length>0;){const s=n.pop();if(s.shadow){Xe(s.shadow);continue}const c=s.node,h=Re(c)===G.element,m=ue(c);if(m)for(let g=m.length-1;g>=0;--g)n.push({node:m[g],shadow:null});if(h){const g=de?de(c):null;if(typeof g=="string"&&C(g)==="template"){const x=c.content;we(x)&&n.push({node:x,shadow:null})}}if(h){const g=$t(c);we(g)&&n.push({node:null,shadow:g},{node:g,shadow:null})}}};return t.sanitize=function(l){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=null,s=null,c=null,h=null;if(lt=!l,lt&&(l="<!-->"),typeof l!="string"&&!Ce(l)&&(l=Fi(l),typeof l!="string"))throw re("dirty is not a string, aborting");if(!t.isSupported)return l;nt?(R=Ne,A=Ue):dt(e),(E.uponSanitizeElement.length>0||E.uponSanitizeAttribute.length>0)&&(R=W(R)),E.uponSanitizeAttribute.length>0&&(A=W(A)),t.removed=[];const m=ot&&typeof l!="string"&&Ce(l);if(m){li(l);const Y=Qe(l);if(typeof Y=="string"){const j=C(Y);if(!R[j]||Le[j])throw je(l),re("root node is forbidden and cannot be sanitized in-place")}if(Ye(l))throw je(l),re("root node is clobbered and cannot be sanitized in-place");try{pt(l)}catch(j){throw je(l),j}}else if(Ce(l))n=or("<!---->"),s=n.ownerDocument.importNode(l,!0),s.nodeType===G.element&&s.nodeName==="BODY"||s.nodeName==="HTML"?n=s:n.appendChild(s),pt(n);else{if(!pe&&!ee&&!oe&&l.indexOf("<")===-1)return H&&Fe?fe(l):l;if(n=or(l),!n)return pe?null:Fe?ae:""}n&&at&&te(n.firstChild);const g=m?l:n;try{const Y=lr(g);for(;c=Y.nextNode();)ur(c,g),fr(c,g),we(c.content)&&Xe(c.content)}catch(Y){throw m&&(je(l),ce(t.removed,j=>{j.element&&Ge(j.element)})),Y}if(m){let Y=!1;if(ce(t.removed,j=>{j.element&&(j.element===l&&(Y=!0),Ge(j.element))}),Y)throw re("a node selected for removal could not be safely returned; refusing to sanitize in place");return ee&&ft(l),l}if(pe){if(ee&&ft(n),He)for(h=zr.call(n.ownerDocument);n.firstChild;)h.appendChild(n.firstChild);else h=n;return(A.shadowroot||A.shadowrootmode)&&(h=Gr.call(a,h,!0)),h}let x=oe?n.outerHTML:n.innerHTML;return oe&&R["!doctype"]&&n.ownerDocument&&n.ownerDocument.doctype&&n.ownerDocument.doctype.name&&$(Zi,n.ownerDocument.doctype.name)&&(x="<!DOCTYPE "+n.ownerDocument.doctype.name+`>
`+x),ee&&(x=We(x)),H&&Fe?fe(x):x},t.setConfig=function(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};dt(l),nt=!0,Ne=R,Ue=A},t.clearConfig=function(){ye=null,nt=!1,Ne=null,Ue=null,H=Je,ae=""},t.isValidAttribute=function(l,e,n){ye||dt({});const s=C(l),c=C(e);return hr(s,c,n)},t.addHook=function(l,e){typeof e=="function"&&F(E,l)&&Oe(E[l],e)},t.removeHook=function(l,e){if(F(E,l)){if(e!==void 0){const n=Ii(E[l],e);return n===-1?void 0:Pi(E[l],n,1)[0]}return wr(E[l])}},t.removeHooks=function(l){F(E,l)&&(E[l]=[])},t.removeAllHooks=function(){E=Dr()},t}var Ke=Ur();const sn=["a"];function on(r){Ke.addHook("afterSanitizeAttributes",ln);try{return Ke.sanitize(r,{ALLOWED_TAGS:sn})}finally{Ke.removeHook("afterSanitizeAttributes")}}function ln(r){r.nodeName.toLowerCase()==="a"&&(r.setAttribute("rel","ugc nofollow"),r.setAttribute("target","_blank"))}function cn(r,t=100,i=!0){if(r.length<t)return r;let a=t;if(i){const o=r.indexOf(" ",t),u=o-t<=20;if(u&&o===r.length-1)return r;o!==-1&&u&&(a=o)}return un(r,a,t)}function un(r,t,i){let a=r.slice(0,t);const o=a.match(/<a/gi);if(o){const u=a.match(/<\/a/gi);if(!u||u.length<o.length){const d=r.indexOf("</a>",t),v=d-i<=20;if(v&&r.length===d+4)return r;if(d!==-1&&v)a=r.slice(0,d+4);else{const b=a.lastIndexOf("<a");a=r.slice(0,b)}}}return a.concat("...")}const hn=/(http(s)?)?(:\/\/)?([a-zA-Z][-a-z0-9]*(\.[-a-z0-9]+)+(\/[^\s?#<>"']*)*(\?[^\s#<>"']*)?(#[^\s<>"']*)?)/;function dn(r){return r.replace(/href="([^"]+)"/,(a,o)=>`href="${o.replace(".","__DOT__")}"`).replace(hn,a=>`<a href="${(a.match(/^(https|http)/)?a:`https://${a}`).replace(/"/g,"&quot;")}" rel="ugc nofollow" target="_blank">${a}</a>`).replace("__DOT__",".")}function fn(r){return r.trim().replace(/[ \t]+/g," ").replace(/(?:\r?\n)+/g,"<br />").replace(/(<br[^>]*>(<\/br>)?)+/g,"<br />")}const pn="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3cpath%20d='M5%207.5H19L18%2021H6L5%207.5Z'%20stroke='%23000000'%20stroke-linejoin='round'/%3e%3cpath%20d='M15.5%209.5L15%2019'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M12%209.5V19'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M8.5%209.5L9%2019'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M16%205H19C20.1046%205%2021%205.89543%2021%207V7.5H3V7C3%205.89543%203.89543%205%205%205H8M16%205L15%203H9L8%205M16%205H8'%20stroke='%23000000'%20stroke-linejoin='round'/%3e%3c/svg%3e";var mn=Object.defineProperty,vn=Object.getOwnPropertyDescriptor,B=(r,t,i,a)=>{for(var o=a>1?void 0:a?vn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(o=(a?d(t,i,o):d(o))||o);return a&&o&&mn(t,i,o),o};let U=class extends xt{constructor(){super(...arguments),this.maxSubjectLength=100,this.maxBodyLength=150,this.baseHost="https://archive.org",this.canDelete=!1,this.bypassTruncation=!1,this.showTruncatedContent=!1}render(){return this.review?p`
          <article
            class="review"
            id=${this.generateDomId()}
            tabindex=${mi(this.hasReviewerLink?void 0:"-1")}
          >
            ${this.canDelete?p`
                  <button
                    class="delete-btn"
                    title=${y("Delete this review")}
                    @click=${this.deleteReview}
                  >
                    <img
                      class="delete-icon"
                      src=${pn}
                      alt=""
                      aria-hidden="true"
                    />
                  </button>
                `:k}
            <div class="top-line">
              <b>${y("Reviewer:")}</b> ${this.reviewerTemplate} -
              ${this.starsTemplate}${this.createDateTemplate}
            </div>
            <div class="subject">
              <b>${y("Subject: ")}</b>${this.subjectTemplate}
            </div>
            <div class="body">
              ${this.deleteOutcome?p`<i>${this.deleteOutcomeMessage}</i>`:this.bodyTemplate}
            </div>
            ${this.truncationButtonsTemplate}
          </article>
        `:p`
          <div class="error">
            ${y("This review cannot be displayed at this time.")}
          </div>
        `}get subjectTemplate(){const r=this.review?.reviewtitle;return this.truncateContent(r??"",this.maxSubjectLength)}get bodyTemplate(){const r=this.review?.reviewbody;if(!r)return k;const t=on(r),i=this.truncateContent(t,this.maxBodyLength);return p`${kr(this.prepReview(i))}`}get truncationButtonsTemplate(){return this.bypassTruncation?k:(this.review?.reviewtitle?.length??0)<=this.maxSubjectLength&&(this.review?.reviewbody?.length??0)<=this.maxBodyLength?k:this.showTruncatedContent?this.lessButtonTemplate:this.moreButtonTemplate}get moreButtonTemplate(){return p`
      <button
        class="simple-link more-btn"
        @click=${()=>this.showTruncatedContent=!0}
      >
        ${y("More...")}
      </button>
    `}get lessButtonTemplate(){return p`<button
      class="simple-link less-btn"
      @click=${()=>this.showTruncatedContent=!1}
    >
      ${y("...Less")}
    </button>`}focus(r){(this.reviewerLink??this.reviewArticle)?.focus(r)}get hasReviewerLink(){return!!this.review?.reviewer_itemname}get reviewerTemplate(){return this.review?this.hasReviewerLink?p`
            <a
              href="${this.baseHost}/details/${this.review.reviewer_itemname}"
              class="reviewer-link simple-link"
              data-event-click-tracking="ItemReviews|ReviewerLink"
            >
              ${vr(this.review.reviewer)}
            </a>
          `:p`${vr(this.review.reviewer)}`:k}get starsTemplate(){return!this.review||!this.review.stars?k:p`
      <div
        class="review-stars"
        title=${y(_e`${this.review.stars} out of 5 stars`)}
      >
        ${new Array(Number(this.review.stars)).fill(null).map(()=>p`<div class="review-star">
              <img
                class="star-basic"
                src=${Ei}
                alt=""
                aria-hidden="true"
              />
            </div>`)}
      </div>
      -
    `}get createDateTemplate(){if(!this.review?.createdate||!this.review?.reviewdate)return k;const r=new Date(this.review.reviewdate),t=new Date(this.review.createdate),i=t.toLocaleString("en-us",{month:"long",day:"numeric",year:"numeric"});return r.getTime()!==t.getTime()?y(_e`${i} (edited)`):i}generateDomId(){return this.review?.createdate?`review-${Date.parse(this.review.createdate.toString())}`:""}truncateContent(r,t){return this.showTruncatedContent||this.bypassTruncation?r:cn(r,t)}prepReview(r){return fn(dn(r))}async deleteReview(){if(!this.review?.reviewer||!this.identifier||!confirm(y("Are you sure you want to delete this review?")))return;const r=await this.activeReviewService.deleteReview({identifier:this.identifier,reviewer:this.review.reviewer,reviewerItemname:this.review.reviewer_itemname});this.deleteOutcome=r.success?{status:"queued"}:{status:"failed",error:r.error}}get activeReviewService(){return this.reviewService?this.reviewService:Pt({token:this.csrfToken,baseHost:this.baseHost})}get deleteOutcomeMessage(){return this.deleteOutcome?.status==="queued"?y("This review has been queued for deletion."):this.deleteOutcome?.error??y("Sorry, we were unable to delete this review.")}static get styles(){return[Ct,Ot`
        :host {
          font-family: var(
            --ia-font-stack,
            'Helvetica Neue',
            Helvetica,
            Arial,
            sans-serif
          );

          font-size: inherit;
          --container-bg-color: var(--ia-color-surface-page--);
          --container-border-color: var(--ia-color-border-strong--);
        }

        .review {
          position: relative;
          padding-right: var(--ia-space-6--);
        }

        .error {
          color: var(--error-color, var(--ia-color-text-danger--));
        }

        .top-line {
          margin-bottom: var(--ia-space-1--);
        }

        .top-line > * {
          display: inline-block;
        }

        .review-star {
          width: var(--ia-size-icon-xs--);
          display: inline-block;
        }

        .star-basic {
          display: block;
          width: 100%;
        }

        .simple-link,
        .body a {
          color: var(--link-color, var(--ia-color-text-link--));
          text-decoration: none;
          background: transparent;
          border: none;
          padding: 0px;
        }

        .simple-link:hover,
        .body a:hover {
          cursor: pointer;
          text-decoration: underline;
        }

        .subject {
          margin-bottom: var(--ia-space-1--);
        }

        .delete-btn {
          position: absolute;
          top: 0;
          right: 0;
          padding: 0;
          background: none;
          border: 0;
        }

        .delete-btn:hover {
          cursor: pointer;
        }

        .delete-icon {
          width: var(--ia-size-icon-md--);
          mix-blend-mode: multiply;
        }
      `]}};B([f({type:Object})],U.prototype,"review",2);B([f({type:String})],U.prototype,"identifier",2);B([f({type:Number})],U.prototype,"maxSubjectLength",2);B([f({type:Number})],U.prototype,"maxBodyLength",2);B([f({type:String})],U.prototype,"baseHost",2);B([f({type:Object})],U.prototype,"reviewService",2);B([f({type:String})],U.prototype,"csrfToken",2);B([f({type:Boolean})],U.prototype,"canDelete",2);B([f({type:Boolean})],U.prototype,"bypassTruncation",2);B([M()],U.prototype,"showTruncatedContent",2);B([M()],U.prototype,"deleteOutcome",2);B([At(".reviewer-link")],U.prototype,"reviewerLink",2);B([At("article.review")],U.prototype,"reviewArticle",2);U=B([Lt("ia-review"),Dt()],U);const gn="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%23c2820a'%20stroke='%23c2820a'%20stroke-width='3px'%20/%3e%3c/svg%3e",yn="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%23ffffff'%20stroke='%23c2820a'%20stroke-width='3px'%20/%3e%3c/svg%3e";var wn=Object.defineProperty,bn=Object.getOwnPropertyDescriptor,L=(r,t,i,a)=>{for(var o=a>1?void 0:a?bn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(o=(a?d(t,i,o):d(o))||o);return a&&o&&wn(t,i,o),o};let _=class extends xt{constructor(){super(...arguments),this.baseHost="https://archive.org",this.bypassRecaptcha=!1,this.currentStars=0,this.currentSubjectLength=0,this.currentBodyLength=0,this.recaptchaUnavailable=!1,this.formCanSubmit=!1,this.submissionInProgress=!1}render(){return p`<form id="review-form" @submit=${this.handleSubmit}>
      ${this.unrecoverableErrorMessage?this.unrecoverableErrorTemplate:p`
            <span class="inputs">
              ${this.starsInputTemplate} ${this.subjectInputTemplate}
              ${this.bodyInputTemplate} ${this.hiddenInputsTemplate}
            </span>
          `}
      ${this.recaptchaMessageTemplate} ${this.recoverableErrorTemplate}
      ${this.actionButtonsTemplate}
    </form>`}willUpdate(r){r.has("oldReview")&&(this.currentStars=this.oldReview?.stars??0,this.currentSubjectLength=this.oldReview?.reviewtitle?.length??0,this.currentBodyLength=this.oldReview?.reviewbody?.length??0),r.has("recaptchaManager")&&!this.bypassRecaptcha&&this.recaptchaManager&&this.setupRecaptcha(),(r.has("unrecoverableError")||r.has("recaptchaUnavailable"))&&(this.formCanSubmit=this.checkSubmissionAllowed()),(r.has("currentSubjectLength")||r.has("currentBodyLength")||r.has("maxSubjectLength")||r.has("maxBodyLength"))&&(this.formCanSubmit=this.checkSubmissionAllowed())}get unrecoverableErrorTemplate(){const r=this.unrecoverableErrorMessage;return r?p`
          <div class="unrecoverable-error">
            <span class="error-msg">${r}</span>
          </div>
        `:k}get recoverableErrorTemplate(){const r=this.recoverableErrorMessage;return r?p`
          <div class="recoverable-error">
            ${kr(this.sanitizeErrorMsg(r))}
          </div>
        `:k}get unrecoverableErrorMessage(){return this.unrecoverableError?this.unrecoverableError:this.recaptchaUnavailable?this.recaptchaErrorMessage:void 0}get recoverableErrorMessage(){if(this.recoverableError)return this.recoverableError;switch(this.formError){case"recaptcha":return this.recaptchaErrorMessage;case"generic":return this.genericErrorMessage;default:return}}get recaptchaErrorMessage(){return y("Could not validate review. Please try again later.")}get genericErrorMessage(){return y("There's been a temporary error. Please wait a moment and try again.")}get recaptchaMessageTemplate(){return this.bypassRecaptcha?k:p`
      <span class="recaptcha-disclaimer"
        >${y(p`This site is protected by reCAPTCHA and the Google
            <a
              target="_blank"
              class="inline-link"
              href="https://policies.google.com/privacy"
              >Privacy Policy</a
            >
            and
            <a
              target="_blank"
              class="inline-link"
              href="https://policies.google.com/terms"
              >Terms of Service</a
            >
            apply.`)}</span
      >
    `}get starsInputTemplate(){return p`
      <div class="form-heading rating">
        <label for="stars-field">${y("Rating (optional)")}</label>
      </div>
      <input
        type="hidden"
        name="field_stars"
        id="stars-input"
        .value=${this.currentStars.toString()}
        required
      />
      <div class="stars">
        ${[1,2,3,4,5].map(r=>this.renderStar(r))}
        <button
          type="button"
          class="clear-stars-btn"
          @click=${this.handleClearBtnClicked}
        >
          ${y("Clear")}
        </button>
      </div>
    `}get subjectInputTemplate(){return p`
      <span id="subject-input" class="input-box ${this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength?"error":""}"
      ><div class="form-heading">
        <label for="field_reviewtitle">${y("Subject")}</label>
        ${this.maxSubjectLength?p`<div class="char-count subject">
                ${this.currentSubjectLength}/${this.maxSubjectLength}
              </div>`:k}
      </div>
      <input
        type="text"
        name="field_reviewtitle"
        id="field_reviewtitle"
        .value=${this.oldReview?.reviewtitle??""}
        @input=${this.handleSubjectChanged}
        required
    />${this.maxSubjectLength?p`
            <div class="input-error">
              ${y(_e`Subject may only have ${this.maxSubjectLength} characters`)}
            </div>
          `:k}</div></span>
    `}get hiddenInputsTemplate(){return p`
      <input
        type="hidden"
        name="field_reviewtoken"
        .value=${this.token??""}
      />
      ${this.identifier?p`<input
            type="hidden"
            name="identifier"
            .value=${this.identifier}
          />`:k}
    `}get bodyInputTemplate(){return p`
      <span
        id="body-input"
        class="input-box ${this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength?"error":""}"
        ><div class="form-heading">
          <label for="field_reviewbody">${y("Review")}</label>
          ${this.maxBodyLength?p`<div class="char-count body">
                ${this.currentBodyLength}/${this.maxBodyLength}
              </div>`:k}
        </div>
        <textarea
          name="field_reviewbody"
          id="field_reviewbody"
          .value=${this.oldReview?.reviewbody??""}
          rows="10"
          cols="50"
          required
          @input=${this.handleBodyChanged}
        ></textarea>
        ${this.maxBodyLength?p`
              <div class="input-error">
                ${y(_e`Review may only have ${this.maxBodyLength} characters`)}
              </div>
            `:k}
      </span>
    `}get actionButtonsTemplate(){return p`<div class="action-btns">
      <ia-button
        mode="secondary"
        class="cancel-btn"
        data-testid="cancel-btn"
        @click=${this.cancelReviewEdit}
      >
        ${y("Cancel")}
      </ia-button>
      <ia-button
        mode="primary"
        type="submit"
        class="submit-btn"
        .disabled=${!this.formCanSubmit}
        .loading=${this.submissionInProgress}
      >
        ${y("Submit review")}
      </ia-button>
    </div>`}renderStar(r){const t=r===this.currentStars,i=r===1?y("Rate 1 star"):y(_e`Rate ${r} stars`);return p`
      <button
        class="star star-${r}"
        title=${t?y("Clear rating"):i}
        @click=${a=>this.handleStarClicked(a,r)}
      >
        ${r<=this.currentStars?p`<img
              class="star-selected"
              src=${gn}
              alt=""
              aria-hidden="true"
            />`:p`<img
              class="star-unselected"
              src=${yn}
              alt=""
              aria-hidden="true"
            />`}
      </button>
    `}async setupRecaptcha(){try{this.recaptchaWidget=await this.recaptchaManager?.getRecaptchaWidget()}catch{this.recaptchaUnavailable=!0}}sanitizeErrorMsg(r){return Ke.sanitize(r,{ALLOWED_TAGS:["a","b","br"]})}get activeReviewService(){if(this.reviewService)return this.reviewService;if(this.fetchHandler)return Pt({token:this.token,endpointPath:this.endpointPath,fetchHandler:this.fetchHandler,baseHost:this.baseHost})}async handleSubmit(r){if(r.preventDefault(),!this.formCanSubmit||this.submissionInProgress)return;if(this.submissionInProgress=!0,this.recoverableError="",this.formError=void 0,!this.reviewForm.reportValidity())return this.stopSubmission();const t=this.activeReviewService;if(!t||this.reviewService&&!this.identifier)return this.formError="generic",this.stopSubmission();try{let i;if(!this.bypassRecaptcha&&(i=await this.getRecaptchaToken(),!i))return this.handleRecaptchaError();const a=await t.submitReview({identifier:this.identifier??"",title:this.reviewForm.field_reviewtitle.value,body:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,recaptchaToken:i});if(a?.success===!0){this.submissionInProgress=!1;const o=this.generateSubmittedReview(),u=new CustomEvent("reviewUpdated",{detail:o});this.dispatchEvent(u)}else a.error?this.recoverableError=a.error:this.formError="generic",this.stopSubmission()}catch(i){console.error(i),this.formError="generic",this.stopSubmission()}}generateSubmittedReview(){const r=new Date().toDateString();return new vi({reviewtitle:this.reviewForm.field_reviewtitle.value,reviewbody:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,reviewdate:r,reviewer:this.oldReview?.reviewer??this.submitterScreenname??y("Anonymous"),reviewer_itemname:this.oldReview?.reviewer_itemname??this.submitterItemname,createdate:this.dateToString(this.oldReview?.createdate)??r})}dateToString(r){return r instanceof Date?r.toDateString():r}async getRecaptchaToken(){if(!this.recaptchaWidget){this.handleRecaptchaError();return}try{return await this.recaptchaWidget.execute()}catch{this.handleRecaptchaError();return}}handleRecaptchaError(){this.formError="recaptcha",this.stopSubmission()}stopSubmission(){this.submissionInProgress&&(this.submissionInProgress=!1)}cancelReviewEdit(){const r=new CustomEvent("reviewEditCanceled");this.dispatchEvent(r)}handleStarClicked(r,t){r.preventDefault(),this.setStars(t)}handleClearBtnClicked(r){r.preventDefault(),this.currentStars=0}setStars(r){this.currentStars=r===this.currentStars?0:r}handleSubjectChanged(r){const t=r.target;this.currentSubjectLength=t.value.length}handleBodyChanged(r){const t=r.target;this.currentBodyLength=t.value.length}checkSubmissionAllowed(){return!(this.unrecoverableErrorMessage||!this.currentBodyLength||!this.currentSubjectLength||this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength||this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength)}static get styles(){return[Ct,Ot`
        .form-heading {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          padding-top: var(--ia-space-3--);
        }

        .form-heading.rating {
          padding-top: 0;
        }

        .form-heading label {
          font-size: var(--ia-font-size-lg--);
          font-weight: bold;
        }

        label {
          display: inline-block;
          margin-bottom: var(--ia-space-1--);
        }

        textarea,
        input[type='text'],
        .unrecoverable-error {
          padding: var(--ia-space-1--);
          width: calc(100% - 2 * var(--ia-space-1--));
          font-family: inherit;
          border-radius: var(--ia-radius-default--);
          border: var(--ia-size-border-width--) solid
            var(--container-border-color, var(--ia-color-border-strong--));
        }

        .input-box.error input,
        .input-box.error textarea {
          border: 2px solid
            var(--container-error-color, var(--ia-color-status-danger--));
        }

        .input-box.error .char-count,
        .input-error,
        .unrecoverable-error,
        .recoverable-error {
          color: var(--container-error-color, var(--ia-color-text-danger--));
        }

        .input-error {
          display: none;
        }

        .input-box.error .input-error {
          display: block;
          text-align: right;
          padding-top: var(--ia-space-1--);
        }

        .inline-link {
          color: var(--container-link-color, var(--ia-color-text-link--));
          text-decoration: none;
        }

        .inline-link:hover {
          text-decoration: underline;
        }

        .stars {
          display: flex;
          flex-direction: row;
          gap: 2px;
          align-items: center;
        }

        .star {
          all: unset;
          height: var(--ia-size-control-sm--);
          width: var(--ia-size-control-sm--);
        }

        .star-selected,
        .star-unselected {
          display: block;
          width: 100%;
          height: 100%;
        }

        .star:hover {
          cursor: pointer;
        }

        .clear-stars-btn,
        .recoverable-error a {
          padding: 0 var(--ia-space-1--);
          color: var(--container-link-color, var(--ia-color-text-link--));
          font-family: inherit;
          border: none;
          background: transparent;
          display: inline-block;
          padding-top: var(--ia-space-1--);
        }

        .clear-stars-btn:hover,
        .recoverable-error a:hover {
          cursor: pointer;
          text-decoration: underline;
        }

        .action-btns {
          width: 100%;
          display: flex;
          justify-content: flex-end;
          gap: var(--ia-space-2--);
          padding-top: var(--ia-space-3--);
        }

        .ia-button:disabled {
          opacity: 0.75;
        }

        .ia-button:disabled:hover {
          cursor: not-allowed;
        }

        .unrecoverable-error {
          min-height: 50px;
          padding: var(--ia-space-1--);
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background-color: var(
            --container-bg-color,
            var(--ia-color-surface-page--)
          );
        }

        .recaptcha-disclaimer {
          font-size: var(--ia-font-size-sm--);
        }

        @media only screen and (max-width: 350px) {
          .action-btns {
            flex-direction: column-reverse;
            align-items: center;
          }
        }
      `]}};L([f({type:String})],_.prototype,"identifier",2);L([f({type:String})],_.prototype,"submitterScreenname",2);L([f({type:String})],_.prototype,"submitterItemname",2);L([f({type:Object})],_.prototype,"oldReview",2);L([f({type:String})],_.prototype,"unrecoverableError",2);L([f({type:Number})],_.prototype,"maxSubjectLength",2);L([f({type:Number})],_.prototype,"maxBodyLength",2);L([f({type:Object})],_.prototype,"reviewService",2);L([f({type:String})],_.prototype,"token",2);L([f({type:String})],_.prototype,"baseHost",2);L([f({type:String})],_.prototype,"endpointPath",2);L([f({type:Object})],_.prototype,"fetchHandler",2);L([f({type:Object})],_.prototype,"recaptchaManager",2);L([f({type:Boolean})],_.prototype,"bypassRecaptcha",2);L([M()],_.prototype,"currentStars",2);L([M()],_.prototype,"currentSubjectLength",2);L([M()],_.prototype,"currentBodyLength",2);L([M()],_.prototype,"recoverableError",2);L([M()],_.prototype,"formError",2);L([M()],_.prototype,"recaptchaUnavailable",2);L([M()],_.prototype,"formCanSubmit",2);L([M()],_.prototype,"submissionInProgress",2);L([At("#review-form")],_.prototype,"reviewForm",2);_=L([Lt("ia-review-form"),Dt()],_);var Tn=Object.defineProperty,Sn=Object.getOwnPropertyDescriptor,S=(r,t,i,a)=>{for(var o=a>1?void 0:a?Sn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(o=(a?d(t,i,o):d(o))||o);return a&&o&&Tn(t,i,o),o};let T=class extends xt{constructor(){super(...arguments),this.reviews=[],this.reviewsDisabled=!1,this.reviewsFrozen=!1,this.canDelete=!1,this.displayReviewsByDefault=!1,this.maxInitialReviews=5,this.baseHost="https://archive.org",this.bypassRecaptcha=!1,this.reviewAddEditRequested=!1,this.displayReviewForm=!1,this.showAllReviews=!1,this.filteredReviews=[],this.reviewsCount=0,this.recaptchaActivated=!1}render(){return this.reviewsDisabled?this.reviewsDisabledTemplate:this.reviewsCount===0&&!this.displayReviewForm?this.noReviewsMsgTemplate:p`
      <div class="reviews-list">
        ${this.reviewsFrozen?p`<div class="message">
              ${y("Reviews can no longer be added to this item.")}
            </div>`:k}
        ${this.editableCurrentReviewTemplate}
        ${this.visibleReviews.map(r=>this.renderReview(r))}
        ${this.showMoreButtonTemplate}
      </div>
    `}willUpdate(r){(!this.activeReviewService||r.has("reviewService")||r.has("baseHost")||r.has("token")||r.has("endpointPath")||r.has("fetchHandler"))&&(this.activeReviewService=this.buildReviewService()),(r.has("reviews")||r.has("submitterItemname"))&&(this.reviewsCount=this.reviews.length,this.sortFilterReviews()),r.has("displayReviewForm")&&this.displayReviewForm===!0&&!this.bypassRecaptcha&&!this.recaptchaActivated&&(this.recaptchaActivated=!0)}get visibleReviews(){return this.showAllReviews||this.displayReviewsByDefault?this.filteredReviews:this.filteredReviews.slice(0,this.maxInitialReviews)}buildReviewService(){return this.reviewService?this.reviewService:Si(this)?Pt(this):new Ti({baseHost:this.baseHost})}get reviewsDisabledTemplate(){return p`<div class="message">
      ${y("Reviews have been disabled for this item.")}
    </div>`}get noReviewsMsgTemplate(){return this.reviewsFrozen?p`
        <div class="message">
          ${y("Reviews cannot be added to this item.")}
        </div>
      `:p`
      <div class="message">
        ${y("There are no reviews yet.")}
        ${y(p`
          Be the first one to
          <ia-button
            mode="link"
            class="no-reviews-btn"
            @click=${this.addEditReview}
          >
            write a review</ia-button
          >.
        `)}
      </div>
    `}get showMoreButtonTemplate(){const r=this.filteredReviews.length-this.visibleReviews.length;return r<=0?k:p`
      <ia-button
        mode="link"
        class="show-more-btn"
        @click=${this.showMoreReviews}
      >
        ${r===1?y("Show 1 more review"):y(_e`Show ${r} more reviews`)}
      </ia-button>
    `}get editableCurrentReviewTemplate(){return!this.displayReviewForm&&!this.currentReview?k:p`<div class="own-review-container">
      ${this.displayReviewForm?p`<ia-review-form
            .identifier=${this.identifier}
            .oldReview=${this.currentReview}
            .submitterItemname=${this.submitterItemname}
            .submitterScreenname=${this.submitterScreenname}
            .maxSubjectLength=${this.maxSubjectLength}
            .maxBodyLength=${this.maxBodyLength}
            .unrecoverableError=${this.reviewSubmissionError}
            .reviewService=${this.activeReviewService}
            .recaptchaManager=${this.recaptchaActivated?this.recaptchaManager:void 0}
            ?bypassRecaptcha=${this.bypassRecaptcha}
            @reviewUpdated=${this.handleReviewUpdate}
            @reviewEditCanceled=${this.handleEditCanceled}
          ></ia-review-form>`:this.renderReview(this.currentReview)}
    </div>`}sortFilterReviews(){let r;const t=[];this.reviews.forEach(i=>{i.reviewer_itemname!==this.submitterItemname?t.push(i):r||(r=i)}),this.currentReview=r,this.filteredReviews=this.sortReviews(t)}sortReviews(r){return[...r].sort((i,a)=>i.createdate&&a.createdate?new Date(a.createdate).getTime()-new Date(i.createdate).getTime():0)}renderReview(r){return r?p`<ia-review
      .review=${r}
      .identifier=${this.identifier}
      .baseHost=${this.baseHost}
      .reviewService=${this.activeReviewService}
      ?canDelete=${this.canDelete}
      ?bypassTruncation=${this.displayReviewsByDefault}
    ></ia-review>`:k}async showMoreReviews(){const r=this.visibleReviews.length;this.showAllReviews=!0,await this.updateComplete;const t=this.listedReviews?.[r];await t?.updateComplete,t?.focus()}addEditReview(){this.bypassRecaptcha||(this.recaptchaActivated=!0),this.displayReviewForm=!0}handleReviewUpdate(r){!this.currentReview&&r.detail&&(this.dispatchEvent(new CustomEvent("newReviewAdded")),this.reviewsCount+=1),this.currentReview=r.detail,this.displayReviewForm=!1}handleEditCanceled(){this.displayReviewForm=!1}static get styles(){return[Ct,Ot`
        :host {
          font-family: var(
            --ia-font-stack,
            'Helvetica Neue',
            Helvetica,
            Arial,
            sans-serif
          );

          color: var(--ia-text-color, var(--ia-color-text-primary--));
        }

        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: var(--ia-space-4--);
          width: 100%;
        }

        .own-review-container {
          --error-color: var(
            --container-error-color,
            var(--ia-color-text-danger--)
          );
          --link-color: var(
            --container-link-color,
            var(--ia-color-text-link--)
          );
          --container-error-color: var(--ia-color-text-danger--);
          --container-link-color: var(--ia-color-text-link--);
          --container-bg-color: var(--ia-color-surface-page--);
          --container-border-color: var(--ia-color-border-strong--);

          border: 2px solid
            var(--container-border-color, var(--ia-color-border-strong--));
          border-radius: var(--ia-radius-default--);
          background-color: var(
            --container-bg-color,
            var(--ia-color-surface-page--)
          );
          padding: var(--ia-space-2--);
        }

        .message {
          font-weight: 200;
        }

        .message ia-button {
          display: inline;
          vertical-align: baseline;
        }

        /* The button inside ia-button is a flex box, which would break these
           out of the sentence they sit in. */
        .message ia-button::part(button) {
          display: inline;
          min-height: 0;
          padding: 0;
          font-weight: 600;
        }

        /* Keeps the click target to the text, rather than the full width of the list */
        .show-more-btn {
          align-self: flex-start;
        }

        .show-more-btn::part(button) {
          font-weight: 600;
        }
      `]}};S([f({type:String})],T.prototype,"identifier",2);S([f({type:Array})],T.prototype,"reviews",2);S([f({type:Boolean})],T.prototype,"reviewsDisabled",2);S([f({type:Boolean})],T.prototype,"reviewsFrozen",2);S([f({type:Boolean})],T.prototype,"canDelete",2);S([f({type:Boolean})],T.prototype,"displayReviewsByDefault",2);S([f({type:Number})],T.prototype,"maxInitialReviews",2);S([f({type:Number})],T.prototype,"maxSubjectLength",2);S([f({type:Number})],T.prototype,"maxBodyLength",2);S([f({type:String})],T.prototype,"baseHost",2);S([f({type:String})],T.prototype,"submitterScreenname",2);S([f({type:String})],T.prototype,"submitterItemname",2);S([f({type:Object})],T.prototype,"recaptchaManager",2);S([f({type:Boolean})],T.prototype,"bypassRecaptcha",2);S([f({type:String})],T.prototype,"reviewSubmissionError",2);S([f({type:Boolean})],T.prototype,"reviewAddEditRequested",2);S([f({type:Object})],T.prototype,"reviewService",2);S([f({type:String})],T.prototype,"token",2);S([f({type:String})],T.prototype,"endpointPath",2);S([f({type:Object})],T.prototype,"fetchHandler",2);S([M()],T.prototype,"activeReviewService",2);S([M()],T.prototype,"displayReviewForm",2);S([M()],T.prototype,"showAllReviews",2);S([M()],T.prototype,"filteredReviews",2);S([M()],T.prototype,"currentReview",2);S([M()],T.prototype,"reviewsCount",2);S([M()],T.prototype,"recaptchaActivated",2);S([pi(".reviews-list > ia-review")],T.prototype,"listedReviews",2);T=S([Lt("ia-reviews"),Dt()],T);const Cn=Object.freeze(Object.defineProperty({__proto__:null,get IAReviews(){return T}},Symbol.toStringTag,{value:"Module"}));export{Ti as R,Cn as i};
