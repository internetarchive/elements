import{m as g,b as f,r as M,n as p,e as Qe,c as et,i as tt,A as I,o as Pr,s as Re,a as rt}from"./index-DgCIre1J.js";import{R as ne}from"./metadata-service-DOHVdCHl.js";import{o as wi,r as gi}from"./story-template-BHJh11oo.js";import{l as It}from"./localized-decorator-jcVA-6g2.js";import"./ia-button-BVixEF-e.js";import"./tslib.es6-RU1n5ZxP.js";import"./memoize-decorator-Bcs06flF.js";import"./syntax-highlighter-CIUakjXU.js";import"./theme-styles-DKJTT3QU.js";import"./ia-status-indicator-C-IJNASB.js";import"./mediatype-web-D7eU_jZ2.js";function wr(r){return new Promise(t=>setTimeout(t,r))}class Lt{constructor(t){this.maxRetries=2,this.transientStatusCodes=new Set([408,429,500,502,503,504,522]),t?.maxRetries!==void 0&&(this.maxRetries=t.maxRetries),t?.transientStatusCodes!==void 0&&(this.transientStatusCodes=t.transientStatusCodes)}shouldRetry(t,i){return t===null||i>this.maxRetries?!1:this.transientStatusCodes.has(t.status)}retryDelay(t,i){const s=i?.headers.get("Retry-After");if(s){const a=parseInt(s,10);if(!isNaN(a))return a*1e3}return Math.min(500*2**t,1e4)}}Lt.shared=new Lt;class Ct{shouldRetry(){return!1}retryDelay(){return null}}Ct.shared=new Ct;class kt{}kt.default=Lt.shared;kt.noRetry=Ct.shared;const Mr=r=>{if(r)return"requestInit"in r||"retryConfig"in r||"includeCsrfToken"in r?r:{requestInit:r}};class yi{constructor(t){this.retryConfig=kt.default,this.eventCategory="offshootFetchRetry",t?.analyticsHandler&&(this.analyticsHandler=t.analyticsHandler),t?.retryConfig&&(this.retryConfig=t.retryConfig)}async fetchRetry(t,i){const s=Mr(i);return await this.doFetchRetry(t,0,s)}async doFetchRetry(t,i,s){var a,u;const d=typeof t=="string"?t:t.url;try{const v=await fetch(t,s?.requestInit);if(v.ok)return v;v.status>=400&&v.status<600&&this.log4xx5xxResponse(v);const b=(a=s?.retryConfig)!==null&&a!==void 0?a:this.retryConfig;if(b.shouldRetry(v,i)){const D=b.retryDelay(i,v);if(D!==null)return await wr(D),this.logRetryEvent(d,i,v.statusText,v.status),this.doFetchRetry(t,i+1,s)}return this.logFailureEvent(d,v.status),v}catch(v){if(this.isContentBlockerError(v))throw this.logContentBlockingEvent(d,v),v;const b=(u=s?.retryConfig)!==null&&u!==void 0?u:this.retryConfig;if(b.shouldRetry(null,i)){const D=b.retryDelay(i);if(D!==null)return await wr(D),this.logRetryEvent(d,i,v,v),this.doFetchRetry(t,i+1,s)}throw this.logFailureEvent(d,v),v}}isContentBlockerError(t){return t instanceof TypeError?t.message.toLowerCase().includes("content blocker"):!1}logRetryEvent(t,i,s,a){var u;(u=this.analyticsHandler)===null||u===void 0||u.sendEvent({category:this.eventCategory,action:"retryingFetch",label:`retryNumber: ${i}, code: ${a}, status: ${s}, url: ${t}`})}logFailureEvent(t,i){var s;(s=this.analyticsHandler)===null||s===void 0||s.sendEvent({category:this.eventCategory,action:"fetchFailed",label:`error: ${i}, url: ${t}`})}log4xx5xxResponse(t){var i;const s=t.status;(i=this.analyticsHandler)===null||i===void 0||i.sendEvent({category:this.eventCategory,action:`status${s}Response`,label:`url: ${t.url}`})}logContentBlockingEvent(t,i){var s;(s=this.analyticsHandler)===null||s===void 0||s.sendEvent({category:this.eventCategory,action:"contentBlockerDetectedNotRetrying",label:`error: ${i}, url: ${t}`})}}const bi=new Set(["POST","PUT","DELETE","PATCH"]);class Pt{constructor(t){this.apiBaseUrl="",this.fetchRetrier=new yi,t?.apiBaseUrl?this.apiBaseUrl=t.apiBaseUrl:t?.iaApiBaseUrl&&(this.apiBaseUrl=t.iaApiBaseUrl),t?.fetchRetrier&&(this.fetchRetrier=t.fetchRetrier),t?.searchParams?this.searchParams=t.searchParams:this.searchParams=window.location.search,t?.getCsrfToken&&(this.getCsrfToken=t.getCsrfToken)}async fetch(t,i){let s=t;if(new URLSearchParams(this.searchParams).get("reCache")==="1"){const d=typeof t=="string"?t:t.url;s=this.addSearchParams(d,{reCache:"1"})}const u=await this.withCsrfToken(s,i);return this.fetchRetrier.fetchRetry(s,u)}async fetchApiResponse(t,i){const s={};i?.includeCredentials&&(s.credentials="include"),i?.method&&(s.method=i.method),i?.body&&(s.body=i.body);const a=new Headers({Accept:"application/json"});i?.headers&&new Headers(i.headers).forEach((b,j)=>{a.set(j,b)}),s.headers=a;const u=i?.queryParams?this.addSearchParams(t,i.queryParams):t;return await(await this.fetch(u,{requestInit:s,retryConfig:i?.retryConfig,includeCsrfToken:i?.includeCsrfToken})).json()}async fetchApiPathResponse(t,i){const s=`${this.apiBaseUrl}${t}`;return this.fetchApiResponse(s,i)}async fetchIAApiResponse(t,i){return this.fetchApiPathResponse(t,i)}async withCsrfToken(t,i){var s,a,u,d;if(!this.getCsrfToken)return i;const v=(s=Mr(i))!==null&&s!==void 0?s:{};if(!v.includeCsrfToken)return i;const b=(a=v.requestInit)!==null&&a!==void 0?a:{},j=((d=(u=b.method)!==null&&u!==void 0?u:typeof t!="string"?t.method:void 0)!==null&&d!==void 0?d:"GET").toUpperCase();if(!bi.has(j))return i;const D=new Headers(b.headers);return D.has("X-CSRF-Token")?i:(D.set("X-CSRF-Token",await this.getCsrfToken()),{...v,requestInit:{...b,headers:D}})}addSearchParams(t,i){const s=t.indexOf("#"),a=s===-1?"":t.slice(s),u=s===-1?t:t.slice(0,s),d=u.indexOf("?"),v=d===-1?u:u.slice(0,d),b=new URLSearchParams(d===-1?"":u.slice(d+1)),j=Pt.asSearchParams(i),D=new Set;j.forEach((Me,J)=>{D.has(J)||(D.add(J),b.delete(J))}),j.forEach((Me,J)=>{b.append(J,Me)});const q=b.toString();return`${v}${q?`?${q}`:""}${a}`}static asSearchParams(t){if(t instanceof URLSearchParams)return t;const i=new URLSearchParams;return Object.entries(t).forEach(([s,a])=>{a!=null&&i.append(s,String(a))}),i}}class $r extends Pt{constructor(t){var i;const s={...t};s.iaApiBaseUrl=(i=t?.iaApiBaseUrl)!==null&&i!==void 0?i:"https://archive.org",super(s)}}const Ti="/write-review.php",Si="/edit-reviews.php";class Nr{constructor(t){this.fetchHandler=t?.fetchHandler??new $r,this.baseHost=t?.baseHost??"https://archive.org",this.submitPath=t?.submitPath??Ti,this.deletePath=t?.deletePath??Si,this.deleteMethod=t?.deleteMethod??"POST"}async submitReview(t){const i=new URLSearchParams;return i.append("identifier",t.identifier),i.append("field_reviewtitle",t.title),i.append("field_reviewbody",t.body),i.append("field_stars",t.stars??"0"),t.recaptchaToken&&i.append("g-recaptcha-response",t.recaptchaToken),i.append("submitter","review-form"),this.request(`${this.baseHost}${this.submitPath}`,{method:"POST",body:i})}async deleteReview(t){const i=new URLSearchParams;i.append("identifier",t.identifier),i.append("deleteReviewer",t.reviewer),t.reviewerItemname&&i.append("deleteReviewerItemname",t.reviewerItemname);const s=`${this.baseHost}${this.deletePath}?${i.toString()}`;return this.request(s,{method:this.deleteMethod})}async request(t,i){try{const s=await this.fetchHandler.fetch(t,{requestInit:{method:i.method,body:i.body,credentials:"include"},includeCsrfToken:!0});return await this.parseResult(s)}catch(s){return console.error("Review request failed",s),{success:!1,error:this.genericError}}}async parseResult(t){let i;try{i=await t.json()}catch{i=void 0}return t.ok?!i||i.success?{success:!0}:{success:!1,error:i.error??this.genericError}:{success:!1,error:i?.error??this.genericError}}get genericError(){return g("Sorry, something went wrong. Please try again later.")}}function _i(r){return!!(r.token||r.endpointPath||r.fetchHandler)}class Ri{constructor(t){this.token=t.token??"",this.submitUrl=`${t.baseHost}${t.endpointPath??"/write-review.php"}`,this.deleteUrl=`${t.baseHost}/edit-reviews.php`,this.fetchHandler=t.fetchHandler??new $r}async submitReview(t){const i=new URLSearchParams;t.recaptchaToken&&i.append("g-recaptcha-response",t.recaptchaToken),i.append("field_stars",t.stars??"0"),i.append("field_reviewtitle",t.title),i.append("field_reviewbody",t.body),i.append("field_reviewtoken",this.token),t.identifier&&i.append("identifier",t.identifier),i.append("submitter","review-form");try{const s=await this.fetchHandler.fetchApiResponse(this.submitUrl,{method:"POST",includeCredentials:!0,body:i});return s?.success===!0?{success:!0}:{success:!1,error:s?.error}}catch(s){return console.error("Review request failed",s),{success:!1}}}async deleteReview(t){const i=new URLSearchParams({identifier:t.identifier,deleteReviewer:t.reviewer,deleteReviewerItemname:t.reviewerItemname??"",csrf_token:this.token});try{const s=await fetch(`${this.deleteUrl}?${i}`,{method:"POST"});if(!s.ok)throw new Error(`Delete failed: ${s.status}`);return{success:!0}}catch(s){return console.error("Review request failed",s),{success:!1}}}}function Mt(r){return new Ri(r)}const Ei="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%232C2C2C'%20/%3e%3c/svg%3e";function gr(r=""){if(r.length<=40)return r;const i=r.substring(0,40)+"...";return f`<span title="${r}">${i}</span>`}function yr(r,t){(t==null||t>r.length)&&(t=r.length);for(var i=0,s=Array(t);i<t;i++)s[i]=r[i];return s}function Ai(r){if(Array.isArray(r))return r}function xi(r,t){var i=r==null?null:typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(i!=null){var s,a,u,d,v=[],b=!0,j=!1;try{if(u=(i=i.call(r)).next,t!==0)for(;!(b=(s=u.call(i)).done)&&(v.push(s.value),v.length!==t);b=!0);}catch(D){j=!0,a=D}finally{try{if(!b&&i.return!=null&&(d=i.return(),Object(d)!==d))return}finally{if(j)throw a}}return v}}function Li(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ci(r,t){return Ai(r)||xi(r,t)||Oi(r,t)||Li()}function Oi(r,t){if(r){if(typeof r=="string")return yr(r,t);var i={}.toString.call(r).slice(8,-1);return i==="Object"&&r.constructor&&(i=r.constructor.name),i==="Map"||i==="Set"?Array.from(r):i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?yr(r,t):void 0}}const Fr=Object.entries,br=Object.setPrototypeOf,Di=Object.isFrozen,Ii=Object.getPrototypeOf,ki=Object.getOwnPropertyDescriptor;let k=Object.freeze,P=Object.seal,_e=Object.create,Ur=typeof Reflect<"u"&&Reflect,Ot=Ur.apply,Dt=Ur.construct;k||(k=function(t){return t});P||(P=function(t){return t});Ot||(Ot=function(t,i){for(var s=arguments.length,a=new Array(s>2?s-2:0),u=2;u<s;u++)a[u-2]=arguments[u];return t.apply(i,a)});Dt||(Dt=function(t){for(var i=arguments.length,s=new Array(i>1?i-1:0),a=1;a<i;a++)s[a-1]=arguments[a];return new t(...s)});const ue=O(Array.prototype.forEach),Pi=O(Array.prototype.lastIndexOf),Tr=O(Array.prototype.pop),De=O(Array.prototype.push),Mi=O(Array.prototype.splice),Ee=Array.isArray,Pe=O(String.prototype.toLowerCase),St=O(String.prototype.toString),Sr=O(String.prototype.match),Ie=O(String.prototype.replace),_r=O(String.prototype.indexOf),$i=O(String.prototype.trim),Ni=O(Number.prototype.toString),Fi=O(Boolean.prototype.toString),Rr=typeof BigInt>"u"?null:O(BigInt.prototype.toString),Er=typeof Symbol>"u"?null:O(Symbol.prototype.toString),H=O(Object.prototype.hasOwnProperty),ke=O(Object.prototype.toString),$=O(RegExp.prototype.test),re=Ui(TypeError);function O(r){return function(t){t instanceof RegExp&&(t.lastIndex=0);for(var i=arguments.length,s=new Array(i>1?i-1:0),a=1;a<i;a++)s[a-1]=arguments[a];return Ot(r,t,s)}}function Ui(r){return function(){for(var t=arguments.length,i=new Array(t),s=0;s<t;s++)i[s]=arguments[s];return Dt(r,i)}}function y(r,t){let i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Pe;if(br&&br(r,null),!Ee(t))return r;let s=t.length;for(;s--;){let a=t[s];if(typeof a=="string"){const u=i(a);u!==a&&(Di(t)||(t[s]=u),a=u)}r[a]=!0}return r}function Hi(r){for(let t=0;t<r.length;t++)H(r,t)||(r[t]=null);return r}function G(r){const t=_e(null);for(const s of Fr(r)){var i=Ci(s,2);const a=i[0],u=i[1];H(r,a)&&(Ee(u)?t[a]=Hi(u):u&&typeof u=="object"&&u.constructor===Object?t[a]=G(u):t[a]=u)}return t}function Bi(r){switch(typeof r){case"string":return r;case"number":return Ni(r);case"boolean":return Fi(r);case"bigint":return Rr?Rr(r):"0";case"symbol":return Er?Er(r):"Symbol()";case"undefined":return ke(r);case"function":case"object":{if(r===null)return ke(r);const t=r,i=V(t,"toString");if(typeof i=="function"){const s=i(t);return typeof s=="string"?s:ke(s)}return ke(r)}default:return ke(r)}}function V(r,t){for(;r!==null;){const s=ki(r,t);if(s){if(s.get)return O(s.get);if(typeof s.value=="function")return O(s.value)}r=Ii(r)}function i(){return null}return i}function ji(r){try{return $(r,""),!0}catch{return!1}}const Ar=k(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),_t=k(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),Rt=k(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),zi=k(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Et=k(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Wi=k(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),xr=k(["#text"]),Lr=k(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),At=k(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Cr=k(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ke=k(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Gi=P(/{{[\w\W]*|^[\w\W]*}}/g),Yi=P(/<%[\w\W]*|^[\w\W]*%>/g),Vi=P(/\${[\w\W]*/g),qi=P(/^data-[\-\w.\u00B7-\uFFFF]+$/),Xi=P(/^aria-[\-\w]+$/),Or=P(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Ki=P(/^(?:\w+script|data):/i),Zi=P(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Ji=P(/^html$/i),Qi=P(/^[a-z][.\w]*(-[.\w]+)+$/i),Dr=P(/<[/\w!]/g),Ir=P(/<[/\w]/g),en=P(/<\/no(script|embed|frames)/i),tn=P(/\/>/i),W={element:1,attribute:2,text:3,cdataSection:4,entityReference:5,entityNode:6,processingInstruction:7,comment:8,document:9,documentType:10,documentFragment:11,notation:12},Hr=["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"],rn=k(y({},Hr)),nn=(function(){const r={};return ue(Hr,t=>{r[t]=P(new RegExp("</"+t+"(?=[\\t\\n\\f\\r />])","i"))}),k(r)})(),sn=function(){return typeof window>"u"?null:window},an=function(t,i){if(typeof t!="object"||typeof t.createPolicy!="function")return null;let s=null;const a="data-tt-policy-suffix";i&&i.hasAttribute(a)&&(s=i.getAttribute(a));const u="dompurify"+(s?"#"+s:"");try{return t.createPolicy(u,{createHTML(d){return d},createScriptURL(d){return d}})}catch{return console.warn("TrustedTypes policy "+u+" could not be created."),null}},kr=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},ie=function(t,i,s,a){return H(t,i)&&Ee(t[i])?y(a.base?G(a.base):{},t[i],a.transform):s},xt=function(t,i,s){const a=H(t,i)?t[i]:void 0;return a&&typeof a=="object"?G(a):s()};function Br(){let r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:sn();const t=l=>Br(l);if(t.version="3.4.16",t.removed=[],!r||!r.document||r.document.nodeType!==W.document||!r.Element)return t.isSupported=!1,t;let i=r.document;const s=i,a=s.currentScript;r.DocumentFragment;const u=r.HTMLTemplateElement,d=r.Node,v=r.Element,b=r.NodeFilter;r.NamedNodeMap===void 0&&(r.NamedNodeMap||r.MozNamedAttrMap),r.HTMLFormElement;const j=r.DOMParser,D=r.trustedTypes,q=v.prototype,Me=V(q,"cloneNode"),J=V(q,"remove"),Nt=V(q,"removeAttributeNode"),jr=V(q,"nextSibling"),de=V(q,"childNodes"),he=V(q,"parentNode"),Ft=V(q,"shadowRoot"),it=V(q,"attributes"),se=d&&d.prototype?V(d.prototype,"nodeType"):null,fe=d&&d.prototype?V(d.prototype,"nodeName"):null,$e=d&&d.prototype?V(d.prototype,"ownerDocument"):null,Ae=function(e){return se?se(e):e.nodeType},nt=function(e){return fe?fe(e):e.nodeName};if(typeof u=="function"){const l=i.createElement("template");l.content&&l.content.ownerDocument&&(i=l.content.ownerDocument)}let U,ae="",st,Ut=!1,xe=0;const Ht=function(){if(xe>0)throw re('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},pe=function(e){Ht(),xe++;try{return U.createHTML(e)}finally{xe--}},zr=function(e){Ht(),xe++;try{return U.createScriptURL(e)}finally{xe--}},Wr=function(){return Ut||(st=an(D,a),Ut=!0),st},Ne=i,at=Ne.implementation,Bt=Ne.createNodeIterator,Gr=Ne.createDocumentFragment,Yr=Ne.getElementsByTagName,Vr=s.importNode;let R=kr();t.isSupported=typeof Fr=="function"&&typeof he=="function"&&at&&at.createHTMLDocument!==void 0;const qr=Gi,Xr=Yi,Kr=Vi,Zr=qi,Jr=Xi,Qr=Ki,jt=Zi,ei=Qi;let zt=Or,E=null;const ot=y({},[...Ar,..._t,...Rt,...Et,...xr]);let A=null;const lt=y({},[...Lr,...At,...Cr,...Ke]);let X=Object.seal(_e(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),Le=null,Wt=null;const Q=Object.seal(_e(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let Gt=!0,ct=!0,Yt=!1,Vt=!0,ee=!1,oe=!0,le=!1,ut=!1,Fe=null,Ue=null,dt=!1,me=!1,He=!1,Be=!1,qt=!0,Xt=!1;const Kt="user-content-";let ht=!0,ft=!1,ve={},we=null;const Zt=y({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let Jt=null;const Qt=y({},["audio","video","img","source","image","track"]);let er=null;const tr=y({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),je="http://www.w3.org/1998/Math/MathML",ze="http://www.w3.org/2000/svg",K="http://www.w3.org/1999/xhtml";let ge=K,pt=!1,mt=null;const ti=y({},[je,ze,K],St),rr=k(["mi","mo","mn","ms","mtext"]);let vt=y({},rr);const ir=k(["annotation-xml"]);let wt=y({},ir);const ri=y({},["title","style","font","a","script"]);let Ce=null;const ii=["application/xhtml+xml","text/html"],ni="text/html";let C=null,ye=null;const si=i.createElement("form"),nr=function(e){return e instanceof RegExp||e instanceof Function},gt=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(ye&&ye===e)return;(!e||typeof e!="object")&&(e={}),e=G(e),Ce=ii.indexOf(e.PARSER_MEDIA_TYPE)===-1?ni:e.PARSER_MEDIA_TYPE,C=Ce==="application/xhtml+xml"?St:Pe,E=ie(e,"ALLOWED_TAGS",ot,{transform:C}),A=ie(e,"ALLOWED_ATTR",lt,{transform:C}),mt=ie(e,"ALLOWED_NAMESPACES",ti,{transform:St}),er=ie(e,"ADD_URI_SAFE_ATTR",tr,{transform:C,base:tr}),Jt=ie(e,"ADD_DATA_URI_TAGS",Qt,{transform:C,base:Qt}),we=ie(e,"FORBID_CONTENTS",Zt,{transform:C}),Le=ie(e,"FORBID_TAGS",G({}),{transform:C}),Wt=ie(e,"FORBID_ATTR",G({}),{transform:C}),ve=H(e,"USE_PROFILES")?e.USE_PROFILES&&typeof e.USE_PROFILES=="object"?G(e.USE_PROFILES):e.USE_PROFILES:!1,Gt=e.ALLOW_ARIA_ATTR!==!1,ct=e.ALLOW_DATA_ATTR!==!1,Yt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Vt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,ee=e.SAFE_FOR_TEMPLATES||!1,oe=e.SAFE_FOR_XML!==!1,le=e.WHOLE_DOCUMENT||!1,me=e.RETURN_DOM||!1,He=e.RETURN_DOM_FRAGMENT||!1,Be=e.RETURN_TRUSTED_TYPE||!1,dt=e.FORCE_BODY||!1,qt=e.SANITIZE_DOM!==!1,Xt=e.SANITIZE_NAMED_PROPS||!1,ht=e.KEEP_CONTENT!==!1,ft=e.IN_PLACE||!1,zt=ji(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Or,ge=typeof e.NAMESPACE=="string"?e.NAMESPACE:K,vt=xt(e,"MATHML_TEXT_INTEGRATION_POINTS",()=>y({},rr)),wt=xt(e,"HTML_INTEGRATION_POINTS",()=>y({},ir));const n=xt(e,"CUSTOM_ELEMENT_HANDLING",()=>_e(null));if(X=_e(null),H(n,"tagNameCheck")&&nr(n.tagNameCheck)&&(X.tagNameCheck=n.tagNameCheck),H(n,"attributeNameCheck")&&nr(n.attributeNameCheck)&&(X.attributeNameCheck=n.attributeNameCheck),H(n,"allowCustomizedBuiltInElements")&&typeof n.allowCustomizedBuiltInElements=="boolean"&&(X.allowCustomizedBuiltInElements=n.allowCustomizedBuiltInElements),P(X),ee&&(ct=!1),He&&(me=!0),ve&&(E=y({},xr),A=_e(null),ve.html===!0&&(y(E,Ar),y(A,Lr)),ve.svg===!0&&(y(E,_t),y(A,At),y(A,Ke)),ve.svgFilters===!0&&(y(E,Rt),y(A,At),y(A,Ke)),ve.mathMl===!0&&(y(E,Et),y(A,Cr),y(A,Ke))),Q.tagCheck=null,Q.attributeCheck=null,H(e,"ADD_TAGS")&&(typeof e.ADD_TAGS=="function"?Q.tagCheck=e.ADD_TAGS:Ee(e.ADD_TAGS)&&(E===ot&&(E=G(E)),y(E,e.ADD_TAGS,C))),H(e,"ADD_ATTR")&&(typeof e.ADD_ATTR=="function"?Q.attributeCheck=e.ADD_ATTR:Ee(e.ADD_ATTR)&&(A===lt&&(A=G(A)),y(A,e.ADD_ATTR,C))),H(e,"ADD_FORBID_CONTENTS")&&Ee(e.ADD_FORBID_CONTENTS)&&(we===Zt&&(we=G(we)),y(we,e.ADD_FORBID_CONTENTS,C)),ht&&(E["#text"]=!0),le&&y(E,["html","head","body"]),E.table&&(y(E,["tbody"]),delete Le.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!="function")throw re('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw re('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const o=U;U=e.TRUSTED_TYPES_POLICY;try{ae=pe("")}catch(c){throw U=o,c}}else e.TRUSTED_TYPES_POLICY===null?(U=void 0,ae=""):(U===void 0&&(U=Wr()),U&&typeof ae=="string"&&(ae=pe("")));k&&k(e),ye=e},sr=y({},[..._t,...Rt,...zi]),ar=y({},[...Et,...Wi]),ai=function(e,n,o){return n.namespaceURI===K?e==="svg":n.namespaceURI===je?e==="svg"&&(o==="annotation-xml"||vt[o]):!!sr[e]},oi=function(e,n,o){return n.namespaceURI===K?e==="math":n.namespaceURI===ze?e==="math"&&wt[o]:!!ar[e]},li=function(e,n,o){return n.namespaceURI===ze&&!wt[o]||n.namespaceURI===je&&!vt[o]?!1:!ar[e]&&(ri[e]||!sr[e])},ci=function(e){let n=he(e);(!n||!n.tagName)&&(n={namespaceURI:ge,tagName:"template"});const o=Pe(e.tagName),c=Pe(n.tagName);return mt[e.namespaceURI]?e.namespaceURI===ze?ai(o,n,c):e.namespaceURI===je?oi(o,n,c):e.namespaceURI===K?li(o,n,c):!!(Ce==="application/xhtml+xml"&&mt[e.namespaceURI]):!1},te=function(e){De(t.removed,{element:e});try{he(e).removeChild(e)}catch{if(J(e),!he(e))throw re("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},or=function(e,n,o){try{Nt(e,n)}catch{try{e.removeAttribute(o)}catch{}}},We=function(e){Ge(e);const n=de(e);if(n){const c=[];ue(n,h=>{De(c,h)}),ue(c,h=>{try{J(h)}catch{}})}const o=it(e);if(o)for(let c=o.length-1;c>=0;--c){const h=o[c],m=h&&h.name;typeof m=="string"&&or(e,h,m)}},ce=function(e,n,o){if(!o)try{o=n.getAttributeNode(e)}catch{o=null}De(t.removed,{attribute:o||null,from:n});try{o?Nt(n,o):n.removeAttribute(e)}catch{try{n.removeAttribute(e)}catch{}}if(e==="is")if(me||He)try{te(n)}catch{}else try{n.setAttribute(e,"")}catch{}},ui=function(e){const n=it(e);if(n)for(let o=n.length-1;o>=0;--o){const c=n[o],h=c&&c.name;typeof h!="string"||A[C(h)]||or(e,c,h)}},Ge=function(e){const n=[e];for(;n.length>0;){const o=n.pop();Ae(o)===W.element&&ui(o);const c=de(o);if(c)for(let h=c.length-1;h>=0;--h)n.push(c[h])}},lr=function(e,n){return oe?e==="patchsrc"?!0:e==="for"&&n!=="label"&&n!=="output":!1},di=function(e){if(!oe)return;const n=[e];for(;n.length>0;){const o=n.pop(),c=Ae(o);if(c===W.processingInstruction||c===W.comment&&$(Ir,o.data)){try{J(o)}catch{}continue}if(c===W.element){const m=o,w=C(nt(o));try{m.hasAttribute&&m.hasAttribute("patchsrc")&&m.removeAttribute("patchsrc"),m.hasAttribute&&m.hasAttribute("for")&&lr("for",w)&&m.removeAttribute("for")}catch{}}const h=de(o);if(h)for(let m=h.length-1;m>=0;--m)n.push(h[m])}},cr=function(e){let n=null,o=null;if(dt)e="<remove></remove>"+e;else{const m=Sr(e,/^[\r\n\t ]+/);o=m&&m[0]}Ce==="application/xhtml+xml"&&ge===K&&(e='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+e+"</body></html>");const c=U?pe(e):e;if(ge===K)try{n=new j().parseFromString(c,Ce)}catch{}if(!n||!n.documentElement){n=at.createDocument(ge,"template",null);try{n.documentElement.innerHTML=pt?ae:c}catch{}}const h=n.body||n.documentElement;return e&&o&&h.insertBefore(i.createTextNode(o),h.childNodes[0]||null),ge===K?Yr.call(n,le?"html":"body")[0]:le?n.documentElement:h},ur=function(e){const n=$e?$e(e):e.ownerDocument;return Bt.call(n||e,e,b.SHOW_ELEMENT|b.SHOW_COMMENT|b.SHOW_TEXT|b.SHOW_PROCESSING_INSTRUCTION|b.SHOW_CDATA_SECTION,null)},Ye=function(e){return e=Ie(e,qr," "),e=Ie(e,Xr," "),e=Ie(e,Kr," "),e},yt=function(e){var n;e.normalize();const o=$e?$e(e):e.ownerDocument,c=Bt.call(o||e,e,b.SHOW_TEXT|b.SHOW_COMMENT|b.SHOW_CDATA_SECTION|b.SHOW_PROCESSING_INSTRUCTION,null);let h=c.nextNode();for(;h;)h.data=Ye(h.data),h=c.nextNode();const m=(n=e.querySelectorAll)===null||n===void 0?void 0:n.call(e,"template");m&&ue(m,w=>{be(w.content)&&yt(w.content)})},Ve=function(e){const n=fe?fe(e):null;return typeof n!="string"||C(n)!=="form"?!1:typeof e.nodeName!="string"||typeof e.textContent!="string"||typeof e.removeChild!="function"||e.attributes!==it(e)||typeof e.removeAttribute!="function"||typeof e.removeAttributeNode!="function"||typeof e.getAttributeNode!="function"||typeof e.setAttribute!="function"||typeof e.namespaceURI!="string"||typeof e.insertBefore!="function"||typeof e.hasChildNodes!="function"||e.nodeType!==se(e)||e.childNodes!==de(e)},be=function(e){if(!se||typeof e!="object"||e===null)return!1;try{return se(e)===W.documentFragment}catch{return!1}},Oe=function(e){if(!se||typeof e!="object"||e===null)return!1;try{return typeof se(e)=="number"}catch{return!1}};function Z(l,e,n){l.length!==0&&ue(l,o=>{o.call(t,e,n,ye)})}const hi=function(e,n){return!!(oe&&e.hasChildNodes()&&!Oe(e.firstElementChild)&&$(Dr,e.textContent)&&$(Dr,e.innerHTML)||oe&&e.namespaceURI===K&&rn[n]&&(Oe(e.firstElementChild)||typeof e.textContent=="string"&&$(nn[n],e.textContent))||e.nodeType===W.processingInstruction||oe&&e.nodeType===W.comment&&$(Ir,e.data))},qe=function(e,n){if(e instanceof RegExp)return $(e,n);if(e instanceof Function){for(var o=arguments.length,c=new Array(o>2?o-2:0),h=2;h<o;h++)c[h-2]=arguments[h];return!!e(n,...c)}return!1},fi=function(e,n,o){if(!Le[n]&&pr(n)&&qe(X.tagNameCheck,n))return!1;if(ht&&!we[n]){const c=he(e),h=de(e);if(h&&c){const m=h.length;for(let w=m-1;w>=0;--w){const L=e===o?Me(h[w],!0):h[w];c.insertBefore(L,jr(e))}}}return te(e),!0},dr=function(e,n,o,c){return e.length===0?n:n===o||n===c?G(n):n},Te=function(e,n){return e===n||he(e)!==null?!1:(ft&&Ge(e),!0)},hr=function(e,n){if(Z(R.beforeSanitizeElements,e,null),Te(e,n))return!0;if(Ve(e))return te(e),!0;const o=C(nt(e));if(E=dr(R.uponSanitizeElement,E,ot,Fe),Z(R.uponSanitizeElement,e,{tagName:o,allowedTags:E}),Te(e,n))return!0;if(hi(e,o))return te(e),!0;if(Le[o]||!(Q.tagCheck instanceof Function&&Q.tagCheck(o))&&!E[o]){const c=fi(e,o,n);return c===!1&&(Z(R.afterSanitizeElements,e,null),Te(e,n))?!0:c}if(Ae(e)===W.element&&!ci(e)||(o==="noscript"||o==="noembed"||o==="noframes")&&$(en,e.innerHTML))return te(e),!0;if(ee&&e.nodeType===W.text){const c=Ye(e.textContent);e.textContent!==c&&(De(t.removed,{element:e.cloneNode()}),e.textContent=c)}return Z(R.afterSanitizeElements,e,null),Te(e,n)},fr=function(e,n,o){if(Wt[n]||lr(n,e)||qt&&(n==="id"||n==="name")&&(o in i||o in si))return!1;const c=A[n]||Q.attributeCheck instanceof Function&&Q.attributeCheck(n,e);return ct&&$(Zr,n)||Gt&&$(Jr,n)?!0:c?er[n]||$(zt,Ie(o,jt,""))||(n==="src"||n==="xlink:href"||n==="href")&&e!=="script"&&_r(o,"data:")===0&&Jt[e]||Yt&&!$(Qr,Ie(o,jt,""))?!0:!o:pr(e)&&qe(X.tagNameCheck,e)&&qe(X.attributeNameCheck,n,e)||n==="is"&&X.allowCustomizedBuiltInElements&&qe(X.tagNameCheck,o)},pi=y({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),pr=function(e){return!pi[Pe(e)]&&$(ei,e)},mi=function(e,n,o,c){if(U&&typeof D=="object"&&typeof D.getAttributeType=="function"&&!o)switch(D.getAttributeType(e,n)){case"TrustedHTML":return pe(c);case"TrustedScriptURL":return zr(c)}return c},vi=function(e,n,o,c){try{return o?e.setAttributeNS(o,n,c):e.setAttribute(n,c),Ve(e)?(te(e),!1):!0}catch{return ce(n,e),!1}},mr=function(e,n){if(Z(R.beforeSanitizeAttributes,e,null),Te(e,n))return;const o=e.attributes;if(!o||Ve(e))return;A=dr(R.uponSanitizeAttribute,A,lt,Ue);const c={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:A,forceKeepAttr:void 0};let h=o.length;const m=C(e.nodeName);for(;h--;){const w=o[h],L=w.name,Y=w.namespaceURI,z=w.value,Se=C(L),Tt=z;let N=L==="value"?Tt:$i(Tt),vr=!1;if(c.attrName=Se,c.attrValue=N,c.keepAttr=!0,c.forceKeepAttr=void 0,Z(R.uponSanitizeAttribute,e,c),N=c.attrValue,Xt&&(Se==="id"||Se==="name")&&_r(N,Kt)!==0&&(ce(L,e,w),N=Kt+N,vr=!0),oe&&$(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,N)){ce(L,e,w);continue}if(Se==="attributename"&&Sr(N,"href")){ce(L,e,w);continue}if(!c.forceKeepAttr){if(!c.keepAttr){ce(L,e,w);continue}if(!Vt&&$(tn,N)){ce(L,e,w);continue}if(ee&&(N=Ye(N)),!fr(m,Se,N)){ce(L,e,w);continue}N=mi(m,Se,Y,N),N!==Tt&&vi(e,L,Y,N)&&vr&&Tr(t.removed)}}Z(R.afterSanitizeAttributes,e,null),Te(e,n)},Xe=function(e){let n=null;const o=ur(e);for(Z(R.beforeSanitizeShadowDOM,e,null);n=o.nextNode();)if(Z(R.uponSanitizeShadowNode,n,null),hr(n,e),mr(n,e),be(n.content)&&Xe(n.content),Ae(n)===W.element){const c=Ft(n);be(c)&&(bt(c),Xe(c))}Z(R.afterSanitizeShadowDOM,e,null)},bt=function(e){const n=[{node:e,shadow:null}];for(;n.length>0;){const o=n.pop();if(o.shadow){Xe(o.shadow);continue}const c=o.node,h=Ae(c)===W.element,m=de(c);if(m)for(let w=m.length-1;w>=0;--w)n.push({node:m[w],shadow:null});if(h){const w=fe?fe(c):null;if(typeof w=="string"&&C(w)==="template"){const L=c.content;be(L)&&n.push({node:L,shadow:null})}}if(h){const w=Ft(c);be(w)&&n.push({node:null,shadow:w},{node:w,shadow:null})}}};return t.sanitize=function(l){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=null,o=null,c=null,h=null;if(pt=!l,pt&&(l="<!-->"),typeof l!="string"&&!Oe(l)&&(l=Bi(l),typeof l!="string"))throw re("dirty is not a string, aborting");if(!t.isSupported)return l;ut?(E=Fe,A=Ue):gt(e),(R.uponSanitizeElement.length>0||R.uponSanitizeAttribute.length>0)&&(E=G(E)),R.uponSanitizeAttribute.length>0&&(A=G(A)),t.removed=[];const m=ft&&typeof l!="string"&&Oe(l);if(m){di(l);const Y=nt(l);if(typeof Y=="string"){const z=C(Y);if(!E[z]||Le[z])throw We(l),re("root node is forbidden and cannot be sanitized in-place")}if(Ve(l))throw We(l),re("root node is clobbered and cannot be sanitized in-place");try{bt(l)}catch(z){throw We(l),z}}else if(Oe(l))n=cr("<!---->"),o=n.ownerDocument.importNode(l,!0),o.nodeType===W.element&&o.nodeName==="BODY"||o.nodeName==="HTML"?n=o:n.appendChild(o),bt(n);else{if(!me&&!ee&&!le&&l.indexOf("<")===-1)return U&&Be?pe(l):l;if(n=cr(l),!n)return me?null:Be?ae:""}n&&dt&&te(n.firstChild);const w=m?l:n;try{const Y=ur(w);for(;c=Y.nextNode();)hr(c,w),mr(c,w),be(c.content)&&Xe(c.content)}catch(Y){throw m&&(We(l),ue(t.removed,z=>{z.element&&Ge(z.element)})),Y}if(m){let Y=!1;if(ue(t.removed,z=>{z.element&&(z.element===l&&(Y=!0),Ge(z.element))}),Y)throw re("a node selected for removal could not be safely returned; refusing to sanitize in place");return ee&&yt(l),l}if(me){if(ee&&yt(n),He)for(h=Gr.call(n.ownerDocument);n.firstChild;)h.appendChild(n.firstChild);else h=n;return(A.shadowroot||A.shadowrootmode)&&(h=Vr.call(s,h,!0)),h}let L=le?n.outerHTML:n.innerHTML;return le&&E["!doctype"]&&n.ownerDocument&&n.ownerDocument.doctype&&n.ownerDocument.doctype.name&&$(Ji,n.ownerDocument.doctype.name)&&(L="<!DOCTYPE "+n.ownerDocument.doctype.name+`>
`+L),ee&&(L=Ye(L)),U&&Be?pe(L):L},t.setConfig=function(){let l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};gt(l),ut=!0,Fe=E,Ue=A},t.clearConfig=function(){ye=null,ut=!1,Fe=null,Ue=null,U=st,ae=""},t.isValidAttribute=function(l,e,n){ye||gt({});const o=C(l),c=C(e);return fr(o,c,n)},t.addHook=function(l,e){typeof e=="function"&&H(R,l)&&De(R[l],e)},t.removeHook=function(l,e){if(H(R,l)){if(e!==void 0){const n=Pi(R[l],e);return n===-1?void 0:Mi(R[l],n,1)[0]}return Tr(R[l])}},t.removeHooks=function(l){H(R,l)&&(R[l]=[])},t.removeAllHooks=function(){R=kr()},t}var Ze=Br();const on=["a"];function ln(r){Ze.addHook("afterSanitizeAttributes",cn);try{return Ze.sanitize(r,{ALLOWED_TAGS:on})}finally{Ze.removeHook("afterSanitizeAttributes")}}function cn(r){r.nodeName.toLowerCase()==="a"&&(r.setAttribute("rel","ugc nofollow"),r.setAttribute("target","_blank"))}function un(r,t=100,i=!0){if(r.length<t)return r;let s=t;if(i){const a=r.indexOf(" ",t),u=a-t<=20;if(u&&a===r.length-1)return r;a!==-1&&u&&(s=a)}return dn(r,s,t)}function dn(r,t,i){let s=r.slice(0,t);const a=s.match(/<a/gi);if(a){const u=s.match(/<\/a/gi);if(!u||u.length<a.length){const d=r.indexOf("</a>",t),v=d-i<=20;if(v&&r.length===d+4)return r;if(d!==-1&&v)s=r.slice(0,d+4);else{const b=s.lastIndexOf("<a");s=r.slice(0,b)}}}return s.concat("...")}const hn=/(http(s)?)?(:\/\/)?([a-zA-Z][-a-z0-9]*(\.[-a-z0-9]+)+(\/[^\s?#<>"']*)*(\?[^\s#<>"']*)?(#[^\s<>"']*)?)/;function fn(r){return r.replace(/href="([^"]+)"/,(s,a)=>`href="${a.replace(".","__DOT__")}"`).replace(hn,s=>`<a href="${(s.match(/^(https|http)/)?s:`https://${s}`).replace(/"/g,"&quot;")}" rel="ugc nofollow" target="_blank">${s}</a>`).replace("__DOT__",".")}function pn(r){return r.trim().replace(/[ \t]+/g," ").replace(/(?:\r?\n)+/g,"<br />").replace(/(<br[^>]*>(<\/br>)?)+/g,"<br />")}const mn="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3cpath%20d='M5%207.5H19L18%2021H6L5%207.5Z'%20stroke='%23000000'%20stroke-linejoin='round'/%3e%3cpath%20d='M15.5%209.5L15%2019'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M12%209.5V19'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M8.5%209.5L9%2019'%20stroke='%23000000'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M16%205H19C20.1046%205%2021%205.89543%2021%207V7.5H3V7C3%205.89543%203.89543%205%205%205H8M16%205L15%203H9L8%205M16%205H8'%20stroke='%23000000'%20stroke-linejoin='round'/%3e%3c/svg%3e";var vn=Object.defineProperty,wn=Object.getOwnPropertyDescriptor,B=(r,t,i,s)=>{for(var a=s>1?void 0:s?wn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(a=(s?d(t,i,a):d(a))||a);return s&&a&&vn(t,i,a),a};let F=class extends tt{constructor(){super(...arguments),this.maxSubjectLength=100,this.maxBodyLength=150,this.baseHost="https://archive.org",this.canDelete=!1,this.bypassTruncation=!1,this.showTruncatedContent=!1}render(){return this.review?f`
          <article
            class="review"
            id=${this.generateDomId()}
            tabindex=${wi(this.hasReviewerLink?void 0:"-1")}
          >
            ${this.canDelete?f`
                  <button
                    class="delete-btn"
                    title=${g("Delete this review")}
                    @click=${this.deleteReview}
                  >
                    <img
                      class="delete-icon"
                      src=${mn}
                      alt=""
                      aria-hidden="true"
                    />
                  </button>
                `:I}
            <div class="top-line">
              <b>${g("Reviewer:")}</b> ${this.reviewerTemplate} -
              ${this.starsTemplate}${this.createDateTemplate}
            </div>
            <div class="subject">
              <b>${g("Subject: ")}</b>${this.subjectTemplate}
            </div>
            <div class="body">
              ${this.deleteOutcome?f`<i>${this.deleteOutcomeMessage}</i>`:this.bodyTemplate}
            </div>
            ${this.truncationButtonsTemplate}
          </article>
        `:f`
          <div class="error">
            ${g("This review cannot be displayed at this time.")}
          </div>
        `}get subjectTemplate(){const r=this.review?.reviewtitle;return this.truncateContent(r??"",this.maxSubjectLength)}get bodyTemplate(){const r=this.review?.reviewbody;if(!r)return I;const t=ln(r),i=this.truncateContent(t,this.maxBodyLength);return f`${Pr(this.prepReview(i))}`}get truncationButtonsTemplate(){return this.bypassTruncation?I:(this.review?.reviewtitle?.length??0)<=this.maxSubjectLength&&(this.review?.reviewbody?.length??0)<=this.maxBodyLength?I:this.showTruncatedContent?this.lessButtonTemplate:this.moreButtonTemplate}get moreButtonTemplate(){return f`
      <button
        class="simple-link more-btn"
        @click=${()=>this.showTruncatedContent=!0}
      >
        ${g("More...")}
      </button>
    `}get lessButtonTemplate(){return f`<button
      class="simple-link less-btn"
      @click=${()=>this.showTruncatedContent=!1}
    >
      ${g("...Less")}
    </button>`}focus(r){(this.reviewerLink??this.reviewArticle)?.focus(r)}get hasReviewerLink(){return!!this.review?.reviewer_itemname}get reviewerTemplate(){return this.review?this.hasReviewerLink?f`
            <a
              href="${this.baseHost}/details/${this.review.reviewer_itemname}"
              class="reviewer-link simple-link"
              data-event-click-tracking="ItemReviews|ReviewerLink"
            >
              ${gr(this.review.reviewer)}
            </a>
          `:f`${gr(this.review.reviewer)}`:I}get starsTemplate(){return!this.review||!this.review.stars?I:f`
      <div
        class="review-stars"
        title=${g(Re`${this.review.stars} out of 5 stars`)}
      >
        ${new Array(Number(this.review.stars)).fill(null).map(()=>f`<div class="review-star">
              <img
                class="star-basic"
                src=${Ei}
                alt=""
                aria-hidden="true"
              />
            </div>`)}
      </div>
      -
    `}get createDateTemplate(){if(!this.review?.createdate||!this.review?.reviewdate)return I;const r=new Date(this.review.reviewdate),t=new Date(this.review.createdate),i=t.toLocaleString("en-us",{month:"long",day:"numeric",year:"numeric"});return r.getTime()!==t.getTime()?g(Re`${i} (edited)`):i}generateDomId(){return this.review?.createdate?`review-${Date.parse(this.review.createdate.toString())}`:""}truncateContent(r,t){return this.showTruncatedContent||this.bypassTruncation?r:un(r,t)}prepReview(r){return pn(fn(r))}async deleteReview(){if(!this.review?.reviewer||!this.identifier||!confirm(g("Are you sure you want to delete this review?")))return;const r=await this.activeReviewService.deleteReview({identifier:this.identifier,reviewer:this.review.reviewer,reviewerItemname:this.review.reviewer_itemname});this.deleteOutcome=r.success?{status:"queued"}:{status:"failed",error:r.error}}get activeReviewService(){return this.reviewService?this.reviewService:Mt({token:this.csrfToken,baseHost:this.baseHost})}get deleteOutcomeMessage(){return this.deleteOutcome?.status==="queued"?g("This review has been queued for deletion."):this.deleteOutcome?.error??g("Sorry, we were unable to delete this review.")}static get styles(){return rt`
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
    `}};B([p({type:Object})],F.prototype,"review",2);B([p({type:String})],F.prototype,"identifier",2);B([p({type:Number})],F.prototype,"maxSubjectLength",2);B([p({type:Number})],F.prototype,"maxBodyLength",2);B([p({type:String})],F.prototype,"baseHost",2);B([p({type:Object})],F.prototype,"reviewService",2);B([p({type:String})],F.prototype,"csrfToken",2);B([p({type:Boolean})],F.prototype,"canDelete",2);B([p({type:Boolean})],F.prototype,"bypassTruncation",2);B([M()],F.prototype,"showTruncatedContent",2);B([M()],F.prototype,"deleteOutcome",2);B([Qe(".reviewer-link")],F.prototype,"reviewerLink",2);B([Qe("article.review")],F.prototype,"reviewArticle",2);F=B([et("ia-review"),It()],F);const gn="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%23c2820a'%20stroke='%23c2820a'%20stroke-width='3px'%20/%3e%3c/svg%3e",yn="data:image/svg+xml,%3csvg%20viewBox='0%200%20100%20100'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='m81.0388846%20100-30.9636029-22.5595033-30.7410319%2022.5595033%2010.6670595-37.3922042-30.0013093-25.2155916h37.5556428l12.5196389-37.3922042%2012.3690754%2037.3922042h37.5556429l-29.7034563%2025.2155916z'%20fill='%23ffffff'%20stroke='%23c2820a'%20stroke-width='3px'%20/%3e%3c/svg%3e";var bn=Object.defineProperty,Tn=Object.getOwnPropertyDescriptor,x=(r,t,i,s)=>{for(var a=s>1?void 0:s?Tn(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(a=(s?d(t,i,a):d(a))||a);return s&&a&&bn(t,i,a),a};let _=class extends tt{constructor(){super(...arguments),this.baseHost="https://archive.org",this.bypassRecaptcha=!1,this.currentStars=0,this.currentSubjectLength=0,this.currentBodyLength=0,this.recaptchaUnavailable=!1,this.formCanSubmit=!1,this.submissionInProgress=!1}render(){return f`<form id="review-form" @submit=${this.handleSubmit}>
      ${this.unrecoverableErrorMessage?this.unrecoverableErrorTemplate:f`
            <span class="inputs">
              ${this.starsInputTemplate} ${this.subjectInputTemplate}
              ${this.bodyInputTemplate} ${this.hiddenInputsTemplate}
            </span>
          `}
      ${this.recaptchaMessageTemplate} ${this.recoverableErrorTemplate}
      ${this.actionButtonsTemplate}
    </form>`}willUpdate(r){r.has("oldReview")&&(this.currentStars=this.oldReview?.stars??0,this.currentSubjectLength=this.oldReview?.reviewtitle?.length??0,this.currentBodyLength=this.oldReview?.reviewbody?.length??0),r.has("recaptchaManager")&&!this.bypassRecaptcha&&this.recaptchaManager&&this.setupRecaptcha(),(r.has("unrecoverableError")||r.has("recaptchaUnavailable"))&&(this.formCanSubmit=this.checkSubmissionAllowed()),(r.has("currentSubjectLength")||r.has("currentBodyLength")||r.has("maxSubjectLength")||r.has("maxBodyLength"))&&(this.formCanSubmit=this.checkSubmissionAllowed())}get unrecoverableErrorTemplate(){const r=this.unrecoverableErrorMessage;return r?f`
          <div class="unrecoverable-error">
            <span class="error-msg">${r}</span>
          </div>
        `:I}get recoverableErrorTemplate(){const r=this.recoverableErrorMessage;return r?f`
          <div class="recoverable-error">
            ${Pr(this.sanitizeErrorMsg(r))}
          </div>
        `:I}get unrecoverableErrorMessage(){return this.unrecoverableError?this.unrecoverableError:this.recaptchaUnavailable?this.recaptchaErrorMessage:void 0}get recoverableErrorMessage(){if(this.recoverableError)return this.recoverableError;switch(this.formError){case"recaptcha":return this.recaptchaErrorMessage;case"generic":return this.genericErrorMessage;default:return}}get recaptchaErrorMessage(){return g("Could not validate review. Please try again later.")}get genericErrorMessage(){return g("There's been a temporary error. Please wait a moment and try again.")}get recaptchaMessageTemplate(){return this.bypassRecaptcha?I:f`
      <span class="recaptcha-disclaimer"
        >${g(f`This site is protected by reCAPTCHA and the Google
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
    `}get starsInputTemplate(){return f`
      <div class="form-heading rating">
        <label for="stars-field">${g("Rating (optional)")}</label>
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
          ${g("Clear")}
        </button>
      </div>
    `}get subjectInputTemplate(){return f`
      <span id="subject-input" class="input-box ${this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength?"error":""}"
      ><div class="form-heading">
        <label for="field_reviewtitle">${g("Subject")}</label>
        ${this.maxSubjectLength?f`<div class="char-count subject">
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
    />${this.maxSubjectLength?f`
            <div class="input-error">
              ${g(Re`Subject may only have ${this.maxSubjectLength} characters`)}
            </div>
          `:I}</div></span>
    `}get hiddenInputsTemplate(){return f`
      <input
        type="hidden"
        name="field_reviewtoken"
        .value=${this.token??""}
      />
      ${this.identifier?f`<input
            type="hidden"
            name="identifier"
            .value=${this.identifier}
          />`:I}
    `}get bodyInputTemplate(){return f`
      <span
        id="body-input"
        class="input-box ${this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength?"error":""}"
        ><div class="form-heading">
          <label for="field_reviewbody">${g("Review")}</label>
          ${this.maxBodyLength?f`<div class="char-count body">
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
        ${this.maxBodyLength?f`
              <div class="input-error">
                ${g(Re`Review may only have ${this.maxBodyLength} characters`)}
              </div>
            `:I}
      </span>
    `}get actionButtonsTemplate(){return f`<div class="action-btns">
      <ia-button
        mode="secondary"
        class="cancel-btn"
        data-testid="cancel-btn"
        @click=${this.cancelReviewEdit}
      >
        ${g("Cancel")}
      </ia-button>
      <ia-button
        mode="primary"
        type="submit"
        class="submit-btn"
        .disabled=${!this.formCanSubmit}
        .loading=${this.submissionInProgress}
      >
        ${g("Submit review")}
      </ia-button>
    </div>`}renderStar(r){const t=r===this.currentStars,i=r===1?g("Rate 1 star"):g(Re`Rate ${r} stars`);return f`
      <button
        class="star star-${r}"
        title=${t?g("Clear rating"):i}
        @click=${s=>this.handleStarClicked(s,r)}
      >
        ${r<=this.currentStars?f`<img
              class="star-selected"
              src=${gn}
              alt=""
              aria-hidden="true"
            />`:f`<img
              class="star-unselected"
              src=${yn}
              alt=""
              aria-hidden="true"
            />`}
      </button>
    `}async setupRecaptcha(){try{this.recaptchaWidget=await this.recaptchaManager?.getRecaptchaWidget()}catch{this.recaptchaUnavailable=!0}}sanitizeErrorMsg(r){return Ze.sanitize(r,{ALLOWED_TAGS:["a","b","br"]})}get activeReviewService(){if(this.reviewService)return this.reviewService;if(this.fetchHandler)return Mt({token:this.token,endpointPath:this.endpointPath,fetchHandler:this.fetchHandler,baseHost:this.baseHost})}async handleSubmit(r){if(r.preventDefault(),!this.formCanSubmit||this.submissionInProgress)return;if(this.submissionInProgress=!0,this.recoverableError="",this.formError=void 0,!this.reviewForm.reportValidity())return this.stopSubmission();const t=this.activeReviewService;if(!t||this.reviewService&&!this.identifier)return this.formError="generic",this.stopSubmission();try{let i;if(!this.bypassRecaptcha&&(i=await this.getRecaptchaToken(),!i))return this.handleRecaptchaError();const s=await t.submitReview({identifier:this.identifier??"",title:this.reviewForm.field_reviewtitle.value,body:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,recaptchaToken:i});if(s?.success===!0){this.submissionInProgress=!1;const a=this.generateSubmittedReview(),u=new CustomEvent("reviewUpdated",{detail:a});this.dispatchEvent(u)}else s.error?this.recoverableError=s.error:this.formError="generic",this.stopSubmission()}catch(i){console.error(i),this.formError="generic",this.stopSubmission()}}generateSubmittedReview(){const r=new Date().toDateString();return new ne({reviewtitle:this.reviewForm.field_reviewtitle.value,reviewbody:this.reviewForm.field_reviewbody.value,stars:this.reviewForm.field_stars.value,reviewdate:r,reviewer:this.oldReview?.reviewer??this.submitterScreenname??g("Anonymous"),reviewer_itemname:this.oldReview?.reviewer_itemname??this.submitterItemname,createdate:this.dateToString(this.oldReview?.createdate)??r})}dateToString(r){return r instanceof Date?r.toDateString():r}async getRecaptchaToken(){if(!this.recaptchaWidget){this.handleRecaptchaError();return}try{return await this.recaptchaWidget.execute()}catch{this.handleRecaptchaError();return}}handleRecaptchaError(){this.formError="recaptcha",this.stopSubmission()}stopSubmission(){this.submissionInProgress&&(this.submissionInProgress=!1)}cancelReviewEdit(){const r=new CustomEvent("reviewEditCanceled");this.dispatchEvent(r)}handleStarClicked(r,t){r.preventDefault(),this.setStars(t)}handleClearBtnClicked(r){r.preventDefault(),this.currentStars=0}setStars(r){this.currentStars=r===this.currentStars?0:r}handleSubjectChanged(r){const t=r.target;this.currentSubjectLength=t.value.length}handleBodyChanged(r){const t=r.target;this.currentBodyLength=t.value.length}checkSubmissionAllowed(){return!(this.unrecoverableErrorMessage||!this.currentBodyLength||!this.currentSubjectLength||this.maxSubjectLength&&this.currentSubjectLength>this.maxSubjectLength||this.maxBodyLength&&this.currentBodyLength>this.maxBodyLength)}static get styles(){return[rt`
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
      `]}};x([p({type:String})],_.prototype,"identifier",2);x([p({type:String})],_.prototype,"submitterScreenname",2);x([p({type:String})],_.prototype,"submitterItemname",2);x([p({type:Object})],_.prototype,"oldReview",2);x([p({type:String})],_.prototype,"unrecoverableError",2);x([p({type:Number})],_.prototype,"maxSubjectLength",2);x([p({type:Number})],_.prototype,"maxBodyLength",2);x([p({type:Object})],_.prototype,"reviewService",2);x([p({type:String})],_.prototype,"token",2);x([p({type:String})],_.prototype,"baseHost",2);x([p({type:String})],_.prototype,"endpointPath",2);x([p({type:Object})],_.prototype,"fetchHandler",2);x([p({type:Object})],_.prototype,"recaptchaManager",2);x([p({type:Boolean})],_.prototype,"bypassRecaptcha",2);x([M()],_.prototype,"currentStars",2);x([M()],_.prototype,"currentSubjectLength",2);x([M()],_.prototype,"currentBodyLength",2);x([M()],_.prototype,"recoverableError",2);x([M()],_.prototype,"formError",2);x([M()],_.prototype,"recaptchaUnavailable",2);x([M()],_.prototype,"formCanSubmit",2);x([M()],_.prototype,"submissionInProgress",2);x([Qe("#review-form")],_.prototype,"reviewForm",2);_=x([et("ia-review-form"),It()],_);var Sn=Object.defineProperty,_n=Object.getOwnPropertyDescriptor,S=(r,t,i,s)=>{for(var a=s>1?void 0:s?_n(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(a=(s?d(t,i,a):d(a))||a);return s&&a&&Sn(t,i,a),a};let T=class extends tt{constructor(){super(...arguments),this.reviews=[],this.reviewsDisabled=!1,this.reviewsFrozen=!1,this.canDelete=!1,this.displayReviewsByDefault=!1,this.maxInitialReviews=5,this.baseHost="https://archive.org",this.bypassRecaptcha=!1,this.reviewAddEditRequested=!1,this.displayReviewForm=!1,this.showAllReviews=!1,this.filteredReviews=[],this.reviewsCount=0,this.recaptchaActivated=!1}render(){return this.reviewsDisabled?this.reviewsDisabledTemplate:this.reviewsCount===0&&!this.displayReviewForm?this.noReviewsMsgTemplate:f`
      <div class="reviews-list">
        ${this.reviewsFrozen?f`<div class="message">
              ${g("Reviews can no longer be added to this item.")}
            </div>`:I}
        ${this.editableCurrentReviewTemplate}
        ${this.visibleReviews.map(r=>this.renderReview(r))}
        ${this.showMoreButtonTemplate}
      </div>
    `}willUpdate(r){(!this.activeReviewService||r.has("reviewService")||r.has("baseHost")||r.has("token")||r.has("endpointPath")||r.has("fetchHandler"))&&(this.activeReviewService=this.buildReviewService()),(r.has("reviews")||r.has("submitterItemname"))&&(this.reviewsCount=this.reviews.length,this.sortFilterReviews()),r.has("displayReviewForm")&&this.displayReviewForm===!0&&!this.bypassRecaptcha&&!this.recaptchaActivated&&(this.recaptchaActivated=!0)}get visibleReviews(){return this.showAllReviews||this.displayReviewsByDefault?this.filteredReviews:this.filteredReviews.slice(0,this.maxInitialReviews)}buildReviewService(){return this.reviewService?this.reviewService:_i(this)?Mt(this):new Nr({baseHost:this.baseHost})}get reviewsDisabledTemplate(){return f`<div class="message">
      ${g("Reviews have been disabled for this item.")}
    </div>`}get noReviewsMsgTemplate(){return this.reviewsFrozen?f`
        <div class="message">
          ${g("Reviews cannot be added to this item.")}
        </div>
      `:f`
      <div class="message">
        ${g("There are no reviews yet.")}
        ${g(f`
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
    `}get showMoreButtonTemplate(){const r=this.filteredReviews.length-this.visibleReviews.length;return r<=0?I:f`
      <ia-button
        mode="link"
        class="show-more-btn"
        @click=${this.showMoreReviews}
      >
        ${r===1?g("Show 1 more review"):g(Re`Show ${r} more reviews`)}
      </ia-button>
    `}get editableCurrentReviewTemplate(){return!this.displayReviewForm&&!this.currentReview?I:f`<div class="own-review-container">
      ${this.displayReviewForm?f`<ia-review-form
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
    </div>`}sortFilterReviews(){let r;const t=[];this.reviews.forEach(i=>{i.reviewer_itemname!==this.submitterItemname?t.push(i):r||(r=i)}),this.currentReview=r,this.filteredReviews=this.sortReviews(t)}sortReviews(r){return[...r].sort((i,s)=>i.createdate&&s.createdate?new Date(s.createdate).getTime()-new Date(i.createdate).getTime():0)}renderReview(r){return r?f`<ia-review
      .review=${r}
      .identifier=${this.identifier}
      .baseHost=${this.baseHost}
      .reviewService=${this.activeReviewService}
      ?canDelete=${this.canDelete}
      ?bypassTruncation=${this.displayReviewsByDefault}
    ></ia-review>`:I}async showMoreReviews(){const r=this.visibleReviews.length;this.showAllReviews=!0,await this.updateComplete;const t=this.listedReviews?.[r];await t?.updateComplete,t?.focus()}addEditReview(){this.bypassRecaptcha||(this.recaptchaActivated=!0),this.displayReviewForm=!0}handleReviewUpdate(r){!this.currentReview&&r.detail&&(this.dispatchEvent(new CustomEvent("newReviewAdded")),this.reviewsCount+=1),this.currentReview=r.detail,this.displayReviewForm=!1}handleEditCanceled(){this.displayReviewForm=!1}static get styles(){return[rt`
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
      `]}};S([p({type:String})],T.prototype,"identifier",2);S([p({type:Array})],T.prototype,"reviews",2);S([p({type:Boolean})],T.prototype,"reviewsDisabled",2);S([p({type:Boolean})],T.prototype,"reviewsFrozen",2);S([p({type:Boolean})],T.prototype,"canDelete",2);S([p({type:Boolean})],T.prototype,"displayReviewsByDefault",2);S([p({type:Number})],T.prototype,"maxInitialReviews",2);S([p({type:Number})],T.prototype,"maxSubjectLength",2);S([p({type:Number})],T.prototype,"maxBodyLength",2);S([p({type:String})],T.prototype,"baseHost",2);S([p({type:String})],T.prototype,"submitterScreenname",2);S([p({type:String})],T.prototype,"submitterItemname",2);S([p({type:Object})],T.prototype,"recaptchaManager",2);S([p({type:Boolean})],T.prototype,"bypassRecaptcha",2);S([p({type:String})],T.prototype,"reviewSubmissionError",2);S([p({type:Boolean})],T.prototype,"reviewAddEditRequested",2);S([p({type:Object})],T.prototype,"reviewService",2);S([p({type:String})],T.prototype,"token",2);S([p({type:String})],T.prototype,"endpointPath",2);S([p({type:Object})],T.prototype,"fetchHandler",2);S([M()],T.prototype,"activeReviewService",2);S([M()],T.prototype,"displayReviewForm",2);S([M()],T.prototype,"showAllReviews",2);S([M()],T.prototype,"filteredReviews",2);S([M()],T.prototype,"currentReview",2);S([M()],T.prototype,"reviewsCount",2);S([M()],T.prototype,"recaptchaActivated",2);S([gi(".reviews-list > ia-review")],T.prototype,"listedReviews",2);T=S([et("ia-reviews"),It()],T);var Rn=Object.defineProperty,En=Object.getOwnPropertyDescriptor,$t=(r,t,i,s)=>{for(var a=s>1?void 0:s?En(t,i):t,u=r.length-1,d;u>=0;u--)(d=r[u])&&(a=(s?d(t,i,a):d(a))||a);return s&&a&&Rn(t,i,a),a};const An=[new ne({stars:5,reviewtitle:"Better than I expected",reviewbody:"Came for one track and stayed for the whole set. The recording is clean all the way through, which is more than you can say for most of these. Long enough to run past the truncation limit, so the More and Less controls have something to do.",reviewer:"Ada Fielding",reviewer_itemname:"@ada-fielding",reviewdate:"2026-08-14",createdate:"2026-08-14"}),new ne({stars:3,reviewtitle:"Good, with caveats",reviewbody:"The first half is excellent. The second half has a hum running under it that I could not unhear once I noticed it. Still worth your time.",reviewer:"Bo Ellery",reviewer_itemname:"@bo-ellery",reviewdate:"2026-07-02",createdate:"2026-07-02"}),new ne({stars:1,reviewtitle:"Wrong item",reviewbody:"This is not what the description says it is.",reviewer:"Cal Nwosu",reviewer_itemname:"@cal-nwosu",reviewdate:"2026-06-21",createdate:"2026-06-21"}),new ne({stars:4,reviewtitle:"Solid transfer",reviewbody:"Clean audio, good notes. Would listen again.",reviewer:"Dee Okafor",reviewer_itemname:"@dee-okafor",reviewdate:"2026-05-30",createdate:"2026-05-30"}),new ne({stars:5,reviewtitle:"A favourite",reviewbody:"I come back to this one every year.",reviewer:"Eli Marsh",reviewer_itemname:"@eli-marsh",reviewdate:"2026-04-11",createdate:"2026-04-11"}),new ne({stars:2,reviewtitle:"Not for me",reviewbody:"Well made, but the style never clicked for me.",reviewer:"Fen Albright",reviewer_itemname:"@fen-albright",reviewdate:"2026-03-08",createdate:"2026-03-08"}),new ne({stars:4,reviewtitle:"Worth it for the second half",reviewbody:"Slow start, but it earns the ending.",reviewer:"Gus Tanaka",reviewer_itemname:"@gus-tanaka",reviewdate:"2026-02-19",createdate:"2026-02-19"})],xn=[{label:"Text colour",cssVariable:"--ia-text-color",defaultValue:"#2c2c2c",inputType:"color"}],Ln=[{label:'Max reviews before "Show more"',propertyName:"maxInitialReviews",defaultValue:5,inputType:"number"},{label:"Show every review, untruncated",propertyName:"displayReviewsByDefault",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Reviews disabled",propertyName:"reviewsDisabled",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Reviews frozen",propertyName:"reviewsFrozen",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Can delete",propertyName:"canDelete",defaultValue:!1,inputType:"radio",radioOptions:[!0,!1]},{label:"Submitter screenname",propertyName:"submitterScreenname",defaultValue:"Demo User"},{label:"Max subject length",propertyName:"maxSubjectLength",defaultValue:64,inputType:"number"},{label:"Max body length",propertyName:"maxBodyLength",defaultValue:1e3,inputType:"number"}],Cn={async fetch(){return new Response(JSON.stringify({success:!0}),{status:200})},async fetchApiResponse(){return{success:!0}},async fetchApiPathResponse(){return{success:!0}},async fetchIAApiResponse(){return{success:!0}}},On=new Nr({fetchHandler:Cn}),Dn=6;let Je=class extends tt{constructor(){super(...arguments),this.log=[]}render(){return f`
      <story-template
        elementTag="ia-reviews"
        elementClassName="IAReviews"
        .styleInputData=${{settings:xn}}
        .propInputData=${{settings:Ln}}
        .defaultUsageProps=${'.reviews=${reviews} identifier="nasa"'}
      >
        <ia-reviews
          slot="demo"
          identifier="nasa"
          bypassRecaptcha
          submitterScreenname="Demo User"
          .reviews=${An}
          .reviewService=${On}
          @newReviewAdded=${this.record}
        ></ia-reviews>

        <div slot="demo" class="panel">
          <button class="add-review" @click=${this.openReviewForm}>
            Add review
          </button>
        </div>

        <div slot="demo" class="panel">
          <div class="log-header">
            <strong>Events</strong>
            <button @click=${()=>this.log=[]}>Clear</button>
          </div>
          ${this.log.length===0?f`<p class="empty">
                Submit the review form to see events here.
              </p>`:f`<ol class="log">
                ${this.log.map(r=>f`<li><code>${r}</code></li>`)}
              </ol>`}
        </div>

        <div slot="usage-notes">
          <p>
            The reviews list for an item, plus the form for writing one. Pass
            the existing reviews in as <code>reviews</code> and the item's
            <code>identifier</code>. Writes and deletes go through the
            <code>reviewService</code> it's handed, a <code>ReviewService</code>
            built on a fetch handler that supplies the CSRF token.
          </p>
          <p>
            <code>bypassRecaptcha</code> is set here so the form can be
            submitted without a reCAPTCHA key, and the demo's service sits on a
            stub fetch handler so nothing posts to archive.org. In real use,
            hand it a <code>recaptchaManager</code> and a service built on the
            real handler.
          </p>
          <p>
            The component only shows a "write a review" link when an item has no
            reviews yet. With reviews present, a host page supplies its own
            button and opens the form by setting <code>displayReviewForm</code>
            on the element, which is what the "Add review" button above does and
            what offshoot and the legacy Details page both do.
          </p>
          <p>
            <code>newReviewAdded</code> is the only event that leaves the
            component. The form's <code>reviewUpdated</code> and
            <code>reviewEditCanceled</code> are handled inside
            <code>ia-reviews</code> and don't cross its shadow boundary.
          </p>
          <p>
            Only the newest <code>maxInitialReviews</code> (5 by default) show
            at first, with a "Show more" button for the rest. The patron's own
            review sits above the list and doesn't count toward that.
            <code>displayReviewsByDefault</code> shows every review with no
            truncation.
          </p>
          <p>
            <code>reviewsDisabled</code> hides the whole section, while
            <code>reviewsFrozen</code> keeps existing reviews visible but stops
            new ones. <code>canDelete</code> is what puts the delete control on
            a review the current user wrote.
          </p>
        </div>
      </story-template>
    `}openReviewForm(){this.reviews&&(this.reviews.displayReviewForm=!0)}record(r){const{detail:t}=r,i=t?` ${JSON.stringify(t)}`:"";this.log=[`${r.type}${i}`,...this.log].slice(0,Dn)}static get styles(){return rt`
      .panel {
        margin-top: 1em;
      }

      .add-review {
        font: inherit;
        padding: 0.3em 0.8em;
      }

      .log-header {
        display: flex;
        align-items: center;
        gap: 0.5em;
        margin-bottom: 0.5em;
      }

      .log {
        margin: 0;
        padding-left: 1.5em;
        font-size: 0.9em;
        word-break: break-all;
      }

      .empty {
        font-size: 0.9em;
        font-style: italic;
      }
    `}};$t([M()],Je.prototype,"log",2);$t([Qe("ia-reviews")],Je.prototype,"reviews",2);Je=$t([et("ia-reviews-story")],Je);export{Je as IAReviewsStory};
