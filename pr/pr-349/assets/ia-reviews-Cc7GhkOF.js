import{m as y,b as p,r as M,n as f,e as At,d as xt,i as Lt,A as I,q as Dr,s as _e,c as Ct}from"./index-DUE7JCHr.js";import{r as fi}from"./query-all-RxHbtxuI.js";import{l as Ot}from"./localized-decorator-Dsafqb0x.js";import"./ia-button-CQKBW1Ri.js";import{o as pi}from"./if-defined-DjMzK3lA.js";import{Review as mi}from"./index-B5Q-AFxC.js";function pr(r){return new Promise(t=>setTimeout(t,r))}class St{constructor(t){this.maxRetries=2,this.transientStatusCodes=new Set([408,429,500,502,503,504,522]),t?.maxRetries!==void 0&&(this.maxRetries=t.maxRetries),t?.transientStatusCodes!==void 0&&(this.transientStatusCodes=t.transientStatusCodes)}shouldRetry(t,i){return t===null||i>this.maxRetries?!1:this.transientStatusCodes.has(t.status)}retryDelay(t,i){const s=i?.headers.get("Retry-After");if(s){const o=parseInt(s,10);if(!isNaN(o))return o*1e3}return Math.min(500*2**t,1e4)}}St.shared=new St;class _t{shouldRetry(){return!1}retryDelay(){return null}}_t.shared=new _t;class Dt{}Dt.default=St.shared;Dt.noRetry=_t.shared;const Ir=r=>{if(r)return"requestInit"in r||"retryConfig"in r||"includeCsrfToken"in r?r:{requestInit:r}};class vi{constructor(t){this.retryConfig=Dt.default,this.eventCategory="offshootFetchRetry",t?.analyticsHandler&&(this.analyticsHandler=t.analyticsHandler),t?.retryConfig&&(this.retryConfig=t.retryConfig)}async fetchRetry(t,i){const s=Ir(i);return await this.doFetchRetry(t,0,s)}async doFetchRetry(t,i,s){var o,u;const d=typeof t=="string"?t:t.url;try{const v=await fetch(t,s?.requestInit);if(v.ok)return v;v.status>=400&&v.status<600&&this.log4xx5xxResponse(v);const b=(o=s?.retryConfig)!==null&&o!==void 0?o:this.retryConfig;if(b.shouldRetry(v,i)){const D=b.retryDelay(i,v);if(D!==null)return await pr(D),this.logRetryEvent(d,i,v.statusText,v.status),this.doFetchRetry(t,i+1,s)}return this.logFailureEvent(d,v.status),v}catch(v){if(this.isContentBlockerError(v))throw this.logContentBlockingEvent(d,v),v;const b=(u=s?.retryConfig)!==null&&u!==void 0?u:this.retryConfig;if(b.shouldRetry(null,i)){const D=b.retryDelay(i);if(D!==null)return await pr(D),this.logRetryEvent(d,i,v,v),this.doFetchRetry(t,i+1,s)}throw this.logFailureEvent(d,v),v}}isContentBlockerError(t){return t instanceof TypeError?t.message.toLowerCase().includes("content blocker"):!1}logRetryEvent(t,i,s,o){var u;(u=this.analyticsHandler)===null||u===void 0||u.sendEvent({category:this.eventCategory,action:"retryingFetch",label:`retryNumber: ${i}, code: ${o}, status: ${s}, url: ${t}`})}logFailureEvent(t,i){var s;(s=this.analyticsHandler)===null||s===void 0||s.sendEvent({category:this.eventCategory,action:"fetchFailed",label:`error: ${i}, url: ${t}`})}log4xx5xxResponse(t){var i;const s=t.status;(i=this.analyticsHandler)===null||i===void 0||i.sendEvent({category:this.eventCategory,action:`status${s}Response`,label:`url: ${t.url}`})}logContentBlockingEvent(t,i){var s;(s=this.analyticsHandler)===null||s===void 0||s.sendEvent({category:this.eventCategory,action:"contentBlockerDetectedNotRetrying",label:`error: ${i}, url: ${t}`})}}const gi=new Set(["POST","PUT","DELETE","PATCH"]);class It{constructor(t){this.apiBaseUrl="",this.fetchRetrier=new vi,t?.apiBaseUrl?this.apiBaseUrl=t.apiBaseUrl:t?.iaApiBaseUrl&&(this.apiBaseUrl=t.iaApiBaseUrl),t?.fetchRetrier&&(this.fetchRetrier=t.fetchRetrier),t?.searchParams?this.searchParams=t.searchParams:this.searchParams=window.location.search,t?.getCsrfToken&&(this.getCsrfToken=t.getCsrfToken)}async fetch(t,i){let s=t;if(new URLSearchParams(this.searchParams).get("reCache")==="1"){const d=typeof t=="string"?t:t.url;s=this.addSearchParams(d,{reCache:"1"})}const u=await this.withCsrfToken(s,i);return this.fetchRetrier.fetchRetry(s,u)}async fetchApiResponse(t,i){const s={};i?.includeCredentials&&(s.credentials="include"),i?.method&&(s.method=i.method),i?.body&&(s.body=i.body);const o=new Headers({Accept:"application/json"});i?.headers&&new Headers(i.headers).forEach((b,j)=>{o.set(j,b)}),s.headers=o;const u=i?.queryParams?this.addSearchParams(t,i.queryParams):t;return await(await this.fetch(u,{requestInit:s,retryConfig:i?.retryConfig,includeCsrfToken:i?.includeCsrfToken})).json()}async fetchApiPathResponse(t,i){const s=`${this.apiBaseUrl}${t}`;return this.fetchApiResponse(s,i)}async fetchIAApiResponse(t,i){return this.fetchApiPathResponse(t,i)}async withCsrfToken(t,i){var s,o,u,d;if(!this.getCsrfToken)return i;const v=(s=Ir(i))!==null&&s!==void 0?s:{};if(!v.includeCsrfToken)return i;const b=(o=v.requestInit)!==null&&o!==void 0?o:{},j=((d=(u=b.method)!==null&&u!==void 0?u:typeof t!="string"?t.method:void 0)!==null&&d!==void 0?d:"GET").toUpperCase();if(!gi.has(j))return i;const D=new Headers(b.headers);return D.has("X-CSRF-Token")?i:(D.set("X-CSRF-Token",await this.getCsrfToken()),{...v,requestInit:{...b,headers:D}})}addSearchParams(t,i){const s=t.indexOf("#"),o=s===-1?"":t.slice(s),u=s===-1?t:t.slice(0,s),d=u.indexOf("?"),v=d===-1?u:u.slice(0,d),b=new URLSearchParams(d===-1?"":u.slice(d+1)),j=It.asSearchParams(i),D=new Set;j.forEach((Pe,Q)=>{D.has(Q)||(D.add(Q),b.delete(Q))}),j.forEach((Pe,Q)=>{b.append(Q,Pe)});const X=b.toString();return`${v}${X?`?${X}`:""}${o}`}static asSearchParams(t){if(t instanceof URLSearchParams)return t;const i=new URLSearchParams;return Object.entries(t).forEach(([s,o])=>{o!=null&&i.append(s,String(o))}),i}}class kr extends It{constructor(t){var i;const s={...t};s.iaApiBaseUrl=(i=t?.iaApiBaseUrl)!==null&&i!==void 0?i:"https://archive.org",super(s)}}const yi="/write-review.php",wi="/edit-reviews.php";class bi{constructor(t){this.fetchHandler=t?.fetchHandler??new kr,this.baseHost=t?.baseHost??"https://archive.org",this.submitPath=t?.submitPath??yi,this.deletePath=t?.deletePath??wi,this.deleteMethod=t?.deleteMethod??"POST"}async submitReview(t){const i=new URLSearchParams;return i.append("identifier",t.identifier),i.append("field_reviewtitle",t.title),i.append("field_reviewbody",t.body),i.append("field_stars",t.stars??"0"),t.recaptchaToken&&i.append("g-recaptcha-response",t.recaptchaToken),i.append("submitter","review-form"),this.request(`${this.baseHost}${this.submitPath}`,{method:"POST",body:i})}async deleteReview(t){const i=new URLSearchParams;i.append("identifier",t.identifier),i.append("deleteReviewer",t.reviewer),t.reviewerItemname&&i.append("deleteReviewerItemname",t.reviewerItemname);const s=`${this.baseHost}${this.deletePath}?${i.toString()}`;return this.request(s,{method:this.deleteMethod})}async request(t,i){try{const s=await this.fetchHandler.fetch(t,{requestInit:{method:i.method,body:i.body,credentials:"include"},includeCsrfToken:!0});return await this.parseResult(s)}catch(s){return console.error("Review request failed",s),{success:!1,error:this.genericError}}}async parseResult(t){let i;try{i=await t.json()}catch{i=void 0}return t.ok?!i||i.success?{success:!0}:{success:!1,error:i.error??this.genericError}:{success:!1,error:i?.error??this.genericError}}get genericError(){return y("Sorry, something went wrong. Please try again later.")}}function Ti(r){return!!(r.token||r.endpointPath||r.fetchHandler)}class Si{constructor(t){this.token=t.token??"",this.submitUrl=`${t.baseHost}${t.endpointPath??"/write-review.php"}`,this.deleteUrl=`${t.baseHost}/edit-reviews.php`,this.fetchHandler=t.fetchHandler??new kr}async submitReview(t){const i=new URLSearchParams;t.recaptchaToken&&i.append("g-recaptcha-response",t.recaptchaToken),i.append("field_stars",t.stars??"0"),i.append("field_reviewtitle",t.title),i.append("field_reviewbody",t.body),i.append("field_reviewtoken",this.token),t.identifier&&i.append("identifier",t.identifier),i.append("submitter","review-form");try{const s=await this.fetchHandler.fetchApiResponse(this.submitUrl,{method:"POST",includeCredentials:!0,body:i});return s?.success===!0?{success:!0}:{success:!1,error:s?.error}}catch(s){return console.error("Review request failed",s),{success:!1}}}async deleteReview(t){const i=new URLSearchParams({identifier:t.identifier,deleteReviewer:t.reviewer,deleteReviewerItemname:t.reviewerItemname??"",csrf_token:this.token});try{const s=await fetch(`${this.deleteUrl}?${i}`,{method:"POST"});if(!s.ok)throw new Error(`Delete failed: ${s.status}`);return{success:!0}}catch(s){return console.error("Review request failed",s),{success:!1}}}}function kt(r){return new Si(r)}const _i="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%232C2C2C'%20/%3e%3c/svg%3e";function mr(r=""){if(r.length<=40)return r;const i=r.substring(0,40)+"...";return p`<span title="${r}">${i}</span>`}function vr(r,t){(t==null||t>r.length)&&(t=r.length);for(var i=0,s=Array(t);i<t;i++)s[i]=r[i];return s}function Ei(r){if(Array.isArray(r))return r}function Ri(r,t){var i=r==null?null:typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(i!=null){var s,o,u,d,v=[],b=!0,j=!1;try{if(u=(i=i.call(r)).next,t!==0)for(;!(b=(s=u.call(i)).done)&&(v.push(s.value),v.length!==t);b=!0);}catch(D){j=!0,o=D}finally{try{if(!b&&i.return!=null&&(d=i.return(),Object(d)!==d))return}finally{if(j)throw o}}return v}}function Ai(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function xi(r,t){return Ei(r)||Ri(r,t)||Li(r,t)||Ai()}function Li(r,t){if(r){if(typeof r=="string")return vr(r,t);var i={}.toString.call(r).slice(8,-1);return i==="Object"&&r.constructor&&(i=r.constructor.name),i==="Map"||i==="Set"?Array.from(r):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?vr(r,t):void 0}}const Pr=Object.entries,gr=Object.setPrototypeOf,Ci=Object.isFrozen,Oi=Object.getPrototypeOf,Di=Object.getOwnPropertyDescriptor;let k=Object.freeze,P=Object.seal,Se=Object.create,Mr=typeof Reflect<"u"&&Reflect,Et=Mr.apply,Rt=Mr.construct;k||(k=function(t){return t});P||(P=function(t){return t});Et||(Et=function(t,i){for(var s=arguments.length,o=new Array(s>2?s-2:0),u=2;u<s;u++)o[u-2]=arguments[u];return t.apply(i,o)});Rt||(Rt=function(t){for(var i=arguments.length,s=new Array(i>1?i-1:0),o=1;o<i;o++)s[o-1]=arguments[o];return new t(...s)});const ce=O(Array.prototype.forEach),Ii=O(Array.prototype.lastIndexOf),yr=O(Array.prototype.pop),Oe=O(Array.prototype.push),ki=O(Array.prototype.splice),Ee=Array.isArray,ke=O(String.prototype.toLowerCase),vt=O(String.prototype.toString),wr=O(String.prototype.match),De=O(String.prototype.replace),br=O(String.prototype.indexOf),Pi=O(String.prototype.trim),Mi=O(Number.prototype.toString),$i=O(Boolean.prototype.toString),Tr=typeof BigInt>"u"?null:O(BigInt.prototype.toString),Sr=typeof Symbol>"u"?null:O(Symbol.prototype.toString),F=O(Object.prototype.hasOwnProperty),Ie=O(Object.prototype.toString),$=O(RegExp.prototype.test),re=Ni(TypeError);function O(r){return function(t){t instanceof RegExp&&(t.lastIndex=0);for(var i=arguments.length,s=new Array(i>1?i-1:0),o=1;o<i;o++)s[o-1]=arguments[o];return Et(r,t,s)}}function Ni(r){return function(){for(var t=arguments.length,i=new Array(t),s=0;s<t;s++)i[s]=arguments[s];return Rt(r,i)}}function w(r,t){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ke;if(gr&&gr(r,null),!Ee(t))return r;let s=t.length;for(;s--;){let o=t[s];if(typeof o=="string"){const u=i(o);u!==o&&(Ci(t)||(t[s]=u),o=u)}r[o]=!0}return r}function Ui(r){for(let t=0;t<r.length;t++)F(r,t)||(r[t]=null);return r}function W(r){const t=Se(null);for(const s of Pr(r)){var i=xi(s,2);const o=i[0],u=i[1];F(r,o)&&(Ee(u)?t[o]=Ui(u):u&&typeof u=="object"&&u.constructor===Object?t[o]=W(u):t[o]=u)}return t}function Hi(r){switch(typeof r){case"string":return r;case"number":return Mi(r);case"boolean":return $i(r);case"bigint":return Tr?Tr(r):"0";case"symbol":return Sr?Sr(r):"Symbol()";case"undefined":return Ie(r);case"function":case"object":{if(r===null)return Ie(r);const t=r,i=q(t,"toString");if(typeof i=="function"){const s=i(t);return typeof s=="string"?s:Ie(s)}return Ie(r)}default:return Ie(r)}}function q(r,t){for(;r!==null;){const s=Di(r,t);if(s){if(s.get)return O(s.get);if(typeof s.value=="function")return O(s.value)}r=Oi(r)}function i(){return null}return i}function Fi(r){try{return $(r,""),!0}catch{return!1}}const _r=k(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),gt=k(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),yt=k(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Bi=k(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),wt=k(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),ji=k(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),Er=k(["#text"]),Rr=k(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),bt=k(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Ar=k(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ve=k(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),zi=P(/{{[\w\W]*|^[\w\W]*}}/g),Gi=P(/<%[\w\W]*|^[\w\W]*%>/g),Wi=P(/\${[\w\W]*/g),Yi=P(/^data-[\-\w.\u00B7-\uFFFF]+$/),qi=P(/^aria-[\-\w]+$/),xr=P(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Xi=P(/^(?:\w+script|data):/i),Vi=P(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Ki=P(/^html$/i),Zi=P(/^[a-z][.\w]*(-[.\w]+)+$/i),Lr=P(/<[/\w!]/g),Cr=P(/<[/\w]/g),Qi=P(/<\/no(script|embed|frames)/i),Ji=P(/\/>/i),G={element:1,attribute:2,text:3,cdataSection:4,entityReference:5,entityNode:6,processingInstruction:7,comment:8,document:9,documentType:10,documentFragment:11,notation:12},$r=["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"],en=k(w({},$r)),tn=(function(){const r={};return ce($r,t=>{r[t]=P(new RegExp("</"+t+"(?=[\\t\\n\\f\\r />])","i"))}),k(r)})(),rn=function(){return typeof window>"u"?null:window},nn=function(t,i){if(typeof t!="object"||typeof t.createPolicy!="function")return null;let s=null;const o="data-tt-policy-suffix";i&&i.hasAttribute(o)&&(s=i.getAttribute(o));const u="dompurify"+(s?"#"+s:"");try{return t.createPolicy(u,{createHTML(d){return d},createScriptURL(d){return d}})}catch{return console.warn("TrustedTypes policy "+u+" could not be created."),null}},Or=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},ie=function(t,i,s,o){return F(t,i)&&Ee(t[i])?w(o.base?W(o.base):{},t[i],o.transform):s},Tt=function(t,i,s){const o=F(t,i)?t[i]:void 0;return o&&typeof o=="object"?W(o):s()};function Nr(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:rn();const t=l=>Nr(l);if(t.version="3.4.16",t.removed=[],!r||!r.document||r.document.nodeType!==G.document||!r.Element)return t.isSupported=!1,t;let i=r.document;const s=i,o=s.currentScript;r.DocumentFragment;const u=r.HTMLTemplateElement,d=r.Node,v=r.Element,b=r.NodeFilter;r.NamedNodeMap===void 0&&(r.NamedNodeMap||r.MozNamedAttrMap),r.HTMLFormElement;const j=r.DOMParser,D=r.trustedTypes,X=v.prototype,Pe=q(X,"cloneNode"),Q=q(X,"remove"),Pt=q(X,"removeAttributeNode"),Ur=q(X,"nextSibling"),ue=q(X,"childNodes"),he=q(X,"parentNode"),Mt=q(X,"shadowRoot"),Ze=q(X,"attributes"),ne=d&&d.prototype?q(d.prototype,"nodeType"):null,de=d&&d.prototype?q(d.prototype,"nodeName"):null,Me=d&&d.prototype?q(d.prototype,"ownerDocument"):null,Re=function(e){return ne?ne(e):e.nodeType},Qe=function(e){return de?de(e):e.nodeName};if(typeof u=="function"){const l=i.createElement("template");l.content&&l.content.ownerDocument&&(i=l.content.ownerDocument)}let H,se="",Je,$t=!1,Ae=0;const Nt=function(){if(Ae>0)throw re('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},fe=function(e){Nt(),Ae++;try{return H.createHTML(e)}finally{Ae--}},Hr=function(e){Nt(),Ae++;try{return H.createScriptURL(e)}finally{Ae--}},Fr=function(){return $t||(Je=nn(D,o),$t=!0),Je},$e=i,et=$e.implementation,Ut=$e.createNodeIterator,Br=$e.createDocumentFragment,jr=$e.getElementsByTagName,zr=s.importNode;let E=Or();t.isSupported=typeof Pr=="function"&&typeof he=="function"&&et&&et.createHTMLDocument!==void 0;const Gr=zi,Wr=Gi,Yr=Wi,qr=Yi,Xr=qi,Vr=Xi,Ht=Vi,Kr=Zi;let Ft=xr,R=null;const tt=w({},[..._r,...gt,...yt,...wt,...Er]);let A=null;const rt=w({},[...Rr,...bt,...Ar,...Ve]);let V=Object.seal(Se(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),xe=null,Bt=null;const J=Object.seal(Se(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let jt=!0,it=!0,zt=!1,Gt=!0,ee=!1,ae=!0,oe=!1,nt=!1,Ne=null,Ue=null,st=!1,pe=!1,He=!1,Fe=!1,Wt=!0,Yt=!1;const qt="user-content-";let at=!0,ot=!1,me={},ve=null;const Xt=w({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let Vt=null;const Kt=w({},["audio","video","img","source","image","track"]);let Zt=null;const Qt=w({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Be="http://www.w3.org/1998/Math/MathML",je="http://www.w3.org/2000/svg",K="http://www.w3.org/1999/xhtml";let ge=K,lt=!1,ct=null;const Zr=w({},[Be,je,K],vt),Jt=k(["mi","mo","mn","ms","mtext"]);let ut=w({},Jt);const er=k(["annotation-xml"]);let ht=w({},er);const Qr=w({},["title","style","font","a","script"]);let Le=null;const Jr=["application/xhtml+xml","text/html"],ei="text/html";let C=null,ye=null;const ti=i.createElement("form"),tr=function(e){return e instanceof RegExp||e instanceof Function},dt=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(ye&&ye===e)return;(!e||typeof e!="object")&&(e={}),e=W(e),Le=Jr.indexOf(e.PARSER_MEDIA_TYPE)===-1?ei:e.PARSER_MEDIA_TYPE,C=Le==="application/xhtml+xml"?vt:ke,R=ie(e,"ALLOWED_TAGS",tt,{transform:C}),A=ie(e,"ALLOWED_ATTR",rt,{transform:C}),ct=ie(e,"ALLOWED_NAMESPACES",Zr,{transform:vt}),Zt=ie(e,"ADD_URI_SAFE_ATTR",Qt,{transform:C,base:Qt}),Vt=ie(e,"ADD_DATA_URI_TAGS",Kt,{transform:C,base:Kt}),ve=ie(e,"FORBID_CONTENTS",Xt,{transform:C}),xe=ie(e,"FORBID_TAGS",W({}),{transform:C}),Bt=ie(e,"FORBID_ATTR",W({}),{transform:C}),me=F(e,"USE_PROFILES")?e.USE_PROFILES&&typeof e.USE_PROFILES=="object"?W(e.USE_PROFILES):e.USE_PROFILES:!1,jt=e.ALLOW_ARIA_ATTR!==!1,it=e.ALLOW_DATA_ATTR!==!1,zt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Gt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,ee=e.SAFE_FOR_TEMPLATES||!1,ae=e.SAFE_FOR_XML!==!1,oe=e.WHOLE_DOCUMENT||!1,pe=e.RETURN_DOM||!1,He=e.RETURN_DOM_FRAGMENT||!1,Fe=e.RETURN_TRUSTED_TYPE||!1,st=e.FORCE_BODY||!1,Wt=e.SANITIZE_DOM!==!1,Yt=e.SANITIZE_NAMED_PROPS||!1,at=e.KEEP_CONTENT!==!1,ot=e.IN_PLACE||!1,Ft=Fi(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:xr,ge=typeof e.NAMESPACE=="string"?e.NAMESPACE:K,ut=Tt(e,"MATHML_TEXT_INTEGRATION_POINTS",()=>w({},Jt)),ht=Tt(e,"HTML_INTEGRATION_POINTS",()=>w({},er));const n=Tt(e,"CUSTOM_ELEMENT_HANDLING",()=>Se(null));if(V=Se(null),F(n,"tagNameCheck")&&tr(n.tagNameCheck)&&(V.tagNameCheck=n.tagNameCheck),F(n,"attributeNameCheck")&&tr(n.attributeNameCheck)&&(V.attributeNameCheck=n.attributeNameCheck),F(n,"allowCustomizedBuiltInElements")&&typeof n.allowCustomizedBuiltInElements=="boolean"&&(V.allowCustomizedBuiltInElements=n.allowCustomizedBuiltInElements),P(V),ee&&(it=!1),He&&(pe=!0),me&&(R=w({},Er),A=Se(null),me.html===!0&&(w(R,_r),w(A,Rr)),me.svg===!0&&(w(R,gt),w(A,bt),w(A,Ve)),me.svgFilters===!0&&(w(R,yt),w(A,bt),w(A,Ve)),me.mathMl===!0&&(w(R,wt),w(A,Ar),w(A,Ve))),J.tagCheck=null,J.attributeCheck=null,F(e,"ADD_TAGS")&&(typeof e.ADD_TAGS=="function"?J.tagCheck=e.ADD_TAGS:Ee(e.ADD_TAGS)&&(R===tt&&(R=W(R)),w(R,e.ADD_TAGS,C))),F(e,"ADD_ATTR")&&(typeof e.ADD_ATTR=="function"?J.attributeCheck=e.ADD_ATTR:Ee(e.ADD_ATTR)&&(A===rt&&(A=W(A)),w(A,e.ADD_ATTR,C))),F(e,"ADD_FORBID_CONTENTS")&&Ee(e.ADD_FORBID_CONTENTS)&&(ve===Xt&&(ve=W(ve)),w(ve,e.ADD_FORBID_CONTENTS,C)),at&&(R["#text"]=!0),oe&&w(R,["html","head","body"]),R.table&&(w(R,["tbody"]),delete xe.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!="function")throw re('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw re('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const a=H;H=e.TRUSTED_TYPES_POLICY;try{se=fe("")}catch(c){throw H=a,c}}else e.TRUSTED_TYPES_POLICY===null?(H=void 0,se=""):(H===void 0&&(H=Fr()),H&&typeof se=="string"&&(se=fe("")));k&&k(e),ye=e},rr=w({},[...gt,...yt,...Bi]),ir=w({},[...wt,...ji]),ri=function(e,n,a){return n.namespaceURI===K?e==="svg":n.namespaceURI===Be?e==="svg"&&(a==="annotation-xml"||ut[a]):!!rr[e]},ii=function(e,n,a){return n.namespaceURI===K?e==="math":n.namespaceURI===je?e==="math"&&ht[a]:!!ir[e]},ni=function(e,n,a){return n.namespaceURI===je&&!ht[a]||n.namespaceURI===Be&&!ut[a]?!1:!ir[e]&&(Qr[e]||!rr[e])},si=function(e){let n=he(e);(!n||!n.tagName)&&(n={namespaceURI:ge,tagName:"template"});const a=ke(e.tagName),c=ke(n.tagName);return ct[e.namespaceURI]?e.namespaceURI===je?ri(a,n,c):e.namespaceURI===Be?ii(a,n,c):e.namespaceURI===K?ni(a,n,c):!!(Le==="application/xhtml+xml"&&ct[e.namespaceURI]):!1},te=function(e){Oe(t.removed,{element:e});try{he(e).removeChild(e)}catch{if(Q(e),!he(e))throw re("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},nr=function(e,n,a){try{Pt(e,n)}catch{try{e.removeAttribute(a)}catch{}}},ze=function(e){Ge(e);const n=ue(e);if(n){const c=[];ce(n,h=>{Oe(c,h)}),ce(c,h=>{try{Q(h)}catch{}})}const a=Ze(e);if(a)for(let c=a.length-1;c>=0;--c){const h=a[c],m=h&&h.name;typeof m=="string"&&nr(e,h,m)}},le=function(e,n,a){if(!a)try{a=n.getAttributeNode(e)}catch{a=null}Oe(t.removed,{attribute:a||null,from:n});try{a?Pt(n,a):n.removeAttribute(e)}catch{try{n.removeAttribute(e)}catch{}}if(e==="is")if(pe||He)try{te(n)}catch{}else try{n.setAttribute(e,"")}catch{}},ai=function(e){const n=Ze(e);if(n)for(let a=n.length-1;a>=0;--a){const c=n[a],h=c&&c.name;typeof h!="string"||A[C(h)]||nr(e,c,h)}},Ge=function(e){const n=[e];for(;n.length>0;){const a=n.pop();Re(a)===G.element&&ai(a);const c=ue(a);if(c)for(let h=c.length-1;h>=0;--h)n.push(c[h])}},sr=function(e,n){return ae?e==="patchsrc"?!0:e==="for"&&n!=="label"&&n!=="output":!1},oi=function(e){if(!ae)return;const n=[e];for(;n.length>0;){const a=n.pop(),c=Re(a);if(c===G.processingInstruction||c===G.comment&&$(Cr,a.data)){try{Q(a)}catch{}continue}if(c===G.element){const m=a,g=C(Qe(a));try{m.hasAttribute&&m.hasAttribute("patchsrc")&&m.removeAttribute("patchsrc"),m.hasAttribute&&m.hasAttribute("for")&&sr("for",g)&&m.removeAttribute("for")}catch{}}const h=ue(a);if(h)for(let m=h.length-1;m>=0;--m)n.push(h[m])}},ar=function(e){let n=null,a=null;if(st)e="<remove></remove>"+e;else{const m=wr(e,/^[\r\n\t ]+/);a=m&&m[0]}Le==="application/xhtml+xml"&&ge===K&&(e='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+e+"</body></html>");const c=H?fe(e):e;if(ge===K)try{n=new j().parseFromString(c,Le)}catch{}if(!n||!n.documentElement){n=et.createDocument(ge,"template",null);try{n.documentElement.innerHTML=lt?se:c}catch{}}const h=n.body||n.documentElement;return e&&a&&h.insertBefore(i.createTextNode(a),h.childNodes[0]||null),ge===K?jr.call(n,oe?"html":"body")[0]:oe?n.documentElement:h},or=function(e){const n=Me?Me(e):e.ownerDocument;return Ut.call(n||e,e,b.SHOW_ELEMENT|b.SHOW_COMMENT|b.SHOW_TEXT|b.SHOW_PROCESSING_INSTRUCTION|b.SHOW_CDATA_SECTION,null)},We=function(e){return e=De(e,Gr," "),e=De(e,Wr," "),e=De(e,Yr," "),e},ft=function(e){var n;e.normalize();const a=Me?Me(e):e.ownerDocument,c=Ut.call(a||e,e,b.SHOW_TEXT|b.SHOW_COMMENT|b.SHOW_CDATA_SECTION|b.SHOW_PROCESSING_INSTRUCTION,null);let h=c.nextNode();for(;h;)h.data=We(h.data),h=c.nextNode();const m=(n=e.querySelectorAll)===null||n===void 0?void 0:n.call(e,"template");m&&ce(m,g=>{we(g.content)&&ft(g.content)})},Ye=function(e){const n=de?de(e):null;return typeof n!="string"||C(n)!=="form"?!1:typeof e.nodeName!="string"||typeof e.textContent!="string"||typeof e.removeChild!="function"||e.attributes!==Ze(e)||typeof e.removeAttribute!="function"||typeof e.removeAttributeNode!="function"||typeof e.getAttributeNode!="function"||typeof e.setAttribute!="function"||typeof e.namespaceURI!="string"||typeof e.insertBefore!="function"||typeof e.hasChildNodes!="function"||e.nodeType!==ne(e)||e.childNodes!==ue(e)},we=function(e){if(!ne||typeof e!="object"||e===null)return!1;try{return ne(e)===G.documentFragment}catch{return!1}},Ce=function(e){if(!ne||typeof e!="object"||e===null)return!1;try{return typeof ne(e)=="number"}catch{return!1}};function Z(l,e,n){l.length!==0&&ce(l,a=>{a.call(t,e,n,ye)})}const li=function(e,n){return!!(ae&&e.hasChildNodes()&&!Ce(e.firstElementChild)&&$(Lr,e.textContent)&&$(Lr,e.innerHTML)||ae&&e.namespaceURI===K&&en[n]&&(Ce(e.firstElementChild)||typeof e.textContent=="string"&&$(tn[n],e.textContent))||e.nodeType===G.processingInstruction||ae&&e.nodeType===G.comment&&$(Cr,e.data))},qe=function(e,n){if(e instanceof RegExp)return $(e,n);if(e instanceof Function){for(var a=arguments.length,c=new Array(a>2?a-2:0),h=2;h<a;h++)c[h-2]=arguments[h];return!!e(n,...c)}return!1},ci=function(e,n,a){if(!xe[n]&&hr(n)&&qe(V.tagNameCheck,n))return!1;if(at&&!ve[n]){const c=he(e),h=ue(e);if(h&&c){const m=h.length;for(let g=m-1;g>=0;--g){const L=e===a?Pe(h[g],!0):h[g];c.insertBefore(L,Ur(e))}}}return te(e),!0},lr=function(e,n,a,c){return e.length===0?n:n===a||n===c?W(n):n},be=function(e,n){return e===n||he(e)!==null?!1:(ot&&Ge(e),!0)},cr=function(e,n){if(Z(E.beforeSanitizeElements,e,null),be(e,n))return!0;if(Ye(e))return te(e),!0;const a=C(Qe(e));if(R=lr(E.uponSanitizeElement,R,tt,Ne),Z(E.uponSanitizeElement,e,{tagName:a,allowedTags:R}),be(e,n))return!0;if(li(e,a))return te(e),!0;if(xe[a]||!(J.tagCheck instanceof Function&&J.tagCheck(a))&&!R[a]){const c=ci(e,a,n);return c===!1&&(Z(E.afterSanitizeElements,e,null),be(e,n))?!0:c}if(Re(e)===G.element&&!si(e)||(a==="noscript"||a==="noembed"||a==="noframes")&&$(Qi,e.innerHTML))return te(e),!0;if(ee&&e.nodeType===G.text){const c=We(e.textContent);e.textContent!==c&&(Oe(t.removed,{element:e.cloneNode()}),e.textContent=c)}return Z(E.afterSanitizeElements,e,null),be(e,n)},ur=function(e,n,a){if(Bt[n]||sr(n,e)||Wt&&(n==="id"||n==="name")&&(a in i||a in ti))return!1;const c=A[n]||J.attributeCheck instanceof Function&&J.attributeCheck(n,e);return it&&$(qr,n)||jt&&$(Xr,n)?!0:c?Zt[n]||$(Ft,De(a,Ht,""))||(n==="src"||n==="xlink:href"||n==="href")&&e!=="script"&&br(a,"data:")===0&&Vt[e]||zt&&!$(Vr,De(a,Ht,""))?!0:!a:hr(e)&&qe(V.tagNameCheck,e)&&qe(V.attributeNameCheck,n,e)||n==="is"&&V.allowCustomizedBuiltInElements&&qe(V.tagNameCheck,a)},ui=w({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),hr=function(e){return!ui[ke(e)]&&$(Kr,e)},hi=function(e,n,a,c){if(H&&typeof D=="object"&&typeof D.getAttributeType=="function"&&!a)switch(D.getAttributeType(e,n)){case"TrustedHTML":return fe(c);case"TrustedScriptURL":return Hr(c)}return c},di=function(e,n,a,c){try{return a?e.setAttributeNS(a,n,c):e.setAttribute(n,c),Ye(e)?(te(e),!1):!0}catch{return le(n,e),!1}},dr=function(e,n){if(Z(E.beforeSanitizeAttributes,e,null),be(e,n))return;const a=e.attributes;if(!a||Ye(e))return;A=lr(E.uponSanitizeAttribute,A,rt,Ue);const c={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:A,forceKeepAttr:void 0};let h=a.length;const m=C(e.nodeName);for(;h--;){const g=a[h],L=g.name,Y=g.namespaceURI,z=g.value,Te=C(L),mt=z;let N=L==="value"?mt:Pi(mt),fr=!1;if(c.attrName=Te,c.attrValue=N,c.keepAttr=!0,c.forceKeepAttr=void 0,Z(E.uponSanitizeAttribute,e,c),N=c.attrValue,Yt&&(Te==="id"||Te==="name")&&br(N,qt)!==0&&(le(L,e,g),N=qt+N,fr=!0),ae&&$(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,N)){le(L,e,g);continue}if(Te==="attributename"&&wr(N,"href")){le(L,e,g);continue}if(!c.forceKeepAttr){if(!c.keepAttr){le(L,e,g);continue}if(!Gt&&$(Ji,N)){le(L,e,g);continue}if(ee&&(N=We(N)),!ur(m,Te,N)){le(L,e,g);continue}N=hi(m,Te,Y,N),N!==mt&&di(e,L,Y,N)&&fr&&yr(t.removed)}}Z(E.afterSanitizeAttributes,e,null),be(e,n)},Xe=function(e){let n=null;const a=or(e);for(Z(E.beforeSanitizeShadowDOM,e,null);n=a.nextNode();)if(Z(E.uponSanitizeShadowNode,n,null),cr(n,e),dr(n,e),we(n.content)&&Xe(n.content),Re(n)===G.element){const c=Mt(n);we(c)&&(pt(c),Xe(c))}Z(E.afterSanitizeShadowDOM,e,null)},pt=function(e){const n=[{node:e,shadow:null}];for(;n.length>0;){const a=n.pop();if(a.shadow){Xe(a.shadow);continue}const c=a.node,h=Re(c)===G.element,m=ue(c);if(m)for(let g=m.length-1;g>=0;--g)n.push({node:m[g],shadow:null});if(h){const g=de?de(c):null;if(typeof g=="string"&&C(g)==="template"){const L=c.content;we(L)&&n.push({node:L,shadow:null})}}if(h){const g=Mt(c);we(g)&&n.push({node:null,shadow:g},{node:g,shadow:null})}}};return t.sanitize=function(l){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=null,a=null,c=null,h=null;if(lt=!l,lt&&(l="<!-->"),typeof l!="string"&&!Ce(l)&&(l=Hi(l),typeof l!="string"))throw re("dirty is not a string, aborting");if(!t.isSupported)return l;nt?(R=Ne,A=Ue):dt(e),(E.uponSanitizeElement.length>0||E.uponSanitizeAttribute.length>0)&&(R=W(R)),E.uponSanitizeAttribute.length>0&&(A=W(A)),t.removed=[];const m=ot&&typeof l!="string"&&Ce(l);if(m){oi(l);const Y=Qe(l);if(typeof Y=="string"){const z=C(Y);if(!R[z]||xe[z])throw ze(l),re("root node is forbidden and cannot be sanitized in-place")}if(Ye(l))throw ze(l),re("root node is clobbered and cannot be sanitized in-place");try{pt(l)}catch(z){throw ze(l),z}}else if(Ce(l))n=ar("<!---->"),a=n.ownerDocument.importNode(l,!0),a.nodeType===G.element&&a.nodeName==="BODY"||a.nodeName==="HTML"?n=a:n.appendChild(a),pt(n);else{if(!pe&&!ee&&!oe&&l.indexOf("<")===-1)return H&&Fe?fe(l):l;if(n=ar(l),!n)return pe?null:Fe?se:""}n&&st&&te(n.firstChild);const g=m?l:n;try{const Y=or(g);for(;c=Y.nextNode();)cr(c,g),dr(c,g),we(c.content)&&Xe(c.content)}catch(Y){throw m&&(ze(l),ce(t.removed,z=>{z.element&&Ge(z.element)})),Y}if(m){let Y=!1;if(ce(t.removed,z=>{z.element&&(z.element===l&&(Y=!0),Ge(z.element))}),Y)throw re("a node selected for removal could not be safely returned; refusing to sanitize in place");return ee&&ft(l),l}if(pe){if(ee&&ft(n),He)for(h=Br.call(n.ownerDocument);n.firstChild;)h.appendChild(n.firstChild);else h=n;return(A.shadowroot||A.shadowrootmode)&&(h=zr.call(s,h,!0)),h}let L=oe?n.outerHTML:n.innerHTML;return oe&&R["!doctype"]&&n.ownerDocument&&n.ownerDocument.doctype&&n.ownerDocument.doctype.name&&$(Ki,n.ownerDocument.doctype.name)&&(L="<!DOCTYPE "+n.ownerDocument.doctype.name+`>
`+L),ee&&(L=We(L)),H&&Fe?fe(L):L},t.setConfig=function(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};dt(l),nt=!0,Ne=R,Ue=A},t.clearConfig=function(){ye=null,nt=!1,Ne=null,Ue=null,H=Je,se=""},t.isValidAttribute=function(l,e,n){ye||dt({});const a=C(l),c=C(e);return ur(a,c,n)},t.addHook=function(l,e){typeof e=="function"&&F(E,l)&&Oe(E[l],e)},t.removeHook=function(l,e){if(F(E,l)){if(e!==void 0){const n=Ii(E[l],e);return n===-1?void 0:ki(E[l],n,1)[0]}return yr(E[l])}},t.removeHooks=function(l){F(E,l)&&(E[l]=[])},t.removeAllHooks=function(){E=Or()},t}var Ke=Nr();const sn=["a"];function an(r){Ke.addHook("afterSanitizeAttributes",on);try{return Ke.sanitize(r,{ALLOWED_TAGS:sn})}finally{Ke.removeHook("afterSanitizeAttributes")}}function on(r){r.nodeName.toLowerCase()==="a"&&(r.setAttribute("rel","ugc nofollow"),r.setAttribute("target","_blank"))}function ln(r,t=100,i=!0){if(r.length<t)return r;let s=t;if(i){const o=r.indexOf(" ",t),u=o-t<=20;if(u&&o===r.length-1)return r;o!==-1&&u&&(s=o)}return cn(r,s,t)}function cn(r,t,i){let s=r.slice(0,t);const o=s.match(/<a/gi);if(o){const u=s.match(/<\/a/gi);if(!u||u.length<o.length){const d=r.indexOf("</a>",t),v=d-i<=20;if(v&&r.length===d+4)return r;if(d!==-1&&v)s=r.slice(0,d+4);else{const b=s.lastIndexOf("<a");s=r.slice(0,b)}}}return s.concat("...")}const un=/(http(s)?)?(:\/\/)?([a-zA-Z][-a-z0-9]*(\.[-a-z0-9]+)+(\/[^\s?#<>"']*)*(\?[^\s#<>"']*)?(#[^\s<>"']*)?)/;function hn(r){return r.replace(/href="([^"]+)"/,(s,o)=>`href="${o.replace(".","__DOT__")}"`).replace(un,s=>`<a href="${(s.match(/^(https|http)/)?s:`https://${s}`).replace(/"/g,"&quot;")}" rel="ugc nofollow" target="_blank">${s}</a>`).replace("__DOT__",".")}function dn(r){return r.trim().replace(/[ \t]+/g," ").replace(/(?:\r?\n)+/g,"<br />").replace(/(<br[^>]*>(<\/br>)?)+/g,"<br />")}const fn="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3cpath%20d='M5%207.5H19L18%2021H6L5%207.5Z'%20stroke='%23000000'%20stroke-linejoin='round'/%3e%3cpath%20d='M15.5%209.5L15%2019'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M12%209.5V19'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M8.5%209.5L9%2019'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M16%205H19C20.1046%205%2021%205.89543%2021%207V7.5H3V7C3%205.89543%203.89543%205%205%205H8M16%205L15%203H9L8%205M16%205H8'%20stroke='%23000000'%20stroke-linejoin='round'/%3e%3c/svg%3e";var pn=Object.defineProperty,mn=Object.getOwnPropertyDescriptor,B=(r,t,i,s)=>{for(var o=s>1?void 0:s?mn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(o=(s?d(t,i,o):d(o))||o);return s&&o&&pn(t,i,o),o};let U=class extends Lt{constructor(){super(...arguments),this.maxSubjectLength=100,this.maxBodyLength=150,this.baseHost="https://archive.org",this.canDelete=!1,this.bypassTruncation=!1,this.showTruncatedContent=!1}render(){return this.review?p`
          <article
            class="review"
            id=${this.generateDomId()}
            tabindex=${pi(this.hasReviewerLink?void 0:"-1")}
          >
            ${this.canDelete?p`
                  <button
                    class="delete-btn"
                    title=${y("Delete this review")}
                    @click=${this.deleteReview}
                  >
                    <img
                      class="delete-icon"
                      src=${fn}
                      alt=""
                      aria-hidden="true"
                    />
                  </button>
                `:I}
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
        `}get subjectTemplate(){const r=this.review?.reviewtitle;return this.truncateContent(r??"",this.maxSubjectLength)}get bodyTemplate(){const r=this.review?.reviewbody;if(!r)return I;const t=an(r),i=this.truncateContent(t,this.maxBodyLength);return p`${Dr(this.prepReview(i))}`}get truncationButtonsTemplate(){return this.bypassTruncation?I:(this.review?.reviewtitle?.length??0)<=this.maxSubjectLength&&(this.review?.reviewbody?.length??0)<=this.maxBodyLength?I:this.showTruncatedContent?this.lessButtonTemplate:this.moreButtonTemplate}get moreButtonTemplate(){return p`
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
              ${mr(this.review.reviewer)}
            </a>
          `:p`${mr(this.review.reviewer)}`:I}get starsTemplate(){return!this.review||!this.review.stars?I:p`
      <div
        class="review-stars"
        title=${y(_e`${this.review.stars} out of 5 stars`)}
      >
        ${new Array(Number(this.review.stars)).fill(null).map(()=>p`<div class="review-star">
              <img
                class="star-basic"
                src=${_i}
                alt=""
                aria-hidden="true"
              />
            </div>`)}
      </div>
      -
    `}get createDateTemplate(){if(!this.review?.createdate||!this.review?.reviewdate)return I;const r=new Date(this.review.reviewdate),t=new Date(this.review.createdate),i=t.toLocaleString("en-us",{month:"long",day:"numeric",year:"numeric"});return r.getTime()!==t.getTime()?y(_e`${i} (edited)`):i}generateDomId(){return this.review?.createdate?`review-${Date.parse(this.review.createdate.toString())}`:""}truncateContent(r,t){return this.showTruncatedContent||this.bypassTruncation?r:ln(r,t)}prepReview(r){return dn(hn(r))}async deleteReview(){if(!this.review?.reviewer||!this.identifier||!confirm(y("Are you sure you want to delete this review?")))return;const r=await this.activeReviewService.deleteReview({identifier:this.identifier,reviewer:this.review.reviewer,reviewerItemname:this.review.reviewer_itemname});this.deleteOutcome=r.success?{status:"queued"}:{status:"failed",error:r.error}}get activeReviewService(){return this.reviewService?this.reviewService:kt({token:this.csrfToken,baseHost:this.baseHost})}get deleteOutcomeMessage(){return this.deleteOutcome?.status==="queued"?y("This review has been queued for deletion."):this.deleteOutcome?.error??y("Sorry, we were unable to delete this review.")}static get styles(){return Ct`
      :host {
        font-family: var(
          --ia-font-stack,
          'Helvetica Neue',
          Helvetica,
          Arial,
          sans-serif
        );

        font-size: inherit;
        --container-bg-color: #fbfbfd;
        --container-border-color: #999999;
      }

      .review {
        position: relative;
        padding-right: 30px;
      }

      .error {
        color: var(--error-color, #cc0000);
      }

      .top-line {
        margin-bottom: 0.5rem;
      }

      .top-line > * {
        display: inline-block;
      }

      .review-star {
        width: 1rem;
        display: inline-block;
      }

      .star-basic {
        display: block;
        width: 100%;
      }

      .simple-link,
      .body a {
        color: var(--link-color, #4b64ff);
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
        margin-bottom: 0.5rem;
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
        width: 20px;
        mix-blend-mode: multiply;
      }
    `}};B([f({type:Object})],U.prototype,"review",2);B([f({type:String})],U.prototype,"identifier",2);B([f({type:Number})],U.prototype,"maxSubjectLength",2);B([f({type:Number})],U.prototype,"maxBodyLength",2);B([f({type:String})],U.prototype,"baseHost",2);B([f({type:Object})],U.prototype,"reviewService",2);B([f({type:String})],U.prototype,"csrfToken",2);B([f({type:Boolean})],U.prototype,"canDelete",2);B([f({type:Boolean})],U.prototype,"bypassTruncation",2);B([M()],U.prototype,"showTruncatedContent",2);B([M()],U.prototype,"deleteOutcome",2);B([At(".reviewer-link")],U.prototype,"reviewerLink",2);B([At("article.review")],U.prototype,"reviewArticle",2);U=B([xt("ia-review"),Ot()],U);const vn="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%23c2820a'%20stroke='%23c2820a'%20stroke-width='3px'%20/%3e%3c/svg%3e",gn="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%23ffffff'%20stroke='%23c2820a'%20stroke-width='3px'%20/%3e%3c/svg%3e";var yn=Object.defineProperty,wn=Object.getOwnPropertyDescriptor,x=(r,t,i,s)=>{for(var o=s>1?void 0:s?wn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(o=(s?d(t,i,o):d(o))||o);return s&&o&&yn(t,i,o),o};let _=class extends Lt{constructor(){super(...arguments),this.baseHost="https://archive.org",this.bypassRecaptcha=!1,this.currentStars=0,this.currentSubjectLength=0,this.currentBodyLength=0,this.recaptchaUnavailable=!1,this.formCanSubmit=!1,this.submissionInProgress=!1}render(){return p`<form id="review-form" @submit=${this.handleSubmit}>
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
        `:I}get recoverableErrorTemplate(){const r=this.recoverableErrorMessage;return r?p`
          <div class="recoverable-error">
            ${Dr(this.sanitizeErrorMsg(r))}
          </div>
        `:I}get unrecoverableErrorMessage(){return this.unrecoverableError?this.unrecoverableError:this.recaptchaUnavailable?this.recaptchaErrorMessage:void 0}get recoverableErrorMessage(){if(this.recoverableError)return this.recoverableError;switch(this.formError){case"recaptcha":return this.recaptchaErrorMessage;case"generic":return this.genericErrorMessage;default:return}}get recaptchaErrorMessage(){return y("Could not validate review. Please try again later.")}get genericErrorMessage(){return y("There's been a temporary error. Please wait a moment and try again.")}get recaptchaMessageTemplate(){return this.bypassRecaptcha?I:p`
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
              </div>`:I}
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
          `:I}</div></span>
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
          />`:I}
    `}get bodyInputTemplate(){return p`
      <span
        id="body-input"
        class="input-box ${this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength?"error":""}"
        ><div class="form-heading">
          <label for="field_reviewbody">${y("Review")}</label>
          ${this.maxBodyLength?p`<div class="char-count body">
                ${this.currentBodyLength}/${this.maxBodyLength}
              </div>`:I}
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
            `:I}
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
        @click=${s=>this.handleStarClicked(s,r)}
      >
        ${r<=this.currentStars?p`<img
              class="star-selected"
              src=${vn}
              alt=""
              aria-hidden="true"
            />`:p`<img
              class="star-unselected"
              src=${gn}
              alt=""
              aria-hidden="true"
            />`}
      </button>
    `}async setupRecaptcha(){try{this.recaptchaWidget=await this.recaptchaManager?.getRecaptchaWidget()}catch{this.recaptchaUnavailable=!0}}sanitizeErrorMsg(r){return Ke.sanitize(r,{ALLOWED_TAGS:["a","b","br"]})}get activeReviewService(){if(this.reviewService)return this.reviewService;if(this.fetchHandler)return kt({token:this.token,endpointPath:this.endpointPath,fetchHandler:this.fetchHandler,baseHost:this.baseHost})}async handleSubmit(r){if(r.preventDefault(),!this.formCanSubmit||this.submissionInProgress)return;if(this.submissionInProgress=!0,this.recoverableError="",this.formError=void 0,!this.reviewForm.reportValidity())return this.stopSubmission();const t=this.activeReviewService;if(!t||this.reviewService&&!this.identifier)return this.formError="generic",this.stopSubmission();try{let i;if(!this.bypassRecaptcha&&(i=await this.getRecaptchaToken(),!i))return this.handleRecaptchaError();const s=await t.submitReview({identifier:this.identifier??"",title:this.reviewForm.field_reviewtitle.value,body:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,recaptchaToken:i});if(s?.success===!0){this.submissionInProgress=!1;const o=this.generateSubmittedReview(),u=new CustomEvent("reviewUpdated",{detail:o});this.dispatchEvent(u)}else s.error?this.recoverableError=s.error:this.formError="generic",this.stopSubmission()}catch(i){console.error(i),this.formError="generic",this.stopSubmission()}}generateSubmittedReview(){const r=new Date().toDateString();return new mi({reviewtitle:this.reviewForm.field_reviewtitle.value,reviewbody:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,reviewdate:r,reviewer:this.oldReview?.reviewer??this.submitterScreenname??y("Anonymous"),reviewer_itemname:this.oldReview?.reviewer_itemname??this.submitterItemname,createdate:this.dateToString(this.oldReview?.createdate)??r})}dateToString(r){return r instanceof Date?r.toDateString():r}async getRecaptchaToken(){if(!this.recaptchaWidget){this.handleRecaptchaError();return}try{return await this.recaptchaWidget.execute()}catch{this.handleRecaptchaError();return}}handleRecaptchaError(){this.formError="recaptcha",this.stopSubmission()}stopSubmission(){this.submissionInProgress&&(this.submissionInProgress=!1)}cancelReviewEdit(){const r=new CustomEvent("reviewEditCanceled");this.dispatchEvent(r)}handleStarClicked(r,t){r.preventDefault(),this.setStars(t)}handleClearBtnClicked(r){r.preventDefault(),this.currentStars=0}setStars(r){this.currentStars=r===this.currentStars?0:r}handleSubjectChanged(r){const t=r.target;this.currentSubjectLength=t.value.length}handleBodyChanged(r){const t=r.target;this.currentBodyLength=t.value.length}checkSubmissionAllowed(){return!(this.unrecoverableErrorMessage||!this.currentBodyLength||!this.currentSubjectLength||this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength||this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength)}static get styles(){return[Ct`
        .form-heading {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          padding-top: 15px;
        }

        .form-heading.rating {
          padding-top: 0;
        }

        .form-heading label {
          font-size: 1.6rem;
          font-weight: bold;
        }

        label {
          display: inline-block;
          margin-bottom: 5px;
        }

        textarea,
        input[type='text'],
        .unrecoverable-error {
          padding: 5px;
          width: calc(100% - 10px);
          font-family: inherit;
          border-radius: 5px;
          border: 1px solid var(--container-border-color, #999999);
        }

        .input-box.error input,
        .input-box.error textarea {
          border: 2px solid var(--container-error-color, #ea0202);
        }

        .input-box.error .char-count,
        .input-error,
        .unrecoverable-error,
        .recoverable-error {
          color: var(--container-error-color, #ea0202);
        }

        .input-error {
          display: none;
        }

        .input-box.error .input-error {
          display: block;
          text-align: right;
          padding-top: 5px;
        }

        .inline-link {
          color: var(--container-link-color, #4f65f5);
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
          height: 30px;
          width: 30px;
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
          padding: 0 5px;
          color: var(--container-link-color, #4f65f5);
          font-family: inherit;
          border: none;
          background: transparent;
          display: inline-block;
          padding-top: 5px;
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
          gap: 10px;
          padding-top: 15px;
        }

        .ia-button:disabled {
          opacity: 0.75;
        }

        .ia-button:disabled:hover {
          cursor: not-allowed;
        }

        .unrecoverable-error {
          min-height: 50px;
          padding: 5px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background-color: var(--container-bg-color, #fbfbfd);
        }

        .recaptcha-disclaimer {
          font-size: 1.2rem;
        }

        @media only screen and (max-width: 350px) {
          .action-btns {
            flex-direction: column-reverse;
            align-items: center;
          }
        }
      `]}};x([f({type:String})],_.prototype,"identifier",2);x([f({type:String})],_.prototype,"submitterScreenname",2);x([f({type:String})],_.prototype,"submitterItemname",2);x([f({type:Object})],_.prototype,"oldReview",2);x([f({type:String})],_.prototype,"unrecoverableError",2);x([f({type:Number})],_.prototype,"maxSubjectLength",2);x([f({type:Number})],_.prototype,"maxBodyLength",2);x([f({type:Object})],_.prototype,"reviewService",2);x([f({type:String})],_.prototype,"token",2);x([f({type:String})],_.prototype,"baseHost",2);x([f({type:String})],_.prototype,"endpointPath",2);x([f({type:Object})],_.prototype,"fetchHandler",2);x([f({type:Object})],_.prototype,"recaptchaManager",2);x([f({type:Boolean})],_.prototype,"bypassRecaptcha",2);x([M()],_.prototype,"currentStars",2);x([M()],_.prototype,"currentSubjectLength",2);x([M()],_.prototype,"currentBodyLength",2);x([M()],_.prototype,"recoverableError",2);x([M()],_.prototype,"formError",2);x([M()],_.prototype,"recaptchaUnavailable",2);x([M()],_.prototype,"formCanSubmit",2);x([M()],_.prototype,"submissionInProgress",2);x([At("#review-form")],_.prototype,"reviewForm",2);_=x([xt("ia-review-form"),Ot()],_);var bn=Object.defineProperty,Tn=Object.getOwnPropertyDescriptor,S=(r,t,i,s)=>{for(var o=s>1?void 0:s?Tn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(o=(s?d(t,i,o):d(o))||o);return s&&o&&bn(t,i,o),o};let T=class extends Lt{constructor(){super(...arguments),this.reviews=[],this.reviewsDisabled=!1,this.reviewsFrozen=!1,this.canDelete=!1,this.displayReviewsByDefault=!1,this.maxInitialReviews=5,this.baseHost="https://archive.org",this.bypassRecaptcha=!1,this.reviewAddEditRequested=!1,this.displayReviewForm=!1,this.showAllReviews=!1,this.filteredReviews=[],this.reviewsCount=0,this.recaptchaActivated=!1}render(){return this.reviewsDisabled?this.reviewsDisabledTemplate:this.reviewsCount===0&&!this.displayReviewForm?this.noReviewsMsgTemplate:p`
      <div class="reviews-list">
        ${this.reviewsFrozen?p`<div class="message">
              ${y("Reviews can no longer be added to this item.")}
            </div>`:I}
        ${this.editableCurrentReviewTemplate}
        ${this.visibleReviews.map(r=>this.renderReview(r))}
        ${this.showMoreButtonTemplate}
      </div>
    `}willUpdate(r){(!this.activeReviewService||r.has("reviewService")||r.has("baseHost")||r.has("token")||r.has("endpointPath")||r.has("fetchHandler"))&&(this.activeReviewService=this.buildReviewService()),(r.has("reviews")||r.has("submitterItemname"))&&(this.reviewsCount=this.reviews.length,this.sortFilterReviews()),r.has("displayReviewForm")&&this.displayReviewForm===!0&&!this.bypassRecaptcha&&!this.recaptchaActivated&&(this.recaptchaActivated=!0)}get visibleReviews(){return this.showAllReviews||this.displayReviewsByDefault?this.filteredReviews:this.filteredReviews.slice(0,this.maxInitialReviews)}buildReviewService(){return this.reviewService?this.reviewService:Ti(this)?kt(this):new bi({baseHost:this.baseHost})}get reviewsDisabledTemplate(){return p`<div class="message">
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
    `}get showMoreButtonTemplate(){const r=this.filteredReviews.length-this.visibleReviews.length;return r<=0?I:p`
      <ia-button
        mode="link"
        class="show-more-btn"
        @click=${this.showMoreReviews}
      >
        ${r===1?y("Show 1 more review"):y(_e`Show ${r} more reviews`)}
      </ia-button>
    `}get editableCurrentReviewTemplate(){return!this.displayReviewForm&&!this.currentReview?I:p`<div class="own-review-container">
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
    </div>`}sortFilterReviews(){let r;const t=[];this.reviews.forEach(i=>{i.reviewer_itemname!==this.submitterItemname?t.push(i):r||(r=i)}),this.currentReview=r,this.filteredReviews=this.sortReviews(t)}sortReviews(r){return[...r].sort((i,s)=>i.createdate&&s.createdate?new Date(s.createdate).getTime()-new Date(i.createdate).getTime():0)}renderReview(r){return r?p`<ia-review
      .review=${r}
      .identifier=${this.identifier}
      .baseHost=${this.baseHost}
      .reviewService=${this.activeReviewService}
      ?canDelete=${this.canDelete}
      ?bypassTruncation=${this.displayReviewsByDefault}
    ></ia-review>`:I}async showMoreReviews(){const r=this.visibleReviews.length;this.showAllReviews=!0,await this.updateComplete;const t=this.listedReviews?.[r];await t?.updateComplete,t?.focus()}addEditReview(){this.bypassRecaptcha||(this.recaptchaActivated=!0),this.displayReviewForm=!0}handleReviewUpdate(r){!this.currentReview&&r.detail&&(this.dispatchEvent(new CustomEvent("newReviewAdded")),this.reviewsCount+=1),this.currentReview=r.detail,this.displayReviewForm=!1}handleEditCanceled(){this.displayReviewForm=!1}static get styles(){return[Ct`
        :host {
          font-family: var(
            --ia-font-stack,
            'Helvetica Neue',
            Helvetica,
            Arial,
            sans-serif
          );

          color: var(--ia-text-color, #2c2c2c);
        }

        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          width: 100%;
        }

        .own-review-container {
          --error-color: var(--container-error-color, #ea0202);
          --link-color: var(--container-link-color, #4f65f5);
          --container-error-color: #ea0202;
          --container-link-color: #4f65f5;
          --container-bg-color: #fbfbfd;
          --container-border-color: #999999;

          border: 2px solid var(--container-border-color, #999999);
          border-radius: 5px;
          background-color: var(--container-bg-color, #fbfbfd);
          padding: 10px;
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
      `]}};S([f({type:String})],T.prototype,"identifier",2);S([f({type:Array})],T.prototype,"reviews",2);S([f({type:Boolean})],T.prototype,"reviewsDisabled",2);S([f({type:Boolean})],T.prototype,"reviewsFrozen",2);S([f({type:Boolean})],T.prototype,"canDelete",2);S([f({type:Boolean})],T.prototype,"displayReviewsByDefault",2);S([f({type:Number})],T.prototype,"maxInitialReviews",2);S([f({type:Number})],T.prototype,"maxSubjectLength",2);S([f({type:Number})],T.prototype,"maxBodyLength",2);S([f({type:String})],T.prototype,"baseHost",2);S([f({type:String})],T.prototype,"submitterScreenname",2);S([f({type:String})],T.prototype,"submitterItemname",2);S([f({type:Object})],T.prototype,"recaptchaManager",2);S([f({type:Boolean})],T.prototype,"bypassRecaptcha",2);S([f({type:String})],T.prototype,"reviewSubmissionError",2);S([f({type:Boolean})],T.prototype,"reviewAddEditRequested",2);S([f({type:Object})],T.prototype,"reviewService",2);S([f({type:String})],T.prototype,"token",2);S([f({type:String})],T.prototype,"endpointPath",2);S([f({type:Object})],T.prototype,"fetchHandler",2);S([M()],T.prototype,"activeReviewService",2);S([M()],T.prototype,"displayReviewForm",2);S([M()],T.prototype,"showAllReviews",2);S([M()],T.prototype,"filteredReviews",2);S([M()],T.prototype,"currentReview",2);S([M()],T.prototype,"reviewsCount",2);S([M()],T.prototype,"recaptchaActivated",2);S([fi(".reviews-list > ia-review")],T.prototype,"listedReviews",2);T=S([xt("ia-reviews"),Ot()],T);const Ln=Object.freeze(Object.defineProperty({__proto__:null,get IAReviews(){return T}},Symbol.toStringTag,{value:"Module"}));export{bi as R,Ln as i};
